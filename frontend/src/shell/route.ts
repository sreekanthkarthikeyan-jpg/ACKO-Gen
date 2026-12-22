import { useSyncExternalStore } from 'react';

export const ROUTES = ['library', 'create', 'works', 'review'] as const;
export type Route = (typeof ROUTES)[number];

const parts = () => window.location.hash.replace(/^#\/?/, '').split('?');
export const readRoute = (): Route => ROUTES.find((r) => r === parts()[0]) ?? 'library';
const readFrom = (route: Route, name: string) => (readRoute() === route ? new URLSearchParams(parts()[1]).get(name) : null);
export const readIcon = () => readFrom('library', 'icon');
export const readWork = () => readFrom('works', 'icon');
const watch = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};

export const useRoute = () => useSyncExternalStore(watch, readRoute);
export const href = (route: Route) => `#/${route}`;
/** Set while somebody moves on to a page, which then starts at the top. Back and Forward keep their place. */
let movingOn = false;
export const moveOn = () => { movingOn = true; };
export const takeMovingOn = () => { const was = movingOn; movingOn = false; return was; };
export const go = (route: Route) => { moveOn(); window.location.hash = `/${route}`; };

/** The request being shown on Create, so a refresh, the Back button or a kept link finds it. */
const readRequestId = () => readFrom('create', 'request');
export const useRequestId = () => useSyncExternalStore(watch, readRequestId);
export function setRequestId(id: string | null) {
  window.history.replaceState(null, '', id ? `${href('create')}?request=${encodeURIComponent(id)}` : href('create'));
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

/** Opens a request from another page, on the view people came for. */
export const goToRequest = (id: string, view?: number) => {
  moveOn();
  window.location.hash = `/create?request=${encodeURIComponent(id)}${view ? `&view=${view}` : ''}`;
};
export const useAskedView = () => Number(useSyncExternalStore(watch, () => readFrom('create', 'view'))) || null;

/** The open icon lives in the address, so Copy link and the Back button work. */
export const useOpenIcon = () => useSyncExternalStore(watch, readIcon);
export const iconHref = (key: string | null) => (key ? `${href('library')}?icon=${encodeURIComponent(key)}` : href('library'));
// Opening adds a step for Back to undo. Changing or closing replaces it.
function setOpen(address: string, step: boolean) {
  window.history[step ? 'pushState' : 'replaceState'](null, '', address);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
export const setOpenIcon = (key: string | null) => setOpen(iconHref(key), Boolean(key) && !readIcon());
export const useOpenWork = () => useSyncExternalStore(watch, readWork);
export const setOpenWork = (key: string | null) =>
  setOpen(key ? `${href('works')}?icon=${encodeURIComponent(key)}` : href('works'), Boolean(key) && !readWork());
