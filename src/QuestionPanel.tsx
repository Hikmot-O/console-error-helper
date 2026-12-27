import { useState, type FormEvent } from "react";
import TextWithCode from "./TextWithCode.tsx";
import { answerIds, type AnswerId } from "./answerOptions.ts";

const confidenceLevels = [1, 2, 3, 4, 5];

type QuestionPanelProps = {
  options: Record<AnswerId, string>;
  submitted: boolean;
  onSubmit: (answer: AnswerId, confidence: number) => void;
};

function QuestionPanel({ options, submitted, onSubmit }: QuestionPanelProps) {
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

      {!submitted && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-6">
          <fieldset>
            <legend className="font-medium">What caused the error?</legend>
            <div className="mt-2 space-y-2">
              {answerIds.map((id) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-ink/15 p-3 has-checked:border-brand has-checked:bg-brand/5"
                >
                  <input
                    type="radio"
                    name="answer"
                    value={id}
                    checked={answer === id}
                    onChange={() => setAnswer(id)}
                    className="mt-1 size-4 shrink-0 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  />
                  <TextWithCode text={options[id]} />
                </label>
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
                  {level === 1 && <span className="text-sm">not at all</span>}
                  {level === 5 && <span className="text-sm">very</span>}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={answer === null || confidence === null}
            className="cursor-pointer rounded-lg bg-brand px-4 py-2.5 font-medium text-white hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/70"
          >
            Submit
          </button>
        </form>
      )}

      <p role="status" className={submitted ? "mt-4" : undefined}>
        {submitted && "Answer recorded"}
      </p>
    </section>
  );
}

export default QuestionPanel;
