import { useState, useEffect, useMemo } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Timer } from './components/Timer';
import { Analytics } from './components/Analytics';
import { TaskList } from './components/TaskList';
import { Settings } from './components/Settings';
import type { FocusSession, Task, Settings as SettingsType, TimerMode } from './types';
import styles from './App.module.css';

function App() {
  const [sessions, setSessions] = useState<FocusSession[]>(() => {
    const saved = localStorage.getItem('focus-timer-sessions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('focus-timer-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [settings, setSettings] = useState<SettingsType>(() => {
    const saved = localStorage.getItem('focus-timer-settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return { focusDuration: 25, breakDuration: 5 };
      }
    }
    return { focusDuration: 25, breakDuration: 5 };
  });

  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    localStorage.setItem('focus-timer-sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('focus-timer-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('focus-timer-settings', JSON.stringify(settings));
  }, [settings]);

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };
    setTasks(prev => [...prev, newTask]);
    if (!activeTaskId) setActiveTaskId(newTask.id);
  };

  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const handleSessionComplete = (mode: TimerMode, durationSeconds: number) => {
    const newSession: FocusSession = {
      id: crypto.randomUUID(),
      startTime: Date.now() - (durationSeconds * 1000),
      durationMs: durationSeconds * 1000,
      type: mode,
      taskId: mode === 'focus' ? (activeTaskId || undefined) : undefined
    };
    
    setSessions(prev => [...prev, newSession]);
  };

  const activeTask = useMemo(() => 
    tasks.find(t => t.id === activeTaskId) || null
  , [tasks, activeTaskId]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Focus</h1>
        <button className={styles.iconBtn} onClick={() => setShowSettings(true)}>
          <SettingsIcon size={20} />
        </button>
      </header>

      {showSettings && (
        <Settings 
          settings={settings} 
          onUpdateSettings={setSettings} 
          onClose={() => setShowSettings(false)} 
        />
      )}

      <main className={styles.main}>
        <div className={styles.grid}>
          <section className={styles.card}>
            <Timer 
              onSessionComplete={handleSessionComplete} 
              activeTaskName={activeTask?.title || null}
              focusMinutes={settings.focusDuration}
              breakMinutes={settings.breakDuration}
            />
          </section>

          <section className={styles.card}>
            <TaskList 
              tasks={tasks}
              activeTaskId={activeTaskId}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onSetActiveTask={setActiveTaskId}
            />
          </section>

          <section className={`${styles.card} ${styles.fullWidth}`}>
            <Analytics sessions={sessions} tasks={tasks} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
