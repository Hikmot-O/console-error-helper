import { useState } from "react";
import ConsentScreen from "./ConsentScreen.tsx";
import ErrorScreen from "./ErrorScreen.tsx";
import FinishScreen, { type SaveStatus } from "./FinishScreen.tsx";
import FollowUpScreen from "./FollowUpScreen.tsx";
import type { AnswerId } from "./answerOptions.ts";
import { getGroup } from "./getGroup.ts";
import { saveRecord } from "./saveRecord.ts";
import { modeOrder, taskOrder } from "./studyConfig.ts";
import type { Background, Participant, TaskResponse } from "./studyRecord.ts";

const group = getGroup();

function App() {
  const [participant, setParticipant] = useState<Participant | null>(null);
  // One entry per task. Kept in memory until the end, so nothing is saved
  // unless the person finishes.
  const [responses, setResponses] = useState<TaskResponse[]>([]);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saving");

  // Each submitted answer moves on to the next task.
  const finished = responses.length === taskOrder.length;
  const taskId = taskOrder[responses.length];
  const progress = `Task ${responses.length + 1} of ${taskOrder.length}`;

  function handleStart(background: Background) {
    setParticipant({ id: crypto.randomUUID(), ...background });
  }

  async function save(allResponses: TaskResponse[]) {
    if (participant === null || group === null) return;
    setSaveStatus("saving");
    try {
      await saveRecord({ ...participant, group, responses: allResponses });
      setSaveStatus("saved");
    } catch (error) {
      console.error("Saving failed:", error);
      setSaveStatus("failed");
    }
  }

  function handleSubmit(
    answer: AnswerId,
    confidence: number,
    timeTakenMs: number,
  ) {
    const allResponses = [
      ...responses,
      { taskId, answer, confidence, timeTakenMs: Math.round(timeTakenMs) },
    ];
    setResponses(allResponses);
    if (allResponses.length === taskOrder.length) void save(allResponses);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-brand">Console Error Helper</h1>
      {group === null ? (
        <p className="mt-6">
          This link isn't complete. Please use the full link you were given.
        </p>
      ) : participant === null ? (
        <ConsentScreen onStart={handleStart} />
      ) : finished ? (
        <FinishScreen
          status={saveStatus}
          responses={responses}
          onTryAgain={() => void save(responses)}
        />
      ) : taskId === "error-1" || taskId === "error-2" ? (
        <ErrorScreen
          key={taskId}
          errorId={taskId}
          mode={modeOrder[group][taskId]}
          progress={progress}
          onSubmit={handleSubmit}
        />
      ) : (
        <FollowUpScreen
          key={taskId}
          followUpId={taskId}
          progress={progress}
          onSubmit={handleSubmit}
        />
      )}
    </main>
  );
}

export default App;
