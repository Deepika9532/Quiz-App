import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button/Button';
import { FadeIn } from '../../components/fadeIn/FadeIn';
import { Ornament } from '../../components/ornament/Ornament';
import { Screen } from '../../components/screen/Screen';
import { SectionTitle } from '../../components/sectionTitle/SectionTitle';
import { StatRow } from '../../components/statRow/StatRow';
import { colors, contentMaxWidth, fonts, spacing } from '../../theme/theme';
import type { Answer, PreparedQuestion, Quiz } from '../../types/quiz';
import { difficultyLabels } from '../../utils/difficulty';
import { countCorrect } from '../../utils/prepareQuestions';

type ResultsScreenProps = {
  quiz: Quiz;
  questions: PreparedQuestion[];
  answers: Answer[];
  onRestart: () => void;
  onGoHome: () => void;
};

function getMessage(score: number, total: number): string {
  if (score === total) return 'A perfect score!';
  if (score >= total / 2) return 'Good work. See what you missed below.';
  return 'Read the answers below, then try again.';
}

export function ResultsScreen({
  quiz,
  questions,
  answers,
  onRestart,
  onGoHome,
}: ResultsScreenProps) {
  const score = countCorrect(questions, answers);
  const total = questions.length;

  const reviewed = questions.map((question, i) => ({ question, answer: answers[i] }));
  const missed = reviewed.filter(({ question, answer }) => answer !== question.correctAnswer);
  const right = reviewed.filter(({ question, answer }) => answer === question.correctAnswer);

  return (
    <Screen
      hero={
        <View style={styles.hero}>
          <View style={styles.overscroll} />
          <View style={styles.heroText}>
            <Text style={styles.title} accessibilityRole="header">
              {quiz.title}
            </Text>
            <Text style={styles.level}>{difficultyLabels[quiz.difficulty]}</Text>
            <Text style={styles.score}>
              {score} of {total}
            </Text>
            <Text style={styles.message}>{getMessage(score, total)}</Text>
          </View>
          <View style={styles.border}>
            <Ornament />
          </View>
        </View>
      }
      footer={
        <>
          <Button title="Restart quiz" onPress={onRestart} />
          <Button title="Choose another quiz" variant="text" onPress={onGoHome} />
        </>
      }
    >
      <FadeIn>
        <StatRow
          stats={[
            { label: 'Correct', value: String(score), color: colors.correct },
            { label: 'Incorrect', value: String(total - score), color: colors.wrong },
            { label: 'Score', value: `${Math.round((score / total) * 100)}%` },
          ]}
        />

        {missed.length > 0 && <SectionTitle>Questions you missed</SectionTitle>}
        {missed.map(({ question, answer }) => (
          <View key={question.id} style={styles.item}>
            <Text style={styles.question}>{question.text}</Text>
            <Text style={[styles.answer, { color: colors.wrong }]}>
              {answer === null ? 'You ran out of time' : `Your answer: ${answer}`}
            </Text>
            <Text style={[styles.answer, { color: colors.correct }]}>
              Correct answer: {question.correctAnswer}
            </Text>
            <Text style={styles.explanation}>{question.explanation}</Text>
          </View>
        ))}

        {right.length > 0 && <SectionTitle>Questions you got right</SectionTitle>}
        {right.map(({ question }) => (
          <View key={question.id} style={styles.item}>
            <Text style={styles.question}>{question.text}</Text>
            <Text style={[styles.answer, { color: colors.correct }]}>{question.correctAnswer}</Text>
          </View>
        ))}
      </FadeIn>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.navy,
  },
  overscroll: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -600,
    height: 600,
    backgroundColor: colors.navy,
  },
  heroText: {
    width: '100%',
    maxWidth: contentMaxWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: spacing.lg,
  },
  border: {
    paddingVertical: 4,
    backgroundColor: colors.red,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '700',
    color: colors.textOnDark,
  },
  level: {
    fontSize: 16,
    lineHeight: 23,
    color: colors.textOnDarkSecondary,
  },
  score: {
    marginTop: spacing.sm,
    fontFamily: fonts.heading,
    fontSize: 54,
    fontWeight: '700',
    color: colors.gold,
  },
  message: {
    fontSize: 17,
    lineHeight: 24,
    color: colors.textOnDark,
  },
  item: {
    gap: spacing.xs,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  question: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '600',
    color: colors.text,
  },
  answer: {
    fontSize: 16,
    lineHeight: 23,
  },
  explanation: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
});
