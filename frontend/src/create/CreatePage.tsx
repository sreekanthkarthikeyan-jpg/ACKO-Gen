import { useEffect, useMemo, useRef, useState } from 'react';
import { ApiError, askForIcons, cancelRequest, changeItem, getLastRequest, refineView, retryView, type LastRequest, type WorkIcon } from '../api/client';
import type { LibraryState } from '../library/LibraryPage';
import { resize } from '../shell/motion';
import { LoadingGrid } from '../shell/LoadingGrid';
import { href, readRoute, setRequestId, useAskedView, useRequestId } from '../shell/route';
import { Alert, Button, Card, Icon, LinkButton, Typography } from '../umbrella';
import { loadEngine, type Engine } from './engine';
import { buildRefinement, buildRequest, libraryPicks, planViews, resolveRefs, whatIsMissing } from './plan';
import { ReferencePicker } from './ReferencePicker';
import { EmptyStage } from './EmptyStage';
import { draftOf, EMPTY, MAX_REFS, readDraft, readOpen, readSeen, saveOpen, saveRefs, saveSeen, saveWords, type Draft, type DraftRef } from './request';
import { RequestForm } from './RequestForm';
import { Results } from './Results';
import { readUpload } from './upload';
import { isWaiting, useRequest, type IconRequest } from './useRequest';

interface Props {
  library: LibraryState;
  onRetryLibrary: () => void;
  reviewer: boolean;
  /** After an icon was sent or added, so My works and the library know. */
  onSent: () => Promise<void>;
  onSignedOut: () => void;
}
const NO_ERRORS = { prompt: '', refs: '', server: '', result: '' };

