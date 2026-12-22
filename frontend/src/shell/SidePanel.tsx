import { useEffect, useRef, type ReactNode } from 'react';

/** Beside the page from 1200px, over its right side below that, and the whole screen below 600px.
    `view` names what is showing, so a change fades in from the top. */
export function SidePanel({ label, view, children }: { label: string; view: string; children: ReactNode }) {
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 599px)');
    // On a phone the panel covers everything, so nothing behind it may take focus or scroll.
    const cover = (on: boolean) => {
      document.querySelectorAll('.ig-header, .ig-behind').forEach((el) => el.toggleAttribute('inert', on));
      document.body.classList.toggle('ig-no-scroll', on);
    };
    const update = () => cover(phone.matches);
    update();
    phone.addEventListener('change', update);
    return () => { phone.removeEventListener('change', update); cover(false); };
  }, []);
  useEffect(() => { panel.current?.scrollTo({ top: 0 }); }, [view]);

  return (
    <aside className="ig-panel" ref={panel} tabIndex={-1} aria-label={label}>
      <div className="ig-panel-body" key={view}>{children}</div>
    </aside>
  );
}

const panel = () => document.querySelector<HTMLElement>('.ig-panel');
export const focusPanel = () => panel()?.focus({ preventScroll: true });
/** Beside the page, the page moving back shows that the panel closed. Over the page, the panel itself leaves. */
export function closePanel(leave: (panel: Element, done: () => void) => void, finish: () => void) {
  const open = panel();
  if (!open || window.matchMedia('(min-width: 1200px)').matches) finish();
  else leave(open, finish);
}
