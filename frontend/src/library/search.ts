import type { Category, LibraryIcon } from './library';

export const words = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
export const stem = (w: string) => (w.length > 3 ? w.replace(/(es|s)$/, '') : w);
const FILLER = new Set('a an the for of on in to my some me i need want please show acko icon icons'.split(' '));
const JOINS = /\s*(?:[+&,]|\b(?:and|with|plus)\b)\s*/;

/** One thing somebody asked for, such as "green shield", with the icons that show it, best first. */
export interface Part { text: string; matches: LibraryIcon[] }
export interface SearchResult {
  heading: string;
  icons: LibraryIcon[];
  others: LibraryIcon[];
  /** Two things no single icon shows together. */
  combine: [Part, Part] | null;
  /** More than two things were asked for. Icons combine two at a time. */
  more: boolean;
}

/** Asking for "acko" on its own means the logo. Inside a longer phrase it is filler. */
function useful(text: string): string[] {
  const all = words(text);
  const kept = all.filter((w) => !FILLER.has(w));
  return kept.length ? kept : all.filter((w) => w === 'acko');
}

/** 1 the exact name, 2 all in the name, 3 all in the search words, 4 the start of a word, 0 no match. */
function rank(icon: LibraryIcon, wanted: string[]): number {
  if (wanted.every((w) => icon.nameTerms.includes(w))) return icon.nameTerms.length === wanted.length ? 1 : 2;
  if (wanted.every((w) => icon.terms.includes(w))) return 3;
  return wanted.every((w) => icon.terms.some((t) => t === w || (w.length >= 3 && t.startsWith(w)))) ? 4 : 0;
}

/** Best first. Word beginnings count only while nothing matches whole words, so "car" doesn't find a card. */
function matching(icons: LibraryIcon[], text: string[]): LibraryIcon[] {
  const wanted = text.map(stem);
  const ranked = icons.map((icon) => ({ icon, at: rank(icon, wanted) })).filter((r) => r.at > 0);
  const whole = ranked.filter((r) => r.at < 4);
  return (whole.length ? whole : ranked)
    .sort((a, b) => a.at - b.at || Number(a.icon.category === null) - Number(b.icon.category === null)
      || a.icon.nameTerms.length - b.icon.nameTerms.length)
    .map((r) => r.icon);
}

/** Splits only on joining words, or two words that each name an icon. It never guesses meanings. */
function partsOf(icons: LibraryIcon[], query: string): Part[] {
  const asked = query.toLowerCase().split(JOINS).map(useful).filter((p) => p.length > 0);
  const named = (w: string) => icons.some((icon) => icon.nameTerms.includes(stem(w)));
  const pair = asked.length === 1 && asked[0].length === 2 && asked[0].every(named) && !matching(icons, asked[0]).length;
  const parts = pair ? asked[0].map((w) => [w]) : asked;
  const seen = new Set<string>();
  return parts.filter((p) => {
    const key = p.map(stem).join(' ');
    return !seen.has(key) && seen.add(key);
  }).map((p) => ({ text: p.join(' '), matches: matching(icons, p) }));
}

/** A phrase without the small words. */
export const usefulWords = useful;

export function searchIcons(icons: LibraryIcon[], query: string, category: Category | null): SearchResult {
  const shown = (list: LibraryIcon[]) => (category ? list.filter((i) => i.category === category) : list);
  const parts = partsOf(icons, query);
  if (parts.length < 2) {
    const found = parts.length ? parts[0].matches : matching(icons, words(query));
    return { heading: 'Results', icons: shown(found), others: [], combine: null, more: false };
  }
  const any = [...new Set(parts.flatMap((p) => p.matches))];
  const every = any.filter((icon) => parts.every((p) => p.matches.includes(icon)));
  if (every.length) {
    return {
      heading: parts.length > 2 ? 'Already has all of these' : 'Already has both',
      icons: shown(every), others: shown(any.filter((i) => !every.includes(i))), combine: null, more: false,
    };
  }
  const offered = [parts[0].matches[0], parts[1].matches[0]];
  return { heading: 'Results', icons: [], others: shown(any.filter((i) => !offered.includes(i))), combine: [parts[0], parts[1]], more: parts.length > 2 };
}

/** Approved icons whose name says something in a longer sentence, best first. Shown while a prompt is typed. */
export function iconsNamedIn(text: string, icons: LibraryIcon[], count: number): LibraryIcon[] {
  const wanted = [...new Set(words(text).filter((w) => w.length > 2 && !FILLER.has(w)).map(stem))];
  const hits = (terms: string[]) => wanted.filter((w) => terms.includes(w)).length;
  return icons.filter((i) => i.category !== null)
    .map((i) => ({ i, score: hits(i.nameTerms) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.i.nameTerms.length - b.i.nameTerms.length)
    .slice(0, count).map((s) => s.i);
}

/** Browsing: everything except badges and logos. */
export const browseIcons = (icons: LibraryIcon[], category: Category | null) =>
  icons.filter((i) => (category ? i.category === category : i.category !== null));

/** Icons that share the most words, then ones from the same category. */
export function similarIcons(icon: LibraryIcon, icons: LibraryIcon[], count = 3): LibraryIcon[] {
  const shared = (other: LibraryIcon) => new Set(other.terms.filter((t) => icon.terms.includes(t))).size
    + new Set(other.nameTerms.filter((t) => icon.nameTerms.includes(t))).size;
  return icons.filter((i) => i.key !== icon.key && i.category !== null)
    .map((i) => ({ i, score: shared(i) + Number(i.category === icon.category) }))
    .filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, count).map((s) => s.i);
}
