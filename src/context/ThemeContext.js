import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

/** Site default is dark; light only if user explicitly saved "light" */
const getInitialDark = () => localStorage.getItem('theme') !== 'light';

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
