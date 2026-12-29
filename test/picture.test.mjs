import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { nameFor, usePictures } = await import('../public/pictures.js');
const { spokenParts, synthesize } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');
const { entry } = await import('../public/timeline.js');
const { PICTURE_MODES, TOGETHER, screensOf } = await import('../public/pictures.js');
const { slidesOf } = await import('../public/slides.js');
const { buildTimeline } = await import('../public/timeline.js');
const { PHOTOS, SCREENS } = await import('../public/sample-pictures.js');
const { EXAMPLES } = await import('../public/guide.js');
const { MOTIONS } = await import('../public/motion.js');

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

test('every style can be written, is suggested and has a card in the guide', () => {
  for (const mode of Object.keys(PICTURE_MODES)) {
    const s = block('a\nb', ` ${mode}`);
    assert.equal(s.visual.mode, mode);
    assert.deepEqual(s.warnings, [], mode);
    assert.ok(EXAMPLES.some((x) => x.text.includes(`\`\`\`picture ${mode}\n`)), mode);
    const typed = `\`\`\`picture ${mode.slice(0, -1)}`;
    assert.ok(suggest(typed, typed.length).items.some((i) => i.label === mode), mode);
  }
  for (const said of ['zoom in', 'Zoom-In', 'zoomin']) assert.equal(block('a', ` ${said}`).visual.mode, 'zoom-in');
});

test('styles warn when there are too few or too many pictures', () => {
  assert.match(block('a', ' compare').warnings[0], /two pictures/);
  assert.equal(block('a\nb\nc', ' compare').visual.items.length, 2);
  assert.deepEqual(block('a\nb\nc\nd\ne\nf\ng\nh\ni', ' grid').warnings, []);
  assert.match(block('a\nb\nc\nd\ne\nf\ng').warnings[0], /More than 6/);
});

test('pictures that stay together are one swipe picture, the others one each', () => {
  for (const mode of Object.keys(PICTURE_MODES)) {
    const slides = slidesOf(buildTimeline([block('a\nb', ` ${mode}`)], []));
    assert.equal(slides.length, TOGETHER.includes(mode) ? 1 : 2, mode);
  }
});

test('pictures in the guide are samples that exist', () => {
  for (const [drawing] of Object.values(PHOTOS)) assert.ok(MOTIONS.includes(drawing), drawing);
  for (const { text } of EXAMPLES) for (const s of parse(text)) if (s.visual.type === 'picture') for (const { name } of s.visual.items) assert.ok(PHOTOS[name] || SCREENS[name], name);
});

test('many pictures scroll, and every one of them is on a screen', () => {
  const many = (n, mode) => block(Array.from({ length: n }, (_, i) => `p${i}`).join('\n'), ` ${mode}`);
  assert.deepEqual(screensOf(many(12, 'mosaic').visual), [[0, 4], [4, 4], [8, 4]]);
  assert.deepEqual(screensOf(many(5, 'mosaic').visual), [[0, 5]]);
  assert.deepEqual(screensOf(many(11, 'grid').visual), [[0, 6], [6, 5]]);
  for (const mode of ['grid', 'circle', 'mosaic', 'list', 'gallery']) {
    for (let n = 1; n < 40; n++) assert.equal(screensOf(many(n, mode).visual).reduce((sum, [first, count]) => { assert.equal(first, sum); return sum + count; }, 0), n);
    assert.deepEqual(many(20, mode).warnings, []);
  }
  // A swipe post has one picture for each screen.
  assert.equal(slidesOf(buildTimeline([many(12, 'mosaic')], [])).length, 3);
});
