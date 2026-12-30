// The sounds of animals, made here from tones and noise, so they are free to publish.
// An animal is silent until its script says "(sound)": "snake: Cobra (sound)" in a
// motion block, and ":snake:(sound)" or "🐍(sound)" in any other text.
import { RATE, random } from './sound.js';

// ---- making a sound ----

// The value of a curve at `p`, from 0 to 1. A curve is a number or [[p, value], ...].
const on = (curve, p) => {
  if (typeof curve === 'number') return curve;
  let i = 1;
  while (i < curve.length - 1 && curve[i][0] < p) i++;
  const [[a, x], [b, y]] = [curve[i - 1], curve[i]];
  return x + (y - x) * Math.min(1, Math.max(0, (p - a) / (b - a || 1)));
};
// Evenly spread values: ramp(1, 2, 1) rises and falls.
const ramp = (...values) => values.map((v, i) => [i / (values.length - 1), v]);
// Takes the click out of the jump in a sawtooth.
const smooth = (p, d) => (p < d ? (p / d) * (2 - p / d) - 1 : p > 1 - d ? ((p - 1) / d + 1) ** 2 : 0);

// Adds one call to `out`:
// len      seconds
// f        pitch in Hz. `wave` is saw (a voice) or sine (a whistle)
// breath   0 is only the tone, 1 is only noise
// mouth    [[Hz, width, loudness], ...], the shape of the mouth. It can move
// rough    [times in a second, depth] of a growl, purr or bleat
// vib      [times in a second, depth] of a shaking pitch
// env      loudness over time
function call(out, at, { len, f = 200, wave = 'saw', breath = 0, mouth, rough, vib, env = [[0, 0], [0.08, 1], [0.6, 0.8], [1, 0]], gain = 1 }, r) {
  const from = Math.round(at * RATE);
  const n = Math.round(len * RATE);
  const filters = (mouth ?? []).map(([hz, width, loud]) => ({ hz, width, loud, x1: 0, x2: 0, y1: 0, y2: 0 }));
  let phase = 0;
  let beat = 0;
  let drift = 0;
  for (let i = 0; i < n && from + i < out.length; i++) {
    const p = i / n;
    const t = i / RATE;
    if (i % 64 === 0) {
      drift = drift * 0.9 + (r() - 0.5) * 0.1; // no animal holds a pitch exactly
      for (const k of filters) {
        const w = (2 * Math.PI * Math.min(on(k.hz, p), RATE * 0.45)) / RATE;
        const alpha = (Math.sin(w) * k.width) / (2 * on(k.hz, p));
        Object.assign(k, { b: alpha / (1 + alpha), a1: (-2 * Math.cos(w)) / (1 + alpha), a2: (1 - alpha) / (1 + alpha) });
      }
    }
    const step = (on(f, p) * (1 + drift * 0.12) * (vib ? 1 + vib[1] * Math.sin(2 * Math.PI * vib[0] * t) : 1)) / RATE;
    phase = (phase + step) % 1;
    const tone = wave === 'sine' ? Math.sin(2 * Math.PI * phase) : 2 * phase - 1 - smooth(phase, step);
    // Noise is heard more than a low voice, so there is less of it in one.
    const x = tone * (1 - breath) + (r() * 2 - 1) * breath * (breath < 1 && wave === 'saw' ? 0.3 : 1);
    let y = filters.length ? 0 : x;
    for (const k of filters) {
      const v = k.b * (x - k.x2) - k.a1 * k.y1 - k.a2 * k.y2;
      [k.x2, k.x1, k.y2, k.y1] = [k.x1, x, k.y1, v];
      y += v * k.loud;
    }
    if (rough) {
      beat += (on(rough[0], p) * (1 + drift)) / RATE;
      y *= 1 - rough[1] * (0.5 + 0.5 * Math.sin(2 * Math.PI * beat));
    }
    out[from + i] += y * on(env, p) * gain;
  }
}

// ---- kinds of calls: each gives [[start, call], ...] ----

