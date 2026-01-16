import React from 'react';
import { useSettings } from '../context/SettingsContext';

const SettingsPanel = () => {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div style={styles.panel}>
      <h2>{language === 'en' ? 'Settings' : 'การตั้งค่า'}</h2>
      
      <div style={styles.section}>
        <label>{language === 'en' ? 'Theme:' : 'ธีม:'}</label>
        <div style={styles.buttonGroup}>
          <button
            onClick={() => setTheme('light')}
            style={{
              ...styles.button,
              ...(theme === 'light' ? styles.activeButton : {}),
            }}
          >
            {language === 'en' ? 'Light' : 'สว่าง'}
          </button>
          <button
            onClick={() => setTheme('dark')}
            style={{
              ...styles.button,
              ...(theme === 'dark' ? styles.activeButton : {}),
            }}
          >
            {language === 'en' ? 'Dark' : 'มืด'}
          </button>
        </div>
      </div>

      <div style={styles.section}>
        <label>{language === 'en' ? 'Language:' : 'ภาษา:'}</label>
        <div style={styles.buttonGroup}>
          <button
            onClick={() => setLanguage('en')}
            style={{
              ...styles.button,
              ...(language === 'en' ? styles.activeButton : {}),
            }}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('th')}
            style={{
              ...styles.button,
              ...(language === 'th' ? styles.activeButton : {}),
            }}
          >
            TH
          </button>
        </div>
      </div>

      <button onClick={resetSettings} style={styles.resetButton}>
        {language === 'en' ? 'Reset Settings' : 'รีเซ็ตการตั้งค่า'}
      </button>
    </div>
  );
};

const styles = {
  panel: {
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  section: {
    marginBottom: '15px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '8px',
  },
  button: {
    padding: '8px 16px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: '#fff',
  },
  activeButton: {
    backgroundColor: '#007bff',
    color: '#fff',
    borderColor: '#007bff',
  },
  resetButton: {
    padding: '10px 20px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px',
  },
};

export default SettingsPanel;