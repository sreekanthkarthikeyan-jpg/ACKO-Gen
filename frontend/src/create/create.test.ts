/* The real prompt engine and its real rules, with library icons as references. */
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { beforeAll, expect, it } from 'vitest';
import type { Manifest, ServerRequest } from '../api/client';
import { buildLibrary, type LibraryIcon } from '../library/library';
import { iconsNamedIn } from '../library/search';
import type { Engine } from './engine';
import { buildRefinement, buildRequest, libraryPicks, planViews, resolveRefs, whatIsMissing } from './plan';
import { toMs } from '../shell/motion';
import { DEFAULTS, type Draft, type Settings } from './request';

const root = new URL('../../../', import.meta.url);
const file = (path: string) => readFileSync(new URL(path, root), 'utf8');
const RULES: Record<string, string> = {
  '/style03_icon_settings.json': file('data/style03/style03_icon_settings.json'),
  '/style03_asset_manifest.json': file('data/style03/style03_asset_manifest.json'),
};
let engine: Engine;
let icons: LibraryIcon[];
const CAR = { key: 'Canonical_Car_hatchback' };
const UMBRELLA = { key: 'Canonical_Umbrella' };
const PHOTO = { name: 'IMG_1', data: 'data:image/webp;base64,AAAA' };
const draft = (refs: Draft['refs'], prompt = '', settings: Partial<Settings> = {}): Draft => ({ refs, prompt, settings: { ...DEFAULTS, ...settings } });
const labels = (d: Draft) => planViews(resolveRefs(d.refs, icons), d.prompt, d.settings).map((v) => v.label);

beforeAll(async () => {
  const window: { IcongenEngine?: Engine } = {};
  const fetch = async (url: string) => ({ ok: url in RULES, json: async () => JSON.parse(RULES[url]) });
  runInNewContext(file('web/icongen/engine.js'), { window, fetch, console, setTimeout, clearTimeout, AbortController, document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] } });
  engine = window.IcongenEngine!;
  const { settings, manifest } = await engine.load();
  expect(settings && manifest).toBeTruthy();
  icons = buildLibrary(JSON.parse(RULES['/style03_asset_manifest.json']) as Manifest, JSON.parse(file('web/icongen/library.json')), {});
});

it('gives each view something of its own', () => {
  expect(labels(draft([CAR, UMBRELLA]))).toEqual(['Car is the main object', 'Umbrella is the main object']);
  expect(labels(draft([CAR, UMBRELLA], '', { main: 2 }))).toEqual(['Umbrella leads, facing right', 'Umbrella leads, facing left']);
  expect(labels(draft([], 'a lamp'))).toEqual(['Facing right', 'Facing left']);
  expect(labels(draft([], 'a lamp', { direction: 'Left' }))).toEqual(['Facing left, first version', 'Facing left, second version']);
  expect(labels(draft([PHOTO]))).toEqual(['Follows your image, first version', 'Follows your image, second version']);
  expect(labels(draft([PHOTO, { ...PHOTO, data: 'data:image/webp;base64,BBBB' }]))).toEqual(['First image is the main object', 'Second image is the main object']);
  expect(labels(draft([PHOTO, CAR], '', { count: 1 }))).toEqual(['Your image is the main object']);
});

it('sends the engine’s prompt untouched, with the leading icon first', () => {
  const sent = buildRequest(engine, icons, draft([CAR, UMBRELLA], 'car and umbrella'));
  expect(sent.refs).toEqual([{ name: 'Car', auto: false, ...CAR }, { name: 'Umbrella', auto: false, ...UMBRELLA }]);
  expect(sent.views.map((v) => v.images)).toEqual([[0, 1], [1, 0]]);
  // The same calls today's page makes for the second view.
  const url = (key: string) => icons.find((i) => i.key === key)!.image;
  engine.setRefs([UMBRELLA, CAR].map(({ key }) => ({ url: url(key), label: engine.libLabel(key), group: 'core' })));
  engine.setOutside(false, false);
  engine.setOptions({ ...engine.defaults(), visual_angle: 'right' });
  const expected = engine.buildPrompt('car and umbrella, with the umbrella as the main object');
  expect(sent.views[1].prompt.startsWith(`${expected} IMAGE 1 (reference-1.png): CANONICAL SUBJECT REFERENCE`)).toBe(true);
  expect(expected.length).toBeGreaterThan(1000);
});