const SNAP = [[0, 0], [0.04, 1], [0.3, 0.5], [1, 0]];
const EVEN = [[0, 0], [0.1, 1], [0.85, 1], [1, 0]];
const again = (times, gap, one) => Array.from({ length: times }, (_, i) => one(i).map(([at, c]) => [at + i * gap, c])).flat();

const moo = (hz, len = 1.6, more = {}) => [[0, { len, f: [[0, hz], [0.25, hz * 1.3], [0.6, hz * 1.2], [1, hz * 0.8]], breath: 0.05, env: [[0, 0], [0.12, 0.7], [0.4, 1], [0.8, 0.7], [1, 0]],
  mouth: [[[[0, 240], [0.3, 560], [0.7, 480], [1, 260]], 110, 1], [[[0, 700], [0.3, 1050], [1, 700]], 160, 0.5], [2300, 300, 0.12]], ...more }]];
const bark = (hz, times = 2, gap = 0.36, more = {}) => again(times, gap, () => [[0, { len: 0.2, f: ramp(hz, hz * 1.7, hz * 0.8), breath: 0.28, env: SNAP, mouth: [[ramp(500, 950, 450), 200, 1], [ramp(1200, 1700, 1000), 260, 0.7], [2900, 500, 0.25]], ...more }]]);
const meow = (hz, len = 0.85) => [[0, { len, f: [[0, hz * 0.85], [0.3, hz * 1.35], [0.6, hz * 1.2], [1, hz * 0.75]], breath: 0.04, env: [[0, 0], [0.12, 0.8], [0.45, 1], [1, 0]],
  mouth: [[[[0, 350], [0.35, 1000], [0.65, 900], [1, 420]], 180, 1], [[[0, 2500], [0.35, 2000], [1, 900]], 260, 0.8], [3600, 500, 0.25]] }]];
const roar = (hz, len = 1.6, more = {}) => [[0, { len, f: [[0, hz * 0.8], [0.25, hz * 1.4], [1, hz * 0.65]], breath: 0.35, rough: [[[0, 32], [0.3, 40], [1, 20]], 0.65], env: [[0, 0], [0.18, 1], [0.6, 0.8], [1, 0]],
  mouth: [[[[0, 300], [0.3, 750], [1, 320]], 220, 1], [[[0, 900], [0.3, 1400], [1, 800]], 350, 0.6], [2600, 700, 0.2]], ...more }]];
