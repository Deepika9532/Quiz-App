import type { Progress } from '../types/progress';
import type { Question } from '../types/quiz';

export type Statistics = {
  /** Questions available */
  total: number;
  /** Different questions answered at least once */
  answered: number;
  /** All answers ever given, including repeats */
  correct: number;
  incorrect: number;
  /** 0 to 100, or null before the first answer */
  accuracy: number | null;
};

export function getStatistics(
  questions: Question[],
  records: Progress['records'],
): Statistics {
  let answered = 0;
  let correct = 0;
  let incorrect = 0;

  questions.forEach(({ id }) => {
    const record = records[id];
    if (!record) return;
    answered += 1;
    correct += record.correct;
    incorrect += record.incorrect;
  });

  const attempts = correct + incorrect;
  const accuracy = attempts === 0 ? null : Math.round((correct / attempts) * 100);
  return { total: questions.length, answered, correct, incorrect, accuracy };
}

/** Questions whose most recent answer was wrong. */
export function getWrongQuestions(
  questions: Question[],
  records: Progress['records'],
): Question[] {
  return questions.filter(({ id }) => records[id]?.lastWasCorrect === false);
}
