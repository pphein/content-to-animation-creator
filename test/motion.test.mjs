import test from 'node:test';
import assert from 'node:assert/strict';
import { COMIC_DEEDS } from '../public/comic-people.js';
import { isPicture } from '../public/markup.js';
import { MOTION_USE, SAY_ACTION } from '../public/guide.js';
import { instructions } from '../public/guide.js';
import { isSign } from '../public/motion-signs.js';
import { DEEDS, MOTIONS, MOTION_GROUPS, motionFor } from '../public/motion.js';
import { parse } from '../public/parser.js';
import { MOTION_TEMPLATES } from '../public/templates-motion.js';
import { FIELD_TEMPLATES } from '../public/templates-fields.js';
import { BUSINESS_TEMPLATES } from '../public/templates-business.js';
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
  // "flashcard: A" is a card with the letter A.
  for (const name of MOTIONS.filter((n) => n !== 'flashcard')) assert.deepEqual(block(`${name}: A`).visual.items, [{ name, label: 'A' }], name);
  assert.deepEqual(block('flashcard: A').visual.items[0].own.list, [{ word: 'A', meaning: '' }]);
});

test('words for toddlers did not take over older ones', () => {
  for (const [word, name] of [['tree', 'tree'], ['image', 'photo'], ['sleep', 'sleeping'], ['feed', 'feed'], ['story', 'stories'], ['moon', 'night'], ['kid', 'boy'], ['puppy', 'dog'], ['chef', 'chef'], ['love', 'like'], ['talking', 'conversation']]) assert.equal(motionFor(word), name);
});

test('words for other fields find their drawings', () => {
  for (const [word, name] of [['Stock market', 'stocks'], ['vaccine', 'syringe'], ['home', 'house'], ['Thingyan', 'waterfestival'], ['delivery', 'courier'], ['law', 'justice'], ['engineer', 'developer'], ['worker', 'builder'], ['voting', 'poll'], ['grandma praying', 'grandma praying'], ['Dad riding motorbike', 'father motorbike'], ['teacher giving speech', 'teacher presenting']]) assert.equal(motionFor(word), name);
});

test('a person can do an action', () => {
  for (const [line, name] of [['girl typing', 'girl typing'], ['Mom using phone', 'mother texting'], ['grandpa is watching YouTube', 'grandpa youtube'], ['man on facebook', 'man facebook'], ['person reading', 'man reading'], ['boy eating', 'boy eating'], ['watching facebook', 'facebook']]) assert.equal(motionFor(line), name, line);
  for (const line of ['boy server', 'typing girl', 'girl', 'the', '']) assert.ok(!motionFor(line)?.includes(' '), line);
  assert.deepEqual(block('girl using phone: Su').visual.items, [{ name: 'girl texting', label: 'Su' }]);
});

test('an action can name its device or what is played', () => {
  for (const [said, name] of [
    ['typing on computer', 'typingcomputer'], ['typing computor', 'typingcomputer'], ['typing on her laptop', 'typing'], ['typing phone', 'texting'], ['working on the laptop', 'typing'],
    ['watching tv', 'television'], ['watching laptop', 'watchinglaptop'], ['watching YouTube on mobile', 'watchingphone'], ['watching football on tv', 'watchingfootball'], ['watching cartoon on tv', 'television'],
    ['playing football', 'football'], ['playing guitor', 'guitar'], ['playing the piano', 'piano'], ['playing badminton', 'tennis'], ['playing game on phone', 'gamingphone'], ['playing mobile game', 'gamingphone'], ['gaming on pc', 'gamingcomputer'],
    ['reading on ipad', 'readingtablet'], ['video call on phone', 'videocallphone'], ['studying online on laptop', 'studyinglaptop'], ['drinking water', 'drinking'], ['driving a bus', 'driving'], ['taking a photo with a camera', 'usingcamera'],
  ]) {
    assert.equal(motionFor(said), name, said);
    assert.equal(motionFor(`girl ${said}`), `girl ${name}`, said);
    assert.equal(motionFor(`Mom is ${said}`), `mother ${name}`, said);
  }
  for (const said of ['watching', 'typing girl', 'laptop typing words', 'reading unicorn', 'playing unicorn', 'my server']) assert.ok(!motionFor(said)?.includes(' '), said);
  assert.equal(motionFor('girl playing unicorn'), undefined);
});

test('every action can be written the way the guide shows it', () => {
  for (const deed of DEEDS) {
    assert.equal(motionFor(SAY_ACTION[deed] ?? deed), deed);
    assert.equal(motionFor(`boy ${SAY_ACTION[deed] ?? deed}`), `boy ${deed}`);
  }
});

test('labels are read only when there is no script', () => {
  const s = block('person: User\nserver: API');
  assert.deepEqual(spokenParts(s).map((p) => p.text), ['A', 'User', 'API']);
  assert.deepEqual(spokenParts({ ...s, narration: 'Hello.' }).map((p) => p.text), ['Hello.']);
});

test('every drawing is explained in the guide and in the AI instructions', () => {
  assert.deepEqual(Object.keys(MOTION_USE).sort(), [...MOTIONS].sort());
  for (const name of MOTIONS.filter((n) => !isSign(n))) assert.ok(instructions().includes(`- \`${name}\`: `), name);
  assert.ok(instructions().includes('`letter A` to `letter Z`'));
});

