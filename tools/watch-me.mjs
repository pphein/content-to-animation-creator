// Records the "Watch me" tutorial from the real app: node tools/watch-me.mjs
// Run it again after changing the interface or the steps in public/help.js.
// It uses its own server and an empty data folder, so your videos are not touched.
// Needs Chrome, ffmpeg, uv and internet (for the voice).
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { STEPS } from '../public/help.js';
import { TEMPLATES } from '../public/templates.js';
import { pronounce } from '../public/speech.js';
import { animalSamples } from '../public/animal-sounds.js';
import { RATE } from '../public/sound.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const TMP = mkdtempSync(path.join(tmpdir(), 'watch-me-'));
const PORT = 4790;
const VOICE = 'my-MM-NilarNeural';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const tool = (cmd, args, input) => {
  const r = spawnSync(cmd, args, { input, maxBuffer: 1e9, cwd: ROOT });
  if (r.status !== 0) throw new Error(`${cmd}: ${r.stderr}`);
  return r.stdout.toString();
};

// ---- the voice, one clip for each sentence ----

const lines = STEPS.flatMap((s) => s.say.map(([text], line) => ({ step: s.id, line, text })));
const clips = JSON.parse(tool('uv', ['run', '--quiet', '--script', 'speak.py'], JSON.stringify(lines.map((l) => ({ text: pronounce(l.text, [], VOICE), voice: VOICE, rate: '+0%', pitch: '+0Hz' })))));
lines.forEach((l, i) => {
  l.file = path.join(TMP, `say${i}.wav`);
  writeFileSync(`${l.file}.mp3`, Buffer.from(clips[i], 'base64'));
  const quiet = 'silenceremove=start_periods=1:start_threshold=-45dB';
  tool('ffmpeg', ['-v', 'error', '-y', '-i', `${l.file}.mp3`, '-af', `${quiet},areverse,${quiet},areverse`, '-ar', '48000', '-ac', '2', l.file]);
  l.length = Number(tool('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', l.file]));
});

// ---- the app in a browser that is recorded ----

const server = spawn('node', ['server.mjs'], { cwd: ROOT, env: { ...process.env, PORT, DATA_DIR: path.join(TMP, 'data') }, stdio: 'ignore' });
const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${PORT + 1}`, `--user-data-dir=${path.join(TMP, 'chrome')}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
const stop = () => { chrome.kill(); server.kill(); };
process.on('exit', stop);
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => process.exit(1));

let tabs;
for (let i = 0; i < 80 && !tabs; i++) { await wait(250); tabs = await fetch(`http://127.0.0.1:${PORT + 1}/json`).then((r) => r.json()).catch(() => null); }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0;
const waiting = new Map();
const frames = [];
mkdirSync(path.join(TMP, 'frames'));
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { waiting.get(m.id)(m); waiting.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') { console.error('Page error:', m.params.exceptionDetails.exception?.description); process.exit(1); } // do not record a broken app
  if (m.method !== 'Page.screencastFrame') return;
  send('Page.screencastFrameAck', { sessionId: m.params.sessionId });
  const file = path.join(TMP, 'frames', `${frames.length}.jpg`);
  writeFileSync(file, Buffer.from(m.params.data, 'base64'));
  frames.push({ file, at: m.params.metadata.timestamp });
};
const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const page = async (expression) => {
  const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? expression);
  return result.result.value;
};
const until = async (test) => { for (let i = 0; i < 600; i++) { if (await page(test)) return; await wait(200); } throw new Error(`Never happened: ${test}`); };

// The recording starts with a video that is already there. Without one, the app would open this tutorial.
const opening = TEMPLATES.find((t) => t.name === 'How a website opens');
const seeded = await fetch(`http://localhost:${PORT}/api/projects/first`, { method: 'PUT', headers: { origin: `http://localhost:${PORT}` },
  body: JSON.stringify({ id: 'first', name: opening.name, look: opening.look, text: opening.text, takes: [], orphans: [] }) });
if (!seeded.ok) throw new Error(await seeded.text());

