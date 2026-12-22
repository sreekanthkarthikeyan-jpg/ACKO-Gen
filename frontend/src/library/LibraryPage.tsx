import { useCallback, useDeferredValue, useRef, useState } from 'react';
import { changeItem } from '../api/client';
import { startRequest } from '../create/request';
import { EmptyState } from '../shell/EmptyState';
import { PageHead } from '../shell/PageHead';
import { LoadingGrid } from '../shell/LoadingGrid';
import { Notice, type NoticeData } from '../shell/Notice';
import { readIcon, setOpenIcon, useOpenIcon } from '../shell/route';
import { Segmented } from '../shell/Segmented';
import { useSlash } from '../shell/useSlash';
import { useTilePanel } from '../shell/useTilePanel';
import { Alert, Button, Icon, SearchInput, Typography } from '../umbrella';
import { CombinePanel } from './CombinePanel';
import { IconPanel } from './IconPanel';
import { IconTile } from './IconTile';
import { CATEGORIES, type Category, type LibraryIcon } from './library';
import { browseIcons, searchIcons, similarIcons } from './search';

const FILTERS = ['All', ...CATEGORIES] as const;
type Filter = (typeof FILTERS)[number];
export interface Search { query: string; filter: Filter }
export const NO_SEARCH: Search = { query: '', filter: 'All' };

export type LibraryState = { icons: LibraryIcon[] } | { error: string } | 'loading';

interface Props {
  state: LibraryState;
  reviewer: boolean;
  /** Kept by the app, so coming back from Create finds the same results. */
  search: Search;
  onSearch: (search: Search) => void;
  onRetry: () => void;
  /** Loads again without clearing the screen. */
  onRefresh: () => Promise<void>;
}

export function LibraryPage({ state, reviewer, search, onSearch, onRetry, onRefresh }: Props) {
  const box = useRef<HTMLInputElement>(null);
  const openKey = useOpenIcon();
  const [notice, setNotice] = useState<NoticeData | null>(null);
  const icons = typeof state === 'object' && 'icons' in state ? state.icons : null;
  const open = icons?.find((i) => i.key === openKey);

  const focusSearch = useCallback(() => box.current?.focus({ preventScroll: true }), []);
  const { show: showKey, close } = useTilePanel(open?.key, readIcon, setOpenIcon, focusSearch);
  const show = (icon: LibraryIcon) => showKey(icon.key);
  // Search stays in reach while scrolling, so new results must start from the top.
  const ask = (next: Search) => { onSearch(next); window.scrollTo({ top: 0 }); };

  useSlash(box);

  const remove = async (icon: LibraryIcon, made: NonNullable<LibraryIcon['made']>) => {
    const { version } = await changeItem(made.itemId, 'remove', made.version);
    close();
    await onRefresh();
    const undo = async () => {
      try {
        await changeItem(made.itemId, 'undo', version);
        await onRefresh();
        setNotice({ text: `${icon.name} is back in the library.` });
      } catch (e) { setNotice({ text: (e as Error).message, error: true }); }
    };
    setNotice({ text: `${icon.name} was removed from the library.`, action: { label: 'Undo', run: undo } });
  };
  const made = open?.made;

  return (
    <main className="ig-page">
      <div className="ig-behind ig-contents">
        <PageHead title="Library">Approved 3D icons, ready to download.</PageHead>
        <div className="ig-search-bar">
          <SearchInput inputRef={box} onClear={() => ask({ ...search, query: '' })} aria-label="Search icons" placeholder="Search icons"
            value={search.query} onChange={(e) => ask({ ...search, query: e.target.value })}
            onKeyDown={(e) => { if (e.key === 'Escape' && search.query) { e.preventDefault(); ask({ ...search, query: '' }); } }} />
          <Segmented label="Category" options={FILTERS} value={search.filter} onChange={(filter) => ask({ ...search, filter })} />
          <Button variant={open || search.query.trim() ? 'white' : 'primary'} iconLeft={<Icon name="Plus" />} onClick={() => startRequest({ icons: [], prompt: '' })}>New icon</Button>
        </div>
      </div>
      <div className={open ? 'ig-library is-open' : 'ig-library'}>
        <div className="ig-library-main ig-behind">
          {state === 'loading' ? <LoadingGrid title="Loading icons" large />
            : 'error' in state ? (
              <div className="ig-notice">
                <Alert variant="error" title="The library didn’t load">{state.error}</Alert>
                <Button variant="white" onClick={onRetry}>Try again</Button>
              </div>
            ) : (
              <>
                {openKey && !open && (
                  <div className="ig-notice"><Alert variant="info" title="This icon is no longer in the library">It may have been removed or renamed. Search for another one.</Alert></div>
                )}
                <Results icons={state.icons} search={search} openKey={open?.key} onOpen={show}
                  onAllCategories={() => ask({ ...search, filter: 'All' })} onError={(text) => setNotice({ text, error: true })} />
              </>
            )}
        </div>
        {open && icons && (
          <IconPanel icon={open} similar={similarIcons(open, icons)} onOpen={show} onClose={close}
            onRemove={reviewer && made ? () => remove(open, made) : undefined} />
        )}
      </div>
      <Notice notice={notice} onClose={() => setNotice(null)} />
    </main>
  );
}

