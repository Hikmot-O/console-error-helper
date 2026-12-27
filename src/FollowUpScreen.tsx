import { useEffect, useRef } from "react";
import CodePanel from "./CodePanel.tsx";
import ConsolePanel from "./ConsolePanel.tsx";
import QuestionPanel from "./QuestionPanel.tsx";
import { answerOptions, type AnswerId } from "./answerOptions.ts";
import { codeSamples, followUpMessages } from "./codeSamples.ts";
import type { FollowUpId } from "./studyConfig.ts";

type FollowUpScreenProps = {
  followUpId: FollowUpId;
  submitted: boolean;
  onSubmit: (answer: AnswerId, confidence: number, timeTakenMs: number) => void;
};

function FollowUpScreen({
  followUpId,
  submitted,
  onSubmit,
}: FollowUpScreenProps) {
  const startedAt = useRef(0);
  const introRef = useRef<HTMLParagraphElement>(null);
  const { code, location } = codeSamples[followUpId];

  // When the screen appears: start the timer, then go to the top of the page
  // and move focus to the instruction so screen readers announce it.
  useEffect(() => {
    startedAt.current = performance.now();
    window.scrollTo(0, 0);
    introRef.current?.focus({ preventScroll: true });
  }, []);

  function handleSubmit(answer: AnswerId, confidence: number) {
    onSubmit(answer, confidence, performance.now() - startedAt.current);
  }

  return (
    <>
      <p ref={introRef} tabIndex={-1} className="mt-3 outline-none">
        Answer recorded. Now use the code and console to work out what caused
        this error.
      </p>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <ConsolePanel
            message={followUpMessages[followUpId]}
            location={location}
          />
        </div>
        <div className="min-w-0 space-y-6">
          <CodePanel code={code} />
          <QuestionPanel
            options={answerOptions[followUpId]}
            submitted={submitted}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}

export default FollowUpScreen;
