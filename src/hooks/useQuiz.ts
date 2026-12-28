import { useReducer } from 'react';

import type { Answer, PreparedQuestion, Question, Quiz } from '../types/quiz';
import { prepareQuestions, reshuffleQuestions } from '../utils/prepareQuestions';

// Each screen carries only the data it needs, so TypeScript can prove that,
// for example, there is always a quiz while a question is on screen.
type QuizState =
  | { screen: 'start' }
  | { screen: 'progress' }
  | {
      screen: 'question';
      /** Different for every quiz started, including restarts */
      sessionId: number;
      quiz: Quiz;
      questions: PreparedQuestion[];
      index: number;
      /** answers[i] is the answer to questions[i] */
      answers: Answer[];
    }
  | {
      screen: 'results';
      quiz: Quiz;
      questions: PreparedQuestion[];
      answers: Answer[];
    };

type QuizAction =
  | { type: 'start'; sessionId: number; quiz: Quiz; questions: PreparedQuestion[] }
  | { type: 'answer'; answer: Answer }
  | { type: 'next' }
  | { type: 'goHome' }
  | { type: 'openProgress' };

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      if (action.questions.length === 0) return state;
      return {
        screen: 'question',
        sessionId: action.sessionId,
        quiz: action.quiz,
        questions: action.questions,
        index: 0,
        answers: [],
      };

    case 'answer': {
      if (state.screen !== 'question') return state;
      const isAlreadyAnswered = state.answers.length > state.index;
      if (isAlreadyAnswered) return state;
      return { ...state, answers: [...state.answers, action.answer] };
    }

    case 'next': {
      if (state.screen !== 'question') return state;
      const isAnswered = state.answers.length > state.index;
      if (!isAnswered) return state;
      const isLast = state.index === state.questions.length - 1;
      if (!isLast) return { ...state, index: state.index + 1 };
      const { quiz, questions, answers } = state;
      return { screen: 'results', quiz, questions, answers };
    }

    case 'goHome':
      return { screen: 'start' };

    case 'openProgress':
      return { screen: 'progress' };
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, { screen: 'start' });

  return {
    state,
    start: (quiz: Quiz, questions: Question[]) =>
      dispatch({
        type: 'start',
        sessionId: Date.now(),
        quiz,
        questions: prepareQuestions(questions),
      }),
    /** Plays the same questions again in a new order. */
    restart: (quiz: Quiz, questions: PreparedQuestion[]) =>
      dispatch({
        type: 'start',
        sessionId: Date.now(),
        quiz,
        questions: reshuffleQuestions(questions),
      }),
    answer: (answer: Answer) => dispatch({ type: 'answer', answer }),
    next: () => dispatch({ type: 'next' }),
    goHome: () => dispatch({ type: 'goHome' }),
    openProgress: () => dispatch({ type: 'openProgress' }),
  };
}
