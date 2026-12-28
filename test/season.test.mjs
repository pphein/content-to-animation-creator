import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.Path2D ??= class {};
globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { resolveLook, THEMES } = await import('../public/look.js');
const { parse, settingEdit } = await import('../public/parser.js');
const { calendarDay } = await import('../public/render-promo.js');
const { SEASON_GROUPS } = await import('../public/season-events.js');
const { SEASONS, drawSeason, seasonNamed, seasonOf } = await import('../public/season.js');
const { spokenParts } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');
const { productIcon } = await import('../public/product-icon.js');
const { SEASON_TEMPLATES } = await import('../public/templates-season.js');
const { estimate } = await import('../public/timeline.js');

const block = (type, body) => parse(`## A\n\`\`\`${type}\n${body}\n\`\`\``)[0];

test('a scene can have its own season, the video has one for all', () => {
  const [a, b, bad] = parse('## A\nx\n\n## B\n@season xmas\ny\n\n## C\n@season nothing\nz');
  assert.equal(seasonOf({}, a), 'none');
  assert.equal(seasonOf({ season: 'sale' }, a), 'sale');
  assert.equal(seasonOf({ season: 'sale' }, b), 'christmas');
  assert.equal(seasonOf({ season: 'sale' }, parse('## A\n@season none\nx')[0]), 'none');
  assert.equal(seasonOf({ season: 'toString' }, a), 'none');
  assert.match(bad.warnings[0], /Unknown season "nothing"/);
  for (const [word, name] of [['11.11', '11.11'], ['1212', '12.12'], ['Black-Friday', 'blackfriday'], ["mothers-day", 'flowers'], ['manaw', 'kachin'], ['toString', undefined]]) assert.equal(seasonNamed(word), name, word);
  for (const [name, s] of Object.entries(SEASONS)) if (name !== 'none') assert.ok(SEASON_GROUPS[s.group] && seasonNamed(name) === name, name);
  assert.deepEqual(suggest('## A\n@season 11.', 16).items.map((i) => i.label), ['11.11']);
  assert.deepEqual(parse('## A\n@season 12.12\nx')[0].season, '12.12');
  assert.deepEqual(suggest('## A\n@season thad', 17).items[0].label, 'thadingyut');
  const e = settingEdit('## A\nx', 0, 'season', 'snow');
  assert.equal(e.insert, '\n@season snow');
});

test('every season has a theme and draws the same at the same time', () => {
  for (const [name, { theme }] of Object.entries(SEASONS)) {
    if (name !== 'none') assert.ok(THEMES[theme], name);
    const record = (t, W, H) => {
      const seen = [];
      let open = 0;
      const ctx = new Proxy({ globalAlpha: 1 }, { get: (o, k) => (k in o ? o[k] : (...a) => { if (k === 'save') open++; if (k === 'restore') open--; for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${name} ${String(k)}`); seen.push([k, ...a]); }), set: (o, k, v) => { o[k] = v; seen.push([k, v]); return true; } });
      drawSeason(ctx, name, t, W, H, resolveLook({ theme }));
      assert.equal(open, 0, name);
      return JSON.stringify(seen);
    };
    for (const [W, H] of [[1080, 1920], [1920, 1080]]) for (const t of [0, 1.7, 63.2]) assert.equal(record(t, W, H), record(t, W, H), name);
    if (name !== 'none') assert.notEqual(record(1, 1080, 1920), record(2, 1080, 1920), name);
  }
});

test('announcements, events and products', () => {
  const a = block('announce', 'tag: News\ntitle: We open\ndate: 15 March');
  assert.deepEqual([a.visual.title, a.visual.tag, a.visual.date, a.warnings], ['We open', 'News', '15 March', []]);
  assert.deepEqual(spokenParts(a).slice(1).map((p) => p.text), ['We open', '15 March']);
  const p = block('product', 'photo: Red-Bag\nname: Bag\nprice: $30\nwas: $40\n- Light\n- ');
  assert.deepEqual([p.visual.photo, p.visual.name, p.visual.now, p.visual.was, p.visual.points, p.warnings], ['red-bag', 'Bag', '$30', '$40', ['Light'], []]);
  const size = (body) => { const s = block('product', `name: A\n${body}`); return [s.visual.photo, s.visual.width, s.visual.height, s.warnings.length]; };
  assert.deepEqual(size('photo: bag\nwidth: 600\nheight: 400px'), ['bag', 600, 400, 0]);
  assert.deepEqual(size('photo: bag 600x400'), ['bag', 600, 400, 0]);
  assert.deepEqual(size('photo: bag\nwidth: 500'), ['bag', 500, undefined, 0]);
  assert.deepEqual(size('width: 50%\nheight: 5000'), [undefined, undefined, undefined, 2]);
  assert.deepEqual(suggest('```product\nwidth: 6', 20).items.map((i) => i.label), ['600']);
  assert.match(block('product', 'photo: x').warnings[0], /name:/);
  assert.match(block('event', 'date: 1 May').warnings[0], /title:/);
  assert.ok(estimate(a) >= 5);
  assert.deepEqual([calendarDay('17 April'), calendarDay('၁၅ မတ်လ'), calendarDay('April 17-19'), calendarDay('Friday, 17 April')], [{ day: '17', month: 'April' }, { day: '၁၅', month: 'မတ်လ' }, { day: '17-19', month: 'April' }, { day: '17', month: 'Friday, April' }]);
  for (const other of ['2026-04-17', '17/4/2026', 'Tomorrow', '17', undefined, '17 April 2026']) assert.equal(calendarDay(other), null, other);
});

test('a product without a photo has an icon', () => {
  const icon = (body) => { const s = block('product', body); return [productIcon(s.visual), s.warnings.length]; };
  assert.deepEqual(icon('name: Laptop'), ['laptop', 0]);
  assert.deepEqual(icon('name: ရေစိုခံ **ဖုန်း**'), ['mobile', 0]);
  assert.deepEqual(icon('name: Something'), ['shopping-bag', 0]);
  assert.deepEqual(icon('name: Laptop\nicon: gift'), ['gift', 0]);
  assert.deepEqual(icon('icon: :Rocket:\nname: Laptop'), ['rocket', 0]);
  assert.deepEqual(icon('photo: :cake:\nname: A'), ['cake', 0]);
  assert.deepEqual(icon('name: Laptop\nicon: nothing-here'), ['laptop', 1]);
  assert.equal(suggest('```product\nicon: lapt', 21).items[0].label, 'laptop');
});

test('season templates are short and clean', () => {
  for (const { name, text } of SEASON_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    const total = scenes.reduce((sum, s) => sum + estimate(s) + 0.75, 0);
    assert.ok(scenes.length >= 3 && scenes.length <= 5 && total >= 12 && total <= 50, `${name}: ${total.toFixed(1)} s`);
  }
});
