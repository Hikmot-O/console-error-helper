import CodePanel from "./CodePanel.tsx";
import ConsolePanel from "./ConsolePanel.tsx";
import HelpPanel from "./HelpPanel.tsx";
import NewArrivals from "./NewArrivals.tsx";
import QuestionPanel from "./QuestionPanel.tsx";
import ScreenIntro from "./ScreenIntro.tsx";
import Shop from "./Shop.tsx";
import { answerOptions, type AnswerId } from "./answerOptions.ts";
import { codeSamples } from "./codeSamples.ts";
import { helpContent } from "./helpContent.ts";
import type { ErrorId, Mode } from "./studyConfig.ts";
import { useLastError } from "./useLastError.ts";

const shops = { "error-1": Shop, "error-2": NewArrivals };

type ErrorScreenProps = {
  errorId: ErrorId;
  mode: Mode;
  afterAnswer: boolean;
  onSubmit: (answer: AnswerId, confidence: number, timeTakenMs: number) => void;
};

function ErrorScreen({
  errorId,
  mode,
  afterAnswer,
  onSubmit,
}: ErrorScreenProps) {
  const error = useLastError();
  const ShopView = shops[errorId];
  const { code, location } = codeSamples[errorId];

  function handleSubmit(answer: AnswerId, confidence: number) {
    if (error === null) return;
    onSubmit(answer, confidence, performance.now() - error.startedAt);
  }

  return (
    <>
      <ScreenIntro afterAnswer={afterAnswer}>
        Click the button, then use the code, console and help to work out what
        caused the error.
      </ScreenIntro>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <ShopView />
          <ConsolePanel message={error?.message ?? ""} location={location} />
        </div>
        {error && (
          <div className="min-w-0 space-y-6">
            <CodePanel code={code} />
            <HelpPanel points={helpContent[errorId][mode]} />
            <QuestionPanel
              options={answerOptions[errorId]}
              onSubmit={handleSubmit}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default ErrorScreen;
