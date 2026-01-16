import React from 'react';
import { useSettings } from '../context/SettingsContext';

const Header = () => {
  const { language } = useSettings();

  const title = language === 'en' ? 'Welcome' : 'ยินดีต้อนรับ';

  return (
    <header style={styles.header}>
      <h1>{title}</h1>
    </header>
  );
};

const styles = {
  header: {
    padding: '20px',
    textAlign: 'center',
    marginBottom: '20px',
  },
};

export default Header;