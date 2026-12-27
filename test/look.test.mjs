import test from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS, STYLES, THEMES, contrast, resolveLook } from '../public/look.js';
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