interface ResultsProps {
  icons: LibraryIcon[];
  search: Search;
  openKey?: string;
  onOpen: (icon: LibraryIcon) => void;
  onAllCategories: () => void;
  onError: (message: string) => void;
}

function Results({ icons, search, openKey, onOpen, onAllCategories, onError }: ResultsProps) {
  const query = useDeferredValue(search.query.trim());
  const category: Category | null = search.filter === 'All' ? null : search.filter;
  const found = searchIcons(icons, query, category);
  const browse = browseIcons(icons, category);
  const tiles = { openKey, onOpen, onError };
  const total = query ? found.icons.length + found.others.length : browse.length;

  // M4: results fade together when they change, but not on the first load.
  const showing = query ? `${found.combine?.map((p) => p.text)}|${[...found.icons, ...found.others].map((i) => i.key)}` : `browse ${category}`;
  const last = useRef({ showing, turn: 0 });
  if (last.current.showing !== showing) last.current = { showing, turn: last.current.turn + 1 };
  const { turn } = last.current;

  return (
    <div className="ig-results" data-turn={turn ? turn % 2 : undefined}>
      <p className="ig-hidden" role="status">{!query && !category ? '' : found.combine && query ? `No icon has both. ${count(total)} found.` : `${count(total)} found`}</p>
      {!query ? (category ? <Section title={category} icons={browse} {...tiles} /> : (
        <>
          <Section title="Standard icons" icons={browse.filter((i) => i.standard)} large {...tiles} />
          {CATEGORIES.map((c) => <Section key={c} title={c} icons={browse.filter((i) => i.category === c && !i.standard)} {...tiles} />)}
        </>
      )) : (
        <>
          {found.combine && <CombinePanel key={found.combine.map((p) => p.text).join('+')} parts={found.combine} more={found.more} query={query} quiet={Boolean(openKey)} />}
          <Section title={found.heading} icons={found.icons} showCategory {...tiles} />
          <Section title="Other matches" icons={found.others} showCategory {...tiles} />
          {!total && !found.combine && (
            <EmptyState title="No icon for this yet" words={category ? `Only ${category} was searched. Try all categories, or create it in the ACKO style.` : 'Try another word, or create it in the ACKO style.'}>
              <Button variant={openKey ? 'white' : 'primary'} onClick={() => startRequest({ icons: [], prompt: query })}>Create this icon</Button>
              {category && <Button variant="white" onClick={onAllCategories}>Search all categories</Button>}
            </EmptyState>
          )}
        </>
      )}
    </div>
  );
}

const count = (n: number) => `${n} ${n === 1 ? 'icon' : 'icons'}`;

interface SectionProps {
  title: string;
  icons: LibraryIcon[];
  large?: boolean;
  showCategory?: boolean;
  openKey?: string;
  onOpen: (icon: LibraryIcon) => void;
  onError: (message: string) => void;
}
function Section({ title, icons, large = false, showCategory, openKey, onOpen, onError }: SectionProps) {
  if (!icons.length) return null;
  return (
    <section className="ig-section">
      <div className="ig-section-head">
        <Typography textStyle="heading-lg" as="h2" className="ig-break">{title}</Typography>
        <Typography textStyle="body-md-regular" as="span" color="secondary">{count(icons.length)}</Typography>
      </div>
      <ul className={large ? 'ig-grid ig-grid-large' : 'ig-grid'}>
        {icons.map((icon) => (
          <IconTile key={icon.key} icon={icon} open={icon.key === openKey} eager={large} showCategory={showCategory} onOpen={() => onOpen(icon)} onError={onError} />
        ))}
      </ul>
    </section>
  );
}
