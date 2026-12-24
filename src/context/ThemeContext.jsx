import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/** The site in black ('dark': the analysis room at night) and in white ('light': the same room by day). */
const KEY = 'hope77.theme';
/** How long a page may hold a change back while it fetches its pictures for it. */
const PATIENCE = 6000;
const BAR = { dark: '#070a12', light: '#f5f7fa' };

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // index.html has already put the remembered one on the page, before its first picture
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const [chosen, setChosen] = useState(theme); // what was pressed last; the page follows once it is ready to
  const gates = useRef(new Set());
  const turn = useRef(0);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme]);
  }, [theme]);

  const choose = useCallback(async (next) => {
    const mine = (turn.current += 1);
    setChosen(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      // private mode: the choice lasts for this visit only
    }
    if (gates.current.size) {
      const all = Promise.allSettled([...gates.current].map((open) => open(next)));
      await Promise.race([all, new Promise((r) => setTimeout(r, PATIENCE))]);
      if (mine !== turn.current) return;
    }
    const apply = () => flushSync(() => setTheme(next));
    if (document.startViewTransition && !document.hidden) {
      // a second press during the fade skips it; the page itself has changed either way
      document.startViewTransition(apply).ready.catch(() => {});
    } else apply();
  }, []);

  /** `open(next)` answers with a promise: the change waits for it. Returns how to leave again. */
  const hold = useCallback((open) => {
    gates.current.add(open);
    return () => gates.current.delete(open);
  }, []);

  const value = useMemo(() => ({ theme, chosen, choose, hold }), [theme, chosen, choose, hold]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

/** Holds a change of theme back until this page has what it needs for it. */
export function useThemeGate(open) {
  const { hold } = useTheme();
  const latest = useRef(open);
  latest.current = open;
  useEffect(() => hold((next) => latest.current(next)), [hold]);
}
