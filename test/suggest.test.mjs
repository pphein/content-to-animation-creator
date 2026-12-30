import test from 'node:test';
import assert from 'node:assert/strict';
import { SHORTCUTS, signPlace, suggest } from '../public/suggest.js';
import { parse } from '../public/parser.js';

// `|` is the cursor. Returns the labels, or the text after the first match is taken.
const at = (s) => suggest(s.replace('|', ''), s.indexOf('|'));
const labels = (s) => at(s)?.items.map((i) => i.label) ?? [];
const take = (s, label) => {
  const r = at(s);
  const item = label ? r.items.find((i) => i.label === label) : r.items[0];
  const text = s.replace('|', '');
  return text.slice(0, r.from) + item.insert + text.slice(r.to);
};
const motion = (line, end = '\n```') => `\`\`\`motion\n${line}${end}`;
const talk = (line) => `\`\`\`dialogue\nboy Aung: hi\n${line}\n\`\`\``;

test('blocks are suggested at the start of a line and get their end', () => {
  assert.equal(take('```mo|'), '```motion\n|\n```');
  assert.equal(take('```mo|\nserver\n```'), '```motion\nserver\n```'); // it has an end already
  assert.equal(take('```mo|\n\n```flow\nA -> B\n```'), '```motion\n|\n```\n\n```flow\nA -> B\n```');
  assert.equal(take('```py|'), '```python\n|\n```');
  assert.ok(labels('/|').length > 12);
  assert.equal(take('/di|'), '```dialogue\n|\n```');
  assert.deepEqual([labels('a /|'), labels('/etc|')], [[], []]);
});

test('every block from the / menu can be parsed', () => {
  for (const { label, insert } of at('/|').items) {
    const text = insert.startsWith('| ') ? insert : insert.replace('|', { motion: 'server', action: 'typing', dialogue: 'boy: hi', picture: 'shop', code: 'a', word: 'Hello', settings: 'theme ocean' }[label] ?? '');
    if (label === 'mistake') continue; // it needs two sentences, which are still to be written
    assert.deepEqual(parse(`## A\n\n${text}`).flatMap((s) => s.warnings), [], label);
  }
});

test('/ lists all blocks and settings, and in a block what it can have', () => {
  assert.equal(labels('/|').length, SHORTCUTS['/'].length);
  assert.equal(labels('@|').length, SHORTCUTS['@'].length);
  assert.equal(take(motion('/ser|')), motion('server: '));
  assert.equal(take(motion('/girl|'), 'girl …'), motion('girl '));
  assert.equal(take(talk('/gi|')), talk('girl '));
  assert.deepEqual([labels('```js\n/|\n```'), labels('```stats\n/|\n```')], [[], []]);
});

test('the / and @ buttons write where the sign lists something', () => {
  const press = (s, sign) => { const text = s.replace('|', ''); const { at: a, lead } = signPlace(text, s.indexOf('|'), sign); return `${text.slice(0, a)}${lead}${sign}|${text.slice(a)}`; };
  assert.equal(press('|', '/'), '/|');
  assert.equal(press('## A\n\n|', '@'), '## A\n\n@|');
  assert.equal(press('## A| b\n\nc', '@'), '## A b\n\n@|\n\nc');
  assert.equal(press('```js\na|\nb\n```\nc', '/'), '```js\na\nb\n```\n\n/|\nc');
  assert.equal(press(motion('server|'), '/'), motion('server\n/|'));
  assert.equal(signPlace('```js\na', 7, '/'), null); // a block without an end
});

test('drawings and actions in a motion block', () => {
  assert.equal(take(motion('ser|')), motion('server: '));
  assert.equal(take(motion('mic|')), motion('microphone: '));
  assert.equal(take(motion('ser|: API')), motion('server: API'));
  assert.equal(take(motion('girl typ|')), motion('girl typing: '));
  assert.equal(take(motion('girl face|')), motion('girl watching facebook: '));
  assert.deepEqual(labels(motion('gi|')).slice(0, 5), ['girl', 'gift', 'gitops', 'ginger', 'girl …']);
  assert.equal(labels('a :hea|')[0], 'heart');
  assert.deepEqual(labels(motion('server: ty|')), []);
  assert.deepEqual(labels(motion('server\n```\n\nser|', '')), []);
  for (const { insert, more } of at(motion('|')).items) if (!more) assert.deepEqual(parse(motion(insert))[0].warnings, [], insert);
});

test('characters, names and feelings in a dialogue', () => {
  assert.equal(take(talk('gi|')), talk('girl '));
  assert.equal(take(talk('Au|')), talk('boy Aung: '));
  assert.equal(take(talk('boy Aung (ha|')), talk('boy Aung (happy): '));
  assert.equal(take(talk('boy Aung (ha|): hello')), talk('boy Aung (happy): hello'));
  assert.deepEqual(labels(talk('boy Aung: gi|')), []);
});

