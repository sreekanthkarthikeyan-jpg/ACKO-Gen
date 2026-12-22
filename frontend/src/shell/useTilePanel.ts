import { useCallback, useEffect } from 'react';
import { changeLayout, focusTile, leave } from './motion';
import { closePanel, focusPanel } from './SidePanel';

/** Opens and closes the panel beside a grid of tiles (M3). `openKey` is the tile that is open now,
    `read` what the address says, `write` changes the address. */
export function useTilePanel(openKey: string | undefined, read: () => string | null, write: (key: string | null) => void, onLost?: () => void) {
  const show = useCallback((key: string) => {
    if (openKey) write(key);
    else changeLayout(key, () => write(key));
    focusPanel();
  }, [openKey, write]);
  const close = useCallback(() => {
    if (!openKey) return;
    closePanel(leave, () => {
      if (read() !== openKey) return; // Another one was opened meanwhile.
      changeLayout(openKey, () => write(null));
      if (!focusTile(openKey)) onLost?.();
    });
  }, [openKey, read, write, onLost]);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) close(); };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [close]);
  return { show, close };
}
