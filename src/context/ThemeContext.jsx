import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { sunOver } from '../utils/daylight';

/** The site in black ('dark': the home at night) and in white ('light': the same by day). It goes by the sun over
 * Seoul; what a visitor chooses instead is kept here, and holds until the sun sets or rises next. */
const KEY = 'hope77.light';
/** So often the sky is looked at, in milliseconds. */
const LOOK = 20000;
/** How long a page may hold a change back while it fetches its pictures for it. */
const PATIENCE = 6000;
const BAR = { dark: '#070a12', light: '#f5f7fa' };

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // index.html has already put it on the page, before its first picture
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const [sun, setSun] = useState(() => Number(document.documentElement.dataset.sun)); // which place the sun is at, see daylight.js
  const [chosen, setChosen] = useState(theme); // what was pressed last; the page follows once it is ready to
  const gates = useRef(new Set());
  const turn = useRef(0);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme]);
  }, [theme]);

  const change = useCallback(async (next) => {
    const mine = (turn.current += 1);
    setChosen(next);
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

  /** Puts the sun where it is, ahead of a change of light, which goes there. */
  const place = useCallback((now) => {
    document.documentElement.dataset.sun = now;
    flushSync(() => setSun(now));
  }, []);
  const choose = useCallback(
    (next) => {
      const sky = sunOver(Date.now());
      if (next === 'light') place(sky.sun);
      try {
        if (next === sky.theme) window.localStorage.removeItem(KEY);
        else window.localStorage.setItem(KEY, JSON.stringify({ theme: next, until: sky.until }));
      } catch {
        // private mode: the choice lasts for this visit only
      }
      return change(next);
    },
    [change, place]
  );

  // the sun goes on while the page is open, and sets or rises over it
  const wanted = useRef(chosen);
  wanted.current = chosen;
  useEffect(() => {
    let sky = sunOver(Date.now()).theme;
    const look = () => {
      if (document.hidden) return;
      const now = sunOver(Date.now());
      if (now.theme === 'light') place(now.sun);
      if (now.theme === sky) return;
      sky = now.theme;
      if (wanted.current !== sky) change(sky);
    };
    const timer = setInterval(look, LOOK);
    document.addEventListener('visibilitychange', look);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', look);
    };
  }, [change, place]);

  /** `open(next)` answers with a promise: the change waits for it. Returns how to leave again. */
  const hold = useCallback((open) => {
    gates.current.add(open);
    return () => gates.current.delete(open);
  }, []);

  const value = useMemo(() => ({ theme, chosen, sun, choose, hold }), [theme, chosen, sun, choose, hold]);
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