const bleat = (hz, len = 0.9, shake = 9) => [[0, { len, f: ramp(hz, hz * 1.08, hz * 0.94), vib: [shake, 0.05], rough: [shake, 0.6], breath: 0.06, env: EVEN, mouth: [[[[0, 400], [0.2, 850], [1, 750]], 180, 1], [1750, 240, 0.8], [2800, 400, 0.3]] }]];
const oink = (hz, times = 3) => again(times, 0.3, (i) => [[0, { len: 0.2, f: ramp(hz, hz * 1.5 + i * 10, hz * 0.9), breath: 0.4, rough: [48, 0.8], env: SNAP, mouth: [[ramp(450, 800, 400), 180, 1], [1500, 280, 0.8], [2600, 500, 0.4]] }]]);
const quack = (hz, times = 3, gap = 0.27, more = {}) => again(times, gap, (i) => [[0, { len: 0.19, f: ramp(hz * 1.1, hz, hz * 0.8), breath: 0.12, rough: [70, 0.5], env: SNAP, gain: 1 - i * 0.15, mouth: [[1150, 180, 1], [ramp(2300, 2000), 260, 0.8], [3300, 400, 0.3]], ...more }]]);
const chirp = (hz, times = 3, gap = 0.16, len = 0.09, bend = 1.5) => again(times, gap, (i) => [[0, { len, wave: 'sine', f: ramp(hz * bend, hz, hz * (i % 2 ? bend : 1.1)), env: EVEN }]]);
const whistle = (points, len, more = {}) => [[0, { len, wave: 'sine', f: points, env: EVEN, ...more }]];
const hiss = (hz, len = 1.2, more = {}) => [[0, { len, breath: 1, env: [[0, 0], [0.15, 1], [0.7, 0.7], [1, 0]], mouth: [[hz, hz * 0.5, 1], [hz * 1.5, hz * 0.4, 0.6]], ...more }]];
const buzz = (hz, len = 1.3, more = {}) => [[0, { len, f: [[0, hz * 0.9], [0.3, hz * 1.08], [0.65, hz * 0.96], [1, hz * 1.12]], vib: [7, 0.02], breath: 0.06, env: [[0, 0], [0.25, 1], [0.7, 0.8], [1, 0]], mouth: [[hz * 2, 260, 1], [hz * 5, 500, 0.5], [3600, 900, 0.12]], ...more }]];
const squeak = (hz, times = 3, gap = 0.17, len = 0.09) => again(times, gap, () => [[0, { len, wave: 'sine', f: ramp(hz * 0.8, hz * 1.2, hz * 0.9), breath: 0.06, env: SNAP }]]);
const croak = (hz, times = 2, len = 0.32) => again(times, len + 0.14, () => [[0, { len, f: ramp(hz, hz * 1.25), rough: [ramp(38, 52), 0.9], breath: 0.1, env: EVEN, mouth: [[ramp(420, 750), 150, 1], [1500, 260, 0.6]] }]]);
const grunt = (hz, times = 2, gap = 0.4, more = {}) => again(times, gap, () => [[0, { len: 0.3, f: ramp(hz, hz * 1.2, hz * 0.8), rough: [26, 0.7], breath: 0.3, env: SNAP, mouth: [[380, 160, 1], [900, 260, 0.5]], ...more }]]);
const hoot = (hz, pattern) => pattern.map(([at, len]) => [at, { len, wave: 'sine', f: ramp(hz * 0.94, hz, hz * 0.95), breath: 0.05, env: EVEN }]);
const scream = (hz, len, more = {}) => [[0, { len, f: [[0, hz * 0.8], [0.2, hz * 1.2], [1, hz * 0.75]], breath: 0.18, rough: [55, 0.3], env: [[0, 0], [0.08, 1], [0.6, 0.8], [1, 0]], mouth: [[hz * 1.6, 500, 1], [2900, 600, 0.8], [4300, 900, 0.3]], ...more }]];
const ticks = (hz, times, gap, len = 0.03) => again(times, gap, (i) => [[(i % 3) * gap * 0.12, { len, breath: 1, env: SNAP, gain: 0.8 + (i % 2) * 0.2, mouth: [[hz * (i % 2 ? 1.12 : 1), hz * 0.35, 1]] }]]);
const wings = (hz, times, gap) => again(times, gap, () => [[0, { len: gap * 0.85, breath: 1, env: ramp(0, 1, 0), mouth: [[ramp(hz * 0.7, hz, hz * 0.6), hz * 0.8, 1]] }]]);
const bubbles = (hz, times, gap = 0.13) => again(times, gap, (i) => { const k = hz * [1, 1.35, 0.85, 1.6, 1.15][i % 5]; return [[(i % 3) * 0.03, { len: 0.09, wave: 'sine', f: ramp(k, k * 2.1), env: SNAP }]]; });
const splash = (hz, len = 0.8) => [[0, { len, breath: 1, env: [[0, 0], [0.06, 1], [0.3, 0.4], [1, 0]], mouth: [[ramp(hz, hz * 0.5), hz, 1], [hz * 2.4, hz * 1.5, 0.4]] }]];
const then = (at, calls, gain = 1) => calls.map(([t, c]) => [t + at, { ...c, gain: (c.gain ?? 1) * gain }]);

// ---- the animals ----

