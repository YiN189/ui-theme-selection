import React from "react";
import { SettingsProvider, useSettings } from "./context/SettingsContext";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";

const AppContent = () => {
  const { theme } = useSettings();

  const themeStyles = {
    light: {
      backgroundColor: '#ffffff',
      color: '#000000',
    },
    dark: {
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
    },
  };

  return (
    <div style={{ ...styles.app, ...themeStyles[theme] }}>
      <Header />
      <div style={styles.container}>
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
};

const styles = {
  app: {
    minHeight: '100vh',
    transition: 'all 0.3s ease',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
};

export default App;