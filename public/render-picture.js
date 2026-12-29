// Draws the user's own pictures. `v.mode` is zoom, or one of PICTURE_MODES.
import { pictureNamed, screensOf } from './pictures.js';
import { box, clamp, dot, faded, line, smooth } from './motion-parts.js';
import { INK, WHITE } from './motion-bright.js';
import { drawIcon, drawText, fit } from './text.js';

// Which picture is shown, since when, and until when. The first is there from the start.
function shown(e, v, t) {
  const i = Math.min(v.items.length - 1, e.cues.findLastIndex((q) => t >= q) + 1);
  const from = i ? e.cues[i - 1] : 0;
  const until = Math.min(e.cues[i] ?? Infinity, e.dur);
  return { i, from, until: Number.isFinite(until) ? until : from + 8 };
}

// How a picture moves while it is shown, at `p` from 0 to 1: how much larger it is, and
// which part of the hidden sides is seen, from -1 (left) to 1 (right).
const MOVES = { still: () => [1, 0], 'zoom-in': (p) => [1 + 0.45 * smooth(p), 0], 'zoom-out': (p) => [1.45 - 0.45 * smooth(p), 0], pan: (p) => [1.3, 2 * smooth(p) - 1] };
const usualMove = (p) => [1 + 0.08 * p, 0];

// Fills a box with a picture.
function cover(ctx, image, x, y, w, h, [larger, side] = [1, 0]) {
  const k = Math.max(w / image.width, h / image.height) * larger;
  const [iw, ih] = [image.width * k, image.height * k];
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, x + ((w - iw) / 2) * (1 + side), y + (h - ih) / 2, iw, ih);
}

// Runs `draw(item, move)` for the picture of this moment, over the one before it.
function slides(ctx, v, t, e, draw) {
  if (!v.items.length) return;
  const { i, from } = shown(e, v, t);
  const p = i ? smooth((t - from) / 0.5) : 1;
  const one = (k, at) => {
    const s = shown(e, v, k === i ? t : from - 0.001);
    draw(v.items[k], (MOVES[v.mode] ?? usualMove)(clamp((at - s.from) / Math.max(0.1, s.until + 0.5 - s.from))));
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
    if (image) cover(ctx, image, x, y, w, h);
    else { const size = Math.min(w, h) * 0.46; drawIcon(ctx, icon ?? 'photo', x + (w - size) / 2, y + (h - size) / 2, size, ink); }
    ctx.restore();
  } };
}

const missing = (ctx, name, x, y, w, h, c) => {
  box(ctx, x, y, w, h, 0, c.panel);
  const l = fit(name, { max: Math.min(46, w * 0.12), min: 14, weight: 600, maxWidth: w * 0.9, maxLines: 1 });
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
      else if (Math.abs(image.width / image.height / shape - 1) < 0.15) cover(ctx, image, -w / 2, -h / 2, w, h);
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
      if (image) cover(ctx, image, -w / 2, -fh / 2 + pad, w, h);
      else missing(ctx, item.name, -w / 2, -fh / 2 + pad, w, h, c);
      ctx.restore();
      if (!item.label) return;
      const l = fit(item.label, { max: label * 0.44, min: 18, weight: 600, maxWidth: w, maxLines: 1 });
      drawText(ctx, l, -w / 2, fh / 2 - label + (label - l.height) / 2, { color: INK, align: 'center', maxWidth: w });
    });
  }
  ctx.restore();
}

