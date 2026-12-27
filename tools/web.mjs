// Puts the page of the web version together in web/public/. Vercel runs this for
// every push (see web/vercel.json), and `npm run web` runs the page here.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'web', 'public');
const from = (...p) => path.join(ROOT, ...p);
const to = (...p) => path.join(OUT, ...p);

// Only what the pages import, found by following their imports. A file in web/
// takes the place of the one with the same name in public/, such as store.js.
const files = new Set();
const follow = (name) => {
  if (files.has(name)) return;
  files.add(name);
  const source = existsSync(from('web', name)) ? from('web', name) : from('public', name);
  for (const [, next] of readFileSync(source, 'utf8').matchAll(/(?:from|import)\s*\(?\s*'\.\/([\w-]+\.js)'/g)) follow(next);
};
['pilot.js', 'app.js', 'editor.js'].forEach(follow);

// The page of the desktop app, with the few things that differ on the web.
function editor() {
  let page = readFileSync(from('public', 'index.html'), 'utf8').replace(/ *<!-- NOT IN V1[\s\S]*?-->\n/g, '');
  const swap = (old, now) => {
    if (page.split(old).length !== 2) throw new Error(`web/: this is not in public/index.html once: ${old}`);
    page = page.replace(old, () => now);
  };
  const imports = /<script type="importmap">.*<\/script>/.exec(readFileSync(from('web', 'index.html'), 'utf8'))[0];
  swap('<link rel="stylesheet" href="style.css">', `<meta name="robots" content="noindex">\n<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="editor.css">\n${imports}`);
  swap('<button id="delete-open">Delete</button>', '<button id="delete-open">Delete</button>\n  <button id="backup-open">Backup</button>');
  swap('are deleted from this computer.', 'are deleted from this browser.');
  const [note] = /<p class="note">Auto voice is experimental\.[\s\S]*?<\/p>/.exec(page);
  swap(note, readFileSync(from('web', 'voice.html'), 'utf8').trim());
  swap('<script type="module" src="app.js"></script>', `${readFileSync(from('web', 'backup.html'), 'utf8')}<script type="module" src="editor.js"></script>\n<script type="module" src="app.js"></script>`);
  return page;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const name of files) cpSync(existsSync(from('web', name)) ? from('web', name) : from('public', name), to(name));
cpSync(from('web', 'index.html'), to('index.html'));
writeFileSync(to('editor.html'), editor());
cpSync(from('public', 'style.css'), to('style.css'));
cpSync(from('web', 'editor.css'), to('editor.css'));
cpSync(from('public', 'help'), to('help'), { recursive: true });
cpSync(from('web', 'pilot.css'), to('pilot.css'));
cpSync(from('web', 'vendor'), to('vendor'), { recursive: true });
cpSync(from('public', 'fonts'), to('fonts'), { recursive: true });
cpSync(from('LICENSE'), to('LICENSE.txt'));
console.log(`web/public/ is ready: ${readdirSync(OUT).length} items`);

if (process.argv.includes('--run')) spawn('uv', ['run', '--quiet', '--with-requirements', from('web', 'requirements.txt'), from('tools', 'web-dev.py')], { stdio: 'inherit' });
