// The test page of the web version: pick or write a script, make the MP4 in the browser.
import * as audio from './audio.js';
import { SHAPES } from './look.js';
import { parse } from './parser.js';
import { DEFAULTS, MUSIC } from './sound.js';
import { VOICES, sourceOf, synthesize } from './speech.js';
import { TEMPLATES } from './templates.js';
import { clearTextCache } from './text.js';
import { fontsIn, loadFonts } from './fonts.js';
import { buildTimeline } from './timeline.js';
import { check, makeVideo } from './encode.js';
import { isCode, savedCode, useCode } from './code.js';

const $ = (id) => document.getElementById(id);
const seconds = (from) => (performance.now() - from) / 1000;
const report = { page: 'pilot 1', browser: navigator.userAgent, cores: navigator.hardwareConcurrency, memory: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'unknown' };
let look = {};
let stop = null; // set while a video is made
const takes = new Map(); // voices that were made, so a second try is quicker

function showReport(more) {
  Object.assign(report, more);
  $('report').value = Object.entries(report).map(([k, v]) => `${k}: ${v}`).join('\n');
}

async function showSupport() {
  const { video, audio: sound } = await check();
  const line = (name, good, text) => [Object.assign(document.createElement('dt'), { textContent: name }), Object.assign(document.createElement('dd'), { textContent: text, className: good ? 'good' : 'bad' })];
  $('can').replaceChildren(...line('Video (H.264)', video, video ? 'Yes' : 'No. Try a new version of Chrome or Edge.'), ...line('Sound (AAC)', true, sound === 'built in' ? 'Yes' : 'Yes, with our add-on'));
  $('form').disabled = !video;
  $('make').textContent = 'Make the video';
  showReport({ 'H.264 video': video ? 'yes' : 'NO', 'AAC sound': sound });
}

function useTemplate() {
  const t = TEMPLATES.find(({ name }) => name === $('template').value);
  $('text').value = t.text;
  look = t.look;
}

// The voice of every scene. Says which scene is being made.
async function makeVoices(scenes, sound) {
  const out = [];
  for (const [i, scene] of scenes.entries()) {
    stop.signal.throwIfAborted();
    $('step').textContent = `Making voice ${i + 1} of ${scenes.length}…`;
    $('progress').value = i / scenes.length;
    const key = `${sound.voice}|${sourceOf(scene, [], sound.voice)}`;
    if (!takes.has(key)) {
      const made = await synthesize(scene, sound, [], audio.decode);
      if (!made) { out.push(null); continue; }
      const buffer = new AudioBuffer({ length: made.samples.length, sampleRate: made.sampleRate });
      buffer.copyToChannel(made.samples, 0);
      const clip = crypto.randomUUID();
      audio.remember(clip, buffer);
      takes.set(key, { clip, duration: buffer.duration, cues: made.cues, marks: made.marks, speechEnd: made.speechEnd, auto: true });
    }
    out.push(takes.get(key));
  }
  return out;
}

async function make() {
  const scenes = parse($('text').value);
  $('problem').hidden = true;
  if (!scenes.length) return fail('Write a script first, or pick a template.');
  const talk = $('talk').checked;
  if (talk) {
    const code = $('code').value.trim();
    if (!isCode(code)) { $('code').focus(); return fail('Enter the pilot code for the auto voice, or turn the auto voice off.'); }
    useCode(code);
  }
  stop = new AbortController();
  busy(true);
  let awake; // keeps the screen of a phone on
  const start = performance.now();
  try {
    awake = await navigator.wakeLock?.request('screen').catch(() => null);
    const sound = { ...DEFAULTS, voice: $('voice').value, music: $('music').value };
    const voices = talk ? await makeVoices(scenes, sound) : [];
    const voiceTime = seconds(start);
    $('step').textContent = 'Preparing the sound…';
    $('progress').value = 0;
    const timeline = buildTimeline(scenes, voices);
    await audio.loadAll('', timeline.entries, sound);
    await loadFonts(fontsIn(look, scenes));
    const from = performance.now();
    const name = (scenes[0].heading || 'video').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'video';
    const video = await makeVideo({
      timeline, sound, look: { ...look, shape: $('shape').value }, name, signal: stop.signal,
      onProgress: (p) => { $('progress').value = p; $('step').textContent = `Making the video: ${Math.round(p * 100)}%`; },
    });
    const took = seconds(from);
    URL.revokeObjectURL($('result').src);
    $('result').src = $('download').href = URL.createObjectURL(video);
    $('download').download = `${name}.mp4`;
    $('done').hidden = false;
    $('done').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    showReport({ result: 'OK', shape: $('shape').value, 'video length': `${timeline.total.toFixed(1)} s`, 'time to make': `${took.toFixed(1)} s`, size: `${(video.size / 1e6).toFixed(1)} MB`, voice: talk ? `${$('voice').value}, ${voiceTime.toFixed(1)} s` : 'off' });
  } catch (e) {
    if (e.name !== 'AbortError') {
      fail(e.message);
      showReport({ result: `FAILED: ${e.name}: ${e.message}` });
    }
  }
  awake?.release();
  stop = null;
  busy(false);
}

function fail(text) {
  $('problem').textContent = text;
  $('problem').hidden = false;
}

function busy(on) {
  $('form').disabled = on;
  $('stop').hidden = $('working').hidden = !on;
}

const fill = (id, options) => $(id).append(...Object.entries(options).map(([value, label]) => new Option(label, value)));
fill('shape', Object.fromEntries(Object.entries(SHAPES).map(([id, { name, ratio }]) => [id, `${name} ${ratio}`])));
fill('music', Object.fromEntries(Object.entries(MUSIC).filter(([id]) => id !== 'file')));
$('music').value = DEFAULTS.music;
for (const [group, voices] of Object.entries(VOICES)) {
  const box = Object.assign(document.createElement('optgroup'), { label: group });
  box.append(...Object.entries(voices).map(([value, label]) => new Option(label, value)));
  $('voice').append(box);
}
for (const [group, list] of Object.entries(Object.groupBy(TEMPLATES, (t) => t.group))) {
  const box = Object.assign(document.createElement('optgroup'), { label: group });
  box.append(...list.map((t) => new Option(t.name, t.name)));
  $('template').append(box);
}
$('template').value = 'How a website opens';
useTemplate();
$('template').onchange = useTemplate;
$('talk').onchange = () => { $('voice-box').hidden = !$('talk').checked; };
if (savedCode()) {
  $('code').value = savedCode();
  $('talk').checked = true;
  $('voice-box').hidden = false;
}
$('make').onclick = make;
$('stop').onclick = () => stop?.abort();
$('copy').onclick = async () => {
  await navigator.clipboard.writeText($('report').value).catch(() => { $('report').select(); document.execCommand('copy'); });
  $('copy').textContent = 'Copied';
  setTimeout(() => { $('copy').textContent = 'Copy'; }, 2000);
};
addEventListener('beforeunload', (e) => { if (stop) e.preventDefault(); });

showReport({});
await Promise.all([
  ...['400', '600', '700'].flatMap((w) => [document.fonts.load(`${w} 20px "Plex Sans"`, 'A'), document.fonts.load(`${w} 20px "Noto My"`, 'က')]),
  ...['400', '600'].map((w) => document.fonts.load(`${w} 20px "Plex Mono"`, 'A')),
]);
clearTextCache();
await showSupport().catch((e) => fail(`This page did not start: ${e.message}. Reload it, or try another browser.`));
