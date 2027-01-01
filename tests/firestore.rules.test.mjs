// Tests firestore.rules against the local Firestore emulator.
// Run with: npm run test:rules
import { readFileSync } from "node:fs";
import { after, before, beforeEach, test } from "node:test";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";

const id = "3f2b8c1e-5d47-4a90-b6e1-0c9d7a2f4b58";
let env;
let db;

function result(changes = {}) {
  return { answer: "A", confidence: 3, timeTakenMs: 42000, ...changes };
}

function record(changes = {}) {
  return {
    group: "a",
    experience: "1-2",
    consoleUse: "sometimes",
    results: {
      "error-1": result(),
      "follow-up-1": result(),
      "error-2": result(),
      "follow-up-2": result(),
    },
    ...changes,
  };
}

function without(data, field) {
  const copy = { ...data };
  delete copy[field];
  return copy;
}

function withResult(changes, taskId = "follow-up-2") {
  const valid = record();
  return { ...valid, results: { ...valid.results, [taskId]: result(changes) } };
}

const save = (data, recordId = id) => setDoc(doc(db, "responses", recordId), data);

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-console-error-helper",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
      rules: readFileSync("firestore.rules", "utf8"),
    },
  });
  db = env.unauthenticatedContext().firestore();
});
beforeEach(() => env.clearFirestore());
after(() => env.cleanup());

test("a valid record can be created", async () => {
  await assertSucceeds(save(record()));
});

test("every group, experience, console use, answer and confidence choice is accepted", async () => {
  const newId = () => crypto.randomUUID();
  for (const group of ["a", "b"]) await assertSucceeds(save(record({ group }), newId()));
  for (const experience of ["under-1", "1-2", "3-5", "over-5"])
    await assertSucceeds(save(record({ experience }), newId()));
  for (const consoleUse of ["never", "sometimes", "often"])
    await assertSucceeds(save(record({ consoleUse }), newId()));
  for (const answer of ["A", "B", "C", "D"])
    await assertSucceeds(save(withResult({ answer }), newId()));
  for (const confidence of [1, 2, 3, 4, 5])
    await assertSucceeds(save(withResult({ confidence }), newId()));
});

const invalidRecords = {
  "an unknown group": record({ group: "c" }),
  "an unknown experience": record({ experience: "lots" }),
  "an unknown console use": record({ consoleUse: "always" }),
  "an extra field, such as a name": record({ name: "Ada" }),
  "no group": without(record(), "group"),
  "no experience": without(record(), "experience"),
  "no console use": without(record(), "consoleUse"),
  "no results": without(record(), "results"),
  "results that aren't a map": record({ results: "A" }),
  "a missing task": record({ results: without(record().results, "error-2") }),
  "an extra task": record({ results: { ...record().results, "error-3": result() } }),
  "an unknown answer": withResult({ answer: "E" }),
  "confidence 0": withResult({ confidence: 0 }),
  "confidence 6": withResult({ confidence: 6 }),
  "confidence 2.5": withResult({ confidence: 2.5 }),
  "confidence as text": withResult({ confidence: "3" }),
  "a negative time": withResult({ timeTakenMs: -1 }),
  "a huge time": withResult({ timeTakenMs: 604800001 }),
  "an extra field in a result": withResult({ note: "hello" }),
};
for (const [name, data] of Object.entries(invalidRecords)) {
  test(`a record with ${name} is refused`, async () => {
    await assertFails(save(data));
  });
}

for (const taskId of ["error-1", "follow-up-1", "error-2", "follow-up-2"]) {
  test(`a bad answer in ${taskId} is refused`, async () => {
    await assertFails(save(withResult({ answer: "E" }, taskId)));
  });
}

test("an id that isn't random is refused", async () => {
  await assertFails(save(record(), "ada"));
});

test("a saved record can't be read, listed, edited, replaced or deleted", async () => {
  await assertSucceeds(save(record()));
  const saved = doc(db, "responses", id);
  await assertFails(getDoc(saved));
  await assertFails(getDocs(collection(db, "responses")));
  await assertFails(updateDoc(saved, { group: "b" }));
  await assertFails(save(record({ group: "b" })));
  await assertFails(deleteDoc(saved));
});

test("other collections can't be written or read", async () => {
  await assertFails(setDoc(doc(db, "other", id), record()));
  await assertFails(getDoc(doc(db, "other", id)));
});
