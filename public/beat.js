// Finds the beat of the music, so that scenes and steps can change on it. A beat
// is { period, phase, loop }: seconds between beats, the first beat, and the
// length of the music, which starts again after it.

// The first beat at `t` or later, and the beat closest to `t`.
export function nextBeat({ period, phase, loop }, t) {
  const round = Math.max(0, Math.floor(t / loop));
  const inside = t - round * loop;
  const at = phase + Math.max(0, Math.ceil((inside - phase) / period - 1e-6)) * period;
  return at < loop - period * 0.25 ? round * loop + at : (round + 1) * loop + phase;
}
export function nearBeat(beat, t) {
  const after = nextBeat(beat, t);
  const before = nextBeat(beat, Math.max(0, after - beat.period * 1.5));
  return before < after && t - before < after - t ? before : after;
}

const FRAME = 0.01;
// How much louder each moment is than the one before it.
function rises(buffer, seconds) {
  const data = buffer.getChannelData(0);
  const size = Math.round(buffer.sampleRate * FRAME);
  const n = Math.min(Math.floor(data.length / size), Math.round(seconds / FRAME));
  const out = new Float32Array(n);
  let last = 0;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let k = i * size; k < (i + 1) * size; k++) sum += data[k] * data[k];
    const level = Math.log(1 + 1000 * (sum / size));
    out[i] = i ? Math.max(0, level - last) : 0;
    last = level;
  }
  return out;
}

// The steady beat of a song of 70 to 170 beats a minute, or null without a clear one.
export function findBeat(buffer) {
  const r = rises(buffer, 120);
  if (r.length < 400) return null;
  const mean = r.reduce((a, b) => a + b, 0) / r.length;
  if (!(mean > 1e-6)) return null;
  const soft = r.map((_, i) => (r[i - 1] ?? 0) * 0.5 + r[i] + (r[i + 1] ?? 0) * 0.5 - mean * 2);
  const match = (lag) => { let sum = 0; for (let i = lag; i < soft.length; i++) sum += soft[i] * soft[i - lag]; return sum / (soft.length - lag); };
  const own = match(0);
  let best = 0;
  let top = 0;
  for (let lag = Math.round(60 / 170 / FRAME); lag <= Math.round(60 / 70 / FRAME); lag++) {
    // Two beats later there is a beat too. Speeds near 115 are the most usual.
    const score = (match(lag) + 0.5 * match(lag * 2)) * Math.exp(-0.5 * (Math.log2(60 / (lag * FRAME) / 115) / 0.9) ** 2);
    if (score > top) { top = score; best = lag; }
  }
  if (!best || top < own * 0.12) return null;
  // A small mistake grows with every beat, so the whole song decides the exact speed.
  const at = (x) => { const i = Math.floor(x); return (soft[i] ?? 0) * (1 - x + i) + (soft[i + 1] ?? 0) * (x - i); };
  let found = { score: -Infinity };
  for (let period = best - 1; period <= best + 1; period += 0.01) {
    for (let phase = 0; phase < period; phase++) {
      let score = 0;
      for (let x = phase; x < soft.length - 1; x += period) score += at(x);
      score /= soft.length / period;
      if (score > found.score) found = { score, period, phase };
    }
  }
  return { period: found.period * FRAME, phase: found.phase * FRAME, loop: buffer.duration };
}
