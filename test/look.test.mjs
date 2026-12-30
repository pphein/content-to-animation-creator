import { SEASONS } from '../public/season.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS, PLACES, STYLES, THEMES, contrast, resolveLook } from '../public/look.js';
import { tints } from '../public/motion-figure.js';
import { TEMPLATES } from '../public/templates.js';
import { parse } from '../public/parser.js';

function check(look) {
  const c = resolveLook(look);
  const label = JSON.stringify(look);
  for (const surface of [c.bg, c.panel]) {
    for (const name of ['text', 'dim', 'accent']) assert.ok(contrast(c[name], surface) >= 4.5, `${name} on ${surface} ${label}`);
    for (const [name, color] of Object.entries(c.code)) assert.ok(contrast(color, surface) >= 4.5, `code ${name} ${label}`);
  }
  assert.ok(contrast(c.onAccent, c.accent) >= 4.5, `onAccent ${label}`);
}

test('every theme is readable', () => Object.keys(THEMES).forEach((theme) => check({ theme })));

test('any background color is readable with any theme', () => {
  const steps = ['00', '40', '80', 'c0', 'ff'];
  for (const theme of Object.keys(THEMES)) for (const r of steps) for (const g of steps) for (const b of steps) check({ theme, background: `#${r}${g}${b}` });
});

test('templates parse cleanly and use looks that exist', () => {
  for (const t of TEMPLATES) {
    const scenes = parse(t.text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], t.name);
    if (t.text) assert.ok(scenes[t.show], t.name);
    assert.ok(!t.look.theme || THEMES[t.look.theme], t.name);
    assert.ok(!t.look.pattern || PATTERNS[t.look.pattern], t.name);
    assert.ok(!t.look.season || SEASONS[t.look.season], t.name);
    assert.ok(!t.look.style || STYLES[t.look.style], t.name);
  }
});

test('people have natural skin and hair on every theme', () => {
  const seen = { skin: new Set(), hair: new Set() };
  for (const theme of Object.keys(THEMES)) {
    const c = resolveLook({ theme });
    const k = tints(c);
    seen.skin.add(k.skin);
    seen.hair.add(k.hair);
    for (const part of [k.skin, k.hair]) assert.ok(contrast(part, c.bg) >= 1.35, `${theme} ${part}`);
    assert.ok(contrast(k.ink, k.skin) >= 4.5, theme);
  }
  assert.ok(seen.skin.size <= 2 && seen.hair.size <= 2, [...seen.skin, ...seen.hair].join());
});

test('a brand has a position, a style and a strength that are always valid', async () => {
  const { BRAND_PLACES, BRAND_STYLES, brandOf } = await import('../public/look.js');
  assert.deepEqual(brandOf({}), { style: 'solid', place: 'top-left', side: 'top', align: 'left', fills: false, alpha: 100 });
  for (const brandPlace of Object.keys(BRAND_PLACES)) assert.equal(brandOf({ brandPlace }).place, brandPlace);
  for (const brandStyle of Object.keys(BRAND_STYLES)) assert.equal(brandOf({ brandStyle }).style, brandStyle);
  assert.equal(brandOf({ brandStyle: 'watermark' }).alpha, 45);
  assert.equal(brandOf({ brandStyle: 'watermark', brandAlpha: 500 }).alpha, 80);
  assert.equal(brandOf({ brandStyle: 'solid', brandAlpha: 20 }).alpha, 100);
  assert.equal(brandOf({ brandStyle: 'constructor', brandPlace: 'toString' }).place, 'top-left');
});

test('the background fits every video shape', async () => {
  const { drawBackground, resolveLook } = await import('../public/look.js');
  const before = globalThis.OffscreenCanvas;
  const pen = new Proxy({}, { get: () => () => pen, set: () => true });
  globalThis.OffscreenCanvas = class { constructor(w, h) { Object.assign(this, { w, h }); } getContext() { return pen; } };
  try {
    const c = resolveLook({ theme: 'plum' });
    for (const [w, h] of [[1080, 1080], [1080, 1920], [1080, 1350], [1920, 1080], [1080, 1080]]) {
      let drawn;
      drawBackground({ drawImage: (canvas) => { drawn = [canvas.w, canvas.h]; } }, c, w, h);
      assert.deepEqual(drawn, [w, h]);
    }
  } finally { globalThis.OffscreenCanvas = before; }
});

test('every place fits every shape, and its colors keep all texts readable', async () => {
  const { drawBackground } = await import('../public/look.js');
  const { placeColors } = await import('../public/places.js');
  const before = globalThis.OffscreenCanvas;
  const pen = new Proxy({}, { get: () => () => pen, set: (_, k, v) => { assert.notEqual(v, undefined, String(k)); return true; } });
  globalThis.OffscreenCanvas = class { getContext() { return pen; } };
  try {
    for (const place of Object.keys(PLACES)) for (const [w, h] of [[1080, 1080], [1080, 1920], [1080, 1350], [1920, 1080]]) drawBackground({ drawImage() {} }, resolveLook({ theme: 'plum', place }), w, h);
  } finally { globalThis.OffscreenCanvas = before; }
  for (const theme of Object.keys(THEMES)) {
    const c = resolveLook({ theme, place: 'office' });
    const { light, ...colors } = placeColors(c);
    for (const [name, color] of Object.entries(colors)) for (const ink of [c.text, c.accent, ...Object.values(c.tones)]) assert.ok(contrast(ink, color) >= 3.4, `${theme} ${name} ${ink}`);
  }
  assert.equal(resolveLook({ place: 'moon' }).place, 'none');
});

test('other names of a place work too', async () => {
  const { PLACE_ALSO } = await import('../public/places.js');
  const { parse } = await import('../public/parser.js');
  for (const [said, place] of Object.entries(PLACE_ALSO)) {
    assert.ok(PLACES[place], said);
    const [scene] = parse(`# Hi\n@place ${said}`);
    assert.deepEqual([scene.warnings, scene.look?.place], [[], place], said);
  }
});
