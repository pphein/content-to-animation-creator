import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.Path2D ??= class {};
globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { FOOTBALL_EXAMPLES, FOOTBALL_TOPICS } = await import('../public/football-guide.js');
const { FOOTBALL_TEMPLATES } = await import('../public/templates-football.js');
const { CLUBS, badgeFor, clubFor, pairOf, teamFor, teamKey } = await import('../public/football-clubs.js');
const { PATTERNS, THEMES } = await import('../public/look.js');
const { MOTION_GROUPS, motionFor } = await import('../public/motion.js');
const { MOTION_USE, instructions } = await import('../public/guide.js');
const { ICONS, ICON_GROUPS } = await import('../public/icons.js');
const { parse } = await import('../public/parser.js');

const read = (type, ...lines) => { const [{ visual, warnings }] = parse(`\`\`\`${type}\n${lines.join('\n')}\n\`\`\``); return { ...visual, warnings }; };

test('every football topic has a theme, drawings, a template and ideas', () => {
  for (const [id, t] of Object.entries(FOOTBALL_TOPICS)) {
    assert.ok(THEMES[t.theme] && PATTERNS[t.pattern], id);
    for (const name of t.motions) assert.ok(motionFor(name), `${id}: ${name}`);
    assert.ok(t.examples.length >= 3 && t.ideas.length >= 4, id);
    for (const idea of t.ideas) assert.deepEqual(parse(`# ${idea}`).flatMap((s) => s.warnings), [], idea);
    assert.ok(instructions().includes(`- ${t.name}: \`@theme ${t.theme}\``), id);
  }
  assert.deepEqual(Object.values(FOOTBALL_TOPICS).flatMap((t) => t.templates).sort(), FOOTBALL_TEMPLATES.map((t) => t.name).sort());
});

test('football examples and templates have no warnings', () => {
  for (const { title, name, text } of [...FOOTBALL_EXAMPLES, ...FOOTBALL_TEMPLATES]) assert.deepEqual(parse(text).flatMap((s) => s.warnings), [], title ?? name);
  for (const group of ['Football matches', 'Football trophies', 'Football clubs']) for (const name of MOTION_GROUPS[group]) assert.ok(MOTION_USE[name], name);
  for (const name of ICON_GROUPS.Football) assert.ok(ICONS[name], name);
});

test('clubs are found by all their names, and no two share one', () => {
  const seen = new Map();
  for (const [id, c] of Object.entries(CLUBS)) for (const name of new Set([id, c.short.toLowerCase(), ...c.also])) { assert.ok(!seen.has(name) || seen.get(name) === id, `${name}: ${id}, ${seen.get(name)}`); seen.set(name, id); }
  for (const [text, id] of [['Man Utd', 'manunited'], ['Manchester City', 'mancity'], ['ARS', 'arsenal'], ['Arsenal FC', 'arsenal'], ['Spurs', 'tottenham'], ['Atletico Madrid', 'atletico'], ['Fenerbahce', 'fenerbahce'], ['Nott’m Forest', 'nottinghamforest'], ['FC Porto', 'fcporto'], ['Yangon United', null], ['', null]]) assert.equal(clubFor(text), id, text);
  assert.deepEqual([teamFor('Yangon United').short, teamFor('Yangon').short, teamFor('Yangon United').main], ['YU', 'YAN', teamFor('Yangon United').main]);
  // The words that other drawings use stay with them.
  for (const [word, name] of [['wolf', 'wolf'], ['wolves', 'wolverhampton'], ['forest', 'forest'], ['captain', 'pilot'], ['manager', 'boss'], ['football', 'football'], ['Real Madrid', 'realmadrid'], ['striker', 'footballer']]) assert.equal(motionFor(word), name, word);
});

test('a match reads the score, the goals and the cards', () => {
  assert.deepEqual(pairOf('Arsenal ၂ - ၁ Chelsea').score, [2, 1]);
  assert.deepEqual(pairOf('Arsenal v Chelsea'), { teams: ['Arsenal', 'Chelsea'] });
  const v = read('match', 'title: Cup', 'Man City 2 - 1 Chelsea', 'time: FT', "- ၂၃' Manchester City: A", "- 40' Chelsea: B (red card)", "- 45+2' Man City: C (own goal)", "- 90' mci: D (penalty)");
  assert.deepEqual(v.warnings, []);
  assert.deepEqual(v.steps, [[1, 0], [1, 0], [1, 1], [2, 1]]);
  assert.deepEqual(v.items.map((i) => [i.minute, i.side, i.kind]), [["23'", 0, 'goal'], ["40'", 1, 'red'], ["45+2'", 0, 'own'], ["90'", 0, 'goal']]);
  assert.equal(read('match', 'Arsenal 2 - 1 Chelsea', "- 5' Arsenal: A").steps, undefined, 'goals are missing, so the score stays');
  assert.match(read('match', 'Arsenal vs Chelsea', "- 5' Leeds: A").warnings[0], /Could not read/);
  assert.match(read('match', 'Arsenal vs Chelsea', "- 5' Arsenal: A (dance)").warnings[0], /Unknown event "dance"/);
  assert.match(read('match', 'title: Cup').warnings[0], /two teams/);
});

test('a table, a line-up and fixtures', () => {
  const t = read('league', 'top: 2', '1. Arsenal: 20 14 4 2 46', '- :chelsea: Chelsea: 20 13 4 3 43');
  assert.deepEqual([t.warnings, t.top, t.columns, t.items.map((i) => i.values.length)], [[], 2, ['P', 'W', 'D', 'L', 'Pts'], [5, 5]]);
  assert.match(read('league', 'Arsenal: 1 2 3', 'Chelsea: 1 2').warnings[0], /"Chelsea" has 2 numbers for 3 columns/);
  assert.match(read('league', ...Array.from({ length: 21 }, (_, i) => `Team ${i}: ${i}`)).warnings[0], /At most 20/);
  const l = read('lineup', 'team: Leeds', '1 A', '2 B, 3 C, 4 D, 5 E', '6 F, 7 G, 8 H', '9 I, 10 J, 11 K');
  assert.deepEqual([l.warnings, l.items.map((i) => i.players.length), l.items[1].players[1]], [[], [1, 4, 3, 3], { number: '3', label: 'C' }]);
  assert.match(read('lineup', 'A', 'B, C, D, E, F', 'G, H, I, J, K, L').warnings[0], /11 players. There are 12/);
  assert.match(read('lineup', 'formation: 4-4-2', 'A', 'B, C, D').warnings.join(), /stand 3, not 4-4-2/);
  const f = read('fixtures', 'Arsenal - Chelsea: Sat 19:30', 'Leeds 1 - 1 Hull', 'hello');
  assert.deepEqual(f.items.map((i) => [i.score, i.value]), [[undefined, 'Sat 19:30'], [[1, 1], '']]);
  assert.match(f.warnings[0], /Could not read "hello"/);
});

test('a picture named like a club is its badge', () => {
  for (const [name, key] of [['arsenal', 'arsenal'], ['arsenal-badge', 'arsenal'], ['man-utd-logo-2', 'manunited'], ['logo-real-madrid', 'realmadrid'], ['arsenal-fc', 'arsenal'], ['yangon-united-badge', 'yangonunited'], ['yangon-united', null], ['shop', null], ['badge', null], ['photo-2', null]]) assert.equal(badgeFor(name), key, name);
  assert.equal(teamKey(teamFor('Yangon United')), badgeFor('yangon-united-crest'));
  assert.equal(teamKey(teamFor('Manchester United')), badgeFor('man-united'));
});
