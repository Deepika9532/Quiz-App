import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** True when the player has asked the phone to limit animations. */
export function useReducedMotion(): boolean {
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setIsReduced);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setIsReduced,
    );
    return () => subscription.remove();
  }, []);

  return isReduced;
}
