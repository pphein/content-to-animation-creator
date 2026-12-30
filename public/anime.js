// Draws any drawing in the anime design of the ones with "-v3" (see motion-v3.js): thin
// lines, shadows and lights with a hard border, and faces with large bright eyes and hair
// in strands. While it draws, `ctx.anime` is { t, raw }, and the shared faces of
// motion-figure.js and motion-pictures.js use the ones from here. `raw` draws something
// without lines and shadows around its parts.
import { contrast } from './look.js';
import { TAU, faded, smooth, wave } from './motion-parts.js';

export const PEN = '#4B2E45';
const WHITE = '#FFFFFF';
const LINE = 2.1; // in units of a drawing, which is 200 wide

// ---- the parts of a face ----

export const stroke = (ctx, color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(); };
export const fill = (ctx, color, path) => { ctx.beginPath(); path(ctx); ctx.fillStyle = color; ctx.fill(); };
export const pen = (ctx, path, width = 2, color = PEN) => { ctx.beginPath(); path(ctx); stroke(ctx, color, width); };
export const egg = (x, y, rx, ry, turn = 0) => (p) => p.ellipse(x, y, rx, ry, turn, 0, TAU);
// Through points with round corners between them: [x, y] is a tip, [x, y, cx, cy] bends.
export const strands = (points) => (p) => { points.forEach(([x, y, cx, cy], i) => (!i ? p.moveTo(x, y) : cx === undefined ? p.lineTo(x, y) : p.quadraticCurveTo(cx, cy, x, y))); p.closePath(); };

// `side` is -1 for the left eye. `open` goes from 0 to 1. [dark, middle, light] of the
// iris, which has the size `iris` and looks to `look`.
export function eye(ctx, x, y, w, h, side, open, [dark, middle, light], look = 0, { ink = PEN, iris = 1 } = {}) {
  const lash = (up) => (p) => { p.moveTo(x - side * w * 0.98, y - h * 0.2 * up); p.bezierCurveTo(x - side * w * 0.7, y - h * 1.08 * up, x + side * w * 0.7, y - h * 1.08 * up, x + side * w * 1.04, y - h * 0.16 * up); p.lineTo(x + side * w * 1.34, y - h * 0.34 * up); };
  if (open < 0.25) { pen(ctx, (p) => { p.moveTo(x - w, y + h * 0.35); p.quadraticCurveTo(x, y - h * 0.5, x + w, y + h * 0.35); }, 2.8, ink); return; }
  const white = (p) => { p.moveTo(x - w, y - h * 0.2 * open); p.bezierCurveTo(x - w * 0.7, y - h * 1.08 * open, x + w * 0.7, y - h * 1.08 * open, x + w, y - h * 0.2 * open); p.bezierCurveTo(x + w * 0.9, y + h * 0.95, x - w * 0.9, y + h * 0.95, x - w, y - h * 0.2 * open); p.closePath(); };
  fill(ctx, WHITE, white);
  ctx.save();
  ctx.beginPath(); white(ctx); ctx.clip();
  const cx = x + look;
  const [a, b] = [w * iris, h * iris];
  fill(ctx, dark, egg(cx, y, a * 0.76, b * 0.94));
  fill(ctx, middle, egg(cx, y + b * 0.3, a * 0.64, b * 0.66));
  fill(ctx, light, egg(cx, y + b * 0.58, a * 0.46, b * 0.36));
  fill(ctx, '#241630', egg(cx, y - b * 0.02, a * 0.3, b * 0.4));
  faded(ctx, 0.22, () => fill(ctx, PEN, (p) => p.rect(x - w * 2, y - h * 1.2, w * 4, h * 0.62)));
  fill(ctx, WHITE, egg(cx - a * 0.28, y - b * 0.36, a * 0.27, b * 0.25, -0.3));
  fill(ctx, WHITE, egg(cx + a * 0.3, y + b * 0.36, a * 0.13, b * 0.12));
  ctx.restore();
  pen(ctx, lash(open), w * 0.34, ink);
}
// The round eye of a small animal, for one that is a dot of radius `r` in the usual design.
export const animeDot = (ctx, x, y, r) => ctx.anime.raw(() => {
  const [dark, middle, light] = IRIS.amber;
  fill(ctx, WHITE, egg(x, y, r * 1.5, r * 1.75));
  fill(ctx, dark, egg(x, y, r * 1.3, r * 1.6));
  fill(ctx, middle, egg(x, y + r * 0.5, r * 1.02, r * 1.02));
  fill(ctx, light, egg(x, y + r * 0.92, r * 0.7, r * 0.54));
  fill(ctx, '#241630', egg(x, y, r * 0.55, r * 0.75));
  fill(ctx, WHITE, egg(x - r * 0.42, y - r * 0.62, r * 0.46, r * 0.46));
  fill(ctx, WHITE, egg(x + r * 0.5, y + r * 0.6, r * 0.2, r * 0.2));
  pen(ctx, (p) => p.ellipse(x, y, r * 1.45, r * 1.7, 0, Math.PI * 1.08, Math.PI * 1.92), r * 0.42);
});
export const blush = (ctx, x, y, s) => { faded(ctx, 0.4, () => fill(ctx, '#FF7F9C', egg(x, y, 7 * s, 3.6 * s))); for (const d of [-3, 0, 3]) pen(ctx, (p) => { p.moveTo(x + (d + 1) * s, y - 1.8 * s); p.lineTo(x + (d - 1) * s, y + 1.8 * s); }, 1, '#E85B7C'); };

