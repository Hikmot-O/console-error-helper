import CodePanel from "./CodePanel.tsx";
import ConsolePanel from "./ConsolePanel.tsx";
import HelpPanel from "./HelpPanel.tsx";
import QuestionPanel from "./QuestionPanel.tsx";
import Shop from "./Shop.tsx";
import { codeSamples } from "./codeSamples.ts";
import { getGroup } from "./getGroup.ts";
import { helpContent } from "./helpContent.ts";
import { errorOrder, modeOrder } from "./studyConfig.ts";
import { useLastError } from "./useLastError.ts";

const group = getGroup();

// Only the first error exists so far. This becomes state once there are more.
const errorIndex = 0;

function App() {
  const message = useLastError();

  if (group === null) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold text-brand">Console Error Helper</h1>
        <p className="mt-6">
          This link isn't complete. Please use the full link you were given.
        </p>
      </main>
    );
  }

  const errorId = errorOrder[errorIndex];
  const { code, location } = codeSamples[errorId];
  const mode = modeOrder[group][errorIndex];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-brand">Console Error Helper</h1>
      <p className="mt-3">
        Click the button, then use the code, console and help to work out what
        caused the error.
      </p>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <Shop />
          <ConsolePanel message={message} location={location} />
        </div>
        {message && (
          <div className="min-w-0 space-y-6">
            <CodePanel code={code} />
            <HelpPanel points={helpContent[errorId][mode]} />
            <QuestionPanel />
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
