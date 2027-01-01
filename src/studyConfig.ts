export type Mode = "explain" | "guide";
export type Group = "a" | "b";

// The tasks in the order everyone sees them.
export const taskOrder = [
  "error-1",
  "follow-up-1",
  "error-2",
  "follow-up-2",
] as const;
export type TaskId = (typeof taskOrder)[number];
export type ErrorId = Extract<TaskId, `error-${number}`>;
export type FollowUpId = Extract<TaskId, `follow-up-${number}`>;

// The mode each group gets for each error. Follow-ups never have help.
export const modeOrder: Record<Group, Record<ErrorId, Mode>> = {
  a: { "error-1": "explain", "error-2": "guide" },
  b: { "error-1": "guide", "error-2": "explain" },
};

// If you change these ids, change firestore.rules too.
export const experienceOptions = [
  { id: "under-1", label: "Less than 1 year" },
  { id: "1-2", label: "1 to less than 3 years" },
  { id: "3-5", label: "3-5 years" },
  { id: "over-5", label: "More than 5 years" },
] as const;
export type ExperienceId = (typeof experienceOptions)[number]["id"];

// If you change these ids, change firestore.rules too.
export const consoleUseOptions = [
  { id: "never", label: "Never" },
  { id: "sometimes", label: "Sometimes" },
  { id: "often", label: "Often" },
] as const;
export type ConsoleUseId = (typeof consoleUseOptions)[number]["id"];
