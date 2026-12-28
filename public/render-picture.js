// Draws the user's own pictures. `v.mode` is zoom, still, full, carousel or polaroid.
import { pictureNamed } from './pictures.js';
import { box, clamp, faded, smooth } from './motion-parts.js';
import { INK, WHITE } from './motion-bright.js';
import { drawIcon, drawText, fit } from './text.js';

// Which picture is shown, since when, and until when. The first is there from the start.
function shown(e, v, t) {
  const i = Math.min(v.items.length - 1, e.cues.findLastIndex((q) => t >= q) + 1);
  const from = i ? e.cues[i - 1] : 0;
  const until = Math.min(e.cues[i] ?? Infinity, e.dur);
  return { i, from, until: Number.isFinite(until) ? until : from + 8 };
}

// Fills a box with a picture. `zoom` goes from 0 to 1 during its time.
function cover(ctx, image, x, y, w, h, zoom) {
  const k = Math.max(w / image.width, h / image.height) * (1 + 0.08 * zoom);
  const [iw, ih] = [image.width * k, image.height * k];
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}

// Runs `draw(item, i, zoom)` for the picture of this moment, over the one before it.
function slides(ctx, v, t, e, draw) {
  if (!v.items.length) return;
  const { i, from } = shown(e, v, t);
  const p = i ? smooth((t - from) / 0.5) : 1;
  const one = (k, at) => {
    const s = shown(e, v, k === i ? t : from - 0.001);
    draw(v.items[k], v.mode === 'still' ? 0 : clamp((at - s.from) / Math.max(0.1, s.until + 0.5 - s.from)));
  };
  if (p < 1) faded(ctx, 1 - p, () => one(i - 1, t));
  faded(ctx, p, () => one(i, t));
}

// A photo in a message: its size within `maxW` x `maxH`, and its drawing with round
// corners. Without the photo it is a card with an icon. `w` can be made larger, then the
// photo is cut a little.
export function messagePhoto({ photo, icon }, maxW, maxH) {
  const image = photo && pictureNamed(photo);
  const shape = image ? Math.min(1.9, Math.max(0.62, image.width / image.height)) : 1.25;
  const w = Math.min(maxW, maxH * shape);
  const h = w / shape;
  return { w, h, draw(ctx, x, y, corners, fill, ink) {
    const { w } = this;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, corners);
    ctx.clip();
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    if (image) cover(ctx, image, x, y, w, h, 0);
    else { const size = Math.min(w, h) * 0.46; drawIcon(ctx, icon ?? 'photo', x + (w - size) / 2, y + (h - size) / 2, size, ink); }
    ctx.restore();
  } };
}

const missing = (ctx, name, x, y, w, h, c) => {
  box(ctx, x, y, w, h, 0, c.panel);
  const l = fit(name, { max: 46, min: 20, weight: 600, maxWidth: w - 40, maxLines: 1 });
  const size = Math.min(140, h * 0.36);
  drawIcon(ctx, 'photo', x + (w - size) / 2, y + h / 2 - size, size, c.dim);
  drawText(ctx, l, x, y + h / 2 + 10, { color: c.dim, align: 'center', maxWidth: w });
};

