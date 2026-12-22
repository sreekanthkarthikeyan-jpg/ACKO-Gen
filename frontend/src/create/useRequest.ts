import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ApiError, getRequest, runView, type ServerRequest } from '../api/client';
import type { Settings } from './request';

export type IconRequest = ServerRequest<Settings>;
const ASK_EVERY = 2500;
export const isWaiting = (view: { state: string }) => view.state === 'queued' || view.state === 'generating';

/** Follows one request until nothing is being made. The server does the work; this only starts it and asks. */
export function useRequest(id: string | null, onSignedOut: () => void) {
  const [request, setRequest] = useState<IconRequest | null>(null);
  const [error, setError] = useState('');
  const started = useRef(new Set<string>());
  const wanted = useRef(id);
  wanted.current = id;
  const signedOut = useRef(onSignedOut);
  signedOut.current = onSignedOut;

  const take = useCallback((next: IconRequest) => {
    if (next.id !== wanted.current) return;
    setRequest(next);
    setError('');
  }, []);
  const fail = useCallback((e: unknown) => { if (e instanceof ApiError && e.status === 401) signedOut.current(); }, []);

  const load = useCallback(() => {
    if (!id) return;
    setError('');
    getRequest<Settings>(id).then(take, (e: Error) => { fail(e); if (wanted.current === id) setError(e.message); });
  }, [id, take, fail]);
  // A request made here is on screen a moment before the address names it. Without this the form would blink out.
  const made = useRef<string | null>(null);
  useEffect(() => { if (made.current === id) made.current = null; }, [id]);
  const current = request && (request.id === id || request.id === made.current) ? request : null;
  const missing = Boolean(id) && !current;
  useEffect(() => { if (missing) load(); }, [missing, load]);

  // Start whatever is in line. Asking twice is safe: the server makes each view once.
  useEffect(() => {
    for (const view of current?.views ?? []) {
      const key = `${current!.id}/${view.n}/${view.attempt}`;
      if (view.state !== 'queued' || started.current.has(key)) continue;
      started.current.add(key);
      runView<Settings>(current!.id, view.n).then(take, (e) => { started.current.delete(key); fail(e); });
    }
  }, [current, take, fail]);

  const waiting = current?.views.some(isWaiting) ?? false;
  useEffect(() => {
    if (!waiting || !id) return;
    let timer = 0;
    let stopped = false;
    const ask = async () => {
      // A missed answer isn't worth a message: the next one comes in a moment.
      await getRequest<Settings>(id).then((next) => { if (!stopped) take(next); }, fail);
      if (!stopped) timer = window.setTimeout(ask, ASK_EVERY);
    };
    timer = window.setTimeout(ask, ASK_EVERY);
    return () => { stopped = true; window.clearTimeout(timer); };
  }, [waiting, id, take, fail]);

  /** For a request that was just made: shows it without loading it again. */
  const show = useCallback((next: IconRequest) => {
    if (next.id !== wanted.current) made.current = next.id;
    flushSync(() => { setRequest(next); setError(''); });
  }, []);
  return { request: current, error, reload: load, show };
}
