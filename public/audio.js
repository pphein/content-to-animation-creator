// Voice clips: recording, playback and mixing. Uses one clock for sound and picture.
import { LEAD, animalsIn } from './timeline.js';
import { animalBuffer } from './animal-sounds.js';
import { getClip } from './store.js';
import { changeTone, toneOf } from './tone.js';
import { findBeat } from './beat.js';
import { RATE, STEP, beatOf, effectSounds, musicLevels, rms, track } from './sound.js';

let ctx;
const context = () => (ctx ??= new AudioContext({ sampleRate: RATE }));
const buffers = new Map();
let playing = [];

export const decode = (bytes) => context().decodeAudioData(bytes);
export const remember = (clip, buffer) => buffers.set(clip, buffer);

export async function load(project, clip) {
  if (!buffers.has(clip)) {
    buffers.set(clip, await decode(await getClip(project, clip)));
  }
  return buffers.get(clip);
}

// Voices with another color or tone: only the last one of every clip is kept.
const toned = new Map(); // clip → { key, work, buffer }
const toneKey = (take, tone) => `${take.clip}|${tone.color}|${tone.pitch}`;

export async function loadTake(project, take) {
  const original = await load(project, take.clip);
  const tone = toneOf(take);
  if (!tone) return original;
  const key = toneKey(take, tone);
  let made = toned.get(take.clip);
  if (made?.key !== key) {
    made = { key };
    toned.set(take.clip, made);
    made.work = changeTone(original, tone).then((buffer) => { made.buffer = buffer; });
    made.work.catch(() => { if (toned.get(take.clip) === made) toned.delete(take.clip); });
  }
  await made.work;
  return made.buffer;
}

const musicKey = (sound) => (sound.music === 'file' ? sound.clip : sound.music);

export async function loadAll(project, entries, { effects, music, clip }) {
  await Promise.all([
    ...entries.filter((e) => e.take).map((e) => loadTake(project, e.take)),
    effects && effectSounds().then((s) => { fx = s; }),
    music === 'file' ? clip && load(project, clip)
      : music !== 'none' && track(music).then((b) => buffers.set(music, b)),
  ]);
}

// The beat of the chosen music, or null when it has none that is clear.
const beats = new Map();
export async function musicBeat(project, { music, clip }) {
  if (music !== 'file') return beatOf(music);
  if (!clip) return null;
  if (!beats.has(clip)) beats.set(clip, findBeat(await load(project, clip)));
  return beats.get(clip);
}

let fx;
const gains = new Map();
// Brings every clip to the same loudness, whatever microphone or file it came from.
function leveled(key, target, buffer = buffers.get(key)) {
  if (!gains.has(key)) gains.set(key, Math.min(8, target / Math.max(rms(buffer), 1e-4)));
  return gains.get(key);
}

function schedule(c, { entries, total, loop }, sound, from, base) {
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
      const tone = toneOf(e.take);
      const key = tone ? toneKey(e.take, tone) : e.take.clip;
      const voice = tone ? toned.get(e.take.clip).buffer : buffers.get(key);
      add(voice, e.start + LEAD, leveled(key, 0.11, voice));
      speech.push([e.start + LEAD, e.start + LEAD + e.voice]);
    }
    // Someone asked for these in the script, so they do not depend on Sound effects.
    for (const { name, at } of animalsIn(e)) add(animalBuffer(name), e.start + at, 1);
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
    const levels = musicLevels(speech, from, total, leveled(musicKey(sound), 0.12) * (sound.volume / 100) ** 2, loop);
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

// Plays one voice by itself, as loud as in the video. `onEnd` runs when it ends or is stopped.
export async function hearTake(project, take, onEnd) {
  const buffer = await loadTake(project, take);
  const c = context();
  await c.resume();
  stop();
  const tone = toneOf(take);
  const node = new AudioBufferSourceNode(c, { buffer });
  node.connect(new GainNode(c, { gain: leveled(tone ? toneKey(take, tone) : take.clip, 0.11, buffer) })).connect(c.destination);
  node.onended = onEnd;
  node.start();
  playing = [node];
}

// One animal by itself, to choose a sound.
export async function hearAnimal(name) {
  const c = context();
  await c.resume();
  stop();
  const node = new AudioBufferSourceNode(c, { buffer: animalBuffer(name) });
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
