// Decides when every scene starts and when each step inside it appears.
import { plain, visualsOf } from './parser.js';
import { AT_ONCE, TEACHING } from './business.js';
import { startsShown, talkChunks, captionChunks, partStarts, partSteps, stepsOf, waitsOf } from './render.js';
import { secondsOf } from './lesson.js';
import { TOGETHER } from './pictures.js';
import { spokenParts } from './speech.js';
import { wordsOf } from './text.js';
import { nearBeat, nextBeat } from './beat.js';
import { soundLength, soundOf, soundsIn } from './animal-sounds.js';

export const LEAD = 0.25; // silence before the voice starts
const TAIL = 0.5;

export function stepCount(scene) {
  if (scene.visual.type === 'talk') return Math.max(0, talkChunks(scene).length - 1);
  return stepsOf(scene.visual);
}

export function estimate(scene) {
  const { said } = scene.visual;
  const text = scene.visual.type === 'group' ? spokenParts(scene).map((p) => p.text).join(' ')
    : plain([scene.narration, ...(said ?? []).map((s) => s.text)].join(' '));
  const burmese = (text.match(/[\u1000-\u109f]/g) ?? []).length;
  const speech = burmese / 15 + (text.length - burmese) / 14;
  if (said) return Math.max(3, speech + said.length * 0.9);
  const reading = visualsOf(scene).reduce((sum, v) => sum + (v.type === 'motion' ? v.items.reduce((all, m) => all + secondsOf(m), 0) : v.type === 'code' ? v.lines.length * 0.45 // long code scrolls
    : TEACHING.includes(v.type) ? 1.4 + v.items.length * (2.4 + (v.repeat ?? 0))
    : v.type === 'testimonial' ? 2 + plain(v.quote ?? '').length / 14 : AT_ONCE.includes(v.type) ? (v.type === 'cta' || v.type === 'offer' ? 4.5 : 5.5) : v.type === 'picture' ? (TOGETHER.includes(v.mode) && v.mode !== 'polaroid' ? 2.5 + v.items.length * 1.2 : Math.max(1.6, v.items.length) * 2.5) : 0), 0);
  if (scene.visual.type === 'hook') return Math.max(2.4, speech, stepCount(scene) * 1.1 + 1); // a hook is quick
  return Math.max(3, speech, reading, stepCount(scene) * 1.6 + (['poll', 'challenge', 'blank'].includes(scene.visual.type) ? 2.6 : 1.2));
}

// Start time of each chunk. Automatic voices supply exact sentence times
// (marks); other recordings are divided by text length.
const weightTimes = (chunks, dur, marks) => {
  const len = chunks.map((c) => plain(c).replace(/\s/g, '').length);
  const total = len.reduce((a, b) => a + b, 0) || 1;
  let sum = 0;
  return len.map((l) => { const t = marks?.length ? timeAt(marks, sum) : (sum / total) * dur; sum += l; return t; });
};

// When each word of the chunks is read: [letters before it, seconds after its chunk starts].
function paces(chunks, times, dur, marks) {
  const words = chunks.map((text) => wordsOf(plain(text)));
  const all = weightTimes(words.flat(), dur, marks);
  let k = 0;
  return words.map((list, i) => {
    let n = 0;
    return list.map((word) => { const at = [n, Math.max(0, all[k++] - times[i])]; n += word.replace(/\s/g, '').length; return at; });
  });
}

function timeAt(marks, chars) {
  // The last mark at a position is where the next sentence starts.
  const k = marks.findLastIndex((m) => m[0] <= chars);
  const [c0, t0] = marks[Math.max(0, k)];
  const next = marks[k + 1];
  return next && next[0] > c0 ? t0 + ((chars - c0) / (next[0] - c0)) * (next[1] - t0) : t0;
}

// Steps of a group that were not marked are spread between the ones that were.
// `known` can have gaps: the auto voice only knows when something is read.
function spread(known, n, voice) {
  const cues = Array.from({ length: n }, (_, i) => known[i] ?? null);
  cues[0] ??= 0;
  for (let i = 0; i < n; i++) {
    if (cues[i] !== null) continue;
    let j = i;
    while (j < n && cues[j] === null) j++;
    const from = cues[i - 1];
    const to = Math.max(from, j < n ? cues[j] : voice - 0.6);
    for (let k = i; k < j; k++) cues[k] = from + ((to - from) * (k - i + 1)) / (j - i + 1);
  }
  return cues;
}

