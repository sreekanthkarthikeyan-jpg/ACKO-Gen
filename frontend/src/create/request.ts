import type { ServerRequest } from '../api/client';
import { go } from '../shell/route';

/** `main` is 0 for Auto, or 1 or 2 for the reference that leads. The last four are the prompt engine's own values. */
export interface Settings {
  main: 0 | 1 | 2;
  direction: 'Auto' | 'Left' | 'Right' | 'Front';
  count: 1 | 2;
  framing: 'auto' | 'off' | 'on';
  rim: 'standard' | 'subtle';
  people: 'auto' | 'semi_realistic' | 'neutral_abstract';
  badge: 'subtle' | 'standard' | 'prominent';
}
export const DEFAULTS: Settings = { main: 0, direction: 'Auto', count: 2, framing: 'auto', rim: 'standard', people: 'auto', badge: 'standard' };

/** Each value, and what people see. */
export type Choices<T> = readonly (readonly [T, string])[];
export const DIRECTIONS: Choices<Settings['direction']> = [['Auto', 'Auto'], ['Left', 'Left'], ['Right', 'Right'], ['Front', 'Front']];
export const COUNTS = ['1', '2'] as const;
export const FRAMINGS: Choices<Settings['framing']> = [['auto', 'Auto'], ['off', 'Whole object'], ['on', 'Cropped view']];
export const RIMS: Choices<Settings['rim']> = [['standard', 'Standard'], ['subtle', 'Subtle']];
export const PEOPLE: Choices<Settings['people']> = [['auto', 'Auto'], ['semi_realistic', 'Realistic'], ['neutral_abstract', 'No face']];
export const BADGES: Choices<Settings['badge']> = [['subtle', 'Small'], ['standard', 'Standard'], ['prominent', 'Large']];

/** A library icon by key, or an uploaded image. */
export type DraftRef = { key: string } | { name: string; data: string };
export interface Draft { refs: DraftRef[]; prompt: string; settings: Settings }
export const EMPTY: Draft = { refs: [], prompt: '', settings: DEFAULTS };
export const MAX_REFS = 2;
export const MAX_PROMPT = 300;

/* Kept per browser tab, so going to the library and back loses nothing. References are
   stored apart from the words: an upload is large, and typing shouldn't write it again. */
const WORDS = 'ig_request';
const REFS = 'ig_request_refs';
const OPEN = 'ig_request_open';

const read = <T>(key: string): T | null => {
  try { return JSON.parse(sessionStorage.getItem(key) ?? 'null') as T | null; } catch { return null; }
};
const write = (key: string, value: unknown) => {
  // A full store only means the draft won't survive a refresh.
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { sessionStorage.removeItem(key); }
};

export const readDraft = (): Draft => {
  const words = read<Omit<Draft, 'refs'>>(WORDS);
  return { refs: read<DraftRef[]>(REFS) ?? [], prompt: words?.prompt ?? '', settings: { ...DEFAULTS, ...words?.settings } };
};
export const saveWords = ({ prompt, settings }: Draft) => write(WORDS, { prompt, settings });
export const saveRefs = (refs: DraftRef[]) => write(REFS, refs);
/** The request this tab was looking at. */
export const readOpen = () => read<string>(OPEN);
export const saveOpen = (id: string | null) => write(OPEN, id);

/** The finished request this browser has already shown, so Create doesn't offer it again. */
const SEEN = 'ig_request_seen';
export const readSeen = () => { try { return localStorage.getItem(SEEN); } catch { return null; } };
export const saveSeen = (id: string | null) => {
  try { if (id) localStorage.setItem(SEEN, id); else localStorage.removeItem(SEEN); } catch { /* It is only offered once more. */ }
};

/** Opens Create with up to two library icons, and the words somebody searched for. */
export function startRequest({ icons, prompt }: { icons: string[]; prompt: string }) {
  saveWords({ ...EMPTY, prompt: prompt.slice(0, MAX_PROMPT) });
  saveRefs(icons.map((key) => ({ key })));
  saveOpen(null);
  go('create');
}

/** The form as it was when a request was made. Icons Icon Gen added itself are left out. */
export const draftOf = (request: ServerRequest<Settings>): Draft => ({
  refs: request.refs.flatMap((r) => (r.auto ? [] : [r.data ? { name: r.name, data: r.data } : { key: r.key! }])),
  prompt: request.prompt,
  settings: { ...DEFAULTS, ...request.settings },
});