test('actions with a device are suggested, with or without "on"', () => {
  assert.equal(take(motion('girl typing co|')), motion('girl typing computer: '));
  assert.equal(take(motion('girl typing on co|')), motion('girl typing computer: '));
  assert.equal(take(motion('boy playing game ph|')), motion('boy playing game on phone: '));
  for (const device of ['laptop', 'computer', 'tablet', 'phone']) for (const verb of ['typing', 'watching']) assert.ok(labels(motion(`girl ${verb} |`)).includes(`girl ${verb} ${device}`), `${verb} ${device}`);
});

test('icons, colors and settings', () => {
  assert.equal(take('- :datab|'), '- :database:');
  assert.equal(take('a {gre|'), 'a {green:|}');
  assert.equal(take('@th|'), '@theme |');
  assert.equal(take('@theme oc|'), '@theme ocean');
  for (const s of ['10:3|', 'std::st|', 'note:da|', ':database:|', '```js\na = :da|', '```js\n{re|', 'abc|', '|']) assert.deepEqual(labels(s), [], s);
});

test('Enter starts a new line when nothing is half typed', () => {
  assert.equal(at(motion('|')).pick, -1);
  assert.equal(at(motion('server|')).pick, -1);
  assert.equal(at('```|').pick, -1);
  assert.equal(at('```js|').pick, -1);
  assert.equal(at(motion('serv|')).pick, 0);
  assert.equal(at(motion('girl |')).pick, -1);
  assert.equal(at('/|').pick, 0);
  assert.equal(at('မြန်မာ :hea|').pick, 0);
});

test('code options and font sizes are suggested after the language', () => {
  assert.deepEqual(labels('```js |'), ['size', 'steps', 'good', 'bad']);
  assert.equal(at('```js |').pick, -1); // Enter still starts a new line
  assert.equal(take('```js si|'), '```js size{|}');
  assert.equal(take('```js {1}|', 'size'), '```js {1} size{|}');
  assert.ok(!labels('```js size{60} |').includes('size'));
  assert.ok(!labels('```js | size{60}').includes('size'));
  const all = at('```js size{|}');
  assert.equal(all.items[all.pick].label, '60');
  for (const { label } of all.items) {
    const text = `${take('```js size{|}', label)}\na\n\`\`\``;
    assert.equal(parse(text)[0].visual.size, +label);
  }
  assert.equal(take('```js size{3|'), '```js size{30}');
  assert.equal(take('```js size{55|}'), '```js size{55}');
  assert.deepEqual([labels('```js size{7|'), labels('```js size{99|'), labels('```js good{|'), labels('```motion |')], [['72'], [], [], []]);
  assert.ok(labels('a {|').includes('red'));
});

test('drawings are suggested after an arrow', () => {
  assert.equal(take(motion('server: API -> data|'), 'database'), motion('server: API -> database: '));
  assert.ok(labels(motion('server -> |')).length > 10);
  assert.deepEqual(labels(motion('server: a|')), []);
});

test('feelings and actions are suggested in a dialogue', () => {
  const at = (text) => suggest(text, text.length)?.items.map((i) => i.label) ?? [];
  const D = '```dialogue\nman Ko Ko: hi\ncat Tom: hi\n';
  assert.equal(at(`${D}Ko Ko (hap`)[0], 'happy');
  assert.equal(at(`${D}Ko Ko (using p`)[0], 'using phone');
  assert.equal(at(`${D}Ko Ko (happy, typ`)[0], 'typing');
  assert.ok(at(`${D}Ko Ko (`).includes('happy'));
  assert.equal(at(`${D}Tom (typ`)[0], 'typing');
  const text = `${D}Ko Ko (happy, drin`;
  const r = suggest(text, text.length);
  assert.equal(text.slice(0, r.from) + r.items[0].insert, `${D}Ko Ko (happy, drinking): `);
});

test('the 2D design is suggested after -v', () => {
  const first = (text) => { const r = suggest(text, text.length); return r.items[0].insert; };
  assert.equal(first('```motion\ndog-v'), 'dog-v2: ');
  assert.equal(first('```motion\ngirl typing-v2'), 'girl typing-v2: ');
  assert.equal(first('## :whale-v'), ':whale-v2:');
  assert.equal(first('```motion\ngirl typing-v3'), 'girl typing-v3: ');
  assert.equal(first('## :whale-v3'), ':whale-v3:');
  assert.equal(first('```motion\ngirl typing-v4'), 'girl typing-v4: ');
});
