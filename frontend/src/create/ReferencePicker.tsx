import { useEffect, useRef, useState } from 'react';
import { IconImage } from '../library/IconImage';
import type { LibraryIcon } from '../library/library';
import { browseIcons, searchIcons } from '../library/search';
import { Button, Dialog, SearchInput, Typography } from '../umbrella';

interface Props { icons: LibraryIcon[]; room: number; onAdd: (keys: string[]) => void; onClose: () => void }

/** Pick up to two approved icons. The dialog keeps focus inside and gives it back. */
export function ReferencePicker({ icons, room, onAdd, onClose }: Props) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState<string[]>([]);
  useEffect(() => search.current?.focus(), []);
  const found = query.trim() ? searchIcons(icons, query, null) : null;
  const shown = found ? [...found.icons, ...(found.combine?.flatMap((p) => p.matches.slice(0, 1)) ?? []), ...found.others] : browseIcons(icons, null);
  const toggle = (key: string) =>
    setChosen(chosen.includes(key) ? chosen.filter((k) => k !== key) : [...chosen, key].slice(-room));

  return (
    <Dialog open onClose={onClose} title="Pick from library" size="xl" className="ig-picker" footer={(
      <>
        <div role="status"><Typography textStyle="body-md-regular" color="secondary">
          {`${chosen.length} of ${room} selected`}
        </Typography></div>
        <Button onClick={() => { if (chosen.length) onAdd(chosen); onClose(); }}>
          {chosen.length ? `Add ${chosen.length} ${chosen.length === 1 ? 'icon' : 'icons'}` : 'Done'}
        </Button>
      </>
    )}>
        <SearchInput inputRef={search} onClear={() => setQuery('')} size="md" aria-label="Search approved icons" placeholder="Search approved icons"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className={shown.length ? 'ig-hidden' : 'ig-picker-none'} role="status">
          {!shown.length && (
            <>
              <Typography textStyle="heading-md" as="h3">No approved icon matches</Typography>
              <Typography textStyle="body-md-regular" color="secondary">Try another word, or describe it in the prompt instead.</Typography>
            </>
          )}
        </div>
        <ul className="ig-grid ig-dialog-grid" hidden={!shown.length}>
          {shown.map((icon) => (
            <li key={icon.key}>
              <button type="button" className="ig-item-open" aria-pressed={chosen.includes(icon.key)} onClick={() => toggle(icon.key)}>
                <span className={chosen.includes(icon.key) ? 'ig-tile is-picked' : 'ig-tile'}><IconImage icon={icon} /></span>
                <Typography textStyle="body-md-medium" as="span" className="ig-break">{icon.name}</Typography>
              </button>
            </li>
          ))}
        </ul>
    </Dialog>
  );
}