it('turns the icon through the engine, never by flipping the picture', () => {
  const [right, left] = buildRequest(engine, icons, draft([], 'a reading lamp')).views;
  expect(right.prompt).toContain('Subject faces right. Purple rim light from the LEFT side only.');
  expect(left.prompt).toContain('Subject faces left. Purple rim light from the RIGHT side only.');
});

it('uses library icons the prompt names, up to two references', () => {
  const picked = (d: Draft) => libraryPicks(engine, d.prompt, resolveRefs(d.refs, icons), icons).map((r) => r.name);
  expect(picked(draft([], 'a car under an umbrella'))).toEqual(['Car', 'Umbrella']);
  expect(picked(draft([CAR], 'the car under an umbrella'))).toEqual(['Umbrella']);
  expect(picked(draft([CAR, UMBRELLA], 'with a shield'))).toEqual([]);
  expect(picked(draft([PHOTO], 'a car'))).toEqual([]);
  expect(buildRequest(engine, icons, draft([], 'car')).refs).toEqual([{ name: 'Car', auto: true, ...CAR }]);
});

it('passes each setting to the engine, which has the words for it', () => {
  const rules = JSON.parse(RULES['/style03_icon_settings.json']).controls;
  const words = (control: { options: { value: string; fragment?: string }[] }, value: string) => control.options.find((o) => o.value === value)!.fragment!;
  const prompt = (settings: Partial<Settings>, refs: Draft['refs'] = []) => buildRequest(engine, icons, draft(refs, 'a reading lamp', settings)).views[0].prompt;
  expect(prompt({ direction: 'Front' })).toContain(words(rules.visual_angle, 'straight'));
  for (const framing of ['off', 'on'] as const) expect(prompt({ framing })).toContain(words(rules.partial_section, framing));
  expect(prompt({ rim: 'subtle' })).toContain(words(rules.rim_intensity, 'subtle'));
  for (const people of ['semi_realistic', 'neutral_abstract'] as const) expect(prompt({ people })).toContain(words(rules.human_treatment, people));
  const badge = icons.find((i) => i.group === 'semantic')!;
  expect(prompt({ badge: 'prominent' }, [{ key: badge.key }])).toContain(words(rules.semantic_badge.fields.emphasis, 'prominent'));
  // Nothing carries over into the next request.
  expect(prompt({})).toBe(prompt({ ...DEFAULTS }));
  expect(prompt({})).not.toContain(words(rules.rim_intensity, 'subtle'));
  expect(labels(draft([], 'a lamp', { direction: 'Front' }))).toEqual(['Facing front, first version', 'Facing front, second version']);
});

it('keeps the light that was asked for when refining', () => {
  const subtle = { prompt: 'a car', refs: [], settings: { ...DEFAULTS, rim: 'subtle' } } as unknown as ServerRequest<Settings>;
  expect(buildRefinement(engine, subtle, 'fewer windows')).toContain('very restrained');
});

it('redraws an upload that is on its own', () => {
  expect(buildRequest(engine, icons, draft([PHOTO])).views[0].prompt).toContain('RECREATION SOURCE');
  expect(buildRequest(engine, icons, draft([PHOTO, CAR])).views[0].prompt).toContain('ATTACHED ELEMENT');
});

it('refines with the engine’s own wording', () => {
  const request = { prompt: 'a car', refs: [] } as unknown as ServerRequest<Settings>;
  expect(buildRefinement(engine, request, 'fewer windows')).toBe(engine.buildIterationPrompt({ prompt: 'a car' }, 'fewer windows'));
});

it('says what is missing', () => {
  const missing = (d: Draft) => whatIsMissing(resolveRefs(d.refs, icons), d.prompt);
  expect(missing(draft([], '  '))).toMatch(/Add a reference/);
  expect(missing(draft([CAR]))).toMatch(/change about Car/);
  for (const ok of [draft([CAR, UMBRELLA]), draft([PHOTO]), draft([], 'car')]) expect(missing(ok)).toBe('');
});

it('finds approved icons named in a sentence', () => {
  const names = iconsNamedIn('an open umbrella over a small house', icons, 6).map((i) => i.name);
  expect(names).toContain('Umbrella');
  expect(names.some((n) => /house|home/i.test(n))).toBe(true);
  expect(iconsNamedIn('zzzz of the', icons, 6)).toEqual([]);
});

it('reads a duration in either unit', () => {
  expect(['400ms', '.4s', ' 0.11s'].map(toMs)).toEqual([400, 400, 110]);
});
