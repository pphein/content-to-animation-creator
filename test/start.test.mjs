import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { findBeat, nearBeat, nextBeat } = await import('../public/beat.js');
const { openingsOf, useOpening } = await import('../public/business.js');
const { seriesText } = await import('../public/look.js');
const { parse } = await import('../public/parser.js');
const { postText } = await import('../public/post.js');
const { slidesOf } = await import('../public/slides.js');
const { beatOf } = await import('../public/sound.js');
const { spokenParts } = await import('../public/speech.js');
const { START_TEMPLATES } = await import('../public/templates-start.js');
const { buildTimeline, entry } = await import('../public/timeline.js');

const block = (type, body) => parse(`## A\n\`\`\`${type}\n${body}\n\`\`\``)[0];
const said = (s) => spokenParts(s).slice(1).map((p) => p.text);

test('a challenge has rules and a hashtag', () => {
  const s = block('challenge', 'title: Read **more**\n- One\n2. Two\ntag: My Tag\nnote: Go');
  assert.deepEqual([s.visual.title, s.visual.items.map((i) => i.label), s.visual.tag, s.warnings], ['Read **more**', ['One', 'Two'], '#MyTag', []]);
  assert.deepEqual(said(s), ['Read more', 'One', 'Two', 'Go']);
  assert.equal(entry(s, null).cues.length, 2);
  assert.match(postText([s], {}, 'tiktok'), /#MyTag/);
});

test('a blank is filled after a moment, or stays empty', () => {
  const s = block('blank', 'text: I like ____ a lot\nanswer: tea');
  assert.deepEqual([s.visual.text, s.visual.waits, s.warnings], ['I like ==tea== a lot', { 0: 2 }, []]);
  assert.deepEqual(said(s), ['I like … a lot', 'tea']);
  assert.ok(entry(s, null).cues[0] >= 2);
  const open = block('blank', 'text: I like ____\nnote: Tell me');
  assert.deepEqual([open.visual.items.length, open.visual.waits, open.warnings, said(open)], [0, undefined, [], ['I like …', 'Tell me']]);
  assert.match(block('blank', 'text: no place').warnings[0], /____/);
});

test('a wheel stops at the marked choice, always the same without a mark', () => {
  const s = block('spin', 'question: Q\n- a\n- [x] b\n- c');
  assert.deepEqual([s.visual.right, s.visual.choices, s.warnings, said(s)], [1, ['a', 'b', 'c'], [], ['Q', 'b']]);
  assert.ok(entry(s, null).cues[0] >= 3);
  assert.equal(block('spin', '- a\n- b\n- c').visual.right, block('spin', '- a\n- b\n- c').visual.right);
  assert.match(block('spin', '- a').warnings[0], /2 choices/);
  const many = block('spin', Array.from({ length: 10 }, (_, i) => `- ${i === 9 ? '[x] ' : ''}n${i}`).join('\n'));
  assert.ok(many.visual.choices.length === 8 && many.visual.right < 8 && /At most 8/.test(many.warnings[0]));
});

test('the wheel can wait before it turns', () => {
  const spin = (line) => block('spin', `question: Q\n${line}\n- a\n- [x] b`);
  for (const line of ['wait: 2', '@wait 2', '@wait: 2', 'Wait: 2 seconds', 'wait: ၂']) {
    const s = spin(line);
    assert.deepEqual([s.visual.wait, s.visual.waits, s.visual.question, s.warnings], [2, { 0: 5 }, 'Q', []], line);
  }
  const [plain, later] = ['', 'wait: 2.5'].map((line) => entry(spin(line), null));
  assert.ok(Math.abs(later.cues[0] - plain.cues[0] - 2.5) < 1e-9 && Math.abs(later.dur - plain.dur - 2.5) < 1e-9);
  assert.equal(spokenParts(spin('wait: 2')).length, spokenParts(spin('')).length);
  assert.notDeepEqual(spokenParts(spin('wait: 2')), spokenParts(spin(''))); // the auto voice has the pause in it
  for (const line of ['wait: 0', 'wait:']) assert.deepEqual([spin(line).visual.wait, spin(line).warnings], [undefined, []]);
  for (const line of ['wait: 90', 'wait: soon']) assert.match(spin(line).warnings[0], /0.5 to 15/);
  assert.equal(block('spin', 'Wait, what?\n- a\n- b').visual.question, 'Wait, what?');
});

test('in a group, the question is shown before the result', () => {
  const at = (body) => { const s = parse(`## A\n@group\n${body}\n@end`)[0]; assert.deepEqual(s.warnings, []); return entry(s, null); };
  const wheel = '```spin\nwait: 3\n- a\n- [x] b\n```';
  const [shown, stops, list] = at(`${wheel}\n\n- done`).cues;
  assert.ok(stops - shown >= 6 && list > stops, `${shown} ${stops} ${list}`);
  const [before, seen, end] = at(`- first\n\n@wait 2\n${wheel}`).cues;
  assert.ok(seen - before >= 2 && end - seen >= 6 - 1e-9, `${before} ${seen} ${end}`); // both pauses, in order
  const [asked, filled] = at('```blank\ntext: I ____ it\nanswer: like\n```\n\n- done').cues;
  assert.ok(filled - asked >= 2);
  assert.equal(at('```blank\ntext: I ____ it\n```\n\n- done').cues.length, 2);
});

test('long Burmese words break between syllables', async () => {
  const { breakable } = await import('../public/text.js');
  assert.deepEqual(breakable('မုန့်ဟင်းခါး'), ['မုန့်', 'ဟင်း', 'ခါး']);
  assert.deepEqual(breakable('ထမင်းကြော်'), ['ထ', 'မင်း', 'ကြော်']);
  assert.deepEqual(breakable('မန္တလေး'), ['မန္တ', 'လေး']);
  assert.deepEqual(breakable('abc'), ['a', 'b', 'c']);
  for (const word of ['ကျောင်းသားများ', 'ဥပမာ၁၂', 'Teaမုန့်']) assert.equal(breakable(word).join(''), word);
});

test('a tier list', () => {
  const s = block('tier', 'S: Tea\nA: Coffee, Juice၊ Milk\nD:');
  assert.deepEqual([s.visual.tiers, s.visual.items.map((i) => [i.label, i.row]), s.warnings], [['S', 'A', 'D'], [['Tea', 0], ['Coffee', 1], ['Juice', 1], ['Milk', 1]], []]);
});

test('a hook with several openings', () => {
  const scenes = parse('```hook\nOne\nor:\nTwo\n**Three**\nor:\n```\n\n## B\nx');
  assert.deepEqual([openingsOf(scenes), scenes[0].warnings], [{ index: 0, count: 2 }, []]);
  const words = (k) => useOpening(scenes, k)[0].visual.items.map((i) => i.label);
  assert.deepEqual([words(0), words(1), words(9)], [['One'], ['Two', '**Three**'], ['Two', '**Three**']]);
  assert.equal(openingsOf(parse('```hook\nThis or that\n```')), null);
});

test('the number in a series', () => {
  assert.deepEqual([null, { label: 'Day', n: null }, { label: 'Day', n: 3, of: 30 }, { label: '', n: 2 }].map(seriesText), ['', '', 'Day 3/30', 'Part 2']);
});

test('scenes and steps are on the beat', () => {
  const beat = { period: 0.5, phase: 0.1, loop: 10 };
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ${b}`);
  near(nextBeat(beat, 0), 0.1); near(nextBeat(beat, 0.1), 0.1); near(nextBeat(beat, 0.2), 0.6); near(nextBeat(beat, 9.95), 10.1); near(nextBeat(beat, 20.3), 20.6);
  near(nearBeat(beat, 0.7), 0.6); near(nearBeat(beat, 0.9), 1.1);
  const scenes = parse(START_TEMPLATES.map((t) => t.text).join('\n---\n'));
  const grid = beatOf('upbeat');
  const takes = scenes.map((_, i) => (i === 1 ? { duration: 5.03, cues: [0.4, 2.1, 3.3] } : null));
  const [plain, on] = [undefined, grid].map((b) => buildTimeline(scenes, takes, b));
  on.entries.forEach((e, i) => {
    assert.ok(e.dur > plain.entries[i].dur - 0.06 && e.dur < plain.entries[i].dur + grid.period + 0.01);
    const off = ((e.start + e.dur) / grid.period) % 1;
    assert.ok(Math.min(off, 1 - off) < 1e-6);
    e.cues.forEach((q, k) => assert.ok(q < e.dur && (!k || q >= e.cues[k - 1])));
  });
  assert.deepEqual(on.entries[1].cues, plain.entries[1].cues); // a voice decides
});

test('the beat of music is found, and none in noise or silence', () => {
  const rate = 8000;
  const song = (seconds, fill) => { const d = new Float32Array(seconds * rate); fill(d); return { sampleRate: rate, duration: seconds, getChannelData: () => d }; };
  let seed = 1;
  const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823 - 1; };
  for (const [bpm, first] of [[92.3, 0.21], [120, 0], [141, 0.33]]) {
    const beat = findBeat(song(90, (d) => {
      d.forEach((_, i) => { d[i] = noise() * 0.02; });
      for (let t = first; t < 89; t += 60 / bpm) for (let i = 0; i < 600; i++) d[Math.round(t * rate) + i] += Math.sin(i * 0.12) * Math.exp(-i / 150) * 0.8;
    }));
    assert.ok(beat && Math.abs(60 / beat.period - bpm) < 0.15, `${bpm}: ${beat && 60 / beat.period}`);
    const off = (((80 - first) / beat.period) % 1 + 1) % 1; // still right after 80 seconds?
    const at = nearBeat(beat, first + Math.round((80 - first) / (60 / bpm)) * (60 / bpm));
    assert.ok(Math.abs(at - (first + Math.round((80 - first) / (60 / bpm)) * (60 / bpm))) < 0.05, `${bpm} ${off}`);
  }
  assert.equal(findBeat(song(30, () => {})), null);
  assert.equal(findBeat(song(30, (d) => d.forEach((_, i) => { d[i] = noise() * 0.3; }))), null);
});

test('templates to start a trend are short and clean', () => {
  for (const { name, text } of START_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    const timeline = buildTimeline(scenes, []);
    assert.ok(timeline.total >= 10 && timeline.total <= 45, `${name}: ${timeline.total.toFixed(1)} s`);
    for (const { entry: e, t } of slidesOf(timeline)) assert.ok(t >= 0 && t < e.dur, name);
  }
});
