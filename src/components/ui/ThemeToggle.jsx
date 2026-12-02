'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

const themeEvent = 'portfolio-theme-change';

let sessionTheme = null;

function getStoredTheme() {
  if (sessionTheme) return sessionTheme;
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Use the default until the visitor chooses a theme.
  }

  return 'light';
}

function subscribe(callback) {
  window.addEventListener(themeEvent, callback);
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(themeEvent, callback);
    window.removeEventListener('storage', callback);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getStoredTheme, () => 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('portfolio-theme', next);
      sessionTheme = null;
    } catch {
      sessionTheme = next;
    }
    window.dispatchEvent(new Event(themeEvent));
  }

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === 'light'}
      title={`Switch to ${nextTheme} mode`}
      onClick={toggleTheme}
    >
      {nextTheme === 'light' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
