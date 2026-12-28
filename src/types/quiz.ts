import type { ComponentProps } from 'react';
import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export type Difficulty = 'easy' | 'medium' | 'hard';
export type DifficultyFilter = 'all' | Difficulty;

/** A question as it is written in the data files. */
export type QuestionInput = {
  difficulty: Difficulty;
  text: string;
  correctAnswer: string;
  wrongAnswers: [string, string, string];
  explanation: string;
};

/** A question with the id and topic that src/data/topics.ts adds to it. */
export type Question = QuestionInput & {
  id: string;
  topicId: string;
};

/** A question ready to be shown: its answers are in random order. */
export type PreparedQuestion = {
  id: string;
  topicId: string;
  difficulty: Difficulty;
  text: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  questions: Question[];
};

export type QuizMode =
  | 'topic'
  | 'daily'
  | 'random'
  | 'challenge20'
  | 'challenge50'
  | 'timed'
  | 'review';

/** Everything about a quiz except its questions. */
export type Quiz = {
  mode: QuizMode;
  title: string;
  difficulty: DifficultyFilter;
  /** Only timed quizzes have a limit. */
  secondsPerQuestion?: number;
};

/** null means the time ran out before the player chose an answer. */
export type Answer = string | null;