// A picture that fills a box with round corners.
function photo(ctx, item, x, y, w, h, r, c, move) {
  const image = pictureNamed(item.name);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  ctx.clip();
  if (image) cover(ctx, image, x, y, w, h, move);
  else missing(ctx, item.name, x, y, w, h, c);
  ctx.restore();
}
// Draws a screen of pictures. When there are more, it scrolls to the next screen as soon
// as its first picture comes, and a bar at the side shows how far it is.
const scrolling = (draw) => (ctx, v, area, t, e, c) => {
  const screens = screensOf(v);
  const comes = (i) => (i ? e.cues[i - 1] ?? 0 : 0);
  const now = Math.max(0, screens.findLastIndex(([first]) => t >= comes(first)));
  const at = now ? now - 1 + smooth((t - comes(screens[now][0])) / 0.8) : 0;
  const step = area.h + Math.min(area.w, area.h) * 0.03;
  ctx.save();
  if (screens.length > 1) { ctx.beginPath(); ctx.rect(area.x - 14, area.y - 12, area.w + 28, area.h + 24); ctx.clip(); }
  // Every screen has the same sizes: `most` pictures fit, and `all` decides about the names.
  const same = { most: screens[0][1], all: v.items };
  screens.forEach(([first, many], k) => {
    if (Math.abs(k - at) >= 1) return;
    draw(ctx, { ...v, ...same, items: v.items.slice(first, first + many) }, { ...area, y: area.y + (k - at) * step }, t, { ...e, comes: (i) => comes(first + i) }, c);
  });
  ctx.restore();
  if (screens.length < 2) return;
  const [x, h] = [area.x + area.w + 16, area.h / screens.length];
  faded(ctx, 0.35, () => box(ctx, x, area.y, 8, area.h, 4, c.dim));
  box(ctx, x, area.y + at * h, 8, h, 4, c.accent);
};
// The largest size in which the captions of all pictures fit, so they look the same.
const sameSize = (texts, room) => Math.min(...texts.filter(Boolean).map((text) => fit(text, room).size), room.max);
// Item `i` of a screen grows into its place at its step.
function arrive(ctx, e, i, t, x, y, draw) {
  const p = smooth((t - e.comes(i)) / 0.45);
  if (!p) return;
  faded(ctx, p, () => {
    ctx.translate(x, y);
    ctx.scale(0.88 + 0.12 * p, 0.88 + 0.12 * p);
    ctx.translate(-x, -y);
    draw();
  });
}

// The number of columns that leaves the largest pictures. `foot` is below each one.
function columns(n, area, gap, foot) {
  let best = { size: 0 };
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const w = (area.w - gap * (cols - 1)) / cols;
    const h = (area.h - gap * (rows - 1)) / rows - foot;
    const size = Math.min(w, h * 1.25) * (cols * rows === n ? 1.12 : 1); // full rows look better
    if (size > best.size) best = { size, cols, rows, w, h: Math.max(1, h) };
  }
  return best;
}

// Rows of pictures with their captions below. `round` is for people.
function grid(ctx, v, area, t, e, c, round) {
  const n = v.items.length;
  const gap = Math.min(area.w, area.h) * (round ? 0.05 : 0.028);
  const text = Math.max(28, Math.min(area.w, area.h) * 0.052);
  const foot = v.all.some((item) => item.label) ? text * (round ? 3.4 : 2.1) : 0;
  let { cols, rows, w, h } = columns(v.most, area, gap, foot);
  if (round) w = h = Math.min(w, h);
  else [w, h] = [Math.min(w, h * 1.7), Math.min(h, w * 1.35)];
  const wide = round ? (area.w - gap * (cols - 1)) / cols : w; // names may be wider than a round photo
  const top = area.y + (area.h - rows * (h + foot) - gap * (rows - 1)) / 2;
  const room = { max: text, min: 18, weight: 600, maxWidth: wide, maxLines: round ? 2 : 1 };
  const size = sameSize(v.all.map((item) => item.label), room);
  v.items.forEach((item, i) => {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, n - row * cols); // the last row is in the middle
    const x = area.x + (area.w - inRow * wide - gap * (inRow - 1)) / 2 + (i % cols) * (wide + gap);
    const y = top + row * (h + foot + gap);
    arrive(ctx, e, i, t, x + wide / 2, y + h / 2, () => {
      const left = x + (wide - w) / 2;
      if (round) box(ctx, left - 6, y - 6, w + 12, h + 12, w / 2 + 6, c.accent);
      photo(ctx, item, left, y, w, h, round ? w / 2 : 22 * c.radius, c);
      if (!item.label) return;
      const l = fit(item.label, { ...room, max: size });
      drawText(ctx, l, x, y + h + text * (round ? 0.55 : 0.3), { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: wide });
    });
  });
}

