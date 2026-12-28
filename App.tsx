import { useEffect, useRef, useState } from 'react';
import { Alert, BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { allQuestions, topics } from './src/data/topics';
import { useProgress } from './src/hooks/useProgress';
import { useQuiz } from './src/hooks/useQuiz';
import { ProgressScreen } from './src/screens/progress/ProgressScreen';
import { QuestionScreen } from './src/screens/question/QuestionScreen';
import { ResultsScreen } from './src/screens/results/ResultsScreen';
import { StartScreen } from './src/screens/start/StartScreen';
import { colors } from './src/theme/theme';
import type {
  Answer,
  DifficultyFilter,
  PreparedQuestion,
  QuizMode,
  Topic,
} from './src/types/quiz';
import { getDateKey } from './src/utils/date';
import { countCorrect } from './src/utils/prepareQuestions';
import {
  filterByDifficulty,
  pickDailyQuestions,
  pickQuestions,
  TOPIC_QUESTION_COUNT,
} from './src/utils/selectQuestions';
import { getWrongQuestions } from './src/utils/statistics';

export default function App() {
  const { state, start, restart, answer, next, goHome, openProgress } = useQuiz();
  const { progress, recordAnswer, recordResult, resetProgress } = useProgress();
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');

  // Two fast taps can arrive before the screen updates. These remember what has
  // been saved, so an answer or a finished quiz is never counted twice.
  const lastRecordedQuestion = useRef<PreparedQuestion | null>(null);
  const lastRecordedQuiz = useRef<PreparedQuestion[] | null>(null);

  const startTopic = (topic: Topic) => {
    if (!progress) return;
    start(
      { mode: 'topic', title: topic.title, difficulty },
      pickQuestions(
        filterByDifficulty(topic.questions, difficulty),
        TOPIC_QUESTION_COUNT,
        progress.records,
      ),
    );
  };

  const startMode = (mode: Exclude<QuizMode, 'topic'>) => {
    if (!progress) return;
    const { records } = progress;
    const pick = (count: number) =>
      pickQuestions(filterByDifficulty(allQuestions, difficulty), count, records);

    switch (mode) {
      case 'daily':
        return start(
          { mode, title: 'Daily Russia Quiz', difficulty: 'all' },
          pickDailyQuestions(allQuestions, new Date()),
        );
      case 'random':
        return start({ mode, title: 'Random Quiz', difficulty }, pick(10));
      case 'timed':
        return start(
          { mode, title: 'Timed Quiz', difficulty, secondsPerQuestion: 20 },
          pick(20),
        );
      case 'challenge20':
        return start({ mode, title: '20-Question Challenge', difficulty }, pick(20));
      case 'challenge50':
        return start({ mode, title: '50-Question Challenge', difficulty }, pick(50));
      case 'review':
        return start(
          { mode, title: 'Review Wrong Answers', difficulty: 'all' },
          getWrongQuestions(allQuestions, records),
        );
    }
  };

  const handleAnswer = (selected: Answer) => {
    if (state.screen !== 'question') return;
    const question = state.questions[state.index];
    if (lastRecordedQuestion.current === question) return;
    lastRecordedQuestion.current = question;
    recordAnswer(question.id, selected === question.correctAnswer);
    answer(selected);
  };

  const handleNext = () => {
    if (state.screen !== 'question') return;
    const { quiz, questions, answers, index } = state;
    const isFinished = index === questions.length - 1 && answers.length === questions.length;
    if (isFinished && lastRecordedQuiz.current !== questions) {
      lastRecordedQuiz.current = questions;
      recordResult(quiz, countCorrect(questions, answers), questions.length);
    }
    next();
  };

  const confirmQuit = () => {
    if (state.screen !== 'question') return;
    const { quiz, questions } = state;
    Alert.alert('Leave this quiz?', 'Your answers so far stay in your progress.', [
      { text: 'Keep playing', style: 'cancel' },
      { text: 'Restart quiz', onPress: () => restart(quiz, questions) },
      { text: 'Quit quiz', style: 'destructive', onPress: goHome },
    ]);
  };

  const confirmReset = () => {
    Alert.alert(
      'Reset all progress?',
      'This deletes your statistics and scoreboard. It cannot be undone.',
      [
        { text: 'Keep progress', style: 'cancel' },
        { text: 'Reset progress', style: 'destructive', onPress: resetProgress },
      ],
    );
  };

  // The Android back button follows the same path as the buttons on screen.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (state.screen === 'start') return false; // let Android close the app
      if (state.screen === 'question') confirmQuit();
      else goHome();
      return true;
    });
    return () => subscription.remove();
  });

  // Reading saved progress takes a moment. Until then, show the header colour.
  if (!progress) return <View style={styles.loading} />;

  const isDailyDone = progress.daily?.date === getDateKey(new Date());

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />

      {state.screen === 'start' && (
        <StartScreen
          topics={topics}
          allQuestions={allQuestions}
          records={progress.records}
          todaysResult={isDailyDone ? progress.daily : null}
          difficulty={difficulty}
          onChangeDifficulty={setDifficulty}
          onSelectTopic={startTopic}
          onSelectMode={startMode}
          onOpenProgress={openProgress}
        />
      )}

      {state.screen === 'question' && (
        <QuestionScreen
          // A new key per question resets the scroll position, animation and
          // timer. The session covers a restart at question one.
          key={`${state.sessionId}-${state.index}`}
          quiz={state.quiz}
          question={state.questions[state.index]}
          questionNumber={state.index + 1}
          questionCount={state.questions.length}
          correctCount={countCorrect(state.questions, state.answers)}
          selectedAnswer={state.answers[state.index]}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onQuit={confirmQuit}
        />
      )}

      {state.screen === 'results' && (
        <ResultsScreen
          quiz={state.quiz}
          questions={state.questions}
          answers={state.answers}
          onRestart={() => restart(state.quiz, state.questions)}
          onGoHome={goHome}
        />
      )}

      {state.screen === 'progress' && (
        <ProgressScreen
          topics={topics}
          allQuestions={allQuestions}
          progress={progress}
          onGoHome={goHome}
          onReset={confirmReset}
        />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.navy,
  },
});