await send('Runtime.enable');
await send('Page.enable');
mkdirSync(path.join(TMP, 'exports'));
await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: path.join(TMP, 'exports') });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false });
await send('Page.navigate', { url: `http://localhost:${PORT}` });
await wait(2500);
// A visible pointer. A popover can be drawn above open dialogs.
await page(`(() => {
  const p = document.createElement('div');
  p.id = 'pointer'; p.popover = 'manual';
  p.style.cssText = 'position:fixed;inset:auto;left:0;top:0;margin:0;padding:0;border:0;background:none;overflow:visible;pointer-events:none;width:0;height:0;transform:translate(640px,420px);transition:transform .6s cubic-bezier(.4,0,.2,1)';
  p.innerHTML = '<i style="position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;background:#ff7a1a;opacity:0"></i><svg width="30" height="36" viewBox="0 0 30 36" style="position:absolute;left:-2px;top:-2px"><path d="M2 2v26l7-6 5 11 5-2-5-11h9z" fill="#14203a" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';
  document.body.append(p); p.showPopover();
})()`);

// Start with a scene that is fully drawn.
await page("(() => { const s = document.getElementById('seek'); s.value = 12.4; s.dispatchEvent(new Event('input')); })()");

const now = () => Date.now() / 1000;
const top = () => page("(() => { const p = document.getElementById('pointer'); p.hidePopover(); p.showPopover(); })()");
// docs: is a place on the documentation page, which is in an iframe.
const DOCS = "document.querySelector('#manual iframe')";
const find = (target) => (target.startsWith('docs:')
  ? `${DOCS}.contentDocument.querySelector(${JSON.stringify(target.slice(5))})`
  : target.startsWith('card:')
  ? `[...document.querySelectorAll('#guide-body article')].find((a) => a.querySelector('h3').textContent === ${JSON.stringify(target.slice(5))}).querySelector('canvas')`
  : target.startsWith('text:')
  ? `[...document.querySelectorAll('button')].find((b) => b.offsetParent && b.textContent.trim().startsWith(${JSON.stringify(target.slice(5))}))`
  : `document.querySelector(${JSON.stringify(target)})`);
async function move(target) {
  const [x, y] = await page(`(() => { const n = ${find(target)}; n.scrollIntoView({ block: 'nearest' }); const r = n.getBoundingClientRect(); const f = n.ownerDocument === document ? { x: 0, y: 0 } : ${DOCS}.getBoundingClientRect(); return [f.x + r.x + Math.min(r.width / 2, 160), f.y + r.y + Math.min(r.height / 2, 120)]; })()`);
  await page(`document.getElementById('pointer').style.transform = 'translate(${x}px,${y}px)'`);
  await wait(700);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  return [x, y];
}
async function click(target) {
  const [x, y] = await move(target);
  page("document.querySelector('#pointer i').animate([{ opacity: .6, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1.3)' }], 450)");
  await wait(120);
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  await wait(250);
  await top();
}
const letters = (text) => [...new Intl.Segmenter('my', { granularity: 'grapheme' }).segment(text)].map((s) => s.segment);
const enter = async () => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 }); };
const type = async (text) => { for (const g of letters(text)) { await send('Input.insertText', { text: g }); await wait(70); } };
// Puts the text cursor after `text` and scrolls there.
const caret = (text) => page(`(() => {
  const t = document.getElementById('text'), k = ${text ? `t.value.indexOf(${JSON.stringify(text)}) + ${text.length}` : 't.value.length'};
  t.focus(); t.setSelectionRange(k, k);
  t.scrollTop = t.scrollHeight * (k / t.value.length) - t.clientHeight / 2;
})()`);

