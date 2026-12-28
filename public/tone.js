// Changes the color and tone of a recorded or uploaded voice. The recording is
// kept as it is: the changed sound is made again from it when it is needed.
import { random } from './sound.js';

export const TONE = { min: -6, max: 6 }; // in semitones
const DB = (type, frequency, gain, Q = 0.9) => ({ type, frequency, gain, Q });

// A chain of filters, then an effect if there is one.
export const COLORS = {
  natural: { name: 'Natural (no change)' },
  warm: { name: 'Warm', filters: [DB('lowshelf', 240, 5), DB('highshelf', 5000, -5)] },
  bright: { name: 'Bright', filters: [DB('lowshelf', 200, -3), DB('highshelf', 3500, 7)] },
  clear: { name: 'Clear', filters: [DB('highpass', 90, 0), DB('peaking', 320, -5), DB('peaking', 3200, 6)], press: 3 },
  radio: { name: 'Radio host', filters: [DB('highpass', 60, 0), DB('lowshelf', 160, 7), DB('peaking', 400, -4), DB('peaking', 4200, 5)], press: 6 },
  soft: { name: 'Soft', filters: [DB('peaking', 220, 3), DB('highshelf', 3000, -9)] },
  phone: { name: 'Phone call', filters: [DB('highpass', 450, 0), DB('highpass', 450, 0), DB('lowpass', 3000, 0), DB('lowpass', 3000, 0), DB('peaking', 1500, 5)], press: 8 },
  echo: { name: 'Echo', effect: 'echo', tail: 0.9 },
  hall: { name: 'Big hall', effect: 'hall', tail: 1.4 },
  robot: { name: 'Robot', filters: [DB('highpass', 140, 0)], effect: 'robot' },
};

// What a take asks for, as { color, pitch }, or null when nothing changes.
export function toneOf(take) {
  if (!take || take.auto || !take.tone) return null;
  const color = Object.hasOwn(COLORS, take.tone.color ?? '') ? take.tone.color : 'natural';
  const pitch = Math.min(TONE.max, Math.max(TONE.min, Math.round(+take.tone.pitch || 0)));
  return color === 'natural' && !pitch ? null : { color, pitch };
}

// Higher or lower without getting faster or slower, so steps and captions still
// match. The sound is stretched by joining short pieces where the waves fit
// best, then read faster or slower. All channels are cut at the same places.
export function shiftPitch(channels, rate, semitones) {
  const length = channels[0].length;
  if (!semitones || !length) return channels;
  const speed = 2 ** (semitones / 12);
  const hop = Math.round(rate * 0.02);
  const reach = Math.round(rate * 0.009); // more than one wave of a low voice
  const mono = new Float32Array(length);
  for (const c of channels) for (let i = 0; i < length; i++) mono[i] += c[i];
  const size = Math.ceil(length * speed) + hop * 2;
  const long = channels.map(() => new Float32Array(size + hop * 2));
  const fade = Float32Array.from({ length: hop * 2 }, (_, i) => 0.5 - 0.5 * Math.cos((Math.PI * i) / hop));

  // How well the sound at `a` continues like the sound at `b`.
  const fit = (a, b, step) => {
    let sum = 0;
    let power = 1e-9;
    for (let i = 0; i < hop; i += step) {
      const x = mono[a + i] ?? 0;
      sum += x * (mono[b + i] ?? 0);
      power += x * x;
    }
    return sum / Math.sqrt(power);
  };
  let from = 0;
  for (let to = 0; to < size; to += hop) {
    if (to) {
      const next = from + hop; // where this piece would go on by itself
      const aim = Math.round(to / speed);
      let best = aim;
      let score = -Infinity;
      const look = (a, step) => { const s = a < 0 ? -Infinity : fit(a, next, step); if (s > score) { score = s; best = a; } };
      for (let d = -reach; d <= reach; d += 6) look(aim + d, 6);
      const near = best;
      score = -Infinity;
      for (let d = -5; d <= 5; d++) look(near + d, 3);
      from = best;
    }
    channels.forEach((c, k) => {
      const out = long[k];
      for (let i = to ? 0 : hop; i < hop * 2; i++) out[to + i] += (c[from + i - hop] ?? 0) * fade[i];
    });
  }
  // Piece `to` has its middle at `to + hop`, so that is where the sound starts.
  return long.map((data) => {
    const out = new Float32Array(length);
    for (let i = 0; i < length; i++) {
      const x = hop + i * speed;
      const n = Math.floor(x);
      const f = x - n;
      const [a, b, c, d] = [data[n - 1] ?? 0, data[n] ?? 0, data[n + 1] ?? 0, data[n + 2] ?? 0];
      out[i] = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    }
    return out;
  });
}

const EFFECTS = {
  echo(c, input, out) {
    input.connect(out);
    let from = input;
    for (const [time, gain] of [[0.22, 0.38], [0.22, 0.45], [0.22, 0.45]]) {
      const d = new DelayNode(c, { delayTime: time, maxDelayTime: 1 });
      const g = new GainNode(c, { gain });
      from.connect(d).connect(g).connect(out);
      from = g;
    }
  },
  hall(c, input, out) {
    const r = random(11);
    const room = c.createBuffer(2, Math.round(c.sampleRate * 1.4), c.sampleRate);
    for (const ch of [0, 1]) {
      const d = room.getChannelData(ch);
      for (let i = 0; i < d.length; i++) d[i] = (r() * 2 - 1) * (1 - i / d.length) ** 3.5;
    }
    input.connect(out);
    input.connect(new BiquadFilterNode(c, { type: 'lowpass', frequency: 4200 })).connect(new ConvolverNode(c, { buffer: room })).connect(new GainNode(c, { gain: 1.8 })).connect(out);
  },
  robot(c, input, out) {
    // The voice switches on and off 55 times a second, with a short metal ring.
    const ring = new GainNode(c, { gain: 0 });
    const o = new OscillatorNode(c, { frequency: 55 });
    o.connect(ring.gain);
    o.start();
    input.connect(ring).connect(out);
    input.connect(new GainNode(c, { gain: 0.35 })).connect(out);
    input.connect(new DelayNode(c, { delayTime: 0.011 })).connect(new GainNode(c, { gain: 0.5 })).connect(out);
  },
};

// A new AudioBuffer with the color and tone, from an AudioBuffer.
export async function changeTone(buffer, { color, pitch }) {
  const { numberOfChannels, length, sampleRate } = buffer;
  const data = shiftPitch(Array.from({ length: numberOfChannels }, (_, i) => buffer.getChannelData(i)), sampleRate, pitch);
  const input = new AudioBuffer({ numberOfChannels, length, sampleRate });
  data.forEach((d, i) => input.copyToChannel(d, i));
  const { filters = [], press, effect, tail = 0 } = COLORS[color];
  if (!filters.length && !effect) return input;
  const c = new OfflineAudioContext(effect === 'hall' ? 2 : numberOfChannels, length + Math.round(tail * sampleRate), sampleRate);
  const source = new AudioBufferSourceNode(c, { buffer: input });
  let node = source;
  for (const f of filters) node = node.connect(new BiquadFilterNode(c, f));
  // Quiet and loud words come closer together.
  if (press) node = node.connect(new DynamicsCompressorNode(c, { threshold: -30, ratio: press, attack: 0.005, release: 0.15, knee: 12 }));
  if (effect) EFFECTS[effect](c, node, c.destination);
  else node.connect(c.destination);
  source.start();
  return c.startRendering();
}
