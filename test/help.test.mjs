import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STEPS } from '../public/help.js';

test('the tutorial video matches its steps', () => {
  const { length, steps, captions } = JSON.parse(readFileSync(new URL('../public/help/watch-me.json', import.meta.url), 'utf8'));
  assert.deepEqual(Object.keys(steps), STEPS.map((s) => s.id));
  assert.deepEqual(captions.map((c) => [c.step, c.line]), STEPS.flatMap((s) => s.say.map((_, i) => [s.id, i])));
  captions.forEach((c, i) => {
    assert.ok(c.from >= steps[c.step] && c.to > c.from && c.to <= length, `${c.step} ${c.line}`);
    // Two sentences must not be spoken at once. A caption stays 0.2 s longer.
    if (i) assert.ok(c.from >= captions[i - 1].to - 0.21, `${c.step} ${c.line} overlaps`);
  });
});
