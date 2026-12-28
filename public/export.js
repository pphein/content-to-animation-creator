// Renders every frame here and streams it to ffmpeg through the local server.
import { SHAPES, shapeOf } from './look.js';
import { drawCover, drawFrame } from './render.js';
import { sceneAt } from './timeline.js';
import { mixToWav } from './audio.js';

const FPS = 30;

async function send(url, body, signal) {
  const res = await fetch(url, { method: 'POST', body, signal });
  if (!res.ok) throw new Error(await res.text());
  return res;
}
const post = async (url, body) => (await send(url, body)).json();

const picture = (canvas) => canvas.convertToBlob({ type: 'image/jpeg', quality: 0.95 });

// Turns one frame at a time into a JPEG, away from the page. See jpeg-worker.js.
function frameMaker() {
  const worker = new Worker(new URL('./jpeg-worker.js', import.meta.url));
  return {
    make: (canvas) => new Promise((done, fail) => {
      worker.onmessage = ({ data }) => (data.blob ? done(data.blob) : fail(new Error(`A frame could not be made. ${data.error}`)));
      worker.onerror = () => fail(new Error('A frame could not be made. Reload the page and try again.'));
      const image = canvas.transferToImageBitmap();
      worker.postMessage(image, [image]);
    }),
    end: () => worker.terminate(),
  };
}

// The thumbnail: the first scene with everything in it, as a JPEG Blob.
export function coverOf(timeline, look) {
  const { w, h } = SHAPES[shapeOf(look)];
  const canvas = new OffscreenCanvas(w, h);
  drawCover(canvas.getContext('2d', { alpha: false }), timeline.entries[0], look);
  return picture(canvas);
}

// Resolves with { video, file }: the MP4 as a Blob, and a name for it.
export async function exportVideo({ timeline, sound, look, name, onProgress, signal }) {
  const { w, h } = SHAPES[shapeOf(look)];
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext('2d', { alpha: false });
  const wav = await mixToWav(timeline, sound);
  const cover = await coverOf(timeline, look);
  const query = new URLSearchParams({ name, fps: FPS, cover: cover.size });
  const { id } = await post(`/api/export?${query}`, new Blob([cover, wav])); // the cover, then the sound
  const frames = Math.ceil(timeline.total * FPS);
  // Closing the tab ends the work on the server too.
  const leave = () => navigator.sendBeacon(`/api/export/${id}/cancel`);
  addEventListener('pagehide', leave);
  const frame = frameMaker();
  let sending = Promise.resolve(); // the next frame is drawn while this one uploads
  try {
    for (let f = 0; f < frames; f++) {
      signal.throwIfAborted();
      const t = f / FPS;
      const e = timeline.entries[sceneAt(timeline, t)];
      drawFrame(ctx, e, t - e.start, look);
      const image = await frame.make(canvas);
      await sending;
      sending = post(`/api/export/${id}/frame`, image);
      sending.catch(() => {}); // rethrown by the await above
      onProgress((f + 1) / frames);
    }
    await sending;
    const res = await send(`/api/export/${id}/finish`, null, signal);
    if (res.headers.get('content-type') !== 'video/mp4') throw new Error('The app was updated. Stop it, run npm start again, and reload this page.');
    return { video: await res.blob(), file: decodeURIComponent(res.headers.get('x-file-name')) };
  } catch (e) {
    await post(`/api/export/${id}/cancel`).catch(() => {});
    throw e;
  } finally {
    frame.end();
    removeEventListener('pagehide', leave);
  }
}
