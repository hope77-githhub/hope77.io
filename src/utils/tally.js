/**
 * Likes and visits, counted by the day (see data/tallyStore.js). A visit counts once for every tab, a like once for
 * every browser, and it can be taken back. Nothing about the visitor is sent: only that a number goes up or down by one.
 */
import { useSyncExternalStore } from 'react';
import { TALLY_URL } from '../data/tallyStore';

const BASE = (import.meta.env.VITE_TALLY_URL || TALLY_URL).replace(/\/+$/, '');
/** Whether there is a place to count in at all. */
export const COUNTS = Boolean(BASE);
/** The site while it is being worked on: opening it is no visit. */
const AT_WORK = !import.meta.env.VITE_TALLY_URL && (import.meta.env.DEV || window.location.hostname === 'localhost');

const LIKED = 'hope77.liked'; // the day of this browser's like
const SEEN = 'hope77.seen'; // this tab's visit is counted
const DAY = 86400000;
const NAME = /^20\d\d-\d\d-\d\d$/;

const read = (store, key) => {
  try {
    return window[store].getItem(key);
  } catch {
    return null; // storage is closed
  }
};
const keep = (store, key, value) => {
  try {
    if (value == null) window[store].removeItem(key);
    else window[store].setItem(key, value);
  } catch {
    // storage is closed: it is kept for as long as the page is open
  }
};

/** A day of the count is a day in Korea, wherever the visitor is. */
const nameOf = (ms) => new Date(ms + 9 * 3600000).toISOString().slice(0, 10);

let days = null; // { '2026-12-30': { views, likes } }, or null until they have come
let given = read('localStorage', LIKED); // the day of the like that is counted
let wants = Boolean(given); // what the heart shows, a moment ahead of the count
let sending = false;
let asked = false;

const listeners = new Set();
let shown = { days, liked: wants, likes: 0, views: 0 };
const tell = () => {
  const sum = (key) => Object.values(days ?? {}).reduce((n, d) => n + (d[key] || 0), 0);
  shown = { days, liked: wants, likes: Math.max(0, sum('likes') + (wants ? 1 : 0) - (given ? 1 : 0)), views: sum('views') };
  listeners.forEach((fn) => fn());
};

/** Moves one of a day's numbers by one, and answers with the status. */
const move = async (day, key, by) => {
  const res = await fetch(`${BASE}/days/${day}.json?print=silent`, { method: 'PATCH', keepalive: true, body: JSON.stringify({ [key]: { '.sv': { increment: by } } }) });
  if (res.ok && days) {
    const of = days[day] ?? {};
    days = { ...days, [day]: { ...of, [key]: Math.max(0, (of[key] || 0) + by) } };
  }
  return res.status;
};

const load = async () => {
  if (asked) return;
  asked = true;
  try {
    await visit();
    const res = await fetch(`${BASE}/days.json`);
    if (!res.ok) throw new Error(res.status);
    const today = nameOf(Date.now());
    days = Object.fromEntries(Object.entries((await res.json()) ?? {}).filter(([day]) => NAME.test(day) && day <= today));
    tell();
  } catch {
    asked = false; // out of reach: the page goes without the numbers, and asks again the next time they are wanted
  }
};

let visiting = null;
/** Counts this visit, once for every tab. */
export function visit() {
  if (visiting) return visiting;
  if (!COUNTS || AT_WORK || navigator.webdriver || read('sessionStorage', SEEN)) return Promise.resolve();
  visiting = (async () => {
    keep('sessionStorage', SEEN, '1');
    try {
      await move(nameOf(Date.now()), 'views', 1);
    } catch {
      keep('sessionStorage', SEEN, null);
    }
  })();
  return visiting;
}

/** Gives the like, or takes it back. The heart answers at once, and the count follows, however fast it is pressed. */
export async function like() {
  wants = !wants;
  tell();
  if (sending) return;
  sending = true;
  try {
    while (wants !== Boolean(given)) {
      const day = given ?? nameOf(Date.now());
      const status = await move(day, 'likes', given ? -1 : 1);
      // a like that is no longer in the count cannot be taken out of it either
      if (status >= 400 && !(given && status < 500)) throw new Error(status);
      given = given ? null : day;
      keep('localStorage', LIKED, given);
    }
  } catch {
    wants = Boolean(given);
  }
  sending = false;
  tell();
}

const subscribe = (fn) => {
  listeners.add(fn);
  load();
  return () => listeners.delete(fn);
};

/** { days, liked, likes, views }: `days` is null until the numbers have come. */
export const useTally = () => useSyncExternalStore(subscribe, () => shown);

/** Every day from the one before the first count until today: [{ day, views, likes, allViews, allLikes }]. */
export function runningTotals(all) {
  const names = Object.keys(all).sort();
  const today = Date.parse(nameOf(Date.now()));
  const from = (names.length ? Date.parse(names[0]) : today) - DAY;
  const list = [];
  let [allViews, allLikes] = [0, 0];
  for (let at = from; at <= today; at += DAY) {
    const day = new Date(at).toISOString().slice(0, 10);
    const { views = 0, likes = 0 } = all[day] ?? {};
    allViews += views;
    allLikes += likes;
    list.push({ day, views, likes, allViews, allLikes });
  }
  return list;
}
