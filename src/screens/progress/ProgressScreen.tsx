import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button/Button';
import { FadeIn } from '../../components/fadeIn/FadeIn';
import { ProgressBar } from '../../components/progressBar/ProgressBar';
import { Screen } from '../../components/screen/Screen';
import { SectionTitle } from '../../components/sectionTitle/SectionTitle';
import { StatRow } from '../../components/statRow/StatRow';
import { colors, fonts, spacing } from '../../theme/theme';
import type { Progress } from '../../types/progress';
import type { Question, Topic } from '../../types/quiz';
import { formatDate } from '../../utils/date';
import { difficultyLabels } from '../../utils/difficulty';
import { getStatistics } from '../../utils/statistics';

type ProgressScreenProps = {
  topics: Topic[];
  allQuestions: Question[];
  progress: Progress;
  onGoHome: () => void;
  onReset: () => void;
};

export function ProgressScreen({
  topics,
  allQuestions,
  progress,
  onGoHome,
  onReset,
}: ProgressScreenProps) {
  const overall = getStatistics(allQuestions, progress.records);

  return (
    <Screen
      header={
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            Your progress
          </Text>
          <Button title="Close" variant="textOnDark" onPress={onGoHome} />
        </View>
      }
    >
      <FadeIn>
        <View style={styles.overall}>
          <Text style={styles.overallText}>
            {overall.answered} of {overall.total} questions answered
          </Text>
          <ProgressBar label="Overall progress" value={overall.answered} max={overall.total} />
        </View>
        <StatRow
          stats={[
            { label: 'Correct', value: String(overall.correct), color: colors.correct },
            { label: 'Incorrect', value: String(overall.incorrect), color: colors.wrong },
            {
              label: 'Accuracy',
              value: overall.accuracy === null ? '–' : `${overall.accuracy}%`,
            },
          ]}
        />
        <Text style={styles.note}>Repeated questions are counted each time you answer them.</Text>

        <SectionTitle>Scoreboard</SectionTitle>
        {progress.scores.length === 0 ? (
          <Text style={styles.empty}>Finish a quiz to set your first score.</Text>
        ) : (
          progress.scores.map((entry, i) => (
            <View key={entry.id} style={styles.row}>
              <Text style={styles.rank}>{i + 1}</Text>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{entry.title}</Text>
                <Text style={styles.rowDetail}>
                  {difficultyLabels[entry.difficulty]}, {formatDate(entry.finishedAt)}
                </Text>
              </View>
              <Text style={styles.score}>
                {entry.score} of {entry.total}
              </Text>
            </View>
          ))
        )}

        <SectionTitle>Performance by topic</SectionTitle>
        {topics.map((topic) => {
          const stats = getStatistics(topic.questions, progress.records);
          return (
            <View key={topic.id} style={styles.topic}>
              <View style={styles.topicRow}>
                <Text style={[styles.rowTitle, styles.rowText]}>{topic.title}</Text>
                <Text style={styles.score}>
                  {stats.accuracy === null ? 'Not started' : `${stats.accuracy}%`}
                </Text>
              </View>
              {stats.accuracy !== null && (
                <>
                  <ProgressBar
                    label={`${topic.title} accuracy`}
                    value={stats.accuracy}
                    max={100}
                    color={colors.navy}
                  />
                  <Text style={styles.rowDetail}>
                    {stats.correct} correct, {stats.incorrect} incorrect. {stats.answered} of{' '}
                    {stats.total} questions seen.
                  </Text>
                </>
              )}
            </View>
          );
        })}

        <View style={styles.reset}>
          <Button title="Reset all progress" variant="text" onPress={onReset} />
        </View>
      </FadeIn>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  title: {
    flex: 1,
    fontFamily: fonts.heading,
    fontSize: 24,
    fontWeight: '700',
    color: colors.textOnDark,
  },
  overall: {
    gap: spacing.sm,
    marginBottom: 20,
  },
  overallText: {
    fontSize: 17,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  note: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  empty: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rank: {
    minWidth: 24,
    fontFamily: fonts.heading,
    fontSize: 20,
    fontWeight: '700',
    color: colors.red,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: colors.text,
  },
  rowDetail: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  score: {
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    color: colors.text,
  },
  topic: {
    gap: 6,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  topicRow: {
    flexDirection: 'row',
    gap: 12,
  },
  reset: {
    marginTop: spacing.lg,
  },
});
