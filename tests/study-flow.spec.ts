// Goes through the whole study in both groups.
// Run with: npm run test:flow
import { expect, test, type Page } from "@playwright/test";
import { answerOptions } from "../src/answerOptions.ts";
import { helpContent } from "../src/helpContent.ts";

// The study design, written out here so a mistake in the app's own settings is caught.
const expectedModes = {
  a: { "error-1": "explain", "error-2": "guide" },
  b: { "error-1": "guide", "error-2": "explain" },
} as const;

// Every task gets a different answer and confidence, so a mix-up would show.
// The answers are simply in alphabetical order.
const tasks = [
  { id: "error-1", button: "Show today's deal", answer: "A", confidence: 4 },
  { id: "follow-up-1", button: null, answer: "B", confidence: 2 },
  { id: "error-2", button: "Show new arrivals", answer: "C", confidence: 5 },
  { id: "follow-up-2", button: null, answer: "D", confidence: 1 },
] as const;

// The page shows text between backticks as code, without the backticks.
const shown = (text: string) => text.replaceAll("`", "");

const allHelp = Object.values(helpContent)
  .flatMap((modes) => Object.values(modes).flat())
  .map(shown);

// Answers every request that would leave this computer, so nothing reaches a
// real database, and returns the saves the app tried to make.
async function interceptSaves(page: Page) {
  const saves: string[] = [];
  await page.route(
    (url) => url.hostname !== "localhost",
    async (route) => {
      const request = route.request();
      if (!request.url().includes("/documents:commit")) return route.abort();
      saves.push(request.postData() ?? "");
      await route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { writeResults: [{}], commitTime: "2027-01-01T00:00:00Z" },
      });
    },
  );
  return saves;
}

for (const group of ["a", "b"] as const) {
  test(`group ${group} gets the right help and saves each answer to the right task`, async ({
    page,
  }) => {
    const saves = await interceptSaves(page);
    await page.goto(`/?group=${group}`);

    const start = page.getByRole("button", { name: "Start" });
    await page.getByRole("checkbox").check();
    await page.getByRole("radio", { name: "1 to less than 3 years" }).check();
    await expect(start).toBeDisabled();
    await page.getByRole("radio", { name: "Sometimes" }).check();
    await start.click();

    for (const [index, task] of tasks.entries()) {
      await expect(page.getByText(`Task ${index + 1} of 4`)).toBeVisible();

      if (task.button !== null) {
        await page.getByRole("button", { name: task.button }).click();
        const help = page.getByRole("region", { name: "Help", exact: true });
        const mode = expectedModes[group][task.id];
        await expect(help.getByRole("listitem")).toHaveText(
          helpContent[task.id][mode].map(shown),
        );
      }

      // Waits for the question, so the whole screen is there before checking it.
      const question = page.getByRole("region", { name: "Your answer" });
      await expect(question).toBeVisible();

      if (task.button === null) {
        await expect(page.getByRole("heading", { name: "Help", exact: true })).toHaveCount(0);
        const text = await page.getByRole("main").innerText();
        for (const point of allHelp) expect(text).not.toContain(point);
      }

      await question
        .getByRole("radio", { name: shown(answerOptions[task.id][task.answer]) })
        .check();
      await question
        .getByRole("group", { name: "How confident are you?" })
        .getByRole("radio", { name: String(task.confidence) })
        .check();
      expect(saves).toHaveLength(0);
      await question.getByRole("button", { name: "Submit" }).click();
    }

    await expect(page.getByText("Your answers have been saved.")).toBeVisible();
    expect(saves).toHaveLength(1);

    // Firestore wraps each value with its type, such as { stringValue: "A" }.
    const { fields } = JSON.parse(saves[0]).writes[0].update;
    expect(fields.group.stringValue).toBe(group);
    expect(fields.experience.stringValue).toBe("1-2");
    expect(fields.consoleUse.stringValue).toBe("sometimes");

    const results = fields.results.mapValue.fields;
    expect(Object.keys(results).sort()).toEqual(tasks.map(({ id }) => id).sort());
    for (const { id, answer, confidence } of tasks) {
      const result = results[id].mapValue.fields;
      expect(result.answer.stringValue, id).toBe(answer);
      expect(Number(result.confidence.integerValue), id).toBe(confidence);
      expect(Number(result.timeTakenMs.integerValue), id).toBeGreaterThan(0);
    }
  });
}