// Without a voice that knows better, a group moves on by the length of its texts.
function groupTimes(scene, voice) {
  const said = spokenParts(scene).map((p) => ({ step: p.step, size: p.silent ? 0 : plain(p.text).length + 3 }));
  const all = said.reduce((sum, p) => sum + p.size, 0) || 1;
  const known = [];
  let at = 0;
  for (const { step, size } of said) {
    if (step >= 0) known[step] ??= (at / all) * voice;
    at += size;
  }
  return known;
}

// `scene.time` is the length someone chose with @time. A voice is never cut off:
// the scene waits after it, or lasts longer than the chosen time.
export function entry(scene, take, start = 0) {
  // The auto voice has the pauses of @wait in it. In a recording the speaker decides.
  const waits = take && !take.auto ? [] : waitsOf(scene.visual);
  const pause = take ? 0 : waits.reduce((sum, [, s]) => sum + s, 0);
  let voice = take?.duration ?? (scene.time ? Math.max(1, scene.time - LEAD - TAIL - pause) : estimate(scene));
  const n = stepCount(scene);
  let cues = (take?.cues ?? []).slice(0, n);
  // The question is read before its answers, and a comment before its reply.
  if (['group', 'poll', 'quiz', 'comment', 'chat', 'ask', 'blank', 'spin', 'challenge'].includes(scene.visual.type) || waits.length) {
    cues = spread(cues.length ? cues : groupTimes(scene, voice), n, voice);
  } else if (!cues.length && scene.visual.type === 'talk') {
    cues = weightTimes(talkChunks(scene), voice, take?.marks).slice(1);
  } else if (!cues.length && scene.visual.type === 'dialogue') {
    // Each line gets time for its length, after the script. Short ones get a moment more.
    const size = [scene.narration, ...scene.visual.said.map((s) => s.text)].map((s, i) => plain(s).length + (i ? 13 : 0));
    const all = size.reduce((a, b) => a + b, 0);
    cues = size.map((_, i) => (size.slice(0, i).reduce((a, b) => a + b, 0) / all) * voice).slice(1);
  } else if (!cues.length && scene.visual.type === 'picture') {
    // The first picture is a step without a cue, and is shown as long as the others.
    cues = Array.from({ length: n }, (_, i) => (voice * (i + 1)) / (n + 1));
  } else if (cues.length < n) {
    // Steps not marked while recording are spread over the time that is left.
    const marked = cues.length > 0;
    const from = marked ? cues.at(-1) : 0;
    const missing = n - cues.length;
    const gap = Math.max(0, voice - from - 0.6) / (missing + (marked ? 1 : 0));
    for (let i = 0; i < missing; i++) cues.push(from + gap * (marked ? i + 1 : i));
  }
  const captions = scene.visual.type === 'talk' ? [] : captionChunks(scene);
  let times = weightTimes(captions, voice, take?.marks);
  const pace = paces(captions, times, voice, take?.marks);
  const talk = scene.visual.type === 'talk' ? talkChunks(scene) : [];
  const talkPace = paces(talk, weightTimes(talk, voice, take?.marks), voice, take?.marks);
  if (pause) {
    // Everything after a pause is later by that time, the captions too.
    const before = cues;
    const later = (is) => waits.reduce((sum, w) => sum + (is(w[0]) ? w[1] : 0), 0);
    cues = before.map((at, k) => at + later((step) => step <= k));
    times = times.map((at) => at + later((step) => step < n && at >= before[step] - 0.3));
    voice = Math.max(voice + pause, cues.at(-1) + 1);
  }
  // Your own words in a drawing are all seen once, unless you chose the length.
  const seen = scene.time || (take && !take.auto) ? 0 : ownEnds(scene.visual).reduce((most, [step, s]) => Math.max(most, (cues[step] ?? 0) + s + LEAD + 0.3), 0);
  const e = {
    scene, take, start, voice,
    dur: Math.max(LEAD + voice + TAIL, scene.time ?? 0, seen),
    cues: cues.map((c) => c + LEAD),
    captions: captions.map((text, i) => ({ text, at: times[i] + LEAD, pace: pace[i] })),
    pace: talkPace,
    captionsEnd: (take?.speechEnd ?? (scene.visual.type === 'dialogue' ? cues[0] - 0.2 : Infinity)) + LEAD + 0.2, // list items are read after the script
  };
  // The last animal is heard to the end.
  for (const { name, at } of animalsIn(e)) e.dur = Math.max(e.dur, at + soundLength(name) + 0.1);
  return e;
}

