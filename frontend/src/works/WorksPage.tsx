import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, changeItem, openWork, retryView, type Works } from '../api/client';
import { startRequest } from '../create/request';
import { DraftDownload, FileDownload } from '../library/FileDownload';
import { IconImage } from '../library/IconImage';
import { thumbUrl, type LibraryIcon } from '../library/library';
import { Stage } from '../library/Stage';
import { EmptyState } from '../shell/EmptyState';
import { LoadingGrid } from '../shell/LoadingGrid';
import { Notice, type NoticeData } from '../shell/Notice';
import { PageHead } from '../shell/PageHead';
import { goToRequest, href, iconHref, readWork, setOpenWork, useOpenWork } from '../shell/route';
import { Segmented } from '../shell/Segmented';
import { SidePanel } from '../shell/SidePanel';
import { useSlash } from '../shell/useSlash';
import { useTilePanel } from '../shell/useTilePanel';
import { Alert, Badge, Button, Card, Icon, IconButton, LinkButton, SearchInput, Typography } from '../umbrella';
import { colourOf, describe, labelOf, listWorks, STATUSES, type Work, type WorkStatus } from './works';

export type WorksState = Works | { error: string } | 'loading';
interface Props {
  state: WorksState;
  reviewer: boolean;
  /** Approved icons to start from, while there is little here. */
  samples: LibraryIcon[];
  onRetry: () => void;
  /** Loads again without clearing the screen. */
  onRefresh: () => Promise<void>;
  onSignedOut: () => void;
}
type Filter = 'all' | WorkStatus;
/** Up to here everything fits in one row with New icon, so there is nothing to search or filter. */
const FEW = 4;

