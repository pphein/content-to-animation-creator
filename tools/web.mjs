// Puts the page of the web version together in web/public/. Vercel runs this for
// every push (see web/vercel.json), and `npm run web` runs the page here.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'web', 'public');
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

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const name of files) cpSync(existsSync(from('web', name)) ? from('web', name) : from('public', name), to(name));
cpSync(from('web', 'index.html'), to('index.html'));
cpSync(from('web', 'pilot.css'), to('pilot.css'));
cpSync(from('web', 'vendor'), to('vendor'), { recursive: true });
cpSync(from('public', 'fonts'), to('fonts'), { recursive: true });
cpSync(from('LICENSE'), to('LICENSE.txt'));
console.log(`web/public/ is ready: ${readdirSync(OUT).length} items`);

if (process.argv.includes('--run')) spawn('uv', ['run', '--quiet', '--with-requirements', from('web', 'requirements.txt'), from('tools', 'web-dev.py')], { stdio: 'inherit' });
