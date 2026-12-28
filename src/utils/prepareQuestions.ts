import type { Answer, PreparedQuestion, Question } from '../types/quiz';
import { shuffle } from './random';

/** Puts the questions, and the answers of each question, in random order. */
export function prepareQuestions(questions: Question[]): PreparedQuestion[] {
  return shuffle(questions).map(({ wrongAnswers, ...question }) => ({
    ...question,
    options: shuffle([question.correctAnswer, ...wrongAnswers]),
  }));
}

/** Shuffles the questions of a finished or abandoned quiz to play it again. */
export function reshuffleQuestions(questions: PreparedQuestion[]): PreparedQuestion[] {
  return shuffle(questions).map((question) => ({
    ...question,
    options: shuffle(question.options),
  }));
}

export function countCorrect(questions: PreparedQuestion[], answers: Answer[]): number {
  return questions.filter((question, i) => question.correctAnswer === answers[i]).length;
}
