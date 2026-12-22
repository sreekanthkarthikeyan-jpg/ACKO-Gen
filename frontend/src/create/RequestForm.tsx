import { useRef, useState, type DragEvent, type Ref as ReactRef } from 'react';
import { IconImage } from '../library/IconImage';
import { Alert, Button, Card, Icon, IconButton, Textarea, Typography, type IconName } from '../umbrella';
import type { Ref } from './plan';
import { MAX_PROMPT, MAX_REFS, type Draft, type Settings } from './request';
import { SettingRows } from './SettingRows';

interface Props {
  draft: Draft;
  refs: Ref[];
  /** Icons Icon Gen will add because the prompt names them. */
  extra: Ref[];
  busy: boolean;
  /** Something was already generated, so the main action has moved to the result. */
  again: boolean;
  promptError: string;
  refsError: string;
  serverError: string;
  promptRef: ReactRef<HTMLTextAreaElement>;
  onPrompt: (prompt: string) => void;
  onSettings: (settings: Settings) => void;
  onRemove: (index: number) => void;
  onFiles: (files: File[]) => void;
  onPick: () => void;
  onGenerate: () => void;
}
const images = (count: number) => (count === 1 ? '1 image' : `${count} images`);

/** A way to add a reference. Beside one that is there already, only its icon fits. */
const Add = ({ icon, name, what, small, onClick }: { icon: IconName; name: string; what: string; small: boolean; onClick: () => void }) => (small
  ? <IconButton icon={icon} variant="white" title={what} onClick={onClick}>{what}</IconButton>
  : <Button variant="white" fullWidth iconLeft={<Icon name={icon} />} aria-label={what} onClick={onClick}>{name}</Button>);

/** The left side of Create. It is the same element in every state, so nothing typed is ever lost. */
export function RequestForm(p: Props) {
  const { draft: { prompt, settings }, refs } = p;
  const [over, setOver] = useState(false);
  const files = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const uploaded = refs.some((r) => 'data' in r);

  const drag = {
    onDragEnter: (e: DragEvent) => { e.preventDefault(); depth.current += 1; setOver(e.dataTransfer.types.includes('Files')); },
    onDragOver: (e: DragEvent) => e.preventDefault(),
    onDragLeave: () => { depth.current -= 1; if (depth.current <= 0) setOver(false); },
    onDrop: (e: DragEvent) => { e.preventDefault(); depth.current = 0; setOver(false); p.onFiles([...e.dataTransfer.files]); },
  };
  const placeholder = refs.length === 2 && !uploaded ? `Optional. Such as: ${refs[0].name.toLowerCase()} in front, ${refs[1].name.toLowerCase()} behind`
    : refs.length ? 'What should change or be added?' : 'Such as: an open umbrella over a small house';

  return (
    <form className="ig-form" aria-label="Your request" onSubmit={(e) => { e.preventDefault(); p.onGenerate(); }} {...drag}>
      <div className="ig-prompt">
        <Typography textStyle="body-md-regular" as="span" color="secondary" className="ig-count">{`${prompt.length}/${MAX_PROMPT}`}</Typography>
        <Textarea ref={p.promptRef} size="sm" label="Prompt" maxLength={MAX_PROMPT} value={prompt} placeholder={placeholder}
          errorText={p.promptError || undefined}
          onChange={(e) => p.onPrompt(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); p.onGenerate(); } }} />
        <div role="status">{p.extra.length > 0 && (
          <Typography textStyle="body-md-regular" color="secondary">{`We’ll also use ${p.extra.map((r) => r.name).join(' and ')} from the library.`}</Typography>
        )}</div>
      </div>

      <section aria-label="References">
        <div className="ig-form-head">
          <Typography textStyle="body-md-semibold" as="h2">References (PNG, JPG or WebP)</Typography>
          <Typography textStyle="body-md-regular" as="span" color="secondary">{`${refs.length} of ${MAX_REFS}`}</Typography>
        </div>
        {/* One row, whatever is in it: two ways to add, one reference and the two ways, or two references. */}
        <div className={over ? 'ig-refs is-over' : 'ig-refs'} data-count={refs.length}>
          {refs.map((ref, i) => (
            <Card key={'icon' in ref ? ref.icon.key : ref.data.slice(-40)} variant="secondary" className="ig-ref">
              <span className="ig-ref-image" data-travel={'icon' in ref ? ref.icon.key : undefined}>{'icon' in ref ? <IconImage icon={ref.icon} eager /> : <img src={ref.data} alt="" />}</span>
              <span className="ig-ref-name" title={ref.name}>
                <Typography textStyle="body-md-semibold" as="span" className="ig-two-lines">{ref.name}</Typography>
              </span>
              <IconButton icon="X" variant="white" size="xs" onClick={() => p.onRemove(i)}>{`Remove ${ref.name}`}</IconButton>
            </Card>
          ))}
          {refs.length < MAX_REFS && (
            <>
              <Add icon="Upload" name="Upload" what="Upload a reference" small={refs.length > 0} onClick={() => files.current?.click()} />
              <Add icon="LayoutGrid" name="Library" what="Pick from library" small={refs.length > 0} onClick={p.onPick} />
            </>
          )}
          <input ref={files} type="file" hidden accept="image/png,image/jpeg,image/webp"
            onChange={(e) => { p.onFiles([...(e.target.files ?? [])]); e.target.value = ''; }} />
        </div>
        <div role="alert">{p.refsError && <Alert variant="error" layout="inline">{p.refsError}</Alert>}</div>
      </section>

      <SettingRows settings={settings} refs={refs} extra={p.extra} onSettings={p.onSettings} />

      <div className="ig-go">
        <div role="alert">{p.serverError && <Alert variant="error" title="Nothing was generated">{p.serverError}</Alert>}</div>
        <Button type="submit" size="lg" fullWidth variant={p.again ? 'white' : 'primary'} aria-disabled={p.busy}>
          {p.busy ? 'Generating' : p.again ? `Generate again, ${images(settings.count)}` : `Generate ${images(settings.count)}`}
        </Button>
      </div>
    </form>
  );
}
