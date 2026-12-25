import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'rohan-portfolio-theme';

export default function ThemePull() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The switch remains usable when browser storage is unavailable.
    }
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <button
      className={`theme-switch${isLight ? ' is-light' : ''}`}
      type="button"
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
      aria-pressed={isLight}
      onClick={() => setTheme(isLight ? 'dark' : 'light')}
    >
      <span className="theme-switch-track" aria-hidden="true">
        <span className="theme-switch-thumb" />
        <Sun className="theme-switch-sun" size={13} strokeWidth={1.8} />
        <Moon className="theme-switch-moon" size={12} strokeWidth={1.8} />
      </span>
      <span className="theme-switch-label">{isLight ? 'DAY' : 'NIGHT'}</span>
    </button>
  );
}
