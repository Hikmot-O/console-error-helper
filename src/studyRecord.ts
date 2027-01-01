import type { AnswerId } from "./answerOptions.ts";
import type {
  ConsoleUseId,
  ExperienceId,
  Group,
  TaskId,
} from "./studyConfig.ts";

export type TaskResponse = {
  taskId: TaskId;
  answer: AnswerId;
  confidence: number;
  timeTakenMs: number;
};

// What people tell us before they start.
export type Background = {
  experience: ExperienceId;
  consoleUse: ConsoleUseId;
};

export type Participant = Background & {
  // Random, so it can't be linked to a person.
  id: string;
};

export type StudyRecord = Participant & {
  group: Group;
  responses: TaskResponse[];
};
