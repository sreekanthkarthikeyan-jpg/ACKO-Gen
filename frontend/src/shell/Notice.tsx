import { useEffect, useRef } from 'react';
import { Toast } from '../umbrella';

export interface NoticeData { text: string; error?: boolean; /** Something people have to act on, so it waits for them. */ stay?: boolean; action?: { label: string; run: () => void } }

const SHOWN_MS = 6000;

/** A message at the bottom of the screen, for changes made away from where people are looking.
    A plain confirmation goes by itself. One with Undo, or about a problem, stays until it is closed or replaced. */
export function Notice({ notice, onClose }: { notice: NoticeData | null; onClose: () => void }) {
  const close = useRef(onClose);
  close.current = onClose;
  const text = notice?.text;
  const leaves = Boolean(notice && !notice.error && !notice.stay && !notice.action);
  useEffect(() => {
    if (!leaves) return;
    const timer = window.setTimeout(() => close.current(), SHOWN_MS);
    return () => window.clearTimeout(timer);
  }, [text, leaves]);
  return (
    <div className="ig-notices" role="status">
      {notice && (
        <Toast key={notice.text} variant={notice.error ? 'error' : 'neutral'} title={notice.text}
          action={notice.action?.label} onAction={notice.action?.run} onDismiss={onClose} />
      )}
    </div>
  );
}
