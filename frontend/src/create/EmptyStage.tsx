import type { ReactNode } from 'react';
import { IconImage } from '../library/IconImage';
import type { LibraryIcon } from '../library/library';
import { iconsNamedIn } from '../library/search';
import { Alert, Button, Chip, Typography } from '../umbrella';
import { starters } from './plan';

interface Props { /** The way back to what was made last. */ last: ReactNode; icons: LibraryIcon[]; used: string[]; room: boolean; prompt: string; /** The library didn't load, so there is nothing to offer yet. */ lost: boolean; onRetry: () => void; onUse: (key: string) => void; onAll: () => void }

/** Heights of the empty places, column by column. Different, so it reads as a wall still to be filled. */
const WALL = [[3, 3, 2], [2, 4, 2], [3, 2, 3]];
const SHOWN = 4;

/** The right side before anything is made: empty places, and approved icons to start from.
    B1: icons that already exist show up here while somebody types. */
export function EmptyStage({ last, icons, used, room, prompt, lost, onRetry, onUse, onAll }: Props) {
  const free = icons.filter((i) => !used.includes(i.key));
  const named = iconsNamedIn(prompt, free, SHOWN);
  const words = named.length ? 'Already in the library. Choose one to use it.' : used.length ? 'Add a second icon' : 'Start from an approved icon';
  return (
    <section className="ig-empty" aria-label="Your icons appear here">
      <div className="ig-wall" aria-hidden="true">
        {WALL.map((column, i) => <div key={i}>{column.map((height, n) => <span key={n} style={{ flexGrow: height }} />)}</div>)}
      </div>
      <div className="ig-empty-foot">
        {last}
        {lost && (
          <>
            <Alert variant="error" title="Approved icons didn’t load">You can still describe your icon.</Alert>
            <Button variant="white" onClick={onRetry}>Try again</Button>
          </>
        )}
        {room && free.length > 0 && (
          <>
            <div role="status"><Typography textStyle="body-md-medium" as="h2">{words}</Typography></div>
            <div className="ig-chips">
              {(named.length ? named : starters(free, SHOWN)).map((icon) => (
                <Chip key={icon.key} size="md" className="ig-chip" label={icon.name} icon={<IconImage icon={icon} eager />}
                  aria-label={`Use ${icon.name} as a reference`} onSelect={() => onUse(icon.key)} />
              ))}
              <Chip size="md" label="View all" onSelect={onAll} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
