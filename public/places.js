// Painted places behind a scene: "@place classroom". They are made only with the colors of
// the theme, and stay close to its background, so every text on them can be read. Each one
// is painted once for a video shape, so it costs no time while the video plays.
import { contrast } from './look.js';

export const PLACES = {
  none: 'None', classroom: 'Classroom', office: 'Office', home: 'Living room', bedroom: 'Bedroom', kitchen: 'Kitchen', cafe: 'Café', 'coffee-shop': 'Coffee shop', 'tea-shop': 'Tea shop', restaurant: 'Restaurant', bar: 'Bar',
  'shopping-center': 'Shopping center', supermarket: 'Supermarket', market: 'Market', library: 'Library', hospital: 'Hospital', gym: 'Gym', airport: 'Airport', street: 'Street', park: 'Park', beach: 'Beach', 'server-room': 'Server room', stadium: 'Stadium',
};
// Other names that people write.
export const PLACE_ALSO = { mall: 'shopping-center', 'shopping-mall': 'shopping-center', 'shopping-centre': 'shopping-center', shop: 'supermarket', 'cafe-shop': 'coffee-shop', café: 'cafe', teashop: 'tea-shop', pub: 'bar', school: 'classroom', clinic: 'hospital', 'living-room': 'home' };

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, p) => { const [x, y] = [rgb(a), rgb(b)]; return `#${x.map((v, i) => Math.round(v + (y[i] - v) * p).toString(16).padStart(2, '0')).join('')}`; };
const isHex = (color) => /^#[0-9a-f]{6}$/i.test(color ?? '');

// The colors of a place. Each is the background with a part of another color in it, and
// less of it when a text or a named color would be harder to read.
const KEEP = 0.78;
export function placeColors(c) {
  const inks = [c.text, c.accent, c.hot, ...Object.values(c.tones)].filter(isHex);
  const toward = (color, p) => {
    if (!isHex(color)) return c.bg;
    for (let q = p; q > 0.01; q -= 0.01) {
      const made = mix(c.bg, color, q);
      if (inks.every((ink) => contrast(ink, made) >= contrast(ink, c.bg) * KEEP)) return made;
    }
    return c.bg;
  };
  const light = contrast(c.bg, '#000000') > contrast(c.bg, '#FFFFFF');
  const { yellow, green, blue, red, orange, purple } = c.tones;
  return {
    bg: c.bg, light, wall: toward(c.accent, 0.05), pale: toward('#FFFFFF', light ? 0.45 : 0.07), glow: light ? toward('#FFE08A', 0.5) : toward(yellow, 0.1),
    soft: toward(c.text, 0.05), mid: toward(c.text, 0.09), deep: toward(light ? c.text : '#000000', light ? 0.13 : 0.3), dark: toward(light ? c.text : '#000000', light ? 0.17 : 0.45),
    main: toward(c.accent, 0.13), strong: toward(c.accent, 0.2), warm: toward(orange, 0.15), sun: light ? toward('#FFC64D', 0.55) : toward(yellow, 0.22), leaf: toward(green, 0.16), leafy: toward(green, 0.23), water: toward(blue, 0.16), sea: toward(blue, 0.22), red: toward(red, 0.16), plum: toward(purple, 0.14),
  };
}

// What the places are painted with. `u` is 1 for a video that is 1080 wide or high.
function brushes(ctx, W, H) {
  let seed = 23; // the same picture in the preview and in the video
  const random = (from = 0, to = 1) => from + (to - from) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const u = Math.min(W, H) / 1080;
  const poly = (color, ...points) => { ctx.fillStyle = color; ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
  // Edges that are not quite straight, as if by hand.
  const box = (color, x, y, w, h, wild = 3) => { const r = () => random(-wild, wild) * u; poly(color, [x + r(), y + r()], [x + w + r(), y + r()], [x + w + r(), y + h + r()], [x + r(), y + h + r()]); };
  const round = (color, x, y, rx, ry = rx) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); };
  const line = (color, width, ...points) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  const inside = (x, y, w, h, draw) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); draw(); ctx.restore(); };
  // Light that falls on the things behind it.
  const shine = (color, ...points) => { ctx.globalAlpha = 0.5; poly(color, ...points); ctx.globalAlpha = 1; };
  // Marks of a dry brush inside a box.
  const strokes = (color, x, y, w, h, n) => { for (let i = 0; i < n; i++) { const [a, b, l] = [x + random(0, w * 0.8), y + random(0, h), random(0.12, 0.34) * w]; poly(color, [a, b], [a + l, b - random(2, 9) * u], [a + l * 0.92, b + random(2, 7) * u], [a + 8 * u, b + random(5, 12) * u]); } };
  return { random, u, poly, shine, inside, box, round, line, strokes };
}

// ---- things that are in more than one place ----

function pane(b, k, x, y, w, h, view) {
  b.box(k.deep, x - 16 * b.u, y - 16 * b.u, w + 32 * b.u, h + 32 * b.u);
  b.box(k.pale, x, y, w, h);
  if (view) b.inside(x, y, w, h, view);
  b.shine(k.glow, [x + w * 0.12, y + h], [x + w * 0.52, y], [x + w * 0.72, y], [x + w * 0.32, y + h]);
  b.box(k.deep, x + w / 2 - 6 * b.u, y, 12 * b.u, h, 1);
  b.box(k.deep, x, y + h * 0.44, w, 12 * b.u, 1);
}
function plant(b, k, x, y, s) {
  for (const [a, l] of [[-1.05, 0.8], [-0.6, 1.05], [-0.15, 1.2], [0.3, 1.1], [0.75, 0.95], [1.15, 0.7]]) {
    const [tx, ty] = [x + Math.sin(a) * l * 150 * s, y - 90 * s - Math.cos(a) * l * 150 * s];
    const [nx, ny] = [Math.cos(a) * 26 * s, Math.sin(a) * 26 * s];
    b.poly(a > 0.2 ? k.leaf : k.leafy, [x, y - 80 * s], [(x + tx) / 2 - nx, (y - 80 * s + ty) / 2 - ny], [tx, ty], [(x + tx) / 2 + nx, (y - 80 * s + ty) / 2 + ny]);
  }
  b.poly(k.warm, [x - 52 * s, y - 92 * s], [x + 52 * s, y - 92 * s], [x + 38 * s, y], [x - 38 * s, y]);
  b.poly(k.deep, [x + 14 * s, y - 92 * s], [x + 52 * s, y - 92 * s], [x + 38 * s, y], [x + 4 * s, y]);
}
function pendant(b, k, x, y, s) {
  b.line(k.dark, 5 * s, [x, -10], [x, y]);
  b.shine(k.glow, [x - 50 * s, y + 60 * s], [x + 50 * s, y + 60 * s], [x + 190 * s, y + 420 * s], [x - 190 * s, y + 420 * s]);
  b.poly(k.strong, [x - 20 * s, y], [x + 20 * s, y], [x + 78 * s, y + 66 * s], [x - 78 * s, y + 66 * s]);
  b.poly(k.dark, [x + 2 * s, y], [x + 20 * s, y], [x + 78 * s, y + 66 * s], [x + 26 * s, y + 66 * s]);
}
function tree(b, k, x, y, s) {
  b.poly(k.dark, [x - 16 * s, y], [x - 9 * s, y - 230 * s], [x + 9 * s, y - 230 * s], [x + 18 * s, y]);
  for (const [dx, dy, r] of [[-78, -250, 82], [70, -262, 88], [0, -340, 104], [-10, -240, 90]]) b.round(k.leafy, x + dx * s, y + dy * s, r * s, r * 0.9 * s);
  for (const [dx, dy, r] of [[-54, -300, 44], [22, -386, 52], [84, -296, 38]]) b.round(k.leaf, x + dx * s, y + dy * s, r * s, r * 0.7 * s);
}
function books(b, k, x, y, w, h) {
  const colors = [k.main, k.warm, k.leaf, k.red, k.plum, k.water, k.mid, k.strong];
  for (let at = x; at < x + w - 14 * b.u;) {
    const wide = Math.min(b.random(16, 40) * b.u, x + w - at);
    const tall = h * b.random(0.66, 0.95);
    b.box(colors[Math.floor(b.random(0, 7.99))], at, y + h - tall, wide - 3 * b.u, tall, 1.5);
    at += wide;
    if (b.random() > 0.9) at += 34 * b.u;
  }
}
function city(b, k, W, base, tall, colors, lit) {
  for (let x = -20; x < W;) {
    const w = b.random(120, 230) * b.u;
    const h = tall * b.random(0.5, 1);
    b.box(colors[Math.floor(b.random(0, colors.length - 0.01))], x, base - h, w, h);
    if (lit) for (let r = base - h + 36 * b.u; r < base - 60 * b.u; r += 66 * b.u) for (let q = x + 24 * b.u; q < x + w - 40 * b.u; q += 50 * b.u) if (b.random() > 0.3) b.box(b.random() > 0.72 ? k.sun : k.soft, q, r, 24 * b.u, 36 * b.u, 1);
    x += w + b.random(-14, 16) * b.u;
  }
}
const floor = (b, k, W, H, y, color) => { b.box(color, -20, y, W + 40, H - y + 20, 0); b.strokes(k.deep, 0, y + 30 * b.u, W, H - y, 9); b.box(k.dark, -20, y - 9 * b.u, W + 40, 13 * b.u, 1); };

// ---- the places ----

