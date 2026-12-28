import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { BUSINESS, numberIn } = await import('../public/business.js');
const { parse } = await import('../public/parser.js');
const { counting } = await import('../public/render-business.js');
const { kept, percentOff } = await import('../public/render-marketing.js');
const { spokenParts } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');
const { entry } = await import('../public/timeline.js');

const block = (type, body, info = '') => parse(`## A\n\`\`\`${type}${info}\n${body}\n\`\`\``)[0];

test('numbers are read in the ways people write them', () => {
  for (const [text, n] of [['12,500+', 12500], ['$1.2M', 1.2e6], ['900K', 9e5], ['-5%', -5], ['85%', 85], ['၁၂၀', 120], ['၅ သိန်း', 5e5], ['3 months', 3], ['{green:+38%}', 38], ['1,200 MMK', 1200]]) assert.equal(numberIn(text), n, text);
  assert.ok(Number.isNaN(numberIn('many')));
});

test('numbers count up and end as they were written', () => {
  assert.equal(counting('12,500+', 0.5), '6,250+');
  assert.equal(counting('4.8', 0.5), '2.4');
  assert.equal(counting('၁၂၀', 0.5), '၆၀');
  assert.equal(counting('24/7', 0.5), '24/7');
  for (const s of ['12,500+', '$1.2M', '၁၂၀', 'Free']) assert.equal(counting(s, 1), s);
});

test('names, icons and times of day keep their colons', () => {
  assert.deepEqual(block('stats', ':users: Customers: 12,500\nOpen: 9:00').visual.items, [{ label: ':users: Customers', value: '12,500' }, { label: 'Open', value: '9:00' }]);
  assert.deepEqual(block('timeline', '7:15 PM: Questions\nQ1:20').visual.items, [{ label: '7:15 PM', value: 'Questions' }, { label: 'Q1', value: '20' }]);
  assert.match(block('stats', 'Customers').warnings[0], /colon and a value/);
});

test('charts have four kinds and explain what they cannot show', () => {
  assert.equal(block('chart', 'A: 1').visual.kind, 'bar');
  for (const kind of ['bar', 'column', 'line', 'pie']) assert.equal(block('chart', 'A: 1\nB: 2', ` ${kind}`).visual.kind, kind);
  assert.match(block('chart', 'A: 1', ' cake').warnings[0], /bar, column, line, pie/);
  assert.match(block('chart', 'A: lots').warnings[0], /not a number/);
  assert.match(block('chart', 'A: -4\nB: 3', ' pie').warnings[0], /pie chart/);
  assert.equal(block('chart', 'A: -4').visual.items[0].n, -4);
});

test('comparisons, customer quotes and calls to action', () => {
  assert.deepEqual(block('compare', ':x: Before:\n- slow\n- \n:check: After:\n- fast').visual.sides, [{ name: ':x: Before', items: ['slow'] }, { name: ':check: After', items: ['fast'] }]);
  assert.match(block('compare', 'A:\n- x').warnings[0], /two names/);
  const said = block('testimonial', 'It just works.\nname: Su\nstars: 4.5').visual;
  assert.deepEqual([said.quote, said.name, said.stars], ['It just works.', 'Su', 4.5]);
  assert.match(block('testimonial', 'quote: x\nstars: 9').warnings[0], /1 to 5/);
  assert.equal(block('cta', 'title: Join\nbutton: Go\nlink: https://example.com').visual.link, 'https://example.com');
});

test('steps, voice and an empty block', () => {
  const stats = block('stats', 'A: 1\nB: 2\nC: 3');
  assert.equal(entry(stats, null).cues.length, 3);
  assert.deepEqual(spokenParts(stats).map((p) => p.step), [undefined, 0, 1, 2]);
  assert.deepEqual(spokenParts({ ...stats, narration: 'Hello.' }).map((p) => p.text), ['Hello.']);
  assert.equal(entry(block('compare', 'A:\n- x\nB:\n- y'), null).cues.length, 2);
  assert.ok(spokenParts({ ...block('testimonial', 'quote: Good'), narration: 'Hi.' }).some((p) => p.text === 'Good')); // like a quote
  for (const type of BUSINESS) assert.equal(block(type, '').warnings.length, 1, type);
  const group = parse('## A\n@group\n```stats\nA: 1\nB: 2\n```\n```cta\ntitle: Go\n```\n@end')[0];
  assert.equal(entry(group, null).cues.length, 3);
});

test('chart kinds are suggested', () => {
  const text = '```chart c';
  assert.deepEqual(suggest(text, text.length).items.map((i) => i.label), ['column']);
});

test('workflow blocks', () => {
  assert.deepEqual(block('process', '1. :truck: Order: We call\n2. Pack\n- Send:').visual.items, [{ label: ':truck: Order', value: 'We call' }, { label: 'Pack', value: '' }, { label: 'Send', value: '' }]);
  assert.match(block('cycle', 'A\nB').warnings[0], /at least 3/);
  assert.deepEqual(block('checklist', '- [x] a\n- [ ] b\nc').visual.items, [{ label: 'a', done: true }, { label: 'b', done: false }, { label: 'c', done: true }]);
  assert.match(block('lanes', 'Sales').warnings[0], /Take the order/);
  assert.equal(new Set(block('lanes', ':user: Sales: a\nStore: b\nSales: c').visual.items.map((i) => i.label)).size, 2);
  assert.deepEqual(block('kanban', 'To do:\n- x\nDone:\n- y\n- z').visual.sides.map((s) => [s.name, s.items.length]), [['To do', 1], ['Done', 2]]);
  assert.deepEqual(spokenParts(block('process', 'Order: We call\nPack')).slice(1).map((p) => [p.text, p.step]), [['Order၊ We call', 0], ['Pack', 1]]);
});

test('marketing blocks', () => {
  assert.deepEqual([kept('10,000', '2,500'), kept('1000', '5'), kept('10', '20'), kept('', '5')], ['25%', '0.5%', '', '']);
  assert.deepEqual([percentOff('40,000 Ks', '30,000 Ks'), percentOff('$10', '$10'), percentOff('$10', 'Free'), percentOff(undefined, '$5')], [25, 0, 0, 0]);
  const plans = block('pricing', 'Basic: $10\n- a\n:star: Pro: $25\n- b');
  assert.deepEqual([plans.visual.sides, plans.warnings], [[{ name: 'Basic', price: '$10', items: ['a'] }, { name: ':star: Pro', price: '$25', items: ['b'] }], []]);
  assert.match(block('pricing', 'Basic:\n- a').warnings[0], /needs a price/);
  assert.match(block('swot', 'Strengths:\n- a').warnings[0], /four names/);
  const offer = block('offer', 'title: Sale\nwas: $40\nnow: $30\nuntil: Friday');
  assert.deepEqual([offer.visual.was, offer.visual.now, offer.warnings], ['$40', '$30', []]);
  assert.deepEqual(spokenParts(offer).slice(1).map((p) => p.text), ['Sale', '$30', 'Friday']);
  assert.equal(entry(block('funnel', 'A: 10\nB: 5'), null).cues.length, 2);
});

test('a pause after a block with lists comes after all of them', () => {
  const [s] = parse('## A\n@group\n- x\n\n```compare\nA:\n- x\nB:\n- y\n```\n@wait 3\n@end');
  assert.deepEqual(s.visual.parts[1].waits, { 2: 3 });
});
