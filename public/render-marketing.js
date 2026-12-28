// Draws the marketing blocks of business.js: funnel, features, pricing, offer
// and swot. Same rules as render-business.js.
import { numberIn } from './business.js';
import { COLORS, card, edge, inkOn, latest, parted, put, sameSize, since, wordSize } from './business-parts.js';
import { TAU, box, dot, faded, line, shape, smooth, wave } from './motion-parts.js';
import { board, row } from './render-workflow.js';
import { drawIcon, fit, layout } from './text.js';

// How much cheaper `now` is than `was`, in percent, or 0.
export function percentOff(was = '', now = '') {
  const [a, b] = [numberIn(was), numberIn(now)];
  return a > 0 && b >= 0 && b < a ? Math.round((1 - b / a) * 100) : 0;
}
// The part of the step before that came here, such as "25%", or nothing.
export function kept(before, value) {
  const [a, b] = [numberIn(before), numberIn(value)];
  if (!(a > 0) || !(b >= 0) || b > a) return '';
  const p = (b / a) * 100;
  return `${p > 0 && p < 10 ? Math.round(p * 10) / 10 : Math.round(p)}%`;
}

// A round paper seal with a few words, such as "-25%" or "New".
export function seal(ctx, x, y, r, text, c, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.14 + wave(t, 2.2) * 0.05);
  shape(ctx, Array.from({ length: 32 }, (_, i) => [Math.cos((i * TAU) / 32) * r * (i % 2 ? 0.88 : 1), Math.sin((i * TAU) / 32) * r * (i % 2 ? 0.88 : 1)]), c.tones.red);
  const size = r * 0.62; // the seal grows from almost nothing
  const l = fit(text, { max: size, min: Math.min(14, size), weight: 700, maxWidth: r * 1.6, maxLines: 2, maxHeight: r * 1.3 });
  put(ctx, l, -r, -l.height / 2, r * 2, { ...c, accent: inkOn(c.tones.red) }, 'center', inkOn(c.tones.red));
  ctx.restore();
}

