/* Calls to the Python app. Uses the same session as today's page, so one sign-in covers both. */
const TOKEN = 'acko_session_token';
const EMAIL = 'acko_session_email';

/** `requested` means an admin has been asked and hasn't answered yet. */
export interface Session { email: string; access: boolean; requested: boolean; reviewer: boolean }
export interface ManifestEntry { ref?: string; original?: string }
export type Manifest = Record<string, Record<string, ManifestEntry>>;
export interface LibraryFile { assets: Record<string, { name?: string; words?: string }> }
export type LibraryEdits = Record<string, { name?: string; category?: string; words?: string }>;
/** A designer's icon that was approved into the library. */
export interface ApprovedIcon { id: string; itemId: string; version: number; imageUrl: string; name: string; category: string; words: string }

export class ApiError extends Error {
  /** `data` is what the server said besides the message, such as where an icon stands now. */
  constructor(message: string, readonly status: number, readonly data: { status?: IconStatus; decidedBy?: string } = {}) { super(message); }
}

/** Signed-in fetch. Throws an ApiError with a message people can act on. */
export async function send(path: string, init: RequestInit = {}, patience = 30_000): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      headers: {
        'x-session-token': localStorage.getItem(TOKEN) ?? '',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      },
      signal: AbortSignal.timeout(patience),
    });
  } catch (e) {
    throw new ApiError((e as Error).name === 'TimeoutError'
      ? 'The server took too long to answer. Try again.'
      : 'Couldn’t reach the server. Check your connection and try again.', 0);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    const said = data?.error?.message ?? data?.error;
    throw new ApiError(typeof said === 'string' ? said : `Something went wrong (error ${res.status}). Try again.`, res.status, data ?? {});
  }
  return res;
}

async function request<T>(path: string, init?: RequestInit, patience?: number): Promise<T> {
  const res = await send(path, init, patience);
  const data = await res.json().catch(() => null);
  if (data === null) throw new ApiError('The server sent something unexpected. Try again.', res.status);
  return data as T;
}

const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) });

/** Null means signed out. A server that can't be reached throws instead. */
export async function getSession(): Promise<Session | null> {
  if (!localStorage.getItem(TOKEN)) return null;
  const { valid } = await request<{ valid: boolean }>('/auth/session');
  return valid ? request<Session>('/api/icongen/me') : null;
}

export async function signIn(email: string): Promise<Session | null> {
  const d = await request<{ token: string; email: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ email }) });
  localStorage.setItem(TOKEN, d.token);
  localStorage.setItem(EMAIL, d.email);
  return getSession();
}

export const askForAccess = () => request<Pick<Session, 'access' | 'requested'>>('/api/icongen/access', post({}));

export function signOut() {
  localStorage.removeItem(TOKEN);
  localStorage.removeItem(EMAIL);
}

export const getManifest = () => request<Manifest>('/style03_asset_manifest.json');
export const getLibraryFile = () => request<LibraryFile>('/icongen/library.json');
export const getLibraryEdits = () => request<{ items?: LibraryEdits }>('/api/icongen/library').then((d) => d.items ?? {});
export const getApproved = () => request<{ items: ApprovedIcon[] }>('/api/icongen/approved').then((d) => d.items);

/** Each call names the version it was looking at and answers with the new one. Only reviewers can publish, decide, remove and undo. */
export const changeItem = (itemId: string, action: 'submit' | 'withdraw' | 'publish' | 'decide' | 'remove' | 'undo', version: number, body: object = {}) =>
  request<{ version: number }>(`/api/icongen/items/${itemId}/${action}`, post({ ...body, version }));

export type IconStatus = 'draft' | 'in_review' | 'changes_needed' | 'approved' | 'already_exists' | 'replaced';
/** One of your own icons. `title`, `view` and `views` say where it came from, and only My works has them. */
export interface WorkIcon {
  id: string; imageId: string; imageUrl: string; status: IconStatus; version: number;
  name: string; category: string; words: string; usedFor: string; reason: string; note: string; useInstead: string;
  createdAt: number; sentAt: number | null; decidedAt: number | null; title?: string; view?: number | null; views?: number;
}
/** An icon waiting for a decision. Only reviewers can load these. */
export interface QueueIcon extends WorkIcon { owner: string; prompt: string; different: string; madeFrom: string[] }
export const getQueue = () => request<{ items: QueueIcon[] }>('/api/icongen/queue').then((d) => d.items);

export interface FailedView { requestId: string; view: number; views: number; title: string; error: string; createdAt: number }
export interface Works { items: WorkIcon[]; failed: FailedView[]; making: { id: string; title: string; count: number }[] }
export const getWorks = () => request<Works>('/api/icongen/mine');
/** The request an icon belongs to, to send it or fix it in Create. */
export const openWork = (itemId: string) => request<{ id: string; view: number }>(`/api/icongen/items/${itemId}/open`, post({}));

/** What was asked for. An upload carries its own image; a library icon only its key. */
export interface SentRef { name: string; key?: string; data?: string; auto: boolean }
export type ViewState = 'queued' | 'generating' | 'done' | 'failed' | 'cancelled';
export interface ServerView {
  n: number; label: string; basedOn: number | null; change: string; state: ViewState; attempt: number;
  error: string; imageId: string | null; image: string | null; seconds: number;
  /** Where the finished image stands. */
  icon: WorkIcon | null;
}
export interface ServerRequest<S = unknown> { id: string; prompt: string; refs: SentRef[]; settings: S; createdAt: number; views: ServerView[] }
export interface NewRequest<S = unknown> { prompt: string; refs: SentRef[]; settings: S; views: { label: string; prompt: string; images: number[] }[] }
export interface LastRequest { id: string; title: string; working: boolean; done: number }

const REQUESTS = '/api/icongen/requests';
export const getRequest = <S>(id: string) => request<ServerRequest<S>>(`${REQUESTS}/${id}`);
export const getLastRequest = () => request<{ request: LastRequest | null }>(`${REQUESTS}/latest`).then((d) => d.request);
export const askForIcons = <S>(body: NewRequest<S>) => request<ServerRequest<S>>(REQUESTS, post(body));
export const refineView = <S>(id: string, view: number, change: string, prompt: string) =>
  request<ServerRequest<S>>(`${REQUESTS}/${id}/refine`, post({ view, change, prompt }));
export const cancelRequest = <S>(id: string) => request<ServerRequest<S>>(`${REQUESTS}/${id}/cancel`, post({}));
export const retryView = <S>(id: string, n: number) => request<ServerRequest<S>>(`${REQUESTS}/${id}/views/${n}/retry`, post({}));
/** Starts one view. The server finishes it even if this page closes; keepalive makes sure it hears the request. */
export const runView = <S>(id: string, n: number) =>
  request<ServerRequest<S>>(`${REQUESTS}/${id}/views/${n}/run`, { ...post({}), keepalive: true }, 330_000);
