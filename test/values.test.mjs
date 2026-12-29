import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLook } from '../public/look.js';
import { drawMotion, motionFor } from '../public/motion.js';
import { METHODS, STATUS, VALUES, callsIn, callsText, counted, sumOf } from '../public/motion-values.js';
import { parse } from '../public/parser.js';
import { entry } from '../public/timeline.js';

const drawing = (line) => parse(`\`\`\`motion\n${line}\n\`\`\``)[0];
const only = (line) => { const s = drawing(line); assert.deepEqual(s.warnings, [], line); return s.visual.items[0]; };
// Everything a drawing writes, and the numbers it draws with.
function seen(item, seconds = 16) {
  const said = new Set();
  const calls = [];
  const ctx = new Proxy({}, {
    get: (o, k) => (k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 }) : (...a) => { if (k === 'fillText') said.add(String(a[0])); for (const n of a) if (typeof n === 'number') assert.ok(Number.isFinite(n), `${item.name} ${k}`); calls.push(k, ...a); }),
    set: (o, k, v) => { o[k] = v; calls.push(v); return true; },
  });
  for (let t = 0; t < seconds; t += 0.1) drawMotion(ctx, item.name, 0, 0, 200, t, resolveLook({}), 'x', item);
  return { said, all: calls.join() };
}

test('sums are worked out', () => {
  for (const [text, answer] of [['7 + 5', '12'], ['7 - 4', '3'], ['4 - 7', '−3'], ['12*3', '36'], ['12 x 3', '36'], ['20 ÷ 4 + 1', '6'], ['2 + 3 * 4 - 1', '13'], ['0.1 + 0.2', '0.3'], ['10 / 4', '2.5'], ['1,000 + 5', '1005'], ['5 / 0', 'Error'], ['7 - 4 = 3', '3']]) assert.equal(sumOf(text)?.answer, answer, text);
  for (const text of ['7', 'a + b', '7 +', 'Cost - 5']) assert.equal(sumOf(text), null, text);
});

test('the calculator and the teacher show the sum and its result', () => {
  const { said } = seen(only('calculator: 12 - 4'));
  for (const w of ['12 − 4', '8']) assert.ok(said.has(w), w);
  assert.ok(!said.has('7 + 5'));
  const two = seen(only('calculator: 7 + 4, 7 * 4'), 14).said;
  assert.ok(two.has('11') && two.has('28'));
  assert.ok(seen(only('teacher: 9 - 4')).said.has('= 5'));
  assert.ok(seen(only('girl studying on laptop: 6 * 7')).said.has('42'));
  assert.ok(seen({ name: 'calculator' }).said.has('7 + 5'), 'as before without a value');
});

test('every method and every status can be used', () => {
  for (const m of METHODS) assert.equal(only(`api: ${m} 200`).values.calls[0].method, m);
  for (const s of Object.keys(STATUS)) assert.ok(seen(only(`api: GET ${s}`), 3.4).said.has(`${s} ${STATUS[s]}`), s);
  assert.deepEqual(only('api: POST').values.calls, [{ method: 'POST', path: '', status: 201 }]);
  assert.deepEqual(only('api "Orders": get /orders/5 404 = Not there'), { name: 'api', label: 'Not there', words: ['Orders'], values: { calls: [{ method: 'GET', path: '/orders/5', status: 404 }] }, lasts: 3.4 });
  assert.equal(callsText(callsIn('GET 200, DELETE /a 404')), 'GET 200, DELETE /a 404');
});

test('every example of a value is read, and changes the drawing', () => {
  for (const [name, { examples, note }] of Object.entries(VALUES)) {
    assert.ok(motionFor(name) === name && note, name);
    const usual = seen({ name }).all;
    for (const x of examples) {
      const item = only(`${name}: ${x}`);
      assert.ok(item.values || item.words, `${name}: ${x}`);
      assert.equal(item.label, '', `${name}: ${x}`);
      assert.equal(only(`${name}: ${x} = My text (red)`).label, 'My text', `${name}: ${x}`);
      assert.deepEqual(only(`${name} "${x}": My text`).values, item.values, `${name}: ${x}`);
      seen(item);
    }
    assert.ok(examples.some((x) => seen(only(`${name}: ${x}`)).all !== usual), name);
  }
});

test('a text that is not a value stays a label', () => {
  for (const line of ['calculator: Cost', 'api: Get users', 'api: REST API', 'battery: Power', 'queue: Orders', 'like: 5 likes a day', 'countdown: Sale ends', 'terminal: Linux', 'pipeline: CI/CD', 'chart: Growth in 2024', 'review: Good', 'store: Shop', 'traffic: Road']) {
    const item = only(line);
    assert.deepEqual([item.label, item.values, item.words], [line.split(': ')[1], undefined, undefined], line);
  }
  assert.match(drawing('calculator "abc"').warnings[0], /Such as calculator: 7 \+ 4/);
});

test('numbers are counted in the way they are written', () => {
  const end = (text) => counted(only(`like: ${text}`).values.count, 99);
  assert.deepEqual(['500', '1.2K', '12,500', '10K', '100 to 5000'].map(end), ['500', '1.2K', '12,500', '10K', '5000']);
  assert.equal(counted(only('like: 100 to 5000').values.count, 0), '100');
  assert.equal(only('search: 6 in 9, 3, 6, 1, 12').values.list.join(), '1,3,6,9,12');
  assert.deepEqual(only('poll: Tea 3, Coffee 1').values.list.map((x) => x.share), [75, 25]);
  assert.deepEqual(only('loop: 10 to 0 by 5').values.list, [10, 5, 0]);
});

test('the scene is long enough to see all values', () => {
  assert.ok(entry(drawing('api: GET 200, POST 201, PUT 500'), null).dur >= 10.2);
  assert.ok(entry(drawing('countdown: 10'), null).dur >= 11);
});
