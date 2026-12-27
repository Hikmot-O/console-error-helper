import { useState } from "react";
import ErrorScreen from "./ErrorScreen.tsx";
import FollowUpScreen from "./FollowUpScreen.tsx";
import type { AnswerId } from "./answerOptions.ts";
import { getGroup } from "./getGroup.ts";
import { modeOrder, taskOrder, type TaskId } from "./studyConfig.ts";

type StudyResponse = {
  taskId: TaskId;
  answer: AnswerId;
  confidence: number;
  timeTakenMs: number;
};

const group = getGroup();

function App() {
  // One entry per task. Kept in memory only, so a refresh clears it.
  // Firebase will save it later.
  const [responses, setResponses] = useState<StudyResponse[]>([]);

  // Each submitted answer moves on to the next task. The last one stays open.
  const finished = responses.length === taskOrder.length;
  const taskId = taskOrder[finished ? taskOrder.length - 1 : responses.length];

  function handleSubmit(
    answer: AnswerId,
    confidence: number,
    timeTakenMs: number,
  ) {
    setResponses([
      ...responses,
      { taskId, answer, confidence, timeTakenMs: Math.round(timeTakenMs) },
    ]);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-brand">Console Error Helper</h1>
      {group === null ? (
        <p className="mt-6">
          This link isn't complete. Please use the full link you were given.
        </p>
      ) : taskId === "error-1" ? (
        <ErrorScreen
          errorId={taskId}
          mode={modeOrder[group][0]}
          onSubmit={handleSubmit}
        />
      ) : (
        <FollowUpScreen
          followUpId={taskId}
          submitted={finished}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  );
}

export default App;
