// Draws the hook, poll, quiz, comment, chat, follow and top blocks of business.js, for short
// videos on TikTok and Facebook. Same rules as render-business.js.
import { COLORS, card, edge, inkOn, latest, parted, put, sameSize, since } from './business-parts.js';
import { TAU, at, box, clamp, cross, dot, faded, line, ring, smooth, tick, wave } from './motion-parts.js';
import { FOLLOW_ICONS, numberIn } from './business.js';
import { heart } from './motion-figure.js';
import { drawChat } from './render-chat.js';
import { messagePhoto } from './render-picture.js';
import { baseFont, drawIcon, fit, layout } from './text.js';

const LETTERS = 'ABCDEF';
// Grows past its size for a moment, then settles.
const pop = (t, from) => { const p = clamp((t - from) / 0.34); return p <= 0 ? 0 : 1 + 0.5 * (1 - p) ** 2 * Math.cos(p * 5); };
const letter = (ctx, text, x, y, r, fill) => {
  dot(ctx, x, y, r, fill);
  ctx.font = `700 ${r * 1.15}px ${baseFont()}`;
  ctx.fillStyle = inkOn(fill);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + r * 0.06);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
};

// The question and its answers, for a poll and a quiz. `right` is 0 to 1 when
// the answer is shown. Below them is room for `foot` pixels.
function choices(ctx, v, area, t, e, c, { foot, shown = 0, shares }) {
  const k = Math.min(1, area.h / 900);
  const n = v.items.length;
  const cols = area.w > area.h * 1.3 && n > 1 ? 2 : 1;
  const rows = Math.ceil(n / cols);
  const gap = 24 * k;
  const q = v.question && fit(v.question, { max: 80 * k, min: 28, weight: 700, maxWidth: area.w, maxHeight: area.h * 0.32 });
  const head = q ? q.height + 40 * k : 0;
  const w = (area.w - gap * (cols - 1)) / cols;
  const h = Math.min(170 * k, (area.h - head - foot - gap * (rows - 1)) / rows);
  const top = area.y + (area.h - head - foot - h * rows - gap * (rows - 1)) / 2;
  if (q) { const p = since(t, 0.05); faded(ctx, p, () => put(ctx, q, area.x, top + 26 * (1 - p), area.w, c, 'center')); }
  const r = Math.min(44 * k, h * 0.34);
  const inside = w - r * 2 - 70 - (shares ? 130 * k : 0) - (v.right !== undefined ? r * 1.6 : 0);
  const size = sameSize(v.items.map((i) => i.label), { max: 54 * k, min: 22, weight: 600, maxWidth: inside, maxHeight: h - 20 });
  v.items.forEach((item, i) => {
    const p = since(t, e.cues[i] ?? 0);
    if (!p) return;
    const good = i === v.right;
    const x = area.x + (i % cols) * (w + gap) + (i === n - 1 && n % cols ? (w + gap) / 2 : 0);
    const y = top + head + Math.floor(i / cols) * (h + gap) + 36 * (1 - p);
    const tone = c.tones[COLORS[i % COLORS.length]];
    const grow = good && shown ? 1 + 0.03 * Math.sin(shown * Math.PI) : 1;
    faded(ctx, p * (shown && !good ? 1 - 0.55 * shown : 1), () => at(ctx, x + w / 2, y + h / 2, grow, () => {
      const [left, up] = [-w / 2, -h / 2];
      card(ctx, left, up, w, h, c);
      if (shares) {
        const full = smooth((t - e.cues.at(-1) - 0.2) / Math.max(0.3, Math.min(1, e.dur - 0.6 - e.cues.at(-1))));
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(left, up, w, h, 26 * c.radius);
        ctx.clip();
        faded(ctx, 0.35, () => box(ctx, left, up, (w * shares[i] * full) / 100, h, 0, tone));
        ctx.restore();
        const l = layout(`${Math.round(shares[i] * full)}%`, { size: 46 * k, weight: 700, maxWidth: 200 });
        faded(ctx, full, () => put(ctx, l, left + w - l.width - 26, -l.height / 2, l.width, c));
      }
      if (good && shown) edge(ctx, left, up, w, h, c, c.tones.green, 8 * shown);
      letter(ctx, LETTERS[i], left + 26 + r, 0, r, good && shown > 0.5 ? c.tones.green : tone);
      const l = layout(item.label, { size, weight: 600, maxWidth: inside });
      put(ctx, l, left + r * 2 + 50, -l.height / 2, inside, c);
      if (shown) (good ? tick : cross)(ctx, left + w - 26 - r * 0.7, 0, r * 0.6 * shown, 9 * k, good ? c.tones.green : c.tones.red);
    }));
  });
  return { k, y: top + head + h * rows + gap * (rows - 1) };
}

