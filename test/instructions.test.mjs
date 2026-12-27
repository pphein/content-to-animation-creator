import test from 'node:test';
import assert from 'node:assert/strict';
import { instructions } from '../public/guide.js';
import { ICONS } from '../public/icons.js';
import { PATTERNS, STYLES, THEMES } from '../public/look.js';
import { COLORS } from '../public/markup.js';
import { parse } from '../public/parser.js';

const text = instructions();

test('instructions name everything the app supports', () => {
  assert.doesNotMatch(text, /undefined|\[object/);
  const names = new Set(text.slice(text.indexOf('# Icon names')).match(/[a-z0-9-]+/g));
  for (const icon of Object.keys(ICONS)) assert.ok(names.has(icon), icon);
  for (const n of [...Object.keys(THEMES), ...Object.keys(PATTERNS), ...Object.keys(STYLES), ...COLORS]) assert.ok(text.includes(`- \`${n}\`: `), n);
});

test('the complete example is a valid script', () => {
  const sample = text.split('# Complete example')[1].split('~~~~')[1];
  const scenes = parse(sample);
  assert.deepEqual(scenes.map((s) => s.visual.type), ['title', 'flow', 'code', 'bullets', 'quote']);
  assert.deepEqual(scenes.flatMap((s) => s.warnings), []);
});

test('an answer wrapped in a code block is unwrapped', () => {
  const script = '# T\n\nhi\n\n```js\na\n```\n\n## B\n- x';
  const plain = parse(script).map((s) => s.raw);
  for (const f of ['````', '```', '~~~']) assert.deepEqual(parse(`${f}markdown\n${script}\n${f}\n`).map((s) => s.raw), plain, f);
  // The script itself may end with a code block.
  assert.deepEqual(parse('````md\n# T\n```js\na\n```\n````').map((s) => s.visual.type), ['code']);
  // A normal code block that only contains Markdown stays a code block.
  assert.deepEqual(parse('## A\n```markdown\n# x\n```').map((s) => s.visual.type), ['code']);
});
