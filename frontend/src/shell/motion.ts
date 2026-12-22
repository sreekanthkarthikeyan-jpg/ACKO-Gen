import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const tileOf = (key: string) => document.querySelector<HTMLElement>(`[data-icon="${CSS.escape(key)}"]`);
const allTiles = () => [...document.querySelectorAll<HTMLElement>('[data-icon]')];
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** A build may write 400ms as .4s. */
export const toMs = (time: string) => parseFloat(time) * (/[\d.]s$/.test(time.trim()) ? 1000 : 1);
const ms = (name: string) => toMs(token(name));
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** M3: tiles slide to their new places when the panel opens or closes beside them. `anchor` is the tile
    that stays level, so it doesn't scroll away when the columns change. The layout changes at once and
    the tiles then slide from where they were, so nothing waits. (The View Transitions API took about
    380ms to photograph the page before anything moved.) */
export function changeLayout(anchor: string, change: () => void) {
  const from = new Map(allTiles().map((tile) => [tile, tile.getBoundingClientRect()]));
  from.forEach((_, tile) => tile.getAnimations().forEach((running) => running.cancel()));
  flushSync(change);
  const before = from.get(tileOf(anchor)!)?.top;
  const after = tileOf(anchor)?.getBoundingClientRect().top;
  if (before !== undefined && after !== undefined) window.scrollBy({ top: after - before, behavior: 'instant' });
  if (still()) return;
  const timing = { duration: ms('--motion-medium'), easing: token('--ease-move') };
  const seen = (box: DOMRect) => box.bottom > 0 && box.top < window.innerHeight;
  const moves = [...from].flatMap(([tile, old]) => {
    const now = tile.getBoundingClientRect();
    const [x, y] = [old.left - now.left, old.top - now.top];
    return (x || y) && (seen(old) || seen(now)) ? [{ tile, x, y }] : [];
  });
  moves.forEach(({ tile, x, y }) => tile.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], timing));
}

/** M5: where the icons being combined were, until Create shows them as references. */
let leaving = new Map<string, DOMRect>();
export function setOff() {
  leaving = new Map([...document.querySelectorAll<HTMLElement>('[data-travel]')]
    .flatMap((el) => { const img = el.querySelector('img'); return img ? [[el.dataset.travel!, img.getBoundingClientRect()] as const] : []; }));
}
/** The icons travel from there into their reference slots. */
export function land() {
  const from = leaving;
  leaving = new Map();
  if (still()) return;
  from.forEach((old, key) => {
    const img = document.querySelector<HTMLElement>(`.ig-ref [data-travel="${CSS.escape(key)}"] img`);
    const now = img?.getBoundingClientRect();
    if (!img || !now?.width) return;
    const start = `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})`;
    img.animate([{ transformOrigin: '0 0', transform: start }, { transformOrigin: '0 0', transform: 'none' }],
      { duration: ms('--motion-slow'), easing: token('--ease-move') });
  });
}

/** M10 and M11: pictures move, shrink or grow to their new place when something opens, closes or joins
    beside them. One that wasn't there before fades in. */
export function resize(selector: string, change: () => void) {
  const from = new Map([...document.querySelectorAll<HTMLElement>(selector)].map((el) => [el, el.getBoundingClientRect()]));
  flushSync(change);
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    if (!from.has(el)) el.animate([{ opacity: 0 }, {}], { duration: ms('--motion-medium'), easing: token('--ease-enter') });
  });
  if (still()) return;
  from.forEach((old, el) => {
    const now = el.getBoundingClientRect();
    if (!now.width || (old.left === now.left && old.top === now.top && old.width === now.width)) return;
    const start = `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})`;
    el.animate([{ transformOrigin: '0 0', transform: start }, { transformOrigin: '0 0', transform: 'none' }],
      { duration: ms('--motion-medium'), easing: token('--ease-move') });
  });
}

/** M12: a decided icon leaves, up when approved and down when sent back. */
export async function depart(element: Element | null, up: boolean) {
  if (!element) return;
  const gone = still() ? { opacity: 0 } : { opacity: 0, transform: `translateY(${up ? -16 : 16}px)` };
  const duration = ms('--motion-base');
  element.animate([{}, gone], { duration, easing: token('--ease-exit'), fill: 'forwards' });
  // The clock decides when to move on, not the animation: a busy browser can run that late.
  await new Promise((done) => { window.setTimeout(done, duration); });
}

/** Leaving is faster than arriving. `done` runs when the panel has gone. */
export function leave(panel: Element, done: () => void) {
  const gone = still() ? { opacity: 0 } : { opacity: 0, transform: 'translateX(16px)' };
  const timing = { duration: ms(still() ? '--motion-fast' : '--motion-base'), easing: token('--ease-exit'), fill: 'forwards' as const };
  panel.animate([{}, gone], timing).finished.then(done, () => {});
}

export const focusTile = (key: string) => {
  const tile = tileOf(key)?.querySelector('button');
  tile?.focus({ preventScroll: true });
  return Boolean(tile);
};

const DONE_MS = 2000;
/** M14: "Downloaded" for two seconds, then back. */
export function useDone<T>(): [T | null, (what: T) => void] {
  const [done, setDone] = useState<T | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return [done, (what) => {
    window.clearTimeout(timer.current);
    setDone(what);
    timer.current = window.setTimeout(() => setDone(null), DONE_MS);
  }];
}
