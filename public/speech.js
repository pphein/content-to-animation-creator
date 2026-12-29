// Builds one voice clip per scene from online speech, one sentence at a time,
// so the exact time of every sentence and every list item is known.
import { saidOf, secondsOf } from './lesson.js';
import { FOOTBALL_BLOCKS, footballFirst } from './football.js';
import { AT_ONCE, BUSINESS, TEACHING, businessTexts } from './business.js';
import { plain } from './parser.js';
import { partSteps, startsShown } from './render.js';
import { TOGETHER } from './pictures.js';
import { sentences } from './text.js';
import { respell } from './words.js';
import { ABBREVIATIONS } from './abbreviations.js';

// The second group was tested with Burmese sentences. Other multilingual voices
// often stall or return nothing, so they are not offered.
export const VOICES = {
  'Burmese': {
    'my-MM-NilarNeural': 'Nilar (female)',
    'my-MM-ThihaNeural': 'Thiha (male)',
  },
  'Burmese and English': {
    'en-US-AvaMultilingualNeural': 'Ava (female)',
    'en-US-EmmaMultilingualNeural': 'Emma (female)',
    'en-US-BrianMultilingualNeural': 'Brian (male)',
  },
  'English only': {
    'en-US-JennyNeural': 'Jenny (US, female)',
    'en-GB-SoniaNeural': 'Sonia (UK, female)',
    'en-US-AndrewNeural': 'Andrew (US, male)',
    'en-US-GuyNeural': 'Guy (US, male)',
    'en-GB-RyanNeural': 'Ryan (UK, male)',
  },
};
export const isVoice = (voice) => Object.values(VOICES).some((group) => voice in group);
export const readsBurmese = (voice) => !(voice in VOICES['English only']);
export const PITCHES = { '-20Hz': 'Lower', '+0Hz': 'Normal', '+20Hz': 'Higher' };
export const RATES = { '-15%': 'Slow', '+0%': 'Normal', '+15%': 'Fast' };

const GAP = 0.22; // pause between sentences, in seconds

// A character speaks with a voice of the narrator's language. There are few
// voices, so pitch and speed tell the characters apart.
export function castVoice({ female, pitch, rate }, sound) {
  const group = Object.entries(Object.values(VOICES).find((g) => sound.voice in g));
  const fits = group.filter(([, name]) => /female/.test(name) === female).map(([id]) => id);
  const signed = (a, b, max, unit) => { const n = Math.max(-max, Math.min(max, parseInt(a ?? 0, 10) + b)); return `${n < 0 ? '' : '+'}${n}${unit}`; };
  return { voice: fits.find((id) => id !== sound.voice) ?? fits[0], pitch: signed(sound.pitch, pitch, 90, 'Hz'), rate: signed(sound.rate, rate, 50, '%') };
}

// Text of a language lesson. The Burmese voices read English like Burmese, so an
// English voice of the same kind reads it, a little slower. Other voices know English.
export function lessonVoice(sound) {
  if (!sound.voice.startsWith('my-')) return null;
  const female = /female/.test(VOICES.Burmese[sound.voice] ?? '');
  const rate = Math.max(-50, parseInt(sound.rate ?? 0, 10) - 8);
  return { voice: female ? 'en-US-JennyNeural' : 'en-US-AndrewNeural', pitch: sound.pitch ?? '+0Hz', rate: `${rate < 0 ? '' : '+'}${rate}%` };
}
const isEnglish = (text) => /[a-z]/i.test(text) && !/[\u1000-\u109f]/.test(text);
// The voice of one part, or null for the narrator.
function voiceOf({ speaker, english }, sound) {
  const lesson = english ? lessonVoice(sound) : null;
  return speaker ? castVoice(speaker, lesson ?? sound) : lesson;
}

// A word, phrases or a mistake: first the English, then the explanation.
function lesson(v) {
  const part = (text, step) => ({ text: plain(text), step, ...(isEnglish(plain(text)) && { english: true }) });
  return v.items.flatMap((item, i) => [
    part(item.label, i),
    ...(v.repeat ? [{ text: '', wait: v.repeat, silent: true }] : []),
    ...(item.value ? [part(item.value)] : []),
  ]);
}

