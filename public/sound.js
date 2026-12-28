// Background music and effects, generated here so they are free to publish.
export const RATE = 48000;
export const MUSIC = { none: 'None', calm: 'Calm', focus: 'Focus (soft beat)', upbeat: 'Upbeat', file: 'My own file' };
export const DEFAULTS = {
  voice: 'my-MM-NilarNeural', rate: '+0%', pitch: '+0Hz', music: 'calm', volume: 50, clip: null, clipName: '', effects: true,
  tone: null, // { color, pitch } for new recordings, see tone.js
  beat: false, // scenes change on the beat of the music
  sync: false, // make automatic voices again when their script changes
};

const hz = (note) => 440 * 2 ** ((note - 69) / 12);

// Repeatable randomness, so a track sounds the same every time.
export const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function noise(c, seconds) {
  const b = c.createBuffer(1, Math.ceil(seconds * RATE), RATE);
  const r = random(7);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1;
  return b;
}

function kit(c, out) {
  const hiss = noise(c, 1);
  const chain = (at, len, gain, attack, filter, pan = 0) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(gain * 0.001, at + len);
    const p = c.createStereoPanner();
    p.pan.value = pan;
    let input = g;
    if (filter) {
      const f = c.createBiquadFilter();
      Object.assign(f, { type: filter[0] });
      f.frequency.value = filter[1];
      f.connect(g);
      input = f;
    }
    g.connect(p).connect(out);
    return input;
  };
  const osc = (type, f, at, len, to, detune = 0) => {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, at);
    o.detune.value = detune;
    o.connect(to);
    o.start(at);
    o.stop(at + len);
    return o;
  };
  return {
    pad(notes, at, len) {
      const g = c.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.05, at + len * 0.35);
      g.gain.setValueAtTime(0.05, at + len * 0.75);
      g.gain.linearRampToValueAtTime(0, at + len * 1.35);
      const f = c.createBiquadFilter();
      f.frequency.value = 1100;
      f.connect(g).connect(out);
      for (const n of notes) for (const d of [-6, 5]) osc('triangle', hz(n), at, len * 1.35, f, d);
    },
    pluck(note, at, gain = 0.1, len = 1.4, pan = 0) {
      osc('sine', hz(note), at, len, chain(at, len, gain, 0.008, null, pan));
      osc('triangle', hz(note + 12), at, len, chain(at, len * 0.4, gain * 0.25, 0.005, null, pan));
    },
    bass(note, at, len, gain = 0.2) { osc('triangle', hz(note), at, len, chain(at, len, gain, 0.015, ['lowpass', 420])); },
    kick(at, gain = 0.4) {
      const o = osc('sine', 120, at, 0.3, chain(at, 0.3, gain, 0.004));
      o.frequency.exponentialRampToValueAtTime(45, at + 0.12);
    },
    hit(at, len, gain, type, freq, pan) {
      const s = c.createBufferSource();
      s.buffer = hiss;
      s.connect(chain(at, len, gain, 0.003, [type, freq], pan));
      s.start(at, 0, len);
    },
  };
}

const TRACKS = {
  calm: {
    bpm: 66, chords: [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 55, 59, 62, 69]],
    bar(k, chord, at, beat, r) {
      k.pad(chord.slice(1), at, beat * 4);
      k.bass(chord[0], at, beat * 3.6, 0.13);
      for (let i = 0; i < 8; i++) if (r() < 0.42) k.pluck([72, 74, 76, 79, 81, 84][Math.floor(r() * 6)], at + i * beat / 2, 0.05, 2, r() - 0.5);
    },
  },
  focus: {
    bpm: 80, chords: [[38, 53, 57, 60, 64], [43, 53, 57, 59, 64], [36, 52, 55, 59, 62], [45, 55, 57, 60, 64]],
    bar(k, chord, at, beat, r) {
      for (const b of [0, 2.5]) for (const n of chord.slice(1)) k.pluck(n, at + b * beat + r() * 0.02, b ? 0.05 : 0.075, 2.2, (n % 5 - 2) / 6);
      k.bass(chord[0], at, beat * 1.8, 0.24);
      k.bass(chord[0], at + beat * 2.5, beat * 1.2, 0.18);
      k.kick(at, 0.3);
      k.kick(at + beat * 2.5, 0.24);
      for (const b of [1, 3]) k.hit(at + b * beat, 0.16, 0.07, 'bandpass', 1800, 0.05);
      for (let i = 0; i < 8; i++) k.hit(at + (i + (i % 2 ? 0.12 : 0)) * beat / 2, 0.05, i % 2 ? 0.035 : 0.02, 'highpass', 7000, 0.25);
    },
  },
  upbeat: {
    bpm: 112, chords: [[36, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 60, 65, 69, 72]],
    bar(k, chord, at, beat, r, n) {
      const order = n % 2 ? [1, 3, 2, 4, 3, 2, 4, 3] : [1, 2, 3, 4, 3, 4, 2, 3];
      order.forEach((q, i) => k.pluck(chord[q] + 12, at + i * beat / 2, i % 2 ? 0.055 : 0.08, 0.5, i % 2 ? 0.3 : -0.3));
      for (let i = 0; i < 8; i++) k.bass(chord[0], at + i * beat / 2, beat * 0.45, i % 2 ? 0.12 : 0.2);
      for (let i = 0; i < 4; i++) { k.kick(at + i * beat, 0.3); k.hit(at + (i + 0.5) * beat, 0.05, 0.04, 'highpass', 8000, 0.2); }
      for (const b of [1, 3]) k.hit(at + b * beat, 0.14, 0.11, 'bandpass', 1500, 0);
    },
  },
};

