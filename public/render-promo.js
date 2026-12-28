// Draws the announce, event and product blocks of business.js. Same rules as
// render-business.js.
import { plain } from './markup.js';
import { card, inkOn, put, sameSize, since } from './business-parts.js';
import { box, dot, faded, line, ring, smooth, wave } from './motion-parts.js';
import { pictureNamed } from './pictures.js';
import { productIcon } from './product-icon.js';
import { percentOff, seal } from './render-marketing.js';
import { drawIcon, fit, layout } from './text.js';

// "17 April" as { day: '17', month: 'April' }, or null for other dates.
export function calendarDay(date = '') {
  const text = plain(date);
  const found = text.match(/[\d\u1040-\u1049]+/g) ?? [];
  const m = /[\d\u1040-\u1049]{1,2}(?:\s*[-–]\s*[\d\u1040-\u1049]{1,2})?/.exec(text);
  const month = m && (text.slice(0, m.index) + text.slice(m.index + m[0].length)).replace(/^[\s,၊.]+|[\s,၊.]+$/g, '').replace(/\s+/g, ' ');
  return month && found.length <= 2 && found.every((n) => n.length < 3) && !/\d/.test(month) && month.length <= 24 ? { day: m[0].replace(/\s/g, ''), month } : null;
}

// Things below each other in the middle of the area. Each is { h, at, draw(y) }.
function stack(area, gap, rows, ctx, t) {
  const all = rows.filter(Boolean);
  let y = area.y + (area.h - all.reduce((sum, r) => sum + r.h, 0) - gap * (all.length - 1)) / 2;
  for (const r of all) {
    const p = since(t, r.at);
    const top = y;
    faded(ctx, p, () => r.draw(top + 30 * (1 - p), p));
    y += r.h + gap;
  }
}

// Lines with an icon, such as the time and the place, as one card.
function facts(ctx, list, area, c, k, at) {
  const shown = list.filter(([, text]) => text);
  if (!shown.length) return null;
  const w = Math.min(area.w, 1000);
  const x = area.x + (area.w - w) / 2;
  const mark = 68 * k + 34;
  const size = sameSize(shown.map(([, text]) => text), { max: 48 * k, min: 22, weight: 600, maxWidth: w - mark - 56, maxLines: 2 });
  const ls = shown.map(([icon, text]) => ({ icon, l: layout(text, { size, weight: 600, maxWidth: w - mark - 56 }) }));
  const step = 26 * k;
  const h = ls.reduce((sum, { l }) => sum + l.height + step, step + 8);
  return { h, at, draw: (y) => {
    card(ctx, x, y, w, h, c);
    let top = y + step + 4;
    for (const { icon, l } of ls) {
      const s = 46 * k + 6;
      drawIcon(ctx, icon, x + 32, top + l.lineHeight / 2 - s / 2, s, c.accent);
      put(ctx, l, x + mark + 14, top, l.width, c);
      top += l.height + step;
    }
  } };
}
const centered = (ctx, text, o, area, c, at, color) => {
  if (!text) return null;
  const l = fit(text, { maxWidth: area.w, ...o });
  return { h: l.height, at, draw: (y) => put(ctx, l, area.x, y, area.w, c, 'center', color) };
};