/** Screens A9, B5 and C5. */
export function WorksPage({ state, reviewer, samples, onRetry, onRefresh, onSignedOut }: Props) {
  const [chosen, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const box = useRef<HTMLInputElement>(null);
  useSlash(box);
  const [notice, setNotice] = useState<NoticeData | null>(null);
  const openKey = useOpenWork();
  const works = typeof state === 'object' && 'items' in state ? listWorks(state) : null;
  const open = works?.find((w) => w.key === openKey);
  const count = (f: Filter) => (f === 'all' ? works?.length : works?.filter((w) => w.status === f).length) ?? 0;
  // A filter goes when its last icon does.
  const filters: Filter[] = ['all', ...STATUSES.filter(count)];
  const filter = filters.includes(chosen) && (works?.length ?? 0) > FEW ? chosen : 'all';
  const few = Boolean(works?.length) && works!.length <= FEW;
  const words = few ? [] : query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = works?.filter((w) => (filter === 'all' || w.status === filter) && words.every((word) => w.name.toLowerCase().includes(word))) ?? [];
  // The bar stays in reach while scrolling, so new results must start from the top.
  const ask = (next: string) => { setQuery(next); window.scrollTo({ top: 0 }); };
  const lost = useCallback(() => document.querySelector<HTMLElement>('.ig-segments [aria-pressed="true"]')?.focus({ preventScroll: true }), []);
  const { show, close } = useTilePanel(open?.key, readWork, setOpenWork, lost);
  const making = typeof state === 'object' && 'making' in state ? state.making : [];

  useEffect(() => {
    if (!making.length) return;
    const timer = window.setTimeout(() => void onRefresh(), 5000);
    return () => window.clearTimeout(timer);
  }, [state, making.length, onRefresh]);

  /** Runs one change. A refusal says why, and the list is loaded again because it was out of date. */
  const act = async (work: () => Promise<void>) => {
    setNotice(null);
    try { await work(); } catch (e) {
      if (e instanceof ApiError && e.status === 401) { onSignedOut(); return; }
      setNotice({ text: (e as Error).message, error: true });
      if (e instanceof ApiError && e.status) await onRefresh();
    }
  };
  const withdraw = (work: Work) => act(async () => {
    if (work.status !== 'in_review') return;
    await changeItem(work.icon.id, 'withdraw', work.icon.version);
    await onRefresh();
    setNotice({ text: `${work.name} is a draft again.` });
  });
  const main = (work: Work) => act(async () => {
    if (work.status === 'failed') {
      await retryView(work.failed.requestId, work.failed.view);
      goToRequest(work.failed.requestId);
    } else {
      const { id, view } = await openWork(work.icon.id);
      goToRequest(id, view);
    }
  });

  return (
    <main className="ig-page">
      <div className={few ? 'ig-behind ig-contents is-few' : 'ig-behind ig-contents'}>
        <PageHead title="My works">Everything you generate is saved here. Unused drafts are deleted after 30 days.</PageHead>
        {making.map((m) => (
          <Card key={m.id} variant="secondary" className="ig-last"><Typography textStyle="body-md-medium" className="ig-break">{`“${m.title || 'Your icon'}” is being made.`}</Typography>
            <Button variant="white" onClick={() => goToRequest(m.id)}>Open it</Button></Card>
        ))}
        {Boolean(works?.length) && !few && (
          <div className="ig-search-bar ig-works-bar">
            <SearchInput inputRef={box} onClear={() => ask('')} aria-label="Search my works" placeholder="Search"
              value={query} onChange={(e) => ask(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape' && query) { e.preventDefault(); ask(''); } }} />
            {filters.length > 2 && (
              <Segmented label="Status" options={filters} value={filter} onChange={(f) => { setFilter(f); window.scrollTo({ top: 0 }); }} text={(f) => (f === 'all' ? 'All' : `${labelOf(f, reviewer)} ${count(f)}`)} />
            )}
            <Button variant={open ? 'white' : 'primary'} iconLeft={<Icon name="Plus" />} onClick={() => startRequest({ icons: [], prompt: '' })}>New icon</Button>
          </div>
        )}
      </div>
      <div className={`ig-library${open ? ' is-open' : ''}${few ? ' is-few' : ''}`}>
        <div className="ig-library-main ig-behind">
          {state === 'loading' ? <LoadingGrid title="Loading your icons" />
            : 'error' in state ? (
              <div className="ig-notice">
                <Alert variant="error" title="My works didn’t load">{state.error}</Alert>
                <Button variant="white" onClick={onRetry}>Try again</Button>
              </div>
            ) : !works?.length ? (
              <EmptyState title="Create your first icon" words="Describe it, pick the one you like, then send it for approval." icons={samples}>
                <LinkButton variant="primary" size="lg" href={href('create')}>New icon</LinkButton>
              </EmptyState>
            ) : (
              <>
                {openKey && !open && <div className="ig-notice"><Alert variant="info" title="This icon is no longer here">It may have been deleted or replaced.</Alert></div>}
                <p className="ig-hidden" role="status">{words.length ? `${shown.length} found` : ''}</p>
                {!shown.length && (
                  <EmptyState title="Nothing found" words={filter === 'all' ? 'Try another word.' : `Only ${labelOf(filter, reviewer)} was searched. Try all of your works.`}>
                    <Button variant="white" onClick={() => { if (filter === 'all') ask(''); else setFilter('all'); }}>{filter === 'all' ? 'Clear search' : 'Search all'}</Button>
                  </EmptyState>
                )}
                <ul className={few ? 'ig-grid ig-grid-large ig-section' : 'ig-grid ig-section'}>
                  {shown.map((work) => (
                    <li key={work.key} className="ig-item" data-icon={work.key}>
                      <button type="button" className="ig-item-open" aria-pressed={work === open} onClick={() => show(work.key)}>
                        <span className={work === open ? 'ig-tile is-picked' : 'ig-tile'}><Picture work={work} /></span>
                        <Typography textStyle="body-md-medium" as="span" className="ig-work-name">{work.name}</Typography>
                        <Status status={work.status} reviewer={reviewer} />
                      </button>
                    </li>
                  ))}
                  {few && (
                    <li className="ig-item" data-icon="new">
                      <button type="button" className="ig-item-open" onClick={() => startRequest({ icons: [], prompt: '' })}>
                        <span className="ig-tile is-new"><Icon name="Plus" size={24} /></span>
                        <Typography textStyle="body-md-medium" as="span">New icon</Typography>
                      </button>
                    </li>
                  )}
                </ul>
                {few && samples.length > 0 && (
                  <section className="ig-section">
                    <div className="ig-section-head"><Typography textStyle="heading-lg" as="h2">Start from an approved icon</Typography></div>
                    <ul className="ig-grid ig-grid-large">
                      {samples.map((icon) => (
                        <li key={icon.key} className="ig-item" data-icon={`start:${icon.key}`}>
                          <button type="button" className="ig-item-open" onClick={() => startRequest({ icons: [icon.key], prompt: '' })}>
                            <span className="ig-tile"><IconImage icon={icon} eager /></span>
                            <Typography textStyle="body-md-medium" as="span" className="ig-break">{icon.name}</Typography>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            )}
        </div>
        {open && (
          <SidePanel label={`${open.name}, details`} view={open.key}>
            <div className="ig-panel-head">
              <div>
                <Typography textStyle="heading-lg" as="h2" className="ig-break">{open.name}</Typography>
                <Status status={open.status} reviewer={reviewer} />
              </div>
              <IconButton icon="X" variant="white" size="sm" onClick={close}>Close</IconButton>
            </div>
            {open.status === 'failed' ? <div className="ig-stage"><Picture work={open} /></div> : <Stage><Picture work={open} large /></Stage>}
            <WorkActions key={open.status} work={open} reviewer={reviewer} onMain={() => main(open)}
              onWithdraw={() => withdraw(open)} />
          </SidePanel>
        )}
      </div>
      <Notice notice={notice} onClose={() => setNotice(null)} />
    </main>
  );
}

function Picture({ work, large = false }: { work: Work; large?: boolean }) {
  if (work.status === 'failed') return <Typography textStyle="body-md-regular" as="span" color="secondary">No image</Typography>;
  const image = work.icon.imageUrl;
  return <IconImage key={image} icon={{ name: work.name, image, thumb: thumbUrl(image) }} large={large} />;
}

/** M16: a new status fades in where the old one was. Nothing moves, and nothing plays on the first look. */
function Status({ status, reviewer }: { status: WorkStatus; reviewer: boolean }) {
  const [first] = useState(status);
  return <span key={status} className={status === first ? 'ig-status' : 'ig-status is-new'}><Badge size="lg" color={colourOf(status)}>{labelOf(status, reviewer)}</Badge></span>;
}

function WorkActions({ work, reviewer, onMain, onWithdraw }: { work: Work; reviewer: boolean; onMain: () => Promise<void>; onWithdraw: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const run = (task: () => Promise<void>) => async () => {
    if (busy) return;
    setBusy(true);
    await task();
    setBusy(false);
  };
  const words = <Typography textStyle="body-lg-regular" className="ig-break">{describe(work, Date.now())}</Typography>;
  const main = (label: string) => <Button size="lg" fullWidth aria-busy={busy} onClick={run(onMain)}>{busy ? 'Opening' : label}</Button>;
  if (work.status === 'failed') return <>{words}{main('Try again')}</>;
  const draft = <DraftDownload imageId={work.icon.imageId} name={work.name}>Download draft</DraftDownload>;
  switch (work.status) {
    case 'approved': return <>{words}<FileDownload icon={{ name: work.name, image: work.icon.imageUrl }} /></>;
    case 'already_exists': return <>{words}<LinkButton variant="primary" size="lg" fullWidth href={iconHref(work.icon.useInstead)}>Open in library</LinkButton></>;
    case 'draft': return <>{words}{main(reviewer ? 'Open and add' : 'Open and send')}{draft}</>;
    case 'in_review': return <>{words}{draft}<Button variant="white" fullWidth aria-busy={busy} onClick={run(onWithdraw)}>{busy ? 'Withdrawing' : 'Withdraw from review'}</Button></>;
    case 'changes_needed': return (
      <>
        <Alert variant="warning" title={work.icon.reason ?? undefined}>{describe(work, Date.now())}</Alert>
        {main('Fix and send again')}
        {draft}
      </>
    );
  }
}