// Cards in a row. Each step slides the next one to the middle, and the ones
// beside it are smaller and fainter. Dots show how many there are.
function carousel(ctx, v, area, t, e, c) {
  const n = v.items.length;
  if (!n) return;
  const { i, from } = shown(e, v, t);
  const at = i ? i - 1 + smooth((t - from) / 0.65) : 0;
  const images = v.items.map((item) => pictureNamed(item.name));
  const labels = v.items.map((item) => item.label && fit(item.label, { max: 50, min: 26, weight: 600, maxWidth: area.w, maxLines: 2, maxHeight: area.h * 0.25 }));
  const dots = n > 1 ? 56 : 0;
  const foot = Math.max(0, ...labels.map((l) => (l ? l.height + 24 : 0)));
  const room = area.h - foot - dots;
  // All cards have the shape of the first picture.
  const first = images.find(Boolean);
  const shape = first ? Math.min(1.8, Math.max(0.56, first.width / first.height)) : 1.4;
  const w = Math.min(area.w * (area.w > area.h * 1.3 ? 0.62 : 0.8), room * shape);
  const h = w / shape;
  const middle = area.x + area.w / 2;
  const top = area.y + (room - h) / 2;
  const intro = smooth(t / 0.45);
  ctx.save();
  if (e.part) { ctx.beginPath(); ctx.rect(area.x, area.y - 12, area.w, area.h + 24); ctx.clip(); } // other blocks are beside it
  const order = v.items.map((_, k) => k).sort((a, b) => Math.abs(b - at) - Math.abs(a - at)); // the middle one last
  for (const k of order) {
    const away = Math.abs(k - at);
    faded(ctx, intro * Math.max(0, 1 - 0.42 * away), () => {
      ctx.save();
      ctx.translate(middle + (k - at) * (w * 0.94 + 36) + 60 * (1 - intro), top + h / 2);
      const s = 1 - 0.12 * Math.min(1, away);
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(32 * c.radius, w / 4));
      ctx.clip();
      const image = images[k];
      if (!image) missing(ctx, v.items[k].name, -w / 2, -h / 2, w, h, c);
      else if (Math.abs(image.width / image.height / shape - 1) < 0.15) cover(ctx, image, -w / 2, -h / 2, w, h, 0);
      else { // another shape is not cut off
        box(ctx, -w / 2, -h / 2, w, h, 0, c.panel);
        const q = Math.min(w / image.width, h / image.height);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(image, (-image.width * q) / 2, (-image.height * q) / 2, image.width * q, image.height * q);
      }
      ctx.restore();
    });
    const l = labels[k];
    if (l) faded(ctx, intro * Math.max(0, 1 - 2 * away), () => drawText(ctx, l, area.x, top + h + 24, { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: area.w }));
  }
  if (dots) {
    const y = top + h + foot + 36;
    const wide = 26; // the dot of the picture in the middle is longer
    v.items.forEach((_, k) => {
      const on = Math.max(0, 1 - Math.abs(k - at));
      const x = middle + (k - (n - 1) / 2) * 38;
      faded(ctx, intro * (0.4 + 0.6 * on), () => box(ctx, x - 7 - (wide / 4) * on, y - 7, 14 + (wide / 2) * on, 14, 7, on > 0.5 ? c.accent : c.dim));
    });
  }
  ctx.restore();
}

// Photos with a white frame. Each step lets one more fall on the pile.
const PLACES = [[0, 0, -0.05], [-0.07, -0.04, 0.06], [0.08, 0.03, -0.09], [-0.04, 0.05, 0.03], [0.06, -0.05, 0.1], [-0.08, 0.02, -0.03]];
function pile(ctx, v, area, t, e, c) {
  if (!v.items.length) return;
  const { i: last } = shown(e, v, t);
  const pad = Math.min(area.w, area.h) * 0.035;
  const label = v.items.some((item) => item.label) ? Math.min(area.w, area.h) * 0.13 : pad;
  ctx.save();
  if (e.part) { ctx.beginPath(); ctx.rect(area.x, area.y - 12, area.w, area.h + 24); ctx.clip(); }
  for (let i = Math.max(0, last - 5); i <= last; i++) { // the lower ones are not seen
    const item = v.items[i];
    const image = pictureNamed(item.name);
    const shape = image ? Math.min(1.35, Math.max(0.75, image.width / image.height)) : 1;
    const h = Math.min(area.h * 0.8 - pad - label, (area.w * 0.8 - pad * 2) / shape);
    const w = h * shape;
    const p = smooth((t - (i ? e.cues[i - 1] : 0)) / 0.45);
    const [dx, dy, turn] = PLACES[i % PLACES.length];
    const [fw, fh] = [w + pad * 2, h + pad + label];
    faded(ctx, clamp(p * 2.5), () => {
      ctx.translate(area.x + area.w / 2 + dx * area.w * 0.7, area.y + area.h / 2 + dy * area.h * 0.7 - 120 * (1 - p));
      ctx.rotate(turn + 0.16 * (1 - p) * (i % 2 ? 1 : -1));
      const s = 1 + 0.25 * (1 - p);
      ctx.scale(s, s);
      box(ctx, -fw / 2 + 5, -fh / 2 + 9, fw, fh, 10, 'rgba(0, 0, 0, .28)');
      box(ctx, -fw / 2, -fh / 2, fw, fh, 8, WHITE);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-w / 2, -fh / 2 + pad, w, h);
      ctx.clip();
      if (image) cover(ctx, image, -w / 2, -fh / 2 + pad, w, h, 0);
      else missing(ctx, item.name, -w / 2, -fh / 2 + pad, w, h, c);
      ctx.restore();
      if (!item.label) return;
      const l = fit(item.label, { max: label * 0.44, min: 18, weight: 600, maxWidth: w, maxLines: 1 });
      drawText(ctx, l, -w / 2, fh / 2 - label + (label - l.height) / 2, { color: INK, align: 'center', maxWidth: w });
    });
  }
  ctx.restore();
}

