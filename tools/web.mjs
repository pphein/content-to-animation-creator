// Puts the web version together in dist-web/, ready for Vercel. `npm run web` also runs it here.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'dist-web');
const from = (...p) => path.join(ROOT, ...p);
const to = (...p) => path.join(OUT, ...p);

// Only what the page imports, found by following its imports.
const files = new Set();
const follow = (name) => {
  if (files.has(name)) return;
  files.add(name);
  const source = existsSync(from('web', name)) ? from('web', name) : from('public', name);
  for (const [, next] of readFileSync(source, 'utf8').matchAll(/(?:from|import)\s*\(?\s*'\.\/([\w-]+\.js)'/g)) follow(next);
};
follow('pilot.js');

mkdirSync(OUT, { recursive: true });
for (const old of ['public', 'api', 'vercel.json', 'requirements.txt']) rmSync(to(old), { recursive: true, force: true }); // .vercel stays
for (const name of files) cpSync(existsSync(from('web', name)) ? from('web', name) : from('public', name), to('public', name));
cpSync(from('web', 'index.html'), to('public', 'index.html'));
cpSync(from('web', 'pilot.css'), to('public', 'pilot.css'));
cpSync(from('web', 'vendor'), to('public', 'vendor'), { recursive: true });
cpSync(from('public', 'fonts'), to('public', 'fonts'), { recursive: true });
cpSync(from('LICENSE'), to('public', 'LICENSE.txt'));
cpSync(from('web', 'api', 'speak.py'), to('api', 'speak.py'));
for (const name of ['vercel.json', 'requirements.txt']) cpSync(from('web', name), to(name));
console.log(`dist-web/ is ready: ${readdirSync(to('public')).length} items in public/`);

if (process.argv.includes('--run')) spawn('uv', ['run', '--quiet', '--with-requirements', to('requirements.txt'), from('web', 'dev.py')], { stdio: 'inherit' });
