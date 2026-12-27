import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../public/parser.js';
import { pronounce } from '../public/speech.js';

test('tags in backticks are kept everywhere', () => {
  assert.equal(parse('# Use `<h1>`')[0].heading, 'Use `<h1>`');
  assert.equal(parse('## A\n\nUse `<h1>` and `</h1>`')[0].narration, 'Use `<h1>` and `</h1>`');
  assert.deepEqual(parse('## A\n- `<h1>` big\n- `<!DOCTYPE html>`')[0].visual.items, ['`<h1>` big', '`<!DOCTYPE html>`']);
  assert.equal(parse('## A\n> `<h1>` x')[0].visual.text, '`<h1>` x');
  assert.deepEqual(parse('## A\n| a | b |\n|---|---|\n| `<p>` | x |')[0].visual.rows, [['`<p>`', 'x']]);
  assert.equal(parse('## A\n\n`__init__` and __bold__')[0].narration, '`__init__` and **bold**');
  assert.equal(parse('## A\n\n[`<a>`](http://x)')[0].narration, '`<a>`');
  assert.deepEqual(parse('## A\n\n`<h1>`')[0].warnings, []);
});

test('pasted HTML is removed with a warning', () => {
  const [s] = parse('## A\n\n<h1>Use</h1> it <b>here</b><br>now <a href="x">link</a>');
  assert.equal(s.narration, 'Use it here now link');
  assert.equal(s.warnings.length, 1);
  assert.match(s.warnings[0], /Removed <h1> <\/h1> <b> from/);
  assert.equal(parse('## A\n\n<ul>\n<li>one</li>\n</ul>')[0].narration.trim(), 'one'); // the end is on another line
});

test('a word in < > is shown exactly', () => {
  const see = (t) => { const [s] = parse(t); assert.deepEqual(s.warnings, [], t); return s; };
  assert.equal(see('## A\n\nLearn <javascript> and <h1> now').narration, 'Learn `<javascript>` and `<h1>` now');
  assert.equal(see('## A\n\n<မြန်မာ> <c++> <first name> List<String>').narration, '`<မြန်မာ>` `<c++>` `<first name>` List`<String>`');
  assert.equal(see('# Use <javascript>').heading, 'Use `<javascript>`');
  assert.deepEqual(see('## A\n- <go> x\n- y').visual.items, ['`<go>` x', 'y']);
  assert.equal(see('> **<go>** ==a <go>== {green:<go>} `<go>`').visual.text, '**<go>** ==a <go>== {green:<go>} `<go>`');
  assert.deepEqual(see('## A\n| <a> | b |\n|---|---|\n| <x> | 1 |').visual.rows, [['`<x>`', '1']]);
  assert.equal(see('```dialogue\nboy: I like <go>\n```').visual.said[0].text, 'I like `<go>`');
  assert.equal(see('```motion\nserver: <go>\n```').visual.items[0].label, '`<go>`');
  assert.equal(see('```flow\nApp -> Server: <token>\n```').visual.edges[0].label, '`<token>`');
  assert.equal(see('## A\n\nUse <h1> here\n\n```html\n<h1>x</h1>\n```').narration, 'Use `<h1>` here'); // code does not count
  assert.equal(see('## A\n\nif a < b and c > d').narration, 'if a < b and c > d');
});

test('the voice reads a tag by its name', () => {
  const en = 'en-US-JennyNeural';
  assert.equal(pronounce('Use <h1> and </h1>', [], en), 'Use h1 and h1');
  assert.equal(pronounce('<a href="x">', [], en), 'a');
  assert.equal(pronounce('Use <javascript> and <first name>', [], en), 'Use javascript and first name');
  assert.equal(pronounce('if a < b and c > d', [], en), 'if a < b and c > d');
  assert.equal(pronounce('<h1> x', [{ word: '<h1>', say: 'heading one' }], en), 'heading one x');
  assert.equal(pronounce('<h1> x', [{ word: 'h1', say: 'heading one' }], en), 'heading one x');
});
