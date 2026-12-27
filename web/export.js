// Export for the web version. Same functions as public/export.js.
import { SHAPES, shapeOf } from './look.js';
import { drawCover } from './render.js';
import { makeVideo } from './encode.js';

export function coverOf(timeline, look) {
  const { w, h } = SHAPES[shapeOf(look)];
  const canvas = new OffscreenCanvas(w, h);
  drawCover(canvas.getContext('2d', { alpha: false }), timeline.entries[0], look);
  return canvas.convertToBlob({ type: 'image/jpeg', quality: 0.95 });
}

export async function exportVideo({ name, ...rest }) {
  const awake = await navigator.wakeLock?.request('screen').catch(() => null); // keeps a phone on
  try {
    const video = await makeVideo({ ...rest, name });
    const stamp = new Date().toLocaleString('sv').replace(/[: ]/g, '-');
    const safe = name.replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'video';
    return { video, file: `${safe}-${stamp}.mp4` };
  } finally {
    awake?.release();
  }
}
