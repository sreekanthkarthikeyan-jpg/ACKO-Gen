import { useEffect } from 'react';

const REGIONS = 'section, aside, main, dialog, #root';

/** Puts keyboard and screen reader users on the heading of a part of the page. */
export function focusHeading(part: Element | null, options?: FocusOptions) {
  const target = part?.querySelector<HTMLElement>('h1, h2, h3') ?? part as HTMLElement | null;
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
  target.focus(options);
}

/** When the thing in focus goes away, as "Try again" does once it is pressed, browsers send people back to
    the top of the page. This moves focus to the heading of the nearest part that is still there. */
export function useKeptFocus() {
  useEffect(() => {
    let last: { element: Element; parts: Element[] } | null = null;
    const remember = (e: FocusEvent) => {
      const element = e.target as Element;
      const parts: Element[] = [];
      for (let at = element.parentElement?.closest(REGIONS); at; at = at.parentElement?.closest(REGIONS)) parts.push(at);
      last = { element, parts };
    };
    // Clicking an empty spot takes focus away on purpose.
    const forget = (e: PointerEvent) => { if (!last?.element.contains(e.target as Node)) last = null; };
    const watcher = new MutationObserver(() => {
      if (!last || last.element.isConnected || document.activeElement !== document.body) return;
      const part = last.parts.find((p) => p.isConnected);
      last = null;
      focusHeading(part?.id === 'root' ? part.querySelector('main') : part ?? null, { preventScroll: true });
    });
    document.addEventListener('focusin', remember);
    document.addEventListener('pointerdown', forget);
    watcher.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener('focusin', remember);
      document.removeEventListener('pointerdown', forget);
      watcher.disconnect();
    };
  }, []);
}
