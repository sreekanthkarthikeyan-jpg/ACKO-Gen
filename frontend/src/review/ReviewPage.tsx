import { useEffect, useRef, useState } from 'react';
import { ApiError, changeItem, type QueueIcon } from '../api/client';
import type { Details } from '../create/send';
import { IconImage } from '../library/IconImage';
import { thumbUrl, type LibraryIcon } from '../library/library';
import { Stage } from '../library/Stage';
import { starters } from '../create/plan';
import { EmptyState } from '../shell/EmptyState';
import { Notice, type NoticeData } from '../shell/Notice';
import { Person } from '../shell/Person';
import { depart, resize } from '../shell/motion';
import { LoadingGrid } from '../shell/LoadingGrid';
import { Alert, Button, Typography } from '../umbrella';
import { dayOf } from '../works/works';
import { DecisionPanel } from './DecisionPanel';
import { compareWith, detailsOf, nextIcon, sendingOf, whyGone, type Decision } from './review';
import type { Queue } from './useQueue';

interface Props {
  queue: Queue;
  library: LibraryIcon[];
  email: string;
  onLibraryChange: () => Promise<void>;
  onSignedOut: () => void;
}
interface Shown { icon: QueueIcon; at: number; /** How the picture arrives (M12). */ from: 'pick' | 'next' | 'above' | 'below' }
interface Last { icon: QueueIcon; version: number; decision: Decision; at: number; text: string }

const NOT_WAITING = 'This icon isn’t waiting any more. Another reviewer decided, or the designer took it back.';
const nameOf = (icon: QueueIcon) => icon.name || 'Untitled icon';
const picture = () => document.querySelector('.ig-review-stage img');
const closeGap = (change: () => void) => resize('.ig-queue-item', change);

