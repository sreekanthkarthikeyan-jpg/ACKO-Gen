import { Fragment, useId, useState } from 'react';
import { startRequest } from '../create/request';
import { setOff } from '../shell/motion';
import { Button, Card, Chip, Icon, Typography } from '../umbrella';
import { IconImage } from './IconImage';
import type { Part } from './search';

const title = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Screen A3. `quiet` hands the page's one main action to the icon panel while that is open. */
export function CombinePanel({ parts, more, query, quiet }: { parts: [Part, Part]; more: boolean; query: string; quiet: boolean }) {
  const [chosen, setChosen] = useState<[number, number]>([0, 0]);
  const [changing, setChanging] = useState<number | null>(null);
  const picker = useId();
  const picks = parts.map((part, i) => part.matches[chosen[i]]);
  const known = picks.filter(Boolean).length;
  const open = changing === null ? null : parts[changing];

  return (
    <Card variant="accent" className="ig-combine">
      <h2 className="ig-hidden">{`${title(parts[0].text)} and ${parts[1].text}, in one icon`}</h2>
      {more && <Typography textStyle="body-md-regular" color="secondary">Icons combine two at a time, so these are the first two.</Typography>}
      <div className="ig-combine-row">
        {parts.map((part, i) => {
          const icon = picks[i];
          return (
            <Fragment key={part.text}>
              {i > 0 && <span className="ig-combine-plus"><Icon name="Plus" size={24} /></span>}
              <div className="ig-slot">
                <div className={icon ? 'ig-slot-stage' : 'ig-slot-stage is-new'} data-travel={icon?.key}>
                  {icon ? <IconImage key={icon.key} icon={icon} eager /> : <Typography textStyle="body-md-medium" as="span" color="secondary">New</Typography>}
                </div>
                <div className="ig-slot-name">
                  <Typography textStyle="body-lg-medium" className="ig-break">{icon?.name ?? title(part.text)}</Typography>
                  {part.matches.length > 1 && (
                    <Button variant="link" aria-label={`Change ${icon.name}`} aria-expanded={changing === i} aria-controls={picker}
                      onClick={() => setChanging(changing === i ? null : i)}>Change</Button>
                  )}
                </div>
              </div>
            </Fragment>
          );
        })}
        <Button size="lg" variant={quiet ? 'white' : 'primary'}
          onClick={() => { setOff(); startRequest({ icons: picks.flatMap((icon) => (icon ? [icon.key] : [])), prompt: query }); }}>
          {known === 2 ? 'Combine icons' : 'Create icon'}
        </Button>
      </div>
      <div id={picker}>
        {open && changing !== null && (
          <div className="ig-swap" role="group" aria-label={`Icons matching ${open.text}`}>
            {open.matches.map((icon, n) => (
              <Chip key={icon.key} size="lg" className="ig-chip" label={icon.name} icon={<IconImage icon={icon} eager />} selected={n === chosen[changing]}
                onSelect={() => setChosen(changing === 0 ? [n, chosen[1]] : [chosen[0], n])} />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
