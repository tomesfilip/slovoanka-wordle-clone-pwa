import { useEffect, useState } from 'react';
import { useSystemTheme } from './use-system-theme';

type Theme = 'dark' | 'light';

type useThemeReturn = [Theme, () => void];

export const useTheme = (): useThemeReturn => {
  const systemTheme = useSystemTheme() as Theme;
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || systemTheme;
  });

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!localStorage.getItem('theme')) {
      setTheme(systemTheme);
    }
  }, [systemTheme]);

  return [theme, toggleTheme];
};
