"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';

// Create a context that holds the current theme and a toggle function
export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  // On mount, read prefers‑color‑scheme or localStorage
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      setTheme(saved);
    } else {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      setTheme(media.matches ? 'dark' : 'light');
    }
  }, []);

  // Apply class to <html> element for Tailwind dark mode
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Helper hook for components
export const useTheme = () => useContext(ThemeContext);