export const DRAW_TREND = {
  hook(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const cx = area.x + area.w / 2;
    const cy = area.y + area.h / 2;
    const texts = v.items.map((i) => i.label);
    const pad = 34;
    const gap = 26;
    const o = { max: 150, min: 34, weight: 700, maxWidth: area.w - pad * 2, maxHeight: (area.h - gap * (n - 1)) / n - 30 };
    // One row for each line looks best, if the words are still large.
    const single = Math.min(...texts.map((text) => fit(text, { ...o, min: 20, maxLines: 1 }).size));
    const size = single >= 84 ? single : sameSize(texts, o);
    const ls = texts.map((text) => layout(text, { size, weight: 700, maxWidth: area.w - pad * 2 }));
    const all = ls.reduce((sum, l) => sum + l.height + 24, 0) + gap * (n - 1);
    // Lines fly out from the middle when words arrive.
    const beat = clamp((t - (e.cues[Math.max(0, now)] ?? 0)) / 0.6);
    if (now >= 0 && beat < 1) faded(ctx, (1 - beat) * 0.6, () => {
      for (let i = 0; i < 18; i++) {
        const a = (i * TAU) / 18;
        const [x, y] = [Math.cos(a), Math.sin(a) * Math.max(0.5, Math.min(1.3, area.h / area.w))];
        const from = area.w * (0.3 + 0.28 * beat);
        line(ctx, [[cx + x * from, cy + y * from], [cx + x * (from + 70), cy + y * (from + 70)]], 10 * (1 - beat) + 2, i % 2 ? c.accent : c.hot);
      }
    });
    let y = cy - all / 2;
    ls.forEach((l, i) => {
      const s = pop(t, e.cues[i]);
      const h = l.height + 24;
      const mid = y + h / 2;
      y += h + gap;
      if (!s) return;
      // The newest words are on a colored strip.
      const on = i === now ? smooth((t - e.cues[i]) / 0.2) : 1 - smooth((t - e.cues[i + 1]) / 0.25);
      const last = i === n - 1 ? 1 + 0.02 * wave(t - e.cues[i], 1.2) : 1;
      faded(ctx, clamp((t - e.cues[i]) / 0.12), () => at(ctx, cx, mid, s * last, () => {
        ctx.rotate((i % 2 ? 1 : -1) * 0.02 * on);
        const w = l.width + pad * 2;
        if (on < 1) faded(ctx, 1 - on, () => put(ctx, l, -area.w / 2, -l.height / 2, area.w, c, 'center'));
        if (on) faded(ctx, on, () => {
          box(ctx, -w / 2, -h / 2, w, h, 20 * c.radius, c.accent);
          put(ctx, l, -area.w / 2, -l.height / 2, area.w, { ...c, accent: c.onAccent, panel: c.accent }, 'center', c.onAccent);
        });
      }));
    });
  },

  poll(ctx, v, area, t, e, c) {
    if (!v.items.length) return;
    const k = Math.min(1, area.h / 900);
    const values = v.items.map((i) => numberIn(i.value));
    const sum = values.reduce((a, b) => a + b, 0);
    const shares = values.every((n) => n >= 0) && sum > 0 ? values.map((n) => (n / sum) * 100) : null;
    const { y } = choices(ctx, v, area, t, e, c, { foot: v.note ? 130 * k : 0, shares });
    if (!v.note) return;
    const p = since(t, e.cues.at(-1) + 0.5);
    const l = fit(v.note, { max: 46 * k, min: 22, weight: 600, maxWidth: area.w - 90, maxLines: 2, maxHeight: 100 * k });
    const x = area.x + (area.w - l.width - 66) / 2;
    faded(ctx, p, () => {
      const top = y + 34 * k + 6 * wave(t, 1.3);
      drawIcon(ctx, 'comments', x, top + l.height / 2 - 24, 48, c.accent);
      put(ctx, l, x + 66, top, l.width, c);
    });
  },

  quiz(ctx, v, area, t, e, c) {
    if (!v.items.length) return;
    const reveal = v.right === undefined ? Infinity : e.cues[v.items.length] ?? Infinity;
    // The thumbnail does not tell the answer.
    const shown = e.cover ? 0 : smooth((t - reveal) / 0.35);
    const k = Math.min(1, area.h / 900);
    const foot = 180 * k;
    const { y } = choices(ctx, v, area, t, e, c, { foot, shown });
    const cx = area.x + area.w / 2;
    const from = Math.max(reveal - v.time, (e.cues[v.items.length - 1] ?? 0) + 0.3);
    const left = reveal - t;
    if (!e.cover && t >= from && left > 0) {
      // A ring that gets shorter, with the seconds that are left.
      const r = 62 * k;
      const cy = y + 40 * k + r;
      const tone = left < 1 ? c.tones.red : c.accent;
      faded(ctx, clamp((t - from) / 0.25), () => {
        ring(ctx, cx, cy, r, 12 * k, c.panel);
        ctx.strokeStyle = tone;
        ctx.lineWidth = 12 * k;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(left / (reveal - from)));
        ctx.stroke();
        const beat = 1 + 0.18 * (1 - clamp((Math.ceil(left) - left) / 0.3));
        at(ctx, cx, cy, beat, () => { const l = layout(String(Math.ceil(left)), { size: 66 * k, weight: 700, maxWidth: 200 }); put(ctx, l, -100, -l.height / 2, 200, c, 'center'); });
      });
    }
    if (v.answer && shown) {
      const l = fit(v.answer, { max: 46 * k, min: 22, weight: 600, maxWidth: area.w, maxLines: 3, maxHeight: foot - 40 * k });
      faded(ctx, since(t, reveal + 0.3), () => put(ctx, l, area.x, y + 36 * k, area.w, c, 'center'));
    }
  },

  comment(ctx, v, area, t, e, c) {
    const k = Math.min(1, area.h / 760);
    const w = Math.min(area.w, 1100);
    const x = area.x + (area.w - w) / 2;
    const r = 46 * k;
    const wide = w - r * 2 - 100;
    const name = v.name && fit(v.name, { max: 38 * k, min: 20, weight: 700, maxWidth: wide, maxLines: 1 });
    const said = v.items.map((item, i) => fit(item.label, { max: (i ? 62 : 58) * k, min: 24, weight: i ? 700 : 600, maxWidth: i ? w - 80 : wide, maxHeight: area.h * (i ? 0.34 : 0.3) }));
    const likes = v.likes && layout(v.likes, { size: 34 * k, weight: 600, maxWidth: 300 });
    const h = said[0] ? said[0].height + (name ? name.height + 8 : 0) + (likes ? likes.height + 18 : 0) + 64 * k : 0;
    const h2 = said[1] ? said[1].height + 64 * k : 0;
    let y = area.y + (area.h - h - (h2 ? h2 + 46 * k : 0)) / 2;
    const p = said[0] ? since(t, e.cues[0]) : 0;
    if (p) faded(ctx, p, () => at(ctx, x, y + h, 0.8 + 0.2 * Math.min(1.05, pop(t, e.cues[0])), () => {
      ctx.translate(0, -h);
      card(ctx, 0, 0, w, h, c);
      const tone = c.tones.blue;
      const first = v.name && /^[a-z]/i.test(v.name) ? v.name[0].toUpperCase() : '';
      if (first) letter(ctx, first, 34 + r, 32 * k + r, r, tone);
      else { dot(ctx, 34 + r, 32 * k + r, r, tone); drawIcon(ctx, 'user', 34 + r * 0.4, 32 * k + r * 0.4, r * 1.2, inkOn(tone)); }
      let top = 32 * k;
      const left = r * 2 + 64;
      if (name) { put(ctx, name, left, top, wide, c, 'left', c.dim); top += name.height + 8; }
      put(ctx, said[0], left, top, wide, c);
      top += said[0].height + 18;
      if (likes) {
        heart(ctx, left + 20 * k, top + likes.height / 2, 42 * k * (1 + 0.18 * Math.max(0, wave(t, 1.1))), c.tones.red);
        put(ctx, likes, left + 54 * k, top, 300, c, 'left', c.dim);
      }
    }));
    if (!said[1]) return;
    y += h + 46 * k;
    const q = since(t, e.cues[1]);
    faded(ctx, q, () => at(ctx, x + w / 2, y + h2 / 2, pop(t, e.cues[1]) || 0.01, () => {
      box(ctx, -w / 2, -h2 / 2, w, h2, 26 * c.radius, c.accent);
      // It belongs to the comment above.
      ctx.fillStyle = c.accent;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 60, -h2 / 2 + 2);
      ctx.lineTo(-w / 2 + 84, -h2 / 2 - 30 * k);
      ctx.lineTo(-w / 2 + 120, -h2 / 2 + 2);
      ctx.fill();
      put(ctx, said[1], -w / 2 + 40, -said[1].height / 2, w - 80, { ...c, accent: c.onAccent, panel: c.accent }, 'left', c.onAccent);
    }));
  },

  chat(ctx, v, area, t, e, c) {
    if (v.app) { drawChat(ctx, v, area, t, e, c); return; }
    if (!v.items.length) return;
    const w = Math.min(area.w, 1000);
    const x = area.x + (area.w - w) / 2;
    const others = [...new Set(v.items.filter((i) => !i.mine).map((i) => i.who))];
    const title = v.title ?? others[0] ?? '';
    const k = Math.min(1, Math.max(0.6, area.h / 820));
    const head = title ? 110 * k : 0;
    const pad = 24 * k;
    const gap = 18 * k;
    const bubbles = v.items.map((item, i) => {
      const shot = item.photo !== undefined && messagePhoto(item, w * 0.62, Math.min(420 * k, area.h * 0.4));
      const l = item.label && fit(item.label, { max: 46 * k, min: 22, weight: 500, maxWidth: shot ? Math.max(shot.w - 40 * k, w * 0.4) : w * 0.74 - 60 * k, maxHeight: area.h * 0.5 });
      const name = others.length > 1 && !item.mine && v.items[i - 1]?.who !== item.who && layout(item.who, { size: 28 * k, weight: 600, maxWidth: w * 0.7 });
      return { ...item, l, name, shot, h: (l ? l.height + 30 * k : 0) + (shot ? shot.h + 16 * k : 0) + (name ? name.height : 0) };
    });
    let sum = pad;
    for (const b of bubbles) { b.y = sum; sum += b.h + gap; }
    const h = Math.min(area.h, head + sum - gap + pad);
    const y = area.y + (area.h - h) / 2;
    const view = h - head;
    // Someone else types for a moment before the message is there.
    const typing = (i) => (bubbles[i].mine ? e.cues[i] : Math.max(e.cues[i] - 0.9, i ? e.cues[i - 1] + 0.4 : 0));
    const goal = (i) => (i < 0 ? 0 : Math.max(0, bubbles[i].y + bubbles[i].h + pad - view));
    const now = bubbles.findLastIndex((_, i) => t >= typing(i));
    const up = now < 0 ? 0 : goal(now - 1) + (goal(now) - goal(now - 1)) * smooth((t - typing(now)) / 0.35);
    faded(ctx, since(t, 0), () => {
      card(ctx, x, y, w, h, c);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 26 * c.radius);
      ctx.clip();
      if (title) {
        const r = 34 * k;
        const tone = c.tones.blue;
        dot(ctx, x + pad + r, y + head / 2, r, tone);
        drawIcon(ctx, 'user', x + pad + r * 0.4, y + head / 2 - r * 0.6, r * 1.2, inkOn(tone));
        dot(ctx, x + pad + r * 1.75, y + head / 2 + r * 0.72, r * 0.26, c.tones.green);
        const l = fit(title, { max: 40 * k, min: 20, weight: 700, maxWidth: w - r * 2 - pad * 3, maxLines: 1 });
        put(ctx, l, x + pad * 2 + r * 2, y + (head - l.height) / 2, l.width, c);
        line(ctx, [[x, y + head], [x + w, y + head]], 3, c.line);
      }
      ctx.beginPath();
      ctx.rect(x, y + head, w, view);
      ctx.clip();
      bubbles.slice(0, now + 1).forEach((b, i) => {
        const top = y + head + b.y - up;
        const s = pop(t, e.cues[i]);
        if (!s) { // three dots
          const [bw, bh] = [120 * k, 64 * k];
          box(ctx, x + pad, top, bw, bh, 32 * k, c.bg);
          for (let j = 0; j < 3; j++) dot(ctx, x + pad + bw / 2 + (j - 1) * 26 * k, top + bh / 2 - 8 * k * Math.max(0, wave(t, 0.9, -j / 6)), 8 * k, c.dim);
          return;
        }
        const bw = Math.max(b.l ? b.l.width + 60 * k : 0, b.shot ? b.shot.w + 16 * k : 0);
        if (b.shot) b.shot.w = bw - 16 * k;
        const nh = b.name ? b.name.height : 0;
        const left = b.mine ? x + w - pad - bw : x + pad;
        if (b.name) put(ctx, b.name, left + 8, top, 400, c, 'left', c.dim);
        const fill = b.mine ? c.accent : c.bg;
        const flat = b.mine ? { ...c, accent: c.onAccent, panel: c.accent } : c;
        faded(ctx, clamp((t - e.cues[i]) / 0.12), () => at(ctx, b.mine ? left + bw : left, top + b.h, Math.min(1.05, s), () => {
          const [bx, by] = [b.mine ? -bw : 0, -b.h + nh];
          const r = 30 * k;
          box(ctx, bx, by, bw, b.h - nh, b.mine ? [r, r, 6, r] : [r, r, r, 6], fill);
          if (b.shot) b.shot.draw(ctx, bx + 8 * k, by + 8 * k, 23 * k, c.panel, c.dim);
          if (b.l) put(ctx, b.l, bx + 30 * k, by + 15 * k + (b.shot ? b.shot.h + 8 * k : 0), b.l.width, flat, 'left', b.mine ? c.onAccent : c.text);
        }));
      });
      ctx.restore();
    });
  },

  follow(ctx, v, area, t, e, c) {
    const k = Math.min(1, area.h / 860);
    const cx = area.x + area.w / 2;
    const title = v.title && fit(v.title, { max: 84 * k, min: 30, weight: 700, maxWidth: area.w, maxHeight: area.h * 0.3 });
    const name = v.name && fit(v.name, { max: 48 * k, min: 22, weight: 600, maxWidth: area.w, maxLines: 1 });
    const note = v.note && fit(v.note, { max: 42 * k, min: 22, weight: 400, maxWidth: area.w, maxLines: 2 });
    const button = layout(v.button ?? 'Follow', { size: 54 * k, weight: 700, maxWidth: area.w * 0.7 });
    const r = 78 * k;
    const bh = button.height + 44 * k;
    const parts = [title?.height, r * 2, name?.height, bh, 130 * k, note?.height].filter(Boolean);
    const gap = 34 * k;
    let y = area.y + (area.h - parts.reduce((a, b) => a + b, 0) - gap * (parts.length - 1)) / 2;
    const next = (h) => { const top = y; y += h + gap; return top; };
    const show = (from, fn) => { const p = since(t, from); faded(ctx, p, () => { ctx.translate(0, 26 * (1 - p)); fn(); }); };
    if (title) { const top = next(title.height); show(0.05, () => put(ctx, title, area.x, top, area.w, c, 'center')); }
    const tapped = 1.9; // the button is pressed
    const on = smooth((t - tapped) / 0.2);
    {
      const mid = next(r * 2) + r;
      show(0.25, () => {
        ring(ctx, cx, mid, r + 10 * k, 5 * k, c.accent);
        const initial = v.name && /^[a-z]/i.test(v.name) ? v.name[0].toUpperCase() : '';
        if (initial) letter(ctx, initial, cx, mid, r, c.tones.blue);
        else { dot(ctx, cx, mid, r, c.tones.blue); drawIcon(ctx, 'user', cx - r * 0.6, mid - r * 0.6, r * 1.2, inkOn(c.tones.blue)); }
      });
    }
    if (name) { const top = next(name.height); show(0.4, () => put(ctx, name, area.x, top, area.w, c, 'center')); }
    {
      const mid = next(bh) + bh / 2;
      const w = button.width + 100 * k;
      show(0.7, () => at(ctx, cx, mid, 1 - 0.08 * Math.sin(Math.PI * clamp((t - tapped + 0.1) / 0.3)) + (t < tapped ? 0.02 * wave(t, 1) : 0), () => {
        const fill = on > 0.5 ? c.tones.green : c.accent;
        box(ctx, -w / 2, -bh / 2, w, bh, (bh / 2) * Math.min(1, c.radius), fill);
        const ink = inkOn(fill);
        if (on < 0.5) put(ctx, button, -w / 2, -button.height / 2, w, { ...c, accent: ink }, 'center', ink);
        else tick(ctx, 0, 0, 24 * k * on, 11 * k, ink);
        // Little pieces fly away from the button.
        const q = clamp((t - tapped) / 0.7);
        if (q > 0 && q < 1) faded(ctx, 1 - q, () => { for (let i = 0; i < 14; i++) { const a = (i * TAU) / 14; dot(ctx, Math.cos(a) * (w / 2 + 70 * k * q), Math.sin(a) * (bh / 2 + 80 * k * q), 8 * k, c.tones[COLORS[i % 7]]); } });
      }));
    }
    {
      const mid = next(130 * k) + 65 * k;
      const tones = { like: c.tones.red, comment: c.tones.blue, share: c.tones.green, send: c.tones.purple, save: c.tones.orange };
      const marks = (v.icons ?? ['like', 'comment', 'share']).map((name) => [FOLLOW_ICONS[name], tones[name]]);
      marks.forEach(([icon, tone], i) => {
        const s = pop(t, 1 + i * 0.18);
        if (!s) return;
        const lift = 8 * k * Math.max(0, wave(t, 1.6, -i / 5));
        at(ctx, cx + (i - (marks.length - 1) / 2) * 170 * k, mid - lift, s, () => {
          dot(ctx, 0, 0, 56 * k, c.panel);
          if (icon === 'heart') heart(ctx, 0, 2, 66 * k, tone);
          else drawIcon(ctx, icon, -30 * k, -30 * k, 60 * k, tone);
        });
      });
    }
    if (note) { const top = next(note.height); show(1.3, () => put(ctx, note, area.x, top, area.w, c, 'center', c.dim)); }
  },

  top(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const gap = Math.min(20, area.h * 0.02);
    // Number 1 is last in the script, at the top of the screen, and larger.
    const h = Math.min(170, (area.h - gap * (n - 1)) / (n + 0.4));
    const high = (i) => (i === n - 1 ? h * 1.4 : h);
    const y0 = area.y + (area.h - h * (n + 0.4) - gap * (n - 1)) / 2;
    const parts = v.items.map((item) => { const [icon, label] = parted(item.label); return { icon, label, value: item.value }; });
    const inside = area.w - h * 1.35 - 40 - (parts.some((q) => q.icon) ? h * 0.7 : 0);
    const size = sameSize(parts.map((q) => q.label), { max: Math.min(58, h * 0.4), min: 22, weight: 700, maxWidth: inside, maxLines: 1 });
    parts.forEach((q, i) => {
      const best = i === n - 1;
      const own = high(i);
      const y = best ? y0 : y0 + h * 1.4 + gap + (n - 2 - i) * (h + gap);
      const fill = best ? c.accent : c.panel;
      const ink = best ? c.onAccent : c.text;
      const p = since(t, e.cues[i], best ? 0.6 : 0.45);
      // Places that are still to come are only a number.
      if (p < 1) faded(ctx, 0.4 * (1 - p), () => {
        edge(ctx, area.x, y, area.w, own, c, c.line, 4);
        const l = layout(best ? '?' : String(n - i), { size: h * 0.5, weight: 700, maxWidth: 200 });
        put(ctx, l, area.x + h * 0.65 - 100, y + (own - l.height) / 2, 200, c, 'center', c.dim);
      });
      if (!p) return;
      const s = best ? pop(t, e.cues[i]) : 1;
      faded(ctx, p, () => at(ctx, area.x + area.w / 2 + (best ? 0 : 160 * (1 - p)), y + own / 2, Math.min(s, 1.06), () => {
        const left = -area.w / 2;
        box(ctx, left, -own / 2, area.w, own, 26 * c.radius, fill);
        if (i === now && !best) edge(ctx, left, -own / 2, area.w, own, c, c.accent);
        const number = layout(String(n - i), { size: h * (best ? 0.72 : 0.56), weight: 700, maxWidth: 200 });
        const crown = best ? h * 0.34 : 0;
        put(ctx, number, left + h * 0.65 - 100, -number.height / 2 + crown * 0.45, 200, c, 'center', best ? ink : c.accent);
        if (best) drawIcon(ctx, 'crown', left + h * 0.65 - crown * 0.75, -own / 2 + 8 + 4 * wave(t, 1.6), crown * 1.5, ink);
        let x = left + h * 1.3;
        if (q.icon) { drawIcon(ctx, q.icon, x, -h * 0.25, h * 0.5, best ? ink : c.accent); x += h * 0.7; }
        const flat = best ? { ...c, accent: ink, panel: fill } : c;
        const label = layout(q.label, { size: size * (best ? 1.1 : 1), weight: 700, maxWidth: inside + 20 });
        const more = q.value && fit(q.value, { max: Math.min(38, h * 0.26), min: 18, weight: 400, maxWidth: inside, maxLines: 1 });
        const all = label.height + (more ? more.height : 0);
        put(ctx, label, x, -all / 2, inside, flat, 'left', ink);
        if (more) put(ctx, more, x, -all / 2 + label.height, inside, flat, 'left', best ? ink : c.dim);
      }));
    });
  },
};
