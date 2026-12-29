// Makes the ZIP to publish: npm run release. Only the files listed here go in,
// so videos, exports and other private files cannot slip into it.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { homedir, userInfo } from 'node:os';
import path from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const ROOT = path.resolve(import.meta.dirname, '..');
const PARTS = ['public', 'docs', 'test', 'tools', 'web', 'server.mjs', 'video.mjs', 'speak.py', 'package.json', 'README.md', 'LICENSE', '.gitignore'];

const files = [];
const add = (name) => {
  const full = path.join(ROOT, name);
  if (statSync(full).isDirectory()) for (const inner of readdirSync(full).sort()) { if (!inner.startsWith('.') && inner !== '__pycache__' && `${name}/${inner}` !== 'web/public') add(`${name}/${inner}`); }
  else files.push({ name, data: readFileSync(full) });
};
PARTS.forEach(add);

// Stops when a file mentions this computer's home folder.
const home = [homedir(), `/home/${userInfo().username}/`, `/Users/${userInfo().username}/`, `\\Users\\${userInfo().username}\\`];
const leaks = files.filter(({ data }) => home.some((h) => data.includes(h)));
if (leaks.length) throw new Error(`These files contain the path of your home folder: ${leaks.map((f) => f.name).join(', ')}`);

const { name, version } = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const folder = `${name}-${version}`;
const now = new Date();
const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

const body = [];
const index = [];
let at = 0;
for (const { name: file, data } of files) {
  const label = Buffer.from(`${folder}/${file}`);
  const small = deflateRawSync(data, { level: 9 });
  const about = Buffer.alloc(26); // the part that both headers share
  [[20, 0], [0x800, 2], [8, 4], [time, 6], [date, 8]].forEach(([v, o]) => about.writeUInt16LE(v, o));
  about.writeUInt32LE(crc32(data), 10);
  about.writeUInt32LE(small.length, 14);
  about.writeUInt32LE(data.length, 18);
  about.writeUInt16LE(label.length, 22);
  body.push(Buffer.from('PK\x03\x04', 'latin1'), about, label, small);
  const rest = Buffer.alloc(14);
  rest.writeUInt32LE((0o100644 << 16) >>> 0, 6);
  rest.writeUInt32LE(at, 10);
  index.push(Buffer.from('PK\x01\x02', 'latin1'), Buffer.from([20, 3]), about, rest, label);
  at += 30 + label.length + small.length;
}
const list = Buffer.concat(index);
const end = Buffer.alloc(18);
end.writeUInt16LE(files.length, 4);
end.writeUInt16LE(files.length, 6);
end.writeUInt32LE(list.length, 8);
end.writeUInt32LE(at, 12);
const zip = Buffer.concat([...body, list, Buffer.from('PK\x05\x06', 'latin1'), end]);
mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
const out = path.join(ROOT, 'dist', `${folder}.zip`);
writeFileSync(out, zip);
console.log(`${out}\n${files.length} files, ${(zip.length / 1e6).toFixed(1)} MB`);
