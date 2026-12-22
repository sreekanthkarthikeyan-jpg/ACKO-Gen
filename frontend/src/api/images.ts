import { ApiError, send } from './client';

export const FORMATS = ['PNG', 'WebP'] as const;
export const SIZES = ['500', '1000'] as const;
export interface FileChoice { format: (typeof FORMATS)[number]; size: (typeof SIZES)[number] }
const CHOICE = 'ig_download_choice';

export function savedChoice(): FileChoice {
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE) ?? '{}') as Partial<FileChoice>;
    return { format: FORMATS.find((f) => f === saved.format) ?? 'PNG', size: SIZES.find((s) => s === saved.size) ?? '500' };
  } catch { return { format: 'PNG', size: '500' }; }
}
export const saveChoice = (choice: FileChoice) => localStorage.setItem(CHOICE, JSON.stringify(choice));

/** Square, made on the server. If the server can't, the browser makes the same file. */
async function squareFile(url: string, { format, size }: FileChoice): Promise<Blob> {
  const px = Number(size);
  const type = format === 'PNG' ? 'image/png' : 'image/webp';
  try {
    const res = await send('/api/icongen/download', { method: 'POST', body: JSON.stringify({ url, px, format: format.toLowerCase(), square: true }) });
    return await res.blob();
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) throw e;
  }
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(String(res.status));
    const source = await createImageBitmap(await res.blob());
    const scale = Math.min(1, px / Math.max(source.width, source.height));
    const [w, h] = [Math.round(source.width * scale), Math.round(source.height * scale)];
    const small = await createImageBitmap(source, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' });
    const canvas = new OffscreenCanvas(px, px);
    canvas.getContext('2d')!.drawImage(small, Math.floor((px - w) / 2), Math.floor((px - h) / 2));
    const file = await canvas.convertToBlob({ type, quality: 0.85 });
    // Safari answers with PNG when it can't write WebP. A wrong file name would be worse than an error.
    if (file.type !== type) throw new Error('format');
    return file;
  } catch {
    throw new Error('The icon didn’t download. Check your connection and try again.');
  }
}

function save(file: Blob, iconName: string, ending: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  const name = iconName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'icon';
  link.download = `${name}-${ending}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

export async function downloadIcon(icon: { name: string; image: string }, choice: FileChoice) {
  save(await squareFile(icon.image, choice), icon.name, `${choice.size}.${choice.format.toLowerCase()}`);
}
/** PNG, 500 px, with a draft mark. If the server can't make it, nothing downloads: never a clean file instead. */
export async function downloadDraft(imageId: string, name: string) {
  save(await (await send(`/api/icongen/drafts/${imageId}`)).blob(), name, 'draft.png');
}

/** The write starts inside the click, with the image to follow. Safari refuses it otherwise. */
export async function copyIcon(icon: { image: string }, size: FileChoice['size']) {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': squareFile(icon.image, { format: 'PNG', size }) })]);
  } catch {
    throw new Error('The image wasn’t copied. Download it instead.');
  }
}
