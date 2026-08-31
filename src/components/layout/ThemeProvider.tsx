'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectThemeMode, setTheme, type ThemeMode } from '@/lib/store/themeSlice';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSelector(selectThemeMode);
  const dispatch = useDispatch();

  useEffect(() => {
    // 1. Restore from localStorage on mount
    const savedTheme = localStorage.getItem('kreeda-theme');
    if (savedTheme && ['light', 'dark', 'space'].includes(savedTheme)) {
      dispatch(setTheme(savedTheme as ThemeMode));
    }
  }, [dispatch]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('theme-light', 'theme-dark', 'theme-space');
    root.classList.add(`theme-${mode}`);
    
    // 2. Persist to localStorage
    localStorage.setItem('kreeda-theme', mode);

    // 3. Handle dark mode utility classes
    if (mode === 'dark' || mode === 'space') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [mode]);

  return <>{children}</>;
}
