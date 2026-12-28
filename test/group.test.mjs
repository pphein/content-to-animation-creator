import test from 'node:test';
import assert from 'node:assert/strict';

// Captions are divided by their width, which needs a canvas.
globalThis.OffscreenCanvas = class { getContext() { return { measureText: (s) => ({ width: s.length * 20 }) }; } };
const { parse, rangeOf, visualsOf } = await import('../public/parser.js');
const { spokenParts, synthesize } = await import('../public/speech.js');
const { entry, stepCount } = await import('../public/timeline.js');
const { captionChunks } = await import('../public/render.js');

const TEXT = `## Login

@group

First said.

\`\`\`motion
girl typing: Su
server: API
\`\`\`

Then said. More.

- one
- two

\`\`\`js
let a = ":nope:";
\`\`\`

The end.

@end

After it.

## Next
- x`;

test('a group is one scene with several pictures', () => {
  const scenes = parse(TEXT);
  assert.deepEqual(scenes.map((s) => [s.heading, s.visual.type, s.narration]), [
    ['Login', 'group', 'First said. Then said. More. The end.'], ['Login', 'talk', 'After it.'], ['Next', 'bullets', '']]);
  assert.deepEqual(scenes.flatMap((s) => s.warnings), []);
  assert.deepEqual(visualsOf(scenes[0]).map((v) => [v.type, v.say]), [['motion', 'First said.'], ['bullets', 'Then said. More.'], ['code', undefined]]);
  assert.equal(scenes[0].visual.rest, 'The end.');
  assert.match(TEXT.slice(...rangeOf(scenes, 0, TEXT)), /^## Login[\s\S]*@end$/);
  assert.equal(stepCount(scenes[0]), 5); // 2 drawings, 2 items, the code
});

test('each paragraph is spoken when the block below it appears', () => {
  const [scene] = parse(TEXT);
  assert.deepEqual(captionChunks(scene), ['First said.', 'Then said. More.', 'The end.']);
  assert.deepEqual(spokenParts(scene).map((p) => [p.text, p.step]), [
    ['First said.', 0], ['Then said.', 2], ['More.', undefined], ['one', 2], ['two', 3], ['The end.', undefined]]);
});

test('@view shows a block without reading it', () => {
  const read = (text) => spokenParts(parse(text)[0]).map((p) => p.text);
  assert.deepEqual(read('@group\nHi.\n\n@view\n- a\n- b\n\n> q\n\n- c\n- d\n@end'), ['Hi.', 'q', 'c', 'd']);
  assert.deepEqual(read('@group view\nHi.\n\n- a\n\n> q\n@end'), ['Hi.']);
  assert.deepEqual(read('@view\n- a\n- b'), []); // also without a group
  assert.deepEqual(read('## A\nHi.\n\n@view\n- a'), ['Hi.']);
  assert.deepEqual(read('## A\nHi.\n\n- a'), ['Hi.', 'a']);
});

test('steps of a group are in order, with and without a voice', () => {
  const [scene] = parse(TEXT);
  const rising = (e) => { assert.equal(e.cues.length, 5); e.cues.forEach((q, i) => assert.ok(Number.isFinite(q) && q < e.dur && (!i || q >= e.cues[i - 1]), String(e.cues))); };
  rising(entry(scene, null));
  const cues = []; cues[0] = 0; cues[2] = 4; cues[3] = 6; // the auto voice leaves gaps
  const e = entry(scene, { duration: 12, cues: JSON.parse(JSON.stringify(cues)) });
  rising(e);
  assert.equal(e.cues[2], 4.25);
  assert.ok(e.cues[1] > 1 && e.cues[1] < 4 && e.cues[4] > 6.5);
  rising(entry(scene, { duration: 12, cues: [0.5, 2] })); // a recording with two steps marked
  rising(entry(scene, { duration: 12 }));
  const arrays = parse('@group\n```array\n1 2 : a\n2 1 : b\n```\n```array\n3\n```\n@end')[0];
  assert.equal(entry(arrays, null).cues.length, 3);
  assert.deepEqual(spokenParts(arrays).map((p) => p.step), [0, 1, 2]);
});

test('unfinished groups still work', () => {
  assert.deepEqual(parse('## A\n@group\n- a\n\n> b\n\n## B\n- c').map((s) => s.visual.type), ['group', 'bullets']); // a heading ends it
  const [one] = parse('## A\n@group\n- a\n@end');
  assert.equal(one.visual.type, 'bullets');
  assert.match(parse('## A\n@group\nhi\n@end')[0].warnings[0], /empty/);
  assert.match(parse('## A\n- a\n\n@end')[0].warnings[0], /no @group/);
  assert.deepEqual(parse('## A\n- a\n\n@group\n- b\n\n> c').map((s) => s.visual.type), ['bullets', 'group']);
  assert.match(parse('@group\n:nope: hi\n\n- a\n\n> b')[0].warnings[0], /nope/);
});

test('the auto voice shows a block when its paragraph starts', async () => {
  const [scene] = parse('@group\nHi there.\n\n- one\n- two\n\nCode now.\n\n```js\na\n```\n\nTalk.\n\n```dialogue\nboy: hey\n```\n@end');
  const second = { sampleRate: 1000, getChannelData: () => new Float32Array(1000).fill(0.5) };
  globalThis.fetch = async (_, { body }) => ({ ok: true, json: async () => JSON.parse(body).texts.map(() => 'AAAA') });
  const { cues } = await synthesize(scene, { voice: 'en-US-JennyNeural', rate: '+0%', pitch: '+0Hz' }, [], async () => second);
  const near = cues.map((q) => Math.round(q / 1.22)); // one second for each sentence, and a pause
  assert.deepEqual(near, [0, 2, 3, 5]);
});
