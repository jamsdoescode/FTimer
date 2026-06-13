import React from 'react';
import type { FocusSession, Task } from '../types';
import styles from './Analytics.module.css';

interface AnalyticsProps {
  sessions: FocusSession[];
  tasks: Task[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ sessions, tasks }) => {
  const focusSessions = sessions.filter(s => s.type === 'focus');
  
  // Calculate today's stats
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  
  const todaysSessions = focusSessions.filter(s => s.startTime >= startOfToday);
  const totalFocusTodaySeconds = todaysSessions.reduce((total, s) => total + (s.durationMs / 1000), 0);
  const totalFocusTodayMinutes = Math.floor(totalFocusTodaySeconds / 60);

  // Group by task
  const taskStats = todaysSessions.reduce((acc, session) => {
    const taskId = session.taskId || 'unassigned';
    acc[taskId] = (acc[taskId] || 0) + (session.durationMs / 60000);
    return acc;
  }, {} as Record<string, number>);

  const getTaskTitle = (id: string) => {
    if (id === 'unassigned') return 'General Focus';
    return tasks.find(t => t.id === id)?.title || 'Deleted Task';
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Today's Overview</h2>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Focus Time</div>
          <div className={styles.statValue}>
            {totalFocusTodayMinutes} <span className={styles.statUnit}>min</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Sessions Completed</div>
          <div className={styles.statValue}>
            {todaysSessions.length}
          </div>
        </div>
      </div>

      {Object.keys(taskStats).length > 0 && (
        <>
          <h2 className={styles.heading}>Time by Task</h2>
          <div className={styles.taskBreakdown}>
            {Object.entries(taskStats).map(([taskId, minutes]) => (
              <div key={taskId} className={styles.taskStatRow}>
                <div className={styles.taskStatLabel}>{getTaskTitle(taskId)}</div>
                <div className={styles.taskStatValue}>{Math.round(minutes)} min</div>
                <div className={styles.taskStatBar}>
                  <div 
                    className={styles.taskStatFill} 
                    style={{ width: `${(minutes / (totalFocusTodayMinutes || 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      
      <h2 className={styles.heading}>Recent Sessions</h2>
      <div className={styles.historyList}>
        {todaysSessions.length === 0 ? (
          <div className={styles.emptyState}>No sessions completed today yet.</div>
        ) : (
          [...todaysSessions].reverse().map(session => {
            const date = new Date(session.startTime);
            const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const minutes = Math.floor(session.durationMs / 60000);
            
            return (
              <div key={session.id} className={styles.historyItem}>
                <div className={styles.historyTime}>{timeString}</div>
                <div className={styles.historyDuration}>{minutes} min focus</div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
