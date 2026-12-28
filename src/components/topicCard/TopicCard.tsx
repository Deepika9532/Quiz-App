import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { colors, fonts, radius, spacing } from '../../theme/theme';
import type { Topic } from '../../types/quiz';
import { Ornament } from '../ornament/Ornament';
import { PressableScale } from '../pressableScale/PressableScale';
import { ProgressBar } from '../progressBar/ProgressBar';

type TopicCardProps = {
  topic: Topic;
  /** Colour of the band behind the icon */
  color: string;
  width: `${number}%`;
  questionCount: number;
  answeredCount: number;
  onPress: () => void;
};

export function TopicCard({
  topic,
  color,
  width,
  questionCount,
  answeredCount,
  onPress,
}: TopicCardProps) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${topic.title}. ${topic.description}. ${answeredCount} of ${questionCount} answered`}
      containerStyle={{ width }}
      style={styles.card}
    >
      <View style={[styles.band, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={topic.icon} size={36} color={colors.white} />
        <Ornament />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.description}>{topic.description}</Text>
        <View style={styles.progress}>
          <Text style={styles.count}>
            {answeredCount} of {questionCount} answered
          </Text>
          <ProgressBar
            label={`${topic.title} progress`}
            value={answeredCount}
            max={questionCount}
          />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  band: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 14,
    paddingBottom: 6,
    overflow: 'hidden',
  },
  body: {
    flexGrow: 1,
    gap: 6,
    padding: 12,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  // Pushes the bar to the bottom, so bars line up across a row.
  progress: {
    gap: 6,
    marginTop: 'auto',
    paddingTop: spacing.xs,
  },
  count: {
    fontSize: 13,
    fontVariant: ['tabular-nums'],
    color: colors.textSecondary,
  },
});
