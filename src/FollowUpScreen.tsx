import { useEffect, useRef } from "react";
import CodePanel from "./CodePanel.tsx";
import ConsolePanel from "./ConsolePanel.tsx";
import QuestionPanel from "./QuestionPanel.tsx";
import ScreenIntro from "./ScreenIntro.tsx";
import { answerOptions, type AnswerId } from "./answerOptions.ts";
import { codeSamples, followUpMessages } from "./codeSamples.ts";
import type { FollowUpId } from "./studyConfig.ts";

type FollowUpScreenProps = {
  followUpId: FollowUpId;
  progress: string;
  onSubmit: (answer: AnswerId, confidence: number, timeTakenMs: number) => void;
};

function FollowUpScreen({
  followUpId,
  progress,
  onSubmit,
}: FollowUpScreenProps) {
  const startedAt = useRef(0);
  const { code, location } = codeSamples[followUpId];

  // Start the timer when the screen appears.
  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  function handleSubmit(answer: AnswerId, confidence: number) {
    onSubmit(answer, confidence, performance.now() - startedAt.current);
  }

  return (
    <>
      <ScreenIntro progress={progress}>
        This is a new piece of code. This time there's no help. Use the code and
        console to work out what caused the error.
      </ScreenIntro>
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
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </>
  );
}

export default FollowUpScreen;