// The iris: [dark, middle, light].
export const IRIS = {
  teal: ['#1D4F5C', '#2FA6A0', '#A8F0DC'], violet: ['#45276E', '#8757C9', '#D9BEFF'], green: ['#1F5136', '#3FA564', '#BDF2B4'], blue: ['#1E3F78', '#3F86DB', '#B4E3FF'],
  amber: ['#6B3413', '#D9822B', '#FFDC8A'], pink: ['#7A2E6E', '#D94F8C', '#FFC1DA'],
};
export const irisFor = (hair) => IRIS[{ short: 'blue', bob: 'violet', spiky: 'green', pigtails: 'pink', long: 'teal', parted: 'teal', bun: 'violet', curly: 'amber' }[hair] ?? 'blue'];

// The face for a head of radius 35 around 0, 0, for each mood of motion-figure.js.
export function animeFace(ctx, t, { ink: chosen, iris }, mood, talking) {
  const ink = contrast(chosen, WHITE) > 4 ? PEN : chosen; // a light face on a dark thing
  const person = !!iris; // the others have cheeks of their own, and a nose between the eyes
  const colors = iris ?? IRIS.amber;
  const [X, Y, W, H] = person ? [14, 4, 9, 11.6] : [13.2, 2, 7.9, 10.2];
  const lid = t % 3.7 > 3.55 ? 0 : 1;
  const eyes = (open = 1, { look = wave(t, 5) * 0.7, w = 1, h = 1, size = 1 } = {}) => { for (const s of [-1, 1]) eye(ctx, s * X, Y, W * w, H * h, s, open * lid, colors, look, { ink, iris: size }); };
  const closed = (up) => { for (const s of [-1, 1]) pen(ctx, (p) => { p.moveTo(s * X - 8, Y + 2 * up); p.quadraticCurveTo(s * X, Y - 9 * up, s * X + 8, Y + 2 * up); }, 2.8, ink); };
  const brows = (inner, outer, y = -13) => { for (const s of [-1, 1]) pen(ctx, (p) => { p.moveTo(s * 5, y + inner); p.quadraticCurveTo(s * 13, y - 2 + (inner + outer) / 2, s * 21, y + outer); }, 2.4, ink); };
  const line = (points, width = 2.4) => pen(ctx, (p) => points.forEach(([x, y, a, b], i) => (!i ? p.moveTo(x, y) : a === undefined ? p.lineTo(x, y) : p.quadraticCurveTo(a, b, x, y))), width, ink);
  // An open mouth with a tongue: half as wide as `w`, `h` deep, from `y`.
  const open = (w, h, y = 17, top = 2) => {
    const path = (p) => { p.moveTo(-w, y); p.quadraticCurveTo(0, y + top, w, y); p.bezierCurveTo(w * 0.85, y + h * 1.25, -w * 0.85, y + h * 1.25, -w, y); p.closePath(); };
    fill(ctx, '#A32F4A', path);
    ctx.save(); ctx.beginPath(); path(ctx); ctx.clip(); fill(ctx, '#FF93A3', egg(0, y + h, w * 0.7, h * 0.42)); ctx.restore();
    pen(ctx, path, 2, ink);
  };
  const mouth = (fn) => (talking ? open(5.5, 2.5 + 7 * Math.abs(wave(t, 0.62)) * (0.6 + 0.4 * wave(t, 1.7)), 19, 1) : fn());
  const sweat = () => { const y = -16 + 3 * wave(t, 1.6); fill(ctx, '#7CC8F5', (p) => { p.moveTo(29, y - 9); p.bezierCurveTo(36, y + 1, 34, y + 7, 29, y + 7); p.bezierCurveTo(24, y + 7, 22, y + 1, 29, y - 9); }); pen(ctx, (p) => { p.moveTo(29, y - 9); p.bezierCurveTo(36, y + 1, 34, y + 7, 29, y + 7); p.bezierCurveTo(24, y + 7, 22, y + 1, 29, y - 9); }, 1.4, '#3E86C8'); };
  const pink = () => { if (person) for (const s of [-1, 1]) blush(ctx, s * 22, 17, 0.8); };
  // The mark of anger on the forehead.
  const cross = () => { const r = 5.5 + 1.2 * wave(t, 0.7); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pen(ctx, (p) => { p.moveTo(24 + a * r, -24 + b * 2); p.quadraticCurveTo(24 + a * 2, -24 + b * 2, 24 + a * 2, -24 + b * r); }, 2.6, '#E0364C'); };
  if (person && !talking && mood !== 'shout' && mood !== 'surprised') pen(ctx, (p) => { p.moveTo(0.6, 11.5); p.lineTo(-0.8, 13.4); }, 1.4, '#A0523D');
  switch (mood) {
    case 'laugh': closed(1); pink(); mouth(() => open(10, 11)); break;
    case 'sad': eyes(0.86, { look: 0 }); brows(-4, 2); mouth(() => line([[-7, 24], [7, 24, 0, 17]])); break;
    case 'cry':
      closed(-0.7); brows(-4, 2);
      for (const s of [-1, 1]) for (const k of [0, 0.5]) { const p = (t / 1.1 + k) % 1; faded(ctx, 0.9 * (1 - p), () => fill(ctx, '#7CC8F5', egg(s * (17 + 5 * p), 9 + 24 * p, 3.2, 4.4))); }
      mouth(() => open(7, 9, 19, -3)); break;
    case 'angry': eyes(0.84); brows(4, -4, -10); cross(); mouth(() => line([[-8, 25], [8, 25, 0, 17]])); break;
    case 'shout': eyes(0.84); brows(4, -4, -10); cross(); open(8.5, 7 + 6 * Math.abs(wave(t, 0.5)), 18, -2); break;
    case 'surprised': eyes(1, { h: 1.12, size: 0.7 }); brows(-3, -1, -17); mouth(() => { fill(ctx, '#A32F4A', egg(0, 23, 4.6, 6)); pen(ctx, egg(0, 23, 4.6, 6), 2, ink); }); break;
    case 'think': eyes(1, { look: 2.6 }); brows(-1, 1, -13); mouth(() => line([[-3, 21], [7, 19]])); break;
    case 'confused': eyes(1, { size: 0.85 }); brows(-4, 1); sweat(); mouth(() => line([[-9, 21], [-4.5, 18.5], [0, 21.5], [4.5, 18.5], [9, 21]])); break;
    case 'scared': eyes(1, { h: 1.1, size: 0.5, look: wave(t, 0.23) }); brows(-5, 1, -15); sweat(); mouth(() => line([[-9, 23], [-4.5, 19], [0, 23], [4.5, 19], [9, 23]])); break;
    case 'sleep': closed(-0.7); mouth(() => { fill(ctx, '#A32F4A', egg(0, 20, 3.4, 2.6 + 1.3 * wave(t, 2.6))); pen(ctx, egg(0, 20, 3.4, 2.6 + 1.3 * wave(t, 2.6)), 1.6, ink); }); break;
    case 'flat': eyes(0.66); brows(0, 0, -10); mouth(() => line([[-6, 21], [6, 21]])); break;
    default: eyes(); pink(); mouth(() => line([[-6.5, 19], [6.5, 19, 0, 25.5]]));
  }
}