const choose = async (id, value) => { await move(`#${id}`); await page(`(() => { const s = document.getElementById('${id}'); s.value = '${value}'; if (s.value !== '${value}') throw new Error('No ${value}'); for (const e of ['input', 'change']) s.dispatchEvent(new Event(e, { bubbles: true })); })()`); };
const select = (text) => page(`(() => { const t = document.getElementById('text'), k = t.value.indexOf(${JSON.stringify(text)}); if (k < 0) throw new Error('Not in the script'); t.focus(); t.setSelectionRange(k, k + ${text.length}); })()`);
// Moves the guide slowly to an example, so that people see what is on the way.
const scrollTo = async (card) => { await page(`${find(card)}.closest('article').scrollIntoView({ block: 'center', behavior: 'smooth' })`); await wait(900); };
// A drawn bag stands for the photo of a user.
const addPhoto = () => page(`(async () => {
  const c = new OffscreenCanvas(1000, 800), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#fbe6d4'); g.addColorStop(1, '#f2c6a4'); x.fillStyle = g; x.fillRect(0, 0, 1000, 800);
  x.fillStyle = 'rgba(90,50,30,.18)'; x.beginPath(); x.ellipse(500, 690, 290, 34, 0, 0, 7); x.fill();
  x.strokeStyle = '#8f3b2e'; x.lineWidth = 30; x.beginPath(); x.ellipse(500, 330, 140, 190, 0, Math.PI, 0); x.stroke();
  x.fillStyle = '#c4553f'; x.beginPath(); x.moveTo(270, 320); x.lineTo(730, 320); x.lineTo(780, 650); x.quadraticCurveTo(785, 690, 745, 690); x.lineTo(255, 690); x.quadraticCurveTo(215, 690, 220, 650); x.fill();
  x.fillStyle = '#a8432f'; x.beginPath(); x.moveTo(270, 320); x.lineTo(730, 320); x.lineTo(745, 420); x.quadraticCurveTo(500, 520, 255, 420); x.fill();
  x.fillStyle = '#f3c65b'; x.beginPath(); x.roundRect(465, 440, 70, 56, 12); x.fill();
  const files = new DataTransfer(); files.items.add(new File([await c.convertToBlob({ type: 'image/jpeg', quality: .92 })], 'bag.jpg', { type: 'image/jpeg' }));
  const input = document.getElementById('picture-file'); input.files = files.files; input.dispatchEvent(new Event('change'));
})()`);

// ---- what happens in each step ----