export const DRAW_PROMO = {
  announce(ctx, v, area, t, e, c) {
    const k = Math.min(1, area.h / 860);
    const cx = area.x + area.w / 2;
    const r = 84 * k;
    const tag = v.tag && fit(v.tag, { max: 38 * k, min: 22, weight: 700, maxWidth: area.w - 80, maxLines: 1 });
    stack(area, 34 * k, [
      { h: r * 2, at: 0.05, draw: (y) => {
        // The megaphone shakes a little and sends out sound.
        const mid = y + r;
        for (let i = 0; i < 2; i++) { const p = ((t / 1.8) + i / 2) % 1; faded(ctx, 0.4 * (1 - p), () => ring(ctx, cx, mid, r * (1 + 0.55 * p), 6 * k, c.accent)); }
        dot(ctx, cx, mid, r, c.accent);
        ctx.save();
        ctx.translate(cx, mid);
        ctx.rotate(wave(t, 0.5) * 0.07 * smooth(0.5 + wave(t, 2.4)));
        drawIcon(ctx, 'megaphone', -r * 0.58, -r * 0.58, r * 1.16, c.onAccent);
        ctx.restore();
      } },
      tag && { h: tag.height + 22 * k, at: 0.25, draw: (y) => {
        const w = tag.width + 60 * k;
        box(ctx, cx - w / 2, y, w, tag.height + 22 * k, 40 * c.radius, c.hot);
        put(ctx, tag, cx - w / 2, y + 11 * k, w, { ...c, accent: inkOn(c.hot) }, 'center', inkOn(c.hot));
      } },
      centered(ctx, v.title, { max: 96 * k, min: 34, weight: 700, maxHeight: area.h * 0.32 }, area, c, 0.35),
      centered(ctx, v.text, { max: 52 * k, min: 26, weight: 400, maxHeight: area.h * 0.24 }, area, c, 0.65),
      facts(ctx, [['calendar', v.date], ['clock', v.time], ['place', v.place]], area, c, k, 0.95),
      centered(ctx, v.note, { max: 40 * k, min: 22, weight: 400, maxLines: 2 }, area, c, 1.25, c.dim),
    ], ctx, t);
  },

  event(ctx, v, area, t, e, c) {
    const k = Math.min(1, area.h / 900);
    const leaf = calendarDay(v.date);
    const beside = leaf && area.w > area.h * 1.4;
    const s = beside ? Math.min(420, area.h * 0.72) : 300 * k;
    const calendar = (x, y) => {
      // A page of a calendar with the day. The page before it flies away.
      const top = s * 0.27;
      const page = (day) => {
        box(ctx, x, y, s, s, 34 * c.radius, c.panel);
        box(ctx, x, y, s, top, [34 * c.radius, 34 * c.radius, 0, 0], c.accent);
        const m = fit(leaf.month, { max: top * 0.56, min: 16, weight: 700, maxWidth: s - 30, maxLines: 1 });
        put(ctx, m, x, y + (top - m.height) / 2 + 4, s, { ...c, accent: c.onAccent }, 'center', c.onAccent);
        if (day) { const d = fit(day, { max: s * 0.5, min: 30, weight: 700, maxWidth: s - 30, maxLines: 1 }); put(ctx, d, x, y + top + (s - top - d.height) / 2, s, c, 'center'); }
      };
      page(leaf.day);
      const p = smooth((t - 0.6) / 0.6);
      if (p < 1) faded(ctx, 1 - p, () => { ctx.save(); ctx.translate(x + s / 2, y); ctx.rotate(0.5 * p); ctx.translate(-x - s / 2 + 120 * p, -y - 160 * p); page(''); ctx.restore(); });
      for (const q of [0.28, 0.72]) line(ctx, [[x + s * q, y - 16 * k], [x + s * q, y + 18 * k]], 12 * k, c.text);
    };
    const right = beside ? { ...area, x: area.x + s + 80, w: area.w - s - 80 } : area;
    if (beside) { const p = since(t, 0.05); faded(ctx, p, () => calendar(area.x, area.y + (area.h - s) / 2 + 30 * (1 - p))); }
    stack(right, 40 * k, [
      leaf && !beside && { h: s, at: 0.05, draw: (y) => calendar(area.x + (area.w - s) / 2, y) },
      centered(ctx, v.title, { max: 92 * k, min: 34, weight: 700, maxHeight: area.h * 0.3 }, right, c, 0.35),
      facts(ctx, [['calendar', leaf ? '' : v.date], ['clock', v.time], ['place', v.place], ['user', v.host], ['ticket', v.price]], right, c, k, 0.8),
      centered(ctx, v.note, { max: 40 * k, min: 22, weight: 400, maxLines: 2 }, right, c, 1.2, c.dim),
    ], ctx, t);
  },

  product(ctx, v, area, t, e, c) {
    const beside = area.w > area.h * 1.2;
    const k = Math.min(1, area.h / (beside ? 640 : 1000));
    const image = v.photo && pictureNamed(v.photo);
    const points = (v.points ?? []).slice(0, 4);
    const sized = v.width || v.height; // a size from the script
    const own = image || sized;
    let pw = beside ? area.w * 0.46 : area.w;
    let ph = beside ? area.h : area.h * (points.length > 2 ? 0.46 : 0.54);
    if (own) {
      // With only one side, the other follows the shape of the photo. Texts keep some room.
      const shape = image ? image.width / image.height : pw / ph;
      const most = sized ? [area.w * (beside ? 0.62 : 1), area.h * (beside ? 1 : 0.64)] : [pw, ph];
      const w = v.width ?? (v.height ? v.height * shape : pw);
      const h = v.height ?? w / shape;
      const small = Math.min(1, most[0] / w, most[1] / h);
      [pw, ph] = [w * small, h * small];
    }
    const photo = (x, y, p) => faded(ctx, p, () => {
      const d = 30 * (1 - p);
      const r = Math.min(34 * c.radius, ph / 4);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y + d, pw, ph, r);
      ctx.clip();
      if (image) {
        // Only the photo, without a card. If its shape is not the one of the size, the edges are cut.
        const q = Math.max(pw / image.width, ph / image.height);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(image, x + (pw - image.width * q) / 2, y + d + (ph - image.height * q) / 2, image.width * q, image.height * q);
      } else {
        box(ctx, x, y + d, pw, ph, 0, c.panel);
        const s = Math.min(pw, ph) * 0.5;
        const [mx, my] = [x + pw / 2, y + d + ph / 2];
        dot(ctx, mx, my, s * (0.78 + 0.02 * wave(t, 2.4)), c.accent);
        drawIcon(ctx, productIcon(v), mx - s / 2, my - s / 2 + wave(t, 2.4) * 6, s, c.onAccent);
      }
      ctx.restore();
    });
    const off = percentOff(v.was, v.now);
    const badge = v.badge || (off ? `-${off}%` : '');
    const q = since(t, 0.7, 0.35);
    const sealed = (x, y) => { if (badge && q) { const r = Math.min(110, Math.max(ph * 0.21, 44)); faded(ctx, q, () => seal(ctx, x + pw - r - 18, y + r + 18, r * q, badge, c, t)); } };
    // A photo stays close to the texts. The drawing for no photo is at the top or the left.
    const below = own && !beside;
    const [x, y] = [area.x, area.y + (own && beside ? (area.h - ph) / 2 : 0)];
    if (!below) { photo(x, y, since(t, 0.05)); sealed(x, y); }

    const right = beside ? { x: area.x + pw + 60, y: area.y, w: area.w - pw - 60, h: area.h } : { x: area.x, y: y + ph + 24 * k, w: area.w, h: area.h - ph - 24 * k };
    const align = beside ? 'left' : 'center';
    const text = (value, o, at, color) => { if (!value) return null; const l = fit(value, { maxWidth: right.w, ...o }); return { h: l.height, at, draw: (top) => put(ctx, l, right.x, top, right.w, c, align, color) }; };
    const now = v.now && fit(v.now, { max: 92 * k, min: 34, weight: 700, maxWidth: right.w * (v.was ? 0.6 : 1), maxLines: 1 });
    const was = v.was && fit(v.was, { max: 50 * k, min: 22, weight: 600, maxWidth: right.w * 0.36, maxLines: 1 });
    const size = points.length ? sameSize(points, { max: 44 * k, min: 22, weight: 600, maxWidth: right.w - 70, maxHeight: (right.h * 0.42) / points.length }) : 0;
    const ls = points.map((point) => layout(point, { size, weight: 600, maxWidth: right.w - 70 }));
    const wide = Math.max(0, ...ls.map((l) => l.width)) + 60;
    stack(below ? area : right, 16 * k, [
      below && { h: ph + 8 * k, at: 0.05, draw: (top, p) => { const left = area.x + (area.w - pw) / 2; photo(left, top - 30 * (1 - p), 1); sealed(left, top); } },
      text(v.name, { max: 74 * k, min: 30, weight: 700, maxLines: 2, maxHeight: right.h * 0.32 }, 0.35),
      text(v.text, { max: 42 * k, min: 22, weight: 400, maxLines: 2 }, 0.55, c.dim),
      (now || was) && { h: Math.max(now?.height ?? 0, was?.height ?? 0), at: 0.8, draw: (top) => {
        const h = Math.max(now?.height ?? 0, was?.height ?? 0);
        const all = (now?.width ?? 0) + (was ? was.width + 34 : 0);
        const left = align === 'center' ? right.x + (right.w - all) / 2 : right.x;
        if (now) put(ctx, now, left, top + (h - now.height) / 2, now.width, c, 'left', c.accent);
        if (!was) return;
        const wx = left + (now ? now.width + 34 : 0);
        put(ctx, was, wx, top + (h - was.height) / 2 + 6 * k, was.width, c, 'left', c.dim);
        const s = smooth((t - 1.2) / 0.35);
        if (s > 0) line(ctx, [[wx - 8, top + h / 2 + 12 * k], [wx - 8 + (was.width + 16) * s, top + h / 2 + (12 - 12 * s) * k]], 7 * k, c.tones.red);
      } },
      ...ls.map((l, i) => ({ h: l.height, at: 1.1 + i * 0.2, draw: (top) => {
        const left = align === 'center' ? right.x + (right.w - wide) / 2 : right.x;
        drawIcon(ctx, 'check', left, top + l.lineHeight / 2 - 22 * k, 44 * k, c.tones.green);
        put(ctx, l, left + 60, top, l.width, c);
      } })),
    ], ctx, t);
  },
};
