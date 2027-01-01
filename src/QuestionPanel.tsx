import { useState, type FormEvent } from "react";
import Button from "./Button.tsx";
import Choice from "./Choice.tsx";
import TextWithCode from "./TextWithCode.tsx";
import { answerIds, type AnswerId } from "./answerOptions.ts";

const confidenceLevels = [1, 2, 3, 4, 5];

type QuestionPanelProps = {
  options: Record<AnswerId, string>;
  onSubmit: (answer: AnswerId, confidence: number) => void;
};

function QuestionPanel({ options, onSubmit }: QuestionPanelProps) {
  const [answer, setAnswer] = useState<AnswerId | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (answer === null || confidence === null) return;
    onSubmit(answer, confidence);
  }

  return (
    <section
      aria-labelledby="question-heading"
      className="rounded-xl border border-ink/15 bg-white p-6"
    >
      <h2 id="question-heading" className="text-xl font-semibold">
        Your answer
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-6">
        <fieldset>
          <legend className="font-medium">What caused the error?</legend>
          <div className="mt-2 space-y-2">
            {answerIds.map((id) => (
              <Choice
                key={id}
                type="radio"
                name="answer"
                value={id}
                checked={answer === id}
                onChange={() => setAnswer(id)}
              >
                <TextWithCode text={options[id]} />
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-medium">How confident are you?</legend>
          <div className="mt-2 grid grid-cols-5 gap-2 text-center">
            {confidenceLevels.map((level) => (
              <label
                key={level}
                className="flex cursor-pointer flex-col items-center gap-1 py-2"
              >
                <input
                  type="radio"
                  name="confidence"
                  value={level}
                  checked={confidence === level}
                  onChange={() => setConfidence(level)}
                  className="size-4 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                />
                <span>{level}</span>
                {level === 1 && <span>not at all</span>}
                {level === 5 && <span>very</span>}
              </label>
            ))}
          </div>
        </fieldset>

        <Button
          type="submit"
          disabled={answer === null || confidence === null}
        >
          Submit
        </Button>
      </form>
    </section>
  );
}

export default QuestionPanel;
