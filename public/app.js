import { SCENE_TIME, parse, plain, alignTakes, rangeOf, settingEdit, usedPictures, visualsOf } from './parser.js';
import { buildTimeline, entry, sceneAt, stepCount, estimate, LEAD } from './timeline.js';
import { FONTS, fontsIn, loadFonts } from './fonts.js';
import { SEASON_GROUPS } from './season-events.js';
import { openingsOf, useOpening } from './business.js';
import { slidePictures, zip } from './slides.js';
import { POST_APPS, postText } from './post.js';
import { SEASONS } from './season.js';
import { TRANSITIONS } from './transitions.js';
import { codeTime, drawFrame, partStarts } from './render.js';
import { BRAND_ALPHA, BRAND_PLACES, BRAND_STYLES, CAPTIONS, brandOf, CODE_SIZE, DEFAULT_LOOK, seriesText, PATTERNS, PLACES, SHAPES, STYLES, THEMES, resolveLook, shapeOf } from './look.js';
import { buildGuide, instructions } from './guide.js';
import { TEMPLATES } from './templates.js';
// NOT IN V1: video link and raw content. Uncomment every part marked like this to bring them back.
// import { AMOUNTS, LANGUAGES, LENGTHS, MAX_WORDS, rawPrompt, systemPrompt, videoPrompt } from './summary.js';
import { clearTextCache } from './text.js';
import * as audio from './audio.js';
import { DEFAULTS, MUSIC } from './sound.js';
import { COLORS as VOICE_COLORS, TONE, toneOf } from './tone.js';
import { hasWords, PITCHES, RATES, VOICES, isVoice, readsBurmese, sourceOf, speak, spokenParts, synthesize } from './speech.js';
import { respell } from './words.js';
import { GROUPS, spell, unlisted } from './abbreviations.js';
import { coverOf, exportVideo } from './export.js';
import { createSuggester } from './suggest.js';
import * as store from './store.js';
import { showHelp } from './help.js';
import { createFinder } from './find.js';
import { CLUBS, badgeFor } from './football-clubs.js';
import { PICTURE_MODES, photosInChat, photosInRecap, bitmapOf, loadPictures, nameFor, storePicture, usePictures } from './pictures.js';

const $ = (id) => document.getElementById(id);
const ctx = $('canvas').getContext('2d', { alpha: false });

const SNIPPETS = {
  list: '- First point\n- Second point\n- Third point',
  code: '```js {1,2-3}\nfunction add(a, b) {\n  const sum = a + b;\n  return sum;\n}\n```',
  flow: '```flow\nClient -> Server: request\nServer -> Database: query\nServer -> Client: response\n```',
  sequence: '```sequence\nClient -> Server: SYN\nServer --> Client: SYN-ACK\nClient -> Server: ACK\n```',
  motion: '```motion\nperson: User\ncomputer: Browser\nserver: Server\ndatabase: Database\n```',
  action: '```motion\ngirl using phone: Su\nboy watching youtube: Aung\n```',
  group: '@group\n\nThis is said first.\n\n- First point\n- Second point\n\nThen this is said.\n\n```motion\ngirl typing: Su\n```\n\n```js\nlet a = 1;\n```\n\n@end',
  dialogue: '```dialogue\nboy Aung (using phone): Hi! What is an API?\nteacher Su (thinking): It lets two apps talk to each other.\nboy (happy): Now I understand!\n```',
  array: '```array\n[5] [2] 9 1 : compare 5 and 2\n[2] [5] 9 1 : swap\n2 5 [9] [1] : compare 9 and 1\n2 5 [1] [9] : swap\n```',
  table: '| Stack | Queue |\n|---|---|\n| LIFO | FIFO |\n| push / pop | enqueue / dequeue |',
  quote: '> One idea worth remembering',
};

let project = null; // { id, name, theme, text, takes, orphans }
let scenes = [];
let timeline = { entries: [], total: 0 };
let time = 0;
let clock = null; // set while playing
let showing = 0; // the number of the last preview of a transition
let rec = null; // set while recording
let busy = false; // microphone starting or a clip being stored
let hearing = false; // a recording is played by itself
let words = []; // pronunciation list, shared by all videos
let making = null; // set while automatic voices are being made
let saveTimer = 0;
let saving = Promise.resolve();

// ---- project ----

function setProject(p) {
  pause();
  project = p;
  p.sound = { ...DEFAULTS, ...p.sound };
  if (p.sound.voice === 'en-US-AndrewMultilingualNeural') p.sound.voice = 'en-US-AndrewNeural'; // replaced: it often stalled
  if (!isVoice(p.sound.voice)) p.sound.voice = DEFAULTS.voice;
  p.opening ??= 0;
  scenes = readScenes(p.text);
  beat = null;
  updateBeat();
  $('text').value = p.text;
  finder.update();
  $('name').value = p.name;
  $('source').hidden = !p.source?.url;
  if (p.source?.url) Object.assign($('source').querySelector('a'), { href: p.source.url, textContent: [p.source.title, p.source.channel].filter(Boolean).join(', ') });
  // Older videos stored only a theme name.
  p.look = { ...DEFAULT_LOOK, ...(p.theme && { theme: p.theme }), ...p.look };
  delete p.theme;
  time = 0;
  p.images ??= {};
  usePictures(p.images);
  showLook();
  showSound();
  refresh();
  loadPictures(p).then((lost) => {
    if (project !== p) return;
    draw();
    if (lost.length) notify(`Missing picture: ${lost.join(', ')}. Add it again.`);
  });
  audio.loadAll(p.id, timeline.entries, p.sound).catch((e) => notify(e.message));
  syncSoon();
}

// The scenes of a script, with the chosen opening when it has several.
const readScenes = (text) => useOpening(parse(text), project.opening);
let beat = null; // of the music, when scenes change on it

const blank = (name, text = '', look = {}) => ({ id: crypto.randomUUID(), name, look: { ...DEFAULT_LOOK, ...look }, text, takes: [], orphans: [], sound: { ...DEFAULTS } });

function edit(text) {
  const before = scenes.map((scene, i) => ({ scene: slim(scene), take: project.takes[i] }));
  scenes = readScenes(text);
  Object.assign(project, { text }, alignTakes(before, scenes, project.orphans));
  pause();
  refresh();
  follow(true);
  save();
  syncSoon();
}

