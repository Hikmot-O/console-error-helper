import type { Group } from "./studyConfig.ts";

// Reads the group from the link, for example /?group=a.
export function getGroup(): Group | null {
  const group = new URLSearchParams(window.location.search).get("group");
  return group === "a" || group === "b" ? group : null;
}
