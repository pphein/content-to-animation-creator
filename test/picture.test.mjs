import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { nameFor, usePictures } = await import('../public/pictures.js');
const { spokenParts, synthesize } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');
const { entry } = await import('../public/timeline.js');

const block = (body, info = '') => parse(`## A\n\`\`\`picture${info}\n${body}\n\`\`\``)[0];

test('a picture block has names, captions and a way to show them', () => {
  const s = block('Shop: Our **shop**\nphoto-2');
  assert.deepEqual(s.visual, { type: 'picture', mode: 'zoom', items: [{ name: 'shop', label: 'Our **shop**' }, { name: 'photo-2', label: '' }] });
  for (const mode of ['still', 'full', 'carousel']) assert.equal(block('a\nb', ` ${mode}`).visual.mode, mode);
  assert.match(block('a', ' carousel').warnings[0], /two or more/);
  assert.equal(entry(block('a\nb\nc', ' carousel'), null).cues.length, 2);
  assert.match(block('a', ' round').warnings[0], /carousel, still, full/);
  assert.match(block('my photo.jpg').warnings[0], /not the name of a picture/);
  assert.match(block('').warnings[0], /empty/);
  assert.match(parse('## A\n![x](https://a.b/c.png)\ntext')[0].warnings[0], /Picture button/);
});

test('the first picture is there from the start, each other one is a step', () => {
  assert.equal(entry(block('a'), null).cues.length, 0);
  assert.equal(entry(block('a\nb\nc'), null).cues.length, 2);
  assert.ok(entry(block('a\nb\nc'), null).dur > 7);
  assert.deepEqual(spokenParts(block('a: One\nb: Two')).map((p) => [p.text, p.step]), [['A', undefined], ['One', -1], ['Two', 0]]);
  const group = parse('## A\n@group\n- x\n\n```picture\na: One\nb: Two\n```\n@end')[0];
  assert.equal(entry(group, null).cues.length, 3);
  assert.deepEqual(spokenParts(group).map((p) => p.step), [undefined, 0, 1, 2]);
});

test('every picture is shown for the same time, the first one too', () => {
  for (const info of ['', ' still', ' full', ' carousel']) {
    const e = entry(block('a\nb\nc\nd', info), null);
    const shown = [0.25, ...e.cues, 0.25 + e.voice].map((at, i, all) => all[i + 1] - at).slice(0, -1);
    assert.equal(shown.length, 4);
    for (const s of shown) assert.ok(Math.abs(s - shown[0]) < 0.01 && s > 2, `${info} ${shown}`);
  }
});

test('the auto voice gives every picture time, also without a caption', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async (_, { body }) => ({ ok: true, json: async () => JSON.parse(body).texts.map(() => btoa('x')) });
  const rate = 1000;
  const half = async () => ({ sampleRate: rate, getChannelData: () => new Float32Array(rate / 2).fill(0.5) }); // half a second each
  try {
    for (const body of ['a: One\nb\nc: Three', 'a: One\nb: Two\nc', 'a\nb\nc']) {
      const scene = block(body, ' carousel');
      const made = await synthesize(scene, { voice: 'en-US-AndrewNeural', rate: 0, pitch: 0 }, [], half);
      const e = entry(scene, { duration: made.samples.length / rate, cues: made.cues });
      const ends = [...e.cues.slice(1), e.dur];
      assert.equal(e.cues.length, 2, body);
      assert.ok(e.cues[0] >= 2, body);
      ends.forEach((end, i) => assert.ok(end - e.cues[i] >= 1.99, `${body}: ${e.cues} ${e.dur}`));
    }
  } finally { globalThis.fetch = real; }
});

test('files get names that a script can use', () => {
  assert.equal(nameFor('Shop Front (2).JPG', []), 'shop-front-2');
  assert.equal(nameFor('ဆိုင်.png', ['picture']), 'picture-2');
  assert.equal(nameFor('a.png', ['a', 'a-2']), 'a-3');
  for (const n of ['x'.repeat(80), '--a--', '.png', 'IMG_2024.heic']) assert.deepEqual(block(nameFor(n, [])).warnings, [], n);
});

test('names of pictures are suggested', () => {
  usePictures({ shop: {}, logo: {} });
  const text = '```picture\nsh';
  assert.deepEqual(suggest(text, text.length).items.map((i) => i.insert), ['shop: ']);
  assert.deepEqual(suggest('```picture f', 12).items.map((i) => i.label), ['full']);
  usePictures({});
});