// name: [its emoji, what people hear, the calls, and how loud, when it is quieter than usual].
// Animals that make no sound people know, such as a crab, have the soft sound of how they move.
const ANIMALS = {
  bunny: ['🐰🐇', 'soft squeaks and a thump', () => [...squeak(1500, 2, 0.16, 0.07), [0.45, { len: 0.16, wave: 'sine', f: ramp(130, 60), env: SNAP, gain: 1.4 }]], 0.6],
  bear: ['🐻', 'a deep growl', () => roar(82, 1.4)],
  duck: ['🦆', 'quack quack quack', () => quack(230)],
  elephant: ['🐘', 'a trumpet call', () => scream(430, 1.3, { f: [[0, 300], [0.15, 520], [0.5, 640], [0.8, 560], [1, 380]], rough: [38, 0.35], breath: 0.1, mouth: [[900, 350, 1], [1700, 400, 0.9], [3000, 600, 0.4]] })],
  lion: ['🦁', 'a long roar', () => [...roar(95, 1.5), ...then(1.45, roar(80, 0.5), 0.5)]],
  monkey: ['🐵🐒', 'oo oo aa aa', () => [...again(2, 0.22, () => [[0, { len: 0.17, f: ramp(330, 420), env: EVEN, mouth: [[420, 120, 1], [900, 200, 0.4]] }]]), ...then(0.5, again(3, 0.2, (i) => [[0, { len: 0.16, f: ramp(620 + i * 60, 880, 640), breath: 0.12, env: SNAP, mouth: [[1000, 250, 1], [1800, 350, 0.8]] }]]))]],
  pig: ['🐷🐖', 'oink oink', () => oink(145)],
  cow: ['🐮🐄', 'moo', () => moo(125)],
  frog: ['🐸', 'ribbit ribbit', () => croak(150)],
  owl: ['🦉', 'hoo, hoo-hoo', () => hoot(370, [[0, 0.35], [0.55, 0.16], [0.78, 0.5]])],
  tiger: ['🐯🐅', 'a sharp roar', () => roar(125, 1.1, { rough: [48, 0.55], env: [[0, 0], [0.08, 1], [0.5, 0.8], [1, 0]] })],
  panda: ['🐼', 'a bleat like a lamb', () => bleat(290, 0.7, 13)],
  fox: ['🦊', 'high yelps', () => bark(520, 3, 0.27, { len: 0.16, breath: 0.2 })],
  mouse: ['🐭🐁', 'tiny squeaks', () => squeak(3300, 4, 0.13, 0.07), 0.55],
  sheep: ['🐑🐏', 'baa', () => bleat(210, 1, 7)],
  horse: ['🐴🐎', 'a neigh', () => [[0, { len: 1.5, f: [[0, 750], [0.12, 1150], [0.5, 850], [1, 330]], vib: [11, 0.09], rough: [11, 0.4], breath: 0.12, env: [[0, 0], [0.06, 1], [0.6, 0.8], [1, 0]], mouth: [[1100, 400, 1], [2100, 500, 0.8], [3400, 700, 0.3]] }]]],
  chicken: ['🐔🐓', 'cluck cluck ba-gawk', () => [...quack(390, 3, 0.2, { len: 0.1, rough: undefined }), ...then(0.68, [[0, { len: 0.42, f: [[0, 420], [0.35, 820], [1, 520]], breath: 0.12, mouth: [[1100, 260, 1], [2300, 400, 0.7]] }]])]],
  penguin: ['🐧', 'a honking call', () => again(3, 0.36, (i) => [[0, { len: 0.28, f: ramp(270, 340 + i * 20, 260), rough: [62, 0.7], breath: 0.15, env: EVEN, mouth: [[900, 250, 1], [1900, 350, 0.6]] }]])],
  turtle: ['🐢', 'a soft, slow hiss', () => hiss(1500, 0.9), 0.4],
  giraffe: ['🦒', 'a low hum', () => [[0, { len: 1.4, f: ramp(88, 96, 85), env: EVEN, vib: [4, 0.02], mouth: [[180, 90, 1], [420, 120, 0.4]] }]], 0.7],
  crocodile: ['🐊', 'a deep rumble and a snap', () => [...roar(52, 1.2, { rough: [17, 0.8] }), [1.25, { len: 0.09, breath: 1, env: SNAP, gain: 2.5, mouth: [[1100, 700, 1]] }]]],
  squirrel: ['🐿', 'fast clicking barks', () => again(5, 0.14, () => [[0, { len: 0.07, f: ramp(1500, 900), breath: 0.3, env: SNAP, mouth: [[2100, 600, 1], [3800, 900, 0.5]] }]]), 0.7],
  goat: ['🐐', 'meh-eh-eh', () => bleat(330, 0.85, 12)],
  zebra: ['🦓', 'a barking bray', () => again(3, 0.32, (i) => [[0, { len: 0.24, f: ramp(480, 900 - i * 60, 560), breath: 0.2, rough: [30, 0.4], env: SNAP, mouth: [[1200, 350, 1], [2300, 500, 0.6]] }]])],
  snake: ['🐍', 'a long hiss', () => hiss(5200, 1.4), 0.7],
  bird: ['🐦', 'chirps', () => [...chirp(3300, 3), ...then(0.6, chirp(3900, 4, 0.11, 0.07))], 0.6],
  dinosaur: ['🦖🦕', 'a huge roar', () => [...roar(64, 1.8, { breath: 0.45 }), ...then(0.1, scream(300, 1.3), 0.35)]],
  dragon: ['🐉🐲', 'a roar with fire', () => [...roar(76, 1.1), ...then(0.8, hiss(900, 1.1, { rough: [23, 0.4] }), 1.6)]],
  wolf: ['🐺', 'a howl', () => [[0, { len: 2, f: [[0, 260], [0.2, 480], [0.65, 500], [1, 330]], breath: 0.05, vib: [5, 0.012], env: [[0, 0], [0.15, 0.8], [0.6, 1], [1, 0]], mouth: [[[[0, 380], [0.3, 560], [1, 420]], 130, 1], [1050, 220, 0.25]] }]]],
  deer: ['🦌', 'a hoarse bellow', () => moo(175, 1.2, { rough: [30, 0.6], breath: 0.2 })],
  camel: ['🐫🐪', 'a gargling groan', () => moo(105, 1.6, { rough: [21, 0.8], breath: 0.15 })],
  kangaroo: ['🦘', 'coughs and hops', () => [...grunt(140, 2, 0.35, { len: 0.18, breath: 0.6 }), ...then(0.8, again(2, 0.3, () => [[0, { len: 0.18, wave: 'sine', f: ramp(150, 55), env: SNAP }]]))]],
  koala: ['🐨', 'snores and grunts', () => again(3, 0.42, (i) => [[0, { len: 0.34, f: ramp(70, 95), rough: [i % 2 ? 34 : 26, 0.9], breath: i % 2 ? 0.7 : 0.3, env: EVEN, mouth: [[330, 150, 1], [950, 260, 0.5]] }]])],
  hippo: ['🦛', 'deep honks', () => again(4, 0.3, (i) => [[0, { len: i ? 0.2 : 0.3, f: ramp(85, 100, 78), rough: [32, 0.6], breath: 0.12, env: EVEN, mouth: [[260, 110, 1], [620, 180, 0.6]] }]])],
  rhino: ['🦏', 'snorts', () => again(2, 0.5, () => [[0, { len: 0.38, f: ramp(110, 75), rough: [30, 0.6], breath: 0.75, env: SNAP, mouth: [[600, 350, 1], [1600, 700, 0.6]] }]])],
  hedgehog: ['🦔', 'snuffles', () => again(5, 0.19, (i) => [[0, { len: 0.12, breath: 1, env: ramp(0, 1, 0), rough: [45, 0.6], mouth: [[i % 2 ? 1500 : 2100, 700, 1]] }]]), 0.5],
  bat: ['🦇', 'wings and very high chirps', () => [...wings(500, 6, 0.15), ...then(0.1, chirp(6800, 5, 0.17, 0.035, 1.4), 0.35)], 0.55],
  buffalo: ['🐃', 'a low, long moo', () => moo(88, 1.8, { rough: [26, 0.35] })],
  donkey: ['🫏', 'hee-haw hee-haw', () => again(2, 0.85, () => [[0, { len: 0.34, f: ramp(620, 820), breath: 0.35, env: EVEN, mouth: [[1300, 350, 1], [2500, 500, 0.6]] }], [0.4, { len: 0.4, f: ramp(310, 240), rough: [36, 0.6], breath: 0.12, env: EVEN, mouth: [[780, 200, 1], [1350, 300, 0.7]] }]])],
  raccoon: ['🦝', 'a chattering trill', () => [[0, { len: 0.9, f: ramp(620, 800, 600), rough: [19, 0.95], breath: 0.15, env: EVEN, mouth: [[1100, 300, 1], [2300, 450, 0.6]] }]]],
  hamster: ['🐹', 'little squeaks', () => squeak(2400, 3, 0.2, 0.06), 0.5],
  lizard: ['🦎', 'tok-kay, tok-kay', () => again(2, 0.72, () => [[0, { len: 0.12, f: ramp(520, 640), breath: 0.12, env: SNAP, mouth: [[900, 200, 1], [1900, 300, 0.5]] }], [0.2, { len: 0.3, f: ramp(520, 380), rough: [44, 0.5], breath: 0.1, env: EVEN, mouth: [[750, 180, 1], [2000, 300, 0.7]] }]])],
  parrot: ['🦜', 'squawks and a whistle', () => [...again(2, 0.32, () => scream(850, 0.24)), ...then(0.75, whistle([[0, 1500], [0.4, 2600], [0.6, 1700], [1, 2900]], 0.55), 0.5)]],
  peacock: ['🦚', 'a loud may-aw', () => again(2, 0.8, () => [[0, { len: 0.62, f: [[0, 620], [0.35, 1150], [1, 680]], breath: 0.08, env: EVEN, mouth: [[[[0, 900], [0.4, 1500], [1, 800]], 300, 1], [2600, 450, 0.6]] }]])],
  flamingo: ['🦩', 'goose-like honks', () => quack(330, 4, 0.22, { len: 0.16, rough: [45, 0.6] })],
  swan: ['🦢', 'a bugle and a hiss', () => [...again(2, 0.34, () => [[0, { len: 0.27, f: ramp(430, 520, 470), env: EVEN, mouth: [[800, 200, 1], [1600, 300, 0.7]] }]]), ...then(0.8, hiss(3000, 0.5), 0.6)]],
  eagle: ['🦅', 'a falling cry', () => [...whistle([[0, 2300], [0.1, 3300], [1, 1900]], 0.85, { rough: [70, 0.35], breath: 0.1 }), ...then(1, whistle(ramp(3000, 2100), 0.35, { rough: [70, 0.35] }), 0.7)], 0.7],
  bee: ['🐝', 'bzzz', () => buzz(225)],
  ant: ['🐜', 'tiny steps', () => ticks(4200, 12, 0.07, 0.012), 0.35],
  ladybug: ['🐞', 'small wings', () => buzz(130, 0.8), 0.4],
  snail: ['🐌', 'a soft, slow squish', () => again(2, 0.55, () => [[0, { len: 0.45, breath: 0.8, f: ramp(90, 180), wave: 'sine', rough: [22, 0.8], env: ramp(0, 1, 0), mouth: [[ramp(400, 1100), 260, 1]] }]]), 0.4],
  spider: ['🕷', 'quick, tiny steps', () => ticks(2900, 14, 0.055, 0.014), 0.4],
  scorpion: ['🦂', 'claws and a rattle', () => [...ticks(2100, 4, 0.12, 0.03), ...then(0.6, hiss(4300, 0.6, { rough: [32, 0.95] }), 0.8)], 0.5],
  caterpillar: ['🐛', 'munching a leaf', () => again(5, 0.24, (i) => [[0, { len: 0.13, breath: 1, rough: [60, 0.8], env: SNAP, mouth: [[i % 2 ? 1700 : 2400, 900, 1]] }]]), 0.45],
  dragonfly: ['', 'fast, dry wings', () => buzz(75, 1.1, { breath: 0.45, mouth: [[900, 500, 1], [2600, 900, 0.7]] }), 0.55],
  grasshopper: ['🦗', 'chirr chirr', () => again(3, 0.36, () => [[0, { len: 0.27, wave: 'sine', f: 4500, breath: 0.3, rough: [55, 0.95], env: EVEN }]]), 0.5],
  whale: ['🐳🐋', 'a long song', () => [[0, { len: 2, wave: 'sine', f: [[0, 190], [0.3, 420], [0.55, 310], [0.8, 520], [1, 240]], vib: [4, 0.02], env: EVEN }], [0.1, { len: 1.8, wave: 'sine', f: [[0, 380], [0.3, 840], [0.55, 620], [0.8, 1040], [1, 480]], env: EVEN, gain: 0.25 }]]],
  shark: ['🦈', 'deep water rushing past', () => [...hiss(260, 1.4), ...then(0.2, bubbles(300, 4), 0.25)]],
  octopus: ['🐙', 'squishes and bubbles', () => [[0, { len: 0.4, breath: 0.8, f: ramp(100, 220), rough: [28, 0.8], env: ramp(0, 1, 0), mouth: [[ramp(400, 1300), 300, 1]] }], ...then(0.4, bubbles(380, 5), 0.5)], 0.6],
  crab: ['🦀', 'clicking claws', () => again(3, 0.32, () => ticks(2500, 2, 0.09, 0.035)), 0.55],
  goldfish: ['', 'small bubbles', () => bubbles(720, 5), 0.5],
  clownfish: ['', 'quick pops', () => bubbles(950, 7, 0.1), 0.5],
  angelfish: ['', 'light bubbles', () => bubbles(1150, 4, 0.2), 0.45],
  pufferfish: ['🐡', 'puffing up, then a pop', () => [...hiss(900, 0.7, { env: ramp(0, 1), mouth: [[ramp(500, 1700), 500, 1]] }), ...then(0.72, bubbles(500, 2), 1)], 0.55],
  tuna: ['', 'a splash', () => splash(1300, 0.8), 0.6],
  catfish: ['', 'a croak under water', () => [...grunt(105, 2, 0.3), ...then(0.6, bubbles(420, 3), 0.5)], 0.6],
  swordfish: ['', 'a fast swish and a splash', () => [...hiss(1700, 0.3, { env: ramp(0, 1, 0), mouth: [[ramp(700, 3000), 700, 1]] }), ...then(0.3, splash(1700, 0.7))], 0.6],
  dolphin: ['🐬', 'whistles and clicks', () => [...whistle([[0, 5200], [0.3, 8200], [0.6, 6000], [1, 9500]], 0.5), ...then(0.6, ticks(5200, 12, 0.035, 0.012), 1.5)], 0.6],
  seahorse: ['', 'tiny snaps', () => ticks(3300, 4, 0.2, 0.018), 0.4],
  jellyfish: ['🪼', 'slow, soft pulses', () => again(3, 0.5, () => [[0, { len: 0.42, wave: 'sine', f: ramp(150, 260, 140), breath: 0.1, env: ramp(0, 1, 0) }]]), 0.5],
  starfish: ['', 'a few slow bubbles', () => bubbles(560, 3, 0.35), 0.4],
  shrimp: ['🦐', 'a loud snap', () => [...ticks(3600, 1, 0.1, 0.05), ...then(0.18, bubbles(1300, 3, 0.08), 0.4)], 0.6],
  lobster: ['🦞', 'heavy claws', () => again(2, 0.45, () => ticks(1500, 2, 0.13, 0.05)), 0.6],
  squid: ['🦑', 'a jet of water', () => [...hiss(1100, 0.5, { mouth: [[ramp(1900, 500), 700, 1]] }), ...then(0.45, bubbles(620, 4), 0.4)], 0.55],
  stingray: ['', 'wide fins in water', () => wings(420, 3, 0.45), 0.5],
  seal: ['🦭', 'arf arf arf', () => bark(290, 3, 0.33, { len: 0.24, rough: [48, 0.6] })],
  seashell: ['🐚', 'waves of the sea', () => [[0, { len: 2, breath: 1, env: [[0, 0], [0.4, 1], [0.6, 0.7], [1, 0]], mouth: [[ramp(500, 1200, 450), 700, 1], [2600, 1500, 0.15]] }]], 0.5],
  cat: ['🐱🐈', 'meow', () => meow(520)],
  dog: ['🐶🐕', 'woof woof', () => bark(210)],
  butterfly: ['🦋', 'soft wings', () => wings(900, 5, 0.2), 0.3],
  fish: ['🐟🐠', 'bubbles', () => bubbles(600, 5), 0.5],
};
export const ANIMAL_SOUNDS = Object.fromEntries(Object.entries(ANIMALS).map(([name, [, says]]) => [name, says]));

