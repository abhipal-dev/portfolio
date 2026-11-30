import React, { useState, useEffect } from 'react';
import { ThemeContext, themes } from './themeConfig';

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('portfolio_theme') || 'sapphire';
  });

  useEffect(() => {
    localStorage.setItem('portfolio_theme', themeId);
    document.documentElement.setAttribute('data-theme', themeId);
  }, [themeId]);

  const currentTheme = themes[themeId] || themes.sapphire;

  return (
    <ThemeContext.Provider value={{ currentTheme, themeId, setThemeId, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}
