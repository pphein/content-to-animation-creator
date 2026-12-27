import test from 'node:test';
import assert from 'node:assert/strict';
import { markup, plain, runs } from '../public/markup.js';
import { parse } from '../public/parser.js';
import { COLORS } from '../public/markup.js';
import { THEMES, contrast, resolveLook } from '../public/look.js';

test('markup splits into styled runs and back', () => {
  const text = ':database: **DB** က {green:မြန်} ==အရမ်း== `x`';
  assert.deepEqual(runs(text).map((r) => r.style).filter(Boolean), ['icon', 'bold', 'green', 'mark', 'code']);
  assert.equal(runs(text).map(markup).join(''), text);
});

test('the voice never reads markup', () => {
  assert.equal(plain(':database: **DB** က {green:မြန်} ==တယ်=='), 'DB က မြန် တယ်');
});

test('ordinary text is left alone', () => {
  for (const t of ['10:30:45', 'a == b == c', '{red}', '{size:10}', ':not-an-icon:', 'x: y: z']) assert.equal(plain(t), t);
});

test('icons and colors work in diagrams, and name the same box', () => {
  const { nodes, edges } = parse('```flow\n:user: User -> :server: Server: {red:slow}\nServer -> {green:DB}: 1:1\n```')[0].visual;
  assert.deepEqual(nodes, [{ id: 'User', label: ':user: User' }, { id: 'Server', label: ':server: Server' }, { id: 'DB', label: '{green:DB}' }]);
  assert.deepEqual(edges.map((e) => [e.from, e.to, e.label]), [['User', 'Server', '{red:slow}'], ['Server', 'DB', '1:1']]);
});

test('array notes may start with an icon', () => {
  assert.equal(parse('```array\n[5] 2 : :x: no\n```')[0].visual.states[0].note, ':x: no');
});

test('code lines can be stepped and marked right or wrong', () => {
  const { groups, good, bad, lang } = parse('```js {1,2-3} good{3} bad{1-2}\na\nb\nc\n```')[0].visual;
  assert.deepEqual([lang, groups, good, bad], ['js', [[1, 1], [2, 3]], [3], [1, 2]]);
  assert.equal(parse('```js\na\n```')[0].visual.good, undefined);
  assert.deepEqual(parse('```js bad{1}\na\n```')[0].visual.groups, []);
  const diff = parse('```diff\n- old\n+ new\n```')[0].visual;
  assert.deepEqual([diff.bad, diff.good], [[1], [2]]);
});

test('scene settings apply to one section only', () => {
  const s = parse('## A\n@theme ocean\n@pattern dots\n- x\n\n> q\n\n## B\ntext\n@background #112233');
  assert.deepEqual(s.map((x) => x.look), [
    { theme: 'ocean', background: null, pattern: 'dots' }, { theme: 'ocean', background: null, pattern: 'dots' }, { background: '#112233' }]);
  assert.equal(s[2].narration, 'text');
  assert.deepEqual(parse('@style bold\n# T')[0].look, { style: 'bold' });
  assert.equal(parse('---\n@theme ocean\n## A\nx\n\n## B\ny')[1].look, undefined);
});

test('wrong settings explain themselves', () => {
  assert.match(parse('## A\n@theme nope\nx')[0].warnings[0], /Unknown theme "nope".*ocean/);
  assert.match(parse('## A\n@background red\nx')[0].warnings[0], /not a color/);
});

test('text colors are readable on every theme', () => {
  for (const theme of Object.keys(THEMES)) {
    const c = resolveLook({ theme });
    for (const name of COLORS) for (const s of [c.bg, c.panel]) assert.ok(contrast(c.tones[name], s) >= 4.5, `${name} on ${theme}`);
  }
});