export const DRAW_MARKETING = {
  funnel(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const full = Math.min(area.w, 1200);
    const gap = 14;
    const h = Math.min(190, (area.h - gap * (n - 1)) / n);
    const top = area.y + (area.h - h * n - gap * (n - 1)) / 2;
    const cx = area.x + area.w / 2;
    const width = (k) => full * (1 - 0.56 * (k / n));
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i]);
      const y = top + i * (h + gap) - 30 * (1 - p);
      const tone = c.tones[COLORS[i % COLORS.length]];
      const [a, b] = [width(i) / 2, width(i + 0.9) / 2];
      faded(ctx, p, () => {
        shape(ctx, [[cx - a, y], [cx + a, y], [cx + b, y + h], [cx - b, y + h]], tone);
        const ink = inkOn(tone);
        const w = b * 2 - 50;
        const value = item.value && fit(item.value, { max: 62, min: 24, weight: 700, maxWidth: w, maxHeight: h * 0.5, maxLines: 1 });
        const label = fit(item.label, { max: 44, min: 22, weight: 600, maxWidth: w, maxHeight: value ? h * 0.42 : h * 0.8 });
        const all = label.height + (value ? value.height : 0);
        const flat = { ...c, accent: ink };
        if (value) put(ctx, value, cx - w / 2, y + (h - all) / 2, w, flat, 'center', ink);
        put(ctx, label, cx - w / 2, y + (h - all) / 2 + (value ? value.height : 0), w, flat, 'center', ink);
      });
    });
    // How many went on to the next stage, on the line between the two.
    v.items.forEach((item, i) => {
      const part = i && kept(v.items[i - 1].value, item.value);
      if (!part) return;
      faded(ctx, since(t, e.cues[i] + 0.35), () => {
        const l = layout(part, { size: Math.min(36, h * 0.26), weight: 700, maxWidth: 200 });
        const w = l.width + 62;
        const x = cx + width(i) / 2 - w - 10;
        const y = top + i * (h + gap) - gap / 2;
        box(ctx, x, y - l.height / 2 - 4, w, l.height + 8, (l.height / 2 + 4) * c.radius, c.bg);
        edge(ctx, x, y - l.height / 2 - 4, w, l.height + 8, { radius: ((l.height / 2 + 4) * c.radius) / 26 }, i === now ? c.accent : c.line, 4);
        line(ctx, [[x + 26, y - 11], [x + 26, y + 11]], 5, c.accent);
        line(ctx, [[x + 18, y + 3], [x + 26, y + 11], [x + 34, y + 3]], 5, c.accent);
        put(ctx, l, x + 46, y - l.height / 2, l.width, c);
      });
    });
  },

  features(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const items = v.items.map((item) => { const [icon, label] = parted(item.label); return { icon: icon ?? 'check', label, value: item.value }; });
    const wide = area.w > area.h * 1.4;
    if (!wide && n <= 4) {
      const gap = 26;
      const h = Math.min(220, (area.h - gap * (n - 1)) / n);
      const top = area.y + (area.h - h * n - gap * (n - 1)) / 2;
      items.forEach((q, i) => { const p = since(t, e.cues[i]); faded(ctx, p, () => row(ctx, q, i, area.x, top + i * (h + gap) + 40 * (1 - p), area.w, h, c, i === now, items)); });
      return;
    }
    const cols = !wide ? 2 : n === 4 ? 2 : Math.min(3, n);
    const rows = Math.ceil(n / cols);
    const gap = 26;
    const w = (area.w - gap * (cols - 1)) / cols;
    const h = Math.min(wide && rows === 1 ? 420 : 300, (area.h - gap * (rows - 1)) / rows);
    const top = area.y + (area.h - h * rows - gap * (rows - 1)) / 2;
    const last = n % cols || cols;
    items.forEach((q, i) => {
      const p = since(t, e.cues[i]);
      const x = area.x + (i % cols) * (w + gap) + (i >= n - last ? ((cols - last) * (w + gap)) / 2 : 0);
      const y = top + Math.floor(i / cols) * (h + gap) + 40 * (1 - p);
      faded(ctx, p, () => {
        card(ctx, x, y, w, h, c);
        if (i === now) edge(ctx, x, y, w, h, c, c.accent);
        const s = Math.min(130, h * 0.34);
        const room = h - s - 58;
        const both = items.some((o) => o.value);
        const label = layout(q.label, { size: sameSize(items.map((o) => o.label), { max: 48, min: 22, weight: 700, maxWidth: w - 40, maxHeight: both ? room * 0.55 : room }), weight: 700, maxWidth: w - 40 });
        const value = q.value && layout(q.value, { size: sameSize(items.map((o) => o.value), { max: 36, min: 20, weight: 400, maxWidth: w - 40, maxHeight: room * 0.45 }), weight: 400, maxWidth: w - 40 });
        const at = y + (h - s - 18 - label.height - (value ? value.height : 0)) / 2;
        const lift = i === now ? wave(t, 1.8) * 4 : 0;
        box(ctx, x + (w - s) / 2, at + lift, s, s, s * 0.28 * c.radius, c.accent);
        drawIcon(ctx, q.icon, x + (w - s * 0.62) / 2, at + s * 0.19 + lift, s * 0.62, c.onAccent);
        put(ctx, label, x + 20, at + s + 18, w - 40, c, 'center');
        if (value) put(ctx, value, x + 20, at + s + 18 + label.height, w - 40, c, 'center', c.dim);
      });
    });
  },

  pricing(ctx, v, area, t, e, c) {
    const n = v.sides.length;
    if (!n) return;
    const gap = n > 2 ? 22 : 32;
    const w = Math.min(560, (area.w - gap * (n - 1)) / n);
    const x0 = area.x + (area.w - w * n - gap * (n - 1)) / 2;
    const plans = v.sides.map((s) => { const [icon, name] = parted(s.name); return { icon, name, price: s.price, best: icon === 'star' }; });
    const pad = 24;
    const nameSize = sameSize(plans.map((q) => q.name), { max: 50, min: 24, weight: 700, maxWidth: w - 40, maxLines: 1 });
    const priceSize = sameSize(plans.map((q) => q.price || '0'), { max: 84, min: 26, weight: 700, maxWidth: w - 32, maxLines: 1 });
    const head = 56 + nameSize * 1.5 + priceSize * 1.5;
    let size = Math.max(22, Math.min(42, wordSize(v.sides.flatMap((s) => s.items), 600, w - pad * 2 - 54)));
    let ls, total;
    do {
      ls = v.sides.map((s) => s.items.map((item) => layout(item, { size, weight: 600, maxWidth: w - pad * 2 - size - 12 })));
      total = Math.max(0, ...ls.map((side) => side.reduce((sum, l) => sum + l.height + size * 0.45, 0)));
      size -= 2;
    } while (total > area.h - head - pad * 2 - 60 && size >= 22);
    const s = size + 2;
    const h = Math.min(area.h - 60, head + pad * 2 + total);
    const y0 = area.y + (area.h - h) / 2;
    plans.forEach((q, i) => {
      const p = since(t, e.cues[i]);
      const x = x0 + i * (w + gap);
      const y = y0 + 50 * (1 - p);
      faded(ctx, p, () => {
        if (q.best) box(ctx, x - 6, y - 24, w + 12, h + 48, 32 * c.radius, c.accent);
        card(ctx, x, y, w, h, c);
        if (q.best) {
          const r = 40 + 3 * wave(t, 1.6);
          dot(ctx, x + w / 2, y - 20, r, c.accent);
          drawIcon(ctx, 'star', x + w / 2 - 25, y - 45, 50, c.onAccent);
        } else if (q.icon) drawIcon(ctx, q.icon, x + w / 2 - 25, y + 14, 50, c.accent);
        const name = layout(q.name, { size: nameSize, weight: 700, maxWidth: w });
        put(ctx, name, x, y + 56, w, c, 'center');
        if (q.price) put(ctx, layout(q.price, { size: priceSize, weight: 700, maxWidth: w }), x, y + 56 + name.height, w, c, 'center', c.accent);
        box(ctx, x + pad, y + head + 6, w - pad * 2, 4, 2, c.line);
        let at = y + head + pad + 6;
        ls[i].forEach((l, k) => {
          const f = since(t, e.cues[i] + 0.3 + k * 0.18);
          faded(ctx, f, () => { drawIcon(ctx, 'check', x + pad - 2, at + l.lineHeight / 2 - s / 2, s, c.tones.green); put(ctx, l, x + pad + s + 10, at + 12 * (1 - f), l.width, c); });
          at += l.height + s * 0.45;
        });
      });
    });
  },

  offer(ctx, v, area, t, e, c) {
    const w = area.w;
    const tall = Math.min(1, area.h / 760);
    const text = (value, max, min, weight, lines = 1, room = 0) => value && fit(value, { max: max * tall, min, weight, maxWidth: w - room, maxLines: lines });
    const off = percentOff(v.was, v.now);
    const title = text(v.title, 84, 34, 700, 2);
    const was = text(v.was, 64, 28, 600);
    const now = text(v.now, 150, 48, 700, 1, off ? 260 * tall : 0);
    const code = text(v.code, 60, 28, 700, 1, 180);
    const until = text(v.until, 46, 24, 600, 1, 80);
    const note = text(v.note, 40, 24, 400, 2);
    const gap = 34 * tall;
    const codeH = code ? code.height + 40 * tall : 0;
    const parts = [title?.height, was?.height, now?.height, codeH, until?.height, note?.height].filter(Boolean);
    let y = area.y + (area.h - parts.reduce((a, b) => a + b, 0) - gap * (parts.length - 1)) / 2;
    const show = (at, fn) => { const p = since(t, at); faded(ctx, p, () => fn(30 * (1 - p))); };
    if (title) { show(0.05, (d) => put(ctx, title, area.x, y + d, w, c, 'center')); y += title.height + gap; }
    if (was) {
      show(0.4, (d) => put(ctx, was, area.x, y + d, w, c, 'center', c.dim));
      const p = smooth((t - 1) / 0.35);
      const [x, mid] = [area.x + (w - was.width) / 2 - 16, y + was.height / 2];
      if (p > 0) line(ctx, [[x, mid + 8], [x + (was.width + 32) * p, mid + 8 - 16 * p]], 8 * tall, c.tones.red);
      y += was.height + gap * 0.4;
    }
    const start = was ? 1.3 : 0.5;
    if (now) {
      const p = since(t, start, 0.4);
      const beat = 1 + 0.025 * Math.max(0, wave(t, 1.6)) * p;
      const r = off ? 100 * tall : 0;
      const left = area.x + (w - now.width - (off ? r * 2 + 30 : 0)) / 2;
      const mid = y + now.height / 2;
      faded(ctx, p, () => {
        ctx.save();
        ctx.translate(left + now.width / 2, mid);
        ctx.scale((0.6 + 0.4 * p) * beat, (0.6 + 0.4 * p) * beat);
        put(ctx, now, -now.width / 2, -now.height / 2, now.width, c, 'center', c.accent);
        ctx.restore();
      });
      const q = since(t, start + 0.35, 0.35);
      if (off && q) faded(ctx, q, () => {
        seal(ctx, left + now.width + 30 + r, mid, r * q, `-${off}%`, c, t);
      });
      y += now.height + gap;
    }
    if (code) {
      show(start + 0.6, (d) => {
        const bw = code.width + 150;
        const x = area.x + (w - bw) / 2;
        ctx.save();
        ctx.setLineDash([18, 12]);
        ctx.lineDashOffset = -t * 20;
        edge(ctx, x, y + d, bw, codeH, c, c.accent, 5);
        ctx.restore();
        drawIcon(ctx, 'ticket', x + 30, y + d + (codeH - 54) / 2, 54, c.accent);
        put(ctx, code, x + 104, y + d + (codeH - code.height) / 2, code.width, c);
      });
      y += codeH + gap;
    }
    if (until) {
      show(start + 0.9, (d) => { const x = area.x + (w - until.width - 64) / 2; drawIcon(ctx, 'clock', x, y + d + (until.height - 48) / 2, 48, c.hot); put(ctx, until, x + 64, y + d, until.width, c); });
      y += until.height + gap;
    }
    if (note) show(start + 1.1, (d) => put(ctx, note, area.x, y + d, w, c, 'center', c.dim));
  },

  swot(ctx, v, area, t, e, c) {
    if (v.sides.length) board(ctx, v.sides, area, t, e, c, ['green', 'orange', 'blue', 'red'], false);
  },
};