// A caption over the lower edge of a picture.
function over(ctx, item, x, y, w, h, c) {
  if (!item.label) return;
  const l = fit(item.label, { max: Math.min(46, h * 0.16, w * 0.1), min: 16, weight: 700, maxWidth: w - 44, maxLines: 2 });
  const [bw, bh] = [l.width + 28, l.height + 14];
  box(ctx, x + 10, y + h - bh - 10, bw, bh, 14 * c.radius, c.panel);
  drawText(ctx, l, x + 24, y + h - bh - 3, { color: c.text, bold: c.accent, c });
}

// The first picture takes most of the room. The others share the rest.
function mosaic(ctx, v, area, t, e, c) {
  const n = v.items.length;
  const gap = Math.min(area.w, area.h) * 0.02;
  const wide = area.w > area.h * 1.2;
  const rest = n - 1;
  const lines = Math.ceil(rest / 2) || 1;
  const places = [];
  if (!rest) places.push([area.x, area.y, area.w, area.h]);
  else {
    const big = wide ? (area.w - gap) * 0.56 : (area.h - gap) * (v.most > 3 ? 0.5 : 0.62);
    places.push(wide ? [area.x, area.y, big, area.h] : [area.x, area.y, area.w, big]);
    const room = wide ? [area.x + big + gap, area.y, area.w - big - gap, area.h] : [area.x, area.y + big + gap, area.w, area.h - big - gap];
    const across = wide && rest === 2 ? 1 : 2; // two beside a wide one are below each other
    const count = across === 1 ? rest : lines;
    const h = (room[3] - gap * (count - 1)) / count;
    for (let i = 0; i < rest; i++) {
      const alone = across === 1 || (i === rest - 1 && rest % 2);
      const w = alone ? room[2] : (room[2] - gap) / 2;
      places.push([room[0] + (alone ? 0 : (i % 2) * (w + gap)), room[1] + Math.floor(i / across) * (h + gap), w, h]);
    }
  }
  v.items.forEach((item, i) => {
    const [x, y, w, h] = places[i];
    arrive(ctx, e, i, t, x + w / 2, y + h / 2, () => { photo(ctx, item, x, y, w, h, 24 * c.radius, c); over(ctx, item, x, y, w, h, c); });
  });
}

// A photo and its text in each row.
function rows(ctx, v, area, t, e, c) {
  const n = v.most;
  const gap = Math.min(area.w, area.h) * 0.026;
  const h = Math.min((area.h - gap * (n - 1)) / n, area.w * 0.36);
  const top = area.y + (area.h - n * h - gap * (n - 1)) / 2;
  const pad = h * 0.09;
  const w = Math.min((h - pad * 2) * 1.25, area.w * 0.42);
  const room = { max: 60, min: 18, weight: 600, maxWidth: area.w - w - pad * 2 - 56, maxLines: 4, maxHeight: h - pad * 2 };
  const size = sameSize(v.all.map((item) => item.label || item.name), room);
  v.items.forEach((item, i) => {
    const y = top + i * (h + gap);
    arrive(ctx, e, i, t, area.x + area.w / 2, y + h / 2, () => {
      box(ctx, area.x, y, area.w, h, 26 * c.radius, c.panel);
      photo(ctx, item, area.x + pad, y + pad, w, h - pad * 2, 18 * c.radius, c);
      const l = fit(item.label || item.name, { ...room, max: size });
      drawText(ctx, l, area.x + pad + w + 28, y + (h - l.height) / 2, { color: c.text, bold: c.accent, chip: c.bg, c });
    });
  });
}

