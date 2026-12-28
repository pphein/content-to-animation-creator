// Draws the workflow blocks of business.js: process, cycle, lanes, kanban and
// checklist. Same rules as render-business.js.
import { card, edge, inkOn, latest, parted, put, sameSize, since, wordSize } from './business-parts.js';
import { TAU, box, clamp, dot, faded, line, smooth } from './motion-parts.js';
import { drawIcon, fit, layout } from './text.js';

const named = (items) => items.map((item) => { const [icon, label] = parted(item.label); return { icon, label, value: item.value }; });

// An arrow along points. `p` is how much of it can be seen.
function arrow(ctx, pts, p, color, width = 7) {
  if (p <= 0) return;
  const long = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = long.reduce((a, b) => a + b, 0) * p;
  const seen = [pts[0]];
  for (let i = 0; i < long.length && left > 0; i++) {
    const k = long[i] ? Math.min(1, left / long[i]) : 1;
    seen.push(pts[i].map((v, a) => v + (pts[i + 1][a] - v) * k));
    left -= long[i];
  }
  line(ctx, seen, width, color);
  const [x, y] = seen.at(-1);
  const from = seen.findLast((q) => Math.hypot(q[0] - x, q[1] - y) > 0.5);
  if (!from) return;
  const a = Math.atan2(y - from[1], x - from[0]);
  const s = width * 2;
  line(ctx, [[x - Math.cos(a - 0.7) * s, y - Math.sin(a - 0.7) * s], [x, y], [x - Math.cos(a + 0.7) * s, y - Math.sin(a + 0.7) * s]], width, color);
}

// The number or the icon of a step.
function badge(ctx, q, i, x, y, r, c, on) {
  dot(ctx, x, y, r, on ? c.accent : c.line);
  const ink = inkOn(on ? c.accent : c.line);
  if (q.icon) drawIcon(ctx, q.icon, x - r * 0.62, y - r * 0.62, r * 1.24, ink);
  else { const l = layout(String(i + 1), { size: r * 1.05, weight: 700, maxWidth: r * 2 }); put(ctx, l, x - r, y - l.height / 2, r * 2, c, 'center', ink); }
}

// A name and what belongs to it, centered in a card with the badge above.
function tile(ctx, q, i, x, y, w, h, c, on, all) {
  const r = Math.min(46, h * 0.16);
  const room = h - r * 2 - 62;
  const both = all.some((o) => o.value);
  const label = layout(q.label, { size: sameSize(all.map((o) => o.label), { max: 46, min: 20, weight: 700, maxWidth: w - 36, maxHeight: both ? room * 0.55 : room }), weight: 700, maxWidth: w - 36 });
  const value = q.value && layout(q.value, { size: sameSize(all.map((o) => o.value), { max: 36, min: 20, weight: 400, maxWidth: w - 36, maxHeight: room * 0.45 }), weight: 400, maxWidth: w - 36 });
  card(ctx, x, y, w, h, c);
  if (on) edge(ctx, x, y, w, h, c, c.accent);
  const top = y + (h - r * 2 - 16 - label.height - (value ? value.height + 4 : 0)) / 2;
  badge(ctx, q, i, x + w / 2, top + r, r, c, on);
  put(ctx, label, x + 18, top + r * 2 + 16, w - 36, c, 'center');
  if (value) put(ctx, value, x + 18, top + r * 2 + 20 + label.height, w - 36, c, 'center', c.dim);
}

// The same in a row, with the badge on the left.
export function row(ctx, q, i, x, y, w, h, c, on, all) {
  const r = Math.min(46, h * 0.32);
  const left = r * 2 + 58;
  const room = w - left - 24;
  const label = layout(q.label, { size: sameSize(all.map((o) => o.label), { max: 52, min: 24, weight: 700, maxWidth: room, maxHeight: all.some((o) => o.value) ? h * 0.46 : h - 20 }), weight: 700, maxWidth: room });
  const value = q.value && layout(q.value, { size: sameSize(all.map((o) => o.value), { max: 40, min: 20, weight: 400, maxWidth: room, maxHeight: h * 0.46 }), weight: 400, maxWidth: room });
  card(ctx, x, y, w, h, c);
  if (on) edge(ctx, x, y, w, h, c, c.accent);
  badge(ctx, q, i, x + 30 + r, y + h / 2, r, c, on);
  const top = y + (h - label.height - (value ? value.height : 0)) / 2;
  put(ctx, label, x + left, top, w - left, c);
  if (value) put(ctx, value, x + left, top + label.height, w - left, c, 'left', c.dim);
}

