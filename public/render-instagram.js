// Draws the recap, ask and slider blocks of business.js. Same rules as
// render-business.js.
import { card, inkOn, latest, put, since } from './business-parts.js';
import { at, box, clamp, faded, smooth, wave } from './motion-parts.js';
import { INK, WHITE } from './motion-bright.js';
import { pictureNamed } from './pictures.js';
import { drawIcon, fit, splitGraphemes } from './text.js';

const ONE = 1.70158; // how far things go past their place before they rest
const settle = (p) => { p = clamp(p) - 1; return 1 + (ONE + 1) * p ** 3 + ONE * p * p; };

export const DRAW_INSTAGRAM = {
  // Pages of a calendar. Each new one falls on the pile.
  recap(ctx, v, area, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const now = latest(e, t);
    const k = Math.min(1, area.h / 900);
    const title = v.title && fit(v.title, { max: 76 * k, min: 28, weight: 700, maxWidth: area.w, maxHeight: area.h * 0.2 });
    const above = title ? title.height + 36 * k : 0;
    const foot = 50 * k;
    const h = Math.min(area.h - above - foot, 860);
    const w = Math.min(area.w * 0.94, h * 1.25);
    const cx = area.x + area.w / 2;
    const top = area.y + (area.h - above - foot - h) / 2;
    const cy = top + above + h / 2;
    if (title) faded(ctx, since(t, 0), () => put(ctx, title, area.x, top, area.w, c, 'center'));
    const page = (i, p) => {
      const item = v.items[i];
      const turn = (i % 2 ? 1 : -1) * 0.018;
      faded(ctx, clamp(p * 3), () => at(ctx, cx, cy - 160 * k * (1 - settle(p)), 1, () => {
        ctx.rotate(turn * (3 - 2 * smooth(p)));
        const [x, y] = [-w / 2, -h / 2];
        const r = 26 * c.radius;
        const strip = Math.min(130 * k, h * 0.22);
        box(ctx, x - 4, y - 4, w + 8, h + 8, r, c.line);
        card(ctx, x, y, w, h, c);
        box(ctx, x, y, w, strip, [r, r, 0, 0], c.accent);
        const month = fit(item.label, { max: 68 * k, min: 22, weight: 700, maxWidth: w - 80, maxLines: 1 });
        put(ctx, month, x, y + (strip - month.height) / 2, w, { ...c, accent: c.onAccent, panel: c.accent }, 'center', c.onAccent);
        const pad = 32 * k;
        const room = h - strip - pad * 2;
        if (!item.photo) {
          const l = fit(item.value || item.label, { max: 84 * k, min: 24, weight: 700, maxWidth: w - pad * 3, maxHeight: room });
          put(ctx, l, x + pad * 1.5, y + strip + pad + (room - l.height) / 2, w - pad * 3, c, 'center');
          return;
        }
        const l = item.value && fit(item.value, { max: 52 * k, min: 22, weight: 600, maxWidth: w - pad * 2, maxLines: 2, maxHeight: room * 0.36 });
        const tall = room - (l ? l.height + 20 * k : 0);
        const image = pictureNamed(item.photo);
        const [px, py, pw] = [x + pad, y + strip + pad, w - pad * 2];
        box(ctx, px, py, pw, tall, 16 * c.radius, c.bg);
        if (image) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(px, py, pw, tall, 16 * c.radius);
          ctx.clip();
          const z = Math.max(pw / image.width, tall / image.height) * (1 + 0.06 * clamp((t - e.cues[i]) / 3));
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(image, px + (pw - image.width * z) / 2, py + (tall - image.height * z) / 2, image.width * z, image.height * z);
          ctx.restore();
        } else drawIcon(ctx, 'photo', -tall * 0.2, py + tall * 0.3, tall * 0.4, c.dim);
        if (l) put(ctx, l, px, py + tall + 20 * k, pw, c, 'center');
      }));
    };
    for (let i = Math.max(0, now - 2); i <= now; i++) page(i, (t - e.cues[i]) / 0.5);
    // How far the year is.
    const gap = 10 * k;
    const one = Math.min(70 * k, (area.w * 0.9 - gap * (n - 1)) / n);
    const from = cx - (one * n + gap * (n - 1)) / 2;
    v.items.forEach((_, i) => box(ctx, from + i * (one + gap), cy + h / 2 + 34 * k, one, 10 * k, 5 * k, i <= now ? c.accent : c.line));
  },

  // A question sticker. The question is typed, then the answer comes.
  ask(ctx, v, area, t, e, c) {
    if (!v.items.length) return;
    const k = Math.min(1, area.h / 760);
    const w = Math.min(area.w, 960);
    const x = area.x + (area.w - w) / 2;
    const pad = 36 * k;
    const [question, answer] = v.items.map((i) => i.label);
    const head = fit(v.title ?? 'Ask me a question', { max: 52 * k, min: 22, weight: 700, maxWidth: w - pad * 2, maxLines: 2 });
    const q = fit(question, { max: 54 * k, min: 24, weight: 600, maxWidth: w - pad * 4, maxHeight: area.h * 0.3 });
    const a = answer && fit(answer, { max: 68 * k, min: 26, weight: 700, maxWidth: w - pad * 2, maxHeight: area.h * 0.34 });
    const strip = head.height + pad * 1.4;
    const field = q.height + pad * 1.6;
    const tall = strip + field + pad * 2;
    const all = tall + (a ? a.height + pad * 3.4 : 0);
    const y = area.y + (area.h - all) / 2;
    const s = settle(t / 0.45);
    faded(ctx, clamp(t / 0.2), () => at(ctx, x + w / 2, y + tall / 2, 0.85 + 0.15 * s, () => {
      const [left, up] = [-w / 2, -tall / 2];
      const r = Math.max(14, 34 * c.radius);
      card(ctx, left, up, w, tall, c);
      box(ctx, left, up, w, strip, [26 * c.radius, 26 * c.radius, 0, 0], c.accent);
      put(ctx, head, left + pad, up + pad * 0.7, w - pad * 2, { ...c, accent: c.onAccent, panel: c.accent }, 'center', c.onAccent);
      box(ctx, left + pad, up + strip + pad, w - pad * 2, field, r, c.bg);
      // All letters have their place from the start, so the lines do not jump.
      const typed = clamp((t - (e.cues[0] ?? 0)) / 0.9);
      const sizes = q.lines.map((l) => splitGraphemes(l.runs.map((run) => run.text).join('')).length);
      let left0 = Math.ceil(typed * sizes.reduce((m, b) => m + b, 0));
      q.lines.forEach((l, i) => {
        const part = clamp(left0 / Math.max(1, sizes[i]));
        left0 -= sizes[i];
        if (!part) return;
        const from = left + pad * 2 + (w - pad * 4 - l.width) / 2;
        const qy = up + strip + pad * 1.8 + i * q.lineHeight;
        ctx.save();
        ctx.beginPath();
        ctx.rect(from - 8, qy - 4, (l.width + 16) * part, q.lineHeight + 8);
        ctx.clip();
        put(ctx, { ...q, lines: [l] }, from, qy, l.width, c);
        ctx.restore();
      });
    }));
    if (!a || t < e.cues[1]) return;
    const p = settle((t - e.cues[1]) / 0.45);
    const aw = a.width + pad * 2;
    faded(ctx, clamp((t - e.cues[1]) / 0.15), () => at(ctx, x + w / 2, y + tall + pad * 1.2, 0.7 + 0.3 * p, () => {
      const fill = c.tones.green;
      const ink = inkOn(fill);
      box(ctx, -aw / 2, 0, aw, a.height + pad * 1.2, Math.max(14, 30 * c.radius), fill);
      put(ctx, a, -a.width / 2, pad * 0.6, a.width, { ...c, accent: ink, panel: fill }, 'center', ink);
    }));
  },

  // A slider that is pulled to a value.
  slider(ctx, v, area, t, e, c) {
    if (!v.question) return;
    const k = Math.min(1, area.h / 700);
    const w = Math.min(area.w, 940);
    const pad = 52 * k;
    const l = fit(v.question, { max: 72 * k, min: 28, weight: 700, maxWidth: w - pad * 2, maxHeight: area.h * 0.4 });
    const note = v.note && fit(v.note, { max: 42 * k, min: 22, weight: 500, maxWidth: area.w, maxLines: 2 });
    const r = 58 * k;
    const h = pad * 2 + l.height + 50 * k + r * 2;
    const all = h + (note ? note.height + 40 * k : 0);
    const cx = area.x + area.w / 2;
    const y = area.y + (area.h - all) / 2;
    const goal = v.value / 100;
    // It is pushed a little at first, then goes all the way.
    const nudge = 0.06 * Math.sin(Math.PI * clamp((t - 0.7) / 0.5));
    const now = t < 1.3 ? nudge : goal * settle((t - 1.3) / 1.1);
    faded(ctx, clamp(t / 0.2), () => at(ctx, cx, y + h / 2, 0.88 + 0.12 * settle(t / 0.45), () => {
      const [left, up] = [-w / 2, -h / 2];
      card(ctx, left, up, w, h, c);
      put(ctx, l, left + pad, up + pad, w - pad * 2, c, 'center');
      const ty = up + pad + l.height + 50 * k + r;
      const [from, wide] = [left + pad + r * 0.6, w - pad * 2 - r * 1.2];
      const x = from + wide * clamp(now, 0, 1.02);
      box(ctx, from, ty - 12 * k, wide, 24 * k, 12 * k, c.line);
      box(ctx, from, ty - 12 * k, Math.max(24 * k, x - from), 24 * k, 12 * k, c.accent);
      // Small ones rise when it is let go.
      for (let i = 0; i < 5; i++) {
        const q = (t - 2.2 - i * 0.16) / 1.3;
        if (q > 0 && q < 1) faded(ctx, (1 - q) * 0.9, () => drawIcon(ctx, v.icon, x + (i - 2) * 34 * k * q - 22 * k, ty - r - 170 * k * q, 44 * k, c.accent));
      }
      const grow = 1 + 0.25 * now + 0.03 * wave(t, 1.2);
      at(ctx, x, ty, grow, () => {
        box(ctx, -r, -r, r * 2, r * 2, r, WHITE);
        box(ctx, -r + 5, -r + 5, r * 2 - 10, r * 2 - 10, r, inkOn(c.accent) === INK ? INK : c.accent);
        drawIcon(ctx, v.icon, -r * 0.58, -r * 0.58, r * 1.16, inkOn(c.accent) === INK ? c.accent : WHITE);
      });
    }));
    if (note) faded(ctx, since(t, 2.4), () => put(ctx, note, area.x, y + h + 40 * k, area.w, c, 'center', c.dim));
  },
};
