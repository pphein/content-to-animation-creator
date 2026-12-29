import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast, repaint, resolveLook } from '../public/look.js';
import { MOTION_GROUPS, drawMotion, motionFor } from '../public/motion.js';
import { WORDS } from '../public/motion-words.js';
import { parse } from '../public/parser.js';

const drawing = (line) => parse(`\`\`\`motion\n${line}\n\`\`\``)[0];
const only = (line) => { const s = drawing(line); assert.deepEqual(s.warnings, [], line); return s.visual.items[0]; };
// Everything a drawing writes in 16 seconds.
function written(name, more) {
  const said = new Set();
  const ctx = new Proxy({}, {
    get: (o, k) => (k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 }) : k === 'fillText' ? (s) => said.add(String(s)) : () => {}),
    set: (o, k, v) => { o[k] = v; return true; },
  });
  const c = resolveLook({});
  for (let t = 0; t < 16; t += 0.1) drawMotion(ctx, name, 0, 0, 200, t, c, 'x', more);
  return said;
}

test('the words in the list are in the drawings, and can be replaced', () => {
  for (const [name, words] of Object.entries(WORDS)) {
    assert.equal(motionFor(name), name);
    const usual = written(name);
    for (const w of words) assert.ok(usual.has(w), `${name}: ${w}`);
    const mine = words.map((_, i) => `mine${i}`);
    const now = written(name, { name, words: mine });
    for (const w of mine) assert.ok(now.has(w), `${name}: ${w}`);
    for (const w of words) assert.ok(!now.has(w), `${name} still has ${w}`);
    assert.deepEqual(written(name), usual, `${name} is as before`);
  }
});

test('every drawing takes a color, a speed and a label', () => {
  for (const name of new Set(Object.values(MOTION_GROUPS).flat())) {
    const item = only(`${name}: စာသား (red, 1.5x)`);
    assert.deepEqual([item.name, item.label, item.tone, item.speed], [name, 'စာသား', 'red', 1.5]);
  }
  assert.deepEqual(only('girl typing: Su (#27d)'), { name: 'girl typing', label: 'Su', tone: '#2277dd' });
  assert.deepEqual(only('server (slow)'), { name: 'server', label: '', speed: 'slow' });
});

test('words, label and look are read together, also between arrows', () => {
  assert.deepEqual(only('pipeline "Lint, , Ship": CI/CD (green)'), { name: 'pipeline', label: 'CI/CD', words: ['Lint', '', 'Ship'], tone: 'green' });
  assert.deepEqual(only('teacher “5 + 5, = 10”').words, ['5 + 5', '= 10']);
  const { items, links } = drawing('server: API (red) -> pipeline "A, B, C"\nserver: API -> database (blue)').visual;
  assert.deepEqual([items.length, links.length, items[0].tone, items[2].tone], [3, 2, 'red', 'blue']);
  assert.match(drawing('server "A"').warnings[0], /no words to change/);
  assert.match(drawing('devops "A, B, C"').warnings[0], /room for 2 words/);
  assert.match(drawing('server: A (red, 5s)').warnings[0], /Seconds/);
});

test('another color stays as light or dark, and grays stay', () => {
  assert.equal(repaint('#ffffff', '#2f7fd6'), '#ffffff');
  assert.equal(repaint('#777777', '#2f7fd6'), '#777777');
  assert.equal(repaint('rgba(1,2,3,.5)', '#2f7fd6'), 'rgba(1,2,3,.5)');
  assert.ok(contrast(repaint('#FFE066', '#C01F1F'), '#000000') > contrast(repaint('#7D5C00', '#C01F1F'), '#000000'));
});
