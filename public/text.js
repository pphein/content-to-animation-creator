// Mixed Burmese/English text layout for canvas.
// Burmese has no spaces between words, so line breaks come from Intl.Segmenter.

import { ICONS } from './icons.js';
import { silent } from './animal-sounds.js';
import { COLORS, markup, runs, isPicture, pictures } from './markup.js';

// "Noto IPA" has the letters of phonetics, as in /θriː/.
export const SANS = '"Plex Sans", "Noto IPA", "Noto My", sans-serif';
export const MONO = '"Plex Mono", "Noto IPA", "Noto My", monospace';

// The font of texts that do not ask for one. render.js sets it for each scene and
// block, and gets the one before back.
let base = SANS;
export const baseFont = () => base;
export function setFont(family) {
  const before = base;
  base = family ?? SANS;
  return before;
}

const words = new Intl.Segmenter('my', { granularity: 'word' });
const graphemes = new Intl.Segmenter('my', { granularity: 'grapheme' });
const measurer = (globalThis.OffscreenCanvas ? new OffscreenCanvas(8, 8) : null)?.getContext('2d');
const cache = new Map();

export const clearTextCache = () => cache.clear();

export function measure(text, font) {
  measurer.font = font;
  return measurer.measureText(text).width;
}

export const splitGraphemes = (s) => [...graphemes.segment(s)].map((g) => g.segment);

// Where a word that is too long for a line can be broken: between letters, and
// in Burmese only between syllables. A syllable starts with a consonant that has
// no asat and no letter stacked on it.
const SYLLABLE = /^[\u1000-\u102a\u103f-\u1049\u104e](?!\u1037?\u103a|\u103a|\u1039)/;
export function breakable(word) {
  const out = [];
  for (const g of splitGraphemes(word)) {
    if (out.length && /^[\u1000-\u109f]/.test(g) && (!SYLLABLE.test(g) || out.at(-1).endsWith('\u1039')) && /[\u1000-\u109f]$/.test(out.at(-1))) out[out.length - 1] += g;
    else out.push(g);
  }
  return out;
}

export const fontFor = (style, size, weight, family = base) =>
  style === 'code' ? `400 ${Math.round(size * 0.9)}px ${MONO}` : `${style === 'bold' || style === 'mark' || COLORS.includes(style) ? 700 : weight} ${size}px ${family}`;

const CLOSING = /^[။၊,.!?;:)\]}”’%…]+$/;
const ASCII = /^[\x21-\x7e]+$/;

