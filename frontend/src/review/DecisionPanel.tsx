import { useEffect, useRef, useState } from 'react';
import type { QueueIcon } from '../api/client';
import { whatIsMissing, type Details, type Missing } from '../create/send';
import { IconImage } from '../library/IconImage';
import { CATEGORIES, type Category, type LibraryIcon } from '../library/library';
import { Segmented } from '../shell/Segmented';
import { Alert, Button, Dropdown, SearchInput, Separator, TextInput, Textarea, Typography } from '../umbrella';
import { askedFor, findIcons, REASONS, type Decision, type Reason } from './review';

interface Props {
  icon: QueueIcon;
  details: Details;
  onDetails: (details: Details) => void;
  icons: LibraryIcon[];
  similar: LibraryIcon[];
  /** Set when there is nothing left to decide here. */
  gone: string;
  more: boolean;
  busy: boolean;
  error: string;
  onDecide: (decision: Decision, body: object, instead?: string) => void;
  onNext: () => void;
}
type Step = 'decide' | 'changes' | 'exists';
const FIELDS = ['name', 'category', 'words'] as const;
const OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }));

/** The right side of screens C6 to C8: what was asked for, the details, and the three decisions. */
export function DecisionPanel({ icon, details, onDetails, icons, similar, gone, more, busy, error, onDecide, onNext }: Props) {
  const [step, setStep] = useState<Step>('decide');
  const [missing, setMissing] = useState<Missing>({});
  const panel = useRef<HTMLElement>(null);
  const came = useRef<Step>('decide');

  // Each step replaces the button that was just pressed: focus goes to its heading, and back again.
  useEffect(() => {
    if (step === came.current) return;
    panel.current?.querySelector<HTMLElement>(step === 'decide' ? `[data-opens="${came.current}"] button` : '[data-step]')?.focus();
    came.current = step;
  }, [step]);
  useEffect(() => { if (gone) panel.current?.querySelector<HTMLElement>('[data-next] button')?.focus(); }, [gone]);

  const change = (part: Partial<Details>) => {
    onDetails({ ...details, ...part });
    setMissing((m) => Object.fromEntries(Object.entries(m).filter(([field]) => !(field in part))));
  };
  const approve = () => {
    const gaps = whatIsMissing(details, true);
    setMissing(gaps);
    const first = FIELDS.find((f) => gaps[f]);
    if (first) panel.current?.querySelector<HTMLElement>(`[data-field="${first}"] :is(input, button)`)?.focus();
    else onDecide('approve', { name: details.name, category: details.category, words: details.words });
  };
  const failed = <div role="alert">{error && <Alert variant="error" title="Your decision wasn’t saved">{error}</Alert>}</div>;

  return (
    <aside className="ig-decide" ref={panel} aria-label="Request and decision">
      <Request icon={icon} />
      {gone ? (
        <div className="ig-decide-actions" data-next="">
          <Separator />
          <Typography textStyle="body-lg-regular">{`${gone} Nothing left to do here.`}</Typography>
          <Button size="lg" fullWidth onClick={onNext}>{more ? 'Next icon' : 'Finish'}</Button>
        </div>
      ) : step === 'changes' ? (
        <AskForChanges busy={busy} failed={failed} onBack={() => setStep('decide')} onSend={(reason, note) => onDecide('changes', { reason, note })} />
      ) : step === 'exists' ? (
        <AlreadyExists busy={busy} failed={failed} icons={icons} similar={similar} onBack={() => setStep('decide')}
          onSend={(use) => onDecide('exists', { useInstead: use.key }, use.name)} />
      ) : (
        <form className="ig-decide-form" noValidate onSubmit={(e) => { e.preventDefault(); if (!busy) approve(); }}>
          <div className="ig-details">
            <Separator />
            <div>
              <Typography textStyle="heading-md" as="h2">Details</Typography>
              <Typography textStyle="body-md-regular" color="secondary">Fix these yourself if they’re wrong.</Typography>
            </div>
            <div data-field="name">
              <TextInput label="Name" maxLength={80} value={details.name} error={Boolean(missing.name)} errorText={missing.name} onChange={(e) => change({ name: e.target.value })} />
            </div>
            <div data-field="category">
              <Dropdown label="Category" placeholder="Choose one" options={OPTIONS} value={details.category} errorText={missing.category} onChange={(category) => change({ category: category as Category })} />
            </div>
            <div data-field="words">
              <TextInput label="Search words" maxLength={300} value={details.words} error={Boolean(missing.words)} errorText={missing.words} onChange={(e) => change({ words: e.target.value })} />
            </div>
          </div>
          <div className="ig-decide-actions">
            <Separator />
            {failed}
            <Button type="submit" size="lg" fullWidth aria-busy={busy}>{busy ? 'Approving' : 'Approve'}</Button>
            <div className="ig-decide-pair">
              <div data-opens="changes"><Button variant="white" fullWidth onClick={() => !busy && setStep('changes')}>Ask for changes</Button></div>
              <div data-opens="exists"><Button variant="white" fullWidth onClick={() => !busy && setStep('exists')}>Already exists</Button></div>
            </div>
          </div>
        </form>
      )}
    </aside>
  );
}

