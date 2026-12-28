import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

import { useReducedMotion } from '../../hooks/useReducedMotion';

/** Fades its content in and lifts it into place when it first appears. */
export function FadeIn({ children }: { children: ReactNode }) {
  const progress = useRef(new Animated.Value(0)).current;
  const isReduced = useReducedMotion();

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [progress]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  return (
    <Animated.View
      style={isReduced ? undefined : { opacity: progress, transform: [{ translateY }] }}
    >
      {children}
    </Animated.View>
  );
}
