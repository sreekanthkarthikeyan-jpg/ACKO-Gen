const TYPES = /^image\/(png|jpeg|webp)$/;
const MAX_FILE = 20 * 1024 * 1024;
/** Two of these must fit in one request to the server (4.3 MB). */
const MAX_DATA = 2_000_000;

/** An image file, made small enough to send. It stays in the browser until Generate. */
export async function readUpload(file: File): Promise<{ name: string; data: string }> {
  if (!TYPES.test(file.type)) throw new Error(`${file.name} isn’t an image we can use. Upload a PNG, JPG or WebP.`);
  if (file.size > MAX_FILE) throw new Error(`${file.name} is over 20 MB. Upload a smaller one.`);
  const source = await createImageBitmap(file).catch(() => {
    throw new Error(`${file.name} couldn’t be opened. Try another file.`);
  });
  for (const edge of [1024, 768, 512]) {
    const scale = Math.min(1, edge / Math.max(source.width, source.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(source.width * scale));
    canvas.height = Math.max(1, Math.round(source.height * scale));
    canvas.getContext('2d')!.drawImage(source, 0, 0, canvas.width, canvas.height);
    // WebP keeps see-through areas. Safari writes PNG instead, which can be too big, so try smaller.
    const data = canvas.toDataURL('image/webp', 0.9);
    if (data.length <= MAX_DATA) return { name: file.name.replace(/\.[a-z0-9]+$/i, '').slice(0, 100) || 'Image', data };
  }
  throw new Error(`${file.name} is too detailed to send. Try a smaller image.`);
}
