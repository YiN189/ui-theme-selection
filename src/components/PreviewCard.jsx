import React from 'react';
import { useSettings } from '../context/SettingsContext';

const PreviewCard = () => {
  const { theme, language } = useSettings();

  const messages = {
    en: {
      title: 'Preview',
      themeLabel: 'Current Theme:',
      languageLabel: 'Current Language:',
      description: 'This is your preference preview.',
    },
    th: {
      title: 'ตัวอย่าง',
      themeLabel: 'ธีมปัจจุบัน:',
      languageLabel: 'ภาษาปัจจุบัน:',
      description: 'นี่คือหน้าตัวอย่างการตั้งค่า',
    },
  };

  const msg = messages[language];

  return (
    <div style={styles.card}>
      <h3>{msg.title}</h3>
      <p><strong>{msg.themeLabel}</strong> {theme}</p>
      <p><strong>{msg.languageLabel}</strong> {language.toUpperCase()}</p>
      <p>{msg.description}</p>
    </div>
  );
};

const styles = {
  card: {
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #ddd',
  },
};

export default PreviewCard;