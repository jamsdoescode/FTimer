export type TimerMode = 'focus' | 'break';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export interface FocusSession {
  id: string;
  startTime: number;
  durationMs: number;
  type: TimerMode;
  taskId?: string;
}

export interface Settings {
  focusDuration: number;
  breakDuration: number;
}