const fast = []; // waiting times that are shortened: [from, to, seconds]
let speaking = Promise.resolve(); // the sentence being said
let held = Promise.resolve(); // no new sentence starts before this
// The voice is silent meanwhile: shortened time would make sentences overlap.
const quick = async (seconds, work) => {
  let release;
  held = new Promise((r) => { release = r; });
  await speaking;
  const from = now();
  await work();
  fast.push([from, now(), seconds]);
  release();
};
// The browser is muted, so the sound of the animal is added at the end.
const ANIMAL = 'Bird';
let animalAt = 0;
// No new sentence starts until the function that this gives is called.
const hold = () => { let go; held = new Promise((r) => { go = r; }); return go; };
let playedAt = 0;
let playedFrom = 0;
// `said(n)` waits until sentence n of the step has started.
const ACTIONS = {
  async intro() { await move('#text'); await wait(900); await move('#canvas'); await wait(900); await move('#scenes, #side'); },
  async start(said) {
    await click('#new');
    // NOT IN V1: await said(1); await move('#video-link'); await said(2); await click('#from-text');
    await said(1); await move('text:Blank'); await page(`${find('text:Messenger order')}.scrollIntoView({ block: 'center', behavior: 'smooth' })`); await wait(1300);
    await said(2); await move('text:Messenger order'); await wait(500); await click('text:Messenger order'); await wait(900);
  },
  async write(said) {
    await click('#text');
    await caret('Customer: ဘယ်လောက်လဲ');
    await said(1); await type(' ရှင့်'); await wait(500);
    await said(2); await select('messenger'); await wait(500); await type('viber'); await wait(1500);
  },
  async photos(said) {
    await select(':shopping-cart:'); await wait(300); await page("document.execCommand('delete')");
    await click('#pictures-open'); await move('#picture-add'); await wait(300); await addPhoto();
    await until("!!document.querySelector('#picture-list figure')");
    await move('#picture-list figure button');
    await said(1); await click('#picture-list figure button'); await wait(700);
    // Go back in the chat, to the moment when the photo is there.
    await move('#seek'); await page("(() => { const s = document.getElementById('seek'); s.value = 7.2; s.dispatchEvent(new Event('input')); })()"); await wait(1800);
  },
  async guide(said) {
    await caret('Me: ကျေးဇူးပါ\n```');
    const look = async (card, seconds) => { await scrollTo(`card:${card}`); await move(`card:${card}`); await wait(seconds * 1000); };
    // Each sentence waits until the screen shows what it is about.
    let show = hold();
    const next = async (n) => { show(); await said(n); show = hold(); };
    await click('#help'); await move('#guide-Groups');
    await next(0); await click('#guide-Motion');
    await next(1); await look('Teacher', 0.6); await click('#guide-Actions'); await look('Typing', 0);
    await next(2); await wait(1500); await click('#guide-Drawings'); await click('.sounds summary');
    await next(3); await move(`text:▶ ${ANIMAL}`); await speaking; await click(`text:▶ ${ANIMAL}`); animalAt = now() - 0.2; await wait(1100);
    await next(4); await move('.sounds code'); await speaking; await click('#guide-Dialogue'); await look('Two people talk', 0);
    await next(5); await wait(2200); await click('#guide-Pictures'); await look('Grid', 0);
    await next(6); await wait(2600); await look('Gallery', 1.8); await look('Many pictures', 3.5);
    await next(7); await wait(5200); await click('#guide-Business'); await look('A quiz', 0);
    await next(8); await wait(900); await look('A photo in a chat', 1.4); await look('Spin the wheel', 1.6); await look('A year or month recap', 1.2); await scrollTo('card:Special offer');
    await next(9); show(); await look('Special offer', 0.4);
    await page(`${find('card:Special offer')}.closest('article').querySelector('.row button').id = 'insert-offer'`);
    await click('#insert-offer'); await wait(1700);
  },
  async suggest(said) {
    const before = await page("(() => { const t = document.getElementById('text'); return [t.value, t.selectionStart]; })()");
    // Takes out what was typed, for the next part and the next steps.
    const undo = () => page(`(() => { const t = document.getElementById('text'), [value, at] = ${JSON.stringify(before)}; const top = t.scrollTop; t.value = value; t.focus(); t.setSelectionRange(at, at); t.scrollTop = top; t.dispatchEvent(new Event('input')); })()`);
    await click('[data-sign="/"]'); await wait(1300); await type('qu'); await wait(1300); await undo();
    await said(1); await click('[data-sign="@"]'); await wait(1300); await type('th'); await wait(700); await enter(); await wait(1500); await undo();
  },
  async docs(said) {
    await click('#docs-open'); await until(`${DOCS}.contentDocument?.readyState === 'complete' && !!${find('docs:.example .open')}`); await wait(800);
    await said(1); await click('docs:#find'); await type('/qui'); await wait(900); await enter(); await wait(900);
    await page(`${DOCS}.contentDocument.querySelector('.here').id = 'shown'`);
    await said(2); await click('docs:#shown .open'); await until(`!!${find('docs:.try')}`); await wait(2600);
    await said(3);
    await page(`(() => { const t = ${find('docs:#text')}, k = t.value.indexOf('မန္တလေး') + 'မန္တလေး'.length; t.focus(); t.setSelectionRange(k, k); })()`);
    await type('\n- ပုသိမ်'); await wait(1600);
    await said(4); await click('docs:.languages a[lang=my]'); await until(`${DOCS}.contentDocument?.documentElement.lang === 'my' && ${DOCS}.contentDocument.readyState === 'complete'`); await wait(1700);
    await click('#manual-close'); await wait(300);
  },
  async design(said) {
    await click('#tab-design'); await click('text:AaPlum'); await wait(500); await choose('style', 'handwritten'); await wait(1000);
    await said(1); await choose('style', 'soft'); await choose('transition', 'circle'); await click('#transition-play'); await wait(1300);
    await said(2); await choose('season', 'thingyan'); await wait(1600); await choose('season', 'party'); await wait(1300);
  },
  async voice(said) {
    await click('#tab-sound'); await click('#auto-all');
    await quick(3.2, () => until("document.getElementById('auto-all').textContent.startsWith('Auto') && !document.getElementById('auto-all').disabled"));
    await said(1); await click('#tab-scenes');
    await said(2); await move('#record');
  },
  async play(said, done) {
    await click('#scenes li:nth-child(2) button'); await move('#play'); await done();
    playedFrom = await page("+document.getElementById('seek').value");
    await click('#play');
    await until(`+document.getElementById('seek').value > ${playedFrom + 0.05}`);
    playedFrom = await page("+document.getElementById('seek').value");
    playedAt = now();
    await wait(7600);
    await click('#play');
  },
  async export(said) {
    await click('text:Landscape'); await wait(700); await click('text:Square'); await wait(700); await click('text:Portrait');
    await said(1); await click('#export');
    await quick(3.5, () => until("!document.getElementById('download').hidden"));
    await wait(400); await said(2); await move('#download'); await wait(1200);
  },
  async share(said) {
    await click('#export-post'); await wait(700); await click('#post-apps button:nth-child(3)'); await wait(700);
    await said(1); await click('#post-close'); await click('#export-cancel'); await click('#swipe-open');
    await until("!document.getElementById('swipe-all').disabled"); await move('#swipe-list li:nth-child(2)'); await wait(2200);
    await said(2); await click('#swipe-close'); await click('#new'); await wait(1200);
  },
};