// Lists next to each other, or two and two. `cards`: each item is a small card.
export function board(ctx, sides, area, t, e, c, tones, cards) {
  const n = sides.length;
  const wideArea = area.w > area.h * 1.4;
  const cols = n === 4 && (!wideArea || !cards) ? 2 : n;
  const rows = Math.ceil(n / cols);
  const gap = 24;
  const w = (area.w - gap * (cols - 1)) / cols;
  const most = (area.h - gap * (rows - 1)) / rows;
  const head = Math.min(96, most * 0.24);
  const pad = 18;
  const inner = cards ? 16 : 0;
  const mark = cards ? 0 : 34;
  let size = Math.max(22, Math.min(46, wordSize(sides.flatMap((s) => s.items), 600, w - pad * 2 - inner * 2 - mark)));
  let ls, total, step;
  do {
    step = size * 0.4;
    ls = sides.map((s) => s.items.map((item) => layout(item, { size, weight: 600, maxWidth: w - pad * 2 - inner * 2 - mark })));
    total = Math.max(0, ...ls.map((side) => side.reduce((sum, l) => sum + l.height + inner * 2 + step, 0)));
    size -= 2;
  } while (total > most - head - pad * 2 && size >= 22);
  const h = Math.min(most, head + pad * 2 + Math.max(total, 60));
  const top = area.y + (area.h - h * rows - gap * (rows - 1)) / 2;
  sides.forEach((side, i) => {
    const tone = c.tones[tones[i % tones.length]];
    const [icon, name] = parted(side.name);
    const p = since(t, e.cues[i]);
    const x = area.x + (i % cols) * (w + gap);
    const y = top + Math.floor(i / cols) * (h + gap) + 40 * (1 - p);
    faded(ctx, p, () => {
      card(ctx, x, y, w, h, c);
      const r = Math.min(26 * c.radius, head / 2);
      box(ctx, x, y, w, head, [r, r, 0, 0], tone);
      const wide = icon ? head * 0.5 + 12 : 0;
      const l = fit(name, { max: 48, min: 22, weight: 700, maxWidth: w - 28 - wide, maxLines: 1 });
      const left = x + (w - l.width - wide) / 2;
      if (icon) drawIcon(ctx, icon, left, y + head * 0.25, head * 0.5, inkOn(tone));
      put(ctx, l, left + wide, y + (head - l.height) / 2, l.width, { ...c, accent: inkOn(tone) }, 'left', inkOn(tone));
      let at = y + head + pad;
      ls[i].forEach((text, k) => {
        const q = since(t, e.cues[i] + 0.25 + k * 0.2);
        const tall = text.height + inner * 2;
        faded(ctx, q, () => {
          const d = 16 * (1 - q);
          if (cards) { box(ctx, x + pad, at + d, w - pad * 2, tall, 14 * c.radius, c.bg); box(ctx, x + pad, at + d + 8, 6, tall - 16, 3, tone); } else dot(ctx, x + pad + 10, at + d + text.lineHeight / 2, 8, tone);
          put(ctx, text, x + pad + inner + mark, at + inner + d, text.width, c);
        });
        at += tall + step;
      });
    });
  });
}

