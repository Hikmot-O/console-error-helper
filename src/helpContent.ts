import type { ErrorId, Mode } from "./studyConfig.ts";

// Placeholder text: to be written by the researcher.
// Keep both modes similar in length for each error.
export const helpContent: Record<ErrorId, Record<Mode, string[]>> = {
  "undefined-property": {
    explain: ["Placeholder E1", "Placeholder E2", "Placeholder E3"],
    guide: ["Placeholder G1", "Placeholder G2", "Placeholder G3"],
  },
};
