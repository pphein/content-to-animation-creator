import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { photosInRecap, usePictures } = await import('../public/pictures.js');
const { suggest } = await import('../public/suggest.js');
const { crc32, slidesOf, zip } = await import('../public/slides.js');
const { spokenParts } = await import('../public/speech.js');
const { INSTAGRAM_TEMPLATES } = await import('../public/templates-instagram.js');
const { buildTimeline, entry } = await import('../public/timeline.js');

const block = (type, body) => parse(`## A\n\`\`\`${type}\n${body}\n\`\`\``)[0];

test('a recap has pages, some with a photo', () => {
  const s = block('recap', 'title: 2026\nJanuary: The start | Shop\nJune: Best day');
  assert.deepEqual([s.visual.title, s.visual.items, s.warnings], ['2026', [{ label: 'January', value: 'The start', photo: 'shop' }, { label: 'June', value: 'Best day' }], []]);
  assert.ok(!JSON.stringify(spokenParts(s)).includes('shop'));
  assert.equal(entry(s, null).cues.length, 2);
});

test('photos go to the lines of a recap', () => {
  const text = '## A\n\n```recap\ntitle: T\nJanuary: \nJune: New | old\nDecember: Bye\n```\n\nafter';
  const put = (names, where, from = text) => { const r = photosInRecap(from, from.indexOf(where), names); return r && [from.slice(0, r.from) + r.insert + from.slice(r.to), r]; };
  const [all, r] = put(['a', 'b', 'c'], 'title');
  assert.equal(all, '## A\n\n```recap\ntitle: T\nJanuary: | a\nJune: New | old\nDecember: Bye | b\nc: | c\n```\n\nafter');
  assert.equal(all.slice(0, r.caret).split('\n').at(-1), 'c: | c');
  assert.deepEqual(parse(all)[0].warnings, []);
  assert.deepEqual(parse(all)[0].visual.items[0], { label: 'January', value: '', photo: 'a' });
  const [one, q] = put(['a'], 'January');
  assert.match(one, /January: \| a\nJune: New \| old\nDecember: Bye\n/);
  assert.match(one.slice(0, q.caret), /December: Bye$/); // the next photo goes there
  assert.match(put(['z'], 'June')[0], /June: New \| z\n/);
  usePictures({ shop: {}, team: {} });
  assert.deepEqual(suggest('```recap\nMay: x | sh', 20).items.map((i) => i.label), ['shop']);
  assert.equal(put(['a'], '## A'), null);
  assert.equal(put(['a'], 'after'), null);
  assert.equal(put(['a'], 'x', '```js\nx\n```'), null);
  for (const start of ['```recap', '```recap\n', '```recap\nMay']) assert.ok(put(['a'], '```', start)[0].startsWith('```recap\n') && /\| a\n?$/.test(put(['a'], '```', start)[0]), start);
  assert.equal(put(['a'], '```', '```recap\n```')[0], '```recap\na: | a\n```');
});

test('question and slider stickers', () => {
  const s = block('ask', 'title: Ask\nquestion: How?\nanswer: Slowly');
  assert.deepEqual([s.visual.title, s.visual.items.map((i) => i.label), s.warnings], ['Ask', ['How?', 'Slowly'], []]);
  assert.match(block('ask', 'answer: x').warnings[0], /question:/);
  const slider = (body) => block('slider', body);
  assert.deepEqual((({ question, icon, value }) => [question, icon, value])(slider('question: Good?').visual), ['Good?', 'heart', 80]);
  assert.deepEqual([slider('question: Q\nicon: :flame:\nvalue: 35%').visual.icon, slider('question: Q\nvalue: 35%').visual.value], ['flame', 35]);
  assert.match(slider('question: Q\nvalue: 300').warnings[0], /0 to 100/);
  assert.match(slider('question: Q\nicon: nothing-like-it').warnings[0], /No icon/);
});

test('icons of a follow scene', () => {
  assert.deepEqual(block('follow', 'title: A\nicons: like, Save').visual.icons, ['like', 'save']);
  const bad = block('follow', 'title: A\nicons: toString');
  assert.match(bad.warnings[0], /like, comment, share, send, save/);
  assert.equal(bad.visual.icons, undefined);
});

test('a swipe post has a picture for each thing that is shown apart', () => {
  const count = (text) => slidesOf(buildTimeline(parse(text), [])).length;
  assert.equal(count('## A\n- x\n- y\n\n## B\n> q'), 2);
  assert.equal(count('```recap\nJan: a\nFeb: b\nMar: c\n```'), 3);
  assert.equal(count('```picture\na\nb\n```'), 2);
  assert.equal(count('```picture polaroid\na\nb\n```'), 1);
  const [ask, answer] = slidesOf(buildTimeline(parse('```quiz\nquestion: Q\n- a\n- [x] b\n```'), []));
  assert.deepEqual([ask.entry.cover, answer.entry.cover], [true, false]);
  for (const t of INSTAGRAM_TEMPLATES) for (const { entry: e, t: at } of slidesOf(buildTimeline(parse(t.text), []))) assert.ok(at >= 0 && at < e.dur, t.name);
});

test('a ZIP file has its files and their checks', async () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(crc32(bytes), 0xcbf43926);
  const view = new DataView(await zip([{ name: 'a.jpg', bytes }, { name: 'b.jpg', bytes }]).arrayBuffer());
  const end = view.byteLength - 22;
  assert.deepEqual([view.getUint32(0, true), view.getUint32(end, true), view.getUint16(end + 10, true)], [0x04034b50, 0x06054b50, 2]);
  assert.equal(view.getUint32(view.getUint32(end + 16, true), true), 0x02014b50);
});

test('Instagram templates are short and clean', () => {
  for (const { name, text } of INSTAGRAM_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    const { total } = buildTimeline(scenes, []);
    assert.ok(total >= 12 && total <= 45, `${name}: ${total.toFixed(1)} s`);
  }
});
