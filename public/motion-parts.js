// Small shapes and timing helpers shared by the moving drawings.

export const TAU = Math.PI * 2;
export const clamp = (v) => Math.min(1, Math.max(0, v));
export const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
export const wave = (t, period, shift = 0) => Math.sin((t / period + shift) * TAU);

export function box(ctx, x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function dot(ctx, x, y, r, fill) {
  if (ctx.comic?.hand?.(x, y, r, fill)) return; // a hand of the comic people
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

export function line(ctx, points, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

export function faded(ctx, alpha, fn) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  fn();
  ctx.restore();
}

export function at(ctx, x, y, scale, fn) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  fn();
  ctx.restore();
}

export function ring(ctx, x, y, r, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
}

export function shape(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  points.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  ctx.fill();
}

// Two strokes that end in a point at (x, y), facing `angle`.
export function arrow(ctx, x, y, angle, size, width, color) {
  const back = (turn) => [x - Math.cos(angle + turn) * size, y - Math.sin(angle + turn) * size];
  line(ctx, [back(0.6), [x, y], back(-0.6)], width, color);
}

// Someone's own words for the ones in a drawing, while it is drawn: a Map, or null.
let changed = null;
export const wordOf = (text) => changed?.get(text) ?? text;
export function withWords(map, draw) {
  const before = changed;
  changed = map;
  try { draw(); } finally { changed = before; }
}
// The values that someone wrote for the drawing, read by motion-values.js, or null.
let given = null;
export const chosen = () => given;
export function withValues(values, draw) {
  const before = given;
  given = values;
  try { draw(); } finally { given = before; }
}
// Text that gets smaller when it is wider than `max`.
export function fit(ctx, text, x, y, size, max, color, family) {
  ctx.font = `700 ${size}px ${family}`;
  const w = ctx.measureText(text).width;
  const s = w > max ? (size * max) / w : size;
  words(ctx, text, x, y - (size - s) * 0.35, s, color, family);
}
// When a drawing has a chosen color, faces keep their own colors.
export const painting = { off: false };
export function natural(draw) {
  const before = painting.off;
  painting.off = true;
  try { draw(); } finally { painting.off = before; }
}

export function words(ctx, text, x, y, size, color, family) {
  ctx.font = `700 ${size}px ${family}`;
  const own = wordOf(text);
  if (own !== text) {
    // Someone's own word takes about the room of the usual one.
    const [room, w] = [Math.max(ctx.measureText(text).width * 1.1, size * 1.3), ctx.measureText(own).width];
    if (w > room) { y -= (size - (size * room) / w) * 0.35; ctx.font = `700 ${(size * room) / w}px ${family}`; }
    text = own;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

// 0 to 1 and back to 0: fades in at `from`, out at `to`.
export const during = (t, from, to, edge = 0.25) => smooth((t - from) / edge) * smooth((to - t) / edge);

export const mixPoint = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);

export const tick = (ctx, x, y, size, width, color) => line(ctx, [[x - size * 0.8, y + size * 0.05], [x - size * 0.2, y + size * 0.65], [x + size * 0.85, y - size * 0.6]], width, color);

export function cross(ctx, x, y, size, width, color) {
  for (const s of [-1, 1]) line(ctx, [[x - size, y - size * s], [x + size, y + size * s]], width, color);
}

export function gear(ctx, x, y, r, teeth, angle, color, hole) {
  const step = TAU / teeth;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = angle + i * step;
    for (const [f, d] of [[-0.29, 0.82], [-0.17, 1], [0.17, 1], [0.29, 0.82]]) {
      ctx.lineTo(x + Math.cos(a + f * step) * r * d, y + Math.sin(a + f * step) * r * d);
    }
  }
  ctx.closePath();
  ctx.fill();
  dot(ctx, x, y, r * 0.36, hole);
}

// A square with a value in it, filled when `on`.
export function cell(ctx, x, y, size, text, on, c, family) {
  box(ctx, x - size / 2, y - size / 2, size, size, 7, c.accent);
  if (!on) box(ctx, x - size / 2 + 4, y - size / 2 + 4, size - 8, size - 8, 4, c.panel);
  fit(ctx, String(text), x, y + size * 0.21, size * 0.58, size - 6, on ? c.onAccent : c.text, family);
}

export function magnifier(ctx, x, y, r, color) {
  line(ctx, [[x + r * 0.72, y + r * 0.72], [x + r * 1.6, y + r * 1.6]], r * 0.38, color);
  ring(ctx, x, y, r, r * 0.26, color);
}
