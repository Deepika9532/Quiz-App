import { useEffect, useEffectEvent, useState } from 'react';

/**
 * Counts down from `seconds` while `isRunning`. It compares clock times, so
 * leaving the app does not pause it.
 */
export function useCountdown(seconds: number, isRunning: boolean, onExpire: () => void): number {
  const [secondsLeft, setSecondsLeft] = useState(seconds);
  const handleExpire = useEffectEvent(onExpire);

  useEffect(() => {
    if (!isRunning) return;
    const deadline = Date.now() + seconds * 1000;

    const interval = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(interval);
        handleExpire();
      }
    }, 200);

    return () => clearInterval(interval);
  }, [seconds, isRunning]);

  return secondsLeft;
}
