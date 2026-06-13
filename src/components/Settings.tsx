import React from 'react';
import { Settings as SettingsIcon, X } from 'lucide-react';
import type { Settings as SettingsType } from '../types';
import styles from './Settings.module.css';

interface SettingsProps {
  settings: SettingsType;
  onUpdateSettings: (settings: SettingsType) => void;
  onClose: () => void;
}

export const Settings: React.FC<SettingsProps> = ({
  settings,
  onUpdateSettings,
  onClose,
}) => {
  const handleChange = (key: keyof SettingsType, value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0) {
      onUpdateSettings({ ...settings, [key]: numValue });
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <SettingsIcon size={20} />
            <h2 className={styles.title}>Settings</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.field}>
            <label className={styles.label}>Focus Duration (minutes)</label>
            <input
              type="number"
              value={settings.focusDuration}
              onChange={(e) => handleChange('focusDuration', e.target.value)}
              className={styles.input}
              min="1"
              max="60"
            />
          </div>
          
          <div className={styles.field}>
            <label className={styles.label}>Break Duration (minutes)</label>
            <input
              type="number"
              value={settings.breakDuration}
              onChange={(e) => handleChange('breakDuration', e.target.value)}
              className={styles.input}
              min="1"
              max="60"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