// ---- asking for a sound in a script ----

// In text, ":snake:(sound)" is kept as ":snake--sound:", which is one icon for every block.
const MARK = '--sound';
export const silent = (icon) => (icon.endsWith(MARK) ? icon.slice(0, -MARK.length) : icon);
// "cat", "cat-pic" → the animal, or undefined.
const animal = (icon) => [icon.replace(/-(pic|v[234])$/, '').replace(/-/g, '')].find((name) => Object.hasOwn(ANIMALS, name));

const BY_EMOJI = new Map(Object.entries(ANIMALS).flatMap(([name, [emoji]]) => [...emoji].map((e) => [e, name])));
const EMOJI = `(?:${[...BY_EMOJI.keys()].join('|')})`;
const ASKED = new RegExp(`\`[^\`]*\`|(?::([a-z0-9-]+):|(${EMOJI})\\ufe0f?)\\s*\\(sound\\)`, 'giu');
// `picture` gives the icon that shows the drawing of a name.
export const markSounds = (line, picture) => line.replace(ASKED, (all, icon, emoji) => {
  if (emoji) return `:${picture(BY_EMOJI.get(emoji))}${MARK}:`;
  return icon && animal(icon.toLowerCase()) ? `:${icon.toLowerCase()}${MARK}:` : all;
});
// A line in a motion block can start with an emoji too: "🐍: Cobra".
const FIRST = new RegExp(`^(${EMOJI})\\ufe0f?\\s*`, 'u');
export const emojiName = (text) => text.replace(FIRST, (_, emoji) => `${BY_EMOJI.get(emoji)} `).trim();
// The animals that were asked to make a sound in something, such as a list item.
export const soundsIn = (value) => [...JSON.stringify(value ?? '').matchAll(new RegExp(`:([a-z0-9-]+)${MARK}:`, 'g'))].map(([, icon]) => animal(icon)).filter(Boolean);
// "cat dancing" is an animal as well.
export const soundOf = (name) => animal(name.split(' ')[0]);

