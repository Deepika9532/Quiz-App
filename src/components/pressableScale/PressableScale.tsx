import type { ReactNode } from 'react';
import { useRef } from 'react';
import { Animated, Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { useReducedMotion } from '../../hooks/useReducedMotion';

type PressableScaleProps = {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  /** Size and position of the button itself, such as its width. */
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

/** A card that shrinks slightly under the finger. */
export function PressableScale({
  children,
  onPress,
  disabled = false,
  accessibilityLabel,
  containerStyle,
  style,
}: PressableScaleProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const isReduced = useReducedMotion();

  const animateTo = (toValue: number) => {
    if (isReduced) return;
    Animated.spring(scale, { toValue, speed: 40, bounciness: 0, useNativeDriver: true }).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => animateTo(0.97)}
      onPressOut={() => animateTo(1)}
      style={containerStyle}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
