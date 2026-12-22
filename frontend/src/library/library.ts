import csv from '@data/icon-categories.csv?raw';
import type { ApprovedIcon, LibraryEdits, LibraryFile, Manifest } from '../api/client';
import { stem, words } from './search';

export const CATEGORIES = ['General', 'Auto', 'Health', 'Travel', 'People'] as const;
export type Category = (typeof CATEGORIES)[number];

/** How the prompt engine treats an icon used as a reference. */
export type Group = 'core' | 'reference' | 'semantic' | 'logo' | 'approved';

export interface LibraryIcon {
  key: string;
  group: Group;
  name: string;
  /** Null for badges and logos: search finds them, browsing doesn't show them. */
  category: Category | null;
  standard: boolean;
  image: string;
  thumb: string;
  /** The name's words, then everything search looks at. */
  nameTerms: string[];
  terms: string[];
  /** Set on icons designers made. The first 203 have no review history, so they can't be removed here. */
  made?: { itemId: string; version: number };
}
export interface Placement { category: Category | null; standard: boolean }

/** One line into cells; a quoted cell may hold commas. */
const cells = (line: string) =>
  [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1]?.replaceAll('""', '"') ?? m[2] ?? '').trim());

/** Reads data/icon-categories.csv, the sheet the visual design team corrects. */
export function readPlacements(text: string): Map<string, Placement> {
  const [head, ...lines] = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(cells);
  const at = (name: string) => {
    const i = head.indexOf(name);
    if (i < 0) throw new Error(`icon-categories.csv has no "${name}" column`);
    return i;
  };
  const [key, category, show, standard] = [at('key'), at('category'), at('show_when_browsing'), at('standard')];
  return new Map(lines.map((row) => {
    const hidden = row[show].toLowerCase() === 'no';
    if (!hidden && !CATEGORIES.includes(row[category] as Category)) {
      throw new Error(`icon-categories.csv: ${row[key]} has no valid category ("${row[category]}")`);
    }
    return [row[key], { category: hidden ? null : (row[category] as Category), standard: !hidden && row[standard].toLowerCase() === 'yes' }];
  }));
}
export const placements = readPlacements(csv);

/** The 400px copy the server makes of each stored image. */
const STORE = '/storage/v1/object/public/Icongen/';
export const thumbUrl = (url: string) => (url.includes(STORE) ? `${url.replace(STORE, `${STORE}thumbs/`)}.webp` : url);

export function buildLibrary(manifest: Manifest, file: LibraryFile, edits: LibraryEdits, places = placements): LibraryIcon[] {
  return (['core', 'reference', 'semantic', 'logo'] as const).flatMap((group) =>
    Object.entries(manifest[group] ?? {}).flatMap(([key, entry]) => {
      const image = entry.ref ?? entry.original;
      if (!image) return [];
      const base = file.assets[key] ?? {};
      const edit = edits[key] ?? {};
      const name = edit.name || base.name || key.replace(/^(Canonical|Reference)_/, '').replaceAll('_', ' ');
      // An icon missing from the sheet still shows, under General.
      const { category, standard } = places.get(key) ?? { category: 'General' as const, standard: false };
      const terms = words([name, base.words, edit.words, category].filter(Boolean).join(' ')).map(stem);
      const nameTerms = words(name).map(stem);
      return [{ key, group, name, category, standard, image, thumb: thumbUrl(image), nameTerms, terms }];
    }));
}

/** What today's page calls a category, where it isn't one of the five. Anything else goes under General. */
const OLD_CATEGORIES: Record<string, Category> = { Vehicles: 'Auto' };

/** Icons designers made. Today's page keeps its corrections under the same h: key. */
export function approvedIcons(approved: ApprovedIcon[], edits: LibraryEdits): LibraryIcon[] {
  return approved.map((icon) => {
    const key = `h:${icon.id}`;
    const edit = edits[key] ?? {};
    const name = icon.name || edit.name || 'Untitled icon';
    const asked = icon.category || edit.category || '';
    const category = CATEGORIES.find((c) => c === asked) ?? OLD_CATEGORIES[asked] ?? 'General';
    const terms = words([name, icon.words, edit.words, category].filter(Boolean).join(' ')).map(stem);
    const nameTerms = words(name).map(stem);
    return { key, group: 'approved', name, category, standard: false, image: icon.imageUrl, thumb: thumbUrl(icon.imageUrl), nameTerms, terms, made: { itemId: icon.itemId, version: icon.version } };
  });
}
