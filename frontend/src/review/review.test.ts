import { expect, it } from 'vitest';
import { ApiError, type QueueIcon } from '../api/client';
import type { LibraryIcon } from '../library/library';
import { stem, words } from '../library/search';
import { askedFor, compareWith, findIcons, nextIcon, oldestFirst, sendingOf, whyGone } from './review';

const sent = (id: string, sentAt: number, more: Partial<QueueIcon> = {}) =>
  ({ id, imageId: id, sentAt, version: 1, name: '', category: '', words: '', prompt: '', ...more }) as QueueIcon;
const lib = (key: string, name: string, category: LibraryIcon['category'] = 'Auto') =>
  ({ key, name, category, nameTerms: words(name).map(stem), terms: words(name).map(stem) }) as LibraryIcon;
const LIBRARY = [lib('car', 'Car'), lib('garage', 'Garage'), lib('shield', 'Shield', 'General'), lib('key', 'Key', 'General'), lib('logo', 'ACKO logo', null)];

it('moves to the icon that takes the decided one’s place', () => {
  const queue = [sent('a', 1), sent('b', 2), sent('c', 3)];
  expect(nextIcon(queue, 'b', 1)?.id).toBe('c');
  expect(nextIcon(queue, 'c', 2)?.id).toBe('b');
  expect(nextIcon([sent('a', 1)], 'a', 0)).toBeNull();
  expect(nextIcon(queue, 'gone', 1)?.id).toBe('b'); // Already left the list.
  expect(oldestFirst([queue[2], queue[0], queue[1]]).map((i) => i.id)).toEqual(['a', 'b', 'c']);
});

it('keeps corrections after an undo, and drops them for a new sending', () => {
  expect(sendingOf(sent('a', 1, { version: 9 }))).toBe(sendingOf(sent('a', 1)));
  expect(sendingOf(sent('a', 2))).not.toBe(sendingOf(sent('a', 1)));
});

it('compares with the same name first and finds the rest by search', () => {
  expect(compareWith(sent('a', 1, { name: 'The shields', category: 'Auto', words: 'car, garage' }), LIBRARY)[0].key).toBe('shield');
  expect(compareWith(sent('a', 1), LIBRARY)).toEqual([]);
  expect(findIcons(LIBRARY, 'key').map((i) => i.key)).toEqual(['key']);
  expect(findIcons(LIBRARY, 'car and key').map((i) => i.key).sort()).toEqual(['car', 'key']);
  expect(findIcons(LIBRARY, 'zebra')).toEqual([]);
});

it('splits a change from the request', () => {
  expect(askedFor(sent('a', 1, { prompt: 'car and house — smoother' }))).toEqual({ asked: 'car and house', change: 'smoother' });
  expect(askedFor(sent('a', 1, { prompt: 'car' }))).toEqual({ asked: 'car', change: '' });
});

it('says who got there first', () => {
  const said = (status: number, data = {}) => whyGone(new ApiError('', status, data), 'me@acko.tech');
  expect(said(409, { status: 'approved', decidedBy: 'you@acko.tech' })).toBe('Another reviewer already approved this.');
  expect(said(409, { status: 'changes_needed', decidedBy: 'me@acko.tech' })).toBe('You already sent this back.');
  expect(said(409, { status: 'draft' })).toBe('The designer took this icon back.');
  expect(said(409, { status: 'in_review' })).toBeNull(); // Sent again: look at the new one.
  expect(said(500)).toBeNull();
});
