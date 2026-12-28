import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { useReducedMotion } from '../../hooks/useReducedMotion';
import { colors, radius } from '../../theme/theme';

type ProgressBarProps = {
  label: string;
  value: number;
  max: number;
  /** Where the bar starts when it first appears. */
  from?: number;
  color?: string;
  trackColor?: string;
};

export function ProgressBar({
  label,
  value,
  max,
  from = value,
  color = colors.red,
  trackColor = colors.border,
}: ProgressBarProps) {
  const animated = useRef(new Animated.Value(from)).current;
  const isReduced = useReducedMotion();

  useEffect(() => {
    // Width cannot use the native driver, but one small bar is cheap to animate.
    Animated.timing(animated, {
      toValue: value,
      duration: isReduced ? 0 : 350,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [animated, value, isReduced]);

  const width = animated.interpolate({ inputRange: [0, max], outputRange: ['0%', '100%'] });

  return (
    <View
      style={[styles.track, { backgroundColor: trackColor }]}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max, now: value }}
    >
      <Animated.View style={[styles.fill, { width, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.sm,
  },
});
