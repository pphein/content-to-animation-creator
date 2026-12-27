import test from 'node:test';
import assert from 'node:assert/strict';
import { findAll, replaceAll } from '../public/find.js';

const swap = (text, query, to, options) => {
  const m = findAll(text, query, options);
  if (!m.length) return text;
  const c = replaceAll(text, m, to);
  return text.slice(0, c.from) + c.text + text.slice(c.to);
};

test('finds and replaces every match, ignoring case unless asked', () => {
  assert.equal(swap('Cache cache CACHE', 'cache', 'store'), 'store store store');
  assert.equal(swap('Cache cache CACHE', 'cache', 'store', { matchCase: true }), 'Cache store CACHE');
  assert.equal(swap('aaa', 'a', 'aa'), 'aaaaaa');
  assert.equal(swap('a-b-c', '-', ''), 'abc');
  assert.deepEqual(findAll('abc', ''), []);
});

test('symbols are plain text in both boxes', () => {
  assert.equal(swap('a.b (c) $1 -> [x]', '.b (c) $1 -> [', '$&'), 'a$&x]');
  assert.equal(swap('**x** a/b C:\\d', '**', '=='), '==x== a/b C:\\d');
  for (const c of '\\^$.*+?()[]{}|/-=<>!:,#&~`\'"@%_') assert.equal(findAll(`x${c}y`, c).length, 1, c);
});

test('whole word works beside Burmese', () => {
  assert.equal(swap('API APIs APIကို my_API', 'api', 'X', { word: true }), 'X APIs Xကို my_API');
  assert.equal(swap('အသံကို အသံ', 'အသံ', 'စာ', { word: true }), 'စာကို စာ');
});
