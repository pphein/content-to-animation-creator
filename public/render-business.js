// Draws the blocks of business.js. Like all of render.js, these depend only on
// the time, so preview and export match. `area` is the room for the block.
import { COLORS, card, ease, latest, parted, put, since } from './business-parts.js';
import { contrast } from './look.js';
import { runs } from './markup.js';
import { INK, WHITE, star } from './motion-bright.js';
import { TAU, box, clamp, dot, faded, line, smooth } from './motion-parts.js';
import { DRAW_MARKETING } from './render-marketing.js';
import { DRAW_PROMO } from './render-promo.js';
import { DRAW_TREND } from './render-trend.js';
import { DRAW_START } from './render-start.js';
import { DRAW_ENGLISH } from './render-english.js';
import { DRAW_INSTAGRAM } from './render-instagram.js';
import { DRAW_FOOTBALL } from './render-football.js';
import { DRAW_WORKFLOW } from './render-workflow.js';
import { drawIcon, drawText, fit, layout, measure, baseFont } from './text.js';

// A number on its way from 0. Text with several numbers, such as "24/7", stays.
const NUMBER = /[\d\u1040-\u1049][\d\u1040-\u1049,]*(?:\.[\d\u1040-\u1049]+)?/g;
export function counting(text, p) {
  const all = text.match(NUMBER);
  if (p >= 1 || all?.length !== 1) return text;
  const burmese = /[\u1040-\u1049]/.test(all[0]);
  const latin = all[0].replace(/[\u1040-\u1049]/g, (d) => d.charCodeAt(0) - 0x1040);
  const places = latin.split('.')[1]?.length ?? 0;
  let now = (parseFloat(latin.replaceAll(',', '')) * p).toFixed(places);
  if (latin.includes(',')) now = now.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (burmese) now = now.replace(/\d/g, (d) => String.fromCharCode(0x1040 + +d));
  return text.replace(all[0], now);
}

