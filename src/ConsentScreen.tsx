import { useState, type FormEvent } from "react";
import Button from "./Button.tsx";
import Choice from "./Choice.tsx";
import {
  consoleUseOptions,
  experienceOptions,
  type ConsoleUseId,
  type ExperienceId,
} from "./studyConfig.ts";
import type { Background } from "./studyRecord.ts";

type ConsentScreenProps = {
  onStart: (background: Background) => void;
};

function ConsentScreen({ onStart }: ConsentScreenProps) {
  const [agreed, setAgreed] = useState(false);
  const [experience, setExperience] = useState<ExperienceId | null>(null);
  const [consoleUse, setConsoleUse] = useState<ConsoleUseId | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!agreed || experience === null || consoleUse === null) return;
    onStart({ experience, consoleUse });
  }

  return (
    <section
      aria-labelledby="consent-heading"
      className="mt-6 max-w-2xl rounded-xl border border-ink/15 bg-white p-6"
    >
      <h2 id="consent-heading" className="text-xl font-semibold">
        Before you start
      </h2>
      <p className="mt-4">
        This is a short study about how developers understand console errors.
        You'll look at four pieces of code and answer a few questions. It takes
        about 10-15 minutes and works best in Chrome or Edge on a laptop.
      </p>
      <p className="mt-4">
        I'll save your answers, confidence, time taken, coding experience and
        how often you use the browser console. I won't ask for your name or
        email. Taking part is voluntary. You can close the page at any time, and
        nothing is saved unless you finish. Because your answers are anonymous,
        I can't remove them once they're saved.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <Choice
          type="checkbox"
          name="consent"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
        >
          I'm 18 or older and I agree to take part.
        </Choice>

        <fieldset>
          <legend className="font-medium">
            How long have you been writing code?
          </legend>
          <div className="mt-2 space-y-2">
            {experienceOptions.map(({ id, label }) => (
              <Choice
                key={id}
                type="radio"
                name="experience"
                value={id}
                checked={experience === id}
                onChange={() => setExperience(id)}
              >
                {label}
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-medium">
            How often do you use the browser console to find errors?
          </legend>
          <div className="mt-2 space-y-2">
            {consoleUseOptions.map(({ id, label }) => (
              <Choice
                key={id}
                type="radio"
                name="console-use"
                value={id}
                checked={consoleUse === id}
                onChange={() => setConsoleUse(id)}
              >
                {label}
              </Choice>
            ))}
          </div>
        </fieldset>

        <Button
          type="submit"
          disabled={!agreed || experience === null || consoleUse === null}
        >
          Start
        </Button>
      </form>
    </section>
  );
}

export default ConsentScreen;
