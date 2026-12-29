// Moving drawings for teaching English, and what people do in a lesson. Same
// rules as motion.js. `own` is what someone wrote for the drawing, read by lesson.js.
import { INK, WHITE, human, withBright } from './motion-bright.js';
import { curve } from './motion-figure.js';
import { usual } from './lesson.js';
import { toneIn } from './look.js';
import { TAU, arrow, at, box, clamp, dot, during, faded, line, mixPoint, shape, smooth, tick, wave, words } from './motion-parts.js';
import { drawThing } from './motion-things.js';

const hand = (ctx, c, x, y, r = 10) => dot(ctx, x, y, r, c.skin);
const pop = (p) => smooth(p) * (1 + 0.18 * Math.sin(clamp(p) * Math.PI));
// Parts have different colors, or all the one that was chosen.
const rowColor = (c, i) => c.tone ?? c.tones[ROW[i % ROW.length]];
const ROW = ['blue', 'red', 'green', 'orange', 'purple', 'pink'];

const wide = (ctx, text, size, family) => { ctx.font = `700 ${size}px ${family}`; return ctx.measureText(text).width; };
// The largest size, up to `size`, at which the text is not wider than `max`.
const sized = (ctx, text, size, max, family) => { const w = wide(ctx, text, size, family); return w > max ? (size * max) / w : size; };
const put = (ctx, text, x, y, size, max, color, family) => words(ctx, text, x, y, sized(ctx, text, size, max, family), color, family);

// Puts pieces of these widths in rows. Gives [{ x, row }] and the number of rows.
function rowsOf(widths, max, gap) {
  const rows = [[]];
  let w = 0;
  widths.forEach((q, i) => { if (rows.at(-1).length && w + q > max) { rows.push([]); w = 0; } rows.at(-1).push(i); w += q + gap; });
  const places = [];
  rows.forEach((list, row) => { let x = -(list.reduce((sum, i) => sum + widths[i], 0) + gap * (list.length - 1)) / 2; for (const i of list) { places[i] = { x: x + widths[i] / 2, row }; x += widths[i] + gap; } });
  return { places, rows: rows.length };
}
// Text in up to `most` lines around the middle y.
function para(ctx, text, y, size, max, most, color, family) {
  const list = text.split(/\s+/);
  for (let s = size; ; s -= 1) {
    const { places, rows } = rowsOf(list.map((w) => wide(ctx, w, s, family)), max, s * 0.28);
    if ((rows > most || (rows > 1 && rows * s * 1.3 > 36 + most * 2) || list.some((w) => wide(ctx, w, s, family) > max)) && s > 9) continue;
    for (let r = 0; r < rows; r++) words(ctx, list.filter((_, i) => places[i].row === r).join(' '), 0, y + (r - (rows - 1) / 2) * s * 1.3 + s * 0.35, s, color, family);
    return;
  }
}
// A card with a word on it.
function tile(ctx, x, y, w, h, text, size, c, family, color = c.accent, full = false) {
  box(ctx, x - w / 2, y - h / 2, w, h, 8, color);
  if (!full) box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5, c.panel);
  words(ctx, text, x, y + size * 0.35, size, full ? c.bg : c.text, family);
}
// Which turn it is, and how many seconds of it are over. `end` fades a turn out.
function turnOf(own, t) {
  const k = Math.floor(t / own.each) % own.turns;
  const loop = t % own.each;
  return { k, loop, end: smooth((own.each - loop) / 0.25) };
}
// Small dots show which one of several it is.
function pips(ctx, own, k, y, c) { if (own.turns > 1 && own.turns < 13) for (let i = 0; i < own.turns; i++) dot(ctx, (i - (own.turns - 1) / 2) * 13, y, i === k ? 4.5 : 3, i === k ? c.accent : c.line); }

