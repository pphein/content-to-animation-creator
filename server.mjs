// Local-only server: serves the app, stores projects, and feeds frames to ffmpeg.
import http from 'node:http';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream, rmSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
// NOT IN V1: video link and raw content. Uncomment every part marked like this to bring them back.
// import { formatRaw, readVideo, writeScript } from './video.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.resolve(process.env.DATA_DIR ?? ROOT);
const PROJECTS = path.join(DATA, 'projects');
const WORDS = path.join(DATA, 'pronunciation.json');
const CODE = fileURLToPath(import.meta.url);
const STARTED = (await stat(CODE)).mtimeMs; // to notice an update while the app runs
const PORT = Number(process.env.PORT ?? 4600);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2',
  '.md': 'text/plain; charset=utf-8', '.webm': 'audio/webm', '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8',
};
const ID = '([a-z0-9-]{1,64})';
const jobs = new Map();

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function body(req, limit) {
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > limit) throw new HttpError(413, 'Too large');
    parts.push(part);
  }
  return Buffer.concat(parts);
}

const json = (res, value) => {
  res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(value));
};

async function file(req, res, base, name) {
  const full = path.join(base, path.normalize('/' + name));
  const info = await stat(full).catch(() => null);
  if (!info?.isFile()) throw new HttpError(404, 'Not found');
  const headers = { 'content-type': TYPES[path.extname(full)] ?? 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' };
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
  if (range && +range[1] < info.size) {
    const start = +range[1];
    const end = Math.min(range[2] ? +range[2] : Infinity, info.size - 1);
    res.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${info.size}`, 'content-length': end - start + 1 });
    createReadStream(full, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { ...headers, 'content-length': info.size });
    createReadStream(full).pipe(res);
  }
}

async function save(full, data) {
  await mkdir(path.dirname(full), { recursive: true });
  const tmp = `${full}.${randomUUID()}.tmp`;
  await writeFile(tmp, data);
  await rename(tmp, full);
}

async function listProjects() {
  const out = [];
  for (const id of await readdir(PROJECTS).catch(() => [])) {
    const full = path.join(PROJECTS, id, 'project.json');
    try {
      const { name } = JSON.parse(await readFile(full, 'utf8'));
      out.push({ id, name, changed: (await stat(full)).mtimeMs });
    } catch { /* not a project folder */ }
  }
  return out.sort((a, b) => b.changed - a.changed);
}

// Runs a program to its end. Resolves with everything it printed.
function run(cmd, args, { input = '', timeout = 120000, cwd = ROOT, signal } = {}) {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { cwd, timeout, signal });
    const out = [];
    let err = '';
    p.stdout.on('data', (d) => out.push(d));
    p.stderr.on('data', (d) => { err = (err + d).slice(-6000); });
    p.stdin.on('error', () => {});
    p.on('error', (e) => resolve({ code: -1, missing: e.code === 'ENOENT', out: '', err: e.message }));
    p.on('close', (code) => resolve({ code, out: Buffer.concat(out).toString(), err }));
    p.stdin.end(input);
  });
}

// Programs that are not part of the app: what they are for, and how to install them.
const PROGRAMS = {
  ffmpeg: { args: ['-version'], use: 'Exporting a video', win32: 'winget install Gyan.FFmpeg', darwin: 'brew install ffmpeg', linux: 'sudo apt install ffmpeg' },
  uv: { args: ['--version'], use: 'Auto voice', win32: 'winget install astral-sh.uv', darwin: 'brew install uv', linux: 'curl -LsSf https://astral.sh/uv/install.sh | sh' },
};
// A sentence for each of `names` that cannot be started.
async function missing(...names) {
  const found = await Promise.all(names.map((name) => run(name, PROGRAMS[name].args, { timeout: 15000 })));
  return names.filter((_, i) => found[i].missing).map((name) => {
    const { use, [process.platform]: how } = PROGRAMS[name];
    return `${use} needs the free program ${name}. ${how ? `Install it with: ${how}` : 'See the README for how to install it'} - then open a new terminal and start the app again.`;
  });
}

// Stops the work when the page stops waiting for it.
function untilClosed(res) {
  const stop = new AbortController();
  res.on('close', () => { if (!res.writableEnded) stop.abort(); });
  return stop.signal;
}

async function speak(data) {
  const { voice, rate, pitch = '+0Hz', texts } = JSON.parse(data);
  // A text may have its own voice: { text, voice, rate, pitch }.
  const items = Array.isArray(texts) && texts.map((t) => (typeof t === 'string' ? { text: t, voice, rate, pitch } : { text: t?.text, voice: t?.voice, rate: t?.rate, pitch: t?.pitch }));
  const ok = items && items.length <= 200 && items.every((t) => typeof t.text === 'string' && t.text.length <= 5000
    && /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+$/.test(t.voice) && /^[+-]\d{1,2}%$/.test(t.rate) && /^[+-]\d{1,2}Hz$/.test(t.pitch));
  if (!ok) throw new HttpError(400, 'Invalid voice request');
  const r = await run('uv', ['run', '--quiet', '--script', path.join(ROOT, 'speak.py')], { input: JSON.stringify(items) });
  if (r.missing) throw new HttpError(503, (await missing('uv'))[0]);
  const unreadable = /^UNREADABLE (.*)/m.exec(r.err);
  if (unreadable) throw new HttpError(422, `This voice could not read “${unreadable[1].slice(0, 80)}”. Try another voice.`);
  if (r.code !== 0) throw new HttpError(502, `The online voice service did not answer. Check your internet and try again. (${r.err.trim().split('\n').at(-1) || 'timeout'})`);
  return JSON.parse(r.out);
}

// One steady gain brings the mix to the usual loudness for phones. An automatic
// leveller would pump the background music up in every pause.
async function loudness(audio) {
  const { err } = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', audio, '-af', 'ebur128', '-f', 'null', '-']);
  const now = Number([...err.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)?.[1] ?? -70);
  if (now < -60) return [];
  const gain = Math.max(-20, Math.min(20, -14 - now)).toFixed(1);
  return ['-af', `volume=${gain}dB,alimiter=limit=0.84:level=false`];
}

// The video is made in a temporary folder, which is removed once it is sent.
async function startExport(data, coverSize, name, fps) {
  const [problem] = await missing('ffmpeg');
  if (problem) throw new HttpError(503, problem);
  const id = randomUUID();
  const folder = await mkdtemp(path.join(tmpdir(), 'video-export-'));
  folders.add(folder);
  const audio = path.join(folder, 'sound.wav');
  const cover = coverSize > 0 && path.join(folder, 'cover.jpg');
  let level;
  try {
    if (cover) await writeFile(cover, data.subarray(0, coverSize));
    await writeFile(audio, data.subarray(coverSize));
    level = await loudness(audio);
  } catch (e) {
    await discard(folder);
    throw e;
  }
  const stamp = new Date().toLocaleString('sv').replace(/[: ]/g, '-');
  const safe = name.replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'video';
  const video = path.join(folder, 'video.mp4');
  const ff = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', 'pipe:0',
    '-i', audio,
    // The cover is stored beside the video, where file managers look for it.
    ...(cover ? ['-i', cover, '-map', '0:v', '-map', '1:a', '-map', '2:v', '-c:v:1', 'copy', '-disposition:v:1', 'attached_pic'] : []),
    '-filter:v:0', 'scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v:0', 'libx264', '-preset', 'veryfast', '-crf', '18',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    ...level,
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart',
    video,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });
  const job = { ff, folder, video, name: `${safe}-${stamp}.mp4`, log: '' };
  ff.stderr.on('data', (d) => { job.log = (job.log + d).slice(-4000); });
  ff.stdin.on('error', () => {}); // reported through the exit code
  job.done = new Promise((resolve) => {
    ff.on('error', (e) => { job.log = e.message; resolve(-1); });
    ff.on('close', resolve);
  }).then(async (code) => {
    job.code = code;
    if (code !== 0) await discard(folder);
    return code;
  });
  jobs.set(id, job);
  waitForPage(id, job);
  return id;
}

const folders = new Set();
async function discard(folder) {
  await rm(folder, { recursive: true, force: true });
  folders.delete(folder);
}
// Also when the app is stopped in the middle of an export.
process.on('exit', () => { for (const folder of folders) rmSync(folder, { recursive: true, force: true }); });
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => process.exit());

// Ends an export when its page sends nothing for two minutes: the tab was closed.
const PATIENCE = Number(process.env.EXPORT_PATIENCE ?? 120000);
function waitForPage(id, job) {
  clearTimeout(job.timer);
  job.timer = setTimeout(() => stopExport(id, job), PATIENCE);
  job.timer.unref();
}
async function stopExport(id, job) {
  clearTimeout(job.timer);
  jobs.delete(id);
  job.ff.kill('SIGKILL');
  await job.done;
  await discard(job.folder);
}

const getJob = (id) => {
  const job = jobs.get(id);
  if (!job) throw new HttpError(404, 'Unknown export');
  return job;
};
const failed = (job) => new HttpError(500, `ffmpeg failed: ${job.log.trim() || `exit code ${job.code}`}`);

const routes = [
  ['GET', '/api/current', async (req, res) => json(res, (await stat(CODE)).mtimeMs === STARTED)],
  ['GET', '/api/missing', async (req, res) => json(res, await missing('ffmpeg', 'uv'))],
  ['GET', '/api/words', async (req, res) => {
    const text = await readFile(WORDS, 'utf8').catch((e) => { if (e.code === 'ENOENT') return null; throw e; });
    json(res, text ? JSON.parse(text) : [{ word: 'Cache', say: 'ကက်ရှ်' }]);
  }],
  ['PUT', '/api/words', async (req, res) => {
    const words = JSON.parse(await body(req, 1e6));
    if (!Array.isArray(words) || !words.every((w) => typeof w?.word === 'string' && typeof w?.say === 'string')) throw new HttpError(400, 'Invalid list');
    await save(WORDS, JSON.stringify(words.map(({ word, say }) => ({ word, say })), null, 2));
    json(res, { ok: true });
  }],
  ['GET', '/api/projects', async (req, res) => json(res, await listProjects())],
  ['GET', `/api/projects/${ID}`, (req, res, [id]) => file(req, res, path.join(PROJECTS, id), 'project.json')],
  ['PUT', `/api/projects/${ID}`, async (req, res, [id]) => {
    const data = await body(req, 5e6);
    JSON.parse(data);
    await save(path.join(PROJECTS, id, 'project.json'), data);
    json(res, { ok: true });
  }],
  ['DELETE', `/api/projects/${ID}`, async (req, res, [id]) => {
    await rm(path.join(PROJECTS, id), { recursive: true, force: true }); // with its recordings
    json(res, { ok: true });
  }],
  ['GET', `/api/projects/${ID}/audio/${ID}`, (req, res, [id, clip]) => file(req, res, path.join(PROJECTS, id), clip)],
  ['PUT', `/api/projects/${ID}/audio/${ID}`, async (req, res, [id, clip]) => {
    await save(path.join(PROJECTS, id, clip), await body(req, 2e8));
    json(res, { ok: true });
  }],
  // The exported video that was saved in the app, one for each shape.
  ['GET', `/api/projects/${ID}/video/(portrait|landscape|square|feed)`, (req, res, [id, shape]) => file(req, res, path.join(PROJECTS, id), `${shape}.mp4`)],
  ['PUT', `/api/projects/${ID}/video/(portrait|landscape|square|feed)`, async (req, res, [id, shape]) => {
    const full = path.join(PROJECTS, id, `${shape}.mp4`);
    const tmp = `${full}.${randomUUID()}.tmp`;
    await mkdir(path.dirname(full), { recursive: true });
    try {
      await pipeline(req, createWriteStream(tmp)); // too large to keep in memory
      await rename(tmp, full);
    } catch (e) {
      await rm(tmp, { force: true });
      throw e.code === 'ENOSPC' ? new HttpError(507, 'The disk is full.') : e;
    }
    json(res, { ok: true });
  }],
  ['DELETE', `/api/projects/${ID}/video/(portrait|landscape|square|feed)`, async (req, res, [id, shape]) => {
    await rm(path.join(PROJECTS, id, `${shape}.mp4`), { force: true });
    json(res, { ok: true });
  }],
  ['POST', '/api/speak', async (req, res) => json(res, await speak(await body(req, 1e6)))],
  // NOT IN V1: video link and raw content. Uncomment every part marked like this to bring them back.
  // ['POST', '/api/video/read', async (req, res) => {
  //   const { link } = JSON.parse(await body(req, 1e4));
  //   json(res, await readVideo(String(link ?? ''), run, untilClosed(res)));
  // }],
  // ['POST', '/api/video/script', async (req, res) => {
  //   const { video, length } = JSON.parse(await body(req, 2e6));
  //   json(res, await writeScript(video, length, run, untilClosed(res)));
  // }],
  // ['POST', '/api/format', async (req, res) => {
  //   json(res, await formatRaw(JSON.parse(await body(req, 2e6)), run, untilClosed(res)));
  // }],
  ['POST', '/api/export', async (req, res, _, q) => {
    const fps = Math.min(60, Math.max(10, Number(q.get('fps')) || 30));
    const cover = Math.max(0, Math.floor(Number(q.get('cover')) || 0));
    json(res, { id: await startExport(await body(req, 1e9), cover, q.get('name') ?? '', fps) });
  }],
  ['POST', `/api/export/${ID}/frame`, async (req, res, [id]) => {
    const job = getJob(id);
    waitForPage(id, job);
    const frame = await body(req, 2e7);
    if (job.code !== undefined) throw failed(job);
    if (!job.ff.stdin.write(frame)) await Promise.race([once(job.ff.stdin, 'drain'), job.done]);
    json(res, { ok: true });
  }],
  ['POST', `/api/export/${ID}/finish`, async (req, res, [id]) => {
    const job = getJob(id);
    clearTimeout(job.timer);
    job.ff.stdin.end();
    const code = await job.done;
    jobs.delete(id);
    if (code !== 0) throw failed(job);
    try {
      const { size } = await stat(job.video);
      res.writeHead(200, { 'content-type': 'video/mp4', 'content-length': size, 'x-file-name': encodeURIComponent(job.name), 'cache-control': 'no-store' });
      await pipeline(createReadStream(job.video), res).catch(() => {}); // the page was closed
    } finally {
      await discard(job.folder);
    }
  }],
  ['POST', `/api/export/${ID}/cancel`, async (req, res, [id]) => {
    await stopExport(id, getJob(id));
    json(res, { ok: true });
  }],
  ['GET', '/(.*)', (req, res, [name]) => file(req, res, path.join(ROOT, 'public'), name || 'index.html')],
].map(([method, pattern, run]) => ({ method, re: new RegExp(`^${pattern}$`), run }));

const server = http.createServer(async (req, res) => {
  try {
    // Other websites open in the same browser must not reach this server.
    const hosts = [`localhost:${PORT}`, `127.0.0.1:${PORT}`];
    if (!hosts.includes(req.headers.host)) throw new HttpError(403, 'Forbidden');
    if (req.method !== 'GET' && !hosts.some((h) => req.headers.origin === `http://${h}`)) throw new HttpError(403, 'Forbidden');
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    for (const r of routes) {
      const m = r.method === req.method && r.re.exec(pathname);
      if (m) return await r.run(req, res, m.slice(1), url.searchParams);
    }
    throw new HttpError(404, 'Not found');
  } catch (e) {
    const status = e.status ?? (e instanceof SyntaxError || e instanceof URIError ? 400 : 500);
    if (status === 500) console.error(e);
    if (!res.headersSent) res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(e.message);
  }
});

server.on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is in use. Try: PORT=4700 npm start` : e.message);
  process.exit(1);
});
server.listen(PORT, '127.0.0.1', async () => {
  console.log(`Open http://localhost:${PORT}`);
  for (const problem of await missing('ffmpeg', 'uv')) console.warn(`\n${problem}`);
});
