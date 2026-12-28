import type { DifficultyFilter } from './quiz';

/** The history of one question. */
export type QuestionRecord = {
  correct: number;
  incorrect: number;
  /** Decides whether the question appears in Review Wrong Answers. */
  lastWasCorrect: boolean;
};

export type ScoreEntry = {
  id: string;
  title: string;
  difficulty: DifficultyFilter;
  score: number;
  total: number;
  /** ISO date and time */
  finishedAt: string;
};

export type DailyResult = {
  /** Local date, YYYY-MM-DD */
  date: string;
  score: number;
  total: number;
};

export type Progress = {
  records: Record<string, QuestionRecord>;
  scores: ScoreEntry[];
  daily: DailyResult | null;
};

export const emptyProgress: Progress = { records: {}, scores: [], daily: null };
