// Draws the match, league, lineup and fixtures blocks of football.js. Same rules as
// render-business.js.
import { card, inkOn, put, since } from './business-parts.js';
import { clubFor, teamFor } from './football-clubs.js';
import { plain } from './markup.js';
import { drawMotion, motionFor } from './motion.js';
import { badge } from './motion-football.js';
import { at, box, clamp, cross, dot, faded, line, ring, smooth, tick } from './motion-parts.js';
import { baseFont, fit, layout } from './text.js';

const shown = (text) => { const s = plain(text).replace(/:[a-z0-9-]+:\s*/g, '').trim(); return s || text; };
// The badge of a team. In a table, `:footballer: Name` shows that drawing instead.
function mark(ctx, label, x, y, size, t, c) {
  const name = /^:([a-z0-9-]+):/.exec(label)?.[1];
  const drawing = name && !clubFor(name) && motionFor(name);
  if (drawing) drawMotion(ctx, drawing, x, y, size, t, c, baseFont(), { name: drawing }); else crest(ctx, label, x, y, size, t);
}
const crest = (ctx, name, x, y, size, t) => at(ctx, x, y, size / 200, () => badge(ctx, teamFor(name), baseFont(), t));
const one = (text, max, maxWidth, weight = 700) => fit(text, { max, min: 14, weight, maxWidth, maxLines: 1 });
const mid = (ctx, l, x, y, w, c, align = 'left', color) => put(ctx, l, x, y - l.height / 2, w, c, align, color);
const pop = (t, from) => { const p = clamp((t - from) / 0.5); return p <= 0 ? 1 : 1 + 0.35 * Math.sin(p * Math.PI) * (1 - p); };

// The title above a block and the note below it. Gives the room that is left.
function framed(ctx, v, area, t, c, k) {
  let { y, h } = area;
  if (v.title) {
    const l = fit(v.title, { max: 62 * k, min: 24, weight: 700, maxWidth: area.w, maxLines: 2 });
    faded(ctx, since(t, 0.05), () => put(ctx, l, area.x, y, area.w, c, 'center', c.accent));
    y += l.height + 26 * k; h -= l.height + 26 * k;
  }
  if (v.note) {
    const l = fit(v.note, { max: 36 * k, min: 20, weight: 600, maxWidth: area.w, maxLines: 2 });
    faded(ctx, since(t, 0.4), () => put(ctx, l, area.x, area.y + area.h - l.height, area.w, c, 'center', c.dim));
    h -= l.height + 22 * k;
  }
  return { ...area, y, h };
}

// A small sign for what happened, around x and y.
function sign(ctx, kind, x, y, r, c) {
  if (kind === 'yellow' || kind === 'red') { box(ctx, x - r * 0.62, y - r * 0.9, r * 1.24, r * 1.8, r * 0.2, kind === 'red' ? '#E5283A' : '#FFD42E'); return; }
  if (kind === 'sub') { for (const [s, color] of [[-1, c.tones.red], [1, c.tones.green]]) { const a = x + s * r * 0.45; line(ctx, [[a, y + s * r * 0.75], [a, y - s * r * 0.75]], r * 0.24, color); line(ctx, [[a - r * 0.34, y - s * r * 0.35], [a, y - s * r * 0.78], [a + r * 0.34, y - s * r * 0.35]], r * 0.24, color); } return; }
  if (kind === 'var') { box(ctx, x - r, y - r * 0.75, r * 2, r * 1.5, r * 0.25, c.accent); const l = one('VAR', r * 0.9, r * 1.8); mid(ctx, l, x - r, y, r * 2, c, 'center', c.onAccent); return; }
  dot(ctx, x, y, r, '#FFFFFF');
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * Math.PI * 2) / 5; dot(ctx, x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, r * 0.2, '#2B2233'); }
  dot(ctx, x, y, r * 0.32, '#2B2233');
  ring(ctx, x, y, r, Math.max(2, r * 0.1), '#2B2233');
  if (kind === 'own' || kind === 'miss') cross(ctx, x + r * 0.7, y + r * 0.6, r * 0.42, r * 0.26, c.tones.red);
}

