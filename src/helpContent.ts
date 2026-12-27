import type { ErrorId, Mode } from "./studyConfig.ts";

// Keep both modes similar in length for each error.
// Text between backticks is shown as code.
export const helpContent: Record<ErrorId, Record<Mode, string[]>> = {
  "error-1": {
    explain: [
      "The error means the code tried to read `name` from something with no value.",
      "Arrays count from 0, so the three products are at positions 0, 1 and 2.",
      "`products.length` is 3, and there is nothing at that position.",
    ],
    guide: [
      "The error says something was undefined. Which variable is `name` being read from?",
      "Where does that variable get its value, and which position does it ask for?",
      "If you count the products from 0, what is at that position?",
    ],
  },
  "error-2": {
    explain: [
      "The error means the code called `map` on something that doesn't have it.",
      "Arrays have `map`, but `response` is an object that contains an array.",
      "On line 7, `items` holds that whole object, so there is no `map` to call.",
    ],
    guide: [
      "The error says `items.map` is not a function. What kind of value has `map`?",
      "Where does `items` get its value, and what does that value look like?",
      "Which part of `response` holds the three product names?",
    ],
  },
};
