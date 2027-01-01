import Button from "./Button.tsx";
import TextWithCode from "./TextWithCode.tsx";
import { answerOptions } from "./answerOptions.ts";
import type { TaskResponse } from "./studyRecord.ts";
import { useFocusOnMount } from "./useFocusOnMount.ts";

export type SaveStatus = "saving" | "saved" | "failed";

const messages: Record<SaveStatus, string> = {
  saving: "Saving your answers. Please keep this page open.",
  saved: "Your answers have been saved. Thank you for taking part!",
  failed:
    "Your answers couldn't be saved. Please keep this page open, check your internet connection and try again.",
};

type FinishScreenProps = {
  status: SaveStatus;
  responses: TaskResponse[];
  onTryAgain: () => void;
};

function FinishScreen({ status, responses, onTryAgain }: FinishScreenProps) {
  const messageRef = useFocusOnMount<HTMLParagraphElement>();

  return (
    <div className="mt-3 max-w-2xl">
      <p
        ref={messageRef}
        tabIndex={-1}
        role="status"
        className="w-fit font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {messages[status]}
      </p>
      {status === "failed" && (
        <Button type="button" onClick={onTryAgain} className="mt-4">
          Try again
        </Button>
      )}
      {status !== "saved" && (
        <section
          aria-labelledby="answers-heading"
          className="mt-6 rounded-xl border border-ink/15 bg-white p-6"
        >
          <h2 id="answers-heading" className="text-xl font-semibold">
            Your answers
          </h2>
          <ol className="mt-4 space-y-4">
            {responses.map(({ taskId, answer, confidence }, index) => (
              <li key={taskId}>
                <p className="font-medium">Task {index + 1}</p>
                <p>
                  <TextWithCode text={answerOptions[taskId][answer]} />
                </p>
                <p>Confidence: {confidence} out of 5</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

export default FinishScreen;
