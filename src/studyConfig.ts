export type Mode = "explain" | "guide";
export type Group = "a" | "b";

// The errors in the order participants see them. Add the other three here.
export const errorOrder = ["undefined-property"] as const;
export type ErrorId = (typeof errorOrder)[number];

// The mode each group gets for the 1st, 2nd, 3rd and 4th error.
export const modeOrder: Record<Group, Mode[]> = {
  a: ["explain", "guide", "explain", "guide"],
  b: ["guide", "explain", "guide", "explain"],
};
