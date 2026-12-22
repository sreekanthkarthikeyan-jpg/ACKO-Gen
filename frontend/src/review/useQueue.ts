import { useCallback, useMemo, useRef, useState } from 'react';
import { ApiError, getQueue, type QueueIcon } from '../api/client';
import { oldestFirst } from './review';

export interface Queue {
  /** Null until it has loaded. */
  icons: QueueIcon[] | null;
  error: string;
  refresh: () => Promise<void>;
  /** Shows a decision at once, without waiting for the server's list. */
  drop: (id: string) => void;
  put: (icon: QueueIcon) => void;
}

/** What is waiting for the reviewers. Shared by the count on the tab and the Review screen. */
export function useQueue(reviewer: boolean, onSignedOut: () => void): Queue {
  const [icons, setIcons] = useState<QueueIcon[] | null>(null);
  const [error, setError] = useState('');
  const changes = useRef(0);

  const refresh = useCallback(async () => {
    if (!reviewer) return;
    const seen = changes.current;
    try {
      const next = await getQueue();
      // A decision made meanwhile would bring its icon back. That decision asks again itself.
      if (seen !== changes.current) return;
      setIcons(next);
      setError('');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) onSignedOut();
      else setError((e as Error).message);
    }
    // onSignedOut only clears the session, so an older copy does the same.
  }, [reviewer]);
  const change = (next: (now: QueueIcon[]) => QueueIcon[]) => {
    changes.current += 1;
    setIcons((now) => next(now ?? []));
  };
  const drop = useCallback((id: string) => change((now) => now.filter((i) => i.id !== id)), []);
  const put = useCallback((icon: QueueIcon) => change((now) => oldestFirst([...now.filter((i) => i.id !== icon.id), icon])), []);
  return useMemo(() => ({ icons, error, refresh, drop, put }), [icons, error, refresh, drop, put]);
}