// The head of radius 35: round above, with cheeks and a chin.
export const headShape = (p) => { p.arc(0, 0, 35, Math.PI * 0.94, Math.PI * 2.06); p.bezierCurveTo(32, 20, 18, 31, 6, 37); p.quadraticCurveTo(0, 40, -6, 37); p.bezierCurveTo(-18, 31, -32, 20, -34.4, 6.6); p.closePath(); };

const BACK = {
  long: (w) => [[-34, -30], [-46 + w, 20, -50, -6], [-42 + w, 58, -44, 42], [-30, 46], [-22 + w, 56, -26, 52], [-12, 44], [12, 44], [22 + w, 56, 16, 52], [30, 46], [42 + w, 58, 36, 54], [46 + w, 20, 46, 42], [34, -30, 50, -6]],
  bob: (w) => [[-34, -30], [-48 + w, 26, -50, 0], [-36, 22, -42, 26], [-28 + w, 36, -32, 32], [-10, 26], [10, 26], [28 + w, 36, 18, 32], [36, 22], [48 + w, 26, 42, 26], [34, -30, 50, 0]],
};
// The hair behind the head. False for a style that looks right as it is.
export function animeBack(ctx, style, color) {
  const w = wave(ctx.anime.t, 3.1) * 2;
  if (BACK[style]) { fill(ctx, color, strands(BACK[style](w))); return true; }
  if (style !== 'pigtails') return false;
  for (const s of [-1, 1]) fill(ctx, color, strands([[s * 30, -20], [s * 60 + w, 8, s * 56, -26], [s * 56 + w * 2, 48, s * 62, 32], [s * 47 + w, 34, s * 50, 42], [s * 40 + w, 42, s * 43, 40], [s * 30, -4, s * 38, 14]]));
  return true;
}

