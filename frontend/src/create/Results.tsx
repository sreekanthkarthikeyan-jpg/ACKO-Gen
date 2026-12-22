import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { IconStatus, ServerView, WorkIcon } from '../api/client';
import { DraftDownload } from '../library/FileDownload';
import type { LibraryIcon } from '../library/library';
import { leave, resize } from '../shell/motion';
import { href, iconHref } from '../shell/route';
import { Notice, type NoticeData } from '../shell/Notice';
import { closePanel, focusPanel } from '../shell/SidePanel';
import { Alert, Button, Chip, IconButton, LinkButton, TextInput, Typography } from '../umbrella';
import { MAX_PROMPT } from './request';
import { optionName } from './options';
import { detailsFor, fixFor, isNewFor, startView, type Details } from './send';
import { SendPanel } from './SendPanel';
import { isWaiting, type IconRequest } from './useRequest';

/** Under 10 seconds nobody needs a clock. After that, say how long it has been, never how long is left. */
const CLOCK_FROM = 10;
/** Common changes, sent as they are written. Each makes one new image. */
const QUICK = ['Face the other way', 'Straight on', 'Less detail', 'Bigger object'];
const listed = new Intl.ListFormat('en-GB');
const spent = (s: number) => (s < 60 ? `${s} seconds` : `${Math.floor(s / 60)} min ${s % 60} s`);

function Waiting({ seconds }: { seconds: number }) {
  const [from] = useState(() => Date.now() - seconds * 1000);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const s = Math.max(0, Math.floor((now - from) / 1000));
  return <>{s < CLOCK_FROM ? 'Generating' : `Generating, ${spent(s)} so far`}</>;
}

/** The picture itself, or what is happening instead of it. */
function Picture({ view, fresh, name, wait }: { view?: ServerView; fresh?: boolean; name: string; wait: ReactNode }) {
  const [broken, setBroken] = useState('');
  if (view?.state === 'done' && view.image && broken !== view.image) {
    const { image } = view;
    return <img key={image} src={image} alt={name} width={1024} height={1024} className={fresh ? 'is-fresh' : undefined} onError={() => setBroken(image)} />;
  }
  const words = !view ? 'Starting' : view.state === 'failed' ? 'Didn’t generate' : view.state === 'done' ? 'The image didn’t load. Refresh the page.' : wait;
  return <Typography textStyle="body-md-regular" as="span" color="secondary">{words}</Typography>;
}

/** What each sent icon can still do from here. A draft gets the full send box instead. */
const STANDS: Partial<Record<IconStatus, { title: string; link: string; to: (icon: WorkIcon) => string }>> = {
  in_review: { title: 'With the visual design team', link: 'Open in My works', to: () => href('works') },
  approved: { title: 'In the library', link: 'Open in library', to: (icon) => iconHref(`h:${icon.imageId}`) },
  already_exists: { title: 'The library already has this', link: 'Open in My works', to: () => href('works') },
  replaced: { title: 'You sent a newer one', link: 'Open in My works', to: () => href('works') },
};

interface Props {
  request: IconRequest | null;
  /** What was just asked for. Holds the frames' places until there are real views. */
  planned: string[];
  views: ServerView[];
  /** The view people came for, from My works. */
  asked: number | null;
  icons: LibraryIcon[];
  reviewer: boolean;
  error: string;
  onCancel: () => void;
  onRetry: (views: number[]) => Promise<void>;
  onRefine: (view: number, change: string) => Promise<void>;
  /** Sends a finished view, or adds it to the library. For a fix, `icon` is the one that was sent back. */
  onSend: (icon: WorkIcon, imageId: string, details: object) => Promise<void>;
}

