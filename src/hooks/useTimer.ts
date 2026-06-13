import { useState, useEffect, useCallback } from 'react';
import type { TimerMode } from '../types';
import { playChime } from '../utils/audio';

interface UseTimerProps {
  initialFocusMinutes?: number;
  initialBreakMinutes?: number;
  onSessionComplete?: (mode: TimerMode, durationSeconds: number) => void;
}

export function useTimer({
  initialFocusMinutes = 25,
  initialBreakMinutes = 5,
  onSessionComplete,
}: UseTimerProps = {}) {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(initialFocusMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Update time left if initial durations change while timer is not running
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(mode === 'focus' ? initialFocusMinutes * 60 : initialBreakMinutes * 60);
    }
  }, [initialFocusMinutes, initialBreakMinutes, mode, isRunning]);

  useEffect(() => {
    let interval: number;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      // Timer finished
      setIsRunning(false);
      playChime();
      
      const completedDuration = mode === 'focus' ? initialFocusMinutes * 60 : initialBreakMinutes * 60;
      if (onSessionComplete) {
        onSessionComplete(mode, completedDuration);
      }
      
      // Auto-switch mode
      const nextMode = mode === 'focus' ? 'break' : 'focus';
      setMode(nextMode);
      setTimeLeft(nextMode === 'focus' ? initialFocusMinutes * 60 : initialBreakMinutes * 60);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, initialFocusMinutes, initialBreakMinutes, onSessionComplete]);

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(mode === 'focus' ? initialFocusMinutes * 60 : initialBreakMinutes * 60);
  }, [mode, initialFocusMinutes, initialBreakMinutes]);

  const switchMode = useCallback((newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === 'focus' ? initialFocusMinutes * 60 : initialBreakMinutes * 60);
  }, [initialFocusMinutes, initialBreakMinutes]);

  return {
    mode,
    timeLeft,
    isRunning,
    toggleTimer,
    resetTimer,
    switchMode
  };
}