function Request({ icon }: { icon: QueueIcon }) {
  const { asked, change } = askedFor(icon);
  const facts = [
    ['Asked for', asked], ['Made from', icon.madeFrom.join(', ')], ['Then changed', change],
    ['Will be used on', icon.usedFor], ['How it’s different', icon.different],
  ].filter(([, text]) => text);
  return (
    <section className="ig-facts">
      <Typography textStyle="heading-md" as="h2">The request</Typography>
      {icon.note && (
        <Alert variant="warning" title={`Last note: ${icon.reason}`}>{icon.note}</Alert>
      )}
      <dl>
        {facts.map(([what, text]) => <div key={what}><dt>{what}</dt><dd className="ig-break">{text}</dd></div>)}
      </dl>
      {!facts.length && <Typography textStyle="body-md-regular" color="secondary">Nothing was written with this one.</Typography>}
    </section>
  );
}

const StepHead = ({ children }: { children: string }) => (
  <div data-step="" tabIndex={-1}><Typography textStyle="heading-md" as="h2">{children}</Typography></div>
);
interface StepProps { busy: boolean; failed: React.ReactNode; onBack: () => void }

function AskForChanges({ busy, failed, onBack, onSend }: StepProps & { onSend: (reason: Reason, note: string) => void }) {
  const [reason, setReason] = useState<Reason>(REASONS[0]);
  const [note, setNote] = useState('');
  const [missing, setMissing] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  const send = () => {
    if (busy) return;
    if (note.trim()) onSend(reason, note.trim());
    else { setMissing('Add a note so they know what to fix.'); box.current?.focus(); }
  };
  return (
    <form className="ig-decide-actions" noValidate onSubmit={(e) => { e.preventDefault(); send(); }}>
      <Separator />
      <StepHead>What needs to change?</StepHead>
      <Segmented label="Reason" options={REASONS} value={reason} onChange={setReason} />
      <Textarea ref={box} label="Note to the designer" placeholder="Such as: remove two of the ridges" maxLength={500} value={note} errorText={missing || undefined}
        onChange={(e) => { setNote(e.target.value); setMissing(''); }} />
      {failed}
      <Button type="submit" size="lg" fullWidth aria-busy={busy}>{busy ? 'Sending' : 'Send back'}</Button>
      <Button variant="white" fullWidth onClick={onBack}>Go back</Button>
    </form>
  );
}

function AlreadyExists({ busy, failed, icons, similar, onBack, onSend }: StepProps & { icons: LibraryIcon[]; similar: LibraryIcon[]; onSend: (icon: LibraryIcon) => void }) {
  const [query, setQuery] = useState('');
  const [use, setUse] = useState<LibraryIcon | null>(null);
  const [missing, setMissing] = useState(false);
  const shown = query.trim() ? findIcons(icons, query) : similar;
  const send = () => { if (busy) return; if (use) onSend(use); else setMissing(true); };
  return (
    <form className="ig-decide-actions" noValidate onSubmit={(e) => { e.preventDefault(); send(); }}>
      <Separator />
      <StepHead>Which icon should they use?</StepHead>
      {/* The right one isn't always among the similar ones. */}
      <SearchInput onClear={() => setQuery('')} aria-label="Search the library" placeholder="Search the library" value={query} onChange={(e) => { setQuery(e.target.value); setMissing(false); }}
        onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault(); }} />
      <div className="ig-similar" role="group" aria-label="Library icons">
        {shown.map((icon) => (
          <button key={icon.key} type="button" className="ig-item-open" aria-pressed={use?.key === icon.key} onClick={() => { setUse(icon); setMissing(false); }}>
            <span className={use?.key === icon.key ? 'ig-tile is-picked' : 'ig-tile'}><IconImage icon={icon} eager /></span>
            <Typography textStyle="body-md-medium" as="span" className="ig-break">{icon.name}</Typography>
          </button>
        ))}
      </div>
      <p className={shown.length ? 'ig-hidden' : undefined} role="status">
        {shown.length ? (query.trim() ? `${shown.length} found` : '') : query.trim() ? 'No icon matches that.' : 'Nothing similar. Search for it instead.'}
      </p>
      {missing && <Alert variant="error" layout="inline">Choose an icon first.</Alert>}
      {failed}
      <Button type="submit" size="lg" fullWidth aria-busy={busy}>{busy ? 'Sending' : use ? 'Send back with this icon' : 'Choose an icon'}</Button>
      <Button variant="white" fullWidth onClick={onBack}>Go back</Button>
    </form>
  );
}
