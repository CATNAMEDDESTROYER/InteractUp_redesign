import {useEffect, useRef, useState} from 'react';
import {flushSync} from 'react-dom';
import {loadStoredJson, saveStoredJson} from '../utils/storage';

export type ThemeMode = 'dark' | 'light';

const THEME_KEY = 'interactup:theme';
const TRANSITION_MS = 600;

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {finished: Promise<void>};
};

function readInitialTheme(): ThemeMode {
  const saved = loadStoredJson<unknown>(THEME_KEY);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return 'dark';
}

function applyThemeClass(next: ThemeMode) {
  const root = document.documentElement;
  if (next === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#140B38' : '#F7F5FC');
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    applyThemeClass(theme);
    saveStoredJson(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      document.documentElement.classList.remove('theme-crossfading');
    };
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      document.documentElement.classList.remove('theme-crossfading');
      applyThemeClass(next);
      setTheme(next);
      return;
    }

    const doc = document as ViewTransitionDocument;
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => {
        applyThemeClass(next);
        flushSync(() => {
          setTheme(next);
        });
      });
      return;
    }

    // CSS colour transition fallback when View Transitions API is unavailable
    const root = document.documentElement;
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    root.classList.add('theme-crossfading');
    applyThemeClass(next);
    setTheme(next);
    fallbackTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-crossfading');
      fallbackTimerRef.current = null;
    }, TRANSITION_MS + 40);
  };

  return {theme, setTheme, toggleTheme};
}