/** Screens A4 to A8, B1 to B4, B6 and C4. One page in several states: empty, ready, generating, part failed, failed, done, sending, fixing. */
export function CreatePage({ library, onRetryLibrary, reviewer, onSent, onSignedOut }: Props) {
  const id = useRequestId();
  const asked = useAskedView();
  const [draft, setDraft] = useState<Draft>(readDraft);
  const { request, error: lost, reload, show } = useRequest(id, onSignedOut);
  const [engine, setEngine] = useState<Engine | null>(null);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [asking, setAsking] = useState(false);
  const [picking, setPicking] = useState(false);
  const [last, setLast] = useState<LastRequest | null>(null);
  const promptBox = useRef<HTMLTextAreaElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  const icons = useMemo(() => (typeof library === 'object' && 'icons' in library ? library.icons : []), [library]);
  const refs = useMemo(() => resolveRefs(draft.refs, icons), [draft.refs, icons]);
  const extra = useMemo(() => (engine ? libraryPicks(engine, draft.prompt, refs, icons) : []), [engine, draft.prompt, refs, icons]);
  const planned = useMemo(() => planViews([...refs, ...extra], draft.prompt, draft.settings).map((v) => v.label), [refs, extra, draft]);
  const views = request?.views.filter((v) => v.state !== 'cancelled') ?? [];
  const fixing = views.some((v) => v.icon?.status === 'changes_needed');
  const busy = asking || views.some(isWaiting);

  useEffect(() => { loadEngine().then((e) => setEngine(() => e), () => {}); }, []);
  useEffect(() => saveWords(draft), [draft]);
  useEffect(() => saveRefs(draft.refs), [draft.refs]);
  // The Create tab has no request in its address. Go back to the one this tab had open.
  useEffect(() => {
    // On the way to another page the address has no request either. Leave it alone.
    if (id || readRoute() !== 'create') return;
    const open = readOpen();
    if (open) setRequestId(open);
    else getLastRequest().then(setLast, () => {});
  }, [id]);
  // A request opened from its address brings its own form. One made here keeps what is typed.
  useEffect(() => {
    if (!request || readOpen() === request.id) return;
    saveOpen(request.id);
    setDraft(draftOf(request));
  }, [request]);

  // Seen once it is finished on screen. Working again, as after a refine, makes it news again.
  useEffect(() => { if (request) saveSeen(request.views.some(isWaiting) ? null : request.id); }, [request]);

  const open = (next: IconRequest) => { saveOpen(next.id); show(next); setRequestId(next.id); };
  const refuse = (e: unknown) => {
    if (e instanceof ApiError && e.status === 401) { onSignedOut(); return ''; }
    return (e as Error).message;
  };

  const addRefs = (added: DraftRef[]) => {
    setErrors(NO_ERRORS);
    setDraft((d) => ({ ...d, refs: [...d.refs, ...added].slice(0, MAX_REFS) }));
  };
  const addFiles = async (files: File[]) => {
    const room = MAX_REFS - refs.length;
    if (!files.length) return;
    if (room < 1) { setErrors({ ...NO_ERRORS, refs: 'You already have 2 references. Remove one first.' }); return; }
    try {
      const added = await Promise.all(files.slice(0, room).map(readUpload));
      addRefs(added);
      if (files.length > room) setErrors({ ...NO_ERRORS, refs: `Only ${room === 1 ? 'one' : 'two'} could be added. Use up to 2 references.` });
    } catch (e) { setErrors({ ...NO_ERRORS, refs: `${(e as Error).message} Your prompt is still here.` }); }
  };

  /** Where the page is one column, the result starts below the form. */
  const showStage = () => { if (!window.matchMedia('(min-width: 900px)').matches) stage.current?.scrollIntoView({ block: 'start' }); };
  // From My works, people come for a view and the note on it, not for the form.
  const arrived = Boolean(asked && request);
  useEffect(() => { if (arrived) showStage(); }, [arrived]);

  const generate = async () => {
    if (busy) return;
    const missing = whatIsMissing(refs, draft.prompt);
    setErrors({ ...NO_ERRORS, prompt: missing });
    if (missing) { promptBox.current?.focus(); return; }
    setAsking(true);
    try {
      const rules = engine ?? await loadEngine();
      open(await askForIcons(buildRequest(rules, icons, draft)));
      showStage();
    } catch (e) { setErrors({ ...NO_ERRORS, server: refuse(e) }); }
    setAsking(false);
  };
  const cancel = async () => {
    try {
      const next = await cancelRequest<Draft['settings']>(request!.id);
      if (next.views.some((v) => v.state !== 'cancelled')) show(next);
      else { saveOpen(null); setRequestId(null); }
    } catch (e) { setErrors({ ...NO_ERRORS, result: refuse(e) }); }
  };
  const retry = async (which: number[]) => {
    setErrors(NO_ERRORS);
    try { for (const n of which) show(await retryView(request!.id, n)); } catch (e) { setErrors({ ...NO_ERRORS, result: refuse(e) }); }
  };
  const refine = async (view: number, change: string) => {
    try {
      const next = await refineView<Draft['settings']>(request!.id, view, change, buildRefinement(engine ?? await loadEngine(), request!, change));
      resize('.ig-view-stage', () => show(next));
    } catch (e) { throw new Error(refuse(e)); }
  };
  /** A reviewer's new icon goes straight in. One that was sent back always returns to the team. */
  const sendIcon = async (icon: WorkIcon, imageId: string, details: object) => {
    const action = reviewer && icon.status === 'draft' ? 'publish' : 'submit';
    try { await changeItem(icon.id, action, icon.version, { ...details, imageId }); }
    catch (e) {
      const why = refuse(e);
      reload(); // It may have changed in another tab.
      throw new Error(why);
    }
    reload();
    await onSent();
  };
  const startNew = () => {
    saveOpen(null);
    setRequestId(null);
    setDraft(EMPTY);
    setErrors(NO_ERRORS);
    window.scrollTo({ top: 0 });
  };

  if (library === 'loading') return <main className="ig-page"><h1 className="ig-hidden">Create</h1><LoadingGrid title="Loading" /></main>;
  if (id && !request) {
    return (
      <main className="ig-page ig-notice">
        {lost ? (
          <>
            <Alert variant="error" title="This request didn’t open">{lost}</Alert>
            <div className="ig-confirm">
              <Button onClick={startNew}>Start a new icon</Button>
              <Button variant="white" onClick={reload}>Try again</Button>
            </div>
          </>
        ) : <p className="ig-hidden" role="status">Loading</p>}
      </main>
    );
  }

  const used = draft.refs.flatMap((r) => ('key' in r ? [r.key] : []));
  const empty = !busy && !views.length;
  return (
    <main className="ig-create">
      <div className="ig-request">
        <div className="ig-request-head">
          {fixing && <LinkButton variant="link" href={href('works')} iconLeft={<Icon name="ArrowLeft" />}>Back to My works</LinkButton>}
          <div>
            <Typography textStyle="heading-xl" as="h1">{fixing ? 'Fix and send again' : views.length ? 'Your icon' : 'New icon'}</Typography>
            {views.length > 0 && !busy && <Button variant="white" onClick={startNew}>Start a new icon</Button>}
          </div>
        </div>
        <RequestForm draft={draft} refs={refs} extra={views.length ? [] : extra} busy={busy} again={views.length > 0} promptRef={promptBox}
          promptError={errors.prompt} refsError={errors.refs} serverError={errors.server}
          onPrompt={(prompt) => { setDraft((d) => ({ ...d, prompt })); setErrors(NO_ERRORS); }}
          onSettings={(settings) => setDraft((d) => ({ ...d, settings }))}
          onRemove={(i) => { setErrors(NO_ERRORS); setDraft((d) => ({ ...d, refs: d.refs.filter((r) => r !== keyOf(d.refs, refs, i)), settings: { ...d.settings, main: 0 } })); }}
          onFiles={(files) => void addFiles(files)} onPick={() => setPicking(true)} onGenerate={() => void generate()} />
      </div>
      {empty ? (
        <EmptyStage last={last && last.id !== readSeen() && (last.working || last.done > 0) && (
          <Card variant="secondary" className="ig-last">
            <div>
              <Typography textStyle="body-md-semibold">{last.working ? 'Still making your last icon' : 'Your last icon is ready'}</Typography>
              {last.title && <Typography textStyle="body-md-regular" color="secondary" className="ig-one-line">{`“${last.title}”`}</Typography>}
            </div>
            <Button variant="white" onClick={() => setRequestId(last.id)}>{last.working ? 'See progress' : 'See images'}</Button>
          </Card>
          )} icons={icons} used={used} room={refs.length < MAX_REFS} prompt={draft.prompt}
          lost={'error' in library} onRetry={onRetryLibrary}
          onUse={(key) => addRefs([{ key }])} onAll={() => setPicking(true)} />
      ) : (
        <div ref={stage} className="ig-create-stage">
          <Results request={request} planned={planned} views={views} asked={asked} icons={icons} reviewer={reviewer} onSend={sendIcon} error={errors.result} onCancel={() => void cancel()} onRetry={retry} onRefine={refine} />
        </div>
      )}
      {picking && (
        <ReferencePicker icons={icons.filter((i) => !used.includes(i.key))} room={MAX_REFS - refs.length}
          onAdd={(keys) => addRefs(keys.map((key) => ({ key })))} onClose={() => setPicking(false)} />
      )}
    </main>
  );
}

/** The stored reference behind the one on screen. They differ when an icon has left the library. */
const keyOf = (stored: DraftRef[], shown: ReturnType<typeof resolveRefs>, i: number) => {
  const ref = shown[i];
  return stored.find((r) => ('icon' in ref ? 'key' in r && r.key === ref.icon.key : 'data' in r && r.data === ref.data));
};