// What gets said: the script, then list items and quotes. A scene without a
// script reads its heading and its on-screen text. `step` reveals that step.
// In a group, each block follows the script that was written before it.
export function spokenParts({ heading, visual: v, narration }) {
  const say = (text) => sentences(plain(text)).map((t) => ({ text: t, script: true }));
  const title = !narration && heading && v.type !== 'dialogue' ? [{ text: plain(heading) }] : [];
  if (v.type !== 'group') return [...(narration ? [] : title), ...paused(v, narration ? say(narration) : [], shownParts(v, !narration), 0)];
  const parts = title;
  let first = 0; // the first step of the block
  for (const part of v.parts) {
    const script = part.say ? say(part.say) : [];
    // The block appears when its script starts. A dialogue waits for its first line.
    if (script.length && part.type !== 'dialogue') script[0].step = first;
    // An array has one step more in a group: its first line.
    const own = shownParts(part, !narration).map((p) => ({ ...p, step: p.step >= -1 ? p.step + first + (startsShown(part) ? 1 : 0) : first }));
    parts.push(...paused(part, script, own, first));
    first += partSteps(part);
  }
  if (v.rest) parts.push(...say(v.rest));
  return parts;
}

// Puts the pauses of a block (@wait) before the words of their step: `wait` seconds.
// A step without words gets a part of its own, which is silent.
function paused(v, script, own, first) {
  if (!v.waits) return [...script, ...own];
  if (v.waitSaid && script.length) delete script[0].step; // the block appears after these words
  const parts = [...script, ...own];
  const silent = [];
  for (const [k, wait] of Object.entries(v.waits)) {
    const step = +k < partSteps(v) ? first + +k : undefined; // undefined: after the last one
    const at = step !== undefined && parts.find((p) => p.step === step);
    if (at) at.wait = wait;
    else {
      // In front of the words of a later step, if there are any.
      const later = step === undefined ? -1 : parts.findIndex((p) => p.step > step);
      const part = { text: '', wait, silent: true, ...(step !== undefined && { step }) };
      if (later < 0) silent.push(part); else parts.splice(later, 0, part);
    }
  }
  return [...parts, ...silent];
}

// What is read of a picture. `all`: there is no script, so read what can be read.
function shownParts(v, all) {
  if (v.view) return [];
  const steps = (items, first = 0) => items.map((text, i) => ({ text: plain(text), step: i + first }));
  if (v.type === 'bullets') return steps(v.items);
  if (v.type === 'dialogue') return v.said.map((s, step) => ({ text: plain(s.text), step, speaker: v.cast[s.who], ...(v.english && isEnglish(plain(s.text)) && { english: true }) }));
  if (TEACHING.includes(v.type)) return lesson(v);
  if (v.type === 'quote') return [{ text: plain(v.text) }];
  if (v.type === 'testimonial') return businessTexts(v).map((text) => ({ text: plain(text) }));
  if (!all) return [];
  if (AT_ONCE.includes(v.type)) return businessTexts(v).map((text) => ({ text: plain(text) }));
  // A photo in a chat is seen for a moment, also without words.
  if (v.type === 'chat') return steps(businessTexts(v)).map((p) => (v.items[p.step].photo === undefined ? p : { ...p, least: 1.6 }));
  if (BUSINESS.includes(v.type)) return [...(FOOTBALL_BLOCKS.includes(v.type) ? footballFirst(v).map((text) => ({ text: plain(text) })) : []), ...(v.question ? [{ text: plain(v.question) }] : []), ...(v.type === 'challenge' && v.title ? [{ text: plain(v.title) }] : []), ...steps(businessTexts(v)), ...((v.type === 'poll' || v.type === 'blank' || v.type === 'challenge') && v.note ? [{ text: plain(v.note) }] : [])];
  if (v.type === 'table') return steps(v.rows.map((r) => r.join('၊ ')));
  if (v.type === 'motion') {
    return v.items.flatMap((m, step) => {
      const label = { text: plain(m.label) };
      if (!m.own) return [{ ...label, step, ...(m.lasts && { least: secondsOf(m) }) }];
      // "flashcard: orange = လိမ္မော်သီး": each word is read when its card is seen.
      const own = saidOf(m).filter((p) => p.text).map((p) => ({ ...p, ...(isEnglish(p.text) && { english: true }) }));
      return [{ text: '', step }, ...own, { ...label, least: secondsOf(m) }];
    });
  }
  if (v.type === 'picture') return steps(v.items.map((i) => i.label), -1).map((p) => ({ ...p, least: TOGETHER.includes(v.mode) && v.mode !== 'polaroid' ? 1 : 2 })); // seconds, also without a caption
  if (v.type === 'array') return steps(v.states.map((s) => s.note), -1);
  if (v.type === 'flow' || v.type === 'sequence') {
    const name = new Map(v.nodes.map((n) => [n.id, n.label]));
    return steps(v.edges.map((e) => e.label || `${name.get(e.from)}, ${name.get(e.to)}`));
  }
  return [];
}

