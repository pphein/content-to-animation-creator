import test from 'node:test';
import assert from 'node:assert/strict';
import { COLORS, TONE, shiftPitch, toneOf } from '../public/tone.js';

const RATE = 48000;
const wave = (hz, seconds) => Float32Array.from({ length: RATE * seconds }, (_, i) => 0.5 * Math.sin((2 * Math.PI * hz * i) / RATE));
const rms = (d, a = 0, b = d.length) => Math.sqrt(d.slice(a, b).reduce((s, v) => s + v * v, 0) / (b - a));
const pitchOf = (d) => { let n = 0; for (let i = 1; i < d.length; i++) if (d[i - 1] < 0 && d[i] >= 0) n++; return n / (d.length / RATE); };

test('the tone changes, the length and loudness do not', () => {
  for (const st of [-6, -3, 2, 6]) {
    const [out] = shiftPitch([wave(180, 2)], RATE, st);
    assert.equal(out.length, RATE * 2);
    const want = 180 * 2 ** (st / 12);
    assert.ok(Math.abs(pitchOf(out) - want) < want * 0.02, `${st}: ${pitchOf(out)} instead of ${want}`);
    assert.ok(Math.abs(rms(out) / rms(wave(180, 2)) - 1) < 0.06, `${st}: loudness`);
  }
});

test('words stay at the same time', () => {
  const d = new Float32Array(RATE * 4);
  d.set(wave(200, 0.5), RATE); d.set(wave(150, 0.5), RATE * 3);
  for (const st of [-6, 6]) {
    const [out] = shiftPitch([d], RATE, st);
    const loud = (a, b) => rms(out, a * RATE, b * RATE);
    assert.ok(loud(1.05, 1.45) > 0.3 && loud(3.05, 3.45) > 0.3, `${st}`);
    assert.ok(loud(0, 0.95) < 0.01 && loud(1.55, 2.95) < 0.01 && loud(3.55, 4) < 0.01, `${st}`);
  }
});

test('both sides of a stereo file stay together', () => {
  const [a, b] = shiftPitch([wave(170, 1), wave(170, 1).map((v) => v / 2)], RATE, 4);
  assert.ok(a.every((v, i) => Math.abs(v / 2 - b[i]) < 1e-4));
});

test('odd sounds do no harm', () => {
  assert.equal(shiftPitch([new Float32Array(0)], RATE, 3)[0].length, 0);
  const [short] = shiftPitch([wave(200, 0.01)], RATE, 3);
  assert.ok(short.length === 480 && short.every(Number.isFinite));
});

test('only recordings have a color and tone', () => {
  assert.equal(toneOf(null), null);
  assert.equal(toneOf({ clip: 'a' }), null);
  assert.equal(toneOf({ tone: { color: 'natural', pitch: 0 } }), null);
  assert.equal(toneOf({ auto: true, tone: { color: 'warm', pitch: 2 } }), null);
  assert.deepEqual(toneOf({ tone: { color: 'warm' } }), { color: 'warm', pitch: 0 });
  assert.deepEqual(toneOf({ tone: { color: 'constructor', pitch: 99 } }), { color: 'natural', pitch: TONE.max });
  for (const { name } of Object.values(COLORS)) assert.ok(name);
});
