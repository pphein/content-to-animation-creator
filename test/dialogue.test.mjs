import test from 'node:test';
import assert from 'node:assert/strict';
import { FEELINGS, SPEAKERS } from '../public/cast.js';
import { SAY_ACTION, instructions } from '../public/guide.js';
import { DEEDS, MOTION_GROUPS } from '../public/motion.js';
import { alignTakes, parse } from '../public/parser.js';
import { castVoice, sourceOf, spokenParts } from '../public/speech.js';
import { TEMPLATES } from '../public/templates.js';
import { entry } from '../public/timeline.js';

const talk = (...bodies) => parse(bodies.map((b) => `## S\n\n\`\`\`dialogue\n${b}\n\`\`\``).join('\n\n'));

test('a line has a character, a name, a feeling and words', () => {
  const [s] = talk('boy Aung (shocked): It is 10:30!\ngirl Su: Hi\nAung: ok\ncat Tom:');
  assert.deepEqual(s.warnings, []);
  assert.deepEqual(s.visual.cast.map((p) => [p.kind, p.name]), [['boy', 'Aung'], ['girl', 'Su'], ['cat', 'Tom']]);
  assert.deepEqual(s.visual.said, [{ who: 0, text: 'It is 10:30!', feeling: 'surprised' }, { who: 1, text: 'Hi', feeling: 'calm' }, { who: 0, text: 'ok', feeling: 'calm' }]);
});

test('characters can do something while they talk', () => {
  const [s] = talk('man Ko (typing):\nwoman May (happy, using phone): Hello\nKo: hi\nKo (surprised, drinking coffee): oh\nMay (standing): bye');
  assert.deepEqual(s.warnings, []);
  assert.deepEqual(s.visual.deeds, [{ who: 0, deed: 'typing', step: -1 }, { who: 1, deed: 'texting', step: 0 }, { who: 0, deed: 'drinking', step: 2 }, { who: 1, deed: null, step: 3 }]);
  assert.deepEqual(s.visual.said.map((l) => l.feeling), ['happy', 'calm', 'surprised', 'calm']);
  assert.equal(talk('boy A: hi')[0].visual.deeds, undefined);
  assert.equal(talk('boy A: hi\nboy A (typing):')[0].visual.deeds[0].step, 0);
  assert.equal(talk('boy A (typing on laptop and laughing): hi')[0].visual.deeds[0].deed, 'typing');
  // The voice is the same, so it does not have to be made again.
  assert.equal(sourceOf(talk('boy A (typing): hi')[0], [], 'my-MM-NilarNeural'), sourceOf(talk('boy A: hi')[0], [], 'my-MM-NilarNeural'));
});

test('every action works in a dialogue, and others are explained', () => {
  for (const deed of DEEDS.filter((d) => !Object.hasOwn(FEELINGS, d))) {
    const [s] = talk(`girl Su (${SAY_ACTION[deed] ?? deed}): hi`);
    assert.deepEqual([s.visual.deeds?.[0].deed, s.warnings], [deed, []], deed);
  }
  assert.deepEqual(talk('cat Tom (typing): hi')[0].warnings, []);
  assert.match(talk('boy A (happy, xyzzy): hi')[0].warnings[0], /"xyzzy"/);
});

test('characters are the same person in later scenes', () => {
  const [a, b] = talk('boy Aung: hi\nboy Ko: hi\nMg Mg: hi', 'Ko: hi\nboy Aung: hi\nMg Mg: hi');
  assert.deepEqual(b.visual.cast, [a.visual.cast[1], a.visual.cast[0], a.visual.cast[2]]);
  assert.notEqual(a.visual.cast[0].twin, a.visual.cast[1].twin);
});

test('mistakes are explained', () => {
  const [s] = talk('boy (weird): x\nno speaker');
  assert.match(s.warnings.join(), /"weird".*surprised.*no speaker/s);
  assert.match(talk('')[0].warnings[0], /who speaks/);
});

test('every character sounds different, also from the narrator', () => {
  const kinds = Object.keys(SPEAKERS);
  const { cast } = talk(['man A', 'boss B', 'police C', 'father D', 'boy E', 'boy F', 'woman G', 'mother H', 'teacher I'].map((w) => `${w}: x`).join('\n'))[0].visual;
  for (const narrator of ['my-MM-NilarNeural', 'en-US-BrianMultilingualNeural', 'en-GB-SoniaNeural']) {
    const sound = { voice: narrator, rate: '+15%', pitch: '+20Hz' };
    const voices = cast.map((s) => castVoice(s, sound));
    assert.equal(new Set([...voices.map((v) => v.voice + v.pitch), narrator + sound.pitch]).size, cast.length + 1);
    for (const v of voices) { assert.match(v.pitch, /^[+-]\d{1,2}Hz$/); assert.match(v.rate, /^[+-]\d{1,2}%$/); }
  }
  assert.deepEqual(kinds.filter((k) => !['man', 'woman'].includes(k)).sort(), [...MOTION_GROUPS.Characters, ...MOTION_GROUPS['People at work'], ...MOTION_GROUPS['Animals for toddlers']].sort());
});

test('changing who speaks makes the voice out of date', () => {
  const [a] = talk('boy Aung: hi');
  const [b] = talk('girl Aung: hi');
  assert.notEqual(sourceOf(a, [], 'my-MM-NilarNeural'), sourceOf(b, [], 'my-MM-NilarNeural'));
  assert.equal(alignTakes([{ scene: a, take: 1 }], [b]).takes[0], 1);
});

test('the narrator speaks first, then each line is a step', () => {
  const [s] = parse('## S\n\nIntro.\n\n```dialogue\nboy A: one\ngirl B: a much longer second line\n```');
  assert.deepEqual(spokenParts(s).map((p) => [p.text, p.speaker?.name]), [['Intro.', undefined], ['one', 'A'], ['a much longer second line', 'B']]);
  // Captions need a browser, so timing is checked without the narrator.
  const { cues, voice } = entry(talk('boy A: one\ngirl B: a much longer second line')[0], null);
  assert.ok(cues.length === 2 && cues[1] > cues[0] && cues[1] < voice / 2, cues.join());
  assert.deepEqual(spokenParts(talk('boy A: one')[0]).map((p) => p.text), ['one']); // the heading is not read
});

test('the guide for AI and the template cover dialogues', () => {
  const text = instructions();
  for (const n of [...Object.keys(SPEAKERS), ...Object.keys(FEELINGS)]) assert.ok(text.slice(text.indexOf('# Dialogues')).includes(n), n);
  const scenes = parse(TEMPLATES.find((t) => t.name === 'Characters talk').text);
  assert.deepEqual(scenes.flatMap((s) => s.warnings), []);
  assert.equal(scenes.filter((s) => s.visual.type === 'dialogue').length, 3);
});
