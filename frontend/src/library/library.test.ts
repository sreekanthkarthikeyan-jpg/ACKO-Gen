import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { approvedIcons, buildLibrary, placements, readPlacements, thumbUrl } from './library';
import { browseIcons, searchIcons, similarIcons } from './search';

const read = (path: string) => JSON.parse(readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8'));
const manifest = read('data/style03/style03_asset_manifest.json');
const icons = buildLibrary(manifest, read('web/icongen/library.json'), {});
const names = (q: string) => searchIcons(icons, q, null).icons.map((i) => i.name);

it('places every library icon exactly once', () => {
  const keys = ['core', 'reference', 'semantic', 'logo'].flatMap((g) => Object.keys(manifest[g]));
  expect([...placements.keys()].sort()).toEqual(keys.sort());
  expect(icons).toHaveLength(203);
  expect(icons.filter((i) => i.standard)).toHaveLength(5);
});

it('keeps badges and logos out of browsing but finds them by search', () => {
  expect(browseIcons(icons, null).some((i) => i.category === null)).toBe(false);
  expect(names('logo')).toHaveLength(8);
  expect(names('unlock')).toContain('Unlock');
});

it('searches names, search words and filler the way people type', () => {
  expect(names('cars')).toContain('Car');
  expect(names('hatchback')).toEqual(['Car']);
  expect(names('show me the umbrella icon')).toEqual(['Umbrella']);
  expect(names('zzzz')).toEqual([]);
  expect(searchIcons(icons, 'shield', 'Health').icons.map((i) => i.name)).toEqual(['Health Shield']);
});

it('uses a renamed icon and still shows one missing from the sheet', () => {
  const built = buildLibrary({ core: { Canonical_New_thing: { ref: '/x.png' } } }, { assets: {} }, { Canonical_New_thing: { name: 'Fresh' } });
  expect(built[0]).toMatchObject({ name: 'Fresh', category: 'General' });
});

it('reads quoted cells and rejects a misspelt category', () => {
  const head = 'key,name,category,show_when_browsing,standard\n';
  expect(readPlacements(`${head}a,"Gift box, open",Auto,yes,yes`).get('a')).toEqual({ category: 'Auto', standard: true });
  expect(() => readPlacements(`${head}a,x,Autoo,yes,`)).toThrow('Autoo');
});

it('points at the stored thumbnail only for our own images', () => {
  expect(thumbUrl('https://s/storage/v1/object/public/Icongen/style03/a.png')).toBe('https://s/storage/v1/object/public/Icongen/thumbs/style03/a.png.webp');
  expect(thumbUrl('/local.png')).toBe('/local.png');
});

it('adds approved icons, including ones approved on today’s page', () => {
  const made = { id: '1', itemId: 'first', version: 2, imageUrl: '/1.png', name: 'Cabin bag', category: 'Travel', words: 'luggage' };
  const old = { id: '2', itemId: '2', version: 0, imageUrl: '/2.png', name: 'Tow truck', category: '', words: '' };
  const built = approvedIcons([made, old, { ...old, id: '3', name: '' }], { 'h:2': { category: 'Vehicles', words: 'breakdown' } });
  expect(built.map((i) => [i.key, i.name, i.category])).toEqual([
    ['h:1', 'Cabin bag', 'Travel'], ['h:2', 'Tow truck', 'Auto'], ['h:3', 'Untitled icon', 'General']]);
  expect(built[0].made).toEqual({ itemId: 'first', version: 2 });
  expect(searchIcons(built, 'luggage', null).icons).toHaveLength(1);
  expect(searchIcons(built, 'breakdown', 'Auto').icons).toHaveLength(1);
});

const combine = (q: string) => searchIcons(icons, q, null).combine?.map((p) => p.matches[0]?.name ?? `new ${p.text}`);

it('offers to combine two things no icon shows together', () => {
  expect(combine('car and umbrella')).toEqual(['Car', 'Umbrella']);
  expect(combine('a Car + an umbrella icon')).toEqual(['Car', 'Umbrella']);
  expect(combine('car umbrella')).toEqual(['Car', 'Umbrella']);
  expect(combine('car with unicorn')).toEqual(['Car', 'new unicorn']);
  expect(combine('umbrella and car and phone')).toEqual(['Umbrella', 'Car']);
  expect(searchIcons(icons, 'umbrella and car and phone', null).more).toBe(true);
  expect(searchIcons(icons, 'car and umbrella', null).others.map((i) => i.name)).not.toContain('Car');
});

it('does not offer it when one icon already has both, or for one thing', () => {
  const both = searchIcons(icons, 'health and shield', null);
  expect(both).toMatchObject({ combine: null, heading: 'Already has both' });
  expect(both.icons.map((i) => i.name)).toContain('Health Shield');
  for (const q of ['car', 'car and', 'car and cars', 'purple car', 'zzzz qqqq']) expect(combine(q)).toBeUndefined();
});

it('puts the plain icon first and keeps word beginnings for unfinished words', () => {
  expect(names('car')[0]).toBe('Car');
  expect(names('shield')[0]).toMatch(/^Shield/);
  expect(names('car').some((n) => /card/i.test(n) && !/\bcar\b/i.test(n))).toBe(false);
  expect(names('umbre')).toEqual(['Umbrella']);
});

it('suggests similar icons, never itself', () => {
  const car = icons.find((i) => i.name === 'Car')!;
  const like = similarIcons(car, icons);
  expect(like).toHaveLength(3);
  expect(like).not.toContain(car);
  expect(like.every((i) => i.category === 'Auto')).toBe(true);
});