/** Screens C6 to C8. */
export function ReviewPage({ queue, library, email, onLibraryChange, onSignedOut }: Props) {
  const { icons } = queue;
  const [shown, setShown] = useState<Shown | null>(null);
  const [edits, setEdits] = useState<Record<string, Details>>({});
  const [last, setLast] = useState<Last | null>(null);
  const [message, setMessage] = useState<NoticeData | null>(null);
  const undoing = useRef(false);
  const [gone, setGone] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<'decide' | 'undo' | null>(null);
  const title = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const finished = useRef(false);

  // The icon on screen stays while the list refreshes behind it, so a half-written note is never lost.
  useEffect(() => {
    if (!icons || busy) return;
    if (!shown) {
      if (!icons.length) return;
      // One arrived just after the last decision, which takes the heading that had focus away.
      moveFocus.current = finished.current && document.activeElement === document.body;
      setShown({ icon: icons[0], at: 0, from: 'pick' });
      return;
    }
    const at = icons.findIndex((i) => i.id === shown.icon.id);
    if (at < 0) { if (!gone) setGone(NOT_WAITING); return; }
    const now = icons[at];
    if (gone) setGone('');
    if (now.version === shown.icon.version && at === shown.at) return;
    if (sendingOf(now) !== sendingOf(shown.icon)) { setMessage({ text: 'The designer sent a new version. Check it again.', stay: true }); setLast(null); }
    setShown({ ...shown, icon: now, at });
  }, [icons, shown, busy, gone]);

  // Below 1200px the queue is a row that scrolls. Keep the icon on screen in it.
  const current = shown?.icon.id;
  useEffect(() => {
    const item = document.querySelector('.ig-queue-item [aria-current]')?.getBoundingClientRect();
    const row = document.querySelector('.ig-queue ul');
    if (!item || !row || row.scrollWidth <= row.clientWidth) return;
    const box = row.getBoundingClientRect();
    row.scrollBy({ left: item.left - box.left - (box.width - item.width) / 2 });
  }, [current]);

  // After a decision, keyboard and screen reader users start on the next icon's name.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    title.current?.focus({ preventScroll: true });
    const main = document.querySelector('.ig-review-main, .ig-review-done');
    if (main && main.getBoundingClientRect().top < 0) main.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  const following = icons && shown ? nextIcon(icons, shown.icon.id, shown.at) : null;
  useEffect(() => { if (following) new Image().src = following.imageUrl; }, [following?.imageUrl]);

  const show = (icon: QueueIcon | null, from: Shown['from'], list = icons ?? []) => {
    finished.current = !icon;
    setShown(icon && { icon, at: Math.max(0, list.findIndex((i) => i.id === icon.id)), from });
    setGone('');
    setError('');
  };
  const signedOut = (e: unknown) => e instanceof ApiError && e.status === 401 && (onSignedOut(), true);

  const decide = async (decision: Decision, body: object, instead = '') => {
    if (busy || !shown) return;
    const { icon, at } = shown;
    const details = edits[sendingOf(icon)] ?? detailsOf(icon);
    setBusy('decide');
    setError('');
    try {
      const { version } = await changeItem(icon.id, 'decide', icon.version, { ...body, decision });
      const name = decision === 'approve' ? details.name.trim() : nameOf(icon);
      await depart(picture(), decision === 'approve');
      const text = decision === 'approve' ? `${name} is now in the library.`
        : decision === 'changes' ? `${name} was sent back with your note.` : `${name} was sent back. They’ll see ${instead} instead.`;
      moveFocus.current = true;
      closeGap(() => {
        const rest = (icons ?? []).filter((i) => i.id !== icon.id);
        queue.drop(icon.id);
        show(nextIcon(rest, icon.id, at), 'next', rest);
        setLast({ icon, version, decision, at, text });
        setMessage(null);
        setBusy(null);
      });
      if (decision === 'approve') void onLibraryChange();
      void queue.refresh();
    } catch (e) {
      setBusy(null);
      if (signedOut(e)) return;
      const why = whyGone(e as ApiError, email);
      if (why) { setGone(why); queue.drop(icon.id); }
      else setError((e as ApiError).message);
      if ((e as ApiError).status === 409) void queue.refresh();
    }
  };

  const undo = async () => {
    if (busy || !last) return;
    setBusy('undo');
    undoing.current = true;
    try {
      const { version } = await changeItem(last.icon.id, 'undo', last.version);
      const icon = { ...last.icon, version };
      moveFocus.current = true;
      closeGap(() => {
        queue.put(icon);
        setShown({ icon, at: last.at, from: last.decision === 'approve' ? 'above' : 'below' });
        setGone('');
        setError('');
        setLast(null);
        setMessage({ text: `${nameOf(icon)} is back in the queue.` });
        setBusy(null);
      });
      if (last.decision === 'approve') void onLibraryChange();
      void queue.refresh();
    } catch (e) {
      setBusy(null);
      if (signedOut(e)) return;
      if ((e as ApiError).status === 409) { setLast(null); setMessage({ text: 'This can’t be undone. The icon has changed since.', error: true }); }
      else setMessage({ text: `It wasn’t undone. ${(e as ApiError).message}`, error: true });
    }
    undoing.current = false;
  };

  const said = message ?? (last && { text: last.text });
  // The toast closes itself when Undo is pressed. If undoing fails, there has to be something left to try again.
  const notice = (
    <Notice notice={said && { ...said, action: last && busy !== 'undo' ? { label: 'Undo', run: () => void undo() } : undefined }}
      onClose={() => { if (undoing.current) return; setMessage(null); setLast(null); }} />
  );

  if (!icons) {
    return queue.error ? (
      <main className="ig-page ig-notice">
        <Alert variant="error" title="The queue didn’t load">{queue.error}</Alert>
        <Button variant="white" onClick={() => void queue.refresh()}>Try again</Button>
      </main>
    ) : <main className="ig-page"><h1 className="ig-hidden">Review</h1><LoadingGrid title="Loading the queue" /></main>;
  }
  if (!shown) {
    if (icons.length) return null;
    return (
      <>
      <main className="ig-page ig-review-done">
        <EmptyState as="h1" headRef={title} title="All reviewed" words="New icons show here when people send them." icons={starters(library, 3)} />
      </main>
      {notice}
      </>
    );
  }

  const { icon, from } = shown;
  const sending = sendingOf(icon);
  const similar = compareWith(icon, library);
  return (
    <>
    <main className="ig-review">
      <section className="ig-queue" aria-label="Queue">
        <div className="ig-queue-head">
          <Typography textStyle="heading-md" as="h1">{`${icons.length} to review`}</Typography>
          <Typography textStyle="body-md-regular" color="secondary">Oldest first</Typography>
        </div>
        <ul>
          {icons.map((i) => (
            <li key={i.id} className="ig-queue-item">
              <button type="button" aria-current={i.id === icon.id || undefined}
                onClick={() => { if (!busy && i.id !== icon.id) { setMessage(null); show(i, 'pick'); } }}>
                <span className="ig-queue-image"><IconImage icon={{ name: i.name, image: i.imageUrl, thumb: thumbUrl(i.imageUrl) }} /></span>
                <span>
                  <Typography textStyle="body-md-medium" as="span" className="ig-work-name">{nameOf(i)}</Typography>
                  <Typography textStyle="body-md-regular" as="span" color="secondary">{`Sent ${dayOf(i.sentAt ?? i.createdAt, Date.now())}`}</Typography>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="ig-review-main">
        <div className="ig-review-head">
          <Person email={icon.owner} />
          <div ref={title} tabIndex={-1}>
            <Typography textStyle="heading-lg" as="h2" className="ig-break">{nameOf(icon)}</Typography>
            <Typography textStyle="body-md-regular" color="secondary" className="ig-break">{`Sent ${dayOf(icon.sentAt ?? icon.createdAt, Date.now())} by ${icon.owner}`}</Typography>
          </div>
        </div>
        <Stage className="ig-review-stage" from={from}>
          <IconImage key={sending} icon={{ name: nameOf(icon), image: icon.imageUrl, thumb: thumbUrl(icon.imageUrl) }} large />
        </Stage>
        {similar.length > 0 && (
          <section className="ig-compare">
            <Typography textStyle="heading-sm" as="h2">Similar approved icons</Typography>
            <Typography textStyle="body-md-regular" color="secondary">Does it match the set? Does one of these already do the job?</Typography>
            <ul>
              {similar.map((i) => (
                <li key={i.key}>
                  <span className="ig-tile"><IconImage icon={i} eager /></span>
                  <Typography textStyle="body-md-regular" as="span" className="ig-break">{i.name}</Typography>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <DecisionPanel key={sending} icon={icon} details={edits[sending] ?? detailsOf(icon)} onDetails={(d) => setEdits((all) => ({ ...all, [sending]: d }))}
        icons={library} similar={similar} gone={gone} more={Boolean(following)} busy={busy === 'decide'} error={error} onDecide={decide}
        onNext={() => { moveFocus.current = true; closeGap(() => { setMessage(null); show(following, 'next'); }); }} />
    </main>
    {notice}
    </>
  );
}