/** The right side of Create: A5 to A8 and B6 are this one layout in different states. */
export function Results({ request, planned, views, asked, icons, reviewer, error, onCancel, onRetry, onRefine, onSend }: Props) {
  const requestId = request?.id ?? '';
  const group = useId();
  const [chosen, setChosen] = useState<number | null>(null);
  const [dark, setDark] = useState(false);
  const [change, setChange] = useState('');
  const [changeError, setChangeError] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [sentAgain, setSentAgain] = useState(false);
  /** Just sent from the panel. */
  const [sent, setSent] = useState(false);
  const [notice, setNotice] = useState<NoticeData | null>(null);
  /** The view whose details are open. What was typed stays when the panel closes. */
  const [panel, setPanel] = useState<number | null>(null);
  const [details, setDetails] = useState<Details | null>(null);
  const head = useRef<HTMLDivElement>(null);
  const refineInput = useRef<HTMLInputElement>(null);
  const sendButton = useRef<HTMLDivElement>(null);
  // A new request starts clean, but the frames stay the same elements so nothing jumps.
  const [showing, setShowing] = useState(requestId);
  if (showing !== requestId) {
    setShowing(requestId); setChosen(null); setChange(''); setChangeError(''); setSendError(''); setSentAgain(false); setSent(false); setNotice(null); setPanel(null); setDetails(null);
  }

  const waiting = views.filter(isWaiting);
  const done = views.filter((v) => v.state === 'done');
  const failed = views.filter((v) => v.state === 'failed');
  const picked = done.find((v) => v.n === chosen) ?? startView(views, asked);
  const fix = fixFor(picked, views);
  const canSend = picked && picked.icon && (!fix || isNewFor(fix, picked));

  // Only an image that arrives while somebody waits gets the reveal, not one that was here on opening.
  const awaited = useRef(new Set<string>());
  waiting.forEach((v) => awaited.current.add(`${requestId}/${v.n}/${v.attempt}`));
  const isFresh = (v: ServerView) => awaited.current.has(`${requestId}/${v.n}/${v.attempt}`);
  // A refined image is what somebody just asked for, so it becomes the choice when it is ready. Until then the
  // picture it is made from stays.
  const making = waiting.some((v) => v.basedOn);
  const refined = done.filter((v) => v.basedOn && isFresh(v)).at(-1)?.n;
  useEffect(() => { if (refined) setChosen(refined); }, [refined]);

  // With many options the strip scrolls. Keep the one that matters in it: the one being made, or the choice.
  const strip = useRef<HTMLFieldSetElement>(null);
  const inStrip = making ? views.length : picked?.n;
  useEffect(() => {
    const box = strip.current;
    const tile = making ? box?.querySelector<HTMLElement>('.ig-option:last-child') : box?.querySelector<HTMLElement>('[data-chosen]');
    if (!box || !tile) return;
    box.scrollTo({ left: tile.offsetLeft - (box.clientWidth - tile.offsetWidth) / 2, top: tile.offsetTop - (box.clientHeight - tile.offsetHeight) / 2 });
  }, [making, inStrip]);

  const many = (views.length || planned.length) > 1;
  const nameOf = (view: ServerView) => (many ? optionName(view.n) : 'Your icon');
  const about = (view: ServerView) => (view.basedOn ? view.change.charAt(0).toUpperCase() + view.change.slice(1) : view.label);
  const names = (list: ServerView[]) => listed.format(list.map((v) => nameOf(v)));
  const nothing = views.length > 0 && failed.length === views.length;
  const stands = picked?.icon && !fix ? STANDS[picked.icon.status] : undefined;
  const title = !views.length ? 'Starting' : nothing ? 'Nothing was generated'
    : making ? 'Making your change' : !done.length ? (many ? 'Making two options' : 'Making your icon')
      : stands ? stands.title : picked?.icon?.status === 'changes_needed' ? 'What you sent' : done.length > 1 ? 'Choose the one you like' : 'Your icon is ready';
  const said = !views.length ? '' : waiting.length && !done.length ? 'Generating.' : nothing ? 'Nothing was generated.'
    : `${names(done)} ready.${failed.length ? ` ${names(failed)} didn’t generate.` : ''}${waiting.length ? ` Generating ${names(waiting)}.` : ''}`;

  const act = async (work: Promise<void>) => { setSending(true); await work; setSending(false); };
  const refine = async (what: string) => {
    if (sending || !picked) return;
    if (waiting.length) return;
    if (!what) { setChangeError('Say what should change.'); refineInput.current?.focus(); return; }
    setChangeError('');
    await act(onRefine(picked.n, what).then(() => {
      setChange('');
      // The button that was pressed gives way to Cancel. The new picture may also be above the screen.
      head.current?.focus();
    }, (e: Error) => setChangeError(e.message)));
  };

  const pick = (view: ServerView) => {
    setChosen(view.n);
    setSendError('');
    setChangeError('');
    setSentAgain(false);
    setNotice(null);
    // The details belong to a view that can still be sent as a new icon.
    if (panel !== null) { if (view.icon?.status === 'draft' && !fixFor(view, views)) setPanel(view.n); else closeDetails(); }
  };
  const openDetails = () => {
    if (!picked || !request) return;
    // An icon that was sent before keeps its own details. Otherwise, whatever was typed last time.
    setDetails(picked.icon?.category ? detailsFor(request, picked.icon, icons) : details ?? detailsFor(request, null, icons));
    resize('.ig-view-stage', () => setPanel(picked.n));
    focusPanel();
  };
  const closeDetails = () => closePanel(leave, () => {
    resize('.ig-view-stage', () => setPanel(null));
    sendButton.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  });
  const close = useRef(closeDetails);
  close.current = closeDetails;
  useEffect(() => {
    if (panel === null) return;
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) close.current(); };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [panel]);
  const sendAgain = async () => {
    if (sending || !fix || !picked?.imageId) return;
    setSendError('');
    const { name, category, words, usedFor } = fix;
    await act(onSend(fix, picked.imageId, { name, category, words, usedFor }).then(() => { setSentAgain(true); setNotice({ text: 'Sent to the visual design team.' }); }, (e: Error) => setSendError(e.message)));
  };

  // Sending again swaps the button for a link, so focus moves to the link.
  const sentLink = sentAgain && Boolean(stands);
  useEffect(() => { if (sentLink) sendButton.current?.querySelector('a')?.focus({ preventScroll: true }); }, [sentLink]);
  // The panel has nothing left to do. It goes when the page beside it says where the icon is now.
  const settled = Boolean(stands);
  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => {
      setSent(false);
      close.current();
      setNotice({ text: reviewer ? 'Added to the library. Everyone can use it now.' : 'Sent to the visual design team.' });
    }, settled ? 0 : 3000);
    return () => window.clearTimeout(timer);
  }, [sent, settled, reviewer]);
  const mustRefine = Boolean(fix) && !canSend;
  const wait = waiting.length > 0 && <Waiting key={waiting.map((v) => `${v.n}/${v.attempt}`).join()} seconds={Math.max(...waiting.map((v) => v.seconds))} />;
  const cancel = <Button variant="white" onClick={onCancel}>Cancel</Button>;

  return (
    <div className={panel !== null ? 'ig-result is-open' : 'ig-result'}>
      <section className={`ig-stage-side ig-behind${many ? ' has-options' : ''}`} aria-label="Result">
        {fix && (
          <Alert variant="warning" title="Changes needed, from the visual design team" className="ig-note">{`${fix.reason}. ${fix.note}`}</Alert>
        )}
        <div className="ig-stage-head">
          <div ref={head} tabIndex={-1}>
            <Typography textStyle="heading-lg" as="h2">{title}</Typography>
          </div>
          {picked ? (
            <div className="ig-keep">
              {picked.icon?.status !== 'approved' && picked.imageId && (
                <div><DraftDownload key={picked.imageId} imageId={picked.imageId} name={`${request?.prompt.slice(0, 40) || 'icon'}${many ? ` option ${picked.n}` : ''}`}>Download draft</DraftDownload></div>
              )}
              {picked.icon && !mustRefine && panel === null && (
                <div ref={sendButton}>
                  {stands ? <LinkButton variant="primary" fullWidth href={stands.to(picked.icon)}>{stands.link}</LinkButton>
                    : fix ? <Button fullWidth aria-busy={sending} onClick={() => void sendAgain()}>{sending ? 'Sending' : 'Send again'}</Button>
                      : <Button fullWidth onClick={openDetails}>{reviewer ? 'Add to library' : 'Send for approval'}</Button>}
                </div>
              )}
            </div>
          ) : waiting.length > 0 && cancel}
        </div>
        <div role="alert">{sendError && <Alert variant="error" layout="inline">{sendError}</Alert>}</div>
        <p className="ig-hidden" role="status">{said}</p>

        {nothing ? (
          <div className="ig-failed">
            <Alert variant="error" title="We couldn’t generate this">{`${failed[0].error} Your references, prompt and settings are still here. You can also change them first.`}</Alert>
            <Button onClick={() => { if (!sending) void act(onRetry(failed.map((v) => v.n))); }}>Try again</Button>
          </div>
        ) : (
          <div className="ig-board">
            <div className={dark && picked ? 'ig-view-stage is-dark' : 'ig-view-stage'} data-state={picked ? 'done' : views[0]?.state ?? 'empty'}>
              <Picture view={picked ?? views[0]} fresh={picked && isFresh(picked)} name={picked ? `${nameOf(picked)}. ${about(picked)}` : ''} wait={wait} />
              {picked && <IconButton icon={dark ? 'Sun' : 'Moon'} variant="white" className="ig-stage-dark" title={dark ? 'Light background' : 'Dark background'} onClick={() => setDark(!dark)}>{dark ? 'Light background' : 'Dark background'}</IconButton>}
            </div>
            {many && (
              <fieldset className="ig-options" ref={strip}>
                <legend className="ig-hidden">Options</legend>
                {(views.length ? views : planned).map((view, i) => (
                  <label key={i + 1} className="ig-option" data-state={typeof view === 'string' ? 'empty' : view.state} data-chosen={(view === picked) || undefined}>
                    {typeof view !== 'string' && view.state === 'done' && <input type="radio" className="ig-hidden" name={group} aria-label={`${nameOf(view)}. ${about(view)}`} checked={view === picked} onChange={() => pick(view)} />}
                    <span className="ig-option-image">
                      {typeof view !== 'string' && (view.state === 'done' && view.image ? <img src={view.image} alt="" />
                        : <Typography textStyle="body-md-regular" as="span" color="secondary">{view.state === 'failed' ? 'Failed' : 'Making'}</Typography>)}
                    </span>
                  </label>
                ))}
              </fieldset>
            )}
          </div>
        )}

        {!nothing && failed.length > 0 && (
          <div className="ig-failed">
            <Alert variant="error" title={`${failed.length > 1 ? `${failed.length} images` : 'One image'} didn’t generate`}>{failed[0].error}</Alert>
            <Button variant="white" onClick={() => { if (!sending) void act(onRetry(failed.map((v) => v.n))); }}>Try again</Button>
          </div>
        )}
        <div role="alert">{error && <Alert variant="error" layout="inline">{error}</Alert>}</div>

        {picked && (
          <form className="ig-refine" aria-label="Change it" onSubmit={(e) => { e.preventDefault(); void refine(change.trim()); }}>
            {waiting.length > 0 ? (
              <div className="ig-refine-wait">
                <Typography textStyle="body-lg-regular" color="secondary">{wait}</Typography>
                {cancel}
              </div>
            ) : (
              <>
                <div className="ig-refine-row">
                  <TextInput inputRef={refineInput} label={'Change this image'} placeholder="Such as fewer windows" maxLength={MAX_PROMPT} value={change}
                    error={Boolean(changeError)} errorText={changeError || undefined} onChange={(e) => { setChange(e.target.value); setChangeError(''); }} />
                  <Button type="submit" variant={mustRefine ? 'primary' : 'white'} aria-busy={sending}>Make change</Button>
                </div>
                <div className="ig-quick" role="group" aria-label="Quick changes. Each makes one new image">
                  {QUICK.map((what) => <Chip key={what} size="md" label={what} onSelect={() => void refine(what)} />)}
                </div>
              </>
            )}
          </form>
        )}
      </section>
      {panel !== null && picked?.imageId && picked.icon && details && (
        <SendPanel view={{ name: nameOf(picked), image: picked.image, imageId: picked.imageId }} reviewer={reviewer} icons={icons} details={details}
          onDetails={setDetails} onSend={async (filled) => { await onSend(picked.icon!, picked.imageId!, filled); setSent(true); }} onClose={closeDetails} />
      )}
      <Notice notice={notice} onClose={() => setNotice(null)} />
    </div>
  );
}
