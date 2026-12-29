import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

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

// The pages load the files in different orders: the editor starts with store.js, the
// home page with audio.js. None of these may need another one that is not ready yet.
const WEB = path.join(ROOT, 'web', 'public');
const HOOK = `import { register } from 'node:module';
const names = 'AudioBufferSource BufferTarget CanvasSource Mp4OutputFormat Output Quality canEncodeAudio canEncodeVideo'.split(' ');
const stub = 'data:text/javascript,' + encodeURIComponent(names.map((n) => 'export const ' + n + ' = 0;').join(''));
register('data:text/javascript,' + encodeURIComponent('export const resolve = (s, c, next) => s === "mediabunny" ? { url: ' + JSON.stringify(stub) + ', shortCircuit: true } : next(s, c);'));`;

test('the pages can start with any of their files', async () => {
  // The files that the pages and their first files ask for.
  const pages = readdirSync(WEB).filter((f) => f.endsWith('.html')).concat('app.js', 'editor.js', 'pilot.js');
  const files = [...new Set(pages.flatMap((f) => [...readFileSync(path.join(WEB, f), 'utf8').matchAll(/(?:from|import)\s*\(?['"]\.?\/([\w-]+\.js)['"]/g)].map((m) => m[1])))].filter((f) => f !== 'app.js');
  assert.ok(files.length > 25 && files.includes('speech.js') && files.includes('timeline.js'), String(files));
  const bad = [];
  const next = async () => {
    for (let f = files.pop(); f; f = files.pop()) {
      const code = `${HOOK}\nawait import(${JSON.stringify(pathToFileURL(path.join(WEB, f)).href)}).catch((e) => { if (/before initialization/.test(e.message)) console.log(e.message); });process.exit(0)`;
      const { stdout } = await promisify(execFile)(process.execPath, ['--input-type=module', '-e', code]);
      if (stdout.trim()) bad.push(`${f}: ${stdout.trim()}`);
    }
  };
  await Promise.all(Array.from({ length: 4 }, next));
  assert.deepEqual(bad, []);
});
