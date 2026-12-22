import type { NewRequest, SentRef, ServerRequest } from '../api/client';
import type { LibraryIcon } from '../library/library';
import { stem } from '../library/search';
import type { Engine } from './engine';
import { DEFAULTS, MAX_REFS, type Draft, type DraftRef, type Settings } from './request';

/** A reference with everything the screen and the prompt engine need. */
export type Ref = { name: string; auto: boolean } & ({ icon: LibraryIcon } | { data: string });
const YOUR_IMAGE = 'Your image';
/** What to call each reference. Two uploads need telling apart. */
export const callNames = (refs: Ref[]) => refs.map((ref, i) =>
  ('icon' in ref ? ref.name : refs.every((r) => 'data' in r) && refs.length > 1 ? `${i ? 'Second' : 'First'} image` : YOUR_IMAGE));

/** Icons that have left the library since are dropped. */
export const resolveRefs = (refs: DraftRef[], icons: LibraryIcon[]): Ref[] => refs.flatMap((ref): Ref[] => {
  if ('data' in ref) return [{ name: ref.name, data: ref.data, auto: false }];
  const icon = icons.find((i) => i.key === ref.key);
  return icon ? [{ name: icon.name, icon, auto: false }] : [];
});

/** Badge size only matters to the prompt when one of our badges is used. */
export const hasBadge = (refs: Ref[]) => refs.some((r) => 'icon' in r && r.icon.group === 'semantic');

/** One uploaded image on its own is redrawn in the ACKO style, as on today's page. */
const isRecreation = (refs: Ref[]) => refs.length === 1 && 'data' in refs[0];

/** Approved icons the prompt names, added while there is room. Today's page does the same, using the
    engine's own matching; here people are told which ones before they generate. */
export function libraryPicks(engine: Engine, prompt: string, refs: Ref[], icons: LibraryIcon[]): Ref[] {
  if (isRecreation(refs) || !prompt.trim()) return [];
  engine.setApproved(icons.filter((i) => i.group === 'approved').map((i) => ({ src: i.image, title: i.name })));
  const covered = new Set(refs.flatMap((r) => ('icon' in r ? r.icon.nameTerms : [])));
  const used = new Set(refs.map((r) => ('icon' in r ? r.icon.key : '')));
  const out: Ref[] = [];
  for (const pick of engine.autoPicks(prompt)) {
    if (refs.length + out.length >= MAX_REFS) break;
    const hit = pick.hit.map((t) => stem(t.toLowerCase()));
    if (hit.every((t) => covered.has(t))) continue;
    // One word means the plainest icon with that name, as search shows it: "shield" is Shield, not Health Shield.
    const plain = hit.length > 1 ? undefined : icons
      .filter((i) => i.group !== 'logo' && i.group !== 'semantic' && i.nameTerms.includes(hit[0]))
      .sort((a, b) => Number(b.group === 'core') - Number(a.group === 'core') || a.nameTerms.length - b.nameTerms.length)[0];
    const icon = plain ?? icons.find((i) => i.image === pick.url);
    if (!icon || used.has(icon.key)) continue;
    used.add(icon.key);
    hit.forEach((t) => covered.add(t));
    out.push({ name: icon.name, icon, auto: true });
  }
  return out;
}

export interface ViewPlan { label: string; order: number[]; facing: 'left' | 'right' | 'front'; scene: string }

/** What makes each view different. Two references: each leads once. Otherwise each faces its own way.
    If both of those are fixed by a setting, the second image is simply another version. */
