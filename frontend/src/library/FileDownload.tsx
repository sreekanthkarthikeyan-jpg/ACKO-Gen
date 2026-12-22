import { useState } from 'react';
import { downloadDraft, downloadIcon, FORMATS, savedChoice, saveChoice, SIZES, type FileChoice } from '../api/images';
import { useDone } from '../shell/motion';
import { Segmented } from '../shell/Segmented';
import { Alert, Button, Icon } from '../umbrella';

function useDownload(work: () => Promise<void>) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, markDone] = useDone<true>();
  const run = async () => {
    if (busy) return;
    setBusy(true);
    setError('');
    try { await work(); markDone(true); } catch (e) { setError((e as Error).message); }
    setBusy(false);
  };
  return { busy, error, done, run, icon: <Icon name={done ? 'Check' : 'Download'} />, words: busy ? 'Downloading' : done ? 'Downloaded' : null };
}

/** The clean file of an approved icon, as PNG or WebP at 500 or 1000. */
export function FileDownload({ icon }: { icon: { name: string; image: string } }) {
  const [choice, setChoice] = useState(savedChoice);
  const file = useDownload(() => downloadIcon(icon, choice));
  const choose = (part: Partial<FileChoice>) => {
    saveChoice({ ...savedChoice(), ...part });
    setChoice(savedChoice());
  };
  return (
    <div className="ig-download">
      <div className="ig-choices">
        <Segmented stretch label="Format" options={FORMATS} value={choice.format} onChange={(format) => choose({ format })} />
        <Segmented stretch label="Size in pixels" options={SIZES} value={choice.size} text={(size) => `${size} px`} onChange={(size) => choose({ size })} />
      </div>
      <Button size="lg" fullWidth aria-busy={file.busy} iconLeft={file.icon} onClick={file.run}>
        {file.words ?? 'Download'}
      </Button>
      <p className="ig-hidden" role="status">{file.done ? `${icon.name} downloaded` : ''}</p>
      {file.error && <Alert variant="error">{file.error}</Alert>}
    </div>
  );
}

/** The marked file of an icon that isn't approved. The server adds the mark. */
export function DraftDownload({ imageId, name, children }: { imageId: string; name: string; children: string }) {
  const file = useDownload(() => downloadDraft(imageId, name));
  return (
    <>
      <Button variant="white" fullWidth aria-busy={file.busy} iconLeft={file.icon} onClick={file.run}>{file.words ?? children}</Button>
      <p className="ig-hidden" role="status">{file.done ? 'Draft downloaded' : ''}</p>
      {file.error && <Alert variant="error" layout="inline">{file.error}</Alert>}
    </>
  );
}
