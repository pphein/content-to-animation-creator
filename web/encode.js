// Makes the MP4 in the browser: the pictures with the browser's own encoder, the
// sound too, or with an add-on where the browser has no AAC encoder.
import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, Quality, canEncodeAudio, canEncodeVideo } from 'mediabunny';
import { SHAPES, shapeOf } from './look.js';
import { drawCover, drawFrame } from './render.js';
import { sceneAt } from './timeline.js';
import { mixAll } from './audio.js';
import { level } from './loudness.js';

const FPS = 30;
const VIDEO = { codec: 'avc', quality: new Quality('high') };
const AUDIO = { codec: 'aac', bitrate: 192000 };

// { video, audio }: whether this browser can do it. audio is 'built in' or 'add-on'.
let checked;
export const check = () => (checked ??= (async () => {
  if (!('VideoEncoder' in globalThis)) return { video: false, audio: 'add-on' };
  const can = (w, h) => canEncodeVideo('avc', { width: w, height: h, frameRate: FPS, quality: VIDEO.quality }).catch(() => false);
  const [tall, wide, aac] = await Promise.all([can(1080, 1920), can(1920, 1080), canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000, bitrate: AUDIO.bitrate }).catch(() => false)]);
  return { video: tall && wide, audio: aac ? 'built in' : 'add-on' };
})());

// Resolves with the MP4 as a Blob.
export async function makeVideo({ timeline, sound, look, name, onProgress, signal }) {
  const able = await check();
  if (!able.video) throw new Error('This browser cannot make MP4 videos. Try a new version of Chrome or Edge.');
  if (able.audio === 'add-on') (await import('mediabunny-aac')).registerAacEncoder();
  const { w, h } = SHAPES[shapeOf(look)];
  const canvas = new OffscreenCanvas(w, h);
  const ctx = canvas.getContext('2d', { alpha: false });
  drawCover(ctx, timeline.entries[0], look);
  const cover = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.9 });

  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, VIDEO);
  const audio = new AudioBufferSource(AUDIO);
  output.addVideoTrack(video, { frameRate: FPS });
  output.addAudioTrack(audio);
  output.setMetadataTags({ title: name, images: [{ data: new Uint8Array(await cover.arrayBuffer()), mimeType: 'image/jpeg', kind: 'coverFront' }] });
  try {
    const mix = await level(await mixAll(timeline, sound));
    await output.start();
    const heard = audio.add(mix).then(() => audio.close());
    heard.catch(() => {}); // reported below
    const frames = Math.ceil(timeline.total * FPS);
    for (let f = 0; f < frames; f++) {
      signal?.throwIfAborted();
      const t = f / FPS;
      const e = timeline.entries[sceneAt(timeline, t)];
      drawFrame(ctx, e, t - e.start, look);
      await video.add(t, 1 / FPS); // waits when the encoder is busy
      if (f % 6 === 0) {
        onProgress?.(f / frames);
        await new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); }); // lets the page draw
      }
    }
    video.close();
    await heard;
    await output.finalize();
    onProgress?.(1);
    return new Blob([output.target.buffer], { type: 'video/mp4' });
  } catch (e) {
    await output.cancel().catch(() => {});
    throw e;
  }
}
