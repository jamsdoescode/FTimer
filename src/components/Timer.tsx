import React from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Target } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import type { TimerMode } from '../types';
import styles from './Timer.module.css';

interface TimerProps {
  onSessionComplete: (mode: TimerMode, durationSeconds: number) => void;
  activeTaskName: string | null;
  focusMinutes: number;
  breakMinutes: number;
}

export const Timer: React.FC<TimerProps> = ({ 
  onSessionComplete, 
  activeTaskName,
  focusMinutes,
  breakMinutes
}) => {
  const { mode, timeLeft, isRunning, toggleTimer, resetTimer, switchMode } = useTimer({
    onSessionComplete,
    initialFocusMinutes: focusMinutes,
    initialBreakMinutes: breakMinutes
  });

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className={styles.container}>
      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${mode === 'focus' ? styles.active : ''}`}
          onClick={() => switchMode('focus')}
        >
          <Brain size={16} /> Focus
        </button>
        <button 
          className={`${styles.tab} ${mode === 'break' ? styles.active : ''}`}
          onClick={() => switchMode('break')}
        >
          <Coffee size={16} /> Break
        </button>
      </div>

      <div className={styles.display}>
        {activeTaskName && (
          <div className={styles.activeTask}>
            <Target size={14} /> {activeTaskName}
          </div>
        )}
        {timeString}
      </div>

      <div className={styles.controls}>
        <button className={styles.btnPrimary} onClick={toggleTimer}>
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button className={styles.btnSecondary} onClick={resetTimer}>
          <RotateCcw size={24} />
        </button>
      </div>
    </div>
  );
};
