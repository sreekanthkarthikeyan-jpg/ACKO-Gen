import { useEffect, type RefObject } from 'react';

/** Pressing / goes to the page's search box, unless somebody is typing. */
export function useSlash(box: RefObject<HTMLInputElement>) {
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.closest?.('input, textarea, select, [contenteditable]');
      if (e.key !== '/' || typing || e.metaKey || e.ctrlKey || e.altKey || !box.current) return;
      e.preventDefault();
      box.current.focus();
    };
    document.addEventListener('keydown', keys);
    return () => document.removeEventListener('keydown', keys);
  }, [box]);
}