export const rms = (buffer) => {
  let sum = 0;
  const d = buffer.getChannelData(0);
  for (let i = 0; i < d.length; i++) sum += d[i] * d[i];
  return Math.sqrt(sum / d.length);
};

// The beat of the music that is made here. See beat.js.
export const beatOf = (name) => (TRACKS[name] ? { period: 60 / TRACKS[name].bpm, phase: 0, loop: (32 * 60) / TRACKS[name].bpm } : null);

const tracks = new Map();
export function track(name) {
  if (!tracks.has(name)) tracks.set(name, renderTrack(TRACKS[name]));
  return tracks.get(name);
}

async function renderTrack({ bpm, chords, bar }) {
  const beat = 60 / bpm;
  const bars = 8;
  const len = Math.round(bars * 4 * beat * RATE);
  // Notes ring past the end of the loop. That tail is added to the start,
  // which makes the loop seamless.
  const c = new OfflineAudioContext(2, len + RATE * 4, RATE);
  const k = kit(c, c.destination);
  const r = random(bpm);
  for (let i = 0; i < bars; i++) bar(k, chords[i % chords.length], i * 4 * beat, beat, r, i);
  const full = await c.startRendering();
  const loop = new AudioBuffer({ numberOfChannels: 2, length: len, sampleRate: RATE });
  for (const ch of [0, 1]) {
    const data = full.getChannelData(ch);
    const out = data.slice(0, len);
    for (let i = len; i < data.length; i++) out[i - len] += data[i];
    loop.copyToChannel(out, ch);
  }
  return loop;
}

let effects;
export const effectSounds = () => (effects ??= (async () => {
  const make = async (len, fn) => {
    const c = new OfflineAudioContext(1, len * RATE, RATE);
    fn(c);
    return c.startRendering();
  };
  return {
    pop: await make(0.16, (c) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.setValueAtTime(480, 0);
      o.frequency.exponentialRampToValueAtTime(900, 0.06);
      g.gain.setValueAtTime(0, 0);
      g.gain.linearRampToValueAtTime(0.14, 0.006);
      g.gain.exponentialRampToValueAtTime(0.0002, 0.15);
      o.connect(g).connect(c.destination);
      o.start();
    }),
    whoosh: await make(0.45, (c) => {
      const s = c.createBufferSource();
      s.buffer = noise(c, 0.45);
      const f = c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(400, 0);
      f.frequency.exponentialRampToValueAtTime(2600, 0.3);
      const g = c.createGain();
      g.gain.setValueAtTime(0, 0);
      g.gain.linearRampToValueAtTime(0.13, 0.2);
      g.gain.linearRampToValueAtTime(0, 0.44);
      s.connect(f).connect(g).connect(c.destination);
      s.start();
    }),
  };
})());

// Music level over time: lower while someone speaks, with a fade at both ends.
export const STEP = 0.05;
export function musicLevels(speech, from, total, level, loop) { // `loop`: the video starts again at once
  const joined = [];
  for (const [a, b] of speech) {
    if (joined.length && a - joined.at(-1)[1] < 1.5) joined.at(-1)[1] = b;
    else joined.push([a, b]);
  }
  const n = Math.max(2, Math.ceil((total - from) / STEP) + 1);
  return Float32Array.from({ length: n }, (_, i) => {
    const t = from + i * STEP;
    let duck = 0;
    for (const [a, b] of joined) duck = Math.max(duck, Math.min(1, Math.max(0, 1 - Math.max(a - t, (t - b) / 2) / 0.4)));
    const fade = Math.min(1, t / (loop ? 0.1 : 0.8), Math.max(0, (total - t) / (loop ? 0.1 : 1.5)));
    return level * fade * (1 - 0.55 * duck);
  });
}