// Unbreakable pieces: words, with punctuation kept on the word it belongs to.
function tokens(text) {
  const out = [];
  for (const run of runs(text)) {
    if (run.style === 'icon') { out.push(run); continue; }
    let fresh = true;
    for (const { segment } of words.segment(run.text)) {
      const prev = out.at(-1);
      const glue = prev && prev.style !== 'icon' && !/\s$/.test(prev.text) && prev.style === run.style && !fresh
        && (CLOSING.test(segment) || /[([{“‘]$/.test(prev.text) || (ASCII.test(segment) && ASCII.test(prev.text)));
      if (glue) prev.text += segment;
      else out.push({ text: segment, style: run.style });
      fresh = false;
    }
  }
  return out;
}

export function layout(text, { size, weight = 400, maxWidth, family = base }) {
  const key = `${family}|${size}|${weight}|${maxWidth}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const widthOf = (t) => (t.style === 'icon' ? size * 1.12 : measure(t.text, fontFor(t.style, size, weight, family)));
  const lines = [];
  let line = [];
  let width = 0;
  const push = () => {
    while (line.length && !line.at(-1).text.trim()) width -= line.pop().w;
    // Joining neighbours lets the browser shape each run as a whole.
    const joined = [];
    for (const t of line) {
      const prev = joined.at(-1);
      if (prev && prev.style === t.style && t.style !== 'icon') prev.text += t.text;
      else joined.push({ text: t.text, style: t.style });
    }
    let x = 0;
    for (const r of joined) {
      r.x = x;
      r.w = widthOf(r);
      x += r.w;
    }
    if (joined.length) lines.push({ runs: joined, width: x });
    line = [];
    width = 0;
  };
  const add = (t) => {
    if (!t.text.trim() && !line.length) return;
    t.w = widthOf(t);
    if (width + t.w > maxWidth && line.length && t.text.trim()) {
      // Burmese puts spaces between phrases. Breaking there reads better than
      // breaking inside a phrase, unless it would leave the line too short.
      const space = line.findLastIndex((k) => !k.text.trim());
      const tail = space > 0 ? line.slice(space + 1) : [];
      const w = tail.reduce((a, k) => a + k.w, 0);
      const keep = tail.length && w < maxWidth * 0.55 && w + t.w <= maxWidth;
      if (keep) line.length = space;
      push();
      if (keep) { line = tail; width = w; }
    }
    if (t.w > maxWidth && t.style !== 'icon' && [...t.text].length > 1) {
      let part = '';
      for (const g of breakable(t.text)) {
        if (part && measure(part + g, fontFor(t.style, size, weight, family)) > maxWidth) {
          line.push({ text: part, style: t.style, w: 0 });
          push();
          part = '';
        }
        part += g;
      }
      t = { text: part, style: t.style, w: measure(part, fontFor(t.style, size, weight, family)) };
    }
    line.push(t);
    width += t.w;
  };
  tokens(text).forEach(add);
  push();

  const leading = /[\u1000-\u109f]/.test(text) ? 1.62 : 1.3; // room for stacked Burmese marks
  const result = { lines, size, weight, family, lineHeight: size * leading, width: Math.max(0, ...lines.map((l) => l.width)) };
  result.height = lines.length * result.lineHeight;
  if (cache.size > 3000) cache.clear();
  cache.set(key, result);
  return result;
}

// Largest size at which the text fits the box.
export function fit(text, { max, min, maxWidth, maxHeight = Infinity, maxLines = Infinity, weight, family }) {
  let l;
  // There is always a layout, also when little room makes `max` smaller than `min`.
  for (let size = Math.max(max, min); size >= min; size -= 2) {
    l = layout(text, { size, weight, maxWidth, family });
    if (l.height <= maxHeight && l.lines.length <= maxLines) return l;
  }
  return l;
}

// `c` is the palette. Without it, all text uses `color`, as on an accent fill.
export function drawText(ctx, l, x, y, { color, bold = color, chip, align = 'left', maxWidth = 0, c }) {
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  const plate = (left, r, base, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    // Burmese marks reach further above and below the line than Latin letters.
    const [up, down] = /[\u1000-\u109f]/.test(r.text) ? [1.02, 0.52] : [0.92, 0.32];
    ctx.roundRect(left + r.x - 6, base - l.size * up, r.w + 12, l.size * (up + down), 8);
    ctx.fill();
  };
  l.lines.forEach((line, i) => {
    const left = align === 'center' ? x + (maxWidth - line.width) / 2 : x;
    const base = y + i * l.lineHeight + l.lineHeight / 2 + l.size * 0.34;
    for (const r of line.runs) {
      if (r.style === 'icon') {
        drawIcon(ctx, r.text, left + r.x + l.size * 0.03, base - l.size * 0.87, l.size * 1.06, bold);
        continue;
      }
      if (r.style === 'code' && chip) plate(left, r, base, chip);
      if (r.style === 'mark' && c) plate(left, r, base, c.accent);
      ctx.font = fontFor(r.style, l.size, l.weight, l.family);
      ctx.fillStyle = r.style === 'bold' ? bold : r.style === 'mark' && c ? c.onAccent : c?.tones[r.style] ?? color;
      ctx.fillText(r.text, left + r.x, base);
    }
  });
}

// The words of a plain text, with punctuation kept on the word before it.
export function wordsOf(text) {
  const out = [];
  for (const { segment } of words.segment(text)) {
    if (!segment.trim()) continue;
    if (out.length && CLOSING.test(segment)) out[out.length - 1] += segment;
    else out.push(segment);
  }
  return out;
}

// Text whose words light up while they are read. `pace` has [letters before the
// word, seconds] for each word, and `t` counts from the start of the text.
export function drawSpoken(ctx, l, x, y, o, pace, t) {
  const now = pace.findLastIndex(([, at]) => t >= at);
  const from = now < 0 ? 0 : pace[now][0];
  const to = now < 0 ? 0 : pace[now + 1]?.[0] ?? Infinity;
  const [read, word] = [[], []]; // the places of the words
  let n = 0;
  l.lines.forEach((line, i) => {
    const left = o.align === 'center' ? x + (o.maxWidth - line.width) / 2 : x;
    for (const r of line.runs) {
      if (r.style === 'icon') { if (n < to) read.push([left + r.x, i, r.w]); continue; }
      const font = fontFor(r.style, l.size, l.weight, l.family);
      let before = '';
      for (const { segment } of words.segment(r.text)) {
        const a = before ? measure(before, font) : 0;
        before += segment;
        if (segment.trim() && n < to) (n >= from ? word : read).push([left + r.x + a, i, measure(before, font) - a]);
        n += segment.replace(/\s/g, '').length;
      }
    }
  });
  const inside = (places, options) => {
    if (!places.length) return;
    ctx.save();
    ctx.beginPath();
    for (const [px, i, w] of places) ctx.rect(px - 1, y + i * l.lineHeight - 2, w + 2, l.lineHeight + 4);
    ctx.clip();
    drawText(ctx, l, x, y, options);
    ctx.restore();
  };
  // Only the word that is read now has the accent color, not the bold ones too.
  const calm = { ...o, bold: o.color };
  ctx.save();
  ctx.globalAlpha *= 0.5;
  drawText(ctx, l, x, y, calm);
  ctx.restore();
  inside(read, calm);
  inside(word, { ...o, color: o.bold });
}

// Text that is written by a pen. `p` goes from 0 (nothing) to 1 (all of it).
export function drawWritten(ctx, l, x, y, o, p) {
  if (p >= 1) { drawText(ctx, l, x, y, o); return; }
  let left = Math.max(0, p) * l.lines.reduce((sum, line) => sum + line.width, 0);
  for (const [i, line] of l.lines.entries()) {
    if (left <= 0) return;
    const from = o.align === 'center' ? x + (o.maxWidth - line.width) / 2 : x;
    const top = y + i * l.lineHeight;
    const one = { ...l, lines: [line] };
    const flat = { ...o, align: 'left' };
    if (left >= line.width) drawText(ctx, one, from, top, flat);
    else {
      ctx.save();
      ctx.beginPath();
      ctx.rect(from - 20, top - l.lineHeight, left + 20, l.lineHeight * 3); // marks reach above and below the line
      ctx.clip();
      drawText(ctx, one, from, top, flat);
      ctx.restore();
      // The point of the pen moves up and down with the letters.
      const size = Math.min(90, l.size * 1.15);
      const tip = top + l.lineHeight * 0.62 + Math.sin(left * 0.16) * l.size * 0.16;
      drawIcon(ctx, 'pencil', from + left - size * 0.16, tip - size * 0.84, size, o.bold ?? o.color);
    }
    left -= line.width;
  }
}
// How long it takes to write a text by hand, in seconds.
export const writingTime = (l) => Math.min(2.6, Math.max(0.5, l.lines.reduce((sum, line) => sum + line.width, 0) / l.size / 9));

const outlines = new Map();
export function drawIcon(ctx, icon, x, y, size, color) {
  const name = silent(icon);
  if (isPicture(name)) { pictures.draw(ctx, name.replace(/-pic$/, ''), x + size / 2, y + size / 2, size * 1.12); return; }
  if (!outlines.has(name)) outlines.set(name, new Path2D(ICONS[name]));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.1;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.setLineDash([]);
  ctx.stroke(outlines.get(name));
  ctx.restore();
}

export const sentences = (text) => text.split(/(?<=။)\s*|(?<=[.!?])\s+/).filter((s) => s.trim());

// Splits speech into screen-sized pieces, preferring sentence ends. Always measured
// in the usual font, so the pieces and their times do not change with the font.
export function chunk(text, { size, weight, maxWidth, maxLines }) {
  const out = [];
  for (const s of sentences(text)) {
    const prev = out.at(-1);
    if (prev && [...prev].length < 24 && layout(`${prev} ${s}`, { size, weight, maxWidth, family: SANS }).lines.length <= maxLines) {
      out[out.length - 1] = `${prev} ${s}`;
      continue;
    }
    const { lines } = layout(s, { size, weight, maxWidth, family: SANS });
    const parts = Math.ceil(lines.length / maxLines);
    const per = Math.ceil(lines.length / parts);
    for (let i = 0; i < lines.length; i += per) {
      out.push(lines.slice(i, i + per).map((l) => l.runs.map(markup).join('').trim()).join(' '));
    }
  }
  return out;
}