const FRONT = {
  short: (w) => [[0, -45], [-39, -12, -36, -43], [-36, 4, -39, -3], [-32, -8, -33, -1], [-23 + w, -6, -28, -6], [-14, -21, -16, -11], [-5 + w, -7, -10, -12], [2, -22, 1, -13], [13 + w, -6, 7, -10], [19, -19, 18, -12], [28 + w, -5, 23, -8], [32, -9, 31, -6], [36, 4, 33, -1], [39, -12, 39, -3], [0, -45, 36, -43]],
  soft: (w) => [[0, -46], [-40, -12, -38, -44], [-39 + w, 15, -42, 4], [-31, -4, -33, 8], [-20 + w, -5, -26, -4], [-13, -20, -14, -10], [-3 + w, -6, -8, -11], [3, -21, 2, -12], [14 + w, -5, 8, -9], [20, -18, 19, -11], [29 + w, -4, 24, -7], [32, -8, 31, -5], [39 + w, 15, 33, 8], [40, -12, 42, 4], [0, -46, 38, -44]],
  spiky: (w) => [[-36, 4], [-47 + w, -16, -44, -4], [-37, -20], [-46 + w, -38, -44, -28], [-30, -36], [-26 + w, -58, -30, -48], [-12, -43], [1 + w, -63, -7, -52], [11, -44], [29 + w, -57, 21, -50], [30, -36], [47 + w, -38, 40, -36], [38, -20], [47 + w, -15, 44, -18], [36, 4, 44, -4], [30, -8], [21 + w, -5, 25, -6], [15, -20], [4 + w, -5, 10, -11], [-4, -21], [-14 + w, -5, -8, -10], [-20, -18], [-29 + w, -4, -25, -8], [-32, -8]],
};
export function animeFront(ctx, style, color) {
  if (style === 'bald' || style === 'none' || style === 'curly') return false;
  const w = wave(ctx.anime.t, 2.7) * 1.2;
  fill(ctx, color, strands((FRONT[style] ?? FRONT[style === 'parted' ? 'short' : 'soft'])(w)));
  // A ring of light with the shape of the strands.
  ctx.anime.raw(() => faded(ctx, 0.42, () => fill(ctx, WHITE, strands([[-31, -22], [-26, -17], [-21, -24], [-15, -20], [-9, -28], [-2, -23], [4, -29], [11, -23], [16, -26], [21, -20], [23, -27], [-2, -36, 13, -35], [-31, -22, -21, -34]]))));
  return true;
}

// ---- the lines, shadows and lights ----

