import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { entry } = await import('../public/timeline.js');
const { hasWords, sourceOf, spokenParts, synthesize } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');

const one = (text) => { const all = parse(text); assert.equal(all.length, 1, text); return all[0]; };
const near = (a, b, message) => assert.ok(Math.abs(a - b) < 0.02, `${message ?? ''} ${a} is not ${b}`);
const GROUP = '## Q\n@group\n> What is it?\n\nW1\n- one\n- two\n\nW2\n```motion\nserver: S\nI\ndatabase: D\n```\nW3\n@end';
const fill = (w = {}) => GROUP.replace('W1', w.a ?? '').replace('W2', w.b ?? '').replace('\nI\n', w.inside ? `\n${w.inside}\n` : '\n').replace('W3', w.end ?? '');

test('a pause moves everything after it, and makes the scene longer', () => {
  const plain = entry(one(fill()), null);
  for (const [w, from] of [[{ a: '@wait 3' }, 1], [{ b: '@wait 3' }, 3], [{ inside: '@wait 3' }, 4], [{ end: '@wait 3' }, 5]]) {
    const scene = one(fill(w));
    assert.deepEqual(scene.warnings, []);
    const e = entry(scene, null);
    assert.equal(e.cues.length, plain.cues.length);
    e.cues.forEach((c, k) => near(c, plain.cues[k] + (k >= from ? 3 : 0), `${JSON.stringify(w)} step ${k}`));
    assert.ok(e.dur >= plain.dur + 2.99, JSON.stringify(w));
  }
});

test('pauses work in motion and flow blocks without a group', () => {
  const motion = one('## A\n```motion\nserver: S\n@wait 2\nserver: S -> database: D\n```');
  assert.deepEqual([motion.visual.items.length, motion.visual.waits, motion.warnings], [2, { 1: 2 }, []]);
  const flow = one('## A\n```flow\nA -> B -> C\n@wait 1.5s\nC -> D\n@wait 1\n```');
  assert.deepEqual([flow.visual.edges.length, flow.visual.waits], [3, { 2: 1.5, 3: 1 }]);
  const e = entry(flow, null);
  assert.ok(e.cues[2] - e.cues[1] > 1.5);
  assert.ok(e.cues[1] - e.cues[0] < 1.5 || e.cues[1] - e.cues[0] < e.cues[2] - e.cues[1]);
});

test('wrong pauses are reported', () => {
  assert.match(one('## A\n@wait 2\n- x').warnings[0], /between @group and @end/);
  for (const w of ['@wait', '@wait 99', '@wait soon', '@wait 0']) assert.match(one(fill({ a: w })).warnings[0], /0\.5 to 30 seconds/, w);
  assert.match(one('## A\n```motion\nserver\n@wait x\n```').warnings[0], /0\.5 to 30/);
  assert.equal(one('## A\n```js\n@wait 2\n```').visual.waits, undefined);
});

test('a pause is never read aloud, however it is written', () => {
  const said = (text) => parse(text).flatMap((s) => spokenParts(s)).some((p) => /wait/i.test(p.text));
  const group = (x) => `## A\n@group\nHello.\n\n${x}\n@end`;
  for (const w of ['@wait 3', '@wait3', '@wait: 3', '@wait(3)', '@wait = 3s', '  @wait 3', '- @wait 3', '@WAIT 3 seconds']) {
    const [scene] = parse(group(`- a\n${w}\n- b`));
    assert.deepEqual([scene.visual.parts?.map((p) => p.waits), scene.warnings], [[undefined, { 0: 3 }], []], w);
    assert.ok(!said(group(`- a\n${w}\n- b`)), w);
  }
  assert.deepEqual(parse(group('> a\n> @wait 3\n> b'))[0].visual.parts.map((p) => [p.text, p.waits]), [['a', undefined], ['b', { 0: 3 }]]);
  const [inside] = parse(group('Say this. @wait 3 Then that.\n- b'));
  assert.equal(inside.narration, 'Hello. Say this. Then that.');
  assert.match(inside.warnings[0], /own line/);
  assert.equal(parse('Write `@wait 3` here, please @waiter.')[0].narration, 'Write `@wait 3` here, please @waiter.');
});

