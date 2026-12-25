import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'rohan-portfolio-theme';

export default function ThemePull() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [pull, setPull] = useState(0);
  const startY = useRef(null);
  const dragged = useRef(false);
  const themeRef = useRef(theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    themeRef.current = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  }, [theme]);

  const toggle = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <button
      className={`theme-pull theme-pull-${theme}`}
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      aria-pressed={theme === 'light'}
      onPointerDown={(event) => {
        startY.current = event.clientY;
        dragged.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (startY.current === null) return;
        const distance = Math.max(0, Math.min(76, event.clientY - startY.current));
        if (distance > 8) dragged.current = true;
        setPull(distance);
      }}
      onPointerUp={() => {
        if (startY.current !== null && pull > 24) toggle();
        startY.current = null;
        setPull(0);
      }}
      onPointerCancel={() => {
        startY.current = null;
        setPull(0);
      }}
      onClick={(event) => {
        if (dragged.current) {
          dragged.current = false;
          event.preventDefault();
          return;
        }
        toggle();
      }}
      style={{ '--pull-distance': `${pull}px` }}
    >
      <span className="theme-pull-cord" aria-hidden="true" />
      <span className="theme-pull-handle" aria-hidden="true">
        <span />
      </span>
      <span className="theme-pull-label" aria-hidden="true">
        {theme === 'dark' ? 'PULL FOR DAYLIGHT' : 'PULL FOR NIGHT'}
      </span>
    </button>
  );
}
