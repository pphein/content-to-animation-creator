import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse, settingEdit } = await import('../public/parser.js');
const { buildTimeline, entry } = await import('../public/timeline.js');
const { TEMPLATES } = await import('../public/templates.js');
const { suggest } = await import('../public/suggest.js');

const times = (text) => parse(text).map((s) => s.time);
const apply = (text, i, n) => { const e = settingEdit(text, i, 'time', n); return e && text.slice(0, e.from) + e.insert + text.slice(e.to); };

test('@time belongs to one scene', () => {
  assert.deepEqual(times('## A\n@time 8\nhello\n\n## B\nx'), [8, undefined]);
  assert.deepEqual(times('## A\none\n@time 5\n\ntwo\n\nthree\n@time 7.5 s'), [5, undefined, 7.5]);
  assert.deepEqual(times('## A\n- x\n@time 4\n\n> q\n@time 6'), [4, 6]);
  assert.deepEqual(times('---\n@time 9\n\n> q'), [9]);
  assert.deepEqual(times('## A\n@group\n- x\n\n> q\n@end\n@time 12\n\n## B'), [12, undefined]);
  assert.equal(parse('## A\nhello\n@time 5')[0].narration, 'hello');
});

test('wrong times explain themselves', () => {
  for (const bad of ['0', '1', '301', 'long', '8px', '1:30']) {
    const [s] = parse(`## A\n@time ${bad}\nx`);
    assert.equal(s.time, undefined, bad);
    assert.match(s.warnings[0], /2 to 300 seconds/, bad);
  }
});

test('a scene lasts for its time, but never cuts a voice', () => {
  const [s] = parse('## A\n@time 10\n\n- a\n- b\n- c');
  const alone = entry(s, null);
  assert.equal(alone.dur, 10);
  assert.ok(alone.cues.length === 3 && alone.cues.every((c) => c < 10));
  const take = { duration: 4, cues: [0, 1, 2] };
  assert.equal(entry(s, take).dur, 10);
  assert.deepEqual(entry(s, take).cues, entry({ ...s, time: undefined }, take).cues);
  assert.equal(entry(s, { duration: 14, cues: [] }).dur, 14.75);
  const { entries, total } = buildTimeline(parse('## A\n@time 5\nx\n\n## B\n@time 6\ny'), []);
  assert.deepEqual([entries[1].start, total], [5, 11]);
});

test('the time of every scene in every template can be set, changed and removed', () => {
  for (const { name, text } of TEMPLATES.filter((t) => t.text)) {
    parse(text).forEach((_, i) => {
      const set = apply(text, i, 8);
      if (set === null) { assert.ok(parse(text)[i].visual.items?.length, `${name} ${i}`); return; } // part of a long list
      assert.equal(times(set)[i], 8);
      assert.equal(times(apply(set, i, 12.5))[i], 12.5);
      assert.equal(apply(set, i, null), text, `${name} ${i}`);
    });
  }
});

test('several times for one scene become one', () => {
  const text = '@time 4\n## A\n@time 5\nx\n@time 6\ny';
  assert.equal(times('## A\n@time 5\n@time 6\nx')[0], 6);
  assert.equal(apply('## A\n@time 5\n@time 6\nx', 0, null), '## A\nx');
  assert.equal(times(apply(text, 0, 9))[0], 9);
  assert.equal(apply('@time 5\n\nx', 0, null), '\nx');
  assert.equal(apply('## A\nx', 0, null), null);
});

test('times are suggested', () => {
  assert.ok(suggest('@ti', 3).items.some((i) => i.label === 'time'));
  assert.deepEqual(suggest('@time 1', 7).items.map((i) => i.label), ['10', '15']);
});
