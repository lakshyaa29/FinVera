'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { dark, setTheme } = useTheme();
  return <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label="Dark mode" aria-pressed={dark} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="w-11 h-11 shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] flex items-center justify-center cursor-pointer hover:bg-[var(--muted-light)]">
    {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
  </button>;
}

export function ThemePreference() {
  const { theme, setTheme } = useTheme();
  return <section aria-labelledby="appearance-heading" className="nb-card p-6">
    <h2 id="appearance-heading" className="font-display font-bold text-xl">Appearance</h2>
    <p id="appearance-help" className="text-sm text-[var(--muted)] mt-2 mb-4">Choose a theme for this browser. System follows your device setting.</p>
    <label htmlFor="theme-preference" className="font-semibold text-sm mr-4">Theme</label>
    <select id="theme-preference" value={theme} onChange={event => setTheme(event.target.value as 'light' | 'dark' | 'system')} aria-describedby="appearance-help" className="nb-input px-4 py-2 min-h-11">
      <option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option>
    </select>
  </section>;
}
