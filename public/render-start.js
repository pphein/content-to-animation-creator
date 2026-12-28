// Draws the challenge, blank, spin and tier blocks of business.js. Same rules as
// render-business.js.
import { SPIN_TIME } from './business.js';
import { COLORS, card, inkOn, latest, put, sameSize, since } from './business-parts.js';
import { TAU, at, box, clamp, dot, faded, ring, smooth, wave } from './motion-parts.js';
import { drawIcon, drawText, fit, layout } from './text.js';

const grow = (t, from) => { const p = clamp((t - from) / 0.36); return p <= 0 ? 0 : 1 + 0.4 * (1 - p) ** 2 * Math.cos(p * 5); };
const flat = (c, fill, ink) => ({ ...c, accent: ink, panel: fill });

export const DRAW_START = {
  // The rules of a challenge, then its hashtag.
  challenge(ctx, v, area, t, e, c) {
    if (!v.title && !v.items.length) return;
    const n = v.items.length;
    const k = Math.min(1, area.h / 940);
    const w = area.w;
    const cx = area.x + w / 2;
    const title = v.title && fit(v.title, { max: 88 * k, min: 28, weight: 700, maxWidth: w, maxHeight: area.h * 0.26 });
    const tag = v.tag && fit(v.tag, { max: 58 * k, min: 22, weight: 700, maxWidth: w - 100 * k, maxLines: 1 });
    const note = v.note && fit(v.note, { max: 42 * k, min: 20, weight: 500, maxWidth: w, maxLines: 2 });
    const gap = 22 * k;
    const cup = 110 * k;
    const foot = (tag ? tag.height + 34 * k + gap : 0) + (note ? note.height + gap : 0);
    const head = cup + gap + (title ? title.height + gap : 0);
    const h = n ? Math.max(20, Math.min(140 * k, (area.h - head - foot - gap * n) / n)) : 0;
    let y = area.y + (area.h - head - foot - (h + gap) * n) / 2;
    const s = grow(t, 0);
    at(ctx, cx, y + cup / 2, Math.max(0.01, s), () => {
      ctx.rotate(0.08 * wave(t, 1.6));
      drawIcon(ctx, 'trophy', -cup / 2, -cup / 2, cup, c.accent);
    });
    y += cup + gap;
    if (title) { const top = y; faded(ctx, since(t, 0.1), () => put(ctx, title, area.x, top, w, c, 'center')); y += title.height + gap; }
    const r = Math.min(40 * k, h * 0.34);
    const room = w - r * 2 - 80 * k;
    const size = n && sameSize(v.items.map((i) => i.label), { max: 52 * k, min: 20, weight: 600, maxWidth: room, maxHeight: h - 12 });
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i]);
      const top = y;
      y += h + gap;
      if (!p) return;
      faded(ctx, p, () => {
        const x = area.x - 90 * (1 - p);
        card(ctx, x, top, w, h, c);
        const tone = c.tones[COLORS[i % COLORS.length]];
        dot(ctx, x + 26 * k + r, top + h / 2, r, tone);
        const number = layout(String(i + 1), { size: r * 1.15, weight: 700, maxWidth: 200 });
        put(ctx, number, x + 26 * k + r - 100, top + (h - number.height) / 2, 200, c, 'center', inkOn(tone));
        const l = layout(item.label, { size, weight: 600, maxWidth: room });
        put(ctx, l, x + r * 2 + 52 * k, top + (h - l.height) / 2, room, c);
      });
    });
    const last = (e.cues[n - 1] ?? 0) + 0.7;
    if (tag) {
      const th = tag.height + 34 * k;
      const q = grow(t, last);
      const mid = y + th / 2;
      if (q) at(ctx, cx, mid, q + 0.02 * wave(t, 1.1), () => {
        const tw = tag.width + 80 * k;
        box(ctx, -tw / 2, -th / 2, tw, th, (th / 2) * Math.min(1, c.radius), c.accent);
        put(ctx, tag, -tw / 2, -tag.height / 2, tw, flat(c, c.accent, c.onAccent), 'center', c.onAccent);
      });
      y += th + gap;
    }
    if (note) { const top = y; faded(ctx, since(t, last + 0.3), () => put(ctx, note, area.x, top, w, c, 'center', c.dim)); }
  },

  // A sentence with an empty place, which is filled at the end or by the viewers.
  blank(ctx, v, area, t, e, c) {
    if (!v.text) return;
    const k = Math.min(1, area.h / 760);
    const note = v.note && fit(v.note, { max: 46 * k, min: 22, weight: 600, maxWidth: area.w - 70, maxLines: 2 });
    const foot = note ? note.height + 70 * k : 0;
    const l = fit(v.text, { max: 112 * k, min: 32, weight: 700, maxWidth: area.w - 20, maxHeight: area.h - foot });
    const top = area.y + (area.h - foot - l.height) / 2;
    const answer = v.items[0] && !e.cover ? e.cues[0] : Infinity;
    const p = smooth((t - answer) / 0.25);
    const s = grow(t, answer);
    faded(ctx, since(t, 0), () => l.lines.forEach((one, i) => {
      const y = top + i * l.lineHeight;
      const left = area.x + (area.w - one.width) / 2;
      drawText(ctx, { ...l, lines: [{ ...one, runs: one.runs.filter((r) => r.style !== 'mark') }] }, left, y, { color: c.text, bold: c.accent, chip: c.panel, c });
      for (const r of one.runs.filter((q) => q.style === 'mark')) {
        const mid = y + l.lineHeight / 2;
        const h = l.lineHeight * 0.86;
        if (p < 1) faded(ctx, (1 - p) * (0.65 + 0.35 * wave(t, 1.1)), () => box(ctx, left + r.x, mid + l.size * 0.42, r.w, Math.max(6, l.size * 0.08), 4, c.accent));
        if (s) at(ctx, left + r.x + r.w / 2, mid, s, () => {
          box(ctx, -r.w / 2 - 14, -h / 2, r.w + 28, h, 16 * c.radius, c.accent);
          drawText(ctx, { ...l, lines: [{ width: r.w, runs: [{ ...r, x: 0, style: 'bold' }] }] }, -r.w / 2, -l.lineHeight / 2, { color: c.onAccent });
        });
      }
    }));
    if (note) faded(ctx, since(t, answer === Infinity ? 1.2 : answer + 0.6), () => {
      const y = top + l.height + 70 * k + 6 * wave(t, 1.3);
      const x = area.x + (area.w - note.width - 62) / 2;
      drawIcon(ctx, 'comments', x, y + note.height / 2 - 23, 46, c.accent);
      put(ctx, note, x + 62, y, note.width, c);
    });
  },

  // A wheel that turns and stops at the choice that was marked.
  spin(ctx, v, area, t, e, c) {
    const n = v.choices.length;
    if (n < 2) return;
    const k = Math.min(1, area.h / 960);
    const cx = area.x + area.w / 2;
    const title = v.question && fit(v.question, { max: 72 * k, min: 26, weight: 700, maxWidth: area.w, maxHeight: area.h * 0.2 });
    const head = (title ? title.height + 24 * k : 0) + 44 * k; // with the pointer
    const foot = 150 * k;
    const r = Math.min(area.w / 2 - 14, (area.h - head - foot) / 2);
    const top = area.y + (area.h - head - foot - r * 2) / 2;
    const cy = top + head + r;
    const stop = e.cover ? Infinity : e.cues[0] ?? Infinity;
    const one = TAU / n;
    const end = -Math.PI / 2 - (v.right + 0.5) * one + one * 0.22;
    // With `wait:` the wheel stands still first, and counts down.
    const go = v.wait ? Math.max(0.5, stop - SPIN_TIME) : 0.5;
    const p = e.cover ? 0 : clamp((t - go) / Math.max(0.5, stop - 0.15 - go));
    // It starts at another choice, so that nobody sees the result before.
    const turn = end - (6 * TAU + Math.floor(n / 2) * one) * (1 - p) ** 3;
    const won = smooth((t - stop) / 0.3);
    if (title) faded(ctx, since(t, 0), () => put(ctx, title, area.x, top, area.w, c, 'center'));
    faded(ctx, since(t, 0.05), () => {
      v.choices.forEach((text, i) => {
        const tone = c.tones[COLORS[i % COLORS.length]];
        const lit = i === v.right ? 1 : 1 - 0.6 * won;
        faded(ctx, lit, () => {
          ctx.translate(cx, cy);
          ctx.rotate(turn + (i + 0.5) * one);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, r, -one / 2, one / 2);
          ctx.closePath();
          ctx.fillStyle = tone;
          ctx.fill();
          ctx.strokeStyle = c.bg;
          ctx.lineWidth = 6 * k;
          ctx.stroke();
          const l = fit(text, { max: 50 * k, min: 16, weight: 700, maxWidth: r * 0.62, maxLines: 2, maxHeight: Math.min(r * 0.5, 2 * r * 0.55 * Math.sin(Math.min(1.5, one / 2))) });
          const ink = inkOn(tone);
          put(ctx, l, r * 0.27, -l.height / 2, r * 0.66, flat(c, tone, ink), 'center', ink);
        });
      });
      ring(ctx, cx, cy, r, 10 * k, c.text);
      dot(ctx, cx, cy, r * 0.13, c.text);
      const left = go - t;
      if (v.wait && !e.cover && left > 0 && left <= v.wait) {
        dot(ctx, cx, cy, r * 0.24, c.text);
        dot(ctx, cx, cy, r * 0.21, c.accent);
        const l = fit(String(Math.ceil(left)), { max: r * 0.26, min: 16, weight: 700, maxWidth: r * 0.4, maxLines: 1 });
        put(ctx, l, cx - r * 0.2, cy - l.height / 2, r * 0.4, flat(c, c.accent, c.onAccent), 'center', c.onAccent);
      } else dot(ctx, cx, cy, r * 0.07, c.accent);
      // The pointer is pushed by the edges of the slices.
      const speed = p > 0 && p < 1 ? (1 - p) ** 2 : 0;
      at(ctx, cx, cy - r - 26 * k, 1, () => {
        ctx.rotate(-0.35 * speed * Math.abs(Math.sin((turn * n) / 2)));
        ctx.beginPath();
        ctx.moveTo(-26 * k, -14 * k);
        ctx.lineTo(26 * k, -14 * k);
        ctx.lineTo(0, 44 * k);
        ctx.closePath();
        ctx.fillStyle = c.accent;
        ctx.fill();
        ctx.strokeStyle = c.bg;
        ctx.lineWidth = 5 * k;
        ctx.stroke();
      });
    });
    const s = grow(t, stop);
    if (!s) return;
    const l = fit(v.choices[v.right], { max: 72 * k, min: 24, weight: 700, maxWidth: area.w - 80, maxLines: 1 });
    at(ctx, cx, cy + r + foot * 0.58, s, () => {
      const [w, h] = [l.width + 76 * k, l.height + 22 * k];
      box(ctx, -w / 2, -h / 2, w, h, 24 * c.radius, c.accent);
      put(ctx, l, -w / 2, -l.height / 2, w, flat(c, c.accent, c.onAccent), 'center', c.onAccent);
    });
  },

  // Rows from the best to the worst. Each thing flies to its row.
  tier(ctx, v, area, t, e, c) {
    const n = v.tiers.length;
    if (!n) return;
    const k = Math.min(1, area.h / 900);
    const gap = 14 * k;
    const names = fit(v.tiers.reduce((a, b) => (b.length > a.length ? b : a)), { max: 84 * k, min: 20, weight: 700, maxWidth: area.w * 0.2, maxLines: 1 });
    const side = Math.max(120 * k, names.width + 44 * k);
    const room = area.w - side - 36 * k;
    const place = (size) => v.tiers.map((_, row) => {
      let [x, line] = [0, 0];
      const high = size * 1.62 + 14 * k;
      const chips = v.items.flatMap((item, i) => {
        if (item.row !== row) return [];
        const l = layout(item.label, { size, weight: 600, maxWidth: room - 34 * k });
        const w = l.width + 34 * k;
        if (x && x + w > room) { x = 0; line++; }
        const chip = { i, l, x, line, w, h: Math.max(high, l.height + 14 * k) };
        x += w + 12 * k;
        return [chip];
      });
      return { chips, high: Math.max(high, ...chips.map((q) => q.h)), lines: line + 1 };
    });
    const tall = (row) => row.lines * row.high + (row.lines - 1) * 10 * k + 28 * k;
    let size = 50 * k;
    let rows = place(size);
    while (size > 18 && rows.reduce((sum, row) => sum + tall(row), gap * (n - 1)) > area.h) rows = place(size -= 2);
    const all = rows.reduce((sum, row) => sum + tall(row), gap * (n - 1));
    const more = Math.max(0, Math.min(46 * k, (area.h - all) / n)); // free room is shared
    const now = latest(e, t);
    let y = area.y + (area.h - all - more * n) / 2;
    rows.forEach((row, i) => {
      const h = tall(row) + more;
      const p = since(t, i * 0.06);
      const top = y;
      y += h + gap;
      const tone = c.tones[['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'gray'][i % 8]];
      faded(ctx, p, () => {
        card(ctx, area.x, top, area.w, h, c);
        const r = 26 * c.radius;
        box(ctx, area.x, top, side, h, [r, 0, 0, r], tone);
        const l = fit(v.tiers[i], { max: Math.min(names.size, h * 0.5), min: 14, weight: 700, maxWidth: side - 20, maxLines: 1 });
        put(ctx, l, area.x, top + (h - l.height) / 2, side, flat(c, tone, inkOn(tone)), 'center', inkOn(tone));
      });
      const from = top + (h - row.lines * row.high - (row.lines - 1) * 10 * k) / 2;
      for (const chip of row.chips) {
        const q = since(t, e.cues[chip.i], 0.45);
        if (!q) continue;
        const x = area.x + side + 18 * k + chip.x;
        const cy = from + chip.line * (row.high + 10 * k) + row.high / 2;
        faded(ctx, clamp(q * 2), () => at(ctx, x + chip.w / 2 + 120 * (1 - q), cy, 1 + 0.35 * (1 - q), () => {
          const lit = chip.i === now ? 1 - smooth((t - e.cues[chip.i] - 0.7) / 0.4) : 0;
          box(ctx, -chip.w / 2, -chip.h / 2, chip.w, chip.h, 16 * c.radius, c.bg);
          if (lit) faded(ctx, lit, () => { ctx.strokeStyle = c.accent; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-chip.w / 2, -chip.h / 2, chip.w, chip.h, 16 * c.radius); ctx.stroke(); });
          put(ctx, chip.l, -chip.l.width / 2, -chip.l.height / 2, chip.l.width, c);
        }));
      }
    });
  },
};
