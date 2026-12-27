import test from 'node:test';
import assert from 'node:assert/strict';
import { respell } from '../public/words.js';

const words = [{ word: 'Cache', say: 'ကက်ရှ်' }, { word: 'Redis Cache', say: 'R C' }, { word: 'C++', say: 'C plus plus' }, { word: 'API', say: 'A P I' }];
const my = (t) => respell(t, words, true);

test('replaces whole words in any case, also next to Burmese', () => {
  assert.equal(my('Server က cache ကို'), 'Server က ကက်ရှ် ကို');
  assert.equal(my('Cacheကို CACHE။'), 'ကက်ရှ်ကို ကက်ရှ်။');
  assert.equal(my('cached RAPID'), 'cached RAPID');
});
test('longer entries win and symbols are literal', () => {
  assert.equal(my('Redis cache, C++ API'), 'R C, C plus plus A P I');
});
test('replacement text is not read as a pattern', () => {
  assert.equal(respell('x', [{ word: 'x', say: '$& $1' }], true), '$& $1');
});
test('English-only voices skip Burmese spellings', () => {
  assert.equal(respell('Cache API', words, false), 'Cache A P I');
});

const { ABBREVIATIONS, spell, unlisted } = await import('../public/abbreviations.js');
const auto = (t, own = []) => respell(t, own, true, ABBREVIATIONS);

test('built-in abbreviations are spelled, with plurals and versions', () => {
  assert.equal(auto('HTML နဲ့ css'), `${spell('HTML')} နဲ့ ${spell('CSS')}`);
  assert.equal(auto('HTML5 APIs'), `${spell('HTML')} 5 ${spell('API')}`);
  assert.equal(auto('HTTPS HTTP'), `${spell('HTTPS')} ${spell('HTTP')}`);
  assert.equal(auto('CI/CD'), `${spell('CI')}/${spell('CD')}`);
});
test('ordinary words are not mistaken for abbreviations', () => {
  for (const t of ['the rest is dry and solid', 'base ram cap', 'RAPID', 'capital', 'Rest']) assert.equal(auto(t), t);
  assert.equal(auto('REST'), 'ရက်စ်');
});
test('the user\'s own entry wins over the built-in one', () => {
  assert.equal(auto('ACID acid', [{ word: 'ACID', say: 'X' }]), 'X X');
});
test('unlisted abbreviations are found, commands are not', () => {
  assert.deepEqual(unlisted('KPI နဲ့ HTML, SELECT GET KPI RPO ACK', [{ word: 'rpo', say: 'x' }]), ['KPI']);
});
test('no abbreviation is listed twice', () => {
  const all = ABBREVIATIONS.map((a) => a.word.toLowerCase());
  assert.deepEqual(all.filter((w, i) => all.indexOf(w) !== i), []);
});
