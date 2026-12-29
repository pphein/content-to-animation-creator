import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { ANIMAL_SOUNDS, animalSamples, soundLength } = await import('../public/animal-sounds.js');
const { MOTIONS, MOTION_GROUPS } = await import('../public/motion.js');
const { parse, visualsOf } = await import('../public/parser.js');
const { plain, runs } = await import('../public/markup.js');
const { LEAD, animalsIn, buildTimeline } = await import('../public/timeline.js');
const { suggest } = await import('../public/suggest.js');

const NAMES = Object.keys(ANIMAL_SOUNDS);
const heard = (text) => buildTimeline(parse(text), []).entries.flatMap(animalsIn);
const names = (text) => heard(text).map((s) => s.name);
const motion = (...lines) => `\`\`\`motion\n${lines.join('\n')}\n\`\`\``;
const warned = (text) => parse(text).flatMap((s) => s.warnings);

test('every animal has a sound', () => {
  const animals = Object.entries(MOTION_GROUPS).filter(([group]) => /animals/i.test(group)).flatMap(([, list]) => list);
  assert.ok(animals.length > 70);
  for (const name of [...animals, 'cat', 'dog', 'fish', 'butterfly']) assert.ok(NAMES.includes(name), name);
  for (const name of NAMES) assert.ok(MOTIONS.includes(name), name);
});

test('sounds are short, not too loud, all different, and always the same', () => {
  const seen = new Set();
  for (const name of NAMES) {
    const d = animalSamples(name);
    const top = d.reduce((most, v) => Math.max(most, Math.abs(v)), 0);
    assert.ok(d.every(Number.isFinite), name);
    assert.ok(top > 0.03 && top <= 0.5001, `${name}: ${top}`);
    assert.ok(soundLength(name) > 0.4 && soundLength(name) < 2.1, `${name}: ${soundLength(name)}`);
    assert.ok(Math.abs(d[0]) < 0.02 && Math.abs(d.at(-1)) < 0.02, `${name} clicks`);
    seen.add(d.slice(0, 9000).join());
  }
  assert.equal(seen.size, NAMES.length);
  assert.deepEqual(animalSamples('cow'), animalSamples('cow'));
});

test('animals are silent until the script asks', () => {
  for (const text of [motion('snake: Cobra', 'cat dancing: Mimi'), '- :snake: Snake\n- 🐍 Snake', '# :cow: Cow', '```flow\n:snake: A -> :cat-pic: B\n```']) {
    assert.deepEqual(names(text), []);
    assert.deepEqual(warned(text), []);
  }
});

test('(sound) in a motion block', () => {
  for (const line of ['snake: Cobra (sound)', 'snake(sound): Cobra', 'snake (sound): Cobra', ':snake:(sound): Cobra', '🐍: Cobra (sound)', '🐍(sound): Cobra', 'snake: Cobra (green, sound, slow)']) {
    const [scene] = parse(motion(line));
    assert.deepEqual(scene.warnings, [], line);
    assert.equal(scene.visual.items[0].label, 'Cobra', line);
    assert.deepEqual(names(motion(line)), ['snake'], line);
  }
  assert.deepEqual(names(motion('snake (sound)', 'cow', 'cat dancing: Mimi (happy, sound)')), ['snake', 'cat']);
  assert.deepEqual(names(motion('snake (sound) -> bird: Bird -> cow (sound)')), ['snake', 'cow']);
  // Others have no sound, so it stays a part of the label.
  assert.equal(parse(motion('headphones: Music (sound)'))[0].visual.items[0].label, 'Music (sound)');
});

test('(sound) in other text is never shown or read', () => {
  const [scene] = parse('- :snake:(sound) Snake\n- 🐸(sound) Frog\n- 🐱 (sound) Cat\n- :snake: Quiet');
  assert.deepEqual(scene.warnings, []);
  assert.deepEqual(scene.visual.items.map(plain), ['Snake', 'Frog', 'Cat', 'Quiet']);
  assert.ok(scene.visual.items.every((item) => runs(item)[0].style === 'icon'));
  assert.deepEqual(names('- :snake:(sound) Snake\n- 🐸(sound) Frog\n- 🐱 (sound) Cat\n- :snake: Quiet'), ['snake', 'frog', 'cat']);
  assert.deepEqual(names('# :lion:(sound) Lion'), ['lion']);
  assert.deepEqual(names('## Farm\n\nA cow :cow:(sound) says moo.'), ['cow']);
  assert.deepEqual(names('> :owl:(sound) Good night'), ['owl']);
  assert.deepEqual(names('| A | B |\n|---|---|\n| :duck:(sound) | :pig: |'), ['duck']);
});

test('a flow keeps one box for an animal with and without its sound', () => {
  const text = '```flow\n:snake:(sound) Snake -> :bird: Bird: sees\nBird -> :cow:(sound)\n:cow: -> Snake\n```';
  const [{ visual, warnings }] = parse(text);
  assert.deepEqual(warnings, []);
  assert.deepEqual(visual.nodes.map((n) => n.id), ['Snake', 'Bird', ':cow:']);
  assert.deepEqual(names(text), ['snake', 'cow']);
});

test('code stays as it was written', () => {
  const text = '## A\n\n```js\nlet a = ":snake:(sound)"; // 🐍(sound)\n```';
  assert.ok(visualsOf(parse(text)[0]).some((v) => JSON.stringify(v.lines).includes(':snake:(sound)')));
  assert.deepEqual(names(text), []);
  assert.match(JSON.stringify(parse('> Write `:snake:(sound)` here')[0].visual), /:snake:\(sound\)/);
});

test('a sound starts with its animal and is heard to the end', () => {
  const { entries: [e] } = buildTimeline(parse(motion('cat (sound)', 'whale (sound)')), []);
  const sounds = animalsIn(e);
  assert.deepEqual(sounds.map((s) => s.at), e.cues);
  for (const { name, at } of sounds) assert.ok(at + soundLength(name) <= e.dur);
  const group = '## A\n\n@group\n- One\n- Two\n\n```motion\ncat (sound)\n```\n@end';
  const { entries: [g] } = buildTimeline(parse(group), []);
  assert.deepEqual(animalsIn(g), [{ name: 'cat', at: g.cues[2] }]);
  // One heading above two scenes is heard once.
  const twice = buildTimeline(parse('## :cat:(sound) Cat\n\nOne.\n\nTwo.'), []).entries.flatMap(animalsIn);
  assert.deepEqual(twice, [{ name: 'cat', at: LEAD }]);
});

test('sound is suggested for animals only', () => {
  const labels = (text) => suggest(text, text.length)?.items.map((i) => i.label) ?? [];
  assert.ok(labels('```motion\nsnake: Cobra (').includes('sound'));
  assert.ok(!labels('```motion\nserver: API (').includes('sound'));
  assert.deepEqual(labels('- :snake:('), ['sound']);
  assert.ok(!labels('- :rocket:(').includes('sound'));
});
