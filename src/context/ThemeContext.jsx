import { useEffect, useState } from 'react';
import { THEMES, ThemeContext } from './themeStore';

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'midnight';
    const stored = window.localStorage.getItem('nk-portfolio-theme-v2');
    if (THEMES.some((t) => t.id === stored)) return stored;
    return 'midnight';
  });

  const activeThemeObj = THEMES.find((t) => t.id === theme) || THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (activeThemeObj.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('nk-portfolio-theme-v2', theme);
  }, [theme, activeThemeObj.isDark]);

  const setTheme = (nextId) => {
    if (THEMES.some((t) => t.id === nextId)) {
      setThemeState(nextId);
    }
  };

  const toggleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setThemeState(next.id);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, isDark: activeThemeObj.isDark, setTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
