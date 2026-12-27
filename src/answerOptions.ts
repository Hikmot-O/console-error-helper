import type { TaskId } from "./studyConfig.ts";

export const answerIds = ["A", "B", "C", "D"] as const;
export type AnswerId = (typeof answerIds)[number];

// Don't mark the correct answers here or anywhere else in the repo.
// Text between backticks is shown as code.
export const answerOptions: Record<TaskId, Record<AnswerId, string>> = {
  "error-1": {
    A: "Line 9 uses the wrong property name for a product",
    B: "Line 8 looks for a product past the end of the list",
    C: "The products had not loaded when the button was clicked",
    D: "`setDeal` was given text in the wrong format",
  },
  "follow-up-1": {
    A: "`toUpperCase` cannot be used on city names",
    B: "The list changed while the loop was running",
    C: "One of the city names is written incorrectly",
    D: "The loop runs one time too many",
  },
  "error-2": {
    A: "Line 7 uses the whole response instead of the list inside it",
    B: "Line 8 gives `map` the wrong kind of function",
    C: "The response had not arrived when the button was clicked",
    D: "One of the product names is not written as text",
  },
  "follow-up-2": {
    A: "`initials` was empty when the loop started",
    B: "`member[0]` cannot be used on a name",
    C: "The code loops over the whole team instead of its members",
    D: "`forEach` needs a number to know when to stop",
  },
};