// ---- the samples ----

const timed = new Map();
const callsOf = (name) => { if (!timed.has(name)) timed.set(name, ANIMALS[name][2]()); return timed.get(name); };
export const soundLength = (name) => Math.max(...callsOf(name).map(([at, c]) => at + c.len)) + 0.03;

// The same for every animal, however it was made. The voice of a video is at 0.11.
const LOUD = 0.09;
const PEAK = 0.5;
export function animalSamples(name) {
  const out = new Float32Array(Math.ceil(soundLength(name) * RATE));
  const r = random([...name].reduce((sum, c) => sum * 31 + c.charCodeAt(0), 7) | 0);
  for (const [at, c] of callsOf(name)) call(out, at, c, r);
  // Loudness of the parts that can be heard. Pauses between two barks do not count.
  const top = out.reduce((most, v) => Math.max(most, Math.abs(v)), 1e-6);
  let sum = 0;
  let n = 0;
  for (const v of out) if (Math.abs(v) > top * 0.05) { sum += v * v; n++; }
  const gain = Math.min(LOUD / Math.sqrt(sum / n), PEAK / top) * (ANIMALS[name][3] ?? 1);
  return out.map((v) => v * gain);
}

const buffers = new Map();
export function animalBuffer(name) {
  if (!buffers.has(name)) {
    const samples = animalSamples(name);
    const buffer = new AudioBuffer({ numberOfChannels: 1, length: samples.length, sampleRate: RATE });
    buffer.copyToChannel(samples, 0);
    buffers.set(name, buffer);
  }
  return buffers.get(name);
}
