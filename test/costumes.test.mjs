import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLook } from '../public/look.js';
import { DEEDS, DOERS, MOTION_GROUPS, drawMotion, drawSpeaker, motionFor } from '../public/motion.js';
import { parse } from '../public/parser.js';

const read = (lines) => parse(`\`\`\`motion\n${lines}\n\`\`\``)[0];
const item = (line) => { const s = read(line); assert.deepEqual(s.warnings, [], line); return s.visual.items[0]; };
// Everything that is drawn, as one text.
function drawn(draw) {
  const calls = [];
  const ctx = new Proxy({}, {
    get: (o, k) => (k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 }) : (...a) => { for (const n of a) if (typeof n === 'number') assert.ok(Number.isFinite(n), k); calls.push(k, ...a.map((x) => (typeof x === 'number' ? x.toFixed(2) : String(x)))); }),
    set: (o, k, v) => { o[k] = v; calls.push(k, v); return true; },
  });
  draw(ctx);
  return calls.join();
}
const c = resolveLook({});
const motion = (name, more, t = 1.3) => drawn((ctx) => drawMotion(ctx, name, 0, 0, 200, t, c, 'x', more));

test('the bear watches youtube', () => {
  const s = read('girl using phone: Su\nboy watching youtube: Aung\nbear watching youtube: Toddy');
  assert.deepEqual(s.warnings, []);
  assert.deepEqual(s.visual.items, [{ name: 'girl texting', label: 'Su' }, { name: 'boy youtube', label: 'Aung' }, { name: 'bear youtube', label: 'Toddy' }]);
});

test('every character can do every action, and looks different from the others', () => {
  for (const group of ['Characters', 'People at work', 'Animals for toddlers']) for (const name of MOTION_GROUPS[group]) assert.ok(DOERS.includes(name), name);
  for (const who of DOERS) for (const deed of DEEDS) assert.equal(motionFor(`${who} ${deed}`), `${who} ${deed}`);
  for (const deed of ['youtube', 'walking', 'happy']) assert.equal(new Set(DOERS.map((who) => motion(`${who} ${deed}`))).size, DOERS.length, deed);
  assert.ok(new Set(DOERS.map((who) => motion(`${who} sleeping`))).size > 70); // the blanket hides the clothes
  // All actions, each with some of the characters.
  DEEDS.forEach((deed, i) => { for (let k = 0; k < 6; k++) assert.notEqual(motion(`${DOERS[(i + k * 17) % DOERS.length]} ${deed}`), motion(deed), `${DOERS[(i + k * 17) % DOERS.length]} ${deed}`); });
  // In a dialogue too.
  for (const kind of ['bear', 'cat', 'police', 'robot', 'man', 'girl']) for (const deed of ['texting', 'walking', 'dance']) for (const twin of [0, 1]) assert.ok(drawn((ctx) => drawSpeaker(ctx, { kind, twin }, 0, 0, 200, 1, c, 'x', { deed, mood: 'laugh', talking: true })));
});

test('other words for people work, and an unknown one is explained', () => {
  for (const [said, name] of [['little sister typing', 'girl typing'], ['my uncle watching tv', 'father television'], ['Teddy bear reading', 'bear reading'], ['two', undefined], ['happy girl', 'girl happy'], ['cat dancing', 'cat dance'], ['girls playing football', 'girl football'], ['policeman driving', 'police driving'], ['kitten sleeping', 'cat sleeping']]) assert.equal(motionFor(said), name, said);
  const s = read('Su using phone');
  assert.equal(s.visual.items[0].name, 'texting');
  assert.match(s.warnings[0], /"Su".*girl using phone: Su/);
  assert.match(read('unicorn')?.warnings[0], /No moving drawing for "unicorn"/);
});

test('someone can have a face, hair, glasses and a hat', () => {
  assert.deepEqual(item('girl using phone: Su (happy, curly hair, glasses, crown, red, slow)'), { name: 'girl texting', label: 'Su', mood: 'laugh', hair: 'curly', glasses: true, wear: 'crown', tone: 'red', speed: 'slow' });
  for (const name of ['girl typing', 'bear walking', 'king youtube', 'girl', 'typing', 'girl sleeping']) for (const style of [{ hair: 'spiky' }, { glasses: true }, { wear: 'crown' }, { mood: 'angry' }]) {
    if (style.hair && name === 'bear walking') continue; // fur
    if (style.mood && name === 'girl sleeping') continue;
    assert.notEqual(motion(name, style), motion(name), `${name} ${JSON.stringify(style)}`);
  }
  // Other drawings keep such words in their label.
  assert.equal(item('server: Users are (happy)').label, 'Users are (happy)');
  assert.equal(item('chart: Sales (long)').label, 'Sales (long)');
});
