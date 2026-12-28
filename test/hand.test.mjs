import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { FONTS, fontsIn } = await import('../public/fonts.js');
const { resolveLook } = await import('../public/look.js');
const { parse } = await import('../public/parser.js');
const { HAND_TEMPLATES } = await import('../public/templates-hand.js');
const { writingTime } = await import('../public/text.js');
const { buildTimeline } = await import('../public/timeline.js');

test('the handwritten style brings its font, and a chosen font wins', () => {
  assert.equal(resolveLook({ style: 'handwritten' }).family, FONTS.handwriting.family);
  assert.equal(resolveLook({ style: 'handwritten', font: 'serif' }).family, FONTS.serif.family);
  assert.equal(resolveLook({ style: 'clean' }).pen, undefined);
  const scenes = parse('## A\n@style handwritten\n@pattern notebook\n- a');
  assert.deepEqual([scenes[0].warnings, scenes[0].look.style], [[], 'handwritten']);
  assert.deepEqual([fontsIn({}, scenes), fontsIn({ style: 'handwritten' }, parse('## B')), fontsIn({}, parse('## B'))], [['handwriting'], ['handwriting'], []]);
});

test('writing takes longer for a longer text, within limits', () => {
  const time = (...widths) => writingTime({ size: 50, lines: widths.map((width) => ({ width })) });
  assert.equal(time(10), 0.5);
  assert.ok(time(600) < time(600, 300));
  assert.equal(time(9000), 2.6);
});

test('handwriting templates are clean and short', () => {
  assert.equal(HAND_TEMPLATES.length, 5);
  for (const { name, text, look, show } of HAND_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    assert.ok(scenes[show] && look.style === 'handwritten', name);
    assert.ok(scenes.length >= 3 && scenes.every((s) => !s.heading || !['quote', 'follow', 'poll', 'quiz'].includes(s.visual.type)), name);
    const { total } = buildTimeline(scenes, []);
    assert.ok(total >= 10 && total <= 60, `${name}: ${total.toFixed(1)} s`);
  }
});