const TIMES = { past: ['orange', -56], present: ['green', 0], future: ['blue', 56] };
// How wide and high a mouth is open for a sound.
function mouth(sound) {
  const s = sound[0];
  if (/[mpb]/.test(s)) return [34, -1, 0];
  if (/[fv]/.test(s)) return [32, 4, 0];
  if (/[θð]/.test(s)) return [36, 9, 1];
  if (/[uʊwɔoʃʒr]/.test(s) || /^(tʃ|dʒ)/.test(sound)) return [17, 19, 0];
  if (/[iɪjszeɛ]/.test(s)) return [44, 12, 0];
  if (/[æaɑʌɒ]/.test(s)) return [34, 30, 0];
  return [29, 14, /[ltdn]/.test(s) ? 1 : 0];
}
const SUN = '#F9B115'; // yellow text colors are brown on a light theme
const OPPOSITES = {
  hot: (ctx, t, c) => warmth(ctx, t, c, c.tones.red, 1), cold: (ctx, t, c) => warmth(ctx, t, c, c.tones.blue, 0.2),
  big: (ctx, t, c) => round(ctx, t, c, 38), small: (ctx, t, c) => round(ctx, t, c, 14),
  day(ctx, t, c) { dot(ctx, 0, -14, 20, SUN); for (let i = 0; i < 8; i++) { const a = t * 0.6 + (i * TAU) / 8; line(ctx, [[Math.cos(a) * 28, -14 + Math.sin(a) * 28], [Math.cos(a) * 36, -14 + Math.sin(a) * 36]], 6, SUN); } },
  night(ctx, t, c) { dot(ctx, 0, -14, 28, c.tones.blue); dot(ctx, 12, -24, 25, c.bg); for (const [x, y] of [[28, -44], [32, 8], [8, -20]]) dot(ctx, x, y, 3 + wave(t, 1, x / 50), c.tones.yellow); },
  tall: (ctx, t, c) => person(ctx, c, 1), short: (ctx, t, c) => person(ctx, c, 0.55),
  happy: (ctx, t, c) => mood(ctx, c, 1), sad: (ctx, t, c) => mood(ctx, c, -1),
  up: (ctx, t, c) => pointer(ctx, t, c, -1), down: (ctx, t, c) => pointer(ctx, t, c, 1),
  full: (ctx, t, c) => cup(ctx, t, c, 0.85), empty: (ctx, t, c) => cup(ctx, t, c, 0),
};
function warmth(ctx, t, c, color, full) { line(ctx, [[0, -62], [0, 26]], 24, c.text); dot(ctx, 0, 32, 21, c.text); line(ctx, [[0, -62], [0, 26]], 13, c.panel); dot(ctx, 0, 32, 15, color); line(ctx, [[0, 26], [0, 22 - 78 * full * smooth(t / 0.8)]], 13, color); }
function round(ctx, t, c, r) { const y = 38 - r + wave(t, 1.2) * 2; dot(ctx, 0, y, r, c.accent); dot(ctx, -r * 0.3, y - r * 0.3, r * 0.2, c.bg); }
function person(ctx, c, s) { at(ctx, 0, 50, s, () => { dot(ctx, 0, -92, 17, c.hot); box(ctx, -19, -70, 38, 44, [14, 14, 4, 4], c.accent); for (const k of [-1, 1]) line(ctx, [[k * 10, -24], [k * 10, -4]], 12, c.text); }); }
function mood(ctx, c, s) { dot(ctx, 0, -8, 37, s > 0 ? SUN : '#5BB3FA'); for (const k of [-1, 1]) dot(ctx, k * 13, -17, 4.5, INK); if (s > 0) curve(ctx, 0, -4, 18, 0.35, Math.PI - 0.35, 5, INK); else curve(ctx, 0, 20, 18, Math.PI + 0.5, TAU - 0.5, 5, INK); }
function pointer(ctx, t, c, s) { const y = -8 + s * wave(t, 1) * 6; line(ctx, [[0, y - s * 38], [0, y + s * 34]], 14, s < 0 ? c.tones.green : c.tones.red); arrow(ctx, 0, y + s * 38, (s * Math.PI) / 2, 32, 14, s < 0 ? c.tones.green : c.tones.red); }
function cup(ctx, t, c, full) { const h = 84 * full * smooth(t / 0.8); if (h) box(ctx, -25, 42 - h, 50, h, [0, 0, 6, 6], c.tones.blue); line(ctx, [[-29, -56], [-29, 45], [29, 45], [29, -56]], 7, c.text); }