// English voices already know the usual abbreviations, so only the native
// Burmese voices use the built-in list.
export function pronounce(text, words, voice) {
  const burmese = readsBurmese(voice);
  // A tag is read by its name: "<h1>" is "h1". An entry for "<h1>" itself wins.
  const named = respell(text, words.filter((w) => w.word.includes('<')), burmese)
    .replace(/<\/?(\p{L}[\p{L}\p{M}\p{N} _+#.-]*)>/gu, ' $1 ') // <first name>
    .replace(/<[!/]?([a-z][\w-]*)[^<>]*>/gi, ' $1 ').replace(/ {2,}/g, ' ').trim();
  return respell(named, words, burmese, voice.startsWith('my-') ? ABBREVIATIONS : []);
}

// Whether there is anything to read in a scene.
export const hasWords = (scene, words, voice) => spokenParts(scene).some((p) => /[\p{L}\p{N}]/u.test(pronounce(p.text, words, voice)));

// The exact words sent to the voice. A clip is out of date when this changes.
export const sourceOf = (scene, words, voice) => spokenParts(scene).map((p) => {
  const pause = p.wait ? `[wait ${p.wait}] ` : '';
  const own = voiceOf(p, { voice });
  if (!own) return pause + pronounce(p.text, words, voice);
  return `${pause}${own.voice} ${own.pitch} ${own.rate}: ${pronounce(p.text, words, own.voice)}`;
}).join('\n');

// A text is a string, or { text, voice, rate, pitch } for another voice.
export async function speak(texts, { voice, rate, pitch }) {
  const res = await fetch('/api/speak', { method: 'POST', body: JSON.stringify({ voice, rate, pitch, texts }) });
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()).map((b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer);
}

export async function synthesize(scene, sound, words, decode) {
  // `text` is what captions show. What the voice reads can be spelled differently.
  const texts = [];
  const parts = spokenParts(scene).map((p) => {
    const own = voiceOf(p, sound);
    const text = pronounce(p.text, words, own?.voice ?? sound.voice);
    if (!/[\p{L}\p{N}]/u.test(text)) return p;
    return { ...p, sound: texts.push(own ? { text, ...own } : text) - 1 };
  });
  if (!texts.length) return null;
  const sounds = await speak(texts, sound);

  const pieces = [];
  const cues = [];
  const marks = []; // [characters spoken so far, time], for captions
  let at = 0;
  let from = 0; // when the step started
  let chars = 0;
  let speechEnd = null;
  let sampleRate = 48000;
  for (const part of parts) {
    at += part.wait ?? 0;
    if (part.step !== undefined) from = at;
    if (part.after) at = Math.max(at, from + part.after);
    if (part.step >= 0) cues[part.step] ??= at;
    if (part.script) marks.push([chars, at]);
    if (part.sound >= 0) {
      const bytes = sounds[part.sound];
      if (bytes.byteLength) {
        const buffer = await decode(bytes.slice(0));
        sampleRate = buffer.sampleRate;
        const data = trim(buffer.getChannelData(0), sampleRate);
        pieces.push({ at, data });
        at += data.length / sampleRate;
        if (part.script) { chars += count(part.text); marks.push([chars, at]); speechEnd = at; }
        at += GAP;
      }
    } else if (part.script) chars += count(part.text);
    if (part.least) at = Math.max(at, from + part.least);
  }
  if (!pieces.length) return null;
  const last = pieces.at(-1);
  const end = parts.at(-1);
  if (end.silent && end.step !== undefined) at += 1.2; // time to see what appeared last
  const quiet = end.least || end.silent ? Math.ceil(at * sampleRate) : 0; // the last picture is seen long enough
  const samples = new Float32Array(Math.max(quiet, Math.ceil(last.at * sampleRate) + last.data.length + 1));
  for (const p of pieces) samples.set(p.data, Math.round(p.at * sampleRate));
  return { samples, sampleRate, cues, marks, speechEnd };
}

export const count = (text) => text.replace(/\s/g, '').length;

// The service pads every sentence with silence.
function trim(data, rate) {
  let a = 0;
  let b = data.length - 1;
  while (a < b && Math.abs(data[a]) < 0.006) a++;
  while (b > a && Math.abs(data[b]) < 0.006) b--;
  return data.slice(Math.max(0, a - rate * 0.03), Math.min(data.length, b + rate * 0.08));
}
