import type { Progress } from '../types/progress';
import type { DifficultyFilter, Question } from '../types/quiz';
import { getDayNumber } from './date';
import { createSeededRandom, shuffle } from './random';

export const DAILY_QUESTION_COUNT = 10;
/** The most questions in one topic quiz. A topic can have more in its bank. */
export const TOPIC_QUESTION_COUNT = 20;

export function filterByDifficulty(
  questions: Question[],
  difficulty: DifficultyFilter,
): Question[] {
  return difficulty === 'all'
    ? questions
    : questions.filter((question) => question.difficulty === difficulty);
}

/**
 * Picks random questions without repeats. Questions the player has answered
 * least often come first, so new ones appear before old ones return.
 */
export function pickQuestions(
  questions: Question[],
  count: number,
  records: Progress['records'],
): Question[] {
  const timesAnswered = ({ id }: Question) => {
    const record = records[id];
    return record ? record.correct + record.incorrect : 0;
  };

  return shuffle(questions)
    .sort((a, b) => timesAnswered(a) - timesAnswered(b))
    .slice(0, count);
}

/**
 * The same questions for everyone on a given date. The bank is shuffled once
 * with a fixed seed and dealt out day by day, so no question returns until the
 * whole bank has been used.
 */
export function pickDailyQuestions(questions: Question[], date: Date): Question[] {
  const deck = shuffle(questions, createSeededRandom(1961));
  const start = getDayNumber(date) * DAILY_QUESTION_COUNT;
  return Array.from(
    { length: Math.min(DAILY_QUESTION_COUNT, deck.length) },
    (_, i) => deck[(start + i) % deck.length],
  );
}
