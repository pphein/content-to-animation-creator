import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { parse } = await import('../public/parser.js');
const { spokenParts } = await import('../public/speech.js');
const { TREND_TEMPLATES } = await import('../public/templates-trend.js');
const { buildTimeline, entry, estimate } = await import('../public/timeline.js');

const block = (type, body, before = '') => parse(`## A\n${before}\`\`\`${type}\n${body}\n\`\`\``)[0];
const said = (s) => spokenParts(s).map((p) => [p.text, p.step, p.wait]);
const QUIZ = 'question: Capital?\n- Yangon\n- [x] Naypyidaw\ntime: 4\nanswer: Since 2006';

test('a quiz waits before it shows the answer', () => {
  const s = block('quiz', QUIZ);
  assert.deepEqual([s.visual.right, s.visual.time, s.visual.waits, s.warnings], [1, 4, { 2: 4 }, []]);
  assert.deepEqual(said(s), [['A', undefined, undefined], ['Capital?', undefined, undefined], ['Yangon', 0, undefined], ['Naypyidaw', 1, undefined], ['Naypyidaw။ Since 2006', 2, 4]]);
  const e = entry(s, null);
  assert.equal(e.cues.length, 3);
  assert.ok(e.cues[0] > 0.3 && e.cues[2] - e.cues[1] >= 4 && e.dur > e.cues[2] + 1, String(e.cues));
  const script = entry(block('quiz', QUIZ, 'Think about it.\n\n'), null);
  assert.ok(script.cues.every((q, i) => Number.isFinite(q) && (!i || q > script.cues[i - 1])) && script.cues[2] - script.cues[1] >= 4, String(script.cues));
  const own = entry(s, { duration: 9, cues: [1, 2, 7] }); // a recording: the speaker decides
  assert.deepEqual(own.cues, [1.25, 2.25, 7.25]);
});

test('quiz mistakes are explained', () => {
  assert.match(block('quiz', 'question: Q\n- a\n- b').warnings[0], /\[x\]/);
  assert.match(block('quiz', 'question: Q\n- [x] a\n- [x] b').warnings[0], /only one/);
  assert.match(block('quiz', 'question: Q\n- [x] a\n- b\ntime: 99').warnings[0], /1 to 15/);
  assert.match(block('quiz', 'question: Q\n- [x] a').warnings[0], /2 answers/);
  assert.equal(entry(block('quiz', 'question: Q\n- a\n- b'), null).cues.length, 2);
});

test('a poll with and without a result', () => {
  const s = block('poll', 'Tea or coffee?\n- Tea: 38%\n- Coffee: 62%\nnote: Tell us');
  assert.deepEqual([s.visual.question, s.visual.items, s.visual.note, s.warnings], ['Tea or coffee?', [{ label: 'Tea', value: '38%' }, { label: 'Coffee', value: '62%' }], 'Tell us', []]);
  assert.deepEqual(block('poll', 'question: Q\nA. One: more\nB. Two').visual.items, [{ label: 'One: more', value: '' }, { label: 'Two', value: '' }]);
  assert.deepEqual(said(s).slice(1).map((p) => p[0]), ['Tea or coffee?', 'Tea', 'Coffee', 'Tell us']);
  assert.match(block('poll', 'question: Q\n- 1\n- 2\n- 3\n- 4\n- 5').warnings[0], /At most 4/);
});

test('a top list counts down to number 1', () => {
  const names = (body) => block('top', body).visual.items.map((i) => i.label);
  assert.deepEqual(names('3. C\n2. B\n1. A'), ['C', 'B', 'A']);
  assert.deepEqual(names('1. A\n2. B\n3. C'), ['C', 'B', 'A']);
  assert.deepEqual(names('၁. A\n၂. B'), ['B', 'A']);
  assert.deepEqual(names('C\nB: good\nA'), ['C', 'B', 'A']);
});

test('a comment and its reply, and a hook', () => {
  const s = block('comment', 'name: Su\ntext: How much?\nreply: Only $5\nlikes: 24');
  assert.deepEqual([s.visual.name, s.visual.likes, s.visual.items.map((i) => i.label), s.warnings], ['Su', '24', ['How much?', 'Only $5'], []]);
  assert.ok(entry(s, null).cues[1] > entry(s, null).cues[0]);
  assert.match(block('comment', 'name: Su').warnings[0], /text:/);
  const hook = parse('```hook\nStop!\nYou need **this**\n```')[0];
  assert.deepEqual([hook.visual.items.length, hook.warnings], [2, []]);
  assert.ok(estimate(hook) <= 4);
});

test('trend templates are short, clean and start with a strong scene', () => {
  for (const { name, text } of TREND_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    assert.ok(['hook', 'comment'].includes(scenes[0].visual.type), name);
    const { total } = buildTimeline(scenes, []);
    assert.ok(total >= 12 && total <= 45, `${name}: ${total.toFixed(1)} s`);
  }
});
