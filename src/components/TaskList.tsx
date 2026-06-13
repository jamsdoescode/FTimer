import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, Trash2, Target } from 'lucide-react';
import type { Task } from '../types';
import styles from './TaskList.module.css';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSetActiveTask: (id: string | null) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSetActiveTask,
}) => {
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      onAddTask(newTitle.trim());
      setNewTitle('');
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Focus Tasks</h2>
      
      <form onSubmit={handleSubmit} className={styles.inputGroup}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="What are you working on?"
          className={styles.input}
        />
        <button type="submit" className={styles.addBtn} disabled={!newTitle.trim()}>
          <Plus size={20} />
        </button>
      </form>

      <div className={styles.list}>
        {tasks.length === 0 ? (
          <div className={styles.empty}>No tasks yet. Add one to stay focused!</div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id} 
              className={`${styles.item} ${activeTaskId === task.id ? styles.active : ''}`}
            >
              <button 
                className={styles.toggle} 
                onClick={() => onToggleTask(task.id)}
              >
                {task.completed ? (
                  <CheckCircle size={20} className={styles.completedIcon} />
                ) : (
                  <Circle size={20} />
                )}
              </button>
              
              <span className={`${styles.title} ${task.completed ? styles.strikethrough : ''}`}>
                {task.title}
              </span>

              <div className={styles.actions}>
                <button 
                  className={`${styles.actionBtn} ${activeTaskId === task.id ? styles.activeAction : ''}`}
                  onClick={() => onSetActiveTask(activeTaskId === task.id ? null : task.id)}
                  title={activeTaskId === task.id ? "Selected for focus" : "Set as active focus task"}
                >
                  <Target size={18} />
                </button>
                <button 
                  className={styles.actionBtn} 
                  onClick={() => onDeleteTask(task.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