await send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080 });
await wait(600);
const began = now();
const starts = {};
for (const { id: step } of STEPS) {
  starts[step] = now();
  const mine = lines.filter((l) => l.step === step);
  const begun = mine.map(() => { let go; const p = new Promise((r) => { go = r; }); return { p, go }; });
  const talk = (async () => {
    for (const [i, l] of mine.entries()) {
      await wait(i ? 280 : 350);
      await held;
      l.at = now();
      begun[i].go();
      speaking = wait(l.length * 1000);
      await speaking;
    }
  })();
  await ACTIONS[step]((n) => begun[n].p, () => talk);
  await talk;
  await wait(350);
  console.log(`${step}: ${(now() - starts[step]).toFixed(1)} s`);
}
await wait(700);
const ended = now();
await send('Page.stopScreencast');
stop();

// ---- put it together ----

// Time in the tutorial for a moment of the recording. Waiting is shortened.
const map = (t) => fast.reduce((at, [from, to, seconds]) => at - Math.max(0, Math.min(t, to) - from) * (1 - Math.min(1, seconds / (to - from))), t) - began;
const total = map(ended);
const seen = frames.filter((f) => f.at < ended);
const first = Math.max(0, seen.findLastIndex((f) => f.at <= began));
const list = seen.slice(first).map((f, i, all) => {
  const from = i ? map(f.at) : 0;
  const to = all[i + 1] ? map(all[i + 1].at) : total;
  return `file '${f.file}'\nduration ${Math.max(0.001, to - from).toFixed(4)}`;
});
writeFileSync(path.join(TMP, 'frames.txt'), `${list.join('\n')}\nfile '${seen.at(-1).file}'\n`);
const exported = readdirSync(path.join(TMP, 'exports')).find((f) => f.endsWith('.mp4'));
const animal = path.join(TMP, 'animal.f32');
writeFileSync(animal, Buffer.from(animalSamples(ANIMAL.toLowerCase()).buffer));
const inputs = [...lines.flatMap((l) => ['-i', l.file]), '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', animal];
const delay = (t) => `adelay=${Math.round(t * 1000)}:all=1`;
const mix = [
  ...lines.map((l, i) => `[${i + 2}:a]${delay(map(l.at))}[s${i}]`),
  `[1:a]atrim=${playedFrom}:${playedFrom + 7.6},asetpts=PTS-STARTPTS,afade=t=out:st=7.2:d=0.4,aresample=48000,${delay(map(playedAt))}[app]`,
  `[${lines.length + 2}:a]volume=2,aformat=channel_layouts=stereo,${delay(map(animalAt))}[animal]`,
  `${lines.map((_, i) => `[s${i}]`).join('')}[app][animal]amix=inputs=${lines.length + 2}:normalize=0,loudnorm=I=-16:TP=-1.5,aresample=48000,apad[a]`,
  '[0:v]fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=white,format=yuv420p[v]',
].join(';');
mkdirSync(path.join(ROOT, 'public', 'help'), { recursive: true });
tool('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(TMP, 'frames.txt'), '-i', path.join(TMP, 'exports', exported), ...inputs,
  '-filter_complex', mix, '-map', '[v]', '-map', '[a]', '-t', total.toFixed(2), '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart',
  path.join(ROOT, 'public', 'help', 'watch-me.mp4')]);
const round = (n) => Math.round(n * 100) / 100;
writeFileSync(path.join(ROOT, 'public', 'help', 'watch-me.json'), `${JSON.stringify({
  length: round(total),
  steps: Object.fromEntries(STEPS.map(({ id: s }) => [s, round(map(starts[s]))])),
  captions: lines.map((l) => ({ step: l.step, line: l.line, from: round(map(l.at)), to: round(map(l.at) + l.length + 0.2) })),
}, null, 1)}\n`);
console.log(`${total.toFixed(1)} s, ${seen.length} frames`);
await wait(500);
rmSync(TMP, { recursive: true, force: true });
process.exit();
