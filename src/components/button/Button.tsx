import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '../../theme/theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  /** textOnDark is for the navy header. */
  variant?: 'primary' | 'text' | 'textOnDark';
};

export function Button({ title, onPress, variant = 'primary' }: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isPrimary ? styles.primary : styles.text,
        pressed && (isPrimary ? styles.primaryPressed : styles.textPressed),
      ]}
    >
      <Text style={[styles.title, variant !== 'text' && styles.lightTitle]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  primary: {
    paddingHorizontal: spacing.md,
    backgroundColor: colors.red,
  },
  primaryPressed: {
    backgroundColor: colors.redPressed,
  },
  text: {
    paddingHorizontal: spacing.xs,
  },
  textPressed: {
    opacity: 0.6,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.red,
  },
  lightTitle: {
    color: colors.textOnDark,
  },
});
