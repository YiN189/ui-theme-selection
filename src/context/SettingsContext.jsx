import { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext(null);

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
}

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState('light');
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('app-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.theme) setThemeState(parsed.theme);
        if (parsed.language) setLanguageState(parsed.language);
      } catch (error) {
        console.error('Failed to parse settings:', error);
      }
    }
  }, []);

  useEffect(() => {
    const settings = { theme, language };
    localStorage.setItem('app-settings', JSON.stringify(settings));
  }, [theme, language]);

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
  };

  const setLanguage = (newLanguage) => {
    setLanguageState(newLanguage);
  };

  const resetSettings = () => {
    setThemeState('light');
    setLanguageState('en');
  };

  const value = {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}