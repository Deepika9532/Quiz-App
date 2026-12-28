import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '../../theme/theme';

/** idle: not answered yet. dimmed: another answer was chosen. */
export type AnswerStatus = 'idle' | 'correct' | 'wrong' | 'dimmed';

type AnswerOptionProps = {
  text: string;
  status: AnswerStatus;
  onPress: () => void;
};

// A word next to the colour, so the result is clear to colour-blind players.
const statusLabels: Partial<Record<AnswerStatus, string>> = {
  correct: 'Correct',
  wrong: 'Your answer',
};

export function AnswerOption({ text, status, onPress }: AnswerOptionProps) {
  const statusLabel = statusLabels[status];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={status !== 'idle'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        pressed && styles.pressed,
        status === 'correct' && styles.correct,
        status === 'wrong' && styles.wrong,
      ]}
    >
      <Text style={[styles.text, status === 'dimmed' && styles.dimmedText]}>{text}</Text>
      {statusLabel && (
        <Text
          style={[
            styles.label,
            { color: status === 'correct' ? colors.correct : colors.wrong },
          ]}
        >
          {statusLabel}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  pressed: {
    borderColor: colors.navy,
  },
  correct: {
    borderColor: colors.correct,
    backgroundColor: colors.correctBackground,
  },
  wrong: {
    borderColor: colors.wrong,
    backgroundColor: colors.wrongBackground,
  },
  text: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
    color: colors.text,
  },
  dimmedText: {
    color: colors.textSecondary,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});