export const DRAW_WORKFLOW = {
  process(ctx, v, area, t, e, c) {
    const items = named(v.items);
    const n = items.length;
    if (!n) return;
    const now = latest(e, t);
    if (area.w > area.h * 1.4 && n <= 6) {
      const gap = 58;
      const w = Math.min(440, (area.w - gap * (n - 1)) / n);
      const h = Math.min(400, area.h);
      const x0 = area.x + (area.w - w * n - gap * (n - 1)) / 2;
      const y = area.y + (area.h - h) / 2;
      items.forEach((q, i) => {
        const p = since(t, e.cues[i]);
        const x = x0 + i * (w + gap);
        if (i) arrow(ctx, [[x - gap + 10, y + h / 2], [x - 12, y + h / 2]], since(t, e.cues[i], 0.3), c.accent);
        faded(ctx, p, () => tile(ctx, q, i, x, y + 40 * (1 - p), w, h, c, i === now, items));
      });
      return;
    }
    const gap = Math.min(56, (area.h / n) * 0.28);
    const h = Math.min(200, (area.h - gap * (n - 1)) / n);
    const y0 = area.y + (area.h - h * n - gap * (n - 1)) / 2;
    items.forEach((q, i) => {
      const p = since(t, e.cues[i]);
      const y = y0 + i * (h + gap);
      if (i) arrow(ctx, [[area.x + area.w / 2, y - gap + 8], [area.x + area.w / 2, y - 10]], since(t, e.cues[i], 0.3), c.accent, Math.min(7, gap / 6));
      faded(ctx, p, () => row(ctx, q, i, area.x + 40 * (1 - p), y, area.w, h, c, i === now, items));
    });
  },

  cycle(ctx, v, area, t, e, c) {
    const items = named(v.items);
    const n = items.length;
    if (!n) return;
    const now = latest(e, t);
    const w = Math.min(420, area.w * 0.37);
    const high = Math.min(area.h, 980);
    // With six steps in a narrow place, the cards on the sides must not touch the top one.
    const h = Math.min(260, high * (n > 4 ? 0.23 : 0.3), n > 5 && (area.w - w) * 0.433 < w ? (high - 60) / 5 : Infinity);
    const [cx, cy] = [area.x + area.w / 2, area.y + area.h / 2];
    const [rx, ry] = [(area.w - w) / 2, (high - h) / 2];
    const at = (a) => [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    const angle = (i) => -Math.PI / 2 + (i * TAU) / n;
    const arc = (from, to, width, color) => {
      if (to <= from) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, from, to);
      ctx.stroke();
    };
    // The way back to the first step closes the circle.
    const back = n > 1 ? smooth((t - e.cues[n - 1] - 0.5) / 0.7) : 0;
    faded(ctx, since(t, 0.1), () => arc(0, TAU, 6, c.line));
    if (now >= 0) arc(angle(0), angle(Math.max(0, now - 1 + since(t, e.cues[now], 0.6)) + back), 9, c.accent);
    if (back >= 1) {
      const run = t - e.cues[n - 1] - 1.2;
      for (const k of [0, 0.5]) dot(ctx, ...at(angle(0) + (run / 5 + k) * TAU), 15, c.hot);
    }
    const s = Math.min(150, high * 0.17);
    faded(ctx, since(t, 0.2), () => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.9);
      drawIcon(ctx, 'refresh', -s / 2, -s / 2, s, c.accent);
      ctx.restore();
    });
    items.forEach((q, i) => {
      const p = since(t, e.cues[i]);
      const [x, y] = at(angle(i));
      faded(ctx, p, () => tile(ctx, q, i, x - w / 2, y - h / 2 + 30 * (1 - p), w, h, c, i === now, items));
    });
  },

  // Who does what: each team has a lane, and the work moves between them.
  lanes(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const teams = [...new Set(v.items.map((i) => i.label))];
    const now = latest(e, t);
    const wide = area.w > area.h * 1.4 && area.w > 1000;
    const k = teams.length;
    const tone = (i) => c.tones[['blue', 'orange', 'green', 'purple', 'pink', 'yellow'][i % 6]];
    // Lanes go down on a tall screen, and across on a wide one.
    const head = wide ? 250 : 96;
    const lane = wide ? Math.min(220, area.h / k) : area.w / k;
    const y0 = wide ? area.y + (area.h - lane * k) / 2 : area.y;
    const slot = wide ? (area.w - head) / n : Math.min(210, (area.h - head) / n);
    const top = wide ? y0 : area.y + (area.h - head - slot * n) / 2;
    const heads = teams.map(parted);
    const o = { max: 44, min: 18, weight: 700, maxWidth: (wide ? head : lane) - (heads.some(([icon]) => icon) ? 82 : 28), maxLines: wide ? 2 : 1 };
    const nameSize = sameSize(heads.map(([, name]) => name), o);
    const names = heads.map(([icon, name]) => ({ icon, l: layout(name, { size: nameSize, weight: 700, maxWidth: o.maxWidth }) }));
    faded(ctx, since(t, 0.05), () => teams.forEach((_, i) => {
      const [x, y, w, h] = wide ? [area.x, y0 + i * lane, area.w, lane] : [area.x + i * lane, top, lane, head + slot * n];
      faded(ctx, 0.5, () => box(ctx, x + 4, y + 4, w - 8, h - 8, 22 * c.radius, c.panel));
      const [hw, hh] = wide ? [head - 8, h - 8] : [w - 8, head - 12];
      box(ctx, x + 4, y + 4, hw, hh, 22 * c.radius, tone(i));
      const { icon, l } = names[i];
      const all = l.width + (icon ? 52 : 0);
      const left = x + 4 + (hw - all) / 2;
      if (icon) drawIcon(ctx, icon, left, y + 4 + hh / 2 - 21, 42, inkOn(tone(i)));
      put(ctx, l, left + (icon ? 52 : 0), y + 4 + (hh - l.height) / 2, l.width, { ...c, accent: inkOn(tone(i)) }, 'center', inkOn(tone(i)));
    }));
    const pad = wide ? Math.min(26, slot * 0.1) : Math.min(24, slot * 0.14);
    const places = v.items.map((item, i) => {
      const team = teams.indexOf(item.label);
      return wide ? { team, x: area.x + head + i * slot + pad, y: y0 + team * lane + 18, w: slot - pad * 2, h: lane - 36 }
        : { team, x: area.x + team * lane + 16, y: top + head + i * slot + pad, w: lane - 32, h: slot - pad * 2 };
    });
    const size = sameSize(v.items.map((item) => item.value), { max: 42, min: 20, weight: 600, maxWidth: places[0].w - 20, maxHeight: places[0].h - 16 });
    places.forEach((b, i) => {
      const p = since(t, e.cues[i]);
      if (i) {
        const a = places[i - 1];
        const mid = wide ? a.x + a.w + pad : a.y + a.h + pad;
        const from = wide ? [a.x + a.w, a.y + a.h / 2] : [a.x + a.w / 2, a.y + a.h];
        const to = wide ? [b.x - 5, b.y + b.h / 2] : [b.x + b.w / 2, b.y - 5];
        arrow(ctx, wide ? [from, [mid, from[1]], [mid, to[1]], to] : [from, [from[0], mid], [to[0], mid], to], smooth((t - e.cues[i]) / 0.45), c.accent, 6);
      }
      faded(ctx, since(t, e.cues[i] + (i ? 0.3 : 0)), () => {
        box(ctx, b.x, b.y, b.w, b.h, 16 * c.radius, c.bg);
        ctx.strokeStyle = i === now ? c.accent : tone(b.team);
        ctx.lineWidth = i === now ? 7 : 4;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 16 * c.radius);
        ctx.stroke();
        const l = layout(v.items[i].value, { size, weight: 600, maxWidth: b.w - 20 });
        put(ctx, l, b.x + 10, b.y + (b.h - l.height) / 2 + 10 * (1 - p), b.w - 20, c, 'center');
      });
    });
  },

  kanban(ctx, v, area, t, e, c) {
    const n = v.sides.length;
    if (n) board(ctx, v.sides, area, t, e, c, n > 1 ? ['gray', 'blue', 'orange', 'purple'].slice(0, n - 1).concat('green') : ['blue'], true);
  },

  checklist(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const left = 104;
    const bar = 78;
    let size = 58;
    let ls, tall;
    do {
      ls = v.items.map((i) => layout(i.label, { size, weight: 600, maxWidth: area.w - left - 24 }));
      tall = Math.max(...ls.map((l) => l.height)) + size * 0.8;
      size -= 2;
    } while (tall * n + 16 * (n - 1) + bar > area.h && size >= 24);
    let y = area.y + (area.h - tall * n - 16 * (n - 1) - bar) / 2;
    // The bar shows how much is done.
    const done = v.items.reduce((sum, item, i) => sum + (item.done ? smooth((t - e.cues[i] - 0.35) / 0.3) : 0), 0);
    const count = layout(`${Math.floor(done + 0.01)}/${n}`, { size: 40, weight: 700, maxWidth: 200 });
    const w = area.w - 130;
    faded(ctx, since(t, 0.05), () => {
      box(ctx, area.x, y + 14, w, 24, 12 * c.radius, c.panel);
      if (done > 0) box(ctx, area.x, y + 14, w * (done / n), 24, Math.min(12 * c.radius, (w * done) / n / 2), c.tones.green);
      put(ctx, count, area.x + w + 10, y + 26 - count.height / 2, 120, c, 'center', c.tones.green);
    });
    y += bar;
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i]);
      const at = y + i * (tall + 16);
      const q = item.done ? clamp((t - e.cues[i] - 0.35) / 0.3) : 0;
      faded(ctx, p, () => {
        const x = area.x + 40 * (1 - p);
        card(ctx, x, at, area.w, tall, c);
        const [bx, by] = [x + 28, at + tall / 2 - 26];
        ctx.strokeStyle = item.done ? c.tones.green : c.dim;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(bx, by, 52, 52, 14 * c.radius);
        ctx.stroke();
        faded(ctx, q, () => box(ctx, bx, by, 52, 52, 14 * c.radius, c.tones.green));
        if (q) {
          const pts = [[bx + 12, by + 27], [bx + 22, by + 38], [bx + 41, by + 15]];
          const k = Math.max(0, q * 2 - 1);
          line(ctx, q < 0.5 ? [pts[0], pts[0].map((a, j) => a + (pts[1][j] - a) * q * 2)] : [pts[0], pts[1], pts[1].map((a, j) => a + (pts[2][j] - a) * k)], 7, inkOn(c.tones.green));
        }
        put(ctx, ls[i], x + left, at + (tall - ls[i].height) / 2, area.w - left, c, 'left', item.done ? c.text : c.dim);
      });
    });
  },
};
