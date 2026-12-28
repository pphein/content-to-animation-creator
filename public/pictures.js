// The user's own pictures: photos, screenshots and the logo. A project keeps
// `images`: { name: { clip, w, h } }, and `look.logo`: { clip, w, h }. The files
// are stored beside the voice clips. A script uses the names in ```picture blocks.
import { getClip, putClip } from './store.js';

const MOST = 2160; // the longer side in pixels, enough to fill a video
export const PICTURE_MODES = { carousel: 'Slides from one picture to the next', still: 'No slow zoom, for screenshots', full: 'Fills the whole screen, behind the heading' };
const NAME = /^([a-z0-9][a-z0-9-]*)\s*(?:[:：]\s*(.*))?$/i;

export function pictureVisual(lines, info, clean) {
  const warnings = [];
  const asked = info.trim().toLowerCase();
  const mode = Object.hasOwn(PICTURE_MODES, asked) ? asked : 'zoom';
  if (asked && mode !== asked) warnings.push(`Unknown picture option "${asked}". Choose from: ${Object.keys(PICTURE_MODES).join(', ')}.`);
  const items = lines.map((l) => l.trim()).filter(Boolean).flatMap((line) => {
    const m = NAME.exec(line);
    if (m) return [{ name: m[1].toLowerCase(), label: clean(m[2] ?? '') }];
    warnings.push(`"${line}" is not the name of a picture. Add one with the Picture button.`);
    return [];
  });
  if (!items.length && !warnings.length) warnings.push('This picture block is empty. Add one with the Picture button.');
  if (mode === 'carousel' && items.length === 1) warnings.push('A carousel needs two or more pictures, one name per line.');
  if (items.length > 6) warnings.push('More than 6 pictures in one scene go by fast.');
  return [{ type: 'picture', mode, items, warnings }];
}

// ---- what can be drawn now ----

const bitmaps = new Map(); // clip: ImageBitmap
let named = {}; // the pictures of the open project

export const usePictures = (images) => { named = images ?? {}; };
export const pictureNames = () => Object.keys(named);
export const bitmapOf = (clip) => bitmaps.get(clip);
export const pictureNamed = (name) => (Object.hasOwn(named, name) ? bitmaps.get(named[name].clip) : undefined);

// Loads everything a project shows. Pictures that are missing are returned.
export async function loadPictures({ id, images = {}, look }) {
  const wanted = [...Object.entries(images), ...(look?.logo ? [['logo', look.logo]] : [])].filter(([, p]) => !bitmaps.has(p.clip));
  const lost = [];
  await Promise.all(wanted.map(async ([name, { clip }]) => {
    try { bitmaps.set(clip, await createImageBitmap(new Blob([await getClip(id, clip)]))); } catch { lost.push(name); }
  }));
  return lost;
}

// ---- adding ----

// "Shop Front (2).JPG" as "shop-front-2". A name in another script is numbered.
export function nameFor(file, taken) {
  const base = file.replace(/\.[^.]*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30).replace(/-$/, '') || 'picture';
  let name = base;
  for (let i = 2; taken.includes(name); i++) name = `${base}-${i}`;
  return name;
}

// Reads, shrinks and stores a picture. Drawing it again also removes what a
// phone writes into photos, such as the place.
export async function storePicture(project, file) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  try {
    img.src = url;
    await img.decode();
    const [w0, h0] = [img.naturalWidth || 1024, img.naturalHeight || 1024];
    const vector = file.type === 'image/svg+xml';
    const k = (vector ? 1024 : Math.min(MOST, Math.max(w0, h0))) / Math.max(w0, h0);
    const [w, h] = [Math.max(1, Math.round(w0 * k)), Math.max(1, Math.round(h0 * k))];
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);
    // Only PNG keeps see-through parts and sharp text.
    const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
    const blob = await new Promise((done) => canvas.toBlob(done, type, 0.92));
    if (!blob) throw new Error('empty');
    const bitmap = await createImageBitmap(canvas);
    const clip = crypto.randomUUID();
    await putClip(project, clip, blob).catch((e) => { throw Object.assign(new Error(`The picture could not be saved. ${e.message}`), { told: true }); });
    bitmaps.set(clip, bitmap);
    return { clip, w, h };
  } catch (e) {
    throw e.told ? e : new Error(`"${file.name}" cannot be opened here. Use a JPG, PNG or WebP picture.`);
  } finally { URL.revokeObjectURL(url); }
}
