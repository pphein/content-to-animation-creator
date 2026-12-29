import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { missing, page, usage } from '../tools/docs.mjs';
import { MY } from '../tools/docs-my.mjs';
import { EXAMPLES, SECTIONS } from '../public/guide.js';
import { BUSINESS } from '../public/business.js';
import { parse } from '../public/parser.js';
import { MOTIONS } from '../public/motion.js';
import { PICTURE_MODES } from '../public/pictures.js';
import { SHORTCUTS } from '../public/suggest.js';

const text = readFileSync(new URL('../docs/USAGE.md', import.meta.url), 'utf8');
const html = readFileSync(new URL('../public/help/docs.html', import.meta.url), 'utf8');
const textMy = readFileSync(new URL('../docs/USAGE.my.md', import.meta.url), 'utf8');
const htmlMy = readFileSync(new URL('../public/help/docs.my.html', import.meta.url), 'utf8');

test('the documentation is up to date', () => {
  assert.ok(text === usage(), 'Run: npm run docs');
  assert.ok(html === page(), 'Run: npm run docs');
  assert.ok(textMy === usage('my'), 'Run: npm run docs');
  assert.ok(htmlMy === page('my'), 'Run: npm run docs');
});

test('everything is in Burmese too', () => {
  missing.clear();
  usage('my');
  page('my');
  assert.deepEqual([...missing], [], 'Write these in tools/docs-my.mjs');
  // What is written in code is the same in both languages.
  const code = (s) => (s.replace(/```/g, '').match(/`[^`]+`/g) ?? []).sort();
  for (const [en, my] of Object.entries(MY)) assert.deepEqual(code(my), code(en), en);
  const pre = (s) => s.match(/<pre>[\s\S]*?<\/pre>/g);
  assert.deepEqual(pre(htmlMy), pre(html));
  const ids = (s) => [...s.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids(htmlMy), ids(html));
  for (const [, id] of textMy.matchAll(/\]\(#([^)]+)\)/g)) assert.ok(textMy.includes(`<a id="${id}"></a>`), id);
});

test('the documentation has every example, block, style and drawing', () => {
  const all = Object.values(SECTIONS).flat();
  for (const x of EXAMPLES) assert.ok(all.includes(x), x.title);
  for (const x of all) assert.ok(text.includes(x.text), x.title);
  for (const block of BUSINESS) assert.ok(text.includes(`\`\`\`${block}`), block);
  for (const mode of Object.keys(PICTURE_MODES)) assert.ok(text.includes(`\`${mode}\``), mode);
  for (const [sign, list] of Object.entries(SHORTCUTS)) for (const { label } of list) assert.ok(text.includes(`| \`${sign}${label}\` |`), sign + label);
  assert.ok(MOTIONS.length > 700);
  assert.ok(!/undefined|\[object/.test(text));
});

test('links inside the documentation have a heading', () => {
  const ids = [...text.matchAll(/^#{2,3} (.+)$/gm)].map(([, t]) => t.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-'));
  for (const [, id] of text.matchAll(/\]\(#([^)]+)\)/g)) assert.ok(ids.includes(id), id);
});

test('the page in the app shows everything as text', () => {
  const plain = html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const x of Object.values(SECTIONS).flat()) assert.ok(plain.includes(x.text) && plain.includes(x.title), x.title);
  assert.ok(!html.includes('\0'));
  assert.ok(!/<p>[|#]|\*\*/.test(html.replaceAll('**words**', '').replace(/<pre>[\s\S]*?<\/pre>/g, '').replace(/<code>.*?<\/code>/g, '')), 'markdown that was not changed');
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), id);
});

test('the live site lets the app show its documentation, and no other site', () => {
  const { headers } = JSON.parse(readFileSync(new URL('../web/vercel.json', import.meta.url), 'utf8'));
  assert.equal(headers[0].headers.find((h) => h.key === 'X-Frame-Options').value, 'SAMEORIGIN');
});

test('every example can be copied, edited and played', () => {
  for (const page of [html, htmlMy]) {
    const count = (part) => page.split(part).length - 1;
    assert.ok(count('<div class="example">') > 100);
    for (const part of ['class="copy"', 'class="open"']) assert.equal(count(part), count('<div class="example">'), part);
  }
  for (const x of Object.values(SECTIONS).flat()) assert.deepEqual(parse(x.text).flatMap((s) => s.warnings), [], x.title);
});
