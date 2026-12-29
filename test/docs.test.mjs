import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page, usage } from '../tools/docs.mjs';
import { EXAMPLES, SECTIONS } from '../public/guide.js';
import { BUSINESS } from '../public/business.js';
import { MOTIONS } from '../public/motion.js';
import { PICTURE_MODES } from '../public/pictures.js';
import { SHORTCUTS } from '../public/suggest.js';

const text = readFileSync(new URL('../docs/USAGE.md', import.meta.url), 'utf8');
const html = readFileSync(new URL('../public/help/docs.html', import.meta.url), 'utf8');

test('the documentation is up to date', () => {
  assert.ok(text === usage(), 'Run: npm run docs');
  assert.ok(html === page(), 'Run: npm run docs');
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