// Shows the scene that the text cursor is in. `edited` also moves to a moment
// when the changed part is on screen.
// `found` is for the find bar, which has the focus itself.
function follow(edited, found) {
  if (rec || busy || clock || (!found && document.activeElement !== $('text'))) return;
  const lines = project.text.slice(0, $('text').selectionStart).split('\n');
  const row = lines.length - 1;
  const last = scenes.findLast((s) => s.line <= row);
  const i = scenes.findIndex((s) => s.line === last?.line); // a long list is several scenes
  const e = timeline.entries[i];
  if (!e || (!edited && i === current())) return;
  const { type } = e.scene.visual;
  let t = e.dur - 0.6;
  if (row > e.scene.pictureLine && (type === 'dialogue' || type === 'array')) {
    // These show one step at a time: find the step on this line.
    const before = [...lines.slice(e.scene.pictureLine + 1, row), project.text.split('\n')[row]];
    const step = before.filter((l) => (type === 'array' ? l.trim() && !/^\s*[`~]{3}/.test(l) : /[:：]\s*\S/.test(l))).length - (type === 'array' ? 2 : 1);
    const from = e.cues[step] ?? 0;
    t = Math.min(t, Math.max(from + 0.6, step < 0 ? (e.cues[0] ?? t) - 0.05 : 0));
  }
  if (type === 'group') {
    // The moment before the next part appears, when all of this one is there.
    const part = Math.max(0, e.scene.partLines.findLastIndex((l) => l <= row));
    const next = e.cues[partStarts(e.scene.visual)[part + 1]];
    if (next !== undefined) t = Math.min(t, next - 0.05);
  }
  if (row > e.scene.pictureLine && type === 'code') {
    // Long code scrolls: go to a moment when this line is on the screen.
    const blank = project.text.split('\n').slice(e.scene.pictureLine + 1).findIndex((l) => l.trim());
    t = Math.min(t, codeTime(e, Math.max(0, row - e.scene.pictureLine - 1 - blank)));
  }
  seek(e.start + Math.max(0, t));
}

// Scrolls the script to a scene and marks its lines. The text box does not get
// the focus, so a phone does not open its keyboard.
let marked = null; // the scene, while it is marked
function markScene(i, scroll) {
  marked = i;
  $('scene-mark').hidden = i === null;
  if (i === null) return;
  const area = $('text');
  const ruler = $('ruler'); // the same text, to measure where the lines are
  ruler.style.width = `${area.clientWidth}px`;
  ruler.textContent = area.value;
  const r = new Range();
  const [from, to] = rangeOf(scenes, i, area.value);
  r.setStart(ruler.firstChild, from);
  r.setEnd(ruler.firstChild, to);
  const box = r.getBoundingClientRect();
  const top = box.top - ruler.getBoundingClientRect().top;
  if (scroll) area.scrollTop = top - 18;
  Object.assign($('scene-mark').style, { top: `${top - 5}px`, height: `${box.height + 10}px` });
  moveMark();
}
const moveMark = () => { $('scene-mark').style.transform = $('splits').firstElementChild.style.transform = `translateY(${-$('text').scrollTop}px)`; };

// Draws a line in the script where each new scene starts, with its number. The
// lines are behind the text box, so the text itself does not change.
function showSplits() {
  const area = $('text');
  const ruler = $('ruler');
  const text = area.value;
  ruler.style.width = `${area.clientWidth}px`;
  ruler.textContent = text;
  const lines = text.split('\n');
  const starts = [];
  lines.reduce((at, l, i) => { starts[i] = at; return at + l.length + 1; }, 0);
  const row = parseFloat(getComputedStyle(ruler).lineHeight);
  const zero = ruler.getBoundingClientRect().top;
  const splits = [];
  // The parts of a long list are several scenes on the same lines.
  const together = (a, b) => a.line === b.line || (a.pictureLine !== undefined && a.pictureLine === b.pictureLine);
  scenes.forEach((scene, i) => {
    const { line } = scene;
    if (!i || !lines[line] || together(scene, scenes[i - 1])) return;
    let last = i;
    while (scenes[last + 1] && together(scenes[last], scenes[last + 1])) last++;
    const r = new Range();
    r.setStart(ruler.firstChild, starts[line]);
    r.setEnd(ruler.firstChild, starts[line] + 1);
    const box = r.getClientRects()[0];
    if (!box) return;
    // In the middle of the empty line above, where there is room for the number.
    const empty = !lines[line - 1].trim();
    const div = document.createElement('div');
    div.style.top = `${(box.top + box.bottom) / 2 - zero - (empty ? row : row / 2)}px`;
    if (empty) div.append(Object.assign(document.createElement('span'), { textContent: last > i ? `Scenes ${i + 1}–${last + 1}` : `Scene ${i + 1}` }));
    splits.push(div);
  });
  $('splits').firstElementChild.replaceChildren(...splits);
  moveMark();
}

const slim = ({ raw, narration, heading, visual }) => ({ raw, narration, heading, visual: { type: visual.type } });

function notify(text) { $('saved').textContent = text; }

function save() {
  notify('Saving…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 600);
}

function flush() {
  clearTimeout(saveTimer);
  saveTimer = 0;
  const { id } = project;
  const body = JSON.stringify(project);
  saving = saving.then(async () => {
    await store.putProject(id, body);
    if (!saveTimer) notify('Saved');
    await listProjects();
  }).catch((e) => notify(`Not saved. ${e.message}`));
  return saving;
}

// Opens the video from last time, or the newest one. Without any, an empty one
// is shown, which is saved once something is written. Resolves with false then.
async function openLast() {
  const all = await listProjects();
  const last = all.find((p) => p.id === localStorage.last) ?? all[0];
  if (last) {
    await openProject(last.id);
    return true;
  }
  setProject(blank('Untitled'));
  await listProjects();
  return false;
}

async function listProjects() {
  const all = await store.listProjects();
  if (!all.some((p) => p.id === project?.id) && project) all.unshift(project);
  $('projects').replaceChildren(...all.map((p) => new Option(p.name || 'Untitled', p.id, false, p.id === project?.id)));
  return all;
}

async function openProject(id) {
  if (saveTimer) await flush();
  setProject(await store.getProject(id));
  localStorage.last = id;
}

// ---- view ----

const isStale = (scene, take) => !!take && (take.auto ? take.source !== sourceOf(scene, words, take.voice) : take.narration !== scene.narration);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const current = () => (rec ? rec.index : timeline.entries.length ? sceneAt(timeline, time) : -1);
let shown = -2;

function refresh() {
  timeline = buildTimeline(scenes, project.takes, beat);
  timeline.loop = project.look.loop; // for the music
  needFonts();
  showOpenings();
  showSplits();
  time = Math.min(time, Math.max(0, timeline.total - 0.01));
  $('seek').max = timeline.total || 1;
  $('scenes').replaceChildren(...timeline.entries.map((e, i) => {
    const b = document.createElement('button');
    const span = (cls, text) => Object.assign(document.createElement('span'), { className: cls, textContent: text });
    const stale = isStale(e.scene, e.take);
    b.append(
      span('n', i + 1),
      span('label', plain(e.scene.heading || e.scene.narration || e.scene.visual.text || e.scene.visual.type)),
      span('len', `${e.dur.toFixed(1)}s`),
      span(`state ${stale ? 'stale' : e.take ? 'done' : ''}`, stale ? 'Script or pronunciation changed, make the voice again' : e.take?.auto ? 'Auto voice' : e.take ? 'Voice recorded' : 'No voice yet'),
    );
    b.onclick = () => { pause(); seek(e.start); markScene(i, true); };
    const li = document.createElement('li');
    li.append(b);
    return li;
  }));
  shown = -2;
  draw();
}

function draw() {
  const i = current();
  const e = rec ? liveEntry() : timeline.entries[i];
  const t = rec ? rec.elapsed() + LEAD : e ? time - e.start : 0;
  // A scene that was chosen in the list is shown, not the one that leaves.
  drawFrame(ctx, e && !clock && t < 0.05 ? { ...e, before: undefined } : e, t, project.look);
  if (safe) drawSafe();
  if (rec) drawComing(e, t);
  $('seek').value = time;
  $('clock').textContent = `${mmss(time)} / ${mmss(timeline.total)}`;
  if (i !== shown) { shown = i; showScene(i); }
  if (rec) showSteps();
}

// Where the buttons and texts of the phone apps are, about, or what the profile
// grid cuts off. Only in the preview.
let safe = '';
function drawSafe() {
  const c = resolveLook(project.look);
  ctx.save();
  const shape = shapeOf(project.look);
  const { w: W, h: H } = SHAPES[shape];
  const [sx, sy] = [Math.max(0, (W - (H * 3) / 4) / 2), Math.max(0, (H - (W * 4) / 3) / 2)];
  const cut = 'Cut off in the grid';
  const places = safe === 'grid' ? (sy ? [[0, 0, W, sy, cut], [0, H - sy, W, sy, cut]] : [[0, 0, sx, H, cut], [W - sx, 0, sx, H, cut]])
    : shape === 'portrait' ? [[0, 0, 1080, 130, 'Top bar'], [0, 1570, 1080, 350, 'Name, text and music'], [960, 820, 120, 750, 'Buttons']] : [];
  for (const [x, y, w, h, label] of places) {
    ctx.fillStyle = 'rgba(224, 49, 49, .42)';
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    if (h > w) ctx.rotate(-Math.PI / 2);
    ctx.font = `600 36px ${c.family}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    if (Math.min(w, h) > 50) ctx.fillText(label, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function showScene(i) {
  markScene(null);
  [...$('scenes').querySelectorAll('button')].forEach((b, k) => {
    b.setAttribute('aria-current', k === i);
    // On a phone the list is part of the page, which must not jump while someone writes.
    if (k === i && $('side').scrollHeight > $('side').clientHeight + 1) b.scrollIntoView({ block: 'nearest' });
  });
  const e = timeline.entries[i];
  $('voice-title').textContent = e ? `Voice for scene ${i + 1} of ${timeline.entries.length}` : 'Voice';
  const said = e ? visualsOf(e.scene).flatMap((v) => v.said?.map((s) => `${v.cast[s.who].name}: ${plain(s.text)}`) ?? []) : [];
  $('prompter').textContent = e ? [plain(e.scene.narration), ...said].filter(Boolean).join('\n') || 'This scene has no script. Add a paragraph under it, or just record.' : 'Paste content on the left to create scenes.';
  $('prompter').classList.toggle('empty', !e?.scene.narration && !said.length);
  const n = e ? stepCount(e.scene) : 0;
  $('hint').textContent = n ? `While recording, press Space to show each step (${n}). Steps to come are faint.` : '';
  $('warnings').replaceChildren(...[...(e?.scene.warnings ?? []), ...(e ? lostPictures(e.scene) : [])].map((w) => Object.assign(document.createElement('li'), { textContent: w })));
  controls();
}

function controls() {
  const e = timeline.entries[current()];
  document.body.classList.toggle('recording', !!rec);
  $('record').textContent = rec ? 'Stop' : e?.take ? 'Record again' : 'Record';
  $('record').disabled = !e || busy;
  $('auto').hidden = !!rec;
  $('auto').disabled = !e || busy;
  $('auto-all').disabled = !e || !!rec || (busy && !making);
  $('auto-all').textContent = making ? 'Stop' : 'Auto voice for all scenes';
  $('step').hidden = !rec || !rec.steps;
  $('upload').hidden = !!rec;
  $('upload').disabled = !e || busy;
  $('drop').hidden = !!rec || !e?.take;
  showTone(e?.take);
  showTime(e);
  $('play').textContent = clock ? 'Pause' : 'Play';
  $('play').disabled = $('export').disabled = $('seek').disabled = !e || !!rec || busy;
  for (const id of ['text', 'projects', 'new', 'delete-open', 'name', 'voice-name', 'voice-listen', 'rate', 'pitch', 'music', 'volume', 'effects', 'sync', 'music-pick', 'drop', 'words-open', 'help', 'business', 'pictures-open', 'logo-pick', 'logo-drop', 'icons-open']) $(id).disabled = !!rec || busy;
  finder.lock();
  $('beat').disabled = !!rec || busy || project.sound.music === 'none' || (project.sound.music === 'file' && !project.sound.clip);
  $('shapes').inert = $('scenes').inert = $('openings').inert = $('series-next').inert = !!rec || busy;
}

// ---- playback ----

function seek(t) {
  time = Math.max(0, Math.min(t, timeline.total - 0.01));
  draw();
}

async function play() {
  if (!timeline.entries.length || rec || busy || clock) return;
  hush();
  if (time >= timeline.total - 0.1) time = 0;
  busy = true;
  controls();
  const waiting = setTimeout(() => notify('Preparing sound…'), 200);
  try {
    await audio.loadAll(project.id, timeline.entries, project.sound);
    clock = await audio.play(timeline, project.sound, time);
    if ($('saved').textContent === 'Preparing sound…') notify('');
  } catch (e) { notify(e.message); }
  clearTimeout(waiting);
  busy = false;
  controls();
  const tick = () => {
    if (!clock) return;
    time = clock();
    if (time >= timeline.total) { time = timeline.total - 0.01; pause(); }
    draw();
    if (clock) requestAnimationFrame(tick);
  };
  tick();
}

function pause() {
  showing++; // ends the preview of a transition
  hush();
  if (!clock) return;
  clock = null;
  audio.stop();
  controls();
}

// ---- scene time ----

const seconds = (n) => String(Math.round(n * 10) / 10);

function showTime(e) {
  $('scene-time').hidden = !!rec || !e;
  if ($('scene-time').hidden) return;
  const { time: chosen } = e.scene;
  $('scene-seconds').value = chosen ?? '';
  $('scene-seconds').placeholder = seconds(e.dur);
  $('scene-seconds').disabled = busy;
  $('scene-time-reset').hidden = !chosen;
  $('scene-time-reset').disabled = busy;
  $('scene-time-note').textContent = !chosen ? 'Automatic. Write a number to change it.'
    : e.dur > chosen + 0.05 && beat && !e.take ? 'It ends on the next beat of the music.' : e.dur > chosen + 0.05 ? `The voice needs ${seconds(e.dur)} seconds, so the scene lasts that long.` : '';
}

// Writes @time in the script, so that it can be undone and stays with its scene.
// `n` is null for the automatic time.
function setTime(n) {
  const i = current();
  const chosen = scenes[i]?.time ?? null;
  if (i < 0 || rec || busy || n === chosen) { controls(); return; }
  if (n !== null && !(n >= SCENE_TIME.min && n <= SCENE_TIME.max)) {
    controls();
    $('scene-time-note').textContent = `Use ${SCENE_TIME.min} to ${SCENE_TIME.max} seconds.`;
    return;
  }
  if (!writeSetting(i, 'time', n)) {
    controls();
    $('scene-time-note').textContent = 'This scene shares its lines with another one. Give it its own heading or list to set its time.';
  }
}

// Changes the @time line of a scene. False when it cannot have its own.
function writeSetting(i, key, value) {
  const area = $('text');
  const change = settingEdit(area.value, i, key, value);
  if (!change) return false;
  const into = time - timeline.entries[i].start;
  const from = document.activeElement;
  const { scrollTop, selectionStart, selectionEnd } = area;
  const moved = (p) => (p <= change.from ? p : Math.max(change.from, p + change.insert.length - (change.to - change.from)));
  area.setSelectionRange(change.from, change.to);
  insertInline(change.insert);
  area.setSelectionRange(moved(selectionStart), moved(selectionEnd));
  area.scrollTop = scrollTop;
  if (from !== area) { area.blur(); from?.focus(); }
  const e = timeline.entries[i];
  seek(e.start + Math.min(into, e.dur - 0.05));
  return true;
}

// Loads the fonts of this video that are not here yet, then draws with them.
function needFonts() {
  loadFonts(fontsIn(project.look, scenes)).then((more) => { if (more && !clock) draw(); }).catch((e) => notify(e.message));
}

// ---- voice color and tone ----

const toneText = (n) => (n ? `${n > 0 ? '+' : '−'}${Math.abs(n)}` : '0');

// Only for recordings and audio files: the auto voice has its own pitch.
function showTone(take) {
  $('tone').hidden = !!rec || !take || !!take.auto;
  if ($('tone').hidden) return;
  const { color, pitch } = toneOf(take) ?? { color: 'natural', pitch: 0 };
  $('tone-color').value = color;
  $('tone-pitch').value = pitch;
  $('tone-now').textContent = toneText(pitch);
  $('tone-listen').textContent = hearing ? 'Stop' : 'Listen';
  $('tone-reset').disabled = busy || !toneOf(take);
  for (const id of ['tone-color', 'tone-pitch', 'tone-listen', 'tone-all']) $(id).disabled = busy;
}

function hush() {
  if (!hearing) return;
  hearing = false;
  audio.stop();
  controls();
}

// `change` is { color } or { pitch }, or null for the original voice.
function setTone(change) {
  const take = project.takes[current()];
  if (!take || take.auto) return;
  pause();
  take.tone = change && toneOf({ tone: { ...take.tone, ...change } });
  controls();
  save();
  audio.loadTake(project.id, take).catch((e) => notify(e.message));
}

async function hearTone() {
  if (hearing) { hush(); return; }
  pause();
  busy = true;
  controls();
  try {
    await audio.hearTake(project.id, project.takes[current()], () => { if (hearing) hush(); });
    hearing = true;
  } catch (e) { notify(e.message); }
  busy = false;
  controls();
}

function toneForAll() {
  pause();
  const tone = toneOf(project.takes[current()]);
  const own = project.takes.filter((t) => t && !t.auto);
  for (const t of own) t.tone = tone;
  project.sound.tone = tone; // for recordings made from now on
  controls();
  save();
  notify(`Used for ${own.length} ${own.length === 1 ? 'recording' : 'recordings'} and for new ones.`);
  audio.loadAll(project.id, timeline.entries, project.sound).catch((e) => notify(e.message));
}

// ---- voice ----

function liveEntry() {
  const scene = scenes[rec.index];
  const voice = Math.max(estimate(scene), rec.elapsed() + 2);
  const free = { ...scene, time: undefined }; // the recording decides, not @time
  const e = entry(free, { duration: voice, cues: rec.cues });
  // Steps wait until the speaker asks for them.
  e.cues = e.cues.map((c, i) => (i < rec.cues.length ? c : Infinity));
  // Captions follow the usual speed of speaking. The recording sets the real times.
  e.captions = entry(free, { duration: estimate(scene) }).captions;
  e.captionsEnd = scene.visual.type === 'dialogue' ? e.cues[0] : Infinity;
  return e;
}

// The same moment with the steps that are still to come, or null. In a dialogue
// that is only the first line: later ones would cover each other.
let ahead = null;
function comingEntry(e) {
  const { type } = e.scene.visual;
  const next = rec.cues.length;
  if (next >= rec.steps || !(['bullets', 'motion', 'table', 'flow', 'sequence', 'stats', 'chart', 'timeline', 'compare', 'process', 'cycle', 'lanes', 'kanban', 'checklist', 'funnel', 'features', 'pricing', 'swot'].includes(type) || (type === 'dialogue' && !next))) return null;
  return { ...e, coming: true, cues: e.cues.map((c, i) => (i < next || (type === 'dialogue' && i) ? c : -2)) };
}
function drawComing(e, t) {
  const coming = comingEntry(e);
  if (!coming) return;
  const { width, height } = $('canvas');
  if (ahead?.width !== width || ahead.height !== height) ahead = new OffscreenCanvas(width, height);
  drawFrame(ahead.getContext('2d', { alpha: false }), coming, t, project.look);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.35; // the background is the same, so only the steps show
  ctx.drawImage(ahead, 0, 0);
  ctx.restore();
}

function showSteps() {
  const left = rec.steps - rec.cues.length;
  $('hint').textContent = `Recording ${mmss(rec.elapsed())}${rec.steps ? `. ${left ? `${left} steps left, press Space` : 'All steps shown'}` : ''}`;
  $('step').disabled = !left;
}

async function toggleRecord() {
  if (busy) return;
  if (rec) {
    const { index, cues, stop } = rec;
    busy = true;
    const blob = await stop();
    rec = null;
    await storeTake(index, blob, cues);
    return;
  }
  const index = current();
  if (index < 0) return;
  pause();
  busy = true;
  controls();
  try {
    const r = await audio.startRecording();
    rec = { ...r, index, cues: [], steps: stepCount(scenes[index]) };
  } catch (e) {
    notify(e.name === 'NotAllowedError' ? 'Allow the microphone for this page, then try again.' : `Microphone problem: ${e.message}`);
  }
  busy = false;
  controls();
  document.activeElement?.blur();
  const tick = () => { if (rec) { draw(); requestAnimationFrame(tick); } };
  tick();
}

function nextStep() {
  if (rec && rec.cues.length < rec.steps) rec.cues.push(rec.elapsed());
}

async function storeTake(index, blob, cues) {
  busy = true;
  controls();
  try {
    const { clip, buffer } = await storeClip(blob);
    const old = project.takes[index];
    const tone = old && !old.auto ? old.tone : project.sound.tone;
    project.takes[index] = { clip, duration: buffer.duration, cues, narration: scenes[index].narration, ...(tone && { tone }) };
    save();
  } catch (e) { notify(e.message); }
  busy = false;
  refresh();
  seek(timeline.entries[index].start);
}

async function storeClip(blob, id = project.id) {
  const buffer = await audio.decode(await blob.arrayBuffer()).catch(() => { throw new Error('This audio could not be read.'); });
  const clip = crypto.randomUUID();
  await store.putClip(id, clip, blob).catch((e) => { throw new Error(`The audio could not be saved. ${e.message}`); });
  audio.remember(clip, buffer);
  return { clip, buffer };
}

// An automatic voice for one scene, or null when it has nothing to read.
async function autoTake(scene, { voice, rate, pitch }) {
  const { id } = project;
  const source = sourceOf(scene, words, voice);
  const made = await synthesize(scene, { voice, rate, pitch }, words, audio.decode);
  if (!made) return null;
  const { samples, sampleRate, cues, marks, speechEnd } = made;
  const { clip, buffer } = await storeClip(new Blob([audio.wav([samples], sampleRate)]), id);
  return { clip, duration: buffer.duration, cues, marks, speechEnd, narration: scene.narration, auto: true, source, voice, rate, pitch };
}

// Whether an automatic voice no longer matches its script or the sound settings.
function outdated(scene, take) {
  const { voice, rate, pitch } = project.sound;
  return !!take?.auto && (take.voice !== voice || take.rate !== rate || (take.pitch ?? '+0Hz') !== pitch || isStale(scene, take));
}

// Takes away the old auto voice of a scene that has nothing left to read, so that
// words from before are not heard. A recording is never taken away.
function dropSilent(i) {
  if (!project.takes[i]?.auto || hasWords(scenes[i], words, project.sound.voice)) return false;
  project.takes[i] = null;
  notify(`Scene ${i + 1} has nothing to read, so its old auto voice was removed.`);
  return true;
}

// ---- auto sync ----

// Makes automatic voices again a moment after a change, while the user goes on
// working. Own recordings, and scenes without a voice, are left alone.
const SYNC_WAIT = 2000;
let syncTimer = 0;
let syncing = false;
function syncSoon() {
  clearTimeout(syncTimer);
  if (project.sound.sync) syncTimer = setTimeout(syncVoices, SYNC_WAIT);
}

async function syncVoices() {
  if (syncing) return; // it looks for more work when it is done
  if (rec || busy || clock || document.querySelector('dialog[open]')) { syncSoon(); return; }
  const p = project;
  const silent = new Set(); // scenes with nothing left to read
  const next = () => (project === p && p.sound.sync ? scenes.findIndex((s, i) => outdated(s, p.takes[i]) && !silent.has(s)) : -1);
  syncing = true;
  let again = false;
  try {
    for (let i = next(); i >= 0; i = next()) {
      const scene = scenes[i];
      const old = p.takes[i];
      notify(`Updating the voice of scene ${i + 1}…`);
      const take = await autoTake(scene, { ...p.sound });
      // Never change the sound during a recording, while it plays or in an export.
      while (project === p && (rec || busy || clock || abort)) await new Promise((r) => { setTimeout(r, 300); });
      if (project !== p) break;
      if (!take) {
        silent.add(scene);
        const k = p.takes.indexOf(old);
        if (k >= 0 && p.sound.sync && dropSilent(k)) { refresh(); save(); } else notify('');
        continue;
      }
      // The script or the voice may have changed again in the meantime.
      const at = p.takes.indexOf(old);
      if (!p.sound.sync) { notify(''); break; }
      if (at < 0 || outdated(scenes[at], take)) { again = true; break; }
      const here = current();
      const into = time - timeline.entries[here].start;
      p.takes[at] = take;
      refresh();
      const e = timeline.entries[here]; // stay in the scene that is on the screen
      seek(e.start + Math.min(into, e.dur - 0.05));
      save();
    }
  } catch (e) { if (project === p) notify(e.message); } // the next change tries again
  syncing = false;
  if (again || project !== p) syncSoon();
}

async function makeVoices(indexes) {
  pause();
  busy = true;
  const job = making = { stop: false };
  const { voice, rate, pitch } = project.sound;
  const at = current();
  let done = 0;
  let problem = '';
  controls();
  for (const i of indexes) {
    if (job.stop) break;
    notify(`Making voice ${done + 1} of ${indexes.length}…`);
    try {
      const scene = scenes[i];
      const take = await autoTake(scene, { voice, rate, pitch });
      if (take) {
        project.takes[i] = take;
        refresh();
      } else if (dropSilent(i)) refresh();
      done++;
    } catch (e) { problem = e.message; break; }
  }
  making = null;
  busy = false;
  refresh();
  if (timeline.entries[at]) seek(timeline.entries[at].start);
  if (done) await flush();
  if (problem) notify(problem);
}

function autoAll() {
  if (making) { making.stop = true; return; }
  const todo = scenes.map((_, i) => i).filter((i) => !project.takes[i] || outdated(scenes[i], project.takes[i]));
  if (todo.length) makeVoices(todo);
  else notify('Every scene already has a voice.');
}

// ---- design ----

function showTab(id) {
  for (const tab of document.querySelectorAll('#side [role=tab]')) {
    const on = tab.id === id;
    tab.setAttribute('aria-selected', on);
    tab.tabIndex = on ? 0 : -1;
    $(tab.getAttribute('aria-controls')).hidden = !on;
  }
}

function wireTabs(list, show) {
  const all = [...list.querySelectorAll('[role=tab]')];
  all.forEach((tab, i) => {
    tab.onclick = () => show(tab.id);
    tab.onkeydown = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const next = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      show(next.id);
      next.focus();
    };
  });
}

function showLook() {
  const { look } = project;
  const shape = shapeOf(look);
  const { w, h } = SHAPES[shape];
  if ($('canvas').width !== w) Object.assign($('canvas'), { width: w, height: h });
  $('canvas').height = h;
  $('canvas').style.setProperty('--ratio', w / h);
  $('canvas').classList.toggle('wide', w / h > 0.7);
  $('captions').value = look.captions;
  $('loop').checked = !!look.loop;
  const { series } = look;
  for (const [id, value] of [['series-label', series?.label], ['series-n', series?.n], ['series-of', series?.of]]) if (document.activeElement !== $(id)) $(id).value = value ?? '';
  $('series-next').hidden = $('series-hint').hidden = !(series?.n >= 1) || series.n >= (series.of || Infinity);

  for (const b of $('shapes').children) b.setAttribute('aria-pressed', b.value === shape);
  for (const b of $('themes').children) b.setAttribute('aria-pressed', !look.background && b.value === look.theme);
  $('pattern').value = look.pattern;
  $('place').value = look.place;
  $('pattern').disabled = look.place !== 'none'; // a place is used instead of it
  $('style').value = look.style;
  $('transition').value = look.transition;
  $('font').value = look.font;
  $('season').value = look.season;
  $('season-colors').hidden = !SEASONS[look.season]?.theme || (look.theme === SEASONS[look.season].theme && !look.background);
  $('background').value = resolveLook(look).bg.toLowerCase();
  $('background-reset').hidden = !look.background;
  if (document.activeElement !== $('brand')) $('brand').value = look.brand ?? '';
  $('logo-pick').textContent = look.logo ? 'Change' : 'Choose picture';
  $('logo-drop').hidden = !look.logo;
  const mark = brandOf(look);
  const branded = !!(look.brand || look.logo);
  $('brand-place').value = mark.place;
  $('brand-place').disabled = !branded || mark.fills;
  $('brand-style').value = mark.style;
  $('brand-style').disabled = !branded;
  $('brand-alpha').value = mark.style === 'solid' ? BRAND_STYLES.watermark.alpha : mark.alpha;
  $('brand-alpha').disabled = !branded;
  $('brand-note').hidden = branded;
  $('brand-alpha-now').textContent = mark.style === 'solid' ? 'Off' : `${mark.alpha}%`;
  $('code-size').value = look.codeSize ?? 48; // the middle of what is chosen automatically
  $('code-size-now').textContent = look.codeSize ? `${look.codeSize} px` : 'Automatic';
  $('code-size-reset').hidden = !look.codeSize;
}

// Shows a scene with code, so the new size can be seen.
function setCodeSize(codeSize) {
  setLook({ codeSize });
  const has = (x) => !!x && visualsOf(x.scene).some((v) => v.type === 'code');
  if (rec || busy || clock || has(timeline.entries[current()])) return;
  const e = timeline.entries.find(has);
  if (e) seek(e.start + (e.scene.visual.type === 'code' ? codeTime(e, 0) : e.cues[partStarts(e.scene.visual)[e.scene.visual.parts.findIndex((v) => v.type === 'code')]] + 1));
}

// Plays the change into the scene that is shown, without sound.
function showTransition() {
  const mine = ++showing;
  const e = timeline.entries[Math.max(1, current())];
  if (!e) { notify('A transition needs two scenes.'); return; }
  const start = performance.now();
  const tick = (now) => {
    if (mine !== showing || rec || busy || clock) return;
    const t = (now - start) / 1000 - 0.6;
    if (t > 1.6 || !timeline.entries.includes(e)) { draw(); return; }
    if (t < 0) drawFrame(ctx, e.before, e.before.dur + t, project.look);
    else drawFrame(ctx, e, t, project.look);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setLook(change) {
  Object.assign(project.look, change);
  timeline.loop = project.look.loop;
  showLook();
  draw();
  needFonts();
  save();
}

function themeButton([id, theme]) {
  const c = resolveLook({ theme: id });
  const b = Object.assign(document.createElement('button'), { value: id, onclick: () => setLook({ theme: id, background: null }) });
  const swatch = document.createElement('span');
  swatch.className = 'swatch';
  swatch.style.cssText = `background:${c.bg};color:${c.text}`;
  const bar = document.createElement('i');
  bar.style.background = c.accent;
  swatch.append('Aa', bar);
  b.append(swatch, theme.name);
  return b;
}

// ---- format guide ----

let guide = null;

function openGuide(section = 'Basics') {
  pause();
  guide = buildGuide({
    look: () => project.look,
    copy: copyText,
    hear: (name) => audio.hearAnimal(name),
    start: (name) => { $('guide').close(); return startWith(TEMPLATES.find((t) => t.name === name)); },
    use: (change) => { setLook(change); $('guide').close(); showTab('tab-design'); },
    insert: (text, inline) => { $('guide').close(); inline ? insertInline(text) : insertBlock(text); },
  });
  if (!$('guide-tabs').children.length) {
    $('guide-tabs').append(...Object.keys(guide).map((name) => {
      const tab = Object.assign(document.createElement('button'), { id: `guide-${name}`, textContent: name });
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'guide-body');
      return tab;
    }));
    wireTabs($('guide-tabs'), (id) => showGuide(id.slice('guide-'.length)));
  }
  $('guide-note').textContent = '';
  $('guide').showModal();
  showGuide(section);
}

async function copyText(text, done) {
  try {
    await navigator.clipboard.writeText(text);
    $('guide-note').textContent = done;
  } catch { $('guide-note').textContent = 'The browser blocked copying. Allow clipboard access for this page.'; }
}

function showGuide(section) {
  for (const tab of $('guide-tabs').children) {
    const on = tab.id === `guide-${section}`;
    tab.setAttribute('aria-selected', on);
    tab.tabIndex = on ? 0 : -1;
  }
  $('guide-body').setAttribute('aria-labelledby', `guide-${section}`);
  $('guide-body').replaceChildren(...guide[section]());
  $('guide-body').scrollTop = 0;
}

// execCommand keeps the browser's undo history, setRangeText does not.
// It also sends one input event for each line, so the scenes are updated once at the end.
let inserting = false;
function insertInline(text) {
  $('text').focus();
  inserting = true;
  // The first way can be undone with Ctrl+Z. It does nothing when the cursor was still in
  // the script while the guide was open.
  const area = $('text');
  const was = area.value;
  if (text) {
    document.execCommand('insertText', false, text);
    if (area.value === was) area.setRangeText(text, area.selectionStart, area.selectionEnd, 'end');
  }
  else if ($('text').selectionStart < $('text').selectionEnd) document.execCommand('delete');
  inserting = false;
  typed();
}

function insertBlock(text) {
  const area = $('text');
  const before = area.value.slice(0, area.selectionStart);
  const lead = !before || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
  insertInline(`${lead}${text}\n\n`);
}

// ---- pictures ----

const lostPictures = (scene) => [...new Set(usedPictures(scene))].filter((name) => !Object.hasOwn(project.images, name))
  .map((name) => `No picture is called "${name}". Add it with the Picture button.`);

function openPictures() {
  pause();
  $('pictures-note').textContent = '';
  showPictures();
  $('pictures').showModal();
}

function showPictures() {
  const all = Object.keys(project.images);
  $('picture-all').hidden = all.length < 2;
  const at = [$('text').value, $('text').selectionStart, all];
  const chat = !!all.length && !!photosInChat(...at);
  $('picture-recap').hidden = !all.length || !(chat || photosInRecap(...at));
  $('picture-recap').textContent = chat ? 'Send all in the chat' : 'Put photos in the recap';
  $('picture-recap').title = chat ? 'One message for each photo, from the person where the cursor is' : 'Each photo goes to the next month that has none';
  const button = (textContent, onclick, more) => Object.assign(document.createElement('button'), { textContent, onclick, ...more });
  $('picture-list').replaceChildren(...Object.entries(project.images).map(([name, { clip, w, h }]) => {
    const figure = document.createElement('figure');
    const small = Object.assign(document.createElement('canvas'), { width: Math.round((w / Math.max(w, h)) * 280) || 1, height: Math.round((h / Math.max(w, h)) * 280) || 1 });
    const image = bitmapOf(clip);
    if (image) small.getContext('2d').drawImage(image, 0, 0, small.width, small.height);
    const at = scenes.findIndex((s) => usedPictures(s).includes(name));
    const row = Object.assign(document.createElement('div'), { className: 'row' });
    row.append(
      button('Insert', () => { $('pictures').close(); insertPictures([name]); }, { ariaLabel: `Insert ${name}` }),
      button('Remove', () => { delete project.images[name]; showPictures(); save(); }, { ariaLabel: `Remove ${name}`, disabled: at >= 0, title: at >= 0 ? `Used in scene ${at + 1}. Take it out of the script first.` : '' }),
    );
    figure.append(small, Object.assign(document.createElement('figcaption'), { textContent: badgeFor(name) ? `${name} (badge of ${CLUBS[badgeFor(name)]?.name ?? 'a team'})` : name }), row);
    return figure;
  }));
}

// Inside a picture block only the names are added. In a recap they go to its lines, and in a chat they are sent.
function insertPictures(names, mode = '') {
  const area = $('text');
  const recap = !mode && (photosInRecap(area.value, area.selectionStart, names) ?? photosInChat(area.value, area.selectionStart, names));
  if (recap) {
    area.focus();
    area.setSelectionRange(recap.from, recap.to);
    insertInline(recap.insert);
    area.setSelectionRange(recap.caret, recap.caret);
    follow(true);
    return;
  }
  const before = area.value.slice(0, area.selectionStart);
  const open = [...before.matchAll(/^\s*```(\w*)/gm)];
  if (!mode && open.length % 2 && open.at(-1)[1].toLowerCase() === 'picture') insertInline(`${/(^|\n)$/.test(before) ? '' : '\n'}${names.map((n) => `${n}: `).join('\n')}`);
  else insertBlock(`\`\`\`picture${mode && ` ${mode}`}\n${names.map((n) => `${n}: `).join('\n')}\n\`\`\``);
}

// Stores files and resolves with their names. Problems are shown, the rest goes on.
async function addPictures(files) {
  const p = project;
  const tell = (text) => { $('pictures-note').textContent = text; notify(text); };
  const names = [];
  const wrong = [];
  tell('Adding…');
  for (const file of files) {
    try {
      const picture = await storePicture(p.id, file);
      const name = nameFor(file.name, Object.keys(p.images));
      p.images[name] = picture;
      names.push(name);
    } catch (e) { wrong.push(e.message); }
  }
  if (project !== p) { // another video was opened meanwhile
    if (names.length) await store.putProject(p.id, JSON.stringify(p));
    return [];
  }
  if (names.length) save();
  tell(wrong.join(' ') || `Added ${names.join(', ')}.`);
  refresh();
  return names;
}

async function pickLogo(file) {
  const p = project;
  notify('Adding…');
  try {
    const logo = await storePicture(p.id, file);
    if (project === p) setLook({ logo });
  } catch (e) { notify(e.message); }
}

// Pictures that are dropped or pasted into the script.
const picturesIn = (data) => [...(data?.files ?? [])].filter((f) => f.type.startsWith('image/'));
async function takePictures(e, files) {
  e.preventDefault();
  if (rec || busy || !files.length) return;
  const names = await addPictures(files);
  if (names.length && !rec && !busy) insertPictures(names);
}

// ---- delete videos ----

let deleting = false;
const chosen = () => [...$('delete-list').querySelectorAll('input:checked')].map((i) => i.value);

function countDeleted() {
  const n = chosen().length;
  $('delete-now').disabled = deleting || !n;
  $('delete-now').textContent = n > 1 ? `Delete ${n} videos` : 'Delete video';
}

// Lists every video. The open one is ticked.
async function openDeleter() {
  pause();
  if (saveTimer) await flush();
  await saving;
  let all;
  try { all = await listProjects(); } catch (e) { notify(e.message); return; }
  $('delete-list').replaceChildren(...all.map(({ id, name, changed }) => {
    const box = Object.assign(document.createElement('input'), { type: 'checkbox', value: id, checked: id === project.id });
    const when = changed ? new Date(changed).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : '';
    const label = document.createElement('label');
    label.append(box, Object.assign(document.createElement('b'), { textContent: name || 'Untitled' }), Object.assign(document.createElement('span'), { textContent: id === project.id ? `Open now, ${when}` : when }));
    const li = document.createElement('li');
    li.append(label);
    return li;
  }));
  $('delete-note').textContent = '';
  countDeleted();
  $('deleter').showModal();
  $('delete-list').querySelector('input:checked')?.scrollIntoView({ block: 'nearest' });
  $('delete-cancel').focus();
}

async function deleteVideos() {
  const ids = chosen();
  if (deleting || !ids.length) return;
  const lock = (on) => {
    deleting = on;
    for (const n of $('deleter').querySelectorAll('input, button')) n.disabled = on;
    countDeleted();
  };
  lock(true);
  let done = 0;
  let problem = '';
  try {
    for (const id of ids) {
      await store.deleteProject(id);
      done++;
      [...$('delete-list').children].find((li) => li.querySelector('input').value === id).remove();
      if (id === project?.id) project = null; // so that nothing saves it again
    }
  } catch (e) { problem = `Not deleted. ${e.message}`; }
  try {
    if (project) await listProjects();
    else await openLast();
  } catch { problem ||= 'Reload the page to see your videos.'; }
  lock(false);
  if (problem) { $('delete-note').textContent = problem; return; }
  $('deleter').close();
  notify(done > 1 ? `${done} videos deleted` : 'Video deleted');
}

// ---- templates ----

function openTemplates() {
  pause();
  if (!$('template-list').children.length) {
    const groups = Object.groupBy(TEMPLATES, (t) => t.group);
    $('template-list').append(...Object.entries(groups).map(([name, list]) => {
      const section = document.createElement('section');
      const cards = Object.assign(document.createElement('div'), { className: 'cards' });
      cards.append(...list.map(templateCard));
      section.append(Object.assign(document.createElement('h3'), { textContent: name }), cards);
      return section;
    }));
  }
  $('templates').showModal();
}

function templateCard(template) {
  const b = document.createElement('button');
  const canvas = Object.assign(document.createElement('canvas'), { width: 270, height: 480 });
  const view = canvas.getContext('2d');
  const at = parse(template.text);
  view.scale(270 / SHAPES.portrait.w, 270 / SHAPES.portrait.w);
  if (at.length) {
    const e = entry(at[template.show ?? 0], null);
    const still = () => drawFrame(view, e, template.at ? e.dur * template.at : e.dur - 0.6, template.look);
    still();
    // Drawn again when its font is there.
    loadFonts(fontsIn(template.look, at)).then((more) => { if ((more || template.look.style === 'handwritten') && !playing) still(); }, () => {});
    // The scene plays while someone points at the card or moves to it with Tab.
    let playing = 0;
    const play = () => {
      if (playing) return; // also with less motion on the computer: the person asks for it
      const start = performance.now();
      const tick = (now) => {
        drawFrame(view, e, (Math.max(0, now - start) / 1000) % e.dur, template.look);
        playing = requestAnimationFrame(tick);
      };
      playing = requestAnimationFrame(tick);
    };
    const stop = () => { if (playing) { cancelAnimationFrame(playing); playing = 0; still(); } };
    b.onpointerenter = play;
    b.onpointerleave = b.onblur = stop;
    b.onfocus = () => { if (b.matches(':focus-visible')) play(); };
  } else drawFrame(view, undefined, 0, template.look);
  const name = Object.assign(document.createElement('strong'), { textContent: template.name });
  const about = Object.assign(document.createElement('span'), { textContent: template.about });
  b.append(canvas, name, about);
  b.onclick = () => { $('templates').close(); return startWith(template); };
  return b;
}
async function startWith(template) {
  if (saveTimer) await flush();
  setProject(blank(template.text ? template.name : 'Untitled', template.text, { ...template.look, shape: shapeOf(project.look) }));
  localStorage.last = project.id;
  await flush();
  $('text').focus();
}

// ---- from a video link or raw content ----

// NOT IN V1: video link and raw content. Uncomment every part marked like this to bring them back.
// let work = null; // set while a video is being read or a script is being written
// let heard = null; // the last video that was read, so a second try is quicker
// let request = null; // makes the text for another AI chat, if Claude cannot answer
//
// const makeNote = (text) => { $('make-note').textContent = text; };
//
// function showSource(id) {
//   for (const tab of $('from-tabs').children) {
//     const on = tab.id === id;
//     tab.setAttribute('aria-selected', on);
//     tab.tabIndex = on ? 0 : -1;
//     $(tab.getAttribute('aria-controls')).hidden = !on;
//   }
// }
//
// async function ask(url, body) {
//   const res = await fetch(url, { method: 'POST', body: JSON.stringify(body), signal: work.signal });
//   if (res.ok) return res.json();
//   const text = await res.text();
//   throw new Error(res.status === 404 ? 'Restart the app first: stop it in the terminal, then run npm start again.' : text);
// }
//
// // Runs `job(next)`, which reports its steps and returns { name, script, source, message }.
// async function make(job) {
//   if (work) return;
//   const mine = work = new AbortController();
//   // Cancel takes the place of the button that started the work.
//   const working = (on) => {
//     const focused = document.activeElement?.closest?.('.from form');
//     for (const b of document.querySelectorAll('[data-make]')) b.hidden = on;
//     for (const b of document.querySelectorAll('[data-cancel]')) b.hidden = !on;
//     focused?.querySelector(on ? '[data-cancel]' : '[data-make]').focus();
//   };
//   working(true);
//   $('make-copy').hidden = true;
//   request = null;
//   let step = '';
//   const start = Date.now();
//   const show = () => makeNote(`${step} ${Math.round((Date.now() - start) / 1000)} s`);
//   const timer = setInterval(show, 1000);
//   try {
//     const { name, script, source, message } = await job((text) => { step = text; show(); });
//     if (saveTimer) await flush();
//     // AI chats wrap the script in a code block. Only the script is kept.
//     const text = script.trim().replace(/^(`{3,}|~{3,})(?:markdown|md)?[ \t]*\n([\s\S]*?)\n\1\s*$/, '$2').trim() + '\n';
//     const p = blank(name || plain(parse(text)[0]?.heading ?? '') || 'Untitled', text);
//     if (source) p.source = source;
//     setProject(p);
//     localStorage.last = p.id;
//     await flush();
//     $('templates').close();
//     makeNote('');
//     if (message) notify(message);
//   } catch (e) {
//     makeNote(mine.signal.aborted ? 'Cancelled. Nothing was changed.' : e.message);
//     $('make-copy').hidden = mine.signal.aborted || !request;
//   }
//   clearInterval(timer);
//   work = null;
//   working(false);
// }
//
// const FIX = 'Some scenes need a small fix. See the marked scenes.';
//
// function fromVideo() {
//   const link = $('video-link').value.trim();
//   const length = $('video-length').value;
//   if (!link) { makeNote('Paste a video link first.'); $('video-link').focus(); return; }
//   make(async (next) => {
//     if (heard?.link !== link) {
//       next('Reading the captions…');
//       heard = { ...await ask('/api/video/read', { link }), link };
//     }
//     const { title, channel, url, transcript, cut } = heard;
//     next(`Writing scenes from “${title.slice(0, 60)}”. This usually takes under a minute.`);
//     request = () => videoPrompt({ title, channel, transcript }, length);
//     const { script, warnings } = await ask('/api/video/script', { video: { title, channel, transcript }, length });
//     $('video-link').value = '';
//     return { name: title.slice(0, 80), script, source: { url, title, channel },
//       message: cut ? 'The video is very long, so only its first part was summarized.' : warnings.length ? FIX : '' };
//   });
// }
//
// function fromRaw() {
//   const all = $('raw').value.trim();
//   const amount = $('raw-amount').value;
//   const language = $('raw-language').value;
//   if (!all) { makeNote('Paste your content first, or open a file.'); $('raw').focus(); return; }
//   make(async (next) => {
//     const text = all.slice(0, MAX_WORDS);
//     next('Formatting your content. Long content can take a few minutes.');
//     request = () => rawPrompt(text, amount, language);
//     const { script, warnings, numbers } = await ask('/api/format', { text, amount, language });
//     $('raw').value = '';
//     const notes = [
//       numbers.length && `Check these numbers, they are not in your original: ${numbers.slice(0, 8).join(', ')}${numbers.length > 8 ? '…' : ''}`,
//       all.length > MAX_WORDS && 'Your content is very long, so only its first part was used.',
//       warnings.length && FIX,
//     ].filter(Boolean);
//     return { script, message: notes.join(' ') };
//   });
// }
//
// async function openRawFile() {
//   const [f] = $('raw-file').files;
//   $('raw-file').value = '';
//   if (!f) return;
//   if (f.size > 5e6) { makeNote('This file is larger than 5 MB. Paste the part you need.'); return; }
//   const text = await f.text();
//   if (text.includes('\0') || text.startsWith('%PDF')) { makeNote('This is not a text file. Copy its text and paste it here. For a spreadsheet, save it as CSV first.'); return; }
//   $('raw').value = text;
//   makeNote(`Opened ${f.name}.`);
// }
//
// async function copyRequest() {
//   try {
//     await navigator.clipboard.writeText(`${systemPrompt()}\n\n${request()}`);
//     makeNote('Copied. Paste it into an AI chat, then paste the answer into a Blank video.');
//   } catch { makeNote('The browser blocked copying. Allow clipboard access for this page.'); }
// }
//
// ---- pronunciation ----

async function hearWord(button, text) {
  if (!text.trim()) return;
  button.disabled = true;
  $('words-note').textContent = 'Making the sound…';
  try {
    const [bytes] = await speak([text], project.sound);
    await audio.playOnce(bytes);
    $('words-note').textContent = `Voice read: ${text}`;
  } catch (e) { $('words-note').textContent = e.message; }
  button.disabled = false;
}

function addWords(entries) {
  // A single empty row is only a placeholder.
  for (const row of [...$('word-rows').children]) if ([...row.querySelectorAll('input')].every((i) => !i.value.trim())) row.remove();
  const rows = entries.map(wordRow);
  $('word-rows').append(...rows);
  saveWords();
  rows.at(-1).scrollIntoView({ block: 'nearest' });
  rows[0].querySelectorAll('input')[1].focus();
}

// Abbreviations in this video that no list covers, with a suggested spelling.
function showFound() {
  const text = scenes.flatMap((s) => spokenParts(s).map((p) => p.text)).join('\n');
  const found = unlisted(text, words);
  $('words-found').hidden = !found.length;
  $('words-found').firstElementChild.textContent = `Also in this video, not in any list: ${found.join(', ')}.`;
  $('found-add').onclick = () => addWords(found.map((word) => ({ word, say: spell(word) })));
}

function showBuiltin() {
  const own = new Set(words.map((w) => w.word.toLowerCase()));
  $('builtin-list').replaceChildren(...Object.entries(GROUPS).flatMap(([group, list]) => [
    Object.assign(document.createElement('h3'), { textContent: group }),
    ...list.map(({ word, say }) => {
      const replaced = own.has(word.toLowerCase());
      const row = Object.assign(document.createElement('div'), { className: `word builtin${replaced ? ' replaced' : ''}` });
      const cell = (textContent) => Object.assign(document.createElement('span'), { textContent });
      const listen = Object.assign(document.createElement('button'), { textContent: 'Listen', onclick: () => hearWord(listen, say) });
      const change = Object.assign(document.createElement('button'), { textContent: replaced ? 'Changed' : 'Change', disabled: replaced, onclick: () => addWords([{ word, say }]) });
      row.append(cell(word), cell(say), listen, change);
      return row;
    }),
  ]));
}

function wordRow({ word = '', say = '' } = {}) {
  const row = Object.assign(document.createElement('div'), { className: 'word' });
  const field = (value, label) => {
    const input = Object.assign(document.createElement('input'), { value, autocomplete: 'off', spellcheck: false, onchange: saveWords });
    input.setAttribute('aria-label', label);
    return input;
  };
  const button = (textContent, onclick) => Object.assign(document.createElement('button'), { textContent, onclick });
  const from = field(word, 'Word in script');
  const to = field(say, 'Say it as');
  const listen = button('Listen', () => {
    const entry = { word: from.value, say: to.value };
    hearWord(listen, respell(entry.word, [entry], readsBurmese(project.sound.voice)) || entry.say);
  });
  row.append(from, to, listen, button('Remove', () => { row.remove(); saveWords(); }));
  return row;
}

async function saveWords() {
  words = [...$('word-rows').children].map((row) => {
    const [word, say] = [...row.querySelectorAll('input')].map((i) => i.value.trim());
    return { word, say };
  }).filter((w) => w.word && w.say);
  refresh();
  showFound();
  showBuiltin();
  await store.putWords(words).catch((e) => { $('words-note').textContent = `Not saved. ${e.message}`; });
}

function openWords() {
  pause();
  $('word-rows').replaceChildren(...words.map(wordRow), ...(words.length ? [] : [wordRow()]));
  $('words-note').textContent = '';
  showFound();
  showBuiltin();
  $('words').showModal();
}

function wordsClosed() {
  audio.stop();
  if (project.sound.sync) { syncSoon(); return; }
  const old = scenes.filter((s, i) => project.takes[i]?.auto && isStale(s, project.takes[i])).length;
  if (old) notify(`${old} ${old === 1 ? 'scene needs' : 'scenes need'} a new voice. Open Sound and click “Auto voice for all scenes”.`);
}

// ---- music ----

function showSound() {
  const s = project.sound;
  $('voice-name').value = s.voice;
  $('rate').value = s.rate;
  $('pitch').value = s.pitch;
  $('music').value = s.music;
  $('volume').value = s.volume;
  $('effects').checked = s.effects;
  $('sync').checked = s.sync;
  $('beat').checked = s.beat;
  $('beat').disabled = s.music === 'none' || (s.music === 'file' && !s.clip);
  $('music-file').hidden = s.music !== 'file';
  $('music-file').firstElementChild.textContent = s.clipName || 'No file chosen.';
}

async function hearVoice() {
  pause();
  busy = true;
  controls();
  notify('Making a sample…');
  const { sound } = project;
  const burmese = readsBurmese(sound.voice);
  const sample = burmese ? 'မင်္ဂလာပါ။ Server က database ကို ဘယ်လို သုံးလဲ ကြည့်ရအောင်။' : 'Hello. Let us see how a server uses a database.';
  try {
    const [bytes] = await speak([sample], sound);
    await audio.playOnce(bytes);
    notify('');
  } catch (e) { notify(e.message); }
  busy = false;
  controls();
}

function setSound(change) {
  pause();
  Object.assign(project.sound, change);
  showSound();
  save();
  updateBeat();
  audio.loadAll(project.id, [], project.sound).catch((e) => notify(e.message));
  syncSoon();
}

// Finds the beat of the music when scenes should change on it.
async function updateBeat() {
  const p = project;
  const key = () => JSON.stringify([p.sound.beat, p.sound.music, p.sound.clip]);
  const asked = key();
  const usual = 'Scenes change with the music. With a voice, a scene can last a moment longer';
  let found = null;
  let note = p.sound.music === 'none' ? 'Choose music first' : usual;
  if (p.sound.beat) {
    try {
      found = await audio.musicBeat(p.id, p.sound);
      if (found) note = `${usual}. ${Math.round(60 / found.period)} beats a minute`;
      else if (p.sound.music === 'file' && p.sound.clip) note = 'No steady beat was found in this music, so nothing changes';
    } catch (e) { note = e.message; }
  }
  if (project !== p || key() !== asked) return;
  $('beat-note').textContent = note;
  if (JSON.stringify(found) === JSON.stringify(beat)) return;
  const i = current();
  beat = found;
  if (rec) return; // the next change uses it
  pause();
  refresh();
  if (timeline.entries[i]) seek(timeline.entries[i].start);
}

// ---- several openings ----

function showOpenings() {
  const found = openingsOf(scenes);
  $('openings').hidden = !found;
  if (!found) return;
  const button = (textContent, onclick, pressed) => {
    const b = Object.assign(document.createElement('button'), { textContent, onclick });
    if (pressed !== undefined) b.setAttribute('aria-pressed', pressed);
    return b;
  };
  const now = Math.min(project.opening, found.count - 1);
  $('openings').replaceChildren('Opening',
    ...Array.from({ length: found.count }, (_, k) => button(String(k + 1), () => { if (chooseOpening(k)) seek(timeline.entries[found.index].start + timeline.entries[found.index].dur - 0.5); }, k === now)),
    button('Export all openings', exportOpenings));
}

// Each opening has its own voice, which waits in `openTakes` while another is shown.
function chooseOpening(k) {
  const found = openingsOf(scenes);
  if (!found || rec || busy) return false;
  pause();
  const { index } = found;
  const was = Math.min(project.opening, found.count - 1);
  if (k !== was) {
    project.openTakes = { ...project.openTakes, [was]: project.takes[index] ?? null };
    project.takes[index] = project.openTakes[k] ?? null;
    project.opening = k;
    scenes = readScenes(project.text);
    save();
  }
  refresh();
  return true;
}

// One MP4 for each opening. With an auto voice in one, the others get one too.
async function exportOpenings() {
  const found = openingsOf(scenes);
  if (!found || rec || busy || abort) return;
  pause();
  clearExport();
  const { index, count } = found;
  const was = Math.min(project.opening, count - 1);
  const auto = project.takes[index]?.auto || Object.entries(project.openTakes ?? {}).some(([k, take]) => +k < count && +k !== was && take?.auto);
  const job = abort = new AbortController();
  $('export-title').textContent = 'Exporting all openings';
  $('export-note').textContent = 'Keep this tab open. Your browser may ask if it can download several files.';
  $('progress').hidden = false;
  $('progress').value = 0;
  $('result').hidden = true;
  exportButtons();
  $('export-cancel').textContent = 'Cancel';
  if (!$('exporter').open) $('exporter').showModal();
  let problem = '';
  try {
    for (let k = 0; k < count; k++) {
      chooseOpening(k);
      $('export-title').textContent = `Exporting opening ${k + 1} of ${count}`;
      const take = project.takes[index];
      if (auto && (!take || outdated(scenes[index], take))) {
        const made = await autoTake(scenes[index], { ...project.sound });
        job.signal.throwIfAborted();
        if (made) { project.takes[index] = made; refresh(); save(); }
      }
      await updateBeat();
      await audio.loadAll(project.id, timeline.entries, project.sound);
      await loadFonts(fontsIn(project.look, scenes));
      const lost = await loadPictures(project);
      if (lost.length) throw new Error(`Missing picture: ${lost.join(', ')}. Add it again, then export.`);
      job.signal.throwIfAborted();
      const { file, video } = await exportVideo({
        timeline, sound: project.sound, look: project.look, name: `${project.name} opening ${k + 1}`, signal: job.signal,
        onProgress: (p) => { $('progress').value = (k + p) / count; },
      });
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(video), download: file, textContent: `Opening ${k + 1}: ${file}` });
      const li = document.createElement('li');
      li.append(a);
      $('export-files').append(li);
      $('export-files').hidden = false;
      a.click();
    }
  } catch (e) { problem = e.name === 'AbortError' ? 'stopped' : e.message; }
  abort = null;
  chooseOpening(was);
  if (problem === 'stopped' && !$('export-files').children.length) { $('exporter').close(); return; }
  $('export-title').textContent = !problem ? `${count} videos ready` : problem === 'stopped' ? 'Export stopped' : 'Export failed';
  $('export-note').classList.toggle('bad', !!problem && problem !== 'stopped');
  $('export-note').textContent = problem && problem !== 'stopped' ? problem : 'The files are in your browser’s downloads. If one is missing, click its name before you close this window. Post them on different days and compare how long people watch.';
  $('progress').hidden = true;
  $('export-cancel').textContent = 'Close';
  exportButtons('export-post');
}

// ---- series ----

function setSeries() {
  const number = (id) => { const n = Math.floor(+$(id).value); return n >= 1 ? Math.min(9999, n) : null; };
  const n = number('series-n');
  const label = $('series-label').value.trim();
  setLook({ series: n || label ? { label, n, of: number('series-of') } : null });
}

// Copies this video as the next part. Voices are left out, as the script will change.
async function nextPart() {
  if (rec || busy) return;
  pause();
  busy = true;
  controls();
  let made = null;
  try {
    await flush();
    const from = project;
    const { series } = from.look;
    const copy = JSON.parse(JSON.stringify({ look: from.look, sound: from.sound, images: from.images, text: from.text }));
    const old = ` ${seriesText({ ...series, of: null })}`;
    copy.look.series.n = series.n + 1;
    const p = { ...blank('', copy.text), ...copy, name: `${from.name.endsWith(old) ? from.name.slice(0, -old.length) : from.name} ${seriesText({ ...copy.look.series, of: null })}` };
    const clips = new Set([...Object.values(copy.images).map((i) => i.clip), copy.look.logo?.clip, copy.sound.clip].filter(Boolean));
    for (const clip of clips) await store.putClip(p.id, clip, new Blob([await store.getClip(from.id, clip)]));
    await store.putProject(p.id, JSON.stringify(p));
    made = p.id;
  } catch (e) { notify(`The next part was not made. ${e.message}`); }
  busy = false;
  controls();
  if (!made) return;
  await openProject(made);
  await listProjects();
  notify(`${seriesText(project.look.series)} is ready. Now change the script.`);
}

// ---- export ----

let abort = null;
let ready = null; // the finished export: { video, file, print, shape }

const DRAWN = 2; // raise it when the app draws videos differently

// Changes when the exported video would look or sound different.
async function fingerprint() {
  const { text, look: { brand, logo, brandPlace, brandStyle, brandAlpha, transition, font, season, captions, loop, series, ...look }, images, takes, sound: { sync, tone, beat: onBeat, ...sound }, opening } = project;
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([DRAWN, text, look, takes, sound, ...(brand || logo || Object.keys(images).length ? [brand, logo, images, brandPlace, brandStyle, brandAlpha] : []), ...(transition !== 'rise' ? [{ transition }] : []), ...(font !== 'auto' ? [{ font }] : []), ...(season !== 'none' ? [{ season }] : []), ...(captions !== 'normal' ? [{ captions }] : []), ...(loop ? [{ loop }] : []), ...(series?.n ? [{ series }] : []), ...(onBeat ? [{ onBeat }] : []), ...(opening ? [{ opening }] : [])])));
  return [...new Uint8Array(hash)].map((n) => n.toString(16).padStart(2, '0')).join('');
}
const exportButtons = (...shown) => { for (const id of ['export-again', 'export-remove', 'export-save', 'export-cover', 'export-post', 'download']) $(id).hidden = !shown.includes(id); };

function showVideo(url, file) {
  $('progress').hidden = true;
  $('result').src = url;
  $('download').href = url;
  $('download').download = file;
  $('result').hidden = false;
  $('export-cancel').textContent = 'Close';
}

// Shows the saved video, if there is one for this shape. Otherwise exports.
async function openExport() {
  pause();
  const shape = shapeOf(project.look);
  const saved = project.saved?.[shape];
  if (!saved) return runExport();
  const url = await store.videoUrl(project.id, shape, saved.at);
  if (!url) return runExport(); // the file was removed by hand
  const same = saved.print === await fingerprint();
  $('export-title').textContent = 'Saved video';
  $('export-note').textContent = `${saved.file}, saved ${new Date(saved.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}. ${same ? 'It is up to date.' : 'The video or the app changed after that. Export again to include the changes.'}`;
  $('download').textContent = 'Download';
  showVideo(url, saved.file);
  exportButtons('export-again', 'export-remove', 'export-cover', 'export-post', 'download');
  $('exporter').showModal();
}

async function saveExport() {
  const { video, file, print, shape } = ready;
  $('export-save').disabled = true;
  $('export-save').textContent = 'Saving…';
  try {
    await store.putVideo(project.id, shape, video);
    project.saved = { ...project.saved, [shape]: { file, print, at: Date.now() } };
    await flush();
    $('export-title').textContent = 'Video saved';
    $('export-note').classList.remove('bad');
    $('export-note').textContent = 'Saved in the app. Next time, Export MP4 opens it at once.';
    $('export-save').hidden = true;
  } catch (e) {
    $('export-title').textContent = 'Not saved';
    $('export-note').classList.add('bad');
    $('export-note').textContent = e.message;
  }
  $('export-save').disabled = false;
  $('export-save').textContent = 'Save';
}

async function downloadCover() {
  const url = URL.createObjectURL(await coverOf(timeline, project.look));
  Object.assign(document.createElement('a'), { href: url, download: $('download').download.replace(/\.mp4$/, '') + '-thumbnail.jpg' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function removeExport() {
  const shape = shapeOf(project.look);
  try { await store.deleteVideo(project.id, shape); } catch (e) { $('export-note').textContent = `Not removed. ${e.message}`; return; }
  delete project.saved[shape];
  await flush();
  $('exporter').close();
  notify('Saved video removed');
}

function clearExport() {
  $('export-note').classList.remove('bad');
  const url = $('result').src;
  ready = null;
  for (const a of $('export-files').querySelectorAll('a')) URL.revokeObjectURL(a.href);
  $('export-files').replaceChildren();
  $('export-files').hidden = true;
  if (!url) return;
  $('result').pause();
  $('result').removeAttribute('src');
  $('result').load();
  $('download').removeAttribute('href');
  if (url.startsWith('blob:')) URL.revokeObjectURL(url); // frees the memory of the video
}

async function runExport() {
  pause();
  clearExport();
  const silent = timeline.entries.filter((e) => !e.take).length;
  abort = new AbortController();
  $('export-title').textContent = 'Exporting';
  $('export-note').textContent = silent ? `${silent} of ${timeline.entries.length} scenes have no voice. They will only have captions.` : 'Keep this tab open.';
  $('progress').hidden = false;
  $('progress').value = 0;
  $('result').hidden = true;
  exportButtons();
  $('export-cancel').textContent = 'Cancel';
  if (!$('exporter').open) $('exporter').showModal();
  try {
    const shape = shapeOf(project.look);
    const print = await fingerprint();
    await updateBeat();
    await audio.loadAll(project.id, timeline.entries, project.sound);
    await loadFonts(fontsIn(project.look, scenes));
    const lost = await loadPictures(project);
    if (lost.length) throw new Error(`Missing picture: ${lost.join(', ')}. Add it again, then export.`);
    const { file, video } = await exportVideo({
      timeline, sound: project.sound, look: project.look, name: project.name, signal: abort.signal,
      onProgress: (p) => { $('progress').value = p; },
    });
    ready = { video, file, print, shape };
    $('export-title').textContent = 'Video ready';
    $('export-note').textContent = `${file} is in your browser’s downloads. Save also keeps it in the app, so you can watch and download it again without exporting.`;
    $('download').textContent = 'Download again';
    showVideo(URL.createObjectURL(video), file);
    exportButtons('export-save', 'export-cover', 'export-post', 'download');
    $('download').click();
  } catch (e) {
    if (e.name === 'AbortError') { abort = null; $('exporter').close(); return; }
    $('export-title').textContent = 'Export failed';
    $('export-note').textContent = e.message;
  }
  abort = null;
  $('progress').hidden = true;
  $('export-cancel').textContent = 'Close';
}

// ---- events ----

const finder = createFinder({ area: $('text'), insert: insertInline, show: () => follow(true, true) });
const suggester = createSuggester({ area: $('text'), list: $('suggest'), ruler: $('ruler'), insert: insertInline });
for (const button of document.querySelectorAll('[data-sign]')) button.onclick = () => suggester.open(button.dataset.sign);
function typed(e) {
  if (inserting) return;
  edit($('text').value);
  finder.update();
  suggester.typed(e);
}
$('text').oninput = typed;
$('text').addEventListener('scroll', moveMark);
new ResizeObserver(() => { showSplits(); if (marked !== null) markScene(marked); }).observe($('text'));
document.addEventListener('selectionchange', () => { if (project && !$('text').disabled) follow(false); });
$('name').oninput = () => { project.name = $('name').value; save(); };
$('projects').onchange = (e) => openProject(e.target.value);
$('new').onclick = openTemplates;
$('delete-open').onclick = openDeleter;
$('delete-list').onchange = countDeleted;
$('delete-now').onclick = deleteVideos;
$('delete-cancel').onclick = () => $('deleter').close();
$('deleter').oncancel = (e) => { if (deleting) e.preventDefault(); };
// NOT IN V1: video link and raw content. Uncomment every part marked like this to bring them back.
// $('from-video').onsubmit = (e) => { e.preventDefault(); fromVideo(); };
// $('from-raw').onsubmit = (e) => { e.preventDefault(); fromRaw(); };
// $('raw-pick').onclick = () => $('raw-file').click();
// $('raw-file').onchange = openRawFile;
// for (const b of document.querySelectorAll('[data-cancel]')) b.onclick = () => work?.abort();
// $('make-copy').onclick = copyRequest;
// $('templates').onclose = () => work?.abort();
// wireTabs($('from-tabs'), showSource);
// showSource('from-link');
$('transition').onchange = (e) => { setLook({ transition: e.target.value }); showTransition(); };
$('font').onchange = (e) => setLook({ font: e.target.value });
$('captions').onchange = (e) => setLook({ captions: e.target.value });
$('loop').onchange = (e) => { pause(); setLook({ loop: e.target.checked }); if (e.target.checked && timeline.total) seek(Math.max(0, timeline.total - 0.3)); };
for (const id of ['series-label', 'series-n', 'series-of']) $(id).oninput = setSeries;
$('series-next').onclick = nextPart;
$('safe').onchange = (e) => { safe = e.target.value; draw(); };

// ---- pictures for a swipe post ----

const MOST = 20; // pictures in one Instagram post
let swipe = []; // [{ name, blob, url }]
let swiping = 0;
function clearSwipe() {
  swiping++;
  for (const { url } of swipe) URL.revokeObjectURL(url);
  swipe = [];
  $('swipe-list').replaceChildren();
  $('swipe-all').disabled = true;
  $('swipe-share').hidden = true;
}
async function openSwipe() {
  pause();
  clearSwipe();
  const mine = swiping;
  $('swipe-note').textContent = timeline.entries.length ? 'Making pictures…' : 'Write a script first.';
  $('swipe').showModal();
  if (!timeline.entries.length) return;
  try {
    await loadFonts(fontsIn(project.look, scenes));
    const lost = await loadPictures(project);
    if (lost.length) throw new Error(`Missing picture: ${lost.join(', ')}. Add it again.`);
    const blobs = await slidePictures(timeline, project.look, (n, all) => { if (mine === swiping) $('swipe-note').textContent = `Making picture ${n} of ${all}…`; });
    if (mine !== swiping) return;
    const word = project.name.normalize('NFKD').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 30) || 'post';
    swipe = blobs.map((blob, i) => ({ blob, name: `${word}-${String(i + 1).padStart(2, '0')}.jpg`, url: URL.createObjectURL(blob) }));
    $('swipe-list').append(...swipe.map(({ name, url }, i) => {
      const li = document.createElement('li');
      const a = Object.assign(document.createElement('a'), { href: url, download: name });
      a.append(Object.assign(document.createElement('img'), { src: url, alt: `Picture ${i + 1}` }));
      li.append(a);
      return li;
    }));
    $('swipe-note').textContent = `${swipe.length} ${swipe.length === 1 ? 'picture' : 'pictures'}.${swipe.length > MOST ? ` Instagram takes up to ${MOST} in one post.` : ''}`;
    $('swipe-all').disabled = false;
    $('swipe-share').hidden = !navigator.canShare?.({ files: swipeFiles() });
  } catch (e) {
    if (mine === swiping) $('swipe-note').textContent = `The pictures could not be made. ${e.message}`;
  }
}
const swipeFiles = () => swipe.map(({ name, blob }) => new File([blob], name, { type: 'image/jpeg' }));
$('swipe-open').onclick = openSwipe;
$('swipe').onclose = clearSwipe;
$('swipe-close').onclick = () => $('swipe').close();
$('swipe-share').onclick = () => navigator.share({ files: swipeFiles() }).catch((e) => { if (e.name !== 'AbortError') $('swipe-note').textContent = `Sharing did not work. ${e.message}`; });
$('swipe-all').onclick = async () => {
  const [{ name }] = swipe;
  const files = await Promise.all(swipe.map(async (s) => ({ name: s.name, bytes: new Uint8Array(await s.blob.arrayBuffer()) })));
  const url = URL.createObjectURL(zip(files));
  Object.assign(document.createElement('a'), { href: url, download: name.replace(/-\d+\.jpg$/, '.zip') }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};

// ---- text of the post ----

function showPost(name) {
  for (const b of $('post-apps').children) b.setAttribute('aria-pressed', b.value === name);
  $('post-text').value = postText(scenes, project.look, name);
  $('post-note').textContent = '';
}
$('post-apps').append(...Object.entries(POST_APPS).map(([value, textContent]) => Object.assign(document.createElement('button'), { value, textContent, onclick: () => showPost(value) })));
$('post-open').onclick = $('export-post').onclick = () => { pause(); showPost(Object.keys(POST_APPS)[0]); $('post').showModal(); };
$('post-close').onclick = () => $('post').close();
$('post-copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('post-text').value); $('post-note').textContent = 'Copied. Paste it when you post the video.'; } catch {
    $('post-text').select();
    $('post-note').textContent = 'Press Ctrl+C to copy the selected text.';
  }
};
$('season').onchange = (e) => setLook({ season: e.target.value });
$('season-colors').onclick = () => setLook({ theme: SEASONS[project.look.season].theme, background: null });
$('transition-play').onclick = () => showTransition();
$('pattern').onchange = (e) => setLook({ pattern: e.target.value });
$('place').onchange = (e) => setLook({ place: e.target.value });
$('style').onchange = (e) => setLook({ style: e.target.value });
$('background').oninput = (e) => setLook({ background: e.target.value });
Object.assign($('code-size'), CODE_SIZE);
$('code-size').oninput = (e) => setCodeSize(+e.target.value);
$('code-size-reset').onclick = () => setCodeSize(null);
$('background-reset').onclick = () => setLook({ background: null });
wireTabs(document.querySelector('#side .tabs'), showTab);
$('play').onclick = () => (clock ? pause() : play());
$('seek').oninput = () => { pause(); seek(+$('seek').value); };
$('record').onclick = toggleRecord;
$('step').onclick = nextStep;
$('upload').onclick = () => $('file').click();
$('file').onchange = async () => {
  const [f] = $('file').files;
  $('file').value = '';
  if (f) { pause(); await storeTake(current(), f, []); }
};
$('auto').onclick = () => {
  const t = project.takes[current()];
  if (t && !t.auto && !confirm('Replace your own recording of this scene with an automatic voice?')) return;
  makeVoices([current()]);
};
$('words-open').onclick = openWords;
$('words-close').onclick = () => $('words').close();
$('words').onclose = wordsClosed;
$('word-add').onclick = () => { const row = wordRow(); $('word-rows').append(row); row.querySelector('input').focus(); };
$('auto-all').onclick = autoAll;
$('voice-name').onchange = (e) => setSound({ voice: e.target.value });
$('pitch').onchange = (e) => setSound({ pitch: e.target.value });
$('voice-listen').onclick = hearVoice;
$('rate').onchange = (e) => setSound({ rate: e.target.value });
$('music').onchange = (e) => setSound({ music: e.target.value });
$('volume').onchange = (e) => setSound({ volume: +e.target.value });
$('beat').onchange = (e) => setSound({ beat: e.target.checked });
$('sync').onchange = (e) => setSound({ sync: e.target.checked });
$('effects').onchange = (e) => setSound({ effects: e.target.checked });
$('music-pick').onclick = () => $('music-input').click();
$('music-input').onchange = async () => {
  const [f] = $('music-input').files;
  $('music-input').value = '';
  if (!f) return;
  try { setSound({ clip: (await storeClip(f)).clip, clipName: f.name }); } catch (e) { notify(e.message); }
};
$('scene-seconds').onchange = (e) => setTime(e.target.value.trim() ? Math.round(+e.target.value * 10) / 10 : null);
$('scene-seconds').onkeydown = (e) => { if (e.key === 'Enter') e.target.blur(); };
$('scene-time-reset').onclick = () => setTime(null);
$('tone-color').replaceChildren(...Object.entries(VOICE_COLORS).map(([value, { name }]) => new Option(name, value)));
Object.assign($('tone-pitch'), TONE);
$('tone-color').onchange = (e) => setTone({ color: e.target.value });
$('tone-pitch').oninput = (e) => { $('tone-now').textContent = toneText(+e.target.value); };
$('tone-pitch').onchange = (e) => setTone({ pitch: +e.target.value });
$('tone-listen').onclick = hearTone;
$('tone-reset').onclick = () => setTone(null);
$('tone-all').onclick = toneForAll;
$('drop').onclick = () => { pause(); project.takes[current()] = null; refresh(); save(); };
$('watch-open').onclick = () => { pause(); showHelp($('watch')); };
// It is loaded once, and opens again where someone stopped reading. A hidden page forgets
// how far it was scrolled, so help/docs.js keeps that in `readTo`.
const manual = $('manual').querySelector('iframe');
$('docs-open').onclick = () => {
  pause();
  if (!manual.src) manual.src = '/help/docs.html';
  $('manual').showModal();
  // The page can scroll once it has its size again, which takes a moment.
  const { readTo } = manual.contentWindow;
  const back = (tries) => {
    manual.contentWindow.scrollTo(0, readTo);
    if (tries && Math.abs(manual.contentWindow.scrollY - readTo) > 2) requestAnimationFrame(() => back(tries - 1));
  };
  if (readTo) back(30);
};
$('manual-close').onclick = () => $('manual').close();
// Esc inside the page of the documentation.
addEventListener('message', (e) => { if (e.origin === location.origin && e.data === 'close-documentation') $('manual').close(); });
$('watch-close').onclick = () => $('watch').close();
$('watch').onclose = () => $('watch').querySelector('video').pause();
$('export').onclick = openExport;
$('export-cancel').onclick = () => (abort ? abort.abort() : $('exporter').close());
$('exporter').oncancel = (e) => { if (abort) { e.preventDefault(); abort.abort(); } };
$('exporter').onclose = clearExport;
$('export-again').onclick = runExport;
$('export-save').onclick = saveExport;
$('export-cover').onclick = downloadCover;
$('export-remove').onclick = removeExport;
$('pictures-open').onclick = openPictures;
$('pictures-close').onclick = () => $('pictures').close();
$('picture-recap').onclick = () => { $('pictures').close(); insertPictures(Object.keys(project.images).filter((name) => !scenes.some((s) => usedPictures(s).includes(name)))); };
$('picture-style').append(...['carousel', 'grid', 'gallery', ...Object.keys(PICTURE_MODES)].filter((mode, i, all) => all.indexOf(mode) === i && mode !== 'compare')
  .map((mode) => Object.assign(document.createElement('option'), { value: mode, textContent: `${mode[0].toUpperCase()}${mode.slice(1).replace('-', ' ')}`, title: PICTURE_MODES[mode] })));
$('picture-insert').onclick = () => { $('pictures').close(); insertPictures(Object.keys(project.images), $('picture-style').value); };
$('picture-add').onclick = () => $('picture-file').click();
$('picture-file').onchange = async (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  if (files.length) { await addPictures(files); showPictures(); }
};
$('logo-pick').onclick = () => $('logo-file').click();
$('logo-file').onchange = (e) => { const [file] = e.target.files; e.target.value = ''; if (file) pickLogo(file); };
$('logo-drop').onclick = () => setLook({ logo: null });
$('script').addEventListener('dragover', (e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); $('script').classList.add('dropping'); } });
$('script').addEventListener('dragleave', (e) => { if (!$('script').contains(e.relatedTarget)) $('script').classList.remove('dropping'); });
$('script').addEventListener('drop', (e) => { $('script').classList.remove('dropping'); if (e.dataTransfer.types.includes('Files')) takePictures(e, picturesIn(e.dataTransfer)); });
// Text that is copied from Word also has a picture of itself: then the text is wanted.
$('text').addEventListener('paste', (e) => { const files = picturesIn(e.clipboardData); if (files.length && !e.clipboardData.types.includes('text/plain')) takePictures(e, files); });
$('help').onclick = () => openGuide();
$('business').onclick = () => openGuide('Business');
$('brand-place').append(...Object.entries(BRAND_PLACES).map(([id, name]) => new Option(name, id)));
$('brand-style').append(...Object.entries(BRAND_STYLES).map(([id, { name }]) => new Option(name, id)));
Object.assign($('brand-alpha'), BRAND_ALPHA);
$('brand-place').onchange = () => setLook({ brandPlace: $('brand-place').value });
$('brand-style').onchange = () => setLook({ brandStyle: $('brand-style').value, brandAlpha: null }); // each style has its own strength
// Moving it asks for a watermark, so the normal style becomes one.
$('brand-alpha').oninput = () => setLook({ brandAlpha: +$('brand-alpha').value, ...(brandOf(project.look).style === 'solid' && { brandStyle: 'watermark' }) });
$('brand').oninput = () => setLook({ brand: $('brand').value.trim() });
$('icons-open').onclick = () => openGuide('Icons');
$('copy-ai').onclick = () => copyText(instructions(), 'Copied. Paste it into an AI chat and add your topic at the end.');
$('guide-close').onclick = () => $('guide').close();
for (const b of document.querySelectorAll('[data-snippet]')) {
  b.onclick = () => insertBlock(SNIPPETS[b.dataset.snippet]);
}

addEventListener('keydown', (e) => {
  // The browser's own search cannot replace, and does not show the scene.
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && !rec && !document.querySelector('dialog[open]')
    && (e.code === 'KeyF' || (e.code === 'KeyH' && e.ctrlKey))) {
    e.preventDefault();
    finder.open(e.code === 'KeyH' ? 'replace-text' : 'find-text');
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (rec) {
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) nextStep(); }
    else if (e.code === 'KeyR' && !e.repeat) toggleRecord();
    return;
  }
  if (e.target.closest('input, textarea, select')) return;
  // R also works just after a click on a scene. Space presses the button that has the focus.
  if (e.code === 'KeyR') { if (!e.repeat) toggleRecord(); }
  else if (e.code === 'Space' && !e.target.closest('button, a')) { e.preventDefault(); clock ? pause() : play(); }
});
addEventListener('pagehide', () => { if (saveTimer) flush(); });

// ---- start ----

for (const [label, voices] of Object.entries(VOICES)) {
  const group = Object.assign(document.createElement('optgroup'), { label });
  group.append(...Object.entries(voices).map(([value, name]) => new Option(name, value)));
  $('voice-name').append(group);
}
const names = (list) => Object.fromEntries(Object.entries(list).map(([k, item]) => [k, item.name]));
// NOT IN V1: add ['video-length', names(LENGTHS)], ['raw-amount', names(AMOUNTS)], ['raw-language', names(LANGUAGES)] to this list.
$('season').append(new Option(SEASONS.none.name, 'none'), ...Object.entries(SEASON_GROUPS).map(([group, label]) => {
  const part = Object.assign(document.createElement('optgroup'), { label });
  part.append(...Object.entries(SEASONS).filter(([, s]) => s.group === group).map(([id, s]) => new Option(s.name, id)));
  return part;
}));
for (const [id, options] of [['rate', RATES], ['pitch', PITCHES], ['pattern', PATTERNS], ['place', PLACES], ['style', Object.fromEntries(Object.entries(STYLES).map(([k, s]) => [k, s.name]))], ['music', MUSIC], ['captions', CAPTIONS], ['transition', names(TRANSITIONS)], ['font', { auto: 'Automatic (from the style)', ...names(FONTS) }]]) {
  for (const [value, label] of Object.entries(options)) $(id).append(new Option(label, value));
}
const samples = ['400 20px "Plex Sans"', '600 20px "Plex Sans"', '700 20px "Plex Sans"', '400 20px "Plex Mono"', '600 20px "Plex Mono"'];
await Promise.all([
  ...samples.map((f) => document.fonts.load(f, 'A')),
  ...[400, 600, 700].map((w) => document.fonts.load(`${w} 20px "Noto My"`, 'က')),
  document.fonts.load('600 20px "Noto IPA"', 'əθ'),
]);
clearTextCache();

$('shapes').append(...Object.entries(SHAPES).map(([value, { name, ratio }]) => Object.assign(document.createElement('button'), { value, textContent: `${name} ${ratio}`, onclick: () => setLook({ shape: value }) })));
$('themes').append(...Object.entries(THEMES).map(themeButton));
showTab('tab-scenes');
words = await store.getWords();
// Says at once what is missing, not only after the work is done.
async function showProblems() {
  const problems = await store.problems();
  $('missing').hidden = !problems.length;
  $('missing').replaceChildren(...problems.map((textContent) => Object.assign(document.createElement('p'), { textContent })));
}
showProblems().catch(() => {});
addEventListener('focus', () => showProblems().catch(() => {}));
if (!await openLast()) showHelp($('watch')); // a new user starts with the tutorial