export const DRAW_BUSINESS = {
  ...DRAW_WORKFLOW,
  ...DRAW_MARKETING,
  ...DRAW_PROMO,
  ...DRAW_TREND,
  ...DRAW_INSTAGRAM,
  ...DRAW_START,
  ...DRAW_ENGLISH,
  ...DRAW_FOOTBALL,

  stats(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const cols = area.w > area.h * 1.2 ? Math.min(n, n === 4 ? 2 : 3) : n > 3 ? 2 : 1;
    const rows = Math.ceil(n / cols);
    const gap = 28;
    const w = (area.w - gap * (cols - 1)) / cols;
    const h = Math.min(300, (area.h - gap * (rows - 1)) / rows);
    const top = area.y + (area.h - h * rows - gap * (rows - 1)) / 2;
    const parts = v.items.map((item) => { const [icon, label] = parted(item.label); return { icon, label, value: item.value }; });
    // The same size for all, so that no number looks more important.
    const size = Math.min(...parts.map((q) => fit(q.value, { max: Math.min(118, h * 0.44), min: 30, weight: 700, maxWidth: w - 56, maxLines: 1 }).size));
    parts.forEach((q, i) => {
      const p = since(t, e.cues[i]);
      const x = area.x + (i % cols) * (w + gap) + (i >= n - (n % cols || cols) ? ((cols - (n % cols || cols)) * (w + gap)) / 2 : 0);
      const y = top + Math.floor(i / cols) * (h + gap) + 40 * (1 - p);
      faded(ctx, p, () => {
        card(ctx, x, y, w, h, c);
        const room = w - 48 - (q.icon ? 58 : 0);
        const long = Math.max(1, ...(q.label.match(/[a-z]+/gi) ?? []).map((word) => layout(word, { size: 44, weight: 700, maxWidth: 9999 }).width));
        const max = Math.max(18, Math.min(44, Math.floor((44 * room) / long))); // an English word stays whole
        const label = fit(q.label, { max, min: Math.min(24, max), weight: 600, maxWidth: room, maxHeight: h * 0.36 });
        const value = layout(q.value, { size, weight: 700, maxWidth: w });
        const all = value.height + label.height + 6;
        const y0 = y + (h - all) / 2;
        const run = clamp((t - e.cues[i]) / 1.1);
        const markup = runs(q.value).length > 1 || runs(q.value)[0]?.style;
        if (markup) put(ctx, value, x, y0, w, c, 'center', c.accent);
        else {
          ctx.font = `700 ${size}px ${baseFont()}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'alphabetic';
          ctx.fillStyle = c.accent;
          ctx.fillText(counting(q.value, ease(run)), x + w / 2, y0 + value.lineHeight / 2 + size * 0.34);
        }
        const lw = label.width + (q.icon ? 58 : 0);
        const lx = x + (w - lw) / 2;
        if (q.icon) drawIcon(ctx, q.icon, lx, y0 + value.height + 6 + (label.height - 46) / 2, 46, c.accent);
        put(ctx, label, lx + (q.icon ? 58 : 0), y0 + value.height + 6, label.width, c, 'center');
      });
    });
  },

  chart(ctx, v, area, t, e, c) {
    if (v.items.length) CHARTS[v.kind](ctx, v.items, area, t, e, c);
  },

  timeline(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const across = area.w > area.h * 1.4 && n <= 5;
    const mark = (i, x, y) => {
      const p = since(t, e.cues[i], 0.35);
      dot(ctx, x, y, 24 * p, c.accent);
      if (i === now) faded(ctx, 0.35 * (1 - (((t - e.cues[i]) / 1.6) % 1)), () => dot(ctx, x, y, 24 + 26 * (((t - e.cues[i]) / 1.6) % 1), c.accent));
      dot(ctx, x, y, 10 * p, c.bg);
    };
    if (across) {
      const w = area.w / n;
      const y = area.y + area.h * 0.4;
      line(ctx, [[area.x + w / 2, y], [area.x + area.w - w / 2, y]], 8, c.line);
      v.items.forEach((item, i) => {
        const p = since(t, e.cues[i]);
        const x = area.x + i * w;
        if (i && p) line(ctx, [[x - w / 2, y], [x - w / 2 + w * p, y]], 8, c.accent);
        const date = fit(item.label, { max: 50, min: 26, weight: 700, maxWidth: w - 24, maxLines: 2 });
        const text = fit(item.value, { max: 42, min: 24, weight: 600, maxWidth: w - 28, maxHeight: area.h * 0.46 });
        faded(ctx, p, () => { put(ctx, date, x, y - 48 - date.height, w, c, 'center', c.accent); put(ctx, text, x, y + 46 + 24 * (1 - p), w, c, 'center'); });
      });
      v.items.forEach((_, i) => { if (t >= e.cues[i]) mark(i, area.x + (i + 0.5) * w, y); });
      return;
    }
    const w = area.w - 92;
    let size = 66;
    let ls, gap, total;
    do {
      ls = v.items.map((item) => [layout(item.label, { size: size * 0.8, weight: 700, maxWidth: w }), layout(item.value, { size, weight: 600, maxWidth: w })]);
      gap = size * 0.9;
      total = ls.reduce((sum, [a, b]) => sum + a.height + b.height, 0) + gap * (n - 1);
      size -= 2;
    } while (total > area.h && size >= 26);
    let y = area.y + Math.max(0, (area.h - total) / 2);
    const ys = ls.map(([a, b]) => { const at = y; y += a.height + b.height + gap; return at + a.lineHeight / 2; });
    const x = area.x + 30;
    if (now > 0) for (let i = 1; i <= now; i++) line(ctx, [[x, ys[i - 1]], [x, ys[i - 1] + (ys[i] - ys[i - 1]) * since(t, e.cues[i])]], 8, c.line);
    ls.forEach(([a, b], i) => {
      const p = since(t, e.cues[i]);
      if (t < e.cues[i]) return;
      mark(i, x, ys[i]);
      faded(ctx, p, () => { const left = area.x + 92 + 30 * (1 - p); const at = ys[i] - a.lineHeight / 2; put(ctx, a, left, at, w, c, 'left', c.accent); put(ctx, b, left, at + a.height, w, c); });
    });
  },

  compare(ctx, v, area, t, e, c) {
    const n = v.sides.length;
    if (!n) return;
    const gap = 28;
    const w = (area.w - gap * (n - 1)) / n;
    const pad = 26;
    const heads = v.sides.map((s) => { const [icon, name] = parted(s.name); return { icon, name }; });
    const mark = 50;
    let size = 50;
    let ls, total;
    do {
      ls = v.sides.map((s) => s.items.map((item) => { const [icon, text] = parted(item); return { icon, l: layout(text, { size, weight: 600, maxWidth: w - pad * 2 - mark }) }; }));
      total = Math.max(...ls.map((side) => side.reduce((sum, { l }) => sum + l.height + size * 0.55, 0)));
      size -= 2;
    } while (total > area.h - 160 && size >= 24);
    const head = 104;
    const h = Math.min(area.h, head + pad * 2 + total);
    const y = area.y + (area.h - h) / 2;
    v.sides.forEach((_, i) => {
      const { icon, name } = heads[i];
      const tone = icon === 'check' || icon === 'circle-check' || icon === 'thumb-up' ? c.tones.green : icon === 'x' || icon === 'circle-x' || icon === 'thumb-down' ? c.tones.red : i ? c.accent : c.dim;
      const p = since(t, e.cues[i]);
      const x = area.x + i * (w + gap) + (i ? 50 : -50) * (1 - p);
      faded(ctx, p, () => {
        card(ctx, x, y, w, h, c);
        box(ctx, x, y + head - 8, w, 8, 0, tone);
        const l = fit(name, { max: 54, min: 28, weight: 700, maxWidth: w - 40 - (icon ? 64 : 0), maxLines: 1 });
        const left = x + (w - l.width - (icon ? 64 : 0)) / 2;
        if (icon) drawIcon(ctx, icon, left, y + (head - 8 - 50) / 2, 50, tone);
        put(ctx, l, left + (icon ? 64 : 0), y + (head - 8 - l.height) / 2, l.width, c, 'left', tone);
        let at = y + head + pad;
        ls[i].forEach(({ icon: own, l: text }, k) => {
          const q = since(t, e.cues[i] + 0.25 + k * 0.22);
          const mid = at + text.lineHeight / 2;
          faded(ctx, q, () => {
            const shown = own ?? (tone === c.tones.green ? 'check' : tone === c.tones.red ? 'x' : null);
            if (shown) drawIcon(ctx, shown, x + pad - 4, mid - 20, 40, tone);
            else dot(ctx, x + pad + 13, mid, 9, tone);
            put(ctx, text, x + pad + mark, at + 14 * (1 - q), text.width, c);
          });
          at += text.height + (size + 2) * 0.55;
        });
      });
    });
  },

  testimonial(ctx, v, area, t, e, c) {
    const pad = 48;
    const foot = v.name || v.role ? 140 : 0;
    const stars = v.stars ? 100 : 0;
    const gold = contrast(c.panel, WHITE) < 2 ? '#E89C00' : '#FFD43B';
    const l = fit(v.quote ?? '', { max: 68, min: 32, weight: 600, maxWidth: area.w - pad * 2, maxHeight: area.h - pad * 2 - foot - stars - 60 });
    const h = Math.min(area.h, l.height + pad * 2 + foot + stars + 60);
    const y = area.y + (area.h - h) / 2;
    const p = since(t, 0.05);
    faded(ctx, p, () => {
      card(ctx, area.x, y + 30 * (1 - p), area.w, h, c);
      drawIcon(ctx, 'quote', area.x + pad - 8, y + 26, 84, c.accent);
      for (let i = 0; i < Math.ceil(v.stars ?? 0); i++) {
        const q = since(t, 0.5 + i * 0.16, 0.35);
        const x = area.x + pad + 26 + i * 64;
        const at = y + 150;
        if (!q) continue;
        ctx.save();
        if (i + 0.5 === v.stars) { ctx.beginPath(); ctx.rect(x - 32, at - 32, 32, 64); ctx.clip(); }
        star(ctx, x, at, 28 * q, gold, 0);
        ctx.restore();
      }
    });
    const top = y + 104 + stars;
    l.lines.forEach((row, i) => { const q = since(t, 0.25 + i * 0.1); faded(ctx, q, () => put(ctx, { ...l, lines: [row] }, area.x + pad, top + i * l.lineHeight + 20 * (1 - q), area.w, c)); });
    if (!foot) return;
    faded(ctx, since(t, 0.8), () => {
      const mid = y + h - pad - 38;
      dot(ctx, area.x + pad + 44, mid, 44, c.accent);
      drawIcon(ctx, 'user', area.x + pad + 14, mid - 30, 60, c.onAccent);
      const w = area.w - pad * 2 - 116;
      const name = v.name && fit(v.name, { max: 46, min: 26, weight: 700, maxWidth: w, maxLines: 1 });
      const role = v.role && fit(v.role, { max: 36, min: 22, weight: 400, maxWidth: w, maxLines: 1 });
      const all = (name?.height ?? 0) + (role?.height ?? 0);
      if (name) put(ctx, name, area.x + pad + 116, mid - all / 2, w, c);
      if (role) put(ctx, role, area.x + pad + 116, mid - all / 2 + (name?.height ?? 0), w, c, 'left', c.dim);
    });
  },

  cta(ctx, v, area, t, e, c) {
    const w = area.w;
    const tall = Math.min(1, area.h / 620);
    const title = v.title && fit(v.title, { max: 92 * tall, min: 34, weight: 700, maxWidth: w, maxHeight: area.h * 0.42 });
    const button = v.button && fit(v.button, { max: 62 * tall, min: 28, weight: 700, maxWidth: w - 140, maxLines: 1 });
    const link = v.link && fit(v.link, { max: 50 * tall, min: 24, weight: 600, maxWidth: w - 70, maxLines: 1 });
    const note = v.note && fit(v.note, { max: 40 * tall, min: 24, weight: 400, maxWidth: w, maxLines: 2 });
    const bh = button ? button.height + 56 * tall : 0;
    const gap = 46 * tall;
    const parts = [title?.height, bh, link?.height, note?.height].filter(Boolean);
    let y = area.y + (area.h - parts.reduce((a, b) => a + b, 0) - gap * (parts.length - 1)) / 2;
    const show = (at, fn) => { const p = since(t, at); faded(ctx, p, () => fn(30 * (1 - p))); };
    if (title) { show(0.05, (d) => put(ctx, title, area.x, y + d, w, c, 'center')); y += title.height + gap; }
    if (button) {
      const beat = (t - 1.5) % 2.4;
      const press = t > 1.5 ? smooth(beat / 0.18) * smooth((0.42 - beat) / 0.18) : 0;
      const bw = Math.min(w, button.width + 140 * tall);
      const [mx, my] = [area.x + w / 2, y + bh / 2];
      show(0.45, (d) => {
        if (t > 1.8 && beat > 0.3) faded(ctx, 0.4 * (1 - clamp((beat - 0.3) / 0.9)), () => { const k = 44 * clamp((beat - 0.3) / 0.9); box(ctx, mx - bw / 2 - k, my - bh / 2 - k, bw + k * 2, bh + k * 2, bh / 2 + k, c.accent); });
        ctx.save();
        ctx.translate(mx, my + d);
        ctx.scale(1 - 0.05 * press, 1 - 0.05 * press);
        box(ctx, -bw / 2, -bh / 2, bw, bh, c.radius ? bh / 2 : 0, c.accent);
        drawText(ctx, button, -bw / 2, -button.height / 2, { color: c.onAccent, align: 'center', maxWidth: bw });
        ctx.restore();
      });
      // A pointer comes and presses the button.
      const come = since(t, 1, 0.5);
      faded(ctx, come, () => {
        const px = Math.min(mx + bw / 2 - 50, area.x + w - 70) + 60 * (1 - come);
        const py = my + bh * 0.16 + 60 * (1 - come) - 8 * press;
        ctx.beginPath();
        [[0, 0], [0, 58], [14, 46], [24, 68], [36, 62], [26, 41], [44, 41]].forEach(([a, b], i) => (i ? ctx.lineTo(px + a, py + b) : ctx.moveTo(px, py)));
        ctx.closePath();
        ctx.fillStyle = WHITE;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 5;
        ctx.lineJoin = 'round';
        ctx.fill();
        ctx.stroke();
      });
      y += bh + gap;
    }
    if (link) { show(0.75, (d) => { const x = area.x + (w - link.width - 60) / 2; drawIcon(ctx, 'link', x, y + d + (link.height - 44) / 2, 44, c.accent); put(ctx, link, x + 60, y + d, link.width, c); }); y += link.height + gap; }
    if (note) show(0.95, (d) => put(ctx, note, area.x, y + d, w, c, 'center', c.dim));
  },
};

const CHARTS = {
  bar(ctx, items, area, t, e, c) {
    const n = items.length;
    const h = Math.min(150, area.h / n);
    const top = area.y + (area.h - h * n) / 2;
    const most = Math.max(...items.map((i) => Math.abs(i.n))) || 1;
    const now = latest(e, t);
    const size = Math.max(22, Math.min(44, h * 0.34));
    items.forEach((item, i) => {
      const p = since(t, e.cues[i], 0.8);
      const y = top + i * h;
      faded(ctx, since(t, e.cues[i], 0.3), () => {
        const value = fit(item.value, { max: size, min: 20, weight: 700, maxWidth: area.w * 0.4, maxLines: 1 });
        const label = fit(item.label, { max: size, min: 20, weight: 600, maxWidth: area.w - value.width - 30, maxLines: 1 });
        put(ctx, label, area.x, y, area.w, c);
        put(ctx, value, area.x + area.w - value.width, y, value.width, c, 'left', item.n < 0 ? c.tones.red : c.accent);
        const bar = h * 0.26;
        const at = y + label.height + 4;
        box(ctx, area.x, at, area.w, bar, (bar / 2) * c.radius, c.panel);
        const w = area.w * (Math.abs(item.n) / most) * p;
        faded(ctx, i === now ? 1 : 0.7, () => { if (w > 1) box(ctx, area.x, at, w, bar, Math.min(w / 2, (bar / 2) * c.radius), item.n < 0 ? c.tones.red : c.accent); });
      });
    });
  },

  column(ctx, items, area, t, e, c) {
    const { w, x, y0, y, labels } = axes(items, area, c, true);
    const now = latest(e, t);
    line(ctx, [[area.x, y0], [area.x + area.w, y0]], 4, c.line);
    items.forEach((item, i) => {
      const p = since(t, e.cues[i], 0.8);
      const to = y0 + (y(item.n) - y0) * p;
      const bw = Math.min(130, w * 0.66);
      faded(ctx, since(t, e.cues[i], 0.3), () => {
        const r = Math.min(14 * c.radius, Math.abs(to - y0) / 2);
        faded(ctx, i === now ? 1 : 0.7, () => box(ctx, x(i) - bw / 2, Math.min(to, y0), bw, Math.abs(to - y0), item.n < 0 ? [0, 0, r, r] : [r, r, 0, 0], item.n < 0 ? c.tones.red : c.accent));
        labels(ctx, item, i, to);
      });
    });
  },

  line(ctx, items, area, t, e, c) {
    const { x, y0, y, labels } = axes(items, area, c, false);
    const now = latest(e, t);
    line(ctx, [[area.x, y0], [area.x + area.w, y0]], 4, c.line);
    if (now < 0) return;
    const p = since(t, e.cues[now], 0.6);
    const pts = items.slice(0, now + 1).map((item, i) => [x(i), y(item.n)]);
    if (now) pts[now] = pts[now].map((k, a) => pts[now - 1][a] + (k - pts[now - 1][a]) * p);
    if (pts.length > 1) {
      faded(ctx, 0.16, () => { ctx.beginPath(); ctx.moveTo(pts[0][0], y0); for (const q of pts) ctx.lineTo(...q); ctx.lineTo(pts.at(-1)[0], y0); ctx.fillStyle = c.accent; ctx.fill(); });
      line(ctx, pts, 9, c.accent);
    }
    pts.forEach((q, i) => { dot(ctx, ...q, i === now ? 17 : 13, c.accent); dot(ctx, ...q, i === now ? 8 : 6, c.bg); });
    items.slice(0, now + 1).forEach((item, i) => faded(ctx, since(t, e.cues[i] + (i ? 0.25 : 0), 0.4), () => labels(ctx, item, i, y(item.n) - 14)));
  },

  pie(ctx, items, area, t, e, c) {
    const sum = items.reduce((a, i) => a + i.n, 0) || 1;
    const beside = area.w > area.h * 1.2;
    const r = Math.min(beside ? area.h * 0.44 : area.h * 0.27, area.w * (beside ? 0.23 : 0.36), 300);
    const rowH = Math.min(84, beside ? area.h / items.length : (area.h - r * 2 - 50) / items.length);
    const all = r * 2 + 50 + rowH * items.length;
    const cx = beside ? area.x + r + 20 : area.x + area.w / 2;
    const cy = beside ? area.y + area.h / 2 : area.y + (area.h - all) / 2 + r;
    const lx = beside ? cx + r + 70 : area.x;
    const lw = area.x + area.w - lx;
    const ly = beside ? area.y + (area.h - rowH * items.length) / 2 : cy + r + 50;
    const band = r * 0.42;
    ctx.lineCap = 'butt';
    ctx.lineWidth = band;
    ctx.strokeStyle = c.panel;
    ctx.beginPath();
    ctx.arc(cx, cy, r - band / 2, 0, TAU);
    ctx.stroke();
    let from = -Math.PI / 2;
    items.forEach((item, i) => {
      const p = since(t, e.cues[i], 0.7);
      const size = (item.n / sum) * TAU;
      const tone = c.tones[COLORS[i % COLORS.length]];
      if (p > 0 && size) {
        ctx.lineCap = 'butt';
        ctx.lineWidth = band;
        ctx.strokeStyle = tone;
        ctx.beginPath();
        ctx.arc(cx, cy, r - band / 2, from + 0.012, from + Math.max(0.013, size * p - 0.012));
        ctx.stroke();
      }
      from += size;
      faded(ctx, p, () => {
        const mid = ly + rowH * (i + 0.5);
        const s = Math.min(42, rowH * 0.56);
        box(ctx, lx, mid - s * 0.4, s * 0.8, s * 0.8, 8 * c.radius, tone);
        const value = fit(item.value, { max: s, min: 18, weight: 700, maxWidth: lw * 0.4, maxLines: 1 });
        const label = fit(item.label, { max: s, min: 18, weight: 600, maxWidth: lw - value.width - s - 40, maxLines: 1 });
        put(ctx, label, lx + s * 0.8 + 18, mid - label.height / 2, lw, c);
        put(ctx, value, lx + lw - value.width, mid - value.height / 2, value.width, c, 'left', tone);
      });
    });
    const now = latest(e, t);
    if (now >= 0) {
      const text = `${Math.round((items[now].n / sum) * 100)}%`;
      const size = Math.min(92, (r * 0.95 * 100) / measure(text, `700 100px ${baseFont()}`));
      ctx.font = `700 ${size}px ${baseFont()}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = c.text;
      ctx.fillText(text, cx, cy + size * 0.35);
    }
  },
};

// Places for columns and lines. Negative numbers go below the line.
function axes(items, area, c, columns) {
  const h = Math.min(area.h, 760);
  const top = area.y + (area.h - h) / 2;
  const w = area.w / items.length;
  const names = items.map((i) => fit(i.label, { max: 40, min: 20, weight: 600, maxWidth: w - 10, maxLines: 1 }));
  const size = Math.min(...items.map((i) => fit(i.value, { max: 44, min: 20, weight: 700, maxWidth: w - 8, maxLines: 1 }).size));
  const high = Math.max(0, ...items.map((i) => i.n));
  const low = Math.min(0, ...items.map((i) => i.n));
  const [first, last] = [top + size * 1.9, top + h - 80 - (low ? size * 1.9 : 0)];
  const y = (n) => last - ((n - low) / (high - low || 1)) * (last - first);
  const x = (i) => area.x + (i + 0.5) * w;
  const labels = (ctx, item, i, to) => {
    const value = layout(item.value, { size, weight: 700, maxWidth: w * 2 });
    const under = item.n < 0 && columns;
    put(ctx, value, x(i) - w / 2, under ? to + 6 : to - value.height - 6, w, c, 'center', item.n < 0 ? c.tones.red : c.accent);
    put(ctx, names[i], x(i) - w / 2, top + h - 62, w, c, 'center');
  };
  return { w, x, y, y0: y(0), labels };
}
