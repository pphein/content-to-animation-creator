// The user's own pictures: photos, screenshots and the logo. A project keeps
// `images`: { name: { clip, w, h } }, and `look.logo`: { clip, w, h }. The files
// are stored beside the voice clips. A script uses the names in ```picture blocks.
import { badgeFor, teamKey } from './football-clubs.js';
import { getClip, putClip } from './store.js';

const MOST = 2160; // the longer side in pixels, enough to fill a video
export const PICTURE_MODES = {
  carousel: 'Slides from one picture to the next', still: 'No slow zoom, for screenshots', full: 'Fills the whole screen, behind the heading', polaroid: 'Photos with a white frame fall on a pile',
  grid: 'All pictures in rows, the same size', gallery: 'One large picture, with small ones below', mosaic: 'The first picture large, the others around it',
  circle: 'Round photos with names, for people', list: 'A photo and its text in each row', compare: 'Before and after, side by side',
  'zoom-in': 'Moves closer, to the middle', 'zoom-out': 'Starts close, then shows everything', pan: 'Moves slowly from left to right',
  phone: 'A screenshot in a phone', browser: 'A screenshot in a browser window',
};
// In these the pictures stay on the screen together. Each step adds one.
export const TOGETHER = ['polaroid', 'grid', 'mosaic', 'circle', 'list', 'compare'];
// With more pictures than this, the video scrolls down to the next ones.
const SCREENFUL = { grid: 9, mosaic: 5, circle: 9, list: 5 };
// The pictures of each screen: [[first, how many], ...], about the same number on each.
export function screensOf({ mode, items }) {
  const count = Math.max(1, Math.ceil(items.length / (SCREENFUL[mode] ?? Infinity)));
  const out = [];
  for (let first = 0, i = 0; i < count; i++) {
    const many = Math.ceil((items.length - first) / (count - i));
    out.push([first, many]);
    first += many;
  }
  return out;
}
const NAME = /^([a-z0-9][a-z0-9-]*)\s*(?:[:：]\s*(.*))?$/i;

export function pictureVisual(lines, info, clean) {
  const warnings = [];
  const asked = info.trim().toLowerCase().replace(/^zoom[\s-]*(in|out)$/, 'zoom-$1'); // also "zoom in"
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
  if (mode === 'compare' && items.length !== 2 && items.length) warnings.push('compare needs two pictures: before, then after.');
  if (mode === 'compare') items.splice(2);
  if (!SCREENFUL[mode] && mode !== 'gallery' && items.length > 6) warnings.push('More than 6 pictures in one scene go by fast.');
  return [{ type: 'picture', mode, items, warnings }];
}

// Puts photos into the recap block around the caret: "January: The start | shop".
// The line of the caret is first, then the lines without a photo, then new lines.
// Returns the change { from, to, insert, caret }, or null outside a recap.
export function photosInRecap(text, caret, names) {
  const lines = text.split('\n');
  const row = text.slice(0, caret).split('\n').length - 1;
  let open = -1; // the line that starts the block around the caret
  for (let i = 0; i <= row; i++) {
    const fence = /^\s*`{3,}\s*([a-z]*)/i.exec(lines[i]);
    if (fence) open = open < 0 ? i : i === row ? open : -1;
  }
  if (open < 0 || !/^\s*`{3,}\s*recap\s*$/i.test(lines[open])) return null;
  let end = lines.findIndex((l, i) => i > open && /^\s*`{3,}\s*$/.test(l));
  if (end < 0) end = Math.max(open, lines.findLastIndex((l, i) => i > open && l.trim())) + 1; // still being written
  const body = lines.slice(open + 1, end);
  const page = (l) => l.trim() && !/^\s*title\s*[:：]/i.test(l);
  const free = (l) => page(l) && !/\|\s*[^|\s]/.test(l);
  const here = row - open - 1;
  const order = [...body.keys()].filter((i) => free(body[i])).sort((a, b) => (a < here) - (b < here) || a - b);
  if (names.length === 1 && body[here] !== undefined && page(body[here]) && !free(body[here])) order.unshift(here); // another photo for this line
  let last = 0;
  for (const name of names) {
    const i = order.shift();
    if (i === undefined) last = body.push(`${name}: | ${name}`) - 1;
    else {
      const words = body[i].replace(/\s*\|.*$/, '').trimEnd();
      body[i] = `${words}${/[:：]/.test(words.replace(/^\s*:[a-z0-9-]+:/i, '')) ? '' : ':'} | ${name}`;
      last = i;
    }
  }
  const from = lines.slice(0, open + 1).join('\n').length + 1;
  const old = lines.slice(open + 1, end).join('\n');
  const next = body.findIndex((l, i) => i > last && free(l)); // the next photo goes there
  const at = next < 0 ? last : next;
  const fresh = from > text.length; // nothing below the first line yet
  const insert = body.join('\n') + (end > open + 1 || end >= lines.length ? '' : '\n');
  return { from: Math.min(from, text.length), to: Math.min(from + old.length, text.length), insert: (fresh ? '\n' : '') + insert, caret: from + body.slice(0, at + 1).join('\n').length };
}

// The same for a chat: "Me: photo: bag" goes below the message of the caret, from the
// same person, or behind a name that has no message yet.
export function photosInChat(text, caret, names) {
  const start = text.lastIndexOf('\n', caret - 1) + 1;
  const end = (text.indexOf('\n', caret) + 1 || text.length + 1) - 1;
  const fences = [...text.slice(0, end).matchAll(/^[^\S\n]*`{3,}[^\S\n]*(.*)$/gm)];
  if (!(fences.length % 2) || !/^chat\b/i.test(fences.at(-1)[1])) return null;
  const line = text.slice(start, end);
  const own = /^\s*(?!`)(?!(?:title|style|status|time|photo)\s*[:：])([^:：]{1,30}?)\s*[:：]\s*(photo\s*[:：])?\s*(.*)$/i.exec(line);
  const who = own?.[1] ?? 'Me';
  const rows = names.map((name) => `${who}: photo: ${name}`).join('\n');
  const empty = !line.trim() || (own && !own[3]);
  return empty ? { from: start, to: end, insert: rows, caret: start + rows.length } : { from: end, to: end, insert: `\n${rows}`, caret: end + 1 + rows.length };
}

// ---- what can be drawn now ----

const bitmaps = new Map(); // clip: ImageBitmap
let named = {}; // the pictures of the open project

export const usePictures = (images) => { named = images ?? {}; };
export const pictureNames = () => Object.keys(named);
export const bitmapOf = (clip) => bitmaps.get(clip);
// The picture that the user added as the badge of a team, or undefined. The last one counts.
export function badgeOf(team) {
  const key = teamKey(team);
  const name = key && Object.keys(named).findLast((n) => badgeFor(n) === key);
  return name ? bitmaps.get(named[name].clip) : undefined;
}
let samples = null;
export const pictureNamed = (name) => (Object.hasOwn(named, name) ? bitmaps.get(named[name].clip) : samples?.(name));
// The format guide shows examples of pictures that nobody added: `find` gives one by its name.
export function withSamples(find, draw) {
  samples = find;
  try { return draw(); } finally { samples = null; }
}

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
