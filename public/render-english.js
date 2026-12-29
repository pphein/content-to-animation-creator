// Draws the word, phrases and mistake blocks of business.js, for teaching a
// language. Same rules as render-business.js.
import { card, edge, latest, put, sameSize, since, wordSize } from './business-parts.js';
import { at, clamp, cross, dot, faded, line, shape, smooth, tick, wave } from './motion-parts.js';
import { drawIcon, fit, layout } from './text.js';

// A loudspeaker of size `r`. Its waves move while `on` is 1.
function speaker(ctx, x, y, r, color, t, on) {
  shape(ctx, [[x - r * 0.8, y - r * 0.3], [x - r * 0.4, y - r * 0.3], [x + r * 0.05, y - r * 0.72], [x + r * 0.05, y + r * 0.72], [x - r * 0.4, y + r * 0.3], [x - r * 0.8, y + r * 0.3]], color);
  for (const i of [0, 1]) faded(ctx, on ? 0.35 + 0.65 * clamp(0.5 + wave(t, 0.9, -i * 0.25)) : 0.6, () => {
    ctx.strokeStyle = color;
    ctx.lineWidth = r * 0.17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x + r * 0.1, y, r * (0.42 + i * 0.38), -0.8, 0.8);
    ctx.stroke();
  });
}

