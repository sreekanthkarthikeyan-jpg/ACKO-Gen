import type { ApiError, QueueIcon } from '../api/client';
import { sameName, type Details } from '../create/send';
import { CATEGORIES, type LibraryIcon } from '../library/library';
import { searchIcons, similarIcons, stem, words } from '../library/search';

export type Decision = 'approve' | 'changes' | 'exists';
export const REASONS = ['Too much detail', 'Wrong object', 'Off style', 'Bad edges'] as const;
export type Reason = (typeof REASONS)[number];

/** One sending of one icon. Undoing a decision keeps it; sending again makes a new one. */
export const sendingOf = (icon: QueueIcon) => `${icon.id}:${icon.sentAt}`;
export const oldestFirst = (icons: QueueIcon[]) =>
  [...icons].sort((a, b) => (a.sentAt ?? 0) - (b.sentAt ?? 0) || (a.imageId < b.imageId ? -1 : 1));

/** What to show once `id` is decided: the icon that takes its place in the list, or the last one. */
export function nextIcon(queue: QueueIcon[], id: string, at: number): QueueIcon | null {
  const rest = queue.filter((i) => i.id !== id);
  return rest[Math.min(Math.max(at, 0), rest.length - 1)] ?? null;
}

export const detailsOf = (icon: QueueIcon): Details => ({
  name: icon.name, category: CATEGORIES.find((c) => c === icon.category) ?? '', words: icon.words, usedFor: icon.usedFor,
});

/** Approved icons to compare with. One with the same name always comes first. */
export function compareWith(icon: QueueIcon, icons: LibraryIcon[], count = 3): LibraryIcon[] {
  const asIcon = {
    key: '', category: detailsOf(icon).category || null,
    nameTerms: words(icon.name).map(stem), terms: words(`${icon.name} ${icon.words}`).map(stem),
  } as LibraryIcon;
  const same = sameName(icons, icon.name);
  return [...new Set([...(same ? [same] : []), ...similarIcons(asIcon, icons, count)])].slice(0, count);
}

/** Everything a search finds, as one list. */
export function findIcons(icons: LibraryIcon[], query: string, count = 6): LibraryIcon[] {
  const found = searchIcons(icons, query, null);
  return [...new Set([...found.icons, ...(found.combine ?? []).flatMap((p) => p.matches.slice(0, 1)), ...found.others])].slice(0, count);
}

/** The prompt, and the change made to it if this image was refined. */
export function askedFor(icon: QueueIcon): { asked: string; change: string } {
  const [asked, ...change] = icon.prompt.split(' — ');
  return { asked: asked.trim(), change: change.join(' — ').trim() };
}

/** Why this icon can't be decided any more, or null when the trouble is something else. */
export function whyGone(error: ApiError, me: string): string | null {
  if (error.status === 404) return 'This icon no longer exists.';
  if (error.status !== 409) return null;
  const { status, decidedBy } = error.data;
  const who = decidedBy === me ? 'You' : 'Another reviewer';
  switch (status) {
    case 'approved': return `${who} already approved this.`;
    case 'changes_needed': return `${who} already sent this back.`;
    case 'already_exists': return `${who} already chose a library icon to use instead.`;
    case 'draft': return 'The designer took this icon back.';
    default: return null;
  }
}
