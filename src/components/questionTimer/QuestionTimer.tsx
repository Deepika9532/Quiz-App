import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { useCountdown } from '../../hooks/useCountdown';
import { colors } from '../../theme/theme';

type QuestionTimerProps = {
  seconds: number;
  isRunning: boolean;
  onExpire: () => void;
};

export function QuestionTimer({ seconds, isRunning, onExpire }: QuestionTimerProps) {
  const secondsLeft = useCountdown(seconds, isRunning, onExpire);

  return (
    <View
      style={styles.timer}
      accessible
      accessibilityRole="timer"
      accessibilityLabel={`${secondsLeft} seconds left`}
    >
      <MaterialCommunityIcons name="timer-outline" size={20} color={colors.gold} />
      <Text style={styles.text}>{secondsLeft}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    minWidth: 32,
    fontSize: 17,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    color: colors.gold,
  },
});
