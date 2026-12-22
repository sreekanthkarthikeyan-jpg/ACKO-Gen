import type { ServerRequest, ServerView, WorkIcon } from '../api/client';
import type { Category, LibraryIcon } from '../library/library';
import { stem, usefulWords } from '../library/search';

/** What people fill in before an icon goes for approval or into the library. */
export interface Details { name: string; category: Category | ''; words: string; usedFor: string }
export type Missing = Partial<Record<keyof Details, string>>;

/** The sent-back icon this view belongs to: itself, or the one it was refined from. */
export function fixFor(view: ServerView | undefined, views: ServerView[]): WorkIcon | null {
  for (let at = view; at; at = views.find((v) => v.n === at!.basedOn)) {
    if (at.icon?.status === 'changes_needed') return at.icon;
  }
  return null;
}
/** The server takes a fix only if its image was made after the note. */
export const isNewFor = (fix: WorkIcon, view: ServerView) =>
  view.icon?.status === 'draft' && view.icon.createdAt >= (fix.decidedAt ?? 0);

/** The view to start on: the one asked for, else one that was sent back, else the first. For a sent-back
    icon it is the newest image made since, if there is one. */
export function startView(views: ServerView[], asked: number | null): ServerView | undefined {
  const done = views.filter((v) => v.state === 'done');
  const view = done.find((v) => v.n === asked) ?? done.find((v) => v.icon?.status === 'changes_needed') ?? done[0];
  const fix = view?.icon?.status === 'changes_needed' ? view.icon : null;
  return (fix && done.filter((v) => fixFor(v, views)?.id === fix.id && isNewFor(fix, v)).at(-1)) ?? view;
}

const SHORT_NAME = 40;
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A first guess, so most people only check it. An icon that was sent before keeps what was written then. */
export function detailsFor(request: ServerRequest, icon: WorkIcon | null, icons: LibraryIcon[]): Details {
  const known = icon?.category ? icon : null;
  if (known) return { name: known.name, category: known.category as Category, words: known.words, usedFor: known.usedFor };
  const refs = request.refs.filter((r) => r.key);
  const names = refs.map((r) => r.name);
  const asked = request.prompt.replace(/^(an?|the)\s+/i, '').trim();
  const name = names.length > 1 ? names.join(' + ') : asked.length <= SHORT_NAME ? sentence(asked) : '';
  const from = refs.flatMap((r) => icons.find((i) => i.key === r.key)?.category ?? []);
  const terms = [...names.map((n) => n.toLowerCase()), ...(asked.length <= SHORT_NAME ? usefulWords(asked) : [])];
  return { name, category: new Set(from).size === 1 ? from[0] : '', words: [...new Set(terms)].join(', '), usedFor: '' };
}

export function whatIsMissing(details: Details, reviewer: boolean): Missing {
  return {
    ...(details.name.trim() ? {} : { name: 'Add a name.' }),
    ...(details.category ? {} : { category: 'Choose a category.' }),
    ...(details.words.trim() ? {} : { words: 'Add at least one search word.' }),
    ...(reviewer || details.usedFor.trim() ? {} : { usedFor: 'Say where you will use it.' }),
  };
}

/** A library icon with the same name. Order, plurals and small words don't make a name different. */
export function sameName(icons: LibraryIcon[], name: string): LibraryIcon | undefined {
  const plain = (terms: string[]) => [...new Set(terms)].sort().join(' ');
  const wanted = plain(usefulWords(name).map(stem));
  return wanted ? icons.find((i) => plain(usefulWords(i.name).map(stem)) === wanted) : undefined;
}
