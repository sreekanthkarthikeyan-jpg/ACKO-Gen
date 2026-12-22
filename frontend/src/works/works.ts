import type { FailedView, IconStatus, WorkIcon, Works } from '../api/client';
import { optionName } from '../create/options';
import type { BadgeColor } from '../umbrella';

export type WorkStatus = Exclude<IconStatus, 'replaced'> | 'failed';
/** One tile: an icon, or a view that didn't generate. */
export type Work = { key: string; name: string; at: number } & ({ status: Exclude<WorkStatus, 'failed'>; icon: WorkIcon } | { status: 'failed'; failed: FailedView });

/** In the order the filters show them. */
export const STATUSES: WorkStatus[] = ['changes_needed', 'draft', 'in_review', 'approved', 'already_exists', 'failed'];
const LABELS: Record<WorkStatus, [string, BadgeColor]> = {
  changes_needed: ['Changes needed', 'orange'], draft: ['Draft', 'grey'], in_review: ['In review', 'purple'],
  approved: ['Approved', 'green'], already_exists: ['Already exists', 'grey'], failed: ['Didn’t generate', 'red'],
};
export const labelOf = (status: WorkStatus, reviewer: boolean) => (reviewer && status === 'approved' ? 'In library' : LABELS[status][0]);
export const colourOf = (status: WorkStatus) => LABELS[status][1];

const named = (title: string, view: number | null, views: number) => {
  const short = title.split(' — ')[0].trim() || 'Untitled icon';
  return `${short.charAt(0).toUpperCase()}${short.slice(1)}${view && views > 1 ? `, ${optionName(view)}` : ''}`;
};

/** Icons that need a change come first, then the newest. */
export function listWorks({ items, failed }: Works): Work[] {
  const icons = items.map((icon): Work => ({
    key: icon.id, status: icon.status as Exclude<WorkStatus, 'failed'>, icon, at: icon.createdAt,
    name: icon.name || named(icon.title ?? '', icon.view ?? null, icon.views ?? 1),
  }));
  const lost = failed.map((f): Work => ({ key: `${f.requestId}-${f.view}`, status: 'failed', failed: f, at: f.createdAt, name: named(f.title, f.view, f.views) }));
  const urgent = (w: Work) => Number(w.status === 'changes_needed');
  return [...icons, ...lost].sort((a, b) => urgent(b) - urgent(a) || b.at - a.at);
}

const DAY = 86_400_000;
const KEPT_DAYS = 30;
const midnight = (at: number) => new Date(at).setHours(0, 0, 0, 0);
const ago = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto' });
/** "today", "yesterday", "5 days ago". */
export const dayOf = (at: number, now: number) => ago.format(-Math.max(0, Math.round((midnight(now) - midnight(at)) / DAY)), 'day');

export function describe(work: Work, now: number): string {
  switch (work.status) {
    case 'failed': return work.failed.error;
    case 'in_review': return `Sent ${dayOf(work.icon.sentAt ?? work.at, now)}. The visual design team reviews the oldest first.`;
    case 'approved': return 'In the library. Everyone can use it now.';
    case 'already_exists': return 'The library already has an icon for this. Use that one instead.';
    case 'changes_needed': return work.icon.note;
    case 'draft': {
      const left = KEPT_DAYS - Math.floor((now - work.at) / DAY);
      return `Generated ${dayOf(work.at, now)}. ${left > 0 ? `Deleted in ${left} ${left === 1 ? 'day' : 'days'} if unused.` : 'It will be deleted soon if unused.'}`;
    }
  }
}
