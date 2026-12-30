// Draws any drawing in the comic design, "-v4": flat colors of the theme without lines around them,
// shadows with a straight border, brush marks, and people with round eyes, thick brows and
// loose hair. While it draws, `ctx.comic` is { t, raw }, and motion-figure.js uses the
// people from here. `raw` draws something with exactly the colors it has.
import { contrast } from './look.js';
import { PATHS, animeDot, egg, fill, pen, strands } from './anime.js';
import { TAU, dot, faded, line, natural, smooth, wave } from './motion-parts.js';

const INK = '#2A1C1A';
const CREAM = '#FBF5E8';
const FRAME = '#17323A'; // of glasses

// ---- colors ----

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hexOf = (list) => `#${list.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;
const isHex = (color) => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color);
export const mix = (a, b, p) => { if (!isHex(a)) return a; const [x, y] = [rgb(a), rgb(b)]; return hexOf(x.map((v, i) => v + (y[i] - v) * p)); };
// ---- people ----

// These have long lashes, lips and a small chin. The others have a wide jaw.
const SOFT = ['bob', 'long', 'pigtails', 'bun'];
export const lookFor = (hair, skin) => ({ soft: SOFT.includes(hair), child: hair === 'none', skin });
const JAW = (p) => { p.moveTo(-29, -12); p.bezierCurveTo(-30, -44, 30, -44, 29, -12); p.lineTo(27, 13); p.quadraticCurveTo(26, 22, 19, 30); p.lineTo(10, 38); p.quadraticCurveTo(0, 42, -10, 38); p.lineTo(-19, 30); p.quadraticCurveTo(-26, 22, -27, 13); p.closePath(); };
const CHIN = (p) => { p.moveTo(-29, -12); p.bezierCurveTo(-30, -44, 30, -44, 29, -12); p.bezierCurveTo(30, 12, 22, 24, 7, 36); p.quadraticCurveTo(0, 41, -7, 36); p.bezierCurveTo(-22, 24, -30, 12, -29, -12); p.closePath(); };
const dusk = (skin, p = 0.26) => mix(skin, '#A23A1C', p);

export function comicHead(ctx, { soft, child, skin }) {
  if (child) { dot(ctx, 0, 0, 35, skin); return; }
  ctx.comic.raw(() => {
    const color = skin;
    for (const s of [-1, 1]) { fill(ctx, color, egg(s * 30, 5, 6.5, 9, s * 0.15)); fill(ctx, dusk(color), egg(s * 31, 6, 3, 5, s * 0.15)); }
    const face = soft ? CHIN : JAW;
    fill(ctx, color, face);
    ctx.save(); ctx.beginPath(); face(ctx); ctx.clip();
    fill(ctx, dusk(color, 0.17), strands([[17, -50], [22, -8], [16, 8], [21, 20], [3, 44], [44, 44], [44, -50]]));
    ctx.restore();
  });
}

export function comicFace(ctx, t, { ink: chosen, look }, mood, talking) {
  const ink = contrast(chosen, '#FFFFFF') > 4 ? INK : chosen;
  const person = !!look && !look.child;
  const soft = !!look?.soft;
  const skin = look && look.skin;
  const [X, Y, R] = person ? [12.8, 2, 8.6] : [12.6, 1, 8];
  const blink = t % 3.9 > 3.75;
  // They look to one side and then to the other, a little up. `lid` covers the top.
  const side = Math.sin(t * 0.9) > -0.2 ? 1 : -1;
  const turn = side * Math.min(1, Math.abs(Math.sin(t * 0.9) + 0.2) * 6);
  const eyes = ({ lid = person ? 0.1 : 0.04, x = turn * 2.4, y = -1.6, iris = 1, size = 1 } = {}) => {
    for (const s of [-1, 1]) {
      const cx = s * X;
      const [w, h] = [R * size, R * 1.06 * size];
      if (blink) { pen(ctx, (p) => { p.moveTo(cx - w, Y); p.quadraticCurveTo(cx, Y + 6, cx + w, Y); }, 3, ink); continue; }
      const top = Y - h + 2 * h * lid;
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - 20, top, 40, 40); ctx.clip();
      fill(ctx, CREAM, egg(cx, Y, w, h));
      ctx.beginPath(); egg(cx, Y, w, h)(ctx); ctx.clip();
      fill(ctx, '#4A2C1E', egg(cx + x, Y + y, 5.9 * iris, 6.2 * iris));
      fill(ctx, '#1D1210', egg(cx + x, Y + y, 3.5 * iris, 3.8 * iris));
      fill(ctx, CREAM, egg(cx + x - 2 * iris, Y + y - 2.2 * iris, 1.7 * iris, 1.7 * iris));
      ctx.restore();
      // The upper lid, with a lash.
      const half = w * Math.sqrt(Math.max(0.2, 1 - ((top - Y) / h) ** 2)) + 0.6;
      pen(ctx, (p) => { p.moveTo(cx - s * half, top + 1.6); p.quadraticCurveTo(cx, Math.min(top - 1, Y - h + 1), cx + s * half, top + 1.6); if (soft) p.lineTo(cx + s * (half + 4.4), top - 2.2); }, soft ? 3.2 : 2.6, ink);
    }
  };
  const closed = (up) => { for (const s of [-1, 1]) pen(ctx, (p) => { p.moveTo(s * X - 8, Y + 2 * up); p.quadraticCurveTo(s * X, Y - 8 * up, s * X + 8, Y + 2 * up); }, 3.2, ink); };
  // Thick in the middle of the face and thin outside. Two numbers for each: inner and outer.
  const brows = (inner, outer, y = -13, other = [inner, outer]) => { for (const [s, [a, b]] of [[-1, other], [1, [inner, outer]]]) { const h = soft ? 2.6 : person ? 4.6 : 3.4; fill(ctx, ink, strands([[s * 4.5, y + a], [s * 22, y + b, s * 13, y - 3.5 + (a + b) / 2], [s * 13, y + h - 2.4 + (a + b) / 2, s * 18, y + b], [s * 5, y + a + h, s * 9, y + h - 1 + a]])); } };
  const stroke = (points, width = 2.6) => pen(ctx, (p) => points.forEach(([x, y, a, b], i) => (!i ? p.moveTo(x, y) : a === undefined ? p.lineTo(x, y) : p.quadraticCurveTo(a, b, x, y))), width, ink);
  // An open mouth with teeth above and a tongue below.
  const open = (w, h, y = 18, top = 1.5) => {
    const path = (p) => { p.moveTo(-w, y); p.quadraticCurveTo(0, y + top, w, y); p.bezierCurveTo(w * 0.8, y + h * 1.25, -w * 0.8, y + h * 1.25, -w, y); p.closePath(); };
    fill(ctx, '#7A2420', path);
    ctx.save(); ctx.beginPath(); path(ctx); ctx.clip();
    fill(ctx, '#D9695A', egg(0, y + h, w * 0.7, h * 0.4));
    if (h > 5) fill(ctx, CREAM, (p) => p.rect(-w, y - 3, w * 2, 5.4));
    ctx.restore();
    if (soft) pen(ctx, path, 2, '#C24238');
  };
  const mouth = (fn) => (talking ? open(6, 2.5 + 7 * Math.abs(wave(t, 0.62)) * (0.6 + 0.4 * wave(t, 1.7)), 21, 1) : fn());
  const smile = () => {
    if (!soft) { stroke([[-8, 22.5], [8, 21.5, 1, 26.5], [9.5, 19.8]]); return; }
    fill(ctx, '#C24238', strands([[-9, 20.4], [-2.4, 20.4, -5, 21], [0, 21.4, -1, 20.2], [2.4, 20.4, 1, 20.2], [9.4, 19.4, 5, 20.6], [-9, 20.4, 1, 31.5]]));
    pen(ctx, (p) => { p.moveTo(-9.6, 19.8); p.quadraticCurveTo(0, 26, 10, 18.8); }, 1.1, '#7A2420');
  };
  const drops = () => { for (const s of [-1, 1]) for (const k of [0, 0.5]) { const p = (t / 1.2 + k) % 1; faded(ctx, 1 - p, () => fill(ctx, '#7FB8C4', egg(s * (16 + 4 * p), 10 + 22 * p, 3, 4.4))); } };
  if (person) {
    if (soft) for (const x of [-20, 20]) faded(ctx, 0.3, () => fill(ctx, '#E2503F', egg(x, 14, 7.5, 5)));
    // The nose: a small shadow, and a warm tip.
    faded(ctx, soft ? 0.75 : 1, () => fill(ctx, dusk(skin, 0.36), soft ? strands([[-3.6, 13.6], [0, 14.8, -2, 12.8], [3.6, 13.4, 2, 12.6], [0, 17, 2.4, 16.6], [-3.6, 13.6, -2.4, 16.6]]) : strands([[1, 4], [5.5, 14, 4, 9], [0, 17.4, 5, 17.6], [-5, 14.6, -4, 17], [1, 14, -1, 15.6]])));
  }
  switch (mood) {
    case 'laugh': closed(1); brows(-2, 1, -15); mouth(() => open(11, 12, 17)); break;
    case 'sad': eyes({ lid: 0.24, x: 0, y: 2.2 }); brows(-4.5, 2.5); mouth(() => stroke([[-7, 26], [7, 26, 0, 19.5]])); break;
    case 'cry': closed(-0.7); brows(-5, 2.5); drops(); mouth(() => open(8, 9, 20, -4)); break;
    case 'angry': eyes({ lid: 0.3, x: 0, y: 0.6 }); brows(5, -4, -11); mouth(() => stroke([[-8, 26], [8, 25, 0, 19.5]], 3)); break;
    case 'shout': eyes({ lid: 0.26, x: 0, y: 0 }); brows(5, -4, -11); open(9.5, 8 + 6 * Math.abs(wave(t, 0.5)), 19, -2); break;
    case 'surprised': eyes({ lid: 0, x: 0, y: 0, iris: 0.72, size: 1.14 }); brows(-4, -1, -17); mouth(() => { fill(ctx, '#7A2420', egg(0, 25, 5, 6.6)); if (soft) pen(ctx, egg(0, 25, 5, 6.6), 2, '#C24238'); }); break;
    case 'think': eyes({ x: 3, y: -3 }); brows(-3, -2, -14, [2, 0]); mouth(() => stroke([[-4, 24], [8, 21.5, 3, 24]])); break;
    case 'confused': eyes({ x: 1.5, y: -1 }); brows(-5, -1, -13, [2, 1]); mouth(() => stroke([[-8, 23], [-3, 21.5, -6, 20], [3, 23.5, 0, 24], [9, 21, 6, 22.6]])); break;
    case 'scared': eyes({ lid: 0, x: wave(t, 0.23), y: 0, iris: 0.6, size: 1.12 }); brows(-6, 1.5, -15); mouth(() => { fill(ctx, CREAM, strands([[-9, 25], [-5, 20], [5, 20], [9, 25]])); stroke([[-9, 25], [-5, 20], [5, 20], [9, 25], [-9, 25]], 2.2); }); break;
    case 'sleep': closed(-0.7); brows(0, 1, -12); mouth(() => fill(ctx, '#7A2420', egg(0, 23, 3.4, 2.6 + 1.2 * wave(t, 2.6)))); break;
    case 'flat': eyes({ lid: 0.3 }); brows(1, 0, -12, [0, 0]); mouth(() => stroke([[-8, 23.4], [8, 22.6]])); break;
    default: eyes(); if (person) brows(-2.4, 0.6, -14.5, soft ? [-2.4, 0.6] : [-0.6, 0]); mouth(smile);
  }
}

// Lighter strokes in the hair, and loose thin ones outside of it.
const brush = (ctx, color, inside, outside) => ctx.comic.raw(() => {
  const own = color;
  const light = mix(own, '#D08A5A', 0.3);
  for (const [a, b, c, d, e, f, w = 2.4] of inside) pen(ctx, (p) => { p.moveTo(a, b); p.quadraticCurveTo(c, d, e, f); }, w, light);
  for (const [a, b, c, d, e, f] of outside) pen(ctx, (p) => { p.moveTo(a, b); p.quadraticCurveTo(c, d, e, f); }, 1.3, own);
});
export function comicBack(ctx, style, color) {
  const w = wave(ctx.comic.t, 3.4) * 1.6;
  if (style === 'bob') {
    fill(ctx, color, strands([[-30, -34], [-44, 2, -46, -20], [-54 + w, 28, -56, 14], [-44, 34, -52, 38], [-35 + w, 38, -38, 34], [-24, 33, -28, 40], [24, 33], [36 + w, 38, 28, 40], [44, 33, 38, 34], [55 + w, 25, 52, 38], [44, 2, 56, 14], [30, -34, 46, -20]]));
    brush(ctx, color, [[-44, 10, -50, 22, -42, 30], [44, 10, 51, 20, 43, 30]], [[-46, 8, -62 + w, 22, -52, 34], [46, 4, 62 + w, 16, 54, 32]]);
  } else if (style === 'long') {
    fill(ctx, color, strands([[-30, -34], [-43, 6, -46, -16], [-50 + w, 40, -40, 24], [-38 + w, 62, -52, 56], [-28, 52, -28, 62], [28, 52], [40 + w, 62, 30, 62], [50 + w, 38, 54, 56], [43, 6, 40, 24], [30, -34, 46, -16]]));
    brush(ctx, color, [[-40, 8, -36, 30, -44, 50], [40, 8, 36, 30, 44, 50]], [[-44, 14, -58 + w, 34, -48, 60], [44, 10, 58 + w, 30, 48, 58]]);
  } else if (style === 'pigtails') {
    for (const s of [-1, 1]) fill(ctx, color, strands([[s * 30, -10], [s * 54 + w, 6, s * 52, -14], [s * 50 + w, 34, s * 60, 22], [s * 42 + w * 1.6, 46, s * 50, 44], [s * 38, 24, s * 36, 38], [s * 30, 4, s * 40, 12]]));
    brush(ctx, color, [-1, 1].map((s) => [s * 42, 2, s * 52, 14, s * 45, 34]), [-1, 1].map((s) => [s * 48, 4, s * 66 + w, 20, s * 52, 42]));
  } else if (style === 'bun') {
    fill(ctx, color, strands([[-13, -42], [-17, -58, -21, -50], [2, -69, -12, -70], [18, -56, 18, -68], [12, -42, 22, -48]]));
    brush(ctx, color, [[-10, -52, -2, -64, 10, -58], [-6, -48, 4, -54, 12, -50]], [[-14, -56, -22, -66, -16, -72], [14, -60, 24, -64, 24, -72]]);
  } else return false;
  return true;
}
export function comicFront(ctx, style, color) {
  const w = wave(ctx.comic.t, 2.9) * 1.2;
  if (SOFT.includes(style)) {
    // Parted at one side, away from the forehead.
    const end = style === 'bun' ? -2 : 12;
    fill(ctx, color, strands([[-33, end], [-39, -22, -42, -6], [-6, -48, -34, -47], [38, -24, 32, -48], [34, end, 42, -6], [28, -10, 31, 2], [9, -33, 24, -24], [-19, -16, -2, -19], [-29, -4, -27, -13]]));
    brush(ctx, color, [[9, -36, -10, -24, -30, -14], [4, -42, -18, -36, -33, -18], [14, -38, 28, -32, 32, -14]], [[8, -46, 28, -56, 40 + w, -40], [-34, -30, -46, -24, -42 + w, -8]]);
  } else if (style === 'short' || style === 'parted') {
    // Up and over to one side.
    fill(ctx, color, strands([[-31, 0], [-34, -20, -35, -10], [-43 + w, -22, -38, -20], [-36, -32, -40, -26], [-42 + w, -40, -39, -34], [-14, -53, -30, -54], [-8 + w, -59, -10, -55], [12, -54, -2, -54], [37, -38, 30, -54], [45 + w, -39, 41, -36], [37, -24, 42, -30], [43 + w, -19, 40, -20], [31, 0, 35, -12], [27, -14, 28, -6], [14, -25, 24, -24], [-12, -20, 2, -28], [-24, -21, -18, -18], [-28, -8, -27, -16]]));
    brush(ctx, color, [[-26, -28, -14, -46, 12, -46], [-16, -26, 0, -40, 26, -36], [-2, -28, 14, -36, 31, -26]], [[-20, -50, -34, -58, -40 + w, -48], [16, -52, 34, -60, 44 + w, -46]]);
  } else if (style === 'spiky') {
    fill(ctx, color, strands([[-31, 2], [-36, -18, -34, -6], [-46 + w, -22, -40, -18], [-37, -34, -42, -28], [-42 + w, -50, -42, -42], [-22, -46, -30, -46], [-16 + w, -63, -22, -54], [-2, -51, -10, -54], [14 + w, -64, 4, -58], [18, -48, 14, -56], [36 + w, -56, 28, -50], [36, -34, 38, -44], [47 + w, -30, 42, -32], [36, -14, 42, -22], [31, 2, 34, -6], [26, -16, 28, -8], [16, -18, 22, -16], [6, -28, 10, -20], [-6, -17, -2, -20], [-14, -27, -12, -20], [-24, -14, -20, -18]]));
    brush(ctx, color, [[-24, -26, -26, -38, -16, -46], [-4, -30, -4, -42, 6, -50], [14, -28, 20, -38, 30, -42]], [[-30, -44, -38, -58, -30 + w, -62], [24, -48, 30, -60, 40 + w, -60]]);
  } else return false;
  return true;
}

export const comicGlasses = (ctx) => ctx.comic.raw(() => {
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(s * 13.2 - 11.4, -8.5, 22.8, 20.5, [5, 5, 8, 8]); ctx.strokeStyle = FRAME; ctx.lineWidth = 4; ctx.stroke(); line(ctx, [[s * 25, -5], [s * 31, -3]], 4, FRAME); }
  line(ctx, [[-2, 0], [2, 0]], 4, FRAME);
});

// The body to the waist, from y = 0. `plain` is one without a costume.
export function comicBody(ctx, shirt, skin, breath, soft, plain) {
  const b = breath;
  const wide = soft ? 41 : 48;
  const waist = soft ? 34 : 45;
  fill(ctx, shirt, strands([[-15, b - 1], [-wide, 13 + b, -wide + 7, 3 + b], [-wide - 1, 40, -wide - 2, 26], [-waist, 94, -wide, 70], [waist, 94], [wide + 1, 40, wide, 70], [wide, 13 + b, wide + 2, 26], [15, b - 1, wide - 7, 3 + b]]));
  if (!plain) return;
  ctx.comic.raw(() => {
    const [own, color] = [skin, shirt];
    if (soft) { fill(ctx, own, strands([[-20, b], [0, 21 + b, -8, 20 + b], [20, b, 8, 20 + b]])); return; }
    // A shirt with a collar under a sweater.
    fill(ctx, mix(color, '#2A1210', 0.22), strands([[-21, b - 1], [0, 35 + b], [21, b - 1]]));
    fill(ctx, CREAM, strands([[-18, b - 2], [0, 30 + b], [18, b - 2]]));
    fill(ctx, own, strands([[-9, b - 4], [0, 12 + b], [9, b - 4]]));
    fill(ctx, '#E3D9C2', strands([[-15, b - 8], [-24, 7 + b], [-9, 15 + b], [-1, 9 + b]]));
    fill(ctx, CREAM, strands([[-15, b - 8], [-22, 5 + b], [-9, 13 + b], [-1, 9 + b]]));
    fill(ctx, CREAM, strands([[15, b - 8], [22, 5 + b], [9, 13 + b], [1, 9 + b]]));
  });
}
export function comicNeck(ctx, y, skin, soft) {
  const w = soft ? 7.5 : 11;
  ctx.comic.raw(() => {
    const own = skin;
    fill(ctx, own, strands([[-w, y + 22], [-w - 3, y + 50, -w, y + 42], [w + 3, y + 50], [w, y + 22, w, y + 42]]));
    fill(ctx, dusk(own), strands([[-w, y + 30], [w, y + 30], [w, y + 46], [-w, y + 38]]));
  });
}
// A sleeve that is pushed up, the arm, and a hand with a thumb.
export function comicArm(ctx, from, hand, shirt, skin, front) {
  const [dx, dy] = [hand[0] - from[0], hand[1] - from[1]];
  const far = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / far, dy / far];
  const on = (p, side = 0) => [from[0] + dx * p - uy * side, from[1] + dy * p + ux * side];
  ctx.comic.raw(() => {
    const [sleeve, own] = [shirt, skin];
    const cut = 0.66;
    fill(ctx, own, strands([on(cut - 0.1, -6.5), on(1, -5), on(1, 5), on(cut - 0.1, 6.5)]));
    fill(ctx, dusk(own), strands([on(cut - 0.1, 1.5), on(1, 2), on(1, 5), on(cut - 0.1, 6.5)]));
    const [x, y] = [hand[0] + ux * 3, hand[1] + uy * 3];
    const turn = Math.atan2(uy, ux);
    fill(ctx, own, egg(x, y, 10.5, 8, turn));
    const thumb = hand[0] < 0 ? 1 : -1;
    line(ctx, [[x - ux * 3 - uy * 5 * thumb, y - uy * 3 + ux * 5 * thumb], [x + ux * 3 - uy * 10 * thumb, y + uy * 3 + ux * 10 * thumb]], 5, own);
    for (const s of [-2.4, 2.4]) pen(ctx, (p) => { p.moveTo(x + ux * 4 - uy * s, y + uy * 4 + ux * s); p.lineTo(x + ux * 9.4 - uy * s, y + uy * 9.4 + ux * s); }, 1.1, dusk(own, 0.4));
    const arm = strands([on(-0.06, -11), on(cut, -10), on(cut + 0.05, 9.5), on(0, 11)]);
    if (front) fill(ctx, mix(sleeve, '#2A1210', 0.2), strands([on(-0.02, -13), on(cut, -12), on(cut + 0.08, 0), on(cut + 0.05, 12), on(0.02, 13)]));
    fill(ctx, sleeve, arm); dot(ctx, from[0], from[1], 11, sleeve);
    fill(ctx, mix(sleeve, '#3A1210', 0.18), strands([on(0.1, 3), on(cut, 1), on(cut + 0.05, 9.5), on(0, 11)]));
    fill(ctx, mix(sleeve, '#FFF0D0', 0.2), strands([on(cut - 0.09, -11), on(cut + 0.02, -10.5), on(cut + 0.07, 10), on(cut - 0.04, 10.5)]));
  });
}

// The round eye of an animal that is a dot of radius `r` in the usual design, also in the
// anime design. False when there is no design with other eyes.
export function styledDot(ctx, x, y, r) {
  if (ctx.anime?.raw) { animeDot(ctx, x, y, r); return true; }
  if (!ctx.comic?.raw) return false;
  ctx.comic.raw(() => {
    const look = Math.sin(ctx.comic.t * 0.9) * r * 0.35;
    fill(ctx, CREAM, egg(x, y, r * 1.5, r * 1.6));
    fill(ctx, '#4A2C1E', egg(x + look, y - r * 0.2, r * 1.02, r * 1.08));
    fill(ctx, '#1D1210', egg(x + look, y - r * 0.2, r * 0.62, r * 0.66));
    fill(ctx, CREAM, egg(x + look - r * 0.36, y - r * 0.6, r * 0.3, r * 0.3));
    pen(ctx, (p) => p.ellipse(x, y, r * 1.5, r * 1.6, 0, Math.PI * 1.1, Math.PI * 1.9), r * 0.42, INK);
  });
  return true;
}

// ---- colors, shadows and brush marks ----

export function comic(ctx, t, draw) {
  const start = ctx.getTransform?.();
  const plain = Object.getPrototypeOf(ctx);
  const own = (name) => Object.getOwnPropertyDescriptor(plain, name)?.set;
  if (ctx.comic || !start || !Number.isFinite(start.a) || typeof ctx.createLinearGradient !== 'function' || typeof Path2D === 'undefined' || !own('fillStyle')) { draw(); return; }
  // A chosen color is put in when a color is set. This sets exactly the one it gets.
  const setFill = own('fillStyle');
  const base = Math.hypot(start.a, start.b);
  const seen = ctx.globalAlpha || 1;
  const real = { fill: ctx.fill, beginPath: ctx.beginPath };
  for (const name of Object.keys(PATHS)) real[name] = ctx[name];
  let area = null;
  let raw = 0;
  const grow = ([a, b, d, e]) => { area = area ? [Math.min(area[0], a, d), Math.min(area[1], b, e), Math.max(area[2], a, d), Math.max(area[3], b, e)] : [Math.min(a, d), Math.min(b, e), Math.max(a, d), Math.max(b, e)]; };
  const scale = () => { const m = ctx.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / base || 1; };
  const solid = () => smooth((ctx.globalAlpha / seen - 0.45) / 0.45);
  const shade = (a, k) => {
    const [x, y, X, Y] = area;
    const [w, h] = [X - x, Y - y];
    // The border goes down to the left, as if light came from the upper left.
    const g = ctx.createLinearGradient(x + w * 0.1, y + h * 0.2, X, Y - h * 0.12);
    for (const [p, v] of [[0, 0], [0.6, 0], [0.606, 0.13], [0.85, 0.13], [0.856, 0.22], [1, 0.22]]) g.addColorStop(p, `rgba(74,28,18,${v})`);
    ctx.save();
    setFill.call(ctx, g);
    real.fill.apply(ctx, a);
    if (Math.min(w, h) * k > 46) {
      // Marks of a dry brush.
      ctx.clip(...a);
      for (const [px, py, long, thick, v] of [[0.08, 0.3, 0.42, 0.02, 0.5], [0.16, 0.36, 0.26, 0.014, 0.5], [0.5, 0.72, 0.4, 0.024, -0.5], [0.42, 0.79, 0.3, 0.014, -0.5]]) {
        setFill.call(ctx, v > 0 ? 'rgba(255,240,208,.17)' : 'rgba(74,28,18,.13)');
        const [mx, my] = [x + w * px, y + h * py];
        // A path of its own, because the drawing can still use the one of the canvas.
        const mark = new Path2D();
        mark.moveTo(mx, my); mark.lineTo(mx + w * long, my - h * 0.07); mark.lineTo(mx + w * long * 0.9, my - h * (0.07 - thick)); mark.lineTo(mx + w * 0.02, my + h * thick);
        real.fill.call(ctx, mark);
      }
    }
    ctx.restore();
  };
  try {
    ctx.comic = { t, raw: (fn) => { raw++; try { natural(fn); } finally { raw--; } } };
    ctx.beginPath = () => { area = null; real.beginPath.call(ctx); };
    for (const [name, box] of Object.entries(PATHS)) ctx[name] = (...a) => { grow(box(...a)); real[name].apply(ctx, a); };
    ctx.fill = (...a) => {
      const color = ctx.fillStyle;
      if (raw || !area || !isHex(color) || (a.length && typeof a[0] === 'object')) { real.fill.apply(ctx, a); return; }
      real.fill.apply(ctx, a);
      const k = scale();
      if (Math.min(area[2] - area[0], area[3] - area[1]) * k > 13 && contrast(color, '#000000') > 1.7) { const strong = solid(); if (strong) { ctx.save(); ctx.globalAlpha *= strong; shade(a, k); ctx.restore(); } }
    };
    draw();
  } finally {
    for (const name of [...Object.keys(real), 'comic']) delete ctx[name];
  }
}
