import type { Difficulty, QuestionInput } from '../../types/quiz';

const createQuestion =
  (difficulty: Difficulty) =>
  (
    text: string,
    correctAnswer: string,
    wrongAnswers: [string, string, string],
    explanation: string,
  ): QuestionInput => ({ difficulty, text, correctAnswer, wrongAnswers, explanation });

/** Usage: easy('Question?', 'Right answer', ['Wrong', 'Wrong', 'Wrong'], 'Why.') */
export const easy = createQuestion('easy');
export const medium = createQuestion('medium');
export const hard = createQuestion('hard');
