import { StyleSheet, Text, View } from 'react-native';

import { AnswerOption, type AnswerStatus } from '../../components/answerOption/AnswerOption';
import { Button } from '../../components/button/Button';
import { FadeIn } from '../../components/fadeIn/FadeIn';
import { ProgressBar } from '../../components/progressBar/ProgressBar';
import { QuestionTimer } from '../../components/questionTimer/QuestionTimer';
import { Screen } from '../../components/screen/Screen';
import { getTopicTitle } from '../../data/topics';
import { colors, fonts, spacing } from '../../theme/theme';
import type { Answer, PreparedQuestion, Quiz } from '../../types/quiz';
import { difficultyLabels } from '../../utils/difficulty';

type QuestionScreenProps = {
  quiz: Quiz;
  question: PreparedQuestion;
  questionNumber: number;
  questionCount: number;
  correctCount: number;
  /** undefined before the player answers, null if the time ran out */
  selectedAnswer: Answer | undefined;
  onAnswer: (answer: Answer) => void;
  onNext: () => void;
  onQuit: () => void;
};

export function QuestionScreen({
  quiz,
  question,
  questionNumber,
  questionCount,
  correctCount,
  selectedAnswer,
  onAnswer,
  onNext,
  onQuit,
}: QuestionScreenProps) {
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const isLast = questionNumber === questionCount;

  const getStatus = (option: string): AnswerStatus => {
    if (!isAnswered) return 'idle';
    if (option === question.correctAnswer) return 'correct';
    if (option === selectedAnswer) return 'wrong';
    return 'dimmed';
  };

  const getFeedbackTitle = () => {
    if (isCorrect) return 'That’s right';
    const answer = `The answer is ${question.correctAnswer}`;
    return selectedAnswer === null ? `Time’s up. ${answer}` : answer;
  };

  return (
    <Screen
      header={
        <>
          <View style={styles.headerRow}>
            <Text style={styles.quizTitle}>{quiz.title}</Text>
            {quiz.secondsPerQuestion !== undefined && (
              <QuestionTimer
                seconds={quiz.secondsPerQuestion}
                isRunning={!isAnswered}
                onExpire={() => onAnswer(null)}
              />
            )}
            <Button title="Quit" variant="textOnDark" onPress={onQuit} />
          </View>
          <View style={styles.counterRow}>
            <Text style={styles.counter}>
              Question {questionNumber} of {questionCount}
            </Text>
            <Text style={styles.counter}>{correctCount} correct</Text>
          </View>
          <ProgressBar
            label="Quiz progress"
            from={questionNumber - 1}
            value={questionNumber}
            max={questionCount}
            color={colors.gold}
            trackColor={colors.navyLight}
          />
        </>
      }
      footer={
        isAnswered && (
          <Button title={isLast ? 'See results' : 'Next question'} onPress={onNext} />
        )
      }
    >
      <FadeIn>
        <Text style={styles.topic}>
          {getTopicTitle(question.topicId)}, {difficultyLabels[question.difficulty].toLowerCase()}
        </Text>
        <Text style={styles.question} accessibilityRole="header">
          {question.text}
        </Text>

        <View style={styles.options}>
          {question.options.map((option) => (
            <AnswerOption
              key={option}
              text={option}
              status={getStatus(option)}
              onPress={() => onAnswer(option)}
            />
          ))}
        </View>
      </FadeIn>

      <View style={styles.feedback} accessibilityLiveRegion="polite">
        {isAnswered && (
          <FadeIn>
            <Text
              style={[
                styles.feedbackTitle,
                { color: isCorrect ? colors.correct : colors.wrong },
              ]}
            >
              {getFeedbackTitle()}
            </Text>
            <Text style={styles.explanation}>{question.explanation}</Text>
          </FadeIn>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  quizTitle: {
    flex: 1,
    fontFamily: fonts.heading,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: colors.textOnDark,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  counter: {
    fontSize: 15,
    fontVariant: ['tabular-nums'],
    color: colors.textOnDarkSecondary,
  },
  topic: {
    marginBottom: spacing.sm,
    fontSize: 15,
    color: colors.textSecondary,
  },
  question: {
    fontFamily: fonts.heading,
    fontSize: 24,
    lineHeight: 33,
    fontWeight: '700',
    color: colors.text,
  },
  options: {
    gap: 12,
    marginTop: spacing.lg,
  },
  feedback: {
    marginTop: spacing.lg,
  },
  feedbackTitle: {
    marginBottom: spacing.xs,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
  },
  explanation: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
});