const draw = {
  sentence(ctx, t, c, family, own) {
    // The parts come one after another and make a sentence.
    const { loop, end } = turnOf(own, t);
    const roles = own.parts.some((p) => p.role);
    const names = [...new Set(own.parts.map((p) => p.role).filter(Boolean))];
    // One row when the letters stay large enough for it, else more rows.
    const row = (s) => own.parts.reduce((sum, p) => sum + Math.max(wide(ctx, p.text, s, family) + s * 0.75, wide(ctx, p.role, s * 0.6, family)), 0) + 5 * own.parts.length;
    let [size, place] = [Math.min(26, Math.max(17, Math.floor((26 * 184) / row(26))))];
    if (row(size) > 190) size = 26;
    const high = (s) => s * 2 + (roles ? s * 1.05 : 0) + 6;
    for (; ; size -= 1) {
      place = rowsOf(own.parts.map((p) => Math.max(wide(ctx, p.text, size, family) + size * 0.75, wide(ctx, p.role, size * 0.6, family))), 184, 5);
      if (size <= 9 || (place.rows * high(size) <= 156 && own.parts.every((p) => wide(ctx, p.text, size, family) + size * 0.75 <= 184))) break;
    }
    const top = -4 - (place.rows * high(size)) / 2;
    own.parts.forEach(({ text, role, color: chosen }, i) => {
      const p = smooth((loop - 0.2 - i * 0.6) / 0.45);
      const color = chosen ? toneIn(c, chosen) : rowColor(c, (role ? names.indexOf(role) : i));
      const y = top + place.places[i].row * high(size) + size - 40 * (1 - p);
      faded(ctx, p * end, () => {
        tile(ctx, place.places[i].x, y, wide(ctx, text, size, family) + size * 0.75, size * 2, text, size, c, family, color, true);
        if (role) words(ctx, role, place.places[i].x, y + size * 1.75, size * 0.62, c.text, family);
      });
    });
    const done = loop - 0.4 - own.parts.length * 0.6;
    const low = top + place.rows * high(size) + 6;
    faded(ctx, smooth(done / 0.3) * end, () => line(ctx, [[-80, low], [-80 + 160 * smooth(done / 0.6), low]], 6, c.accent));
  },

  tenses(ctx, t, c, family, own) {
    if (own.words) {
      // The same verb in the past, now and in the future.
      const turn = (t / 1.6) % 3;
      const now = Math.floor(turn);
      const p = smooth((turn - now) / 0.25);
      line(ctx, [[-90, 26], [84, 26]], 7, c.line); arrow(ctx, 92, 26, 0, 15, 7, c.line);
      const size = Math.min(...own.words.map((w) => sized(ctx, w, 18, 48, family)));
      own.words.forEach((word, i) => {
        const [x, color] = [-62 + i * 62, c.tone ?? c.tones[['orange', 'green', 'blue'][i]]];
        const on = i === now ? p : i === (now + 2) % 3 ? 1 - p : 0;
        dot(ctx, x, 26, 9 + 5 * on, color);
        words(ctx, ['past', 'now', 'future'][i], x, 62, 17, c.text, family);
        const s = size + (sized(ctx, word, 24, 60, family) - size) * on;
        tile(ctx, x, -24 - 10 * on, wide(ctx, word, s, family) + 12, 34 + 8 * on, word, s, c, family, color, on > 0.5);
      });
      return;
    }
    // One tense on a line of time: a dot for a moment, a wave for something that goes
    // on, and a line from earlier for the perfect.
    const { k, loop, end } = turnOf(own, t);
    const { time, aspect, sentence } = own.types[k];
    const [tone, x] = TIMES[time];
    const color = c.tone ?? c.tones[tone];
    const p = smooth((loop - 0.4) / 0.8);
    line(ctx, [[-92, 10], [86, 10]], 6, c.line); arrow(ctx, 93, 10, 0, 13, 6, c.line);
    for (const [name, [, at0]] of Object.entries(TIMES)) { line(ctx, [[at0, 4], [at0, 16]], 5, c.line); words(ctx, name === 'present' ? 'now' : name, at0, 36, 14, name === time ? color : c.text, family); }
    faded(ctx, smooth(loop / 0.25) * end, () => {
      put(ctx, `${time} ${aspect}`, 0, -66, 23, 186, color, family);
      const [from, to] = aspect === 'perfect' || aspect === 'perfect continuous' ? [x - 34, x] : [x - 26, x + 26];
      if (aspect.includes('continuous')) line(ctx, Array.from({ length: 1 + Math.round(30 * p) }, (_, i) => [from + ((to - from) * i) / 30, -14 + Math.sin(i * 0.95 + loop * 5) * 6]), 6, color);
      else if (aspect === 'perfect') line(ctx, [[from, -14], [from + (to - from) * p, -14]], 6, color);
      if (aspect === 'perfect') dot(ctx, from, -14, 8 * smooth((loop - 0.3) / 0.2), color);
      if (aspect.startsWith('perfect')) line(ctx, [[x, -28], [x, -28 + 28 * smooth((loop - 1.1) / 0.2)]], 6, color);
      // What is always so happens again and again.
      if (aspect === 'simple') for (const q of time === 'present' ? [-26, -13, 0, 13, 26] : [0]) dot(ctx, x + q, -14, (time === 'present' ? 5.5 : 11) * pop((loop - 0.4 - (q + 26) * 0.012) / 0.3), color);
      const show = smooth((loop - 0.9) / 0.35);
      faded(ctx, show, () => { box(ctx, -92, 48 + 8 * (1 - show), 184, 40, 8, color); para(ctx, sentence, 68 + 8 * (1 - show), 20, 172, 2, c.bg, family); });
    });
  },

  pronunciation(ctx, t, c, family, own) {
    // A mouth makes the shape of each sound, and the sound lights up.
    const { k, loop, end } = turnOf(own, t);
    const { sounds, word } = own.list[k];
    const run = (loop - 0.3) / Math.max(0.3, (own.each - 1) / sounds.length);
    const i = Math.min(sounds.length - 1, Math.max(0, Math.floor(run)));
    const talking = run > 0 && run < sounds.length;
    const p = smooth((run - i) / 0.3);
    const now = mouth(sounds[i].sound);
    const before = i ? mouth(sounds[i - 1].sound) : [30, -1, 0];
    const rest = smooth((run - sounds.length) / 0.4);
    const [w, h, tongue] = now.map((v, q) => { const x = before[q] + (v - before[q]) * p; return x + ([32, -1, 0][q] - x) * rest; });
    const y = 10;
    const inside = Math.max(0, h + 1);
    ctx.fillStyle = c.tones.red; ctx.beginPath(); ctx.ellipse(-34, y, w + 11, inside + 11, 0, 0, TAU); ctx.fill();
    if (inside < 2) line(ctx, [[-34 - w, y], [-34 + w, y]], 4, c.bg);
    else {
      ctx.save(); ctx.beginPath(); ctx.ellipse(-34, y, w, inside, 0, 0, TAU); ctx.clip();
      box(ctx, -34 - w, y - inside, w * 2, inside * 2, 0, c.bg);
      box(ctx, -34 - w, y - inside - 6, w * 2, 6 + inside * 0.45, 3, c.text);
      ctx.fillStyle = c.tones.pink; ctx.beginPath(); ctx.ellipse(-34, y + inside * (0.8 - 0.75 * tongue), w * 0.6, inside * 0.5 + 3, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    if (talking) for (const n of [0, 1, 2]) { const q = (loop / 1.1 + n / 3) % 1; faded(ctx, Math.sin(q * Math.PI) * 0.9, () => curve(ctx, -16, y, 42 + q * 32, -0.6, 0.6, 5, c.accent)); }
    faded(ctx, smooth(loop / 0.2) * end, () => {
      const parts = ['/', ...sounds.map((s) => s.text), '/'];
      const size = sized(ctx, parts.join(''), 36, 184, family);
      let x = -wide(ctx, parts.join(''), size, family) / 2;
      parts.forEach((part, n) => { const q = wide(ctx, part, size, family); words(ctx, part, x + q / 2, -58, size, talking && n === i + 1 ? c.hot : c.text, family); x += q; });
      if (word) put(ctx, word, 0, 82, 28, 184, c.accent, family);
    });
    if (!word) pips(ctx, own, k, 84, c);
  },

  flashcard(ctx, t, c, family, own) {
    // Read the word, think, and then the card turns to the picture.
    const { k, loop, end } = turnOf(own, t);
    const { word, meaning } = own.list[k];
    const turn = smooth((loop - 1.4) / 0.5);
    const thin = Math.max(0.03, Math.abs(Math.cos(turn * Math.PI)));
    const come = own.turns > 1 ? smooth(loop / 0.25) : 1;
    faded(ctx, come * (own.turns > 1 ? end : 1), () => {
      ctx.save(); ctx.translate(26 * (1 - come), -8 - 8 * Math.sin(turn * Math.PI)); ctx.scale(thin, 1);
      box(ctx, -78, -76, 156, 152, 14, c.accent); box(ctx, -71, -69, 142, 138, 9, c.panel);
      if (turn < 0.5) {
        put(ctx, word, 0, 10, 38, 128, c.text, family);
        for (let i = 0; i < 3; i++) dot(ctx, (i - 1) * 14, 42, 4, loop > 0.4 + i * 0.3 ? c.accent : c.line); // time to think
      } else {
        const shown = pictured(ctx, word, 0, meaning ? -20 : -12, meaning ? 0.42 : 0.5, t, c, family);
        if (!shown) put(ctx, word, 0, meaning ? -8 : 10, 34, 128, c.text, family);
        if (meaning) put(ctx, meaning, 0, 54, 25, 130, c.text, family); else if (shown) put(ctx, word, 0, 58, 21, 130, c.text, family);
      }
      ctx.restore();
    });
    pips(ctx, own, k, 88, c);
  },

  vocabulary(ctx, t, c, family, own) {
    // New words fall into a jar. It fills up day by day.
    const { loop, end } = turnOf(own, t);
    let [size, place, widths] = [17];
    for (; ; size -= 0.5) {
      widths = own.list.map((w) => wide(ctx, w, size, family) + size * 0.9);
      place = rowsOf(widths, 116, 3);
      if (size <= 7 || (place.rows * (size * 1.6 + 3) <= 104 && Math.max(...widths) <= 116)) break;
    }
    const high = size * 1.6;
    own.list.forEach((word, i) => {
      const p = clamp((loop - 0.2 - i * 0.8) / 0.55);
      const y = 80 - high / 2 - place.places[i].row * (high + 3);
      if (p) faded(ctx, clamp(p * 4) * end, () => tile(ctx, place.places[i].x - 8, -86 + (y + 86) * p * p, widths[i], high, word, size, c, family, rowColor(c, i), true));
    });
    line(ctx, [[-60, -44], [-72, -28], [-72, 76], [-62, 88], [46, 88], [56, 76], [56, -28], [44, -44]], 7, c.text);
    const n = Math.min(own.list.length, Math.floor((loop - 0.7) / 0.8) + 1);
    if (n > 0) words(ctx, `+${n}`, 79, -62, 24, c.accent, family);
  },

  prepositions(ctx, t, c, family, own) {
    // A ball, or your thing, on, in, under or next to a box.
    const PLACE = { on: [0, -33], in: [0, 14], under: [0, 74], 'next to': [68, 34], behind: [22, -20], 'in front of': [0, 52], between: [0, 34], above: [0, -46] };
    const { k, loop } = turnOf(own, t);
    const { name, spot } = own.list[k];
    const old = own.list[(k + own.turns - 1) % own.turns].spot;
    const p = own.turns > 1 && t >= own.each ? smooth(loop / 0.5) : 1;
    const [x, y] = mixPoint(PLACE[old], PLACE[spot], p);
    const shown = p > 0.5 ? spot : old;
    const it = () => { const top = y - 26 * Math.sin(p * Math.PI); if (!own.thing || !pictured(ctx, own.thing, x, top, 0.22, t, c, family)) { dot(ctx, x, top, 19, c.hot); curve(ctx, x, top, 11, 3.6, 4.6, 4, c.bg); } };
    const crate = (at0, w) => { box(ctx, at0 - w / 2, -14, w, 68, 6, c.accent); box(ctx, at0 - w / 2 + 7, -7, w - 14, 54, 3, c.panel); };
    if (shown === 'under') for (const s of [-1, 1]) line(ctx, [[s * 40, 52], [s * 40, 92]], 6, c.text);
    if (shown === 'behind') it();
    if (shown === 'between') { crate(-58, 60); crate(58, 60); } else crate(0, 88);
    if (shown !== 'behind') it();
    if (shown === 'in' && p > 0.5) box(ctx, -44, 28, 88, 26, [0, 0, 6, 6], c.accent);
    faded(ctx, p, () => put(ctx, name, 0, -72, 28, 180, c.text, family));
  },

  translation(ctx, t, c, family, own) {
    // Words go from English to Burmese.
    const { k, loop, end } = turnOf(own, t);
    const { from, to } = own.list[k];
    const p = smooth((loop - 0.8) / 0.8);
    const talk = (y, color, text, s, on) => at(ctx, 0, y, on, () => { box(ctx, -90, -32, 180, 60, 18, color); shape(ctx, [[s * 34, 22], [s * 62, 22], [s * 66, 44]], color); para(ctx, text, -2, 27, 164, 2, c.bg, family); });
    const show = own.turns > 1 ? end : 1;
    faded(ctx, smooth(loop / 0.25) * show, () => talk(-54, c.tones.blue, from, -1, 0.94 + 0.05 * during(loop, 0, 0.6, 0.2)));
    line(ctx, [[0, -14], [0, 8]], 5, c.line); arrow(ctx, 0, 11, Math.PI / 2, 11, 5, c.line);
    if (p > 0 && p < 1) dot(ctx, 0, -14 + 24 * p, 8, c.hot);
    const q = smooth((loop - 1.5) / 0.35);
    faded(ctx, q * show, () => talk(48, c.tones.green, to, 1, 0.85 + 0.14 * q));
  },

  spelling(ctx, t, c, family, own) {
    // Letters fly to their places.
    const { k, loop, end } = turnOf(own, t);
    const letters = [...own.list[k]];
    const step = Math.min(36, 186 / letters.length);
    letters.forEach((letter, i) => {
      const x = (i - (letters.length - 1) / 2) * step;
      const w = step - 4;
      box(ctx, x - w / 2, 10, w, 40, 6, c.line); box(ctx, x - w / 2 + 3, 13, w - 6, 34, 4, c.panel);
      const p = smooth((loop - 0.3 - i * 0.35) / 0.5);
      // Mixed up, but the same every time.
      const from = [((i * 53 + 20) % 150) - 75, -76 + ((i * 37) % 50) + wave(t, 2, i * 0.2) * 4 * (1 - p)];
      const [lx, ly] = mixPoint(from, [x, 30], p);
      faded(ctx, end, () => tile(ctx, lx, ly, w, 40, letter, Math.min(24, w * 0.75), c, family, rowColor(c, i), true));
    });
    faded(ctx, smooth((loop - 0.6 - letters.length * 0.35) / 0.25) * end, () => tick(ctx, 0, 74, 14, 8, c.tones.green));
  },

  stress(ctx, t, c, family, own) {
    // ba-NA-na: the strong part is bigger and higher.
    const { k, loop, end } = turnOf(own, t);
    const parts = own.list[k];
    const step = Math.min(62, 186 / parts.length);
    const strong = parts.map((p) => p === p.toUpperCase());
    const big = Math.min(46, ...parts.filter((_, i) => strong[i]).map((p) => sized(ctx, p, 46, step + 2, family)));
    const low = Math.min(big * 0.72, ...parts.filter((_, i) => !strong[i]).map((p) => sized(ctx, p, 32, step - 4, family)));
    faded(ctx, own.turns > 1 ? smooth(loop / 0.2) * end : 1, () => parts.forEach((part, i) => {
      const x = (i - (parts.length - 1) / 2) * step;
      const on = during(loop, 0.3 + i * 0.45, 0.75 + i * 0.45, 0.16);
      const h = strong[i] ? 78 : 26;
      box(ctx, x - step * 0.41, 72 - h, step * 0.82, h, 6, strong[i] ? c.hot : c.accent);
      at(ctx, x, 60 - h - 8 * on, 1 + 0.12 * on, () => words(ctx, part, 0, 0, strong[i] ? big : low, c.text, family));
      if (strong[i]) faded(ctx, on, () => curve(ctx, x, 50 - h - big * 0.3, big * 0.75, Math.PI * 1.25, Math.PI * 1.75, 5, c.hot));
    }));
    line(ctx, [[-94, 78], [94, 78]], 5, c.line);
    pips(ctx, own, k, 91, c);
  },

  correction(ctx, t, c, family, own) {
    // A red pen finds what is wrong and writes it better.
    const { loop, end } = turnOf(own, t);
    box(ctx, -96, -68, 192, 140, 10, c.text); box(ctx, -90, -62, 180, 128, 6, c.panel);
    const row = own.parts.reduce((sum, p) => sum + Math.max(wide(ctx, p.text || '‸', 26, family), wide(ctx, p.instead ?? '', 26, family)) + 9, -9);
    let [size, place, widths] = [row <= 235 ? Math.min(26, Math.floor((26 * 166) / row)) : 26];
    for (; ; size -= 1) {
      widths = own.parts.map((p) => Math.max(p.text ? wide(ctx, p.text, size, family) : 6, p.instead ? wide(ctx, p.instead, size, family) : 0));
      place = rowsOf(widths, 166, size * 0.32);
      if (size <= 8 || (place.rows * size * 2.35 <= 118 && Math.max(...widths) <= 166)) break;
    }
    const high = size * 2.35;
    const base = (i) => 2 - (place.rows * high) / 2 + place.places[i].row * high + size * 1.95;
    for (let r = 0; r < place.rows; r++) line(ctx, [[-80, 2 - (place.rows * high) / 2 + (r + 1) * high - size * 0.15], [80, 2 - (place.rows * high) / 2 + (r + 1) * high - size * 0.15]], 2, c.line);
    let n = 0;
    let pen = null;
    own.parts.forEach(({ text, instead }, i) => {
      const [x, y] = [place.places[i].x, base(i)];
      words(ctx, text, x, y, size, c.text, family);
      if (instead === undefined) return;
      const from = 0.7 + n++ * 1.3;
      const [s, w] = [smooth((loop - from) / 0.4), smooth((loop - from - 0.5) / 0.5)];
      const half = widths[i] / 2;
      faded(ctx, end, () => {
        if (text && s) line(ctx, [[x - half, y - size * 0.32], [x - half + widths[i] * s, y - size * 0.32]], 4, c.tones.red);
        if (!text && s) arrow(ctx, x, y - size * 0.1 * s, -Math.PI / 2, size * 0.45, 4, c.tones.red);
        ctx.save(); ctx.beginPath(); ctx.rect(x - half - 2, y - size * 1.95, (widths[i] + 4) * w, size * 1.2); ctx.clip(); words(ctx, instead, x, y - size * 0.95, size, c.tones.green, family); ctx.restore();
      });
      if (loop > from - 0.3 && loop < from + 1.1) pen = w ? [x - half + widths[i] * w, y - size * 1.1 + wave(t, 0.25) * 2] : [x - half + widths[i] * s, y - size * 0.32];
    });
    faded(ctx, smooth((loop - 0.9 - n * 1.3) / 0.3) * end, () => { dot(ctx, 78, 62, 17, c.tones.green); tick(ctx, 78, 62, 8.5, 5, c.bg); });
    if (pen) { const [x, y] = [Math.min(62, pen[0]), Math.min(46, pen[1])]; line(ctx, [[x + 5, y + 7], [x + 28, y + 40]], 11, c.tones.red); shape(ctx, [[x, y], [x + 12, y + 7], [x + 2, y + 14]], c.text); }
  },

  opposites(ctx, t, c, family, own) {
    // Hot and cold, big and small, day and night.
    const { k, loop, end } = turnOf(own, t);
    line(ctx, [[0, -84], [0, 80]], 5, c.line);
    own.list[k].forEach((word, i) => faded(ctx, smooth((loop - i * 0.5) / 0.25) * end, () => {
      const x = i ? 50 : -50;
      const known = OPPOSITES[word.toLowerCase()];
      const shown = known ? (at(ctx, x, 0, 1, () => known(ctx, Math.max(0, loop - i * 0.5), c)), true) : pictured(ctx, word, x, -14, 0.4, t, c, family);
      if (shown) put(ctx, word, x, 80, 25, 84, c.text, family);
      else { box(ctx, x - 44, -40, 88, 80, 12, c.tones[i ? 'blue' : 'orange']); put(ctx, word, x, 9, 27, 78, c.bg, family); }
    }));
  },

  plural(ctx, t, c, family, own) {
    // One, then more. The end of the word changes.
    const { k, loop, end } = turnOf(own, t);
    const [one, many] = own.list[k];
    const p = smooth((loop - 1.2) / 0.35);
    const one1 = (x, s, i) => { if (s > 0.02 && !pictured(ctx, one, x, -30, 0.3 * s, t, c, family)) { dot(ctx, x, -30, 28 * s, rowColor(c, i + 2)); words(ctx, one[0].toUpperCase(), x, -30 + 10 * s, 28 * s, c.bg, family); } };
    const show = own.turns > 1 ? smooth(loop / 0.2) * end : 1;
    faded(ctx, show, () => {
      one1(-62 * p * (own.turns > 1 ? 1 : end), 1, 0); one1(0, pop((loop - 1.3) / 0.35) * end, 1); one1(62, pop((loop - 1.5) / 0.35) * end, 2);
      let same = 0;
      while (same < one.length && one[same]?.toLowerCase() === many[same]?.toLowerCase()) same++;
      const size = sized(ctx, many, 44, 184, family);
      const text = p > 0.5 && end > 0.5 ? many : one;
      const [a, b] = [text.slice(0, same), text.slice(same)];
      const [wa, wb] = [a, b].map((x) => wide(ctx, x, size, family));
      words(ctx, a, -wb / 2, 64, size, c.text, family); words(ctx, b, wa / 2, 64, size, text === many ? c.hot : c.text, family);
    });
    pips(ctx, own, k, 88, c);
  },

  levels(ctx, t, c, family, own) {
    // Up the stairs to a level, where a flag is waiting.
    const { names, from, to } = own;
    const { loop, end } = turnOf(own, t);
    const w = 186 / names.length;
    const at0 = Math.min(to, from + loop / 0.95);
    const i = Math.floor(at0);
    const p = i === to ? 0 : smooth((at0 - i - 0.35) / 0.65);
    const step = (q) => [(q - (names.length - 1) / 2) * w, 60 - (q * 100) / (names.length - 1)];
    const size = Math.min(16, ...names.map((n) => sized(ctx, n, 16, w - 5, family)));
    const [fx, fy] = step(to);
    line(ctx, [[fx + 10, fy], [fx + 10, fy - 44]], 5, c.text); shape(ctx, [[fx + 9, fy - 46], [fx - 20 - wave(t, 1) * 3, fy - 37], [fx + 9, fy - 27]], c.tones.red);
    names.forEach((name, q) => { const [x, y] = step(q); const on = q <= at0; box(ctx, x - w / 2 + 1.5, y, w - 3, 88 - y, [5, 5, 0, 0], on ? c.accent : c.line); words(ctx, name, x, 80, size, on ? c.onAccent : c.bg, family); });
    const [x, y] = mixPoint(step(i), step(Math.min(to, i + 1)), p);
    const up = y - 13 - 18 * Math.sin(p * Math.PI) - (i === to ? Math.abs(wave(t, 1)) * 5 : 0);
    faded(ctx, end, () => { dot(ctx, x - 3, up, 12, c.hot); for (const s of [-1, 1]) dot(ctx, x - 3 + s * 4.5, up - 2, 2, c.bg); curve(ctx, x - 3, up + 1, 5, 0.3, Math.PI - 0.3, 2.2, c.bg); });
  },

  streak(ctx, t, c, family, own) {
    // A few minutes each day. The flame grows with the days.
    const { loop, end } = turnOf(own, t);
    const marks = Math.min(7, own.days);
    const n = Math.min(marks, Math.floor(loop / 0.55));
    at(ctx, 0, 8, 0.55 + 0.42 * (n / marks) * end, () => {
      const f = wave(t, 0.7) * 4;
      const flame = (k, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(f, -96 * k); ctx.bezierCurveTo(14, -56 * k, 54 * k, -36 * k, 44 * k, 0); ctx.bezierCurveTo(38 * k, 30 * k, -38 * k, 30 * k, -44 * k, 0); ctx.bezierCurveTo(-48 * k, -26 * k, -22 * k, -34 * k, -20 * k, -58 * k); ctx.bezierCurveTo(-8 * k, -52 * k, -4, -70 * k, f, -96 * k); ctx.fill(); };
      flame(1, '#F58220'); flame(0.64, '#FFD43B');
      if (own.days > 7) { const count = String(Math.round(own.days * smooth(loop / (marks * 0.55)))); put(ctx, count, 0, 14, 34, 50, '#6B2A00', family); }
    });
    [...'MTWTFSS'].forEach((day, i) => { const x = -78 + i * 26; dot(ctx, x, 56, 11, c.line); faded(ctx, i < n ? end : 0, () => { dot(ctx, x, 56, 11, c.tones.green); tick(ctx, x, 56, 5.5, 3.6, c.bg); }); words(ctx, day, x, 88, 15, c.text, family); });
  },
};
// The picture of a word around (x, y). False when there is none.
function pictured(ctx, word, x, y, s, t, c, family) {
  let shown;
  at(ctx, x, y, s, () => { shown = drawThing(ctx, word, t, c, family); });
  return shown;
}
export const LESSON = Object.fromEntries(Object.entries(draw).map(([name, fn]) => [name, (ctx, t, c, family, act) => fn(ctx, t, c, family, act?.own ?? usual[name])]));

// "girl raising hand", "teacher showing card", "student repeating words"
export const LESSON_DEEDS = withBright({
  raisinghand(ctx, t, c, family, who) {
    // An arm goes up and a question appears.
    const p = during(t % 4, 0.6, 3.6, 0.4);
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'short', mood: p > 0.5 ? 'laugh' : 'think', left: [-52, 72], right: [56 + wave(t, 0.8) * 3 * p, 62 - 122 * p] }, who);
    box(ctx, -94, 86, 188, 10, 4, c.brown);
    box(ctx, -40, 72, 58, 15, 3, c.tones.red); box(ctx, -36, 75, 50, 9, 2, WHITE); hand(ctx, c, -50, 80);
    const { text } = who?.own ?? usual.raisinghand;
    if (text.length < 3) faded(ctx, p, () => at(ctx, -70, -58, p, () => { dot(ctx, 0, 0, 23, c.tones.yellow); shape(ctx, [[8, 16], [26, 26], [18, 8]], c.tones.yellow); }));
    if (text.length < 3) faded(ctx, p, () => put(ctx, text, -70, -47, 34, 36, INK, family));
    else faded(ctx, p, () => { box(ctx, -96, -98, 192, 30, 12, c.tones.yellow); put(ctx, text, 0, -77, 21, 180, INK, family); });
  },
  showingcard(ctx, t, c, family, who) {
    // Holds up a card with a letter and what starts with it.
    const own = who?.own ?? usual.showingcard;
    const { k, loop } = turnOf(own, t);
    const { word } = own.list[k];
    const y = 22;
    const thin = own.turns > 1 ? Math.max(0.03, during(loop, 0, own.each, 0.18)) : 1; // turns to the next card
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bun', mood: 'talk', left: [-44, y + 24], right: [44, y + 24] }, who);
    ctx.save(); ctx.scale(thin, 1);
    box(ctx, -46, y - 6, 92, 80, 8, INK); box(ctx, -42, y - 2, 84, 72, 5, WHITE);
    const paper = { ...c, accent: '#2F7FD6' };
    const color = ['#E5484D', '#2F7FD6', '#2E9E4F'][k % 3];
    at(ctx, 18, y + 24, 0.23, () => { if (!drawThing(ctx, word, t, paper, family)) dot(ctx, 0, 0, 60, color); });
    put(ctx, word[0].toUpperCase(), -20, y + 38, 40, 34, color, family);
    put(ctx, word, 0, y + 63, 17, 78, INK, family);
    ctx.restore();
    for (const s of [-1, 1]) hand(ctx, c, s * 47, y + 32);
  },
  repeating(ctx, t, c, family, who) {
    // Hears a word, then says it aloud.
    const own = who?.own ?? usual.repeating;
    const { k, loop } = turnOf(own, t);
    const text = own.list[k];
    const say = during(loop, 2, 3.8, 0.2);
    const hear = during(loop, 0.2, 1.8, 0.2);
    human(ctx, t, c, { shirt: c.tones.orange, hair: 'bob', mood: say > 0.5 ? 'talk' : 'smile', left: hear > 0.5 ? [-50, -34] : [-54, 66], right: say > 0.5 ? [58, 16] : [54, 66] }, who);
    for (const i of [0, 1, 2]) {
      const q = (t / 1.1 + i / 3) % 1;
      faded(ctx, hear * Math.sin(q * Math.PI), () => curve(ctx, -44, -40, 48 - q * 30, Math.PI - 0.5, Math.PI + 0.5, 5, c.tones.blue));
      faded(ctx, say * Math.sin(q * Math.PI), () => curve(ctx, 30, -30, 20 + q * 34, -0.5, 0.5, 5, c.tones.pink));
    }
    // A short word is next to the head, a longer one goes above it.
    const long = text.length > 7;
    faded(ctx, hear, () => put(ctx, text, long ? 0 : -72, long ? -84 : -76, 21, long ? 188 : 46, c.front, family)); faded(ctx, say, () => put(ctx, text, long ? 0 : 72, long ? -84 : -76, 21, long ? 188 : 46, long ? c.tones.pink : c.front, family));
  },
});
