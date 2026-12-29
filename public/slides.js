// Pictures of the scenes, for a post that people swipe through. No video is made.
import { SHAPES, shapeOf } from './look.js';
import { drawFrame } from './render.js';
import { TOGETHER, screensOf } from './pictures.js';

// These show their steps one after the other in the same place, so each step is
// a picture. `first`: something is there before the first step.
const APART = { talk: { first: true }, picture: { first: true }, dialogue: {}, recap: {} };

// The moments to draw: [{ entry, t }].
export function slidesOf({ entries }) {
  return entries.flatMap((e) => {
    const still = { ...e, opening: false, cover: true, captions: [], before: undefined, loop: undefined };
    const v = e.scene.visual;
    const end = { entry: still, t: e.dur - 0.5 };
    if (['quiz', 'spin', 'blank'].includes(v.type) && v.waits && e.cues.length) {
      // The question first. The answer is on the next picture.
      return [{ entry: still, t: e.cues.at(-1) - 0.05 }, { entry: { ...still, cover: false }, t: end.t }];
    }
    if (v.type === 'picture' && TOGETHER.includes(v.mode)) { // one for each screen that it scrolls to
      return [...screensOf(v).slice(1).map(([first]) => ({ entry: still, t: Math.max(0, e.cues[first - 1] - 0.05) })), end];
    }
    const kind = APART[v.type];
    if (!kind) return [end];
    const cues = e.cues.slice(kind.first ? 0 : 1);
    return [...cues.map((at) => ({ entry: still, t: Math.max(0, at - 0.05) })), end];
  });
}

export async function slidePictures(timeline, look, onProgress = () => {}) {
  const { w, h } = SHAPES[shapeOf(look)];
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext('2d', { alpha: false });
  const out = [];
  const list = slidesOf(timeline);
  for (const { entry, t } of list) {
    drawFrame(ctx, entry, t, look);
    out.push(await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.95 }));
    onProgress(out.length, list.length);
  }
  return out;
}

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
export function crc32(bytes) {
  let c = ~0;
  for (const b of bytes) c = TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}

// A ZIP file with these files: [{ name, bytes }]. JPEG pictures do not get
// smaller, so they are stored as they are. Names have only English letters.
export function zip(files) {
  const parts = [];
  const list = [];
  let at = 0;
  const record = (size, fields) => {
    const view = new DataView(new ArrayBuffer(size));
    for (const [offset, value, long] of fields) if (long) view.setUint32(offset, value, true); else view.setUint16(offset, value, true);
    return new Uint8Array(view.buffer);
  };
  const DAY = 0x5c21; // a fixed date, the ZIP format needs one
  for (const { name, bytes } of files) {
    const label = new TextEncoder().encode(name);
    const crc = crc32(bytes);
    parts.push(record(30, [[0, 0x04034b50, 1], [4, 20], [12, DAY], [14, crc, 1], [18, bytes.length, 1], [22, bytes.length, 1], [26, label.length]]), label, bytes);
    list.push(record(46, [[0, 0x02014b50, 1], [4, 20], [6, 20], [14, DAY], [16, crc, 1], [20, bytes.length, 1], [24, bytes.length, 1], [28, label.length], [42, at, 1]]), label);
    at += 30 + label.length + bytes.length;
  }
  const size = list.reduce((sum, b) => sum + b.length, 0);
  const end = record(22, [[0, 0x06054b50, 1], [8, files.length], [10, files.length], [12, size, 1], [16, at, 1]]);
  return new Blob([...parts, ...list, end], { type: 'application/zip' });
}