// The animals that make a sound in a scene, and when they appear: [{ name, at }].
export function animalsIn(e) {
  const { scene, cues } = e;
  const out = new Map();
  const add = (names, at) => { for (const name of names) if (!out.has(`${name} ${at}`)) out.set(`${name} ${at}`, { name, at }); };
  // A heading can stay for several scenes. It is new only in the first one.
  if (e.before?.scene.heading !== scene.heading) add(soundsIn(scene.heading), LEAD);
  if (scene.visual.type === 'talk') talkChunks(scene).forEach((text, i) => add(soundsIn(text), i ? cues[i - 1] ?? LEAD : LEAD));
  else for (const { text, at } of e.captions) add(soundsIn(text), at);
  const starts = scene.visual.type === 'group' ? partStarts(scene.visual) : [startsShown(scene.visual) ? -1 : 0];
  visualsOf(scene).forEach((v, i) => {
    if (v.type === 'code') return;
    const when = (step) => (starts[i] + step < 0 ? LEAD : cues[Math.min(starts[i] + step, cues.length - 1)] ?? LEAD);
    for (const [key, value] of Object.entries(v)) {
      if (key === 'nodes') value.forEach((n) => add(soundsIn(n.label), when(Math.max(0, v.edges.findIndex((x) => x.from === n.id || x.to === n.id)))));
      else if (['items', 'rows', 'edges', 'said', 'states'].includes(key) && Array.isArray(value)) value.forEach((x, k) => add([...(v.type === 'motion' && x.sound ? [soundOf(x.name)] : []), ...soundsIn(x)], when(k)));
      else if (key !== 'warnings') add(soundsIn(value), when(0));
    }
  });
  return [...out.values()];
}

// [step, seconds it needs] of the drawings with own words, also in a group.
function ownEnds(v) {
  if (v.type === 'group') { const first = partStarts(v); return v.parts.flatMap((part, i) => ownEnds(part).map(([k, s]) => [first[i] + k, s])); }
  return v.type === 'motion' ? v.items.flatMap((m, i) => (secondsOf(m) ? [[i, secondsOf(m)]] : [])) : [];
}

// Lets a scene end on a beat of the music, a moment later than before. Without a
// voice its steps are on beats too. With one they stay with the words.
function onBeat(e, beat) {
  e.dur = nextBeat(beat, e.start + e.dur - 0.05) - e.start;
  if (e.take) return;
  let last = 0;
  e.cues = e.cues.map((at) => {
    const moved = nearBeat(beat, e.start + at) - e.start;
    last = at > 0.4 && moved > last + 0.2 && moved < e.dur - 0.4 ? moved : Math.max(at, last);
    return last;
  });
}

// `beat` is the beat of the music (see beat.js), or nothing.
export function buildTimeline(scenes, takes, beat) {
  let start = 0;
  const entries = scenes.map((s, i) => {
    const e = entry(s, takes[i], start);
    if (beat) onBeat(e, beat);
    start += e.dur;
    return e;
  });
  // Neighbours, for the transitions between them.
  entries.forEach((e, i) => { e.before = entries[i - 1]; e.after = entries[i + 1]; });
  // The first frame is what people see before they press play, so it is not empty.
  if (entries.length) { entries[0].opening = true; entries.at(-1).loop = entries[0]; } // `loop`: for videos that start again
  return { entries, total: start };
}

export function sceneAt({ entries }, t) {
  let i = entries.findIndex((e) => t < e.start + e.dur);
  if (i < 0) i = entries.length - 1;
  return i;
}