export function drawPicture(ctx, v, area, t, e, c) {
  if (v.mode === 'polaroid') { pile(ctx, v, area, t, e, c); return; }
  if (v.mode === 'carousel') { carousel(ctx, v, area, t, e, c); return; }
  if (v.mode === 'full' && !e.part) { // the picture itself is behind everything
    const { i, from } = v.items.length ? shown(e, v, t) : {};
    const label = v.items[i]?.label;
    if (!label) return;
    const l = fit(label, { max: 56, min: 28, weight: 700, maxWidth: area.w - 60, maxLines: 3 });
    faded(ctx, smooth((t - from - 0.2) / 0.4), () => {
      const y = area.y + area.h - l.height - 40;
      box(ctx, area.x, y - 18, l.width + 60, l.height + 36, 20 * c.radius, c.panel);
      drawText(ctx, l, area.x + 30, y, { color: c.text, bold: c.accent, c });
    });
    return;
  }
  const labels = v.items.map((item) => item.label && fit(item.label, { max: 50, min: 26, weight: 600, maxWidth: area.w, maxLines: 2, maxHeight: area.h * 0.3 }));
  const foot = Math.max(0, ...labels.map((l) => (l ? l.height + 24 : 0))); // the same for all, so nothing jumps
  const intro = smooth(t / 0.45);
  slides(ctx, v, t, e, (item, zoom) => {
    const l = labels[v.items.indexOf(item)];
    const image = pictureNamed(item.name);
    const room = area.h - foot;
    // All of the picture is seen. A small one is not made much larger.
    const k = image ? Math.min(area.w / image.width, room / image.height, 2.5) : 0;
    const [w, h] = image ? [image.width * k, image.height * k] : [area.w, Math.min(room, area.w * 0.6)];
    const [x, y] = [area.x + (area.w - w) / 2, area.y + (room - h) / 2 + 30 * (1 - intro)];
    faded(ctx, intro, () => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, Math.min(28 * c.radius, w / 4, h / 4));
      ctx.clip();
      if (image) cover(ctx, image, x, y, w, h, zoom);
      else missing(ctx, item.name, x, y, w, h, c);
      ctx.restore();
      if (l) drawText(ctx, l, area.x, y + h + 24, { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: area.w });
    });
  });
}

// A picture over the whole screen. `titled`: there is a heading, a logo or a
// name at the top, which must be readable on any picture.
export function drawFull(ctx, v, t, e, c, W, H, titled) {
  slides(ctx, v, t, e, (item, zoom) => {
    const image = pictureNamed(item.name);
    if (image) cover(ctx, image, 0, 0, W, H, zoom);
    else missing(ctx, item.name, 0, 0, W, H, c);
  });
  if (!titled) return;
  const shade = ctx.createLinearGradient(0, 0, 0, H * 0.4);
  [[0, 'D0'], [0.45, 'B4'], [1, '00']].forEach(([at, alpha]) => shade.addColorStop(at, `${c.bg}${alpha}`));
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H * 0.4);
}
