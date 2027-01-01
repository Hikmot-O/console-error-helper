import { getApps, initializeApp } from "firebase/app";
// The "lite" version reports an error when the network is down. The full
// version would wait silently instead, so "Try again" would never appear.
import { doc, getFirestore, setDoc } from "firebase/firestore/lite";
import type { StudyRecord } from "./studyRecord.ts";

function getDatabase() {
  const app =
    getApps()[0] ??
    initializeApp({
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    });
  return getFirestore(app);
}

// Saves one record under its random id. Trying again uses the same id, so a
// person can never end up with two records.
export async function saveRecord(record: StudyRecord) {
  const { id, group, experience, consoleUse, responses } = record;
  const results = Object.fromEntries(
    responses.map(({ taskId, answer, confidence, timeTakenMs }) => [
      taskId,
      { answer, confidence, timeTakenMs },
    ]),
  );
  await setDoc(doc(getDatabase(), "responses", id), {
    group,
    experience,
    consoleUse,
    results,
  });
}