export function planViews(refs: Ref[], prompt: string, { main, direction, count }: Settings): ViewPlan[] {
  const pair = refs.length === 2;
  const redraw = isRecreation(refs);
  const names = callNames(refs);
  return Array.from({ length: count }, (_, i): ViewPlan => {
    const lead = pair ? (main ? main - 1 : i) : 0;
    const order = pair ? [lead, 1 - lead] : refs.map((_ref, n) => n);
    const turns = direction === 'Auto' && !redraw && !(pair && !main);
    const facing = direction === 'Front' ? 'front' : direction === 'Left' || (turns && i === 1) ? 'left' : 'right';
    const version = count === 2 && !turns && (!pair || main) ? (i ? ', second version' : ', first version') : '';
    const asked = prompt.trim() || order.flatMap((n) => ('icon' in refs[n] ? [refs[n].name.toLowerCase()] : [])).join(' with ');
    if (pair) {
      const leader = 'icon' in refs[lead] ? refs[lead].name.toLowerCase() : 'object from IMAGE 1'; // The leading reference is always sent first.
      const label = main ? `${names[lead]} leads${turns ? `, facing ${facing}` : version}` : `${names[lead]} is the main object`;
      return { label, order, facing, scene: `${asked}, with the ${leader} as the main object` };
    }
    return { label: `${redraw ? 'Follows your image' : `Facing ${facing}`}${version}`, order, facing, scene: asked };
  });
}

/** Everything the server needs. The prompts come from the engine, word for word. */
export function buildRequest(engine: Engine, icons: LibraryIcon[], draft: Draft): NewRequest<Settings> {
  const { framing, rim, people, badge } = draft.settings;
  const own = resolveRefs(draft.refs, icons);
  const refs = [...own, ...libraryPicks(engine, draft.prompt, own, icons)];
  const redraw = isRecreation(refs);
  const labelOf = (icon: LibraryIcon) => (icon.group === 'approved' ? icon.name : engine.libLabel(icon.key) || icon.name);
  const views = planViews(refs, draft.prompt, draft.settings).map((view) => {
    const ordered = view.order.map((n) => refs[n]);
    engine.setRefs(ordered.flatMap((r) => ('icon' in r ? [{ url: r.icon.image, label: labelOf(r.icon), group: r.icon.group }] : [])));
    engine.setOutside(ordered.some((r) => 'data' in r), redraw);
    engine.setOptions({
      ...engine.defaults(), visual_angle: view.facing === 'front' ? 'straight' : view.facing,
      partial_section: framing, rim_intensity: rim, human_treatment: people, badge_emphasis: badge,
    });
    // The engine's note for each image, numbered the way today's page numbers them.
    const notes = ordered.map((r, i) =>
      `IMAGE ${i + 1} (reference-${i + 1}.png): ${'icon' in r ? engine.refNote(r.icon.group, labelOf(r.icon)) : engine.outsideNote()}`);
    return { label: view.label, images: view.order, prompt: [engine.buildPrompt(view.scene), ...notes].join(' ') };
  });
  const sent = refs.map((r): SentRef => ({ name: r.name, auto: r.auto, ...('icon' in r ? { key: r.icon.key } : { data: r.data }) }));
  return { prompt: draft.prompt.trim(), refs: sent, settings: draft.settings, views };
}

export function buildRefinement(engine: Engine, request: ServerRequest<Settings>, change: string): string {
  engine.setRefs([]);
  engine.setOutside(false, false);
  // Its light stays as it was asked for. Requests from before this setting have none.
  engine.setOptions({ ...engine.defaults(), rim_intensity: request.settings?.rim ?? DEFAULTS.rim });
  return engine.buildIterationPrompt({ prompt: request.prompt || request.refs.map((r) => r.name.toLowerCase()).join(' with ') }, change);
}

/** What is missing before anything can be generated, or an empty string. */
export function whatIsMissing(refs: Ref[], prompt: string): string {
  if (prompt.trim()) return '';
  if (!refs.length) return 'Add a reference or write a prompt first.';
  return refs.length === 1 && 'icon' in refs[0] ? `Say what should change about ${refs[0].name}, or add a second reference.` : '';
}

/** A few approved icons to start from: the standard ones, then others. */
export const starters = (icons: LibraryIcon[], count: number) =>
  icons.filter((i) => i.category !== null).sort((a, b) => Number(b.standard) - Number(a.standard)).slice(0, count);