test('motion templates give each drawing time to play', () => {
  for (const { name, text } of [...MOTION_TEMPLATES, ...TODDLER_TEMPLATES, ...FIELD_TEMPLATES, ...BUSINESS_TEMPLATES]) {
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

test('arrows connect moving drawings', () => {
  const s = block('server: -> database:');
  assert.deepEqual(s.visual.items, [{ name: 'server', label: '' }, { name: 'database', label: '' }]);
  assert.deepEqual(s.visual.links, [{ from: 0, to: 1 }]);
  assert.deepEqual(s.warnings, []);
  const chain = block('person: User -> server: API --> database\nserver <-> cache: Hot\ndatabase -> server: API').visual;
  assert.deepEqual(chain.items.map((m) => m.name), ['person', 'server', 'database', 'cache']);
  assert.deepEqual(chain.links, [{ from: 0, to: 1 }, { from: 1, to: 2, dashed: true }, { from: 1, to: 3, both: true }, { from: 2, to: 1 }]);
  assert.deepEqual(block('server: A -> server: B').visual.links, [{ from: 0, to: 1 }]);
  assert.deepEqual(block('server -> server').visual.items.length, 2);
  assert.deepEqual(block('server ->').warnings, []); // still typing
  assert.match(block('server -> unicorn').warnings[0], /"unicorn"/);
  assert.deepEqual(block('script: a -> b').visual.items, [{ name: 'script', label: 'a -> b' }]); // only a label
  assert.equal(block('server\ndatabase').visual.links, undefined);
});

test('other versions are written with -v2 and -v3, also in text', () => {
  for (const [said, name] of [['bunny-v2', 'bunnyv2'], ['Person v2', 'personv2'], ['rabbit-v2', 'bunnyv2'], ['bunny-v3', 'bunnyv3'], ['Person v3', 'personv3'], ['bunny', 'bunny'], ['person', 'person']]) assert.equal(motionFor(said), name, said);
  for (const name of ['bunny-v2', 'person-v2', 'bunny-v3', 'person-v3']) assert.ok(isPicture(name), name);
});

for (const v of ['v2', 'v3', 'v4']) test(`every drawing and action has a design with -${v}`, () => {
  const one = (text) => { const [s] = parse(`\`\`\`motion\n${text}\n\`\`\``); assert.deepEqual(s.warnings, [], text); return s.visual.items[0]; };
  for (const name of MOTIONS.filter((n) => !/v[23]$/.test(n))) {
    assert.ok(isPicture(`${name}-${v}`), name);
    const said = SAY_ACTION[name] ?? name;
    if (v !== 'v4' && ['bunny', 'person'].includes(name)) assert.equal(one(`${said}-${v}: A`).name, `${name}${v}`);
    else { const { design, ...rest } = one(`${said}-${v}: A`); assert.equal(design, v, name); assert.deepEqual(rest, one(`${said}: A`), name); }
  }
  for (const text of [`girl-${v} typing: Su`, `girl typing-${v}: Su`, `girl typing ${v}: Su`]) assert.deepEqual(one(text), { name: 'girl typing', label: 'Su', design: v }, text);
  assert.deepEqual(one(`scoreboard-${v}: Arsenal 2 - 1 Chelsea (red)`).values.score, [2, 1]);
  assert.equal(one(`🐍-${v}: Cobra (sound)`).sound, true);
  assert.ok(isPicture(`rocket-${v}`) && !isPicture(`nothing-${v}`) && !isPicture(v));
  assert.equal(one(`server: ${v}`).design, undefined, 'a label stays a label');
  assert.equal(parse(`\`\`\`motion\ndog-${v}: A -> cat: B\ndog-${v}: A -> bird: C\ndog: A\n\`\`\``)[0].visual.items.length, 4);
  const [{ visual }] = parse(`\`\`\`dialogue\ngirl-${v} Su (typing): Hi\nboy Aung: Hello\nSu: Bye\n\`\`\``);
  assert.deepEqual(visual.cast.map((s) => [s.kind, s.name, s.design]), [['girl', 'Su', v], ['boy', 'Aung', undefined]]);
});

test('the actions that the comic people do by hand are actions of everyone', () => {
  for (const deed of COMIC_DEEDS) {
    assert.ok(DEEDS.includes(deed), deed);
    for (const who of ['man', 'woman']) {
      const [scene] = parse('```motion\n' + `${who}-v4 ${deed}: A` + '\n```');
      assert.deepEqual(scene.warnings, []);
      assert.deepEqual(scene.visual.items, [{ name: `${who} ${deed}`, label: 'A', design: 'v4' }]);
    }
  }
});

test('the man and the woman can have a feeling, in every design', () => {
  for (const [line, name] of [['man', 'person'], ['man-v4', 'person'], ['woman-v4', 'woman'], ['woman', 'woman']]) {
    const [scene] = parse('```motion\n' + line + ': Hello (scared)\n```');
    assert.deepEqual(scene.warnings, []);
    const [item] = scene.visual.items;
    assert.deepEqual([item.name, item.label, item.mood], [name, 'Hello', 'scared']);
  }
});
