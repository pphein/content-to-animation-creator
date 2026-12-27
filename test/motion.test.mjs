import test from 'node:test';
import assert from 'node:assert/strict';
import { MOTION_USE } from '../public/guide.js';
import { instructions } from '../public/guide.js';
import { MOTIONS, MOTION_GROUPS, motionFor } from '../public/motion.js';
import { parse } from '../public/parser.js';
import { MOTION_TEMPLATES } from '../public/templates-motion.js';
import { TODDLER_TEMPLATES } from '../public/templates-toddler.js';
import { spokenParts } from '../public/speech.js';
import { entry, estimate } from '../public/timeline.js';

const block = (body) => parse(`## A\n\`\`\`motion\n${body}\n\`\`\``)[0];

test('a motion block has one drawing per line', () => {
  const s = block('person: **User**\n:server: API: v2\nDatabases\nusers');
  assert.deepEqual(s.visual.items, [
    { name: 'person', label: '**User**' }, { name: 'server', label: 'API: v2' }, { name: 'databases', label: '' }, { name: 'people', label: '' },
  ]);
  assert.deepEqual(s.warnings, []);
  assert.equal(entry(s, null).cues.length, 4);
});

test('no name is used twice, and names can have spaces', () => {
  assert.equal(Object.values(MOTION_GROUPS).flat().length, MOTIONS.length);
  assert.deepEqual(block('git branch: main').visual.items, [{ name: 'branch', label: 'main' }]);
  assert.deepEqual(block('k8s').visual.items, [{ name: 'cluster', label: '' }]);
});

test('unknown and missing drawings are reported', () => {
  assert.match(block('unicorn: R2').warnings[0], /"unicorn: R2"/);
  assert.equal(block('unicorn\nserver').visual.items.length, 1);
  assert.match(block('constructor').warnings[0], /constructor/);
  assert.equal(block('').warnings.length, 1);
});

test('similar words find a drawing', () => {
  for (const [word, name] of [['Mic', 'microphone'], ['image', 'photo'], ['analytics', 'chart'], ['comment', 'comments'], ['Git branch', 'branch'], ['CI/CD', 'pipeline'], ['load-balancer', 'balancer'], ['k8s', 'cluster'], ['Shorts', 'reels'], ['plot twist', 'twist'], ['Story arc', 'storyarc'], ['dialogue', 'conversation'], ['rabbit', 'bunny'], ['Teddy bear', 'bear'], ['wash hands', 'handwash'], ['123', 'counting']]) assert.equal(motionFor(word), name);
});

test('every group and drawing name is a plain word that a script can use', () => {
  for (const name of MOTIONS) assert.deepEqual(block(`${name}: A`).visual.items, [{ name, label: 'A' }], name);
});

test('words for toddlers did not take over older ones', () => {
  for (const [word, name] of [['tree', 'tree'], ['image', 'photo'], ['sleep', 'sleeping'], ['feed', 'feed'], ['story', 'stories'], ['moon', 'night'], ['kid', 'boy'], ['puppy', 'dog'], ['chef', 'chef'], ['love', 'like'], ['talking', 'conversation']]) assert.equal(motionFor(word), name);
});

test('a person can do an action', () => {
  for (const [line, name] of [['girl typing', 'girl typing'], ['Mom using phone', 'mother texting'], ['grandpa is watching YouTube', 'grandpa youtube'], ['man on facebook', 'man facebook'], ['person reading', 'man reading'], ['boy eating', 'boy eating'], ['watching facebook', 'facebook']]) assert.equal(motionFor(line), name, line);
  for (const line of ['boy server', 'cat typing', 'typing girl', 'girl', 'the', '']) assert.ok(!motionFor(line)?.includes(' '), line);
  assert.deepEqual(block('girl using phone: Su').visual.items, [{ name: 'girl texting', label: 'Su' }]);
});

test('labels are read only when there is no script', () => {
  const s = block('person: User\nserver: API');
  assert.deepEqual(spokenParts(s).map((p) => p.text), ['A', 'User', 'API']);
  assert.deepEqual(spokenParts({ ...s, narration: 'Hello.' }).map((p) => p.text), ['Hello.']);
});

test('every drawing is explained in the guide and in the AI instructions', () => {
  assert.deepEqual(Object.keys(MOTION_USE).sort(), [...MOTIONS].sort());
  for (const name of MOTIONS) assert.ok(instructions().includes(`- \`${name}\`: `), name);
});

test('motion templates give each drawing time to play', () => {
  for (const { name, text } of [...MOTION_TEMPLATES, ...TODDLER_TEMPLATES]) {
    // `estimate` is the voice time; every scene also has 0.75 s of silence.
    assert.deepEqual(parse(text).flatMap((s) => s.warnings), [], name);
    const scenes = parse(text).map((s) => ({ s, dur: estimate(s) + 0.75 }));
    const total = scenes.reduce((sum, e) => sum + e.dur, 0);
    assert.ok(total >= 20 && total <= 70, `${name}: ${total.toFixed(1)} s`);
    const moving = scenes.filter((e) => e.s.visual.type === 'motion');
    assert.ok(moving.length, name);
    for (const { s, dur } of moving) assert.ok(dur >= 5, `${name}, ${s.heading}: ${dur.toFixed(1)} s`);
  }
});
