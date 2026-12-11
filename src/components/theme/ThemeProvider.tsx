'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';
const KEY = 'finvera-theme';
const ThemeContext = createContext<{ theme: Theme; dark: boolean; setTheme: (theme: Theme) => void }>({ theme: 'system', dark: false, setTheme: () => {} });
const valid = (value: string | null): Theme => value === 'light' || value === 'dark' ? value : 'system';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setPreference] = useState<Theme>('system');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let preference: Theme = 'system';
    try { preference = valid(localStorage.getItem(KEY)); } catch { /* Theme still works without storage. */ }
    const apply = () => {
      const isDark = preference === 'dark' || (preference === 'system' && media.matches);
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
      setPreference(preference);
      setDark(isDark);
    };
    const select = (event: Event) => { preference = (event as CustomEvent<Theme>).detail; apply(); };
    const sync = (event: StorageEvent) => { if (event.key === KEY || event.key === null) { preference = valid(event.newValue); apply(); } };
    apply();
    media.addEventListener('change', apply);
    window.addEventListener('finvera-theme-change', select);
    window.addEventListener('storage', sync);
    return () => { media.removeEventListener('change', apply); window.removeEventListener('finvera-theme-change', select); window.removeEventListener('storage', sync); };
  }, []);

  const setTheme = (value: Theme) => {
    try { localStorage.setItem(KEY, value); } catch { /* Keep the selection for this page session. */ }
    window.dispatchEvent(new CustomEvent('finvera-theme-change', { detail: value }));
  };
  return <ThemeContext.Provider value={{ theme, dark, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