export const DRAW_ENGLISH = {
  // The word with its sound, then the meaning, then an example.
  word(ctx, v, area, t, e, c) {
    const find = (part) => { const i = v.items.findIndex((x) => x.part === part); return i < 0 ? null : { ...v.items[i], from: e.cues[i] ?? 0, now: latest(e, t) === i }; };
    const [word, meaning, example] = ['word', 'meaning', 'example'].map(find);
    if (!word) return;
    const k = Math.min(1, area.h / 940);
    const w = Math.min(area.w, 1150);
    const x = area.x + (area.w - w) / 2;
    const pad = 38 * k;
    const icon = v.icon ? 150 * k : 0;
    const big = fit(word.label, { max: Math.max(44, Math.min(170 * k, wordSize([word.label], 700, w))), min: 40, weight: 700, maxWidth: w, maxLines: 2 });
    const sound = v.say && fit(v.say, { max: 62 * k, min: 26, weight: 600, maxWidth: w * 0.66, maxLines: 1 });
    const kind = v.kind && fit(v.kind, { max: 40 * k, min: 22, weight: 600, maxWidth: w * 0.3, maxLines: 1 });
    const mean = meaning && fit(meaning.label, { max: 84 * k, min: 28, weight: 700, maxWidth: w, maxHeight: area.h * 0.24 });
    const text = example && fit(example.label, { max: 58 * k, min: 26, weight: 600, maxWidth: w - pad * 2, maxHeight: area.h * 0.24 });
    const note = example?.value && fit(example.value, { max: 46 * k, min: 24, weight: 400, maxWidth: w - pad * 2, maxHeight: area.h * 0.16 });
    const second = Math.max(sound?.height ?? 0, kind ? kind.height + 16 * k : 0);
    const box = text ? text.height + (note ? note.height + 10 * k : 0) + pad * 1.5 : 0;
    const gap = 30 * k;
    const tall = [icon, big.height, second, mean?.height, box].filter(Boolean);
    let y = area.y + (area.h - tall.reduce((a, b) => a + b, 0) - gap * (tall.length - 1)) / 2;
    const p = since(t, word.from, 0.4);
    if (icon) { faded(ctx, p, () => drawIcon(ctx, v.icon, area.x + area.w / 2 - icon / 2, y + wave(t, 3) * 4 * k, icon, c.accent)); y += icon + gap; }
    faded(ctx, p, () => at(ctx, area.x + area.w / 2, y + big.height / 2, 0.8 + 0.2 * p, () => put(ctx, big, -w / 2, -big.height / 2, w, c, 'center')));
    y += big.height + gap;
    if (second) {
      const r = 27 * k;
      const wide = (sound ? r * 2.5 + sound.width : 0) + (kind ? kind.width + 44 * k + (sound ? 30 * k : 0) : 0);
      let left = area.x + (area.w - wide) / 2;
      const mid = y + second / 2;
      faded(ctx, since(t, word.from + 0.2, 0.4), () => {
        if (sound) {
          speaker(ctx, left + r * 0.9, mid, r, c.accent, t, word.now);
          put(ctx, sound, left + r * 2.5, mid - sound.height / 2, sound.width, c);
          left += r * 2.5 + sound.width + 30 * k;
        }
        if (kind) {
          ctx.fillStyle = c.panel;
          ctx.beginPath();
          ctx.roundRect(left, mid - kind.height / 2 - 8 * k, kind.width + 44 * k, kind.height + 16 * k, 100);
          ctx.fill();
          put(ctx, kind, left + 22 * k, mid - kind.height / 2, kind.width, c, 'left', c.hot);
        }
      });
      y += second + gap;
    }
    if (mean) {
      const q = since(t, meaning.from, 0.4);
      faded(ctx, q, () => put(ctx, mean, x, y + 24 * (1 - q), w, c, 'center', c.accent));
      y += mean.height + gap;
    }
    if (text) {
      const q = since(t, example.from, 0.4);
      faded(ctx, q, () => {
        const up = y + 24 * (1 - q);
        card(ctx, x, up, w, box, c);
        put(ctx, text, x + pad, up + pad * 0.75, w - pad * 2, c, 'center');
        if (note) faded(ctx, 0.85, () => put(ctx, note, x + pad, up + pad * 0.75 + text.height + 10 * k, w - pad * 2, c, 'center'));
      });
    }
  },

  // One card for each phrase. The one that is read has a line around it.
  phrases(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const cols = area.w > area.h * 1.3 && n > 3 ? 2 : 1;
    const rows = Math.ceil(n / cols);
    const gap = 24;
    const w = Math.min(1300, (area.w - gap * (cols - 1)) / cols);
    const h = Math.min(230, (area.h - gap * (rows - 1)) / rows);
    const left = area.x + (area.w - w * cols - gap * (cols - 1)) / 2;
    const top = area.y + (area.h - h * rows - gap * (rows - 1)) / 2;
    const r = Math.min(34, h * 0.17);
    const inside = w - r * 2.4 - 74;
    const both = v.items.some((i) => i.value);
    const first = sameSize(v.items.map((i) => i.label), { max: 62, min: 22, weight: 700, maxWidth: inside, maxHeight: both ? h * 0.46 : h - 24 });
    const second = both ? sameSize(v.items.map((i) => i.value), { max: Math.min(48, first), min: 20, weight: 400, maxWidth: inside, maxHeight: h * 0.42 }) : 0;
    const now = latest(e, t);
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i] ?? 0, 0.4);
      if (!p) return;
      const x = left + (i % cols) * (w + gap) - 50 * (1 - p);
      const y = top + Math.floor(i / cols) * (h + gap);
      const on = i === now;
      faded(ctx, p, () => {
        card(ctx, x, y, w, h, c);
        if (on) edge(ctx, x, y, w, h, c, c.accent, 6);
        speaker(ctx, x + 30 + r, y + h / 2, r, on ? c.accent : c.dim, t, on);
        const a = layout(item.label, { size: first, weight: 700, maxWidth: inside });
        const b = item.value && layout(item.value, { size: second, weight: 400, maxWidth: inside });
        const up = y + (h - a.height - (b ? b.height : 0)) / 2;
        const from = x + 30 + r * 2.4 + 14;
        put(ctx, a, from, up, inside, c);
        if (b) faded(ctx, 0.85, () => put(ctx, b, from, up + a.height, inside, c));
      });
    });
  },

  // The wrong sentence gets a line through it, then the right one comes.
  mistake(ctx, v, area, t, e, c) {
    if (!v.items.length) return;
    const k = Math.min(1, area.h / 760);
    const w = Math.min(area.w, 1300);
    const x = area.x + (area.w - w) / 2;
    const r = 40 * k;
    const pad = 34 * k;
    const inside = w - r * 2 - pad * 3;
    const said = v.items.filter((i) => i.part !== 'why');
    const size = said.length ? sameSize(said.map((i) => i.label), { max: 82 * k, min: 26, weight: 700, maxWidth: inside, maxHeight: area.h * 0.25 }) : 0;
    const parts = v.items.map((item, i) => {
      const why = item.part === 'why';
      const l = why ? fit(item.label, { max: 54 * k, min: 24, weight: 400, maxWidth: w, maxHeight: area.h * 0.3 }) : layout(item.label, { size, weight: 700, maxWidth: inside });
      return { ...item, l, h: why ? l.height : Math.max(l.height, r * 2) + pad * 1.6, from: e.cues[i] ?? 0 };
    });
    const gap = 34 * k;
    let y = area.y + (area.h - parts.reduce((a, q) => a + q.h, 0) - gap * (parts.length - 1)) / 2;
    for (const { part, l, h, from } of parts) {
      const p = since(t, from, 0.4);
      const up = y;
      y += h + gap;
      if (!p) continue;
      if (part === 'why') { faded(ctx, p, () => put(ctx, l, x, up + 20 * (1 - p), w, c, 'center')); continue; }
      const good = part === 'right';
      const color = good ? c.tones.green : c.tones.red;
      faded(ctx, p, () => {
        card(ctx, x, up, w, h, c);
        if (good) edge(ctx, x, up, w, h, c, color, 6);
        const mid = up + h / 2;
        dot(ctx, x + pad + r, mid, r * (0.7 + 0.3 * p), color);
        (good ? tick : cross)(ctx, x + pad + r, mid, r * (good ? 0.5 : 0.36), 8 * k, c.bg);
        const from2 = x + pad * 2 + r * 2;
        faded(ctx, good ? 1 : 0.8, () => put(ctx, l, from2, mid - l.height / 2, inside, c));
        if (!good) {
          const all = l.lines.reduce((a, q) => a + q.width, 0);
          let left = smooth((t - from - 0.7) / 0.7) * all;
          l.lines.forEach((q, i) => {
            const len = Math.min(left, q.width);
            left -= len;
            const ly = mid - l.height / 2 + (i + 0.54) * l.lineHeight;
            if (len > 0) line(ctx, [[from2 - 4, ly], [from2 + len + 4, ly]], Math.max(4, size * 0.08), color);
          });
        }
      });
    }
  },
};
