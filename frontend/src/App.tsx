import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CreatePage } from './create/CreatePage';
import { ApiError, getApproved, getLibraryEdits, getLibraryFile, getManifest, getSession, getWorks, signIn, signOut, type Session } from './api/client';
import { tester } from './api/testers';
import { approvedIcons, buildLibrary } from './library/library';
import { LibraryPage, NO_SEARCH, type LibraryState } from './library/LibraryPage';
import { ReviewPage } from './review/ReviewPage';
import { useQueue } from './review/useQueue';
import { useKeptFocus } from './shell/focus';
import { Header, TITLES } from './shell/Header';
import { land } from './shell/motion';
import { takeMovingOn, useRoute } from './shell/route';
import { SignIn } from './shell/SignIn';
import { Alert, Button } from './umbrella';
import { starters } from './create/plan';
import { WorksPage, type WorksState } from './works/WorksPage';

export function App() {
  useKeptFocus();
  const [session, setSession] = useState<Session | null | 'loading' | { error: string }>('loading');
  const checkSession = useCallback(() => {
    setSession('loading');
    getSession().then((found) => found ?? (tester ? signIn(tester) : null)).then(setSession, (e: Error) => setSession({ error: e.message }));
  }, []);
  useEffect(checkSession, [checkSession]);

  if (session === 'loading') return <p className="ig-hidden" role="status">Loading</p>;
  if (session === null || ('access' in session && !session.access)) return <SignIn known={session} onDone={setSession} />;
  if ('error' in session) {
    return (
      <main className="ig-page ig-notice">
        <Alert variant="error" title="Icon Gen didn’t open">{session.error}</Alert>
        <Button variant="white" onClick={checkSession}>Try again</Button>
      </main>
    );
  }
  return <SignedIn key={session.email} session={session} onSignOut={() => { signOut(); setSession(null); }} />;
}

function SignedIn({ session, onSignOut }: { session: Session; onSignOut: () => void }) {
  const route = useRoute();
  useLayoutEffect(() => {
    document.title = `${TITLES[route]}, Icon Gen`;
    if (takeMovingOn()) window.scrollTo({ top: 0, behavior: 'instant' });
    land();
  }, [route]);
  const [library, setLibrary] = useState<LibraryState>('loading');
  const [search, setSearch] = useState(NO_SEARCH);
  // A failed refresh keeps what is on screen.
  const refresh = useCallback(async (keep = true) => {
    try {
      const [manifest, file, edits, approved] = await Promise.all([getManifest(), getLibraryFile(), getLibraryEdits(), getApproved()]);
      setLibrary({ icons: [...buildLibrary(manifest, file, edits), ...approvedIcons(approved, edits)] });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) onSignOut();
      else if (!keep) setLibrary({ error: (e as Error).message });
    }
    // Loads once per sign-in, and again on Try again.
  }, []);
  const [works, setWorks] = useState<WorksState>('loading');
  const refreshWorks = useCallback(async () => {
    try {
      const next = await getWorks();
      setWorks(next);
      return next;
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) onSignOut();
      else setWorks((now) => (typeof now === 'object' && 'items' in now ? now : { error: (e as Error).message }));
      return null;
    }
  }, []);
  const loadWorks = useCallback(() => { setWorks('loading'); void refreshWorks(); }, [refreshWorks]);
  const queue = useQueue(session.reviewer, onSignOut);
  const load = useCallback(() => { setLibrary('loading'); void refresh(false); }, [refresh]);
  useEffect(load, [load]);
  // Decisions are made elsewhere, so look again on opening My works and on coming back to this window.
  useEffect(() => { if (route !== 'review') void refreshWorks(); void queue.refresh(); }, [route, refreshWorks, queue.refresh]);
  useEffect(() => {
    const back = () => { if (document.visibilityState === 'visible') { void refreshWorks(); void queue.refresh(); } };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, [refreshWorks, queue.refresh]);
  // An icon approved since the library loaded, or the one to use instead, has to be there to open it.
  const items = typeof works === 'object' && 'items' in works ? works.items : [];
  const needed = items.flatMap((i) => (i.status === 'approved' ? [`h:${i.imageId}`] : i.useInstead ? [i.useInstead] : [])).join();
  const settled = useRef('');
  useEffect(() => {
    if (typeof library !== 'object' || !('icons' in library) || settled.current === needed) return;
    settled.current = needed;
    if (needed.split(',').some((key) => key && !library.icons.some((i) => i.key === key))) void refresh();
  }, [library, needed, refresh]);
  const sent = useCallback(async () => { await Promise.all([refreshWorks(), refresh()]); }, [refreshWorks, refresh]);
  const toFix = items.filter((i) => i.status === 'changes_needed').length;

  return (
    <>
      <Header route={route} session={session} toFix={toFix} toReview={queue.icons?.length ?? 0} onSignOut={onSignOut} />
      {route === 'create' ? (
        <CreatePage library={library} onRetryLibrary={() => void refresh(false)} reviewer={session.reviewer} onSent={sent} onSignedOut={onSignOut} />
      ) : route === 'works' ? (
        <WorksPage state={works} reviewer={session.reviewer} samples={typeof library === 'object' && 'icons' in library ? starters(library.icons, 5) : []}
          onRetry={loadWorks} onRefresh={async () => { await refreshWorks(); }} onSignedOut={onSignOut} />
      ) : route === 'review' && session.reviewer ? (
        <ReviewPage queue={queue} library={typeof library === 'object' && 'icons' in library ? library.icons : []} email={session.email} onLibraryChange={refresh} onSignedOut={onSignOut} />
      ) : (
        <LibraryPage state={library} reviewer={session.reviewer} search={search} onSearch={setSearch} onRetry={load} onRefresh={refresh} />
      )}
    </>
  );
}