const PAINT = {
  classroom(b, k, W, H) {
    const { u } = b;
    const F = H * 0.8;
    b.box(k.soft, 0, 0, W, H * 0.07, 0);
    b.strokes(k.mid, 0, H * 0.01, W, H * 0.05, 6);
    b.box(k.dark, 0, H * 0.07, W, 8 * u, 1);
    const w = Math.min(W * 0.5, 760 * u);
    pane(b, k, W * 0.04, H * 0.17, W * 0.2, H * 0.32);
    pane(b, k, W * 0.76, H * 0.17, W * 0.2, H * 0.32);
    b.box(k.warm, W / 2 - w / 2 - 18 * u, H * 0.15, w + 36 * u, H * 0.3);
    b.box(k.leaf, W / 2 - w / 2, H * 0.15 + 18 * u, w, H * 0.3 - 36 * u);
    b.strokes(k.leafy, W / 2 - w / 2, H * 0.19, w * 0.9, H * 0.22, 8);
    b.round(k.deep, W / 2, H * 0.11, 50 * u); b.round(k.pale, W / 2, H * 0.11, 41 * u); b.line(k.dark, 5 * u, [W / 2, H * 0.11 - 26 * u], [W / 2, H * 0.11], [W / 2 + 18 * u, H * 0.11 + 8 * u]);
    for (let i = 0; i < 5; i++) b.box(i % 2 ? k.pale : k.glow, W * (0.12 + i * 0.165), H * 0.55 + b.random(-14, 14) * u, 86 * u, 104 * u, 7);
    b.shine(k.glow, [W * 0.08, F], [W * 0.24, H * 0.5], [W * 0.4, H * 0.5], [W * 0.3, F]);
    floor(b, k, W, H, F, k.main);
    for (const [y, s, n] of [[F + 40 * u, 0.8, Math.ceil(W / (330 * u))], [F + 190 * u, 1.15, Math.ceil(W / (480 * u))]]) for (let i = 0; i < n; i++) {
      const [x, d] = [(W * (i + 0.5)) / n, 130 * u * s];
      for (const q of [-0.8, 0.8]) b.line(k.dark, 11 * u * s, [x + d * q, y], [x + d * q * 1.08, y + 130 * u * s]);
      b.poly(k.strong, [x - d * 0.92, y - 26 * u * s], [x + d * 0.92, y - 26 * u * s], [x + d * 1.1, y + 14 * u * s], [x - d * 1.1, y + 14 * u * s]);
      b.box(k.deep, x - d * 1.1, y + 14 * u * s, d * 2.2, 16 * u * s, 1);
      if (i % 2 === 0) { b.box(k.red, x - d * 0.5, y - 44 * u * s, 90 * u * s, 14 * u * s, 2); b.box(k.water, x - d * 0.44, y - 58 * u * s, 82 * u * s, 14 * u * s, 2); }
    }
  },
  office(b, k, W, H) {
    const { u } = b;
    const F = H * 0.82;
    const n = Math.max(2, Math.round(W / (460 * u)));
    for (let i = 0; i < n; i++) { const [x, w] = [(W * i) / n + 34 * u, W / n - 68 * u]; pane(b, k, x, H * 0.1, w, H * 0.42, () => { for (let q = x; q < x + w - 40 * u; q += 84 * u) { const h = b.random(0.2, 0.7) * H * 0.42; b.box(b.random() > 0.5 ? k.main : k.water, q, H * 0.52 - h, Math.min(78 * u, x + w - q), h, 1); } }); }
    for (let i = 0; i < n + 1; i++) pendant(b, k, (W * (i + 0.5)) / (n + 1), H * 0.05, 0.9 * u);
    b.box(k.soft, 0, H * 0.58, W, F - H * 0.58, 0);
    b.strokes(k.mid, 0, H * 0.6, W, F - H * 0.6, 8);
    floor(b, k, W, H, F, k.mid);
    const desk = F - 60 * u;
    b.box(k.warm, W * 0.06, desk, W * 0.88, 30 * u); b.box(k.deep, W * 0.06, desk + 30 * u, W * 0.88, 12 * u, 1);
    for (const q of [0.1, 0.48, 0.88]) b.box(k.dark, W * q, desk + 40 * u, 18 * u, H - desk, 1);
    for (const q of W > H ? [0.2, 0.4, 0.66] : [0.27, 0.64]) { b.box(k.dark, W * q - 104 * u, desk - 176 * u, 208 * u, 132 * u); b.box(k.main, W * q - 92 * u, desk - 164 * u, 184 * u, 108 * u, 1); b.strokes(k.strong, W * q - 84 * u, desk - 140 * u, 150 * u, 70 * u, 5); b.poly(k.dark, [W * q - 16 * u, desk - 46 * u], [W * q + 16 * u, desk - 46 * u], [W * q + 44 * u, desk], [W * q - 44 * u, desk]); }
    plant(b, k, W * 0.9, H * 0.95, 1.5 * u);
  },
  home(b, k, W, H) {
    const { u } = b;
    const F = H * 0.82;
    b.strokes(k.soft, 0, H * 0.05, W, F * 0.8, 14);
    const w = Math.min(W * 0.46, 520 * u);
    pane(b, k, W * 0.08, H * 0.12, w, H * 0.32, () => { b.round(k.sun, W * 0.08 + w * 0.74, H * 0.2, 54 * u); b.round(k.leaf, W * 0.08 + w * 0.3, H * 0.45, w * 0.3, 90 * u); });
    for (const s of [0, 1]) { const x = W * 0.08 + (s ? w - 20 * u : -70 * u); b.poly(k.red, [x, H * 0.09], [x + 100 * u, H * 0.09], [x + (s ? 110 : 66) * u, H * 0.5], [x - (s ? -26 : 20) * u, H * 0.5]); }
    b.line(k.dark, 12 * u, [W * 0.08 - 90 * u, H * 0.09], [W * 0.08 + w + 100 * u, H * 0.09]);
    const small = Math.min(1, H / (1500 * u));
    for (const [x, y, s, t, color] of [[0.7, 0.13, 150, 190, k.water], [0.86, 0.17, 110, 130, k.warm], [0.72, 0.29, 120, 110, k.leaf]].map(([x, y, s, t, color]) => [x, y, s * small, t * small, color])) { b.box(k.dark, W * x, H * y, s * u, t * u); b.box(k.pale, W * x + 12 * u, H * y + 12 * u, (s - 24) * u, (t - 24) * u, 1); b.poly(color, [W * x + 20 * u, H * y + (t - 20) * u], [W * x + s * 0.45 * u, H * y + t * 0.36 * u], [W * x + (s - 20) * u, H * y + (t - 20) * u]); }
    floor(b, k, W, H, F, k.warm);
    b.round(k.plum, W * 0.46, F + (H - F) * 0.62, W * 0.4, (H - F) * 0.26);
    const [x, y, s] = [W * 0.42, F + 40 * u, 1.25 * u];
    b.box(k.main, x - 270 * s, y - 210 * s, 540 * s, 170 * s, 8);
    for (const q of [-1, 0]) b.box(k.strong, x + (q ? -250 : 8) * s, y - 110 * s, 242 * s, 66 * s, 5);
    for (const q of [-1, 1]) b.box(k.strong, x + (q < 0 ? -322 : 258) * s, y - 140 * s, 64 * s, 140 * s, 6);
    b.box(k.deep, x - 262 * s, y - 46 * s, 524 * s, 46 * s); b.poly(k.sun, [x - 210 * s, y - 180 * s], [x - 120 * s, y - 166 * s], [x - 134 * s, y - 84 * s], [x - 224 * s, y - 98 * s]);
    const L = W * 0.88;
    b.line(k.dark, 9 * u, [L, F + 60 * u], [L, F - 400 * u]); b.shine(k.glow, [L - 80 * u, F - 400 * u], [L + 80 * u, F - 400 * u], [L + 210 * u, F + 40 * u], [L - 210 * u, F + 40 * u]); b.poly(k.sun, [L - 50 * u, F - 510 * u], [L + 50 * u, F - 510 * u], [L + 94 * u, F - 390 * u], [L - 94 * u, F - 390 * u]); b.box(k.dark, L - 60 * u, F + 54 * u, 120 * u, 14 * u, 1);
  },
  cafe(b, k, W, H) {
    const { u } = b;
    const F = H * 0.84;
    for (let y = H * 0.08; y < H * 0.6; y += 54 * u) for (let x = (Math.round(y / (54 * u)) % 2) * -60 * u; x < W; x += 126 * u) if (b.random() > 0.62) b.box(k.soft, x, y, 112 * u, 42 * u, 3);
    const w = Math.min(W * 0.4, 460 * u);
    b.box(k.warm, W * 0.07, H * 0.17, w, H * 0.27); b.box(k.dark, W * 0.07 + 16 * u, H * 0.17 + 16 * u, w - 32 * u, H * 0.27 - 32 * u, 1);
    for (let i = 0; i < 6; i++) b.line(k.main, 7 * u, [W * 0.07 + 50 * u, H * 0.21 + i * H * 0.033], [W * 0.07 + w * b.random(0.45, 0.8), H * 0.21 + i * H * 0.033]);
    for (const y of [0.27, 0.41]) { b.box(k.dark, W * 0.55, H * y, W * 0.4, 16 * u, 1); for (let x = W * 0.57; x < W * 0.92; x += 84 * u) { const h = b.random(46, 96) * u; b.box([k.red, k.water, k.leaf, k.sun, k.pale][Math.floor(b.random(0, 4.99))], x, H * y - h, 54 * u, h, 4); } }
    for (let i = 0, n = Math.max(3, Math.round(W / (400 * u))); i < n; i++) pendant(b, k, (W * (i + 0.5)) / n, H * (i % 2 ? 0.05 : 0.075), u);
    b.box(k.strong, 0, H * 0.62, W, 34 * u, 2); b.box(k.main, 0, H * 0.62 + 34 * u, W, F - H * 0.62, 0);
    for (let x = 20 * u; x < W; x += 118 * u) b.box(k.deep, x, H * 0.62 + 62 * u, 12 * u, F - H * 0.62 - 80 * u, 1);
    b.box(k.dark, W * 0.68, H * 0.62 - 170 * u, 210 * u, 170 * u, 5); b.box(k.mid, W * 0.68 + 20 * u, H * 0.62 - 150 * u, 170 * u, 50 * u); b.box(k.pale, W * 0.68 + 76 * u, H * 0.62 - 46 * u, 54 * u, 46 * u, 2);
    floor(b, k, W, H, F, k.warm);
    for (const q of W > H ? [0.14, 0.5, 0.86] : [0.22, 0.78]) { const [x, y] = [W * q, F + 40 * u]; b.box(k.dark, x - 9 * u, y, 18 * u, 170 * u, 1); b.round(k.dark, x, y + 176 * u, 78 * u, 17 * u); b.round(k.deep, x, y + 9 * u, 168 * u, 38 * u); b.round(k.sun, x, y, 168 * u, 36 * u); b.box(k.pale, x - 28 * u, y - 48 * u, 56 * u, 46 * u, 3); }
  },
  library(b, k, W, H) {
    const { u } = b;
    const F = H * 0.84;
    const n = Math.max(2, Math.round(W / (440 * u)));
    b.box(k.deep, 0, H * 0.06, W, F - H * 0.06, 0);
    const row = 176 * u;
    for (let i = 0; i < n; i++) for (let y = H * 0.06 + 22 * u; y < F - row * 0.6; y += row) {
      const [x, w] = [(W * i) / n + 22 * u, W / n - 44 * u];
      b.box(k.soft, x, y, w, row - 22 * u, 1);
      books(b, k, x + 6 * u, y + 8 * u, w - 12 * u, row - 32 * u);
    }
    b.box(k.warm, 0, H * 0.04, W, 34 * u, 2);
    const x = W * 0.72;
    for (const s of [0, 1]) b.line(k.sun, 13 * u, [x + s * 116 * u, H * 0.2], [x + s * 116 * u + 80 * u, F + 40 * u]);
    for (let i = 0; i < 9; i++) { const p = (i + 0.7) / 9.4; b.line(k.sun, 10 * u, [x + 80 * u * p, H * 0.2 + (F + 40 * u - H * 0.2) * p], [x + 116 * u + 80 * u * p, H * 0.2 + (F + 40 * u - H * 0.2) * p]); }
    floor(b, k, W, H, F, k.main);
    b.poly(k.warm, [W * 0.08, F + 60 * u], [W * 0.62, F + 60 * u], [W * 0.68, F + 110 * u], [W * 0.02, F + 110 * u]); b.box(k.dark, W * 0.02, F + 110 * u, W * 0.66, 20 * u, 1);
    for (const [q, color] of [[0, k.red], [1, k.water], [2, k.leaf]]) b.box(color, W * 0.14 + q * 8 * u, F + (66 - q * 22) * u, 190 * u, 21 * u, 3);
    b.poly(k.pale, [W * 0.4, F + 84 * u], [W * 0.47, F + 70 * u], [W * 0.54, F + 84 * u], [W * 0.47, F + 98 * u]);
  },
  street(b, k, W, H) {
    const { u } = b;
    const F = H * 0.8;
    b.round(k.sun, W * 0.78, H * 0.14, 90 * u);
    for (const [x, y, s] of [[0.2, 0.1, 1], [0.6, 0.2, 0.7]]) for (const [dx, r] of [[-70, 42], [0, 62], [74, 46]]) b.round(k.pale, W * x + dx * s * u, H * y, r * s * u, r * 0.62 * s * u);
    city(b, k, W, F, H * 0.52, [k.soft, k.mid], false);
    city(b, k, W, F, H * 0.38, [k.main, k.plum, k.warm, k.water], true);
    for (let x = -30 * u, i = 0; x < W; x += 470 * u, i++) {
      b.box(k.deep, x, F - 250 * u, 420 * u, 250 * u); b.box(k.glow, x + 30 * u, F - 150 * u, 220 * u, 120 * u, 2); b.box(k.dark, x + 290 * u, F - 170 * u, 92 * u, 170 * u, 2);
      for (let q = 0; q < 7; q++) b.poly(q % 2 ? k.pale : i % 2 ? k.leafy : k.red, [x + q * 60 * u, F - 250 * u], [x + (q + 1) * 60 * u, F - 250 * u], [x + (q + 1) * 60 * u - 8 * u, F - 172 * u], [x + q * 60 * u - 8 * u, F - 172 * u]);
    }
    b.box(k.mid, 0, F, W, 60 * u, 1); b.box(k.dark, 0, F + 60 * u, W, 14 * u, 1); b.box(k.deep, 0, F + 74 * u, W, H, 0);
    b.strokes(k.dark, 0, F + 90 * u, W, H - F, 9);
    for (let x = 30 * u; x < W; x += 260 * u) b.box(k.sun, x, F + (H - F) * 0.66, 140 * u, 16 * u, 2);
    for (let x = W * 0.08; x < W; x += Math.max(640 * u, W * 0.42)) { tree(b, k, x + 60 * u, F + 40 * u, 1.05 * u); const L = x + 330 * u; b.line(k.dark, 13 * u, [L, F + 40 * u], [L, F - 420 * u], [L + 76 * u, F - 450 * u]); b.round(k.sun, L + 96 * u, F - 440 * u, 34 * u, 20 * u); }
  },
  park(b, k, W, H) {
    const { u } = b;
    const F = H * 0.68;
    b.round(k.glow, W * 0.76, H * 0.15, 170 * u); b.round(k.sun, W * 0.76, H * 0.15, 96 * u);
    for (const [x, y, s] of [[0.22, 0.12, 1.2], [0.56, 0.23, 0.8], [0.92, 0.29, 0.9]]) for (const [dx, r] of [[-76, 46], [0, 68], [80, 50]]) b.round(k.pale, W * x + dx * s * u, H * y, r * s * u, r * 0.6 * s * u);
    b.round(k.water, W * 0.2, F + 60 * u, W * 0.52, H * 0.16); b.round(k.main, W * 0.84, F + 80 * u, W * 0.5, H * 0.2);
    for (let i = 0, n = Math.ceil(W / (240 * u)); i <= n; i++) tree(b, k, (W * i) / n + b.random(-40, 40) * u, F + 30 * u, b.random(0.6, 0.85) * u);
    b.box(k.leaf, 0, F, W, H, 0); b.strokes(k.leafy, 0, F + 20 * u, W, H - F, 22);
    b.poly(k.sun, [W * 0.5, F], [W * 0.57, F], [W * 0.66, F + (H - F) * 0.4], [W * 0.92, H], [W * 0.42, H], [W * 0.5, F + (H - F) * 0.42]);
    tree(b, k, W * 0.08, F + 230 * u, 1.9 * u); tree(b, k, W * 0.97, F + 170 * u, 1.6 * u);
    const [x, y] = [W * 0.3, F + 190 * u];
    for (const q of [0, 1, 2]) b.box(k.warm, x - 160 * u, y - (120 - q * 34) * u, 320 * u, 24 * u, 2);
    b.box(k.warm, x - 176 * u, y - 14 * u, 352 * u, 26 * u, 2); for (const q of [-140, 122]) b.box(k.dark, x + q * u, y - 124 * u, 18 * u, 210 * u, 1);
    for (let i = 0; i < 26; i++) b.round([k.red, k.pale, k.sun][i % 3], b.random(0, W), b.random(F + 260 * u, H), 9 * u);
  },
  beach(b, k, W, H) {
    const { u } = b;
    const F = H * 0.56;
    b.round(k.glow, W * 0.34, H * 0.2, 210 * u); b.round(k.sun, W * 0.34, H * 0.2, 120 * u);
    b.strokes(k.pale, 0, H * 0.08, W, H * 0.34, 9);
    b.box(k.water, 0, F, W, H * 0.24, 0); b.box(k.sea, 0, F, W, H * 0.07, 0);
    b.strokes(k.pale, 0, F + 30 * u, W, H * 0.18, 16);
    b.poly(k.pale, [W * 0.62, F + 4 * u], [W * 0.62, F - 170 * u], [W * 0.62 + 110 * u, F - 16 * u]); b.poly(k.red, [W * 0.61, F - 14 * u], [W * 0.61, F - 130 * u], [W * 0.61 - 76 * u, F - 20 * u]); b.poly(k.dark, [W * 0.62 - 100 * u, F - 8 * u], [W * 0.62 + 130 * u, F - 8 * u], [W * 0.62 + 84 * u, F + 34 * u], [W * 0.62 - 64 * u, F + 34 * u]);
    const S = F + H * 0.16;
    b.poly(k.pale, [0, S + 30 * u], [W * 0.3, S - 20 * u], [W * 0.66, S + 26 * u], [W, S - 26 * u], [W, S + 60 * u], [0, S + 80 * u]);
    b.poly(k.sun, [0, S + 50 * u], [W * 0.3, S], [W * 0.66, S + 46 * u], [W, S - 6 * u], [W, H], [0, H]); b.strokes(k.warm, 0, S + 80 * u, W, H - S, 12);
    // A palm tree and an umbrella.
    const [x, y] = [W * 0.9, S - 360 * u];
    b.poly(k.dark, [x - 40 * u, H * 0.94], [x - 18 * u, y + 130 * u], [x - 6 * u, y], [x + 22 * u, y], [x + 14 * u, y + 140 * u], [x + 20 * u, H * 0.94]);
    for (const [a, l] of [[-1.5, 290], [-1, 260], [-0.45, 210], [0.35, 200], [0.95, 250], [1.5, 260], [-2, 220]]) { const [tx, ty] = [x + Math.sin(a) * l * u, y - Math.cos(a) * l * 0.55 * u + 50 * u]; b.poly(a > 0 ? k.leaf : k.leafy, [x, y - 6 * u], [(x + tx) / 2, Math.min(y, ty) - 44 * u], [tx, ty], [(x + tx) / 2, (y + ty) / 2 + 12 * u]); }
    const [a, q] = [W * 0.2, S + 150 * u];
    b.line(k.dark, 12 * u, [a, q - 200 * u], [a + 34 * u, q + 190 * u]);
    for (let i = 0; i < 4; i++) b.poly(i % 2 ? k.pale : k.red, [a - 4 * u, q - 270 * u], [a + (i - 2) * 100 * u, q - 110 * u], [a + (i - 1) * 100 * u, q - 110 * u]);
    b.poly(k.main, [a + 90 * u, q + 170 * u], [a + 330 * u, q + 170 * u], [a + 290 * u, q + 230 * u], [a + 30 * u, q + 230 * u]);
  },
  'server-room'(b, k, W, H) {
    const { u } = b;
    const F = H * 0.84;
    for (let i = 0, n = Math.max(3, Math.round(W / (360 * u))); i < n; i++) { const x = (W * (i + 0.5)) / n; b.box(k.pale, x - 90 * u, H * 0.03, 180 * u, 22 * u, 2); b.shine(k.soft, [x - 90 * u, H * 0.045], [x + 90 * u, H * 0.045], [x + 210 * u, F], [x - 210 * u, F]); }
    for (const [y, color] of [[0.085, k.main], [0.1, k.warm], [0.115, k.leaf]]) b.line(color, 11 * u, [0, H * y], [W * 0.3, H * y + 14 * u], [W * 0.7, H * y - 10 * u], [W, H * y + 6 * u]);
    const n = Math.max(3, Math.round(W / (310 * u)));
    for (let i = 0; i < n; i++) {
      const [x, w, y] = [(W * i) / n + 14 * u, W / n - 28 * u, H * 0.15];
      b.box(k.dark, x, y, w, F - y, 2); b.box(k.deep, x + 14 * u, y + 16 * u, w - 28 * u, F - y - 30 * u, 1);
      for (let r = y + 30 * u, j = 0; r < F - 76 * u; r += 62 * u, j++) {
        b.box(j % 5 === 4 ? k.mid : k.main, x + 26 * u, r, w - 52 * u, 48 * u, 1);
        for (let q = 0; q < 3; q++) b.round([k.leafy, k.leafy, k.sun, k.red][Math.floor(b.random(0, 3.6))], x + w - (52 + q * 22) * u, r + 24 * u, 6 * u);
        for (let q = 0; q < 5; q++) b.box(k.deep, x + (40 + q * 17) * u, r + 12 * u, 8 * u, 24 * u, 0.5);
      }
    }
    floor(b, k, W, H, F, k.mid);
    for (let i = -4; i <= 14; i++) b.line(k.deep, 4 * u, [W * (i / 10), F], [W * (0.5 + (i / 10 - 0.5) * 2.1), H]);
    for (const p of [0.25, 0.6]) b.line(k.deep, 4 * u, [0, F + (H - F) * p], [W, F + (H - F) * p]);
  },
  stadium(b, k, W, H) {
    const { u } = b;
    const F = H * 0.66;
    for (const x of [0.12, 0.88]) {
      b.shine(k.glow, [W * x - 80 * u, H * 0.13], [W * x + 80 * u, H * 0.13], [W * (1 - x) + 260 * u, H], [W * (1 - x) - 260 * u, H]);
      b.line(k.dark, 16 * u, [W * x, H * 0.12], [W * x, F]); b.box(k.dark, W * x - 100 * u, H * 0.07, 200 * u, 116 * u, 3);
      for (let i = 0; i < 8; i++) b.round(k.sun, W * x + (-70 + (i % 4) * 47) * u, H * 0.07 + (34 + Math.floor(i / 4) * 48) * u, 17 * u);
    }
    const rows = Math.round((F - H * 0.34) / (40 * u));
    b.poly(k.deep, [0, H * 0.31], [W * 0.5, H * 0.36], [W, H * 0.31], [W, F], [0, F]);
    for (let r = 0; r < rows; r++) for (let x = (r % 2) * 18 * u; x < W; x += 38 * u) if (b.random() > 0.16) { const y = H * 0.36 + r * 40 * u + (Math.abs(x / W - 0.5) - 0.5) * -20 * u; b.round([k.main, k.red, k.warm, k.water, k.mid, k.sun][Math.floor(b.random(0, 5.99))], x, y, 12 * u, 14 * u); }
    b.box(k.strong, 0, F - 56 * u, W, 56 * u, 0); for (let x = 30 * u; x < W; x += 270 * u) b.box(k.pale, x, F - 40 * u, 180 * u, 22 * u, 2);
    for (let i = 0; i < 6; i++) b.box(i % 2 ? k.leaf : k.leafy, 0, F + ((H - F) * i) / 6, W, (H - F) / 6 + 2, 0);
    b.line(k.pale, 8 * u, [0, F + 34 * u], [W, F + 34 * u]);
    b.line(k.pale, 9 * u, [W * 0.3, F + 34 * u], [W * 0.2, F + (H - F) * 0.5], [W * 0.8, F + (H - F) * 0.5], [W * 0.7, F + 34 * u]);
    b.line(k.pale, 12 * u, [W * 0.4, F + 30 * u], [W * 0.4, F - 110 * u], [W * 0.6, F - 110 * u], [W * 0.6, F + 30 * u]);
  },
  'shopping-center'(b, k, W, H) {
    const { u } = b;
    const F = H * 0.84;
    // A glass roof, two floors of shops, and an escalator between them.
    b.poly(k.pale, [W * 0.16, 0], [W * 0.84, 0], [W * 0.7, H * 0.12], [W * 0.3, H * 0.12]);
    for (let i = 0; i <= 6; i++) b.line(k.deep, 7 * u, [W * (0.16 + i * 0.1133), 0], [W * (0.3 + i * 0.0667), H * 0.12]);
    b.line(k.deep, 7 * u, [W * 0.24, H * 0.065], [W * 0.76, H * 0.065]);
    const n = Math.max(2, Math.round(W / (460 * u)));
    const shades = [k.red, k.water, k.leaf, k.warm, k.plum];
    for (const [r, [top, base]] of [[H * 0.14, H * 0.42], [H * 0.5, F]].entries()) {
      for (let i = 0; i < n; i++) {
        const [x, w, h] = [(W * i) / n + 20 * u, W / n - 40 * u, base - top];
        const color = shades[(i + r * 2) % 5];
        b.box(k.deep, x, top, w, h); b.box(color, x + 10 * u, top + 10 * u, w - 20 * u, 62 * u); b.box(k.pale, x + w * 0.28, top + 30 * u, w * 0.44, 20 * u);
        const [y, tall] = [top + 88 * u, h - 100 * u];
        b.box(k.glow, x + 14 * u, y, w * 0.62, tall, 2); b.box(k.pale, x + w * 0.68, y, w * 0.28, tall, 2); b.line(k.deep, 6 * u, [x + w * 0.82, y], [x + w * 0.82, y + tall]);
        const [cx, s] = [x + w * 0.34, Math.min(1.1 * u, tall / 230)];
        if ((i + r) % 2) for (const q of [-1, 1]) { b.poly(shades[(i + r + q + 5) % 5], [cx + q * 62 * s - 38 * s, y + tall - 150 * s], [cx + q * 62 * s + 38 * s, y + tall - 150 * s], [cx + q * 62 * s + 54 * s, y + tall - 34 * s], [cx + q * 62 * s - 54 * s, y + tall - 34 * s]); b.round(k.dark, cx + q * 62 * s, y + tall - 170 * s, 17 * s); }
        else { b.box(k.mid, cx - 110 * s, y + tall - 44 * s, 220 * s, 44 * s); for (const [q, p] of [[-70, 72], [0, 104], [66, 62]]) { b.box(shades[(i + p) % 5], cx + (q - 28) * s, y + tall - (44 + p) * s, 56 * s, p * s, 2); b.line(k.dark, 5 * s, [cx + (q - 13) * s, y + tall - (44 + p) * s], [cx + q * s, y + tall - (66 + p) * s], [cx + (q + 13) * s, y + tall - (44 + p) * s]); } }
      }
    }
    b.box(k.strong, 0, H * 0.42, W, H * 0.03, 1); b.box(k.pale, 0, H * 0.45, W, H * 0.045, 1);
    b.line(k.dark, 11 * u, [0, H * 0.45], [W, H * 0.45]); for (let x = 40 * u; x < W; x += 170 * u) b.line(k.deep, 6 * u, [x, H * 0.45], [x, H * 0.495]);
    floor(b, k, W, H, F, k.main);
    const [a, z] = [W * 0.6, W * 0.94];
    b.poly(k.dark, [a, F + 50 * u], [a + 110 * u, F + 50 * u], [z + 90 * u, H * 0.45], [z, H * 0.45]);
    b.line(k.sun, 14 * u, [a - 20 * u, F - 40 * u], [z - 20 * u, H * 0.41]); b.line(k.sun, 14 * u, [a + 120 * u, F - 40 * u], [z + 100 * u, H * 0.41]);
    for (let i = 1; i < 12; i++) { const p = i / 12; const [x, y] = [a + (z - a) * p, F + 50 * u + (H * 0.45 - F - 50 * u) * p]; b.line(k.mid, 5 * u, [x + 6 * u, y], [x + 100 * u, y]); }
    plant(b, k, W * 0.13, F + 110 * u, 1.2 * u);
  },
  'coffee-shop'(b, k, W, H) {
    const { u } = b;
    const F = H * 0.82;
    // The front of the shop, seen from the street.
    for (let y = H * 0.02; y < H * 0.2; y += 50 * u) for (let x = (Math.round(y / (50 * u)) % 2) * -60 * u; x < W; x += 124 * u) if (b.random() > 0.5) b.box(k.soft, x, y, 110 * u, 40 * u, 3);
    const [x, w] = [W * 0.06, W * 0.88];
    b.box(k.main, x, H * 0.2, w, F - H * 0.2); b.box(k.strong, x - 16 * u, H * 0.19, w + 32 * u, 108 * u);
    const [cx, cy] = [W / 2, H * 0.19 + 54 * u];
    b.box(k.pale, cx - 34 * u, cy - 22 * u, 60 * u, 48 * u, 3); b.line(k.pale, 9 * u, [cx + 28 * u, cy - 12 * u], [cx + 46 * u, cy - 6 * u], [cx + 42 * u, cy + 12 * u], [cx + 26 * u, cy + 14 * u]);
    for (const q of [-1, 1]) b.box(k.pale, cx + q * w * 0.24 - w * 0.11, cy - 8 * u, w * 0.22, 16 * u);
    const stripes = Math.round(w / (92 * u));
    const top = H * 0.19 + 108 * u;
    for (let i = 0; i < stripes; i++) { const s = w / stripes; b.poly(i % 2 ? k.pale : k.red, [x + i * s, top], [x + (i + 1) * s, top], [x + (i + 1) * s, top + 92 * u], [x + (i + 0.5) * s, top + 116 * u], [x + i * s, top + 92 * u]); }
    const y = top + 140 * u;
    const door = Math.min(220 * u, w * 0.26);
    const glass = w - door - 100 * u;
    pane(b, k, x + 40 * u, y, glass, F - y - 80 * u, () => {
      const low = F - 80 * u;
      for (let q = x + 110 * u; q < x + glass - 30 * u; q += 190 * u) { b.line(k.dark, 5 * u, [q, y], [q, y + 50 * u]); b.round(k.sun, q, y + 72 * u, 26 * u); }
      b.box(k.warm, x + 40 * u, low - 74 * u, glass, 74 * u, 1);
      for (let q = x + 80 * u; q < x + glass - 40 * u; q += 118 * u) { b.box(k.pale, q, low - 118 * u, 50 * u, 44 * u, 3); b.round(k.red, q + 78 * u, low - 88 * u, 24 * u, 14 * u); }
    });
    const d = x + w - door - 24 * u;
    b.box(k.dark, d, y - 16 * u, door, F - y + 16 * u); b.box(k.glow, d + 26 * u, y + 14 * u, door - 52 * u, (F - y) * 0.6, 2); b.box(k.sun, d + 24 * u, y + (F - y) * 0.7, 14 * u, 64 * u, 1); b.box(k.pale, d + door * 0.32, y + 60 * u, door * 0.36, 46 * u);
    b.box(k.mid, 0, F, W, H, 0); b.strokes(k.deep, 0, F + 30 * u, W, H - F, 9); b.box(k.dark, 0, F - 8 * u, W, 13 * u, 1);
    for (const q of W > H ? [0.2, 0.52] : [0.3]) { const [tx, ty] = [W * q, F + 70 * u]; b.round(k.deep, tx, ty, 120 * u, 26 * u); b.round(k.pale, tx, ty - 6 * u, 120 * u, 25 * u); b.box(k.red, tx - 22 * u, ty - 48 * u, 44 * u, 40 * u, 3); b.line(k.dark, 14 * u, [tx, ty + 22 * u], [tx, ty + 150 * u]); for (const s of [-1, 1]) { b.line(k.dark, 11 * u, [tx + s * 220 * u, ty - 90 * u], [tx + s * 206 * u, ty + 40 * u], [tx + s * 216 * u, ty + 150 * u]); b.line(k.dark, 11 * u, [tx + s * 132 * u, ty + 150 * u], [tx + s * 140 * u, ty + 40 * u]); b.box(k.warm, tx + (s < 0 ? -212 : 130) * u, ty + 34 * u, 82 * u, 18 * u); } }
    const [bx, by] = [W * 0.84, F + 170 * u];
    b.poly(k.warm, [bx - 70 * u, by - 200 * u], [bx + 70 * u, by - 200 * u], [bx + 90 * u, by], [bx - 90 * u, by]); b.poly(k.dark, [bx - 54 * u, by - 184 * u], [bx + 54 * u, by - 184 * u], [bx + 68 * u, by - 24 * u], [bx - 68 * u, by - 24 * u]); for (const p of [150, 114, 78]) b.line(k.pale, 7 * u, [bx - 36 * u, by - p * u], [bx + b.random(8, 40) * u, by - p * u]);
  },
  bar(b, k, W, H) {
    const { u } = b;
    const F = H * 0.86;
    const C = H * 0.62;
    b.strokes(k.soft, 0, H * 0.04, W, C, 14);
    const [x, w] = [W * 0.08, W * 0.84];
    b.box(k.dark, x, H * 0.14, w, C - H * 0.14); b.box(k.main, x + 18 * u, H * 0.14 + 18 * u, w - 36 * u, C - H * 0.14 - 18 * u, 1);
    const rows = Math.max(2, Math.round((C - H * 0.16) / (200 * u)));
    const gap = (C - H * 0.16) / rows;
    for (let r = 1; r <= rows; r++) {
      const y = H * 0.15 + r * gap;
      b.box(k.glow, x + 24 * u, y - 14 * u, w - 48 * u, 12 * u, 1);
      for (let q = x + 44 * u; q < x + w - 70 * u; q += b.random(50, 72) * u) { const h = Math.min(gap * 0.52, b.random(76, 116) * u); const color = [k.red, k.leafy, k.water, k.warm, k.sun, k.plum][Math.floor(b.random(0, 5.99))]; b.box(color, q, y - h - 14 * u, 34 * u, h, 2); b.box(color, q + 11 * u, y - h - 46 * u, 12 * u, 36 * u, 1); b.box(k.pale, q + 3 * u, y - h * 0.6 - 14 * u, 28 * u, h * 0.28, 1); }
      b.box(k.dark, x + 10 * u, y, w - 20 * u, 14 * u, 1);
    }
    for (let i = 0, n = Math.max(3, Math.round(W / (380 * u))); i < n; i++) pendant(b, k, (W * (i + 0.5)) / n, H * 0.045, 0.85 * u);
    b.box(k.strong, 0, C, W, 40 * u, 2); b.box(k.warm, 0, C + 40 * u, W, F - C - 40 * u, 0);
    for (let q = 26 * u; q < W; q += 230 * u) b.box(k.deep, q, C + 72 * u, 178 * u, F - C - 120 * u, 2);
    for (const [q, color] of [[0.16, k.sun], [0.46, k.red], [0.8, k.leafy]]) { const X = W * q; b.poly(k.pale, [X - 46 * u, C - 104 * u], [X + 46 * u, C - 104 * u], [X + 5 * u, C - 48 * u], [X - 5 * u, C - 48 * u]); b.poly(color, [X - 34 * u, C - 90 * u], [X + 34 * u, C - 90 * u], [X, C - 52 * u]); b.line(k.pale, 7 * u, [X, C - 50 * u], [X, C - 6 * u]); b.line(k.pale, 7 * u, [X - 26 * u, C - 3 * u], [X + 26 * u, C - 3 * u]); }
    floor(b, k, W, H, F, k.mid);
    for (let i = 0, n = Math.max(3, Math.round(W / (330 * u))); i < n; i++) { const [X, y] = [(W * (i + 0.5)) / n, F - 130 * u]; for (const s of [-1, 1]) b.line(k.dark, 11 * u, [X + s * 34 * u, y], [X + s * 62 * u, F + 120 * u]); b.line(k.dark, 9 * u, [X - 50 * u, F + 40 * u], [X + 50 * u, F + 40 * u]); b.round(k.deep, X, y + 9 * u, 74 * u, 22 * u); b.round(k.red, X, y, 74 * u, 21 * u); }
  },
  restaurant(b, k, W, H) {
    const { u } = b;
    const F = H * 0.72;
    const n = Math.max(2, Math.round(W / (520 * u)));
    for (let i = 0; i < n; i++) { const [x, w] = [(W * i) / n + 60 * u, W / n - 120 * u]; pane(b, k, x, H * 0.14, w, H * 0.34, () => { b.round(k.leaf, x + w * 0.24, H * 0.48, w * 0.2, 80 * u); b.round(k.leafy, x + w * 0.74, H * 0.48, w * 0.22, 110 * u); }); for (const s of [0, 1]) { const q = s ? x + w + 34 * u : x - 34 * u; const d = s ? -1 : 1; b.poly(k.red, [q, H * 0.11], [q + d * 96 * u, H * 0.11], [q + d * 40 * u, H * 0.34], [q + d * 62 * u, H * 0.52], [q, H * 0.52]); } }
    b.box(k.main, 0, H * 0.56, W, F - H * 0.56, 0); b.box(k.strong, 0, H * 0.555, W, 16 * u, 1);
    for (let x = 40 * u; x < W; x += 250 * u) b.box(k.soft, x, H * 0.59, 190 * u, F - H * 0.62, 2);
    for (let i = 0; i <= n; i++) pendant(b, k, (W * i) / n, H * 0.05, 0.9 * u);
    floor(b, k, W, H, F, k.warm);
    for (const [q, y, s] of W > H ? [[0.18, F + 60 * u, 1], [0.5, F + 60 * u, 1], [0.82, F + 60 * u, 1]] : [[0.27, F + 50 * u, 0.85], [0.74, F + 260 * u, 1.1]]) {
      const [x, z] = [W * q, u * s];
      for (const d of [-1, 1]) { b.box(k.dark, x + d * 236 * z - 11 * z, y - 120 * z, 22 * z, 300 * z, 2); b.box(k.strong, x + (d < 0 ? -236 : 146) * z, y + 40 * z, 90 * z, 22 * z); b.box(k.dark, x + d * 150 * z - 8 * z, y + 60 * z, 16 * z, 120 * z, 1); }
      b.box(k.dark, x - 10 * z, y + 40 * z, 20 * z, 150 * z, 1); b.poly(k.pale, [x - 176 * z, y - 10 * z], [x + 176 * z, y - 10 * z], [x + 190 * z, y + 78 * z], [x + 120 * z, y + 60 * z], [x + 40 * z, y + 84 * z], [x - 50 * z, y + 62 * z], [x - 130 * z, y + 86 * z], [x - 190 * z, y + 66 * z]);
      for (const d of [-1, 1]) { b.round(k.deep, x + d * 98 * z, y + 4 * z, 50 * z, 12 * z); b.round(k.red, x + d * 98 * z, y - 4 * z, 26 * z, 12 * z); }
      b.box(k.water, x - 13 * z, y - 56 * z, 26 * z, 54 * z, 2); b.line(k.leafy, 6 * z, [x, y - 56 * z], [x + 4 * z, y - 96 * z]); b.round(k.red, x + 4 * z, y - 104 * z, 20 * z);
    }
  },
  'tea-shop'(b, k, W, H) {
    const { u } = b;
    const F = H * 0.68;
    // A tea shop at the side of the road, with low tables and small chairs.
    b.round(k.sun, W * 0.82, H * 0.09, 74 * u); tree(b, k, W * 0.05, F, 1.7 * u); tree(b, k, W * 0.96, F, 1.5 * u);
    const [x, w] = [W * 0.1, W * 0.8];
    b.box(k.warm, x, H * 0.28, w, F - H * 0.28); for (let q = x + 56 * u; q < x + w; q += 74 * u) b.line(k.deep, 5 * u, [q, H * 0.29], [q, F]);
    b.poly(k.leafy, [x - 60 * u, H * 0.33], [x + 60 * u, H * 0.2], [x + w - 60 * u, H * 0.2], [x + w + 60 * u, H * 0.33]); for (let i = 1; i < 12; i++) b.line(k.leaf, 6 * u, [x + 60 * u + ((w - 120 * u) * i) / 12, H * 0.2], [x - 60 * u + ((w + 120 * u) * i) / 12, H * 0.33]);
    for (const q of [x + 10 * u, x + w - 30 * u]) b.box(k.dark, q, H * 0.33, 20 * u, F - H * 0.33, 1);
    const C = F - 150 * u;
    b.box(k.dark, x + w * 0.1, H * 0.33 + 60 * u, w * 0.8, C - H * 0.33 - 60 * u, 1); b.box(k.deep, x + w * 0.13, C - 150 * u, w * 0.74, 12 * u, 1);
    for (let q = x + w * 0.16; q < x + w * 0.82; q += 74 * u) b.box([k.red, k.sun, k.pale, k.water][Math.floor(b.random(0, 3.99))], q, C - 204 * u, 46 * u, 54 * u, 3);
    b.box(k.strong, x + w * 0.06, C, w * 0.88, 150 * u); b.box(k.sun, x + w * 0.06, C, w * 0.88, 18 * u, 2);
    const kettle = (X, y, s, color) => { b.round(color, X, y - 44 * s, 58 * s, 46 * s); b.box(color, X - 44 * s, y - 24 * s, 88 * s, 24 * s, 1); b.poly(color, [X + 44 * s, y - 34 * s], [X + 104 * s, y - 84 * s], [X + 112 * s, y - 72 * s], [X + 52 * s, y - 14 * s]); b.line(k.dark, 9 * s, [X - 40 * s, y - 80 * s], [X - 24 * s, y - 116 * s], [X + 24 * s, y - 116 * s], [X + 40 * s, y - 80 * s]); };
    for (const q of [0.24, 0.5, 0.74]) kettle(x + w * q, C, 0.95 * u, q === 0.5 ? k.pale : k.mid);
    floor(b, k, W, H, F, k.mid);
    for (const [q, y, s] of W > H ? [[0.2, F + 90 * u, 1], [0.52, F + 120 * u, 1.05], [0.82, F + 90 * u, 1]] : [[0.27, F + 110 * u, 1], [0.72, F + 270 * u, 1.25]]) {
      const [X, z] = [W * q, u * s];
      for (const d of [-1, 1]) b.line(k.dark, 13 * z, [X + d * 88 * z, y], [X + d * 100 * z, y + 110 * z]);
      b.poly(k.sun, [X - 120 * z, y - 26 * z], [X + 120 * z, y - 26 * z], [X + 146 * z, y + 14 * z], [X - 146 * z, y + 14 * z]); b.box(k.dark, X - 146 * z, y + 14 * z, 292 * z, 14 * z, 1);
      kettle(X - 8 * z, y - 8 * z, 0.55 * z, k.mid); for (const d of [-86, 84]) { b.round(k.deep, X + d * z, y - 4 * z, 30 * z, 9 * z); b.box(k.pale, X + (d - 17) * z, y - 34 * z, 34 * z, 28 * z, 3); }
      for (const [d, color] of [[-1, k.red], [1, k.water]]) { const e = X + d * 214 * z; b.poly(color, [e - 42 * z, y + 36 * z], [e + 42 * z, y + 36 * z], [e + 54 * z, y + 122 * z], [e + 30 * z, y + 122 * z], [e + 22 * z, y + 66 * z], [e - 22 * z, y + 66 * z], [e - 30 * z, y + 122 * z], [e - 54 * z, y + 122 * z]); }
    }
  },
  supermarket(b, k, W, H) {
    const { u } = b;
    const F = H * 0.84;
    for (let i = 0, n = Math.max(2, Math.round(W / (420 * u))); i < n; i++) { const x = (W * (i + 0.5)) / n; b.box(k.pale, x - 130 * u, H * 0.03, 260 * u, 20 * u, 2); b.line(k.deep, 5 * u, [x, H * 0.045], [x, H * 0.09]); b.box([k.red, k.leaf, k.water, k.plum][i % 4], x - 120 * u, H * 0.09, 240 * u, 74 * u); b.box(k.pale, x - 76 * u, H * 0.09 + 28 * u, 152 * u, 18 * u); }
    const n = Math.max(2, Math.round(W / (560 * u)));
    const top = H * 0.17;
    const rows = Math.max(3, Math.round((F - top) / (190 * u)));
    const gap = (F - top) / rows;
    const goods = [k.red, k.leafy, k.water, k.warm, k.sun, k.plum, k.pale, k.strong];
    for (let i = 0; i < n; i++) {
      const [x, w] = [(W * i) / n + 16 * u, W / n - 32 * u];
      b.box(k.deep, x, top, w, F - top); b.box(k.soft, x + 14 * u, top + 14 * u, w - 28 * u, F - top - 14 * u, 1);
      for (let r = 1; r <= rows; r++) {
        const y = top + r * gap - 26 * u;
        for (let q = x + 26 * u; q < x + w - 80 * u;) { // some of the same thing side by side
          const [color, wide, tall, shape] = [goods[Math.floor(b.random(0, 7.99))], b.random(34, 56) * u, gap * b.random(0.36, 0.66), Math.floor(b.random(0, 2.99))];
          for (let j = 0; j < 3 && q < x + w - 70 * u; j++, q += wide + 5 * u) { if (shape === 1) { b.box(color, q, y - tall * 0.72, wide, tall * 0.72, 1); b.box(color, q + wide * 0.32, y - tall, wide * 0.36, tall * 0.34, 1); } else b.box(color, q, y - tall, wide, tall, 1.5); if (shape) b.box(k.mid, q + 3 * u, y - tall * 0.45, wide - 6 * u, tall * 0.18, 1); }
          q += 12 * u;
        }
        b.box(k.dark, x, y, w, 24 * u, 1); for (let q = x + 40 * u; q < x + w - 50 * u; q += 130 * u) b.box(k.sun, q, y + 4 * u, 44 * u, 16 * u, 1);
      }
    }
    floor(b, k, W, H, F, k.main);
    const [x, y, s] = [W * 0.74, H * 0.95, 1.2 * u];
    b.poly(k.pale, [x - 130 * s, y - 190 * s], [x + 120 * s, y - 170 * s], [x + 96 * s, y - 70 * s], [x - 100 * s, y - 70 * s]); for (let i = 1; i < 6; i++) b.line(k.dark, 4 * s, [x + (-130 + i * 42) * s, y - 184 * s], [x + (-100 + i * 33) * s, y - 72 * s]);
    b.line(k.dark, 11 * s, [x - 190 * s, y - 226 * s], [x - 144 * s, y - 220 * s], [x - 92 * s, y - 40 * s], [x + 100 * s, y - 40 * s]); for (const q of [-76, 84]) b.round(k.dark, x + q * s, y - 16 * s, 18 * s);
  },
  market(b, k, W, H) {
    const { u } = b;
    const F = H * 0.78;
    b.round(k.sun, W * 0.2, H * 0.1, 84 * u); city(b, k, W, F, H * 0.5, [k.soft, k.mid], false);
    for (const y of [0.17, 0.23]) { const at = (p) => [W * p, H * y + Math.sin(p * Math.PI) * 60 * u]; b.line(k.dark, 5 * u, ...Array.from({ length: 13 }, (_, i) => at(i / 12))); for (let i = 0; i < 12; i++) { const [x, z] = at((i + 0.5) / 12); b.poly([k.red, k.sun, k.leafy, k.water][(i + (y > 0.2 ? 2 : 0)) % 4], [x - 24 * u, z], [x + 24 * u, z], [x, z + 54 * u]); } }
    floor(b, k, W, H, F, k.warm);
    const n = Math.max(2, Math.round(W / (520 * u)));
    for (let i = 0; i < n; i++) {
      const [x, w, top] = [(W * i) / n + 24 * u, W / n - 48 * u, F - 480 * u];
      for (const q of [x + 16 * u, x + w - 32 * u]) b.box(k.dark, q, top, 16 * u, 540 * u, 1);
      const m = Math.round(w / (76 * u));
      for (let j = 0; j < m; j++) { const s = w / m; b.poly(j % 2 ? k.pale : [k.red, k.leafy, k.water, k.plum][i % 4], [x + 20 * u + ((w - 40 * u) * j) / m, top - 90 * u], [x + 20 * u + ((w - 40 * u) * (j + 1)) / m, top - 90 * u], [x + (j + 1) * s, top + 40 * u], [x + (j + 0.5) * s, top + 66 * u], [x + j * s, top + 40 * u]); }
      const C = F - 130 * u;
      const boxes = Math.max(2, Math.round(w / (170 * u)));
      for (let j = 0; j < boxes; j++) { const [q, s] = [x + (w * j) / boxes, w / boxes]; const color = [k.red, k.sun, k.leafy, k.warm, k.plum][(i * 2 + j) % 5]; for (let r = 0; r < 3; r++) for (let p = 0; p < 4 - r; p++) b.round(color, q + s * 0.5 + (p - (3 - r) / 2) * s * 0.21, C - (12 + r * 24) * u, s * 0.12, 18 * u); b.box(k.deep, q + 6 * u, C, s - 12 * u, 60 * u); b.line(k.dark, 4 * u, [q + 12 * u, C + 30 * u], [q + s - 12 * u, C + 30 * u]); }
      b.box(k.strong, x, C + 60 * u, w, 150 * u); b.strokes(k.main, x, C + 80 * u, w * 0.9, 110 * u, 4);
    }
    for (const [q, color] of [[0.16, k.leafy], [0.5, k.sun], [0.84, k.red]]) { const [x, y] = [W * q, F + (H - F) * 0.72]; for (let j = -2; j < 3; j++) b.round(color, x + j * 30 * u, y - 64 * u - (2 - Math.abs(j)) * 12 * u, 24 * u); b.poly(k.deep, [x - 90 * u, y - 60 * u], [x + 90 * u, y - 60 * u], [x + 66 * u, y], [x - 66 * u, y]); }
  },
  hospital(b, k, W, H) {
    const { u } = b;
    const F = H * 0.82;
    b.box(k.pale, 0, 0, W, H * 0.6, 0); b.box(k.water, 0, H * 0.6, W, F - H * 0.6, 0); b.box(k.sea, 0, H * 0.595, W, 14 * u, 1);
    pane(b, k, W * 0.07, H * 0.14, Math.min(W * 0.36, 480 * u), H * 0.28, () => b.round(k.leaf, W * 0.2, H * 0.42, 110 * u, 70 * u));
    const X = W * 0.78;
    b.round(k.soft, X, H * 0.21, 96 * u); b.box(k.red, X - 20 * u, H * 0.21 - 60 * u, 40 * u, 120 * u, 2); b.box(k.red, X - 60 * u, H * 0.21 - 20 * u, 120 * u, 40 * u, 2);
    b.line(k.dark, 10 * u, [W * 0.5, H * 0.085], [W, H * 0.085]);
    for (let i = 0; i < 5; i++) { const q = W * 0.9 + i * 36 * u; b.poly(i % 2 ? k.leaf : k.leafy, [q, H * 0.085], [q + 38 * u, H * 0.085], [q + 40 * u, F - 60 * u], [q - 6 * u, F - 50 * u]); }
    floor(b, k, W, H, F, k.soft);
    const [x, y, s] = [W * 0.42, F + 50 * u, (W > H ? 1.35 : 1.3) * u];
    // The bed, the drip, and a screen with a heartbeat.
    for (const q of [-250, 250]) { b.box(k.dark, x + q * s - 8 * s, y - 170 * s, 16 * s, 230 * s, 1); b.round(k.dark, x + q * s, y + 70 * s, 18 * s); }
    b.box(k.mid, x - 262 * s, y - 220 * s, 26 * s, 150 * s); b.box(k.mid, x + 236 * s, y - 170 * s, 26 * s, 100 * s);
    b.box(k.pale, x - 240 * s, y - 110 * s, 480 * s, 60 * s, 5); b.poly(k.main, [x - 90 * s, y - 128 * s], [x + 238 * s, y - 120 * s], [x + 240 * s, y - 20 * s], [x - 100 * s, y - 24 * s]); b.box(k.soft, x - 226 * s, y - 150 * s, 120 * s, 46 * s, 7); b.box(k.dark, x - 250 * s, y - 50 * s, 500 * s, 14 * s, 1);
    const D = x - 300 * s;
    b.line(k.dark, 8 * s, [D, y + 66 * s], [D, y - 380 * s], [D + 50 * s, y - 380 * s]); b.box(k.sea, D + 26 * s, y - 370 * s, 48 * s, 84 * s, 4); b.line(k.sea, 4 * s, [D + 50 * s, y - 286 * s], [D + 46 * s, y - 200 * s], [D + 130 * s, y - 116 * s]);
    const M = x + 330 * s;
    b.box(k.dark, M - 8 * s, y - 220 * s, 16 * s, 280 * s, 1); b.box(k.dark, M - 88 * s, y - 330 * s, 176 * s, 124 * s, 4); b.box(k.mid, M - 76 * s, y - 318 * s, 152 * s, 100 * s, 1); b.line(k.leafy, 7 * s, [M - 70 * s, y - 266 * s], [M - 30 * s, y - 266 * s], [M - 14 * s, y - 304 * s], [M + 6 * s, y - 232 * s], [M + 20 * s, y - 266 * s], [M + 70 * s, y - 266 * s]);
  },
  gym(b, k, W, H) {
    const { u } = b;
    const F = H * 0.8;
    const n = Math.max(2, Math.round(W / (520 * u)));
    for (let i = 0; i < n; i++) { const [x, w] = [(W * i) / n + 20 * u, W / n - 40 * u]; b.box(k.deep, x - 8 * u, H * 0.13, w + 16 * u, H * 0.4); b.box(k.pale, x, H * 0.135, w, H * 0.39, 1); b.shine(k.glow, [x + w * 0.1, H * 0.525], [x + w * 0.4, H * 0.135], [x + w * 0.6, H * 0.135], [x + w * 0.3, H * 0.525]); b.box(k.pale, x + w * 0.2, H * 0.05, w * 0.6, 20 * u, 2); }
    b.box(k.strong, 0, H * 0.565, W, 34 * u, 1); floor(b, k, W, H, F, k.mid);
    const weight = (x, y, s, color) => { b.box(k.dark, x - 60 * s, y - 8 * s, 120 * s, 16 * s, 1); for (const d of [-1, 1]) { b.box(color, x + d * 56 * s - 13 * s, y - 38 * s, 26 * s, 76 * s, 3); b.box(k.dark, x + d * 80 * s - 9 * s, y - 26 * s, 18 * s, 52 * s, 3); } };
    const R = Math.min(W * 0.5, 640 * u);
    for (const y of [F - 190 * u, F - 70 * u]) { b.box(k.dark, W * 0.05, y + 34 * u, R, 18 * u, 1); for (let q = 0, m = Math.floor(R / (190 * u)); q < m; q++) weight(W * 0.05 + (R * (q + 0.5)) / m, y, 0.86 * u, [k.red, k.water, k.sun, k.leafy][q % 4]); }
    for (const q of [W * 0.05, W * 0.05 + R - 18 * u]) b.box(k.dark, q, F - 240 * u, 18 * u, 260 * u, 1);
    // A treadmill, a ball and a barbell.
    const [x, y, s] = [W * 0.79, F + 60 * u, 1.15 * u];
    b.poly(k.dark, [x - 190 * s, y], [x + 150 * s, y - 34 * s], [x + 160 * s, y + 6 * s], [x - 190 * s, y + 34 * s]); b.line(k.deep, 22 * s, [x + 120 * s, y - 20 * s], [x + 78 * s, y - 330 * s]); b.line(k.dark, 16 * s, [x + 84 * s, y - 220 * s], [x - 50 * s, y - 210 * s]); b.poly(k.strong, [x + 20 * s, y - 370 * s], [x + 110 * s, y - 390 * s], [x + 118 * s, y - 310 * s], [x + 34 * s, y - 296 * s]);
    b.round(k.red, W * 0.14, F + (H - F) * 0.6, 92 * u); b.round(k.warm, W * 0.14 - 26 * u, F + (H - F) * 0.6 - 32 * u, 30 * u, 20 * u);
    const [a, z] = [W * 0.55, F + (H - F) * (W > H ? 0.52 : 0.74)];
    b.line(k.deep, 15 * u, [a - 230 * u, z], [a + 230 * u, z]); for (const d of [-1, 1]) { b.box(k.main, a + d * 176 * u - 17 * u, z - 88 * u, 34 * u, 176 * u, 5); b.box(k.dark, a + d * 210 * u - 13 * u, z - 62 * u, 26 * u, 124 * u, 4); }
  },
  airport(b, k, W, H) {
    const { u } = b;
    const F = H * 0.78;
    const [top, low] = [H * 0.2, H * 0.68];
    b.box(k.water, 0, top, W, low - top, 0); b.round(k.sun, W * 0.16, top + (low - top) * 0.24, 74 * u);
    for (const [x, y] of [[0.4, 0.2], [0.86, 0.13]]) for (const [dx, r] of [[-60, 36], [0, 54], [64, 40]]) b.round(k.pale, W * x + dx * u, top + (low - top) * y, r * u, r * 0.6 * u);
    b.box(k.mid, 0, low - 120 * u, W, 120 * u, 1); for (let x = 20 * u; x < W; x += 210 * u) b.box(k.pale, x, low - 54 * u, 110 * u, 10 * u, 1);
    // A plane at the gate and one in the air.
    const plane = (x, y, s) => {
      b.poly(k.red, [x - 330 * s, y - 40 * s], [x - 372 * s, y - 170 * s], [x - 318 * s, y - 170 * s], [x - 240 * s, y - 50 * s]);
      b.poly(k.pale, [x - 350 * s, y - 50 * s], [x + 230 * s, y - 56 * s], [x + 310 * s, y - 26 * s], [x + 336 * s, y + 8 * s], [x + 290 * s, y + 32 * s], [x - 210 * s, y + 34 * s]);
      b.poly(k.main, [x - 262 * s, y + 6 * s], [x + 336 * s, y + 8 * s], [x + 290 * s, y + 32 * s], [x - 210 * s, y + 34 * s]);
      for (let i = 0; i < 9; i++) b.round(k.dark, x + (-190 + i * 44) * s, y - 20 * s, 9 * s, 12 * s); b.poly(k.dark, [x + 236 * s, y - 40 * s], [x + 278 * s, y - 36 * s], [x + 300 * s, y - 16 * s], [x + 244 * s, y - 16 * s]);
      b.poly(k.deep, [x + 60 * s, y + 8 * s], [x - 50 * s, y + 8 * s], [x - 190 * s, y + 110 * s], [x - 130 * s, y + 110 * s]); b.round(k.dark, x - 60 * s, y + 66 * s, 44 * s, 20 * s);
    };
    plane(W * 0.55, low - 130 * u, (W > H ? 1.1 : 0.95) * u); for (const q of [-60, 210]) b.round(k.dark, W * 0.55 + q * u, low - 66 * u, 17 * u);
    plane(W * 0.62, top + (low - top) * 0.3, 0.3 * u);
    b.box(k.dark, 0, top - 14 * u, W, 26 * u, 1); b.box(k.dark, 0, low, W, 22 * u, 1); for (let i = 0, n = Math.max(3, Math.round(W / (400 * u))); i <= n; i++) b.box(k.deep, (W * i) / n - 11 * u, top, 22 * u, low - top, 1);
    b.box(k.soft, 0, low + 22 * u, W, F - low, 0);
    const [x, w] = [W * 0.3, W * 0.4];
    b.box(k.dark, x, H * 0.05, w, H * 0.11); for (let i = 0; i < 4; i++) { const y = H * 0.064 + i * H * 0.023; b.box(k.sun, x + w * 0.05, y, w * 0.15, H * 0.01, 1); b.box(k.mid, x + w * 0.25, y, w * b.random(0.25, 0.42), H * 0.01, 1); b.box(i === 2 ? k.red : k.leafy, x + w * 0.76, y, w * 0.17, H * 0.01, 1); }
    floor(b, k, W, H, F, k.main);
    const seats = Math.max(4, Math.round((W * 0.62) / (150 * u)));
    b.box(k.dark, W * 0.06, F + 74 * u, seats * 150 * u, 16 * u, 1); for (let i = 0; i < seats; i++) { const q = W * 0.06 + i * 150 * u; b.box(k.strong, q + 8 * u, F - 60 * u, 130 * u, 100 * u, 5); b.box(k.water, q + 8 * u, F + 46 * u, 134 * u, 30 * u, 3); if (i % 2 === 0) b.box(k.dark, q + 60 * u, F + 88 * u, 16 * u, 80 * u, 1); }
    const [a, z] = [W * 0.85, F + (H - F) * 0.72];
    b.line(k.dark, 9 * u, [a - 40 * u, z - 220 * u], [a - 40 * u, z - 300 * u], [a + 40 * u, z - 300 * u], [a + 40 * u, z - 220 * u]); b.box(k.red, a - 80 * u, z - 220 * u, 160 * u, 210 * u, 5); for (const q of [-40, 0, 40]) b.line(k.deep, 6 * u, [a + q * u, z - 196 * u], [a + q * u, z - 36 * u]); for (const q of [-56, 56]) b.round(k.dark, a + q * u, z, 15 * u);
  },
  kitchen(b, k, W, H) {
    const { u } = b;
    const F = H * 0.86;
    const C = H * 0.6;
    for (let y = H * 0.36; y < C; y += 70 * u) for (let x = 0; x < W; x += 104 * u) b.box(b.random() > 0.8 ? k.water : k.soft, x + 4 * u, y, 96 * u, 62 * u, 1);
    const w = Math.min(W * 0.4, 500 * u);
    const X = (W - w) / 2;
    pane(b, k, X, H * 0.13, w, H * 0.25, () => b.round(k.leaf, X + w * 0.7, H * 0.38, w * 0.28, 80 * u));
    for (const [x, z] of [[20 * u, X - 40 * u], [X + w + 40 * u, W - 20 * u]]) { b.box(k.main, x, H * 0.07, z - x, H * 0.24); const m = Math.max(1, Math.round((z - x) / (220 * u))); for (let i = 0; i < m; i++) { const s = (z - x) / m; b.box(k.strong, x + i * s + 12 * u, H * 0.07 + 14 * u, s - 24 * u, H * 0.24 - 28 * u); b.round(k.sun, x + i * s + (i % 2 ? 36 * u : s - 36 * u), H * 0.28, 10 * u); } }
    b.line(k.dark, 9 * u, [W * 0.05, H * 0.4], [W * 0.27, H * 0.4]); for (const [i, h] of [80, 110, 92].entries()) { const x = W * (0.08 + i * 0.075); b.line(k.dark, 8 * u, [x, H * 0.4], [x, H * 0.4 + h * u]); b.round([k.warm, k.mid, k.red][i], x, H * 0.4 + (h + 22) * u, 24 * u, 30 * u); }
    b.box(k.pale, 0, C, W, 32 * u, 2); b.box(k.main, 0, C + 32 * u, W, F - C - 32 * u, 0);
    const O = Math.min(340 * u, W * 0.32);
    const ox = W * 0.62;
    for (let x = 20 * u; x < W - 60 * u; x += 250 * u) { b.box(k.strong, x, C + 56 * u, 220 * u, F - C - 84 * u); b.box(k.sun, x + 80 * u, C + 82 * u, 60 * u, 12 * u, 1); }
    b.box(k.dark, ox, C, O, F - C); b.box(k.deep, ox + 28 * u, C + 96 * u, O - 56 * u, (F - C) * 0.5); b.box(k.sun, ox + 50 * u, C + 118 * u, O - 100 * u, (F - C) * 0.5 - 44 * u, 2); for (let i = 0; i < 4; i++) b.round(k.pale, ox + (O * (i + 0.8)) / 4.6, C + 58 * u, 13 * u);
    b.box(k.red, ox + O * 0.2, C - 110 * u, O * 0.56, 104 * u, 4); b.box(k.dark, ox + O * 0.16, C - 122 * u, O * 0.64, 16 * u, 2); b.round(k.dark, ox + O * 0.48, C - 130 * u, 15 * u); for (const q of [0.38, 0.58]) b.line(k.pale, 9 * u, [ox + O * q, C - 160 * u], [ox + O * q + 16 * u, C - 194 * u], [ox + O * q - 8 * u, C - 226 * u]);
    b.poly(k.warm, [W * 0.36, C - 40 * u], [W * 0.52, C - 40 * u], [W * 0.5, C], [W * 0.38, C]); for (const [q, color] of [[0.4, k.red], [0.44, k.sun], [0.48, k.leafy]]) b.round(color, W * q, C - 56 * u, 28 * u);
    floor(b, k, W, H, F, k.warm); for (let i = -4; i <= 14; i++) b.line(k.deep, 4 * u, [W * (i / 10), F], [W * (0.5 + (i / 10 - 0.5) * 1.7), H]);
  },
  bedroom(b, k, W, H) {
    const { u } = b;
    const F = H * 0.8;
    b.strokes(k.soft, 0, H * 0.05, W, F * 0.8, 14);
    const w = Math.min(W * 0.4, 460 * u);
    const X = W * 0.1;
    pane(b, k, X, H * 0.12, w, H * 0.3, () => { b.round(k.sun, X + w * 0.72, H * 0.19, 46 * u); b.round(k.pale, X + w * 0.72 + 20 * u, H * 0.183, 40 * u); for (let i = 0; i < 9; i++) b.round(k.sun, X + b.random(0.06, 0.94) * w, H * b.random(0.13, 0.4), 6 * u); });
    for (const s of [0, 1]) { const x = X + (s ? w - 30 * u : -70 * u); b.poly(k.plum, [x, H * 0.09], [x + 100 * u, H * 0.09], [x + (s ? 114 : 70) * u, H * 0.5], [x + (s ? 30 : -14) * u, H * 0.5]); }
    b.line(k.dark, 12 * u, [X - 90 * u, H * 0.09], [X + w + 90 * u, H * 0.09]);
    const B = Math.min(W * 0.3, 420 * u);
    for (const [i, y] of [H * 0.2, H * 0.32].entries()) { b.box(k.dark, W * 0.64, y, B, 14 * u, 1); if (i) books(b, k, W * 0.64 + 12 * u, y - 92 * u, B * 0.6, 92 * u); else { plant(b, k, W * 0.64 + B * 0.24, y, 0.55 * u); b.box(k.pale, W * 0.64 + B * 0.56, y - 96 * u, 82 * u, 96 * u); b.box(k.water, W * 0.64 + B * 0.56 + 12 * u, y - 82 * u, 58 * u, 68 * u, 1); } }
    floor(b, k, W, H, F, k.warm);
    b.round(k.main, W * 0.5, F + (H - F) * 0.68, W * 0.42, (H - F) * 0.24);
    const [x, y, s] = [W * 0.4, F + 90 * u, (W > H ? 1.2 : 1.25) * u];
    b.box(k.dark, x - 300 * s, y - 280 * s, 34 * s, 300 * s, 4); b.box(k.deep, x - 280 * s, y - 60 * s, 580 * s, 56 * s); for (const q of [-276, 280]) b.box(k.dark, x + q * s, y - 10 * s, 20 * s, 50 * s, 1);
    b.box(k.pale, x - 266 * s, y - 120 * s, 560 * s, 66 * s, 6); b.box(k.soft, x - 256 * s, y - 180 * s, 140 * s, 66 * s, 9); b.poly(k.strong, [x - 110 * s, y - 146 * s], [x + 60 * s, y - 158 * s], [x + 298 * s, y - 132 * s], [x + 304 * s, y - 22 * s], [x - 120 * s, y - 28 * s]); b.poly(k.sun, [x - 110 * s, y - 146 * s], [x - 50 * s, y - 151 * s], [x - 56 * s, y - 25 * s], [x - 120 * s, y - 28 * s]);
    const L = W * 0.9;
    b.box(k.strong, L - 80 * u, F - 100 * u, 160 * u, 160 * u); b.line(k.deep, 6 * u, [L - 70 * u, F - 20 * u], [L + 70 * u, F - 20 * u]); b.shine(k.glow, [L - 60 * u, F - 210 * u], [L + 60 * u, F - 210 * u], [L + 160 * u, F + 60 * u], [L - 160 * u, F + 60 * u]); b.box(k.dark, L - 8 * u, F - 210 * u, 16 * u, 110 * u, 1); b.poly(k.sun, [L - 36 * u, F - 300 * u], [L + 36 * u, F - 300 * u], [L + 70 * u, F - 204 * u], [L - 70 * u, F - 204 * u]);
  },
};

export function paintPlace(ctx, c, W, H) {
  const [b, k] = [brushes(ctx, W, H), placeColors(c)];
  ctx.fillStyle = k.wall;
  ctx.fillRect(0, 0, W, H);
  PAINT[c.place](b, k, W, H);
}
