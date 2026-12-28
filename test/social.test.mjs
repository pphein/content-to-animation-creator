import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { postText } = await import('../public/post.js');
const { musicLevels } = await import('../public/sound.js');
const { spokenParts } = await import('../public/speech.js');
const { wordsOf } = await import('../public/text.js');
const { buildTimeline, entry } = await import('../public/timeline.js');
const { TEMPLATES } = await import('../public/templates.js');

const block = (type, body) => parse(`## A\n\`\`\`${type}\n${body}\n\`\`\``)[0];

test('a chat has two sides, a title and only reads the messages', () => {
  const s = block('chat', 'title: Shop\nCustomer: Is it 9:30?\nMe: Yes\nသေချာလား\nCustomer: ');
  assert.deepEqual([s.visual.title, s.visual.items.map((i) => [i.label, i.who, i.mine]), s.warnings], ['Shop', [['Is it 9:30?', 'Customer', false], ['Yes', 'Me', true], ['သေချာလား', 'Me', true]], []]);
  assert.deepEqual(spokenParts(s).slice(1).map((p) => p.text), ['Is it 9:30?', 'Yes', 'သေချာလား']);
  assert.match(block('chat', 'hello').warnings[0], /name/);
  assert.equal(entry(s, null).cues.length, 3);
});

test('a follow scene', () => {
  const s = block('follow', 'title: More?\nname: My Page\nbutton: Follow');
  assert.deepEqual([s.visual.title, s.visual.name, s.visual.button, s.warnings], ['More?', 'My Page', 'Follow', []]);
});

test('every word of a caption has a time in order', () => {
  assert.deepEqual(wordsOf('Hello, big world!'), ['Hello,', 'big', 'world!']);
  const text = 'First sentence here. This is the second one, and it is longer than a caption can be on one screen. ဒါက မြန်မာစာ ဖြစ်ပါတယ်။';
  const s = parse(`## A\n\n${text}\n\n- x`)[0];
  const marks = [[0, 0], [18, 4], [90, 9]];
  for (const take of [null, { duration: 12 }, { duration: 12, auto: true, marks }]) {
    const e = entry(s, take);
    assert.ok(e.captions.length > 1);
    e.captions.forEach((cap, i) => {
      const end = (e.captions[i + 1]?.at ?? e.dur) - cap.at;
      assert.ok(cap.pace.length && Math.abs(cap.pace[0][1]) < 0.01);
      cap.pace.forEach(([n, at], k) => assert.ok(at <= end + 0.01 && (!k || (at >= cap.pace[k - 1][1] && n > cap.pace[k - 1][0])), `${i} ${k}`));
    });
  }
  const talk = entry(parse('Only text, which is read and shown large.')[0], null);
  assert.equal(talk.pace.length, 1);
  assert.equal(talk.pace[0].length, 8);
});

test('the last scene knows the first one, and looping music does not fade', () => {
  const { entries } = buildTimeline(parse('## A\nx\n\n## B\ny'), []);
  assert.equal(entries[1].loop, entries[0]);
  assert.equal(entries[0].loop, undefined);
  const end = (loop) => musicLevels([], 0, 10, 1, loop).at(-6);
  assert.ok(end(true) > end(false));
});

test('the text of a post says only what the script says', () => {
  const scenes = parse('# Big **sale**\n\nCome today.\n\n## Bags\n\n```offer\ntitle: Bag\nwas: $40\nnow: $30\n```\n\n```cta\ntitle: Order now\nlink: example.com\n```');
  const look = { season: '11.11', brand: 'My Shop' };
  assert.equal(postText(scenes, look, 'tiktok'), 'Big sale\n\nOrder now example.com\n\n#1111sale #MyShop #Promotion');
  const long = postText(scenes, look, 'facebook');
  assert.match(long, /Come today\./);
  assert.match(long, /• Bags: Bag – \$40 → \$30/);
  assert.equal(postText([], {}, 'tiktok'), '');
  for (const t of TEMPLATES) if (t.text) for (const app of ['tiktok', 'facebook']) assert.ok(!/undefined|null|\*\*|#\s|NaN/.test(postText(parse(t.text), t.look, app)), t.name);
});