test('a scene without words is known', () => {
  const v = 'en-US-AndrewNeural';
  assert.equal(hasWords(one('@group\n@view\n> 2 + 3 = ?\n@wait 3\n@view\n- The answer is 5\n@end'), [], v), false);
  assert.equal(hasWords(one('@group\n@view\n> q\n@wait 3\n- The answer is 5\n@end'), [], v), true);
});

test('@time stays the length of the scene when there is room for the pause', () => {
  near(entry(one(`${fill({ a: '@wait 2' }).replace('## Q', '## Q\n@time 15')}`), null).dur, 15);
});

test('the auto voice is quiet during a pause', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async (_, { body }) => ({ ok: true, json: async () => JSON.parse(body).texts.map(() => btoa('x')) });
  const rate = 1000;
  const second = async () => ({ sampleRate: rate, getChannelData: () => new Float32Array(rate).fill(0.5) });
  const make = async (scene) => { const m = await synthesize(scene, { voice: 'en-US-AndrewNeural', rate: 0, pitch: 0 }, [], second); return { ...m, e: entry(scene, { auto: true, duration: m.samples.length / rate, cues: JSON.parse(JSON.stringify(m.cues)), marks: m.marks }) }; };
  try {
    const plain = await make(one(fill()));
    for (const [w, from] of [[{ a: '@wait 3' }, 1], [{ b: '@wait 3' }, 3], [{ inside: '@wait 3' }, 4]]) {
      const { e, samples } = await make(one(fill(w)));
      e.cues.forEach((c, k) => near(c, plain.e.cues[k] + (k >= from ? 3 : 0), `${JSON.stringify(w)} ${k}`));
      const quiet = samples.slice(Math.round((e.cues[from] - 0.25 - 2.9) * rate), Math.round((e.cues[from] - 0.3) * rate));
      assert.ok(quiet.length > 2500 && quiet.every((x) => !x), 'silent');
    }
    const longer = ((await make(one(fill({ end: '@wait 3' })))).samples.length - plain.samples.length) / rate;
    assert.ok(longer >= 3 && longer < 3.4, `end: ${longer}`); // with the usual gap after the last words
    // With a script, blocks are not read. The pause is still there.
    const talk = '## A\n@group\nHello there.\nX\n```motion\nserver: S\n@wait 2\ndatabase: D\n```\n\nThe end.\n@end';
    const { e } = await make(one(talk.replace('X', '@wait 4')));
    assert.ok(e.cues[0] > 4.9, `after the words: ${e.cues}`);
    assert.ok(e.cues[1] >= e.cues[0] + 2, String(e.cues));
    const first = await make(one(talk.replace('Hello there.\nX', '@wait 4\nHello there.\n')));
    near(first.e.cues[0], 4.25, 'before the words');
    near(first.e.captions[0].at, 4.25, 'caption');
    const only = one('## A\nSome words.\n\n```motion\nserver: S\n@wait 2\ndatabase: D\n```');
    const lone = await make(only);
    assert.ok(lone.e.cues[1] >= 3 && lone.e.dur - lone.e.cues[1] >= 1.2, `${lone.e.cues} ${lone.e.dur}`);
  } finally { globalThis.fetch = real; }
});

test('a changed pause needs a new auto voice, a recording keeps its own times', () => {
  const [a, b, c] = ['', '@wait 2', '@wait 3'].map((w) => one(fill({ a: w })));
  assert.equal(new Set([a, b, c].map((s) => sourceOf(s, [], 'en-US-AndrewNeural'))).size, 3);
  assert.ok(!sourceOf(a, [], 'en-US-AndrewNeural').includes('wait'));
  assert.ok(spokenParts(a).every((p) => !p.wait));
  const take = { duration: 9, cues: [0, 1, 2, 3, 4] };
  assert.deepEqual(entry(b, take).cues, entry(a, take).cues);
});

test('pauses are suggested in groups, motion and flow, not in code', () => {
  const labels = (text) => suggest(text, text.length)?.items.map((i) => i.label);
  assert.ok(labels('@wa').includes('wait'));
  assert.deepEqual(labels('```motion\nserver\n@w'), ['wait']);
  assert.deepEqual(labels('```flow\nA -> B\n@wait '), ['1', '2', '3', '5']);
  assert.equal(labels('```js\n@w'), undefined);
});