export const DRAW_FOOTBALL = {
  match(ctx, v, area, t, e, c) {
    if (!v.teams) return;
    const wide = area.w > area.h * 1.3;
    const k = Math.min(1, area.h / (wide ? 640 : 900));
    const room = framed(ctx, v, area, t, c, k);
    const n = v.items.length;
    const head = Math.min(n ? room.h * (wide ? 0.52 : 0.44) : room.h * 0.8, (wide ? 420 : 430) * k + 40);
    const rowH = n ? Math.min(92 * k, (room.h - head - 24 * k) / n) : 0;
    const top = room.y + (room.h - head - (n ? 24 * k + rowH * n : 0)) / 2;
    const p = since(t, 0.05, 0.6);
    const side = area.w * 0.32;
    faded(ctx, p, () => {
      card(ctx, area.x, top, area.w, head, c);
      const size = Math.min(side * 0.72, head * 0.52);
      const cy = top + head * 0.38;
      v.teams.forEach((team, i) => {
        const cx = i ? area.x + area.w - side / 2 - 10 : area.x + side / 2 + 10;
        crest(ctx, team, cx + (i ? 60 : -60) * (1 - p), cy, size, t);
        const l = fit(shown(team), { max: 50 * k, min: 18, weight: 700, maxWidth: side - 8, maxLines: 2 });
        put(ctx, l, cx - side / 2, cy + size / 2 + 18 * k, side, c, 'center');
      });
      const step = e.cues.findLastIndex((q) => t >= q);
      const score = !v.score ? null : v.steps ? (step < 0 ? [0, 0] : v.steps[step]) : v.score;
      const goal = v.steps && step >= 0 && ['goal', 'own'].includes(v.items[step].kind);
      const l = one(score ? `${score[0]} - ${score[1]}` : 'VS', 150 * k, area.w - side * 2 - 20);
      at(ctx, area.x + area.w / 2, cy, goal ? pop(t, e.cues[step]) : 1, () => mid(ctx, l, -area.w / 2, 0, area.w, c, 'center', c.accent));
      const below = [v.time, v.place].filter(Boolean);
      below.forEach((text, i) => {
        const q = one(text, (i || !v.time ? 34 : 42) * k, area.w - side * 2 - 64 * k, i || !v.time ? 600 : 700);
        const y = cy + l.height / 2 + (26 + i * 54) * k;
        if (!i && v.time) { const w = q.width + 44 * k; box(ctx, area.x + (area.w - w) / 2, y - q.height / 2 - 5 * k, w, q.height + 10 * k, 40, c.accent); mid(ctx, q, area.x, y, area.w, c, 'center', c.onAccent); } else mid(ctx, q, area.x, y, area.w, c, 'center', c.dim);
      });
    });
    // Each event is on the side of its team.
    const middle = area.x + area.w / 2;
    if (n) faded(ctx, p, () => line(ctx, [[middle, top + head + 24 * k], [middle, top + head + 24 * k + rowH * n * clamp((t - 0.4) / 0.6)]], 4 * k, c.line));
    v.items.forEach((item, i) => {
      const q = since(t, e.cues[i], 0.4);
      if (!q) return;
      const s = item.side ? 1 : -1;
      const y = top + head + 24 * k + rowH * (i + 0.5);
      faded(ctx, q, () => {
        const m = one(item.minute, 34 * k, 100 * k);
        const w = Math.max(m.width + 26 * k, 74 * k);
        box(ctx, middle - w / 2, y - rowH * 0.32, w, rowH * 0.64, 14 * c.radius, c.panel);
        mid(ctx, m, middle - w / 2, y, w, c, 'center', c.accent);
        const r = Math.min(24 * k, rowH * 0.28);
        const x = middle + s * (w / 2 + 22 * k + r) + s * 40 * (1 - q);
        sign(ctx, item.kind, x, y, r, c);
        const space = area.w / 2 - w / 2 - 44 * k - r * 2;
        const l = one(item.label + (item.penalty ? ' (P)' : ''), 42 * k, space, 600);
        if (s > 0) mid(ctx, l, x + r + 16 * k, y, space, c); else mid(ctx, l, x - r - 16 * k - l.width, y, l.width + 2, c);
      });
    });
  },

  league(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const k = Math.min(1, area.h / 900);
    const room = framed(ctx, v, area, t, c, k);
    // A long table has two halves next to each other when the picture is wide.
    const halves = area.w > area.h * 1.3 && n > 10 ? 2 : 1;
    const rows = Math.ceil(n / halves);
    const gap = 40;
    const W = (area.w - gap * (halves - 1)) / halves;
    const h = Math.min(104 * k, room.h / (rows + 0.8));
    const top = room.y + (room.h - h * (rows + 0.8)) / 2;
    const size = Math.min(42, h * (rows > 12 ? 0.54 : 0.46));
    const small = (text, max, maxWidth, weight = 700) => fit(text, { max, min: 8, weight, maxWidth, maxLines: 1 });
    const wide = (text, s, weight = 700) => layout(text, { size: s, weight, maxWidth: 9999 }).width;
    const cols = v.columns.length;
    const most = Math.max(...v.items.flatMap((i) => i.values.map((x) => wide(x, size))), ...v.columns.map((x) => wide(x, size * 0.8)));
    const cw = Math.min((W * 0.6) / cols, most + size * 0.7);
    const place = 20 + size * 1.5;
    const names = v.items.map((i) => shown(i.label));
    const space = W - 14 - cols * cw - place - h * 0.86 - 8;
    // All names have the same size.
    const same = Math.min(...names.map((text) => small(text, size, space, 600).size));
    for (let s = 0; s < halves; s++) faded(ctx, since(t, 0.05), () => v.columns.forEach((text, i) => { const l = small(text, size * 0.8, cw); mid(ctx, l, area.x + s * (W + gap) + W - 14 - (cols - i) * cw, top + h * 0.4, cw, c, 'center', c.dim); }));
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i], 0.4);
      if (!p) return;
      const x = area.x + Math.floor(i / rows) * (W + gap);
      const y = top + h * (0.8 + (i % rows));
      const right = x + W - 14;
      faded(ctx, p, () => at(ctx, 50 * (1 - p), 0, 1, () => {
        const zone = v.top && i < v.top ? c.tones.green : v.bottom && i >= n - v.bottom ? c.tones.red : null;
        if ((i % rows) % 2 === 0 || zone) box(ctx, x, y + 2, W, h - 4, 12 * c.radius, c.panel);
        if (zone) box(ctx, x, y + 2, 9, h - 4, 4, zone);
        mid(ctx, small(String(i + 1), size, place - 14), x + 12, y + h / 2, place - 12, c, 'center', zone ?? c.dim);
        mark(ctx, item.label, x + place + h * 0.38, y + h / 2, h * 0.8, t - e.cues[i], c);
        mid(ctx, layout(names[i], { size: same, weight: 600, maxWidth: space + 40 }), x + place + h * 0.86, y + h / 2, space + 40, c);
        item.values.forEach((text, j) => { const last = j === item.values.length - 1; mid(ctx, small(text, size, cw - 4, last ? 700 : 600), right - (cols - j) * cw, y + h / 2, cw, c, 'center', last ? c.accent : c.text); });
      }));
    });
  },

  lineup(ctx, v, area, t, e, c) {
    const rows = v.items.length;
    if (!rows) return;
    const k = Math.min(1, area.h / 900);
    const team = teamFor(v.team ?? v.title ?? '');
    const about = v.team ?? v.title;
    const named = { ...v, title: undefined, note: [v.coach && `Coach: ${v.coach}`, v.note].filter(Boolean).join(' · ') || undefined };
    let room = framed(ctx, named, area, t, c, k);
    const shape = v.items.slice(1).map((i) => i.players.length).join('-');
    if (about) {
      const high = 108 * k;
      faded(ctx, since(t, 0.05), () => {
        const l = one(shown(about), 58 * k, area.w - high - 40 - (shape ? 230 * k : 0));
        const all = high + 18 * k + l.width + (shape ? 200 * k : 0);
        const x = area.x + (area.w - all) / 2;
        crest(ctx, about, x + high / 2, room.y + high / 2, high, t);
        mid(ctx, l, x + high + 18 * k, room.y + high / 2, l.width + 4, c);
        if (shape) { const q = one(shape, 44 * k, 190 * k); mid(ctx, q, x + high + 40 * k + l.width, room.y + high / 2, 190 * k, c, 'left', c.accent); }
      });
      room = { ...room, y: room.y + high + 18 * k, h: room.h - high - 18 * k };
    }
    const wide = area.w > area.h * 1.3; // the team plays to the right
    const [W, H] = [area.w, room.h];
    faded(ctx, since(t, 0.1), () => {
      ctx.save();
      ctx.beginPath(); ctx.roundRect(room.x, room.y, W, H, 22 * c.radius); ctx.clip();
      box(ctx, room.x, room.y, W, H, 0, '#23824A');
      for (let i = 0; i < 5; i++) if (wide) box(ctx, room.x + (i * W) / 5, room.y, W / 10, H, 0, '#289153'); else box(ctx, room.x, room.y + (i * H) / 5, W, H / 10, 0, '#289153');
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= 0.75;
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4 * k; ctx.lineJoin = 'round';
      const m = 16 * k;
      ctx.beginPath(); ctx.rect(room.x + m, room.y + m, W - m * 2, H - m * 2);
      const [cx, cy] = [room.x + W / 2, room.y + H / 2];
      if (wide) { ctx.moveTo(cx, room.y + m); ctx.lineTo(cx, room.y + H - m); ctx.rect(room.x + m, cy - H * 0.24, W * 0.1, H * 0.48); ctx.rect(room.x + W - m - W * 0.1, cy - H * 0.24, W * 0.1, H * 0.48); } else { ctx.moveTo(room.x + m, cy); ctx.lineTo(room.x + W - m, cy); ctx.rect(cx - W * 0.24, room.y + m, W * 0.48, H * 0.09); ctx.rect(cx - W * 0.24, room.y + H - m - H * 0.09, W * 0.48, H * 0.09); }
      ctx.stroke();
      ring(ctx, cx, cy, Math.min(W, H) * 0.13, 4 * k, '#FFFFFF');
      ctx.restore();
    });
    const most = Math.max(...v.items.map((i) => i.players.length));
    const [long, across] = wide ? [W, H] : [H, W];
    const r = Math.min(46 * k, (long / rows) * (wide ? 0.24 : 0.25), (across / most) * 0.3);
    const step = across / most;
    const space = Math.min(wide ? long / rows - 8 : step - 8, 260 * k);
    const labels = v.items.flatMap((i) => i.players.map((p) => shown(p.label))).filter((s) => s && s !== '');
    const size = labels.length ? Math.max(14, Math.min(...labels.map((text) => one(text, 34 * k, space - 14, 700).size))) : 0;
    v.items.forEach((item, i) => {
      const q0 = e.cues[i];
      item.players.forEach((player, j) => {
        const p = since(t, q0 + j * 0.12, 0.5);
        if (!p) return;
        const a = (i + 0.5) / rows; // from the own goal
        const b = (j + 0.5) / item.players.length;
        const spread = item.players.length > 3 ? 1 : 0.86;
        const u = 0.5 + (b - 0.5) * spread;
        const [x, y] = wide ? [room.x + a * W, room.y + u * H] : [room.x + u * W, room.y + (1 - a) * H];
        faded(ctx, p, () => {
          const up = size ? r * 0.36 : 0;
          const fill = i ? team.main : '#F5C518';
          dot(ctx, x, y - up + 50 * (1 - p), r + 4 * k, '#FFFFFF');
          dot(ctx, x, y - up + 50 * (1 - p), r, fill);
          if (i && team.second !== '#FFFFFF') ring(ctx, x, y - up + 50 * (1 - p), r - 3 * k, 5 * k, team.second);
          const l = player.number && one(player.number, r * 1.1, r * 1.7);
          if (l) mid(ctx, l, x - r, y - up + 50 * (1 - p), r * 2, c, 'center', inkOn(fill));
          if (player.label) {
            const name = layout(shown(player.label), { size, weight: 700, maxWidth: 999 });
            const w = name.width + 18 * k;
            const ny = y - up + r + 8 * k + name.height / 2;
            const nx = Math.max(room.x + 4, Math.min(room.x + W - w - 4, x - w / 2));
            box(ctx, nx, ny - name.height / 2, w, name.height, 10, 'rgba(16,24,40,.82)');
            mid(ctx, name, nx, ny, w, c, 'center', '#FFFFFF');
          }
        });
      });
    });
  },

  fixtures(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const k = Math.min(1, area.h / 900);
    const room = framed(ctx, v, area, t, c, k);
    const cols = area.w > area.h * 1.5 && n > 3 ? 2 : 1;
    const rows = Math.ceil(n / cols);
    const gap = 18 * k;
    const w = (area.w - gap * (cols - 1)) / cols;
    const h = Math.min(170 * k, (room.h - gap * (rows - 1)) / rows);
    const top = room.y + (room.h - h * rows - gap * (rows - 1)) / 2;
    const middle = w * 0.27;
    const space = (w - middle) / 2 - h * 0.62 - 26 * k;
    // The longest word fits, so no name is cut inside a word.
    const longest = (text) => Math.max(...shown(text).split(/\s+/).map((word) => layout(word, { size: 40, weight: 700, maxWidth: 9999 }).width));
    const size = Math.max(14, Math.min(...v.items.flatMap((i) => i.teams.map((text) => Math.min((40 * (space - 4)) / longest(text), fit(shown(text), { max: 44 * k, min: 14, weight: 700, maxWidth: space, maxLines: 2, maxHeight: h * 0.8 }).size)))));
    v.items.forEach((item, i) => {
      const p = since(t, e.cues[i], 0.45);
      if (!p) return;
      const x = area.x + (i % cols) * (w + gap);
      const y = top + Math.floor(i / cols) * (h + gap) + 40 * (1 - p);
      faded(ctx, p, () => {
        card(ctx, x, y, w, h, c);
        item.teams.forEach((team, j) => {
          const cx = j ? x + w - 14 * k - h * 0.31 : x + 14 * k + h * 0.31;
          crest(ctx, team, cx, y + h / 2, h * 0.7, t - e.cues[i]);
          const l = layout(shown(team), { size, weight: 700, maxWidth: space });
          if (j) mid(ctx, l, x + w / 2 + middle / 2, y + h / 2, space, c, 'right'); else mid(ctx, l, x + 14 * k + h * 0.62 + 12 * k, y + h / 2, space, c);
        });
        const big = one(item.score ? `${item.score[0]} - ${item.score[1]}` : 'VS', 58 * k, middle - 10);
        const small = item.value && one(item.value, 34 * k, middle - 24, 600);
        mid(ctx, big, x + (w - middle) / 2, y + h / 2 - (small ? h * 0.17 : 0), middle, c, 'center', c.accent);
        if (small) mid(ctx, small, x + (w - middle) / 2, y + h * 0.74, middle, c, 'center', c.text);
      });
    });
  },
};
