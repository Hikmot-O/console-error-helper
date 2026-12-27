export type Mode = "explain" | "guide";
export type Group = "a" | "b";

// The tasks in the order everyone sees them.
// Add "error-2" and "follow-up-2" here once they are built.
export const taskOrder = ["error-1", "follow-up-1"] as const;
export type TaskId = (typeof taskOrder)[number];
export type ErrorId = Extract<TaskId, `error-${number}`>;
export type FollowUpId = Extract<TaskId, `follow-up-${number}`>;

// The mode each group gets for error 1 and error 2. Follow-ups never have help.
export const modeOrder: Record<Group, [Mode, Mode]> = {
  a: ["explain", "guide"],
  b: ["guide", "explain"],
};
