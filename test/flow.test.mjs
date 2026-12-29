import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../public/parser.js';
import { suggest } from '../public/suggest.js';

const block = (type, lines) => parse(`\`\`\`${type}\n${lines}\n\`\`\``)[0];
const colors = (v) => [Object.fromEntries(v.nodes.map((n) => [n.label, n.color])), v.edges.map((e) => e.color)];

test('boxes and arrows can have colors', () => {
  const s = block('flow', 'Client (blue) -> Server: request (red)\nServer -> Database (#27d): query\nServer -> Client: response (orange)');
  assert.deepEqual(s.warnings, []);
  assert.deepEqual(colors(s.visual), [{ Client: 'blue', Server: undefined, Database: '#2277dd' }, ['red', undefined, 'orange']]);
  assert.deepEqual(s.visual.edges.map((e) => e.label), ['request', 'query', 'response']);
  // The color can be written where the box is used later, and with an icon.
  assert.deepEqual(colors(block('flow', ':users: Users -> :user: Engineer\nUsers (pink) -> Engineer').visual)[0], { ':users: Users': 'pink', ':user: Engineer': undefined });
  assert.deepEqual(colors(block('sequence', 'participant A as Client (green)\nA --> B: hi (Purple)').visual), [{ Client: 'green', B: undefined }, ['purple']]);
});

test('an arrow without words has its color inside', () => {
  const { edges } = block('flow', 'A -(red)-> B -> C\nC -(#2f7fd6)--> A\nA -> C: (green)').visual;
  assert.deepEqual(edges.map((e) => [e.color, e.dashed, e.label]), [['red', false, ''], [undefined, false, ''], ['#2f7fd6', true, ''], ['green', false, '']]);
  const m = block('motion', 'server: API (blue) -(red)-> database: Data\nserver: API <-(green)-> cloud:');
  assert.deepEqual(m.warnings, []);
  assert.deepEqual(m.visual.links.map((l) => [l.color, !!l.both]), [['red', false], ['green', true]]);
  assert.match(block('flow', 'A -(rde)-> B').warnings[0], /"rde".*red, orange/);
});

test('one color for all, and own colors win', () => {
  const s = block('flow boxes{blue} arrows{orange}', 'A -> B: x\nB -> C (red): y (green)');
  assert.deepEqual(colors(s.visual), [{ A: 'blue', B: 'blue', C: 'red' }, ['orange', 'green']]);
  assert.match(block('flow boxes{blu}', 'A -> B').warnings[0], /"blu"/);
});

test('other brackets stay text, and blocks without colors are as before', () => {
  assert.deepEqual(block('flow', 'Server (Go) -> DB (main): query (SQL)').visual, { type: 'flow', nodes: [{ id: 'Server (Go)', label: 'Server (Go)' }, { id: 'DB (main)', label: 'DB (main)' }], edges: [{ from: 'Server (Go)', to: 'DB (main)', label: 'query (SQL)', dashed: false }] });
  const s = block('mermaid', 'graph TD\n  A(red) -->|ok| B(blue)');
  assert.deepEqual(s.visual.nodes, [{ id: 'A', label: 'red' }, { id: 'B', label: 'blue' }]);
});

test('colors are suggested', () => {
  const first = (text) => { const r = suggest(text, text.length); return r && text.slice(0, r.from) + r.items[0].insert; };
  assert.equal(first('```flow\nClient (bl'), '```flow\nClient (blue)');
  assert.equal(first('```flow\nClient -(re'), '```flow\nClient -(red)-> ');
  assert.equal(first('```flow\nA -> B: go (gre'), '```flow\nA -> B: go (green)');
});
