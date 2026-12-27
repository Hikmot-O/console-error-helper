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
