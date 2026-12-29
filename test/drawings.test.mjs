import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS } from '../public/icons.js';
import { isPicture, runs } from '../public/markup.js';
import { THINGS } from '../public/motion-objects.js';
import { MOTIONS, motionFor } from '../public/motion.js';
import { pictureFor } from '../public/motion-things.js';
import { isSign, markFor, SIGN_SAY } from '../public/motion-signs.js';
import { parse } from '../public/parser.js';
import { suggest } from '../public/suggest.js';

test('animals, food and things work in a motion block, on a flashcard and in text', () => {
  for (const name of Object.keys(THINGS)) {
    const s = parse(`\`\`\`motion\n${name}: Rex\n\`\`\``)[0];
    assert.deepEqual([s.visual.items, s.warnings], [[{ name, label: 'Rex' }], []], name);
    assert.deepEqual(pictureFor(name), ['thing', name]);
    const mark = Object.hasOwn(ICONS, name) ? `${name}-pic` : name;
    assert.deepEqual(runs(`:${mark}: Rex`)[0], { text: mark, style: 'icon' }, name);
  }
  assert.equal(motionFor('T-Rex'), 'dinosaur');
});

test('every drawing has a name for text, and an icon keeps its own', () => {
  for (const name of MOTIONS) assert.ok(isPicture(Object.hasOwn(ICONS, name) ? `${name}-pic` : name), name);
  for (const name of Object.keys(ICONS)) assert.ok(!isPicture(name), name);
  assert.ok(!isPicture('unicorn'));
});

test('drawings stand in the boxes of a flow, a sequence and a workflow', () => {
  for (const type of ['flow', 'sequence']) {
    const [s] = parse(`\`\`\`${type}\n:dinosaur: Rex (green) -> :bird: Bird: became\nRex -> Bird\n\`\`\``);
    assert.deepEqual(s.warnings, []);
    assert.deepEqual(s.visual.nodes, [{ id: 'Rex', label: ':dinosaur: Rex', color: 'green' }, { id: 'Bird', label: ':bird: Bird' }]);
  }
  assert.deepEqual(parse('```process\n:egg: Egg: first\n:dinosaur: Rex: then\n```')[0].warnings, []);
  assert.match(parse('## :unicorn: A\nx')[0].warnings[0], /":unicorn:"/);
  const r = suggest(':dino', 5);
  assert.equal(r.items[0].insert, ':dinosaur:');
});

test('letters and numbers in English and Burmese', () => {
  const items = (text) => { const [s] = parse(`\`\`\`motion\n${text}\n\`\`\``); assert.deepEqual(s.warnings, [], text); return s.visual.items; };
  for (const name of MOTIONS.filter(isSign)) {
    assert.deepEqual(items(`${SIGN_SAY[name]}: Su`), [{ name, label: 'Su' }]);
    assert.deepEqual(runs(`:${markFor(name)}:`), [{ text: markFor(name), style: 'icon' }]);
  }
  assert.deepEqual(items('A: Apple\n7: Seven\nက: ကကြီး\n၃: သုံး\nb: Ball (red)').map((i) => [i.name, i.label, i.tone]), [['lettera', 'Apple', undefined], ['number7', 'Seven', undefined], ['myanmarka', 'ကကြီး', undefined], ['myanmar3', 'သုံး', undefined], ['letterb', 'Ball', 'red']]);
  assert.deepEqual([pictureFor('A'), pictureFor('7'), pictureFor('က')], [['moving', 'lettera'], ['moving', 'number7'], ['moving', 'myanmarka']]);
  assert.deepEqual(items('flashcard: က = ka, taxi = တက္ကစီ, 5 = five')[0].own.list, [{ word: 'က', meaning: 'ka' }, { word: 'taxi', meaning: 'တက္ကစီ' }, { word: '5', meaning: 'five' }]);
  // One letter inside a label is still a label.
  assert.deepEqual(items('script: a -> b'), [{ name: 'script', label: 'a -> b' }]);
});

test('more pictures have plurals and other names, and engineering words stay', () => {
  for (const [said, name] of [['cherries', 'cherry'], ['peaches', 'peach'], ['potatoes', 'potato'], ['tuk tuk', 'threewheeler'], ['fire engine', 'firetruck'], ['bike', 'bicycle'], ['dolphins', 'dolphin'], ['rocket', 'deploy'], ['shell', 'terminal'], ['riding bicycle', 'cycling']]) assert.equal(motionFor(said), name, said);
});
