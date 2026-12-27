// Voice clips: recording, playback and mixing. Uses one clock for sound and picture.
import { LEAD } from './timeline.js';
import { RATE, STEP, effectSounds, musicLevels, rms, track } from './sound.js';

let ctx;
const context = () => (ctx ??= new AudioContext({ sampleRate: RATE }));
const buffers = new Map();
let playing = [];

export const decode = (bytes) => context().decodeAudioData(bytes);
export const remember = (clip, buffer) => buffers.set(clip, buffer);

export async function load(project, clip) {
  if (!buffers.has(clip)) {
    const res = await fetch(`/api/projects/${project}/audio/${clip}`);
    if (!res.ok) throw new Error('A voice recording is missing from the project folder.');
    buffers.set(clip, await decode(await res.arrayBuffer()));
  }
  return buffers.get(clip);
}

const musicKey = (sound) => (sound.music === 'file' ? sound.clip : sound.music);

export async function loadAll(project, entries, { effects, music, clip }) {
  await Promise.all([
    ...entries.filter((e) => e.take).map((e) => load(project, e.take.clip)),
    effects && effectSounds().then((s) => { fx = s; }),
    music === 'file' ? clip && load(project, clip)
      : music !== 'none' && track(music).then((b) => buffers.set(music, b)),
  ]);
}

let fx;
const gains = new Map();
// Brings every clip to the same loudness, whatever microphone or file it came from.
function leveled(key, target) {
  if (!gains.has(key)) gains.set(key, Math.min(8, target / Math.max(rms(buffers.get(key)), 1e-4)));
  return gains.get(key);
}

function schedule(c, { entries, total }, sound, from, base) {
  const nodes = [];
  const add = (buffer, at, gain) => {
    const skip = Math.max(0, from - at);
    if (skip >= buffer.duration) return;
    const node = c.createBufferSource();
    const g = c.createGain();
    g.gain.value = gain;
    node.buffer = buffer;
    node.connect(g).connect(c.destination);
    node.start(base + Math.max(0, at - from), skip);
    nodes.push(node);
  };
  const speech = [];
  entries.forEach((e, i) => {
    if (e.take) {
      add(buffers.get(e.take.clip), e.start + LEAD, leveled(e.take.clip, 0.11));
      speech.push([e.start + LEAD, e.start + LEAD + e.voice]);
    }
    if (!sound.effects) return;
    if (i) add(fx.whoosh, e.start - 0.2, 1);
    if (e.scene.visual.type !== 'talk') for (const q of e.cues) if (e.start + q >= from) add(fx.pop, e.start + q, 1);
  });
  const music = buffers.get(musicKey(sound));
  if (music && sound.volume > 0 && total - from > 0.1) {
    const node = c.createBufferSource();
    const g = c.createGain();
    node.buffer = music;
    node.loop = true;
    const levels = musicLevels(speech, from, total, leveled(musicKey(sound), 0.12) * (sound.volume / 100) ** 2);
    g.gain.value = 0;
    g.gain.setValueCurveAtTime(levels, base, (levels.length - 1) * STEP);
    node.connect(g).connect(c.destination);
    node.start(base, from % music.duration);
    node.stop(base + total - from);
    nodes.push(node);
  }
  return nodes;
}

// Returns a function giving the current video time.
export async function play(timeline, sound, from) {
  const c = context();
  await c.resume();
  const base = c.currentTime + 0.05;
  playing = schedule(c, timeline, sound, from, base);
  return () => from + Math.max(0, c.currentTime - base);
}

export async function playOnce(bytes) {
  const c = context();
  await c.resume();
  stop();
  const node = c.createBufferSource();
  node.buffer = await decode(bytes);
  node.connect(c.destination);
  node.start();
  playing = [node];
}

export function stop() {
  playing.forEach((n) => n.stop());
  playing = [];
}

// All sound of the video as one AudioBuffer.
export function mixAll(timeline, sound) {
  const off = new OfflineAudioContext(2, Math.ceil(timeline.total * RATE), RATE);
  schedule(off, timeline, sound, 0, 0);
  return off.startRendering();
}

export async function mixToWav(timeline, sound) {
  const mix = await mixAll(timeline, sound);
  return wav([mix.getChannelData(0), mix.getChannelData(1)], RATE);
}

export function wav(channels, rate) {
  const n = channels.length;
  const size = channels[0].length * n * 2;
  const out = new DataView(new ArrayBuffer(44 + size));
  const str = (at, s) => [...s].forEach((ch, i) => out.setUint8(at + i, ch.charCodeAt(0)));
  str(0, 'RIFF'); out.setUint32(4, 36 + size, true); str(8, 'WAVEfmt ');
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, n, true);
  out.setUint32(24, rate, true); out.setUint32(28, rate * n * 2, true); out.setUint16(32, n * 2, true); out.setUint16(34, 16, true);
  str(36, 'data'); out.setUint32(40, size, true);
  let at = 44;
  for (let i = 0; i < channels[0].length; i++) {
    for (const c of channels) { out.setInt16(at, Math.max(-1, Math.min(1, c[i])) * 32767, true); at += 2; }
  }
  return out.buffer;
}

export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true },
  });
  const rec = new MediaRecorder(stream, { audioBitsPerSecond: 128000 });
  const parts = [];
  rec.ondataavailable = (e) => parts.push(e.data);
  const started = new Promise((r) => { rec.onstart = r; });
  rec.start();
  await started;
  const t0 = performance.now();
  return {
    elapsed: () => (performance.now() - t0) / 1000,
    stop: () => new Promise((resolve) => {
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        resolve(new Blob(parts, { type: rec.mimeType }));
      };
      rec.stop();
    }),
  };
}
