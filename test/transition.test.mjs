import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse, settingEdit } = await import('../public/parser.js');
const { buildTimeline } = await import('../public/timeline.js');
const { TRANSITIONS, blend, transitionOf } = await import('../public/transitions.js');
const { suggest } = await import('../public/suggest.js');

test('a scene can have its own transition, the video has one for all', () => {
  const [a, b, bad] = parse('## A\nx\n\n## B\n@transition wipe\ny\n\n## C\n@transition spin\nz');
  assert.equal(transitionOf({}, a), 'rise');
  assert.equal(transitionOf({ transition: 'fade' }, a), 'fade');
  assert.equal(transitionOf({ transition: 'fade' }, b), 'wipe');
  assert.equal(transitionOf({ transition: 'toString' }, a), 'rise');
  assert.match(bad.warnings[0], /Unknown transition "spin"/);
  assert.deepEqual(suggest('## A\n@transition wi', 19).items.map((i) => i.label), ['wipe']);
});

test('a transition belongs to one scene and can be set, changed and removed', () => {
  const names = (text) => parse(text).map((s) => s.transition);
  const apply = (text, i, value) => { const e = settingEdit(text, i, 'transition', value); return e && text.slice(0, e.from) + e.insert + text.slice(e.to); };
  assert.deepEqual(names('## A\n@transition wipe\n- x\n\n> q\n\n## B\ny'), ['wipe', undefined, undefined]);
  assert.deepEqual(names('## A\none\n\ntwo\n@transition zoom\n\nthree'), [undefined, 'zoom', undefined]);
  const text = '## A\n@time 5\nx\n\n## B\n@theme ocean\n\n- y';
  const set = apply(text, 1, 'slide');
  assert.deepEqual(names(set), [undefined, 'slide']);
  assert.deepEqual(names(apply(set, 1, 'fade')), [undefined, 'fade']);
  assert.equal(apply(set, 1, null), text);
  const both = apply(text, 0, 'none');
  assert.equal(parse(both)[0].time, 5);
  assert.equal(apply(both, 0, null), text);
});

test('transitions do not change when scenes start', () => {
  const text = (line) => `## A\nx\n\n## B\n${line}\ny`;
  const [plain, own] = ['', '@transition circle'].map((l) => buildTimeline(parse(text(l)), []));
  assert.equal(plain.total, own.total);
  assert.equal(own.entries[1].before, own.entries[0]);
  assert.equal(own.entries[0].after, own.entries[1]);
  assert.ok(Object.values(TRANSITIONS).every((x) => x.time < 1));
});

test('every transition ends with only the new scene', () => {
  for (const [name, { time }] of Object.entries(TRANSITIONS)) {
    if (!time) continue;
    const drawn = [];
    const ctx = new Proxy({ globalAlpha: 1 }, { get: (o, k) => (k === 'drawImage' ? (image, x, y) => drawn.push([image, Math.round(x), Math.round(y), o.globalAlpha]) : k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } });
    blend(ctx, name, 'a', 'b', 1, 1080, 1920, { accent: '#fff', bg: '#000' });
    assert.ok(drawn.some(([image, x, y]) => image === 'b' && !x && !y), name);
  }
});
