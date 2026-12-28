import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse, settingEdit } = await import('../public/parser.js');
const { FONTS, familyOf, fontsIn } = await import('../public/fonts.js');
const { resolveLook, STYLES } = await import('../public/look.js');
const { MONO, SANS, layout, setFont } = await import('../public/text.js');
const { talkChunks } = await import('../public/render.js');

const fonts = (text) => parse(text).map((s) => s.font);

test('every font has its files, and a licence', () => {
  for (const { files } of Object.values(FONTS)) for (const [, file, weights] of files) {
    for (const w of Object.values(weights)) assert.ok(existsSync(new URL(`../public/fonts/${file}-${w}-normal.woff2`, import.meta.url)), `${file} ${w}`);
    assert.ok(existsSync(new URL(`../public/fonts/LICENSE-${file.replace(/-(latin|myanmar)$/, '')}.txt`, import.meta.url)), file);
  }
  assert.equal(familyOf('toString'), null);
});

test('a video has a font, otherwise it is the one of the style', () => {
  assert.equal(resolveLook({ style: 'terminal' }).family, MONO);
  assert.equal(resolveLook({ style: 'terminal', font: 'auto' }).family, STYLES.terminal.family);
  assert.equal(resolveLook({ style: 'terminal', font: 'serif' }).family, FONTS.serif.family);
});

test('a font is for one scene: under its heading, or right above or below its block', () => {
  assert.deepEqual(fonts('## A\n@font serif\n- x\n\n## B\n- y'), ['serif', undefined]);
  assert.deepEqual(fonts('## A\n- x\n\n@font serif\n> q'), [undefined, 'serif']);
  assert.deepEqual(fonts('## A\n- x\n@font serif\n\n> q'), ['serif', undefined]);
  assert.deepEqual(fonts('## A\none\n\n@font narrow\ntwo\n\nthree'), [undefined, 'narrow', undefined]);
  assert.deepEqual(fonts('@font mono\n- x'), ['mono']);
  assert.deepEqual(fonts('- x\n\n@font mono\n## B\n- y'), ['mono', undefined]);
  const both = parse('## A\n- x\n\n@font serif\n@transition wipe\n> q')[1];
  assert.deepEqual([both.font, both.transition, both.line], ['serif', 'wipe', 3]);
  assert.match(parse('## A\n@font comic\nx')[0].warnings[0], /Unknown font "comic"/);
});

test('in a group, a font is for the block below it', () => {
  const [s] = parse('## A\n@font narrow\n\n@group\n@font handwriting\n> q\n\n- a\n\n@view\n@font mono\n- b\n@end');
  assert.equal(s.font, 'narrow');
  assert.deepEqual(s.visual.parts.map((p) => p.font), ['handwriting', undefined, 'mono']);
  assert.deepEqual(s.visual.parts.map((p) => p.view), [undefined, undefined, true]);
  assert.deepEqual(fontsIn({ font: 'serif' }, [s]).sort(), ['handwriting', 'mono', 'narrow', 'serif']);
  assert.deepEqual(fontsIn({ font: 'auto' }, parse('x')), []);
});

test('the font of a scene can be set, changed and removed', () => {
  const apply = (text, i, value) => { const e = settingEdit(text, i, 'font', value); return e && text.slice(0, e.from) + e.insert + text.slice(e.to); };
  for (const [text, i] of [['## A\n- x\n\n> q\n\n## B\ny', 0], ['## A\n- x\n\n> q\n\n## B\ny', 1], ['## A\n- x\n\n> q\n\n## B\ny', 2], ['one\n\ntwo', 1], ['## A\n@group\n@font mono\n- x\n\n> q\n@end\n\n## B\nz', 0]]) {
    const set = apply(text, i, 'serif');
    assert.deepEqual(fonts(set), fonts(text).map((f, k) => (k === i ? 'serif' : f)), text);
    assert.deepEqual(fonts(apply(set, i, 'mono')), fonts(text).map((f, k) => (k === i ? 'mono' : f)));
    assert.equal(apply(set, i, null), text);
  }
  assert.equal(fonts(apply('## A\n- x\n\n@font serif\n> q', 1, null))[1], undefined);
});

test('the font does not change how speech is divided', () => {
  const [scene] = parse('A long sentence that goes on for a while so that it needs many lines. '.repeat(9));
  const usual = talkChunks(scene);
  setFont(FONTS.serif.family);
  assert.deepEqual(talkChunks(scene), usual);
  assert.equal(layout('x', { size: 20, maxWidth: 99 }).family, FONTS.serif.family);
  setFont(null);
  assert.equal(layout('x', { size: 20, maxWidth: 99 }).family, SANS);
});