// Before and after in one place. The line goes across, then waits in the middle.
function compare(ctx, v, area, t, e, c) {
  const [before, after] = v.items;
  const image = pictureNamed(before.name);
  const shape = image ? Math.min(1.8, Math.max(0.7, image.width / image.height)) : 1.2;
  const w = Math.min(area.w, area.h * shape);
  const h = w / shape;
  const [x, y] = [area.x + (area.w - w) / 2, area.y + (area.h - h) / 2];
  const since = after ? t - (e.cues[0] ?? 0) : -1;
  const at = since < 0 ? 1 : since < 1.1 ? 1 - 0.88 * smooth(since / 1.1) : 0.12 + 0.38 * smooth((since - 1.4) / 0.8);
  faded(ctx, smooth(t / 0.45), () => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 28 * c.radius);
    ctx.clip();
    const side = (item, from, to) => {
      if (!item || to - from < 1) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + from, y, to - from, h);
      ctx.clip();
      photo(ctx, item, x, y, w, h, 0, c);
      if (item.label) { // on its own side, and not wider than half
        const l = fit(item.label, { max: 44, min: 16, weight: 700, maxWidth: w / 2 - 60, maxLines: 2 });
        const left = item === before ? x + 16 : x + w - l.width - 44;
        box(ctx, left, y + h - l.height - 34, l.width + 28, l.height + 18, 14 * c.radius, c.panel);
        drawText(ctx, l, left + 14, y + h - l.height - 25, { color: c.text, bold: c.accent, c });
      }
      ctx.restore();
    };
    side(before, 0, w * at);
    side(after, w * at, w);
    if (since < 0) return;
    const mid = x + w * at;
    box(ctx, mid - 4, y, 8, h, 0, WHITE);
    dot(ctx, mid, y + h / 2, 34, WHITE);
    for (const s of [-1, 1]) line(ctx, [[mid + s * 9, y + h / 2 - 10], [mid + s * 19, y + h / 2], [mid + s * 9, y + h / 2 + 10]], 5, INK);
  });
}

// One large picture. The small ones below show which one it is.
function gallery(ctx, v, area, t, e, c) {
  const n = v.items.length;
  const { i, from } = shown(e, v, t);
  const gap = Math.min(area.w, area.h) * 0.02;
  const seen = Math.min(n, 7); // small ones at once. The row moves when there are more
  const small = n > 1 ? Math.min((area.w - gap * (seen - 1)) / seen, area.h * 0.16, area.w * 0.2) : 0;
  const h = area.h - (small ? small + gap * 2 : 0);
  const w = Math.min(area.w, h * 1.7); // a wide screen would cut off too much
  const x = area.x + (area.w - w) / 2;
  faded(ctx, smooth(t / 0.45), () => {
    slides(ctx, v, t, e, (item, move) => { photo(ctx, item, x, area.y, w, h, 28 * c.radius, c, move); over(ctx, item, x, area.y, w, h, c); });
    if (!small) return;
    const left = area.x + (area.w - seen * small - gap * (seen - 1)) / 2;
    const p = i ? smooth((t - from) / 0.5) : 1;
    const first = (k) => Math.min(n - seen, Math.max(0, k - 3)); // the current one is in the middle
    const moved = first(i - 1) + (first(i) - first(i - 1)) * p;
    const place = (k) => left + (k - moved) * (small + gap);
    const y = area.y + area.h - small;
    ctx.beginPath();
    ctx.rect(left - 8, y - 8, seen * (small + gap) - gap + 16, small + 16);
    ctx.clip();
    const mark = place(Math.max(0, i - 1)) + (place(i) - place(Math.max(0, i - 1))) * p; // moves to the next one
    box(ctx, mark - 6, y - 6, small + 12, small + 12, 18 * c.radius, c.accent);
    v.items.forEach((item, k) => faded(ctx, k === i ? 0.55 + 0.45 * p : 0.55, () => { box(ctx, place(k), y, small, small, 14 * c.radius, c.bg); photo(ctx, item, place(k), y, small, small, 14 * c.radius, c); }));
  });
}

