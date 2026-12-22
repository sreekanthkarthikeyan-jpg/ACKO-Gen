import { useState } from 'react';
import { copyIcon, savedChoice } from '../api/images';
import { startRequest } from '../create/request';
import { iconHref } from '../shell/route';
import { useDone } from '../shell/motion';
import { SidePanel } from '../shell/SidePanel';
import { Alert, Button, Icon, IconButton, Separator, Typography } from '../umbrella';
import { FileDownload } from './FileDownload';
import { IconImage } from './IconImage';
import type { LibraryIcon } from './library';
import { Stage } from './Stage';

interface Props {
  icon: LibraryIcon;
  similar: LibraryIcon[];
  onOpen: (icon: LibraryIcon) => void;
  onClose: () => void;
  /** Reviewers only, and only for icons designers made. */
  onRemove?: () => Promise<void>;
}

/** Screen A2. Beside the grid from 1200px, over it below that, and the whole screen below 600px. */
export function IconPanel({ icon, similar, onOpen, onClose, onRemove }: Props) {
  return (
    <SidePanel label={`${icon.name}, icon details`} view={icon.key}>
      <div className="ig-panel-head">
        <div>
          <Typography textStyle="heading-lg" as="h2" className="ig-break">{icon.name}</Typography>
          <Typography textStyle="body-md-regular" color="secondary">
            {[icon.standard && 'Standard icon', icon.category ?? 'Badge or logo'].filter(Boolean).join(', ')}
          </Typography>
        </div>
        <IconButton icon="X" variant="white" size="sm" onClick={onClose}>Close</IconButton>
      </div>
      <Stage><IconImage icon={icon} large /></Stage>
      <Actions icon={icon} />
      {similar.length > 0 && (
        <section className="ig-panel-part">
      <Separator />
          <Typography textStyle="heading-sm" as="h3">Similar icons</Typography>
          <ul className="ig-similar">
            {similar.map((other) => (
              <li key={other.key}>
                <button type="button" className="ig-item-open" onClick={() => onOpen(other)}>
                  <span className="ig-tile"><IconImage icon={other} eager /></span>
                  <Typography textStyle="body-md-medium" as="span" className="ig-break">{other.name}</Typography>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {onRemove && <Remove onRemove={onRemove} />}
    </SidePanel>
  );
}

type Task = 'image' | 'link';

function Actions({ icon }: { icon: LibraryIcon }) {
  const [busy, setBusy] = useState<Task | null>(null);
  const [error, setError] = useState('');
  const [done, markDone] = useDone<Task>();
  const run = async (task: Task, work: () => Promise<void>) => {
    if (busy) return;
    setBusy(task);
    setError('');
    try { await work(); markDone(task); } catch (e) { setError((e as Error).message); }
    setBusy(null);
  };
  const copyLink = () => navigator.clipboard.writeText(new URL(iconHref(icon.key), window.location.href).href)
    .catch(() => { throw new Error('The link wasn’t copied. Copy it from the address bar instead.'); });

  return (
    <div className="ig-panel-actions">
      <FileDownload icon={icon} />
      <p className="ig-hidden" role="status">{done ? 'Copied' : ''}</p>
      {error && <Alert variant="error">{error}</Alert>}
      <div className="ig-links">
        <Button variant="white" fullWidth iconLeft={<Icon name={done === 'image' ? 'Check' : 'Copy'} />} onClick={() => run('image', () => copyIcon(icon, savedChoice().size))}>{done === 'image' ? 'Copied' : 'Copy image'}</Button>
        <Button variant="white" fullWidth iconLeft={<Icon name={done === 'link' ? 'Check' : 'Link'} />} onClick={() => run('link', copyLink)}>{done === 'link' ? 'Copied' : 'Copy link'}</Button>
      </div>
      <Button variant="white" fullWidth iconLeft={<Icon name="Sparkles" />} onClick={() => startRequest({ icons: [icon.key], prompt: '' })}>Use in a new icon</Button>
    </div>
  );
}

function Remove({ onRemove }: { onRemove: () => Promise<void> }) {
  const [step, setStep] = useState<'closed' | 'asking' | 'busy'>('closed');
  const [error, setError] = useState('');
  const remove = async () => {
    setStep('busy');
    try { await onRemove(); } catch (e) { setError((e as Error).message); setStep('asking'); }
  };
  return (
    <section className="ig-panel-part">
      <Separator />
      {step === 'closed' ? <Button variant="white" onClick={() => setStep('asking')}>Remove from library</Button> : (
        <>
          <Typography textStyle="body-md-regular">People can’t find or download it after this. It goes back to review.</Typography>
          {error && <Alert variant="error">{error}</Alert>}
          <div className="ig-confirm">
            <Button variant="white" aria-busy={step === 'busy'} onClick={step === 'busy' ? undefined : remove}>{step === 'busy' ? 'Removing' : 'Remove'}</Button>
            <Button variant="white" onClick={() => setStep('closed')}>Cancel</Button>
          </div>
        </>
      )}
    </section>
  );
}
