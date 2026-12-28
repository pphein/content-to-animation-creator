import test from 'node:test';
import assert from 'node:assert/strict';
import { FONTS } from '../public/fonts.js';
import { SEASONS } from '../public/season.js';
import { TRANSITIONS } from '../public/transitions.js';
import { instructions, EXAMPLES, PATTERN_USE, STYLE_USE, FONT_USE, SEASON_USE, TRANSITION_USE, THEME_USE, SAY_ACTION } from '../public/guide.js';
import { PATTERNS, STYLES, THEMES } from '../public/look.js';
import { DEEDS, DOERS, motionFor } from '../public/motion.js';
import { parse } from '../public/parser.js';

test('every guide example parses without warnings', () => {
  for (const { title, text } of EXAMPLES) {
    const scenes = parse(text);
    assert.ok(scenes.length, title);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], title);
  }
});

test('every theme, pattern and style has a usage note', () => {
  for (const [names, uses] of [[THEMES, THEME_USE], [PATTERNS, PATTERN_USE], [STYLES, STYLE_USE], [TRANSITIONS, TRANSITION_USE], [FONTS, FONT_USE], [SEASONS, SEASON_USE]]) {
    assert.deepEqual(Object.keys(uses).sort(), Object.keys(names).sort());
  }
});

test('an unknown icon name is reported, other colons are not', () => {
  assert.match(parse('## :nope: A\nx')[0].warnings[0], /":nope:"/);
  assert.deepEqual(parse('## A\nstd::string::npos 10:30:20 :check:\n\n```js\na = ":nope:"\n```')[0].warnings, []);
});

test('every action is in the AI instructions and works for every person', () => {
  const part = instructions().split('# Actions\n')[1].split('\n# ')[0];
  for (const name of [...DOERS, ...DEEDS.map((d) => SAY_ACTION[d] ?? d)]) assert.ok(part.includes(name), name);
  for (const who of DOERS) for (const deed of DEEDS) assert.equal(motionFor(`${who} ${deed}`), `${who} ${deed}`);
  for (const [said, deed] of [['using phone', 'texting'], ['watching tv', 'television'], ['washing hands', 'handwash'], ['brushing teeth', 'brushing']]) assert.equal(motionFor(`girl ${said}`), `girl ${deed}`);
});
