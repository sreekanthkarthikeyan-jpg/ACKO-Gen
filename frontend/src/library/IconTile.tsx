import { useState } from 'react';
import { downloadIcon, savedChoice } from '../api/images';
import { useDone } from '../shell/motion';
import { IconButton, Typography } from '../umbrella';
import { IconImage } from './IconImage';
import type { LibraryIcon } from './library';

interface Props { icon: LibraryIcon; open: boolean; eager?: boolean; showCategory?: boolean; onOpen: () => void; onError: (message: string) => void }

export function IconTile({ icon, open, eager, showCategory, onOpen, onError }: Props) {
  const [busy, setBusy] = useState(false);
  const [done, markDone] = useDone<true>();
  const download = async () => {
    if (busy) return;
    setBusy(true);
    try { await downloadIcon(icon, savedChoice()); markDone(true); } catch (e) { onError(`${icon.name}: ${(e as Error).message}`); }
    setBusy(false);
  };
  return (
    <li className="ig-item" data-icon={icon.key}>
      <button type="button" className="ig-item-open" aria-pressed={open} onClick={onOpen}>
        <span className={open ? 'ig-tile is-picked' : 'ig-tile'}><IconImage key={icon.thumb} icon={icon} eager={eager} /></span>
        <Typography textStyle="body-md-medium" as="span" className="ig-break">{icon.name}</Typography>
        {showCategory && icon.category && <Typography textStyle="body-md-regular" as="span" color="secondary">{icon.category}</Typography>}
      </button>
      <IconButton icon={done ? 'Check' : 'Download'} variant="white" size="xs" className="ig-item-download" aria-busy={busy} onClick={download}>
        {done ? `Downloaded ${icon.name}` : `Download ${icon.name}`}
      </IconButton>
    </li>
  );
}