// A screenshot in a phone or in a browser window.
function framed(ctx, v, area, t, e, c) {
  const phone = v.mode === 'phone';
  const labels = v.items.map((item) => item.label && fit(item.label, { max: 46, min: 22, weight: 600, maxWidth: area.w, maxLines: 2, maxHeight: area.h * 0.2 }));
  const foot = Math.max(0, ...labels.map((l) => (l ? l.height + 24 : 0)));
  const room = area.h - foot;
  const first = v.items.map((item) => pictureNamed(item.name)).find(Boolean);
  const shape = phone ? 0.48 : first ? Math.min(2, Math.max(1.1, first.width / first.height)) : 1.6;
  const edge = Math.min(area.w, room) * (phone ? 0.022 : 0.006);
  const bar = phone ? 0 : Math.min(area.w, room) * 0.075;
  const w = Math.min(area.w - edge * 2, (room - edge * 2 - bar) * shape);
  const h = w / shape;
  const [x, y] = [area.x + (area.w - w) / 2, area.y + (room - h - bar) / 2 + bar];
  const intro = smooth(t / 0.45);
  faded(ctx, intro, () => {
    ctx.translate(0, 40 * (1 - intro));
    const r = phone ? w * 0.13 : 20 * c.radius;
    box(ctx, x - edge + 6, y - bar - edge + 12, w + edge * 2, h + bar + edge * 2, r + edge, 'rgba(0, 0, 0, .25)');
    box(ctx, x - edge, y - bar - edge, w + edge * 2, h + bar + edge * 2, r + edge, phone ? '#11141c' : '#dfe4ee');
    if (!phone) {
      ['#ff5f57', '#febc2e', '#28c840'].forEach((color, k) => dot(ctx, x + bar * (0.5 + k * 0.42), y - bar / 2, bar * 0.13, color));
      box(ctx, x + bar * 1.9, y - bar * 0.76, w - bar * 2.4, bar * 0.52, bar * 0.26, WHITE);
    }
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, phone ? r : [0, 0, r, r]);
    ctx.clip();
    slides(ctx, v, t, e, (item) => {
      const image = pictureNamed(item.name);
      if (!image) { missing(ctx, item.name, x, y, w, h, c); return; }
      box(ctx, x, y, w, h, 0, WHITE);
      // A long page starts at its top.
      const k = w / image.width;
      ctx.imageSmoothingQuality = 'high';
      if (image.height * k >= h * 0.9) ctx.drawImage(image, x, y, w, image.height * k);
      else ctx.drawImage(image, x, y + (h - image.height * k) / 2, w, image.height * k);
    });
    ctx.restore();
    if (phone) box(ctx, x + w * 0.35, y + w * 0.035, w * 0.3, w * 0.075, w * 0.04, '#11141c');
  });
  slides(ctx, v, t, e, (item) => { const l = labels[v.items.indexOf(item)]; if (l) faded(ctx, intro, () => drawText(ctx, l, area.x, y + h + edge + 22, { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: area.w })); });
}

const STYLES = { polaroid: pile, carousel, grid: scrolling(grid), circle: scrolling((...all) => grid(...all, true)), mosaic: scrolling(mosaic), list: scrolling(rows), compare, gallery, phone: framed, browser: framed };

export function drawPicture(ctx, v, area, t, e, c) {
  if (!v.items.length) return;
  if (Object.hasOwn(STYLES, v.mode)) { STYLES[v.mode](ctx, v, area, t, e, c); return; }
  if (v.mode === 'full' && !e.part) { // the picture itself is behind everything
    const { i, from } = shown(e, v, t);
    const { label } = v.items[i];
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
  slides(ctx, v, t, e, (item, move) => {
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
      if (image) cover(ctx, image, x, y, w, h, move);
      else missing(ctx, item.name, x, y, w, h, c);
      ctx.restore();
      if (l) drawText(ctx, l, area.x, y + h + 24, { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: area.w });
    });
  });
}

// A picture over the whole screen. `titled`: there is a heading, a logo or a
// name at the top, which must be readable on any picture.
export function drawFull(ctx, v, t, e, c, W, H, titled) {
  slides(ctx, v, t, e, (item, move) => {
    const image = pictureNamed(item.name);
    if (image) cover(ctx, image, 0, 0, W, H, move);
    else missing(ctx, item.name, 0, 0, W, H, c);
  });
  if (!titled) return;
  const shade = ctx.createLinearGradient(0, 0, 0, H * 0.4);
  [[0, 'D0'], [0.45, 'B4'], [1, '00']].forEach(([at, alpha]) => shade.addColorStop(at, `${c.bg}${alpha}`));
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H * 0.4);
}
