import { useEffect, useRef, useState } from 'react';
import { ApiError } from '../api/client';
import { IconImage } from '../library/IconImage';
import { CATEGORIES, type Category, type LibraryIcon } from '../library/library';
import { iconHref } from '../shell/route';
import { focusPanel, SidePanel } from '../shell/SidePanel';
import { Alert, Button, Dropdown, IconButton, LinkButton, TextInput, Typography } from '../umbrella';
import { sameName, whatIsMissing, type Details, type Missing } from './send';

interface Props {
  view: { name: string; image: string | null; imageId: string };
  reviewer: boolean;
  icons: LibraryIcon[];
  details: Details;
  onDetails: (details: Details) => void;
  /** Sends or adds the icon. `different` is set when a library icon has the same name. */
  onSend: (details: Details & { different: string }) => Promise<void>;
  onClose: () => void;
}
type Step = { at: 'form' } | { at: 'same'; icon: LibraryIcon };
const FIELDS = ['name', 'category', 'words', 'usedFor'] as const;
const OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }));

/** Screens A8, B4 and C4: the details, and a same-name notice when there is one. The page closes it when the icon has gone. */
export function SendPanel({ view, reviewer, icons, details, onDetails, onSend, onClose }: Props) {
  const [step, setStep] = useState<Step>({ at: 'form' });
  const [missing, setMissing] = useState<Missing>({});
  const [different, setDifferent] = useState('');
  const [differentError, setDifferentError] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const differentBox = useRef<HTMLInputElement>(null);
  const title = reviewer ? 'Add to library' : 'Send for approval';

  // Each step replaces the button that was just pressed, so focus goes to the panel.
  const first = useRef(true);
  useEffect(() => { if (first.current) first.current = false; else focusPanel(); }, [step]);

  const change = (part: Partial<Details>) => {
    onDetails({ ...details, ...part });
    setMissing((m) => Object.fromEntries(Object.entries(m).filter(([field]) => !(field in part))));
    setError('');
  };
  const point = (fields: Missing) => {
    setMissing(fields);
    const field = FIELDS.find((f) => fields[f]);
    form.current?.querySelector<HTMLElement>(`[data-field="${field}"] :is(input, button)`)?.focus();
  };
  const send = async (why: string) => {
    setBusy(true);
    setError('');
    try {
      await onSend({ ...details, different: why });
    } catch (e) { setError((e as ApiError).message); setBusy(false); }
  };
  const submit = () => {
    if (busy) return;
    const gaps = whatIsMissing(details, reviewer);
    if (Object.keys(gaps).length) { point(gaps); return; }
    const icon = sameName(icons, details.name);
    if (icon) setStep({ at: 'same', icon });
    else void send('');
  };
  const sendAnyway = () => {
    if (busy) return;
    if (different.trim()) void send(different.trim());
    else { setDifferentError('Say how yours is different.'); differentBox.current?.focus(); }
  };
  const failed = <div role="alert">{error && <Alert variant="error" title={reviewer ? 'Your icon wasn’t added' : 'Your icon wasn’t sent'}>{error}</Alert>}</div>;
  const head = (heading: string, words: string) => (
    <div className="ig-panel-head">
      <div>
        <Typography textStyle="heading-lg" as="h2" className="ig-break">{heading}</Typography>
        <Typography textStyle="body-md-regular" color="secondary">{words}</Typography>
      </div>
      <IconButton icon="X" variant="white" size="sm" onClick={onClose}>Close</IconButton>
    </div>
  );

  if (step.at === 'same') {
    return (
      <SidePanel label="Same name" view="same">
        {head(`${step.icon.name} is already in the library`, 'It has the same name. Can you use this one?')}
        <div className="ig-stage"><IconImage icon={step.icon} large /></div>
        <LinkButton variant="primary" size="lg" fullWidth href={iconHref(step.icon.key)}>Use approved icon</LinkButton>
        <form className="ig-details" noValidate onSubmit={(e) => { e.preventDefault(); sendAnyway(); }}>
          <TextInput inputRef={differentBox} label="How is yours different?" placeholder="Such as closed, not open" maxLength={300} value={different}
            error={Boolean(differentError)} errorText={differentError || undefined} onChange={(e) => { setDifferent(e.target.value); setDifferentError(''); }} />
          {failed}
          <Button type="submit" variant="white" fullWidth aria-busy={busy}>{busy ? (reviewer ? 'Adding' : 'Sending') : reviewer ? 'Add mine anyway' : 'Send mine anyway'}</Button>
          <Button variant="white" fullWidth onClick={() => { setError(''); setStep({ at: 'form' }); }}>Back to details</Button>
        </form>
      </SidePanel>
    );
  }
  return (
    <SidePanel label={title} view="form">
      {head(title, 'These details help people find it later.')}
      {view.image && (
        <div className="ig-panel-view">
          <span className="ig-ref-image"><img src={view.image} alt="" /></span>
          <Typography textStyle="body-lg-medium" as="span">{view.name}</Typography>
        </div>
      )}
      <form ref={form} className="ig-details" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <div data-field="name">
          <TextInput label="Name" maxLength={80} value={details.name} error={Boolean(missing.name)} errorText={missing.name}
            onChange={(e) => change({ name: e.target.value })} />
        </div>
        <div data-field="category">
          <Dropdown label="Category" placeholder="Choose one" options={OPTIONS} value={details.category} errorText={missing.category}
            onChange={(category) => change({ category: category as Category })} />
        </div>
        <div data-field="words">
          <TextInput label="Search words" placeholder="Such as car, building" maxLength={300} value={details.words} error={Boolean(missing.words)} errorText={missing.words}
            onChange={(e) => change({ words: e.target.value })} />
        </div>
        {!reviewer && (
          <div data-field="usedFor">
            <TextInput label="Where will you use it?" placeholder="Such as the garage screen" maxLength={200} value={details.usedFor} error={Boolean(missing.usedFor)} errorText={missing.usedFor}
              onChange={(e) => change({ usedFor: e.target.value })} />
          </div>
        )}
        {failed}
        <Button type="submit" size="lg" fullWidth aria-busy={busy}>{busy ? (reviewer ? 'Adding' : 'Sending') : title}</Button>
        <Button variant="white" fullWidth onClick={onClose}>Cancel</Button>
      </form>
    </SidePanel>
  );
}
