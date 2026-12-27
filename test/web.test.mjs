import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (...p) => readFileSync(path.join(ROOT, ...p), 'utf8');
const exported = (source) => [...source.matchAll(/^export (?:const|async function|function) (\w+)/gm)].map((m) => m[1]);

test('the web version replaces files with ones that have the same functions', () => {
  for (const name of ['store.js', 'export.js']) {
    const web = exported(read('web', name));
    for (const f of exported(read('public', name))) assert.ok(web.includes(f), `web/${name} has no ${f}`);
  }
});

test('the web version is complete', () => {
  execFileSync(process.execPath, [path.join(ROOT, 'tools', 'web.mjs')]);
  const out = (name) => path.join(ROOT, 'web', 'public', name);
  for (const page of ['index.html', 'editor.html']) for (const [, file] of read('web', 'public', page).matchAll(/(?:src|href)="(?!data:|https?:|#)([^"]+)"/g)) assert.ok(existsSync(out(file.replace(/^\//, ''))), `${page}: ${file}`);
  const ids = new Set([...read('web', 'public', 'editor.html').matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1]));
  for (const [, id] of read('web', 'editor.js').matchAll(/\$\('([\w-]+)'\)/g)) assert.ok(ids.has(id), id);
  for (const file of readdirSync(path.join(ROOT, 'web', 'public')).filter((f) => f.endsWith('.js'))) {
    const source = read('web', 'public', file);
    for (const [, next] of source.matchAll(/(?:from|import)\s*'\.\/([\w-]+\.js)'/g)) assert.ok(existsSync(out(next)), `${file}: ${next}`);
    // Only the voice function and the tutorial are on the server.
    for (const [, url] of source.matchAll(/^(?!\s*\/\/).*fetch\(['`]([^'`]+)/gm)) assert.ok(['/api/speak', '/help/watch-me.json'].includes(url), `${file} asks for ${url}`);
  }
});
