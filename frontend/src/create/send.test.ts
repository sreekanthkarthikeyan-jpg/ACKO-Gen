import { expect, it } from 'vitest';
import type { IconStatus, ServerRequest, ServerView, WorkIcon, Works } from '../api/client';
import type { LibraryIcon } from '../library/library';
import { stem, words } from '../library/search';
import { dayOf, describe, listWorks } from '../works/works';
import { detailsFor, fixFor, isNewFor, sameName, startView, whatIsMissing } from './send';

const icon = (id: string, status: IconStatus, more: Partial<WorkIcon> = {}): WorkIcon => ({
  id, imageId: id, imageUrl: '', status, version: 1, name: '', category: '', words: '', usedFor: '', reason: '', note: '', useInstead: '',
  createdAt: 0, sentAt: null, decidedAt: null, ...more,
});
const view = (n: number, own: WorkIcon | null, basedOn: number | null = null): ServerView =>
  ({ n, label: '', basedOn, change: '', state: own ? 'done' : 'failed', attempt: 1, error: '', imageId: own?.imageId ?? null, image: '', seconds: 0, icon: own });
const lib = (key: string, name: string, category: LibraryIcon['category'] = 'Auto') =>
  ({ key, name, category, nameTerms: words(name).map(stem) }) as LibraryIcon;
const LIBRARY = [lib('car', 'Car'), lib('house', 'House', 'General'), lib('umbrella', 'Umbrella', 'General')];
const request = (prompt: string, ...keys: string[]) =>
  ({ prompt, refs: keys.map((key) => ({ key, name: LIBRARY.find((i) => i.key === key)!.name, auto: false })) }) as unknown as ServerRequest;

it('asks for a new image after the note, then offers the newest one', () => {
  const back = icon('a', 'changes_needed', { decidedAt: 100 });
  const old = view(2, icon('b', 'draft', { createdAt: 50 }), 1);
  const other = view(3, icon('c', 'draft', { createdAt: 200 }));
  const views = [view(1, back), old, other];
  expect(startView(views, null)?.n).toBe(1);
  expect([fixFor(old, views)?.id, isNewFor(back, old)]).toEqual(['a', false]);
  expect(fixFor(other, views)).toBeNull(); // Its own icon, not a fix.
  const fixed = [...views, view(4, icon('d', 'draft', { createdAt: 150 }), 1), view(5, icon('e', 'draft', { createdAt: 180 }), 4)];
  expect(startView(fixed, 1)?.n).toBe(5);
  expect(startView(fixed, 3)?.n).toBe(3);
  expect(startView([view(1, null), view(2, icon('b', 'draft'))], null)?.n).toBe(2);
});

it('fills in what it can and keeps what was sent before', () => {
  expect(detailsFor(request('', 'car', 'house'), null, LIBRARY)).toEqual({ name: 'Car + House', category: '', words: 'car, house', usedFor: '' });
  expect(detailsFor(request('a cabin bag'), null, LIBRARY)).toMatchObject({ name: 'Cabin bag', words: 'cabin, bag' });
  expect(detailsFor(request('', 'house', 'umbrella'), null, LIBRARY).category).toBe('General');
  const sent = icon('a', 'draft', { name: 'Garage', category: 'Auto', words: 'car', usedFor: 'home' });
  expect(detailsFor(request('x', 'car'), sent, LIBRARY)).toEqual({ name: 'Garage', category: 'Auto', words: 'car', usedFor: 'home' });
});

it('says which details are missing, and only asks designers where it is used', () => {
  const empty = { name: ' ', category: '' as const, words: '', usedFor: '' };
  expect(Object.keys(whatIsMissing(empty, false))).toEqual(['name', 'category', 'words', 'usedFor']);
  expect(Object.keys(whatIsMissing(empty, true))).toEqual(['name', 'category', 'words']);
});

it('finds a library icon with the same name', () => {
  expect(sameName(LIBRARY, 'the umbrellas')?.key).toBe('umbrella');
  expect(sameName(LIBRARY, 'Closed umbrella')).toBeUndefined();
  expect(sameName(LIBRARY, 'Car + House')).toBeUndefined();
  expect(sameName(LIBRARY, '')).toBeUndefined();
});

it('lists sent-back icons first, names views, and says when drafts go', () => {
  const now = new Date(2026, 11, 22, 9).getTime();
  const day = 86_400_000;
  const works = listWorks({
    items: [icon('new', 'draft', { createdAt: now, title: 'car and house', view: 2, views: 2 }), icon('old', 'changes_needed', { createdAt: 1, name: 'Bag' })],
    failed: [{ requestId: 'r', view: 1, views: 1, title: 'lamp', error: 'Busy.', createdAt: now - 1 }], making: [],
  } satisfies Works);
  expect(works.map((w) => w.name)).toEqual(['Bag', 'Car and house, Option 2', 'Lamp']);
  expect(describe(works[1], now)).toBe('Generated today. Deleted in 30 days if unused.');
  expect(describe(works[1], now + 29 * day)).toContain('Deleted in 1 day if unused.');
  expect(describe(works[2], now)).toBe('Busy.');
  expect([dayOf(now - 12 * 3_600_000, now), dayOf(now - 3 * day, now)]).toEqual(['yesterday', '3 days ago']);
});