const known = new Map();
// Whether a color can have a line around it, and whether a light is seen on it.
const about = (color) => {
  if (typeof color !== 'string') return [false, false];
  if (!known.has(color)) known.set(color, /^#[0-9a-f]{6}$/i.test(color) ? [contrast(color, PEN) >= 1.35, contrast(color, WHITE) > 1.25] : [false, false]);
  return known.get(color);
};
export const PATHS = {
  moveTo: (x, y) => [x, y, x, y], lineTo: (x, y) => [x, y, x, y], rect: (x, y, w, h) => [x, y, x + w, y + h], roundRect: (x, y, w, h) => [x, y, x + w, y + h],
  arc: (x, y, r) => [x - r, y - r, x + r, y + r], ellipse: (x, y, a, b) => [x - Math.max(a, b), y - Math.max(a, b), x + Math.max(a, b), y + Math.max(a, b)],
  quadraticCurveTo: (a, b, x, y) => [(a + x) / 2, (b + y) / 2, x, y], bezierCurveTo: (a, b, d, e, x, y) => [Math.min((a + x) / 2, (d + x) / 2), Math.min((b + y) / 2, (e + y) / 2), Math.max((a + x) / 2, (d + x) / 2), Math.max((b + y) / 2, (e + y) / 2)],
};
const SHADE = 'rgba(84,40,120,.23)';

export function anime(ctx, t, draw) {
  const start = ctx.getTransform?.();
  if (ctx.anime || !start || !Number.isFinite(start.a) || typeof ctx.createRadialGradient !== 'function') { draw(); return; }
  const base = Math.hypot(start.a, start.b);
  const seen = ctx.globalAlpha || 1;
  const real = { fill: ctx.fill, stroke: ctx.stroke, beginPath: ctx.beginPath };
  for (const name of Object.keys(PATHS)) real[name] = ctx[name];
  let area = null;
  let boxy = true; // the path is only a rectangle
  let raw = 0;
  const grow = ([a, b, d, e]) => { area = area ? [Math.min(area[0], a, d), Math.min(area[1], b, e), Math.max(area[2], a, d), Math.max(area[3], b, e)] : [Math.min(a, d), Math.min(b, e), Math.max(a, d), Math.max(b, e)]; };
  // How many units of the drawing one unit is here.
  const scale = () => { const m = ctx.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / base || 1; };
  // A part that is half gone, such as a ray of light, has no line. It comes and goes slowly.
  const solid = () => smooth((ctx.globalAlpha / seen - 0.45) / 0.45);
  const around = (width, strong) => {
    ctx.save();
    ctx.globalAlpha *= strong;
    Object.assign(ctx, { strokeStyle: PEN, lineWidth: width, lineJoin: 'round' });
    ctx.setLineDash([]);
    real.stroke.call(ctx);
    ctx.restore();
  };
  const light = (a, k, shiny) => {
    const [x, y, X, Y] = area;
    const [w, h] = [X - x, Y - y];
    const long = boxy && Math.max(w / h, h / w) > 1.7;
    const r = Math.max(w, h);
    const g = !long ? ctx.createRadialGradient(x + w * 0.34, y + h * 0.28, 0, x + w * 0.34, y + h * 0.28, r) : w > h ? ctx.createLinearGradient(0, y, 0, Y) : ctx.createLinearGradient(x, 0, X, 0);
    const edge = long ? 0.74 : 0.6;
    g.addColorStop(0, 'rgba(84,40,120,0)'); g.addColorStop(edge, 'rgba(84,40,120,0)'); g.addColorStop(edge + 0.012, SHADE); g.addColorStop(1, SHADE);
    ctx.save(); ctx.fillStyle = g; real.fill.apply(ctx, a); ctx.restore();
    if (!shiny || boxy || Math.min(w, h) * k < 34) return;
    // A thin light along the upper left.
    const s = ctx.createRadialGradient(x + w * 0.62, y + h * 0.66, 0, x + w * 0.62, y + h * 0.66, r);
    for (const [p, v] of [[0, 0], [0.55, 0], [0.56, 0.42], [0.605, 0.42], [0.615, 0], [1, 0]]) s.addColorStop(p, `rgba(255,255,255,${v})`);
    ctx.save(); ctx.fillStyle = s; real.fill.apply(ctx, a); ctx.restore();
  };
  try {
    ctx.anime = { t, raw: (fn) => { raw++; try { fn(); } finally { raw--; } } };
    ctx.beginPath = () => { area = null; boxy = true; real.beginPath.call(ctx); };
    for (const [name, box] of Object.entries(PATHS)) ctx[name] = (...a) => { grow(box(...a)); if (!/rect$/i.test(name)) boxy = false; real[name].apply(ctx, a); };
    ctx.fill = (...a) => {
      if (raw || !area || (a.length && typeof a[0] === 'object')) { real.fill.apply(ctx, a); return; }
      const k = scale();
      const wide = Math.min(area[2] - area[0], area[3] - area[1]) * k;
      const strong = wide > 7 ? solid() : 0;
      const [lined, shiny] = strong ? about(ctx.fillStyle) : [];
      if (lined) around(((wide > 20 ? LINE : LINE * 0.7) * 2) / k, strong);
      real.fill.apply(ctx, a);
      if (lined && wide > 18) light(a, k, shiny);
    };
    ctx.stroke = (...a) => {
      if (raw || a.length) { real.stroke.apply(ctx, a); return; }
      const k = scale();
      if (ctx.lineWidth * k > 5 && about(ctx.strokeStyle)[0]) { const strong = solid(); if (strong) around(ctx.lineWidth + (LINE * 1.7) / k, strong); }
      real.stroke.call(ctx);
    };
    draw();
  } finally {
    for (const name of [...Object.keys(real), 'anime']) delete ctx[name];
  }
}
