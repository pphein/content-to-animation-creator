import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { CHAT_STYLES, chatStyle, clockIn, clockText } = await import('../public/chat-styles.js');
const { contrast } = await import('../public/look.js');
const { parse } = await import('../public/parser.js');
const { spokenParts } = await import('../public/speech.js');
const { suggest } = await import('../public/suggest.js');
const { CHAT_TEMPLATES } = await import('../public/templates-chat.js');
const { buildTimeline } = await import('../public/timeline.js');

const chat = (head, body = 'A: Hi\nMe: Hello') => parse(`\`\`\`chat ${head}\n${body}\n\`\`\``)[0];

test('the app of a chat, also by its other names', () => {
  for (const id of Object.keys(CHAT_STYLES)) assert.deepEqual([chat(id).visual.app, chat(id).warnings], [id, []]);
  for (const [text, app] of [['Facebook Messenger', 'messenger'], ["what's app", 'whatsapp'], ['FB', 'messenger'], ['Viber style', 'viber'], ['ig', 'instagram']]) assert.deepEqual(chatStyle(text), { unknown: [], app });
  const s = chat('viber dark');
  assert.deepEqual([s.visual.app, s.visual.dark], ['viber', true]);
  assert.equal(chat('', 'style: WhatsApp dark\nA: Hi').visual.app, 'whatsapp');
  assert.equal(chat('dark').visual.app, 'messenger');
  assert.match(chat('icq').warnings[0], /Unknown chat style "icq".*viber/);
  assert.deepEqual([chat('').visual.app, chat('').warnings], [undefined, []]);
});

test('time, status and likes are not messages', () => {
  const s = chat('viber', 'title: Shop\nstatus: Online\ntime: ၉:၄၁ PM\nA: Hi | :heart:\nMe: a | b\nMe: x | :nothing-like-it:');
  assert.deepEqual(s.visual.items.map((i) => [i.label, i.love]), [['Hi', 'heart'], ['a | b', undefined], ['x | :nothing-like-it:', undefined]]);
  assert.deepEqual([s.visual.status, clockText(s.visual.time)], ['Online', '9:41 PM']);
  assert.deepEqual(spokenParts(s).map((p) => p.text).slice(0, 2), ['Hi', 'a | b']);
  assert.match(chat('viber', 'time: soon\nA: Hi').warnings[0], /9:41/);
  assert.match(chat('', 'time: 9:41\nA: Hi').warnings[0], /need an app/);
});

test('the clock', () => {
  assert.deepEqual(['9:41', '12:05 AM', '12:30 pm', '23:59'].map((x) => clockText(clockIn(x), 1)), ['9:42', '12:06 AM', '12:31 PM', '0:00']);
  assert.deepEqual(['25:00', '9:75', '13:00 PM', '0:10 AM', 'x'].map(clockIn), [null, null, null, null, null]);
});

test('messages can be read in every app', () => {
  for (const [id, look] of Object.entries(CHAT_STYLES)) {
    for (const name of ['light', 'dark']) {
      const p = look[name];
      for (const [fill, ink] of [p.mine, p.other, [p.bar, p.title], [p.bar, p.barInk], [p.bg, p.dim], [p.other[0], p.dim], ...(p.fade ? [[p.fade, p.mine[1]]] : [])]) assert.ok(contrast(fill, ink) >= 4, `${id} ${name} ${fill} ${ink} ${contrast(fill, ink).toFixed(1)}`);
      if (p.tick) assert.ok(contrast(p.mine[0], p.tick) >= 3, `${id} ${name} tick ${contrast(p.mine[0], p.tick).toFixed(1)}`);
    }
  }
});

test('apps are suggested after chat', () => {
  const names = (text) => suggest(text, text.length)?.items.map((i) => i.label) ?? [];
  assert.deepEqual(names('```chat ').sort(), Object.keys(CHAT_STYLES).sort());
  assert.deepEqual(names('```chat vi'), ['viber']);
  assert.deepEqual(names('```chat viber '), ['dark']);
});

test('chat templates are clean and short', () => {
  for (const { name, text, show } of CHAT_TEMPLATES) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], name);
    assert.ok(scenes[show].visual.app, name);
    const { total } = buildTimeline(scenes, []);
    assert.ok(total >= 10 && total <= 50, `${name}: ${total.toFixed(1)} s`);
  }
});
