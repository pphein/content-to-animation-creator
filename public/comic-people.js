// The man and the woman of the comic design ("man-v4", "woman-v4"), drawn by hand: turned
// heads, hair in locks, arms with hands, and folds in the clothes. The clothes have the
// colors of the theme. They breathe, look around, blink, talk and show every feeling.
// Coordinates are four times as large as in the other drawings: from -400 to 400.
import { contrast } from './look.js';
import { mix } from './comic.js';
import { TAU, during, faded, smooth, wave, words } from './motion-parts.js';
import { tints } from './motion-figure.js';

const DUSK = '#3A1426'; // shadows go toward this, and lights toward SUN
const SUN = '#FFE9C4';
const EYE = '#FFFDF6';
const LASH = '#24161A';

const paths = new Map();
const P = (d) => { if (!paths.has(d)) paths.set(d, new Path2D(d)); return paths.get(d); };
const paint = (ctx, d, color) => { ctx.fillStyle = color; ctx.fill(P(d)); };
const ink = (ctx, d, color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(P(d)); };
// A shape with parts that stay inside of it: [path, color].
function part(ctx, d, color, inside = []) {
  paint(ctx, d, color);
  if (!inside.length) return;
  ctx.save();
  ctx.clip(P(d));
  for (const [path, fill] of inside) paint(ctx, path, fill);
  ctx.restore();
}
const turned = (ctx, x, y, angle, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.translate(-x, -y); draw(); ctx.restore(); };
const shades = (color) => ({ base: color, dark: mix(color, DUSK, 0.24), deep: mix(color, DUSK, 0.42), light: mix(color, SUN, 0.24) });

// ---- the face ----

// What a feeling does. `brow`: [inner, outer] heights of the left and the right one, down
// is positive. `lid` covers the top of the eye, `low` the bottom of it.
const MOODS = {
  smile: { brow: [[-1, -1], [-7, -5]], lid: 0.15, mouth: 'smile' },
  laugh: { brow: [[-12, -6], [-12, -6]], shut: 1, mouth: 'open' },
  sad: { brow: [[-20, 10], [-20, 10]], lid: 0.26, look: [0, 7], mouth: 'sad' },
  cry: { brow: [[-22, 10], [-22, 10]], shut: -1, mouth: 'wail', tears: true },
  angry: { brow: [[20, -12], [20, -12]], lid: 0.3, look: [0, 1], mouth: 'tight' },
  shout: { brow: [[20, -14], [20, -14]], lid: 0.2, look: [0, 0], mouth: 'shout' },
  surprised: { brow: [[-26, -16], [-26, -16]], lid: 0, look: [0, 0], small: 0.78, mouth: 'round' },
  think: { brow: [[6, 0], [-18, -12]], lid: 0.12, look: [9, -9], mouth: 'aside' },
  confused: { brow: [[-16, 2], [8, 0]], lid: 0.12, look: [5, -3], mouth: 'wave' },
  scared: { brow: [[-28, 4], [-28, 4]], lid: 0, look: [0, 0], small: 0.62, mouth: 'teeth' },
  sleep: { brow: [[2, 4], [2, 4]], shut: -1, mouth: 'tiny' },
  flat: { brow: [[3, 0], [3, 0]], lid: 0.32, mouth: 'line' },
};
MOODS.talk = MOODS.smile;

// Eyes, brows, nose and mouth. `turn` is how far the head is turned, from -1 to 1.
function features(ctx, t, { mood, talking, soft, skin, hair, turn, glasses, gaze }) {
  const m = MOODS[mood] ?? MOODS.smile;
  const blink = !m.shut && t % 4.3 > 4.14;
  const [R, H] = soft ? [25, 28] : [22, 23.5];
  const Y = soft ? -172 : -180;
  const X = [-38 + turn * 7, 39 + turn * 7];
  const wide = [1 - Math.max(0, -turn) * 0.16, 1 - Math.max(0, turn) * 0.16];
  const look = m.look ?? gaze ?? [turn * 8, -4 + 2 * wave(t, 7)];
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const [x, w] = [X[i], R * wide[i]];
    // Warm skin around the eye.
    faded(ctx, 0.5, () => { ctx.fillStyle = skin.dark; ctx.beginPath(); ctx.ellipse(x, Y - 2, w + 6, H + 5, 0, Math.PI, TAU); ctx.fill(); });
    if (m.shut || blink) {
      const up = m.shut === 1 ? 1 : -0.75;
      ctx.strokeStyle = LASH; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - w, Y + 6 * up); ctx.quadraticCurveTo(x, Y - 24 * up, x + w, Y + 6 * up); ctx.stroke();
      if (soft) { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(x + s * w * 0.92, Y + 4 * up); ctx.lineTo(x + s * (w + 9), Y + (up > 0 ? 9 : -3)); ctx.stroke(); }
      continue;
    }
    const lid = m.lid + (soft ? 0 : 0.03);
    const top = Y - H + 2 * H * lid;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(x, Y, w, H, 0, 0, TAU); ctx.clip();
    ctx.beginPath(); ctx.rect(x - 50, top, 100, 100); ctx.clip();
    ctx.fillStyle = EYE; ctx.fillRect(x - 50, Y - 50, 100, 100);
    const size = m.small ?? 1;
    const [ix, iy] = [x + look[0], Y + look[1]];
    const round = (color, dx, dy, r) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(ix + dx, iy + dy, r * size * wide[i], r * size, 0, 0, TAU); ctx.fill(); };
    round('#5A3422', 0, 0, soft ? 16.5 : 14.5); round('#8A5432', 2, 5, soft ? 10 : 8.5); round('#1C1012', 0, 0, soft ? 9.5 : 8.5); round(EYE, -5, -6, soft ? 4.6 : 4);
    // The shadow of the lid.
    ctx.fillStyle = 'rgba(58,20,38,.2)'; ctx.fillRect(x - 50, top, 100, 7);
    ctx.restore();
    // The upper lid is thick in the middle, and has lashes for her.
    const half = w * Math.sqrt(Math.max(0.25, 1 - ((top - Y) / H) ** 2));
    const peak = Math.min(top - 3, Y - H + 2);
    ctx.fillStyle = LASH;
    ctx.beginPath();
    ctx.moveTo(x - s * half, top + 9);
    ctx.quadraticCurveTo(x - s * half * 0.3, peak - 7, x + s * half, top + 5);
    if (soft) { ctx.lineTo(x + s * (half + 13), top - 6); ctx.lineTo(x + s * (half + 3), top + 12); }
    ctx.quadraticCurveTo(x - s * half * 0.1, peak + (soft ? 7 : 6), x - s * half, top + 9);
    ctx.fill();
    ctx.strokeStyle = skin.deep; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x - w * 0.55, Y + H + 3); ctx.quadraticCurveTo(x, Y + H + 7, x + w * 0.55, Y + H + 2); ctx.stroke();
  }
  // Brows: thick at the nose, with a point outside.
  const brow = soft ? 8.5 : 14;
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const [inner, outer] = m.brow[i];
    const lift = -2 * Math.max(0, wave(t, 6.1));
    const [x, y] = [X[i], Y - H - (soft ? 17 : 14) + lift];
    ctx.fillStyle = mix(hair.base, LASH, 0.6);
    ctx.beginPath();
    ctx.moveTo(x - s * 25, y + inner + brow * 0.55);
    ctx.quadraticCurveTo(x - s * 24, y + inner - brow * 0.5, x - s * 14, y + inner * 0.8 - brow * 0.55);
    ctx.quadraticCurveTo(x + s * 10, y + (inner + outer) * 0.35 - brow * 0.9, x + s * 33, y + outer + 7);
    ctx.quadraticCurveTo(x + s * 8, y + (inner + outer) * 0.4 + brow * 0.25, x - s * 25, y + inner + brow * 0.55);
    ctx.fill();
  }
  if (glasses) {
    ctx.strokeStyle = '#1E2A36'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
    for (const i of [0, 1]) { ctx.beginPath(); ctx.roundRect(X[i] - 33 * wide[i], Y - 27, 66 * wide[i], 57, [12, 12, 24, 24]); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(X[0] + 33 * wide[0], Y - 8); ctx.quadraticCurveTo((X[0] + X[1]) / 2, Y - 16, X[1] - 33 * wide[1], Y - 8); ctx.moveTo(X[0] - 33 * wide[0], Y - 12); ctx.lineTo(-92, Y - 6); ctx.moveTo(X[1] + 33 * wide[1], Y - 12); ctx.lineTo(94, Y - 6); ctx.stroke();
  }
  // The nose points to where the head is turned.
  ctx.save();
  ctx.translate(2 + turn * 12, 0);
  ctx.scale(turn < 0 ? -1 : 1, 1);
  if (soft) {
    paint(ctx, 'M-9,-131 C-3,-140 6,-141 12,-134 C16,-128 9,-121 2,-120 C-4,-120 -10,-125 -9,-131 Z', mix(skin.base, '#E0523E', 0.4));
    paint(ctx, 'M-6,-124 Q3,-118 12,-127 Q8,-119 2,-119 Q-4,-119 -6,-124 Z', skin.deep);
    ink(ctx, 'M0,-140 L4,-137', skin.light, 4);
  } else {
    paint(ctx, 'M-3,-186 C2,-166 17,-150 18,-137 C18,-126 4,-122 -6,-124 C-14,-126 -16,-132 -10,-136 C-2,-142 -4,-160 -3,-186 Z', skin.dark);
    paint(ctx, 'M-13,-130 C-4,-124 10,-125 18,-136 C17,-124 6,-119 -3,-120 C-9,-121 -13,-125 -13,-130 Z', skin.deep);
  }
  ctx.restore();
  ctx.save();
  ctx.translate(turn * 9, 0);
  const lips = mix(skin.base, '#C2243A', 0.72);
  const line = soft ? mix(lips, DUSK, 0.5) : mix(skin.deep, DUSK, 0.45);
  const open = (w, h, y, bend) => {
    const d = new Path2D(`M${-w},${y} Q0,${y + bend} ${w},${y - 1} C${w * 0.8},${y + h * 1.25} ${-w * 0.8},${y + h * 1.25} ${-w},${y} Z`);
    if (soft) { ctx.strokeStyle = lips; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.stroke(d); }
    ctx.fillStyle = '#6A1826'; ctx.fill(d);
    ctx.save(); ctx.clip(d);
    ctx.fillStyle = '#DB6A6A'; ctx.beginPath(); ctx.ellipse(2, y + h, w * 0.66, h * 0.38, 0, 0, TAU); ctx.fill();
    if (h > 10) { ctx.fillStyle = EYE; ctx.beginPath(); ctx.moveTo(-w, y - 4); ctx.lineTo(w, y - 4); ctx.lineTo(w * 0.8, y + bend + 5); ctx.quadraticCurveTo(0, y + bend + 8, -w * 0.8, y + bend + 5); ctx.fill(); }
    ctx.restore();
  };
  const M = soft ? -98 : -96;
  if (talking) open(18, 7 + 19 * Math.abs(wave(t, 0.62)) * (0.6 + 0.4 * wave(t, 1.7)), M - 2, 3);
  else switch (m.mouth) {
    case 'open': open(29, 27, M - 8, 5); break;
    case 'wail': open(23, 22, M + 2, -12); break;
    case 'shout': open(26, 24 + 14 * Math.abs(wave(t, 0.5)), M - 6, -5); break;
    case 'round': ctx.fillStyle = '#6A1826'; ctx.beginPath(); ctx.ellipse(0, M + 3, 11, 15, 0, 0, TAU); ctx.fill(); if (soft) { ctx.strokeStyle = lips; ctx.lineWidth = 6; ctx.stroke(); } break;
    case 'teeth': paint(ctx, 'M-26,-88 L-19,-104 Q0,-108 20,-104 L27,-88 Q0,-94 -26,-88 Z', EYE); ink(ctx, 'M-26,-88 L-19,-104 Q0,-108 20,-104 L27,-88 Q0,-94 -26,-88 Z M-8,-106 L-9,-91 M9,-106 L10,-91', line, 3.4); break;
    case 'tiny': ctx.fillStyle = '#6A1826'; ctx.beginPath(); ctx.ellipse(2, M + 1, 8, 5 + 3 * wave(t, 2.6), 0, 0, TAU); ctx.fill(); break;
    case 'sad': ink(ctx, 'M-20,-88 Q2,-106 23,-87', line, soft ? 6 : 5); break;
    case 'tight': ink(ctx, 'M-24,-90 Q-2,-106 25,-92', line, 6.5); break;
    case 'aside': ink(ctx, 'M-16,-92 Q8,-91 24,-102', line, 5.4); break;
    case 'wave': ink(ctx, 'M-24,-94 Q-13,-105 -3,-95 Q9,-86 24,-99', line, 5.4); break;
    case 'line': ink(ctx, 'M-22,-94 L22,-96', line, 5.4); break;
    default:
      if (!soft) { ink(ctx, 'M-26,-99 Q4,-84 30,-104', line, 5); ink(ctx, 'M-7,-80 Q3,-77 12,-81', skin.dark, 4.5); break; }
      paint(ctx, 'M-29,-106 C-18,-105 -9,-109 -3,-108 Q1,-105 6,-108 C13,-110 21,-106 32,-109 C23,-90 12,-81 2,-81 C-10,-81 -21,-91 -29,-106 Z', lips);
      paint(ctx, 'M-32,-109 C-16,-100 -6,-98 1,-96 C9,-98 19,-101 35,-112 C22,-95 10,-91 1,-91 C-10,-91 -21,-96 -32,-109 Z', line);
      ink(ctx, 'M-4,-87 Q3,-85 9,-88', mix(lips, SUN, 0.45), 3.6);
  }
  ctx.restore();
  if (m.tears) for (const i of [0, 1]) for (const k of [0, 0.5]) { const p = (t / 1.3 + k) % 1; faded(ctx, 1 - p * p, () => { ctx.fillStyle = '#7CC4E8'; ctx.beginPath(); ctx.ellipse(X[i] + (i ? 8 : -8), Y + 18 + 74 * p, 8, 12, 0, 0, TAU); ctx.fill(); }); }
}

// ---- the man ----

const M_TORSO = 'M-66,2 C-104,18 -160,24 -186,70 C-204,116 -200,220 -196,300 L-188,402 L190,402 L198,300 C202,220 206,114 188,68 C162,24 106,18 68,0 L4,118 Z';
const M_FACE = 'M-84,-300 C-90,-250 -90,-196 -83,-150 L-76,-112 L-44,-68 Q-34,-56 -16,-53 L20,-53 Q38,-56 48,-68 L78,-112 L85,-150 C92,-196 92,-250 86,-300 Z';
function manBody(ctx, t, c, k, shirt, breath) {
  const { skin } = k;
  const tee = shades(contrast(shirt.base, '#FFFFFF') < 1.4 ? c.accent : '#FBF7EE');
  // The neck, with the shadow of the chin.
  part(ctx, 'M-43,-112 C-41,-60 -44,-22 -72,6 L4,96 L76,4 C46,-24 43,-60 44,-112 Z', skin.base, [
    ['M-50,-92 L-16,-44 Q14,-32 50,-84 L50,-8 C34,-22 8,-20 -10,-32 C-26,-42 -40,-52 -50,-60 Z', skin.dark], ['M24,-40 L50,-90 L80,4 L20,80 Z', skin.dark],
  ]);
  ink(ctx, 'M-30,20 Q-14,30 -4,44 M36,18 Q22,28 14,44', skin.dark, 4);
  // A t-shirt, and an open shirt over it.
  part(ctx, 'M-74,10 C-50,56 58,58 80,8 L120,402 L-110,402 Z', tee.base, [['M20,40 L90,10 L120,402 L46,402 C60,260 40,140 20,40 Z', tee.dark], ['M-60,230 L30,262 L-50,250 Z', tee.dark], ['M-40,120 L20,150 L-30,136 Z', tee.dark]]);
  ink(ctx, 'M-72,14 C-46,62 56,62 78,12', tee.dark, 7);
  for (const [d, inside] of [
    ['M-70,-2 C-106,16 -160,24 -186,70 C-206,120 -200,220 -196,300 L-190,402 L-62,402 C-48,290 -56,150 -88,30 Z', [['M-196,120 C-168,150 -150,220 -152,300 L-160,402 L-220,402 L-220,120 Z', shirt.dark], ['M-150,112 L-96,186 L-122,190 L-160,150 Z', shirt.dark], ['M-84,60 C-54,170 -52,290 -66,402 L-46,402 L-40,60 Z', shirt.dark], ['M-120,60 L-150,70 L-168,104 L-140,86 Z', shirt.light]]],
    ['M72,-4 C108,16 162,24 188,68 C208,118 202,220 198,300 L192,402 L74,402 C62,290 66,150 92,28 Z', [['M206,90 C160,130 140,220 146,300 L150,402 L230,402 L230,90 Z', shirt.dark], ['M160,100 L104,190 L132,196 L178,150 Z', shirt.deep], ['M88,60 C64,170 66,290 80,402 L62,402 L52,60 Z', shirt.dark]]],
  ]) part(ctx, d, shirt.base, inside);
  // The collar.
  part(ctx, 'M-58,-26 C-78,-12 -88,2 -96,20 L-108,72 L-70,58 L-50,92 C-52,52 -58,30 -46,2 Z', shirt.light, [['M-108,72 L-70,58 L-50,92 L-50,60 L-72,44 L-104,58 Z', shirt.base]]);
  part(ctx, 'M60,-28 C82,-12 92,0 100,18 L114,70 L76,58 L56,92 C58,52 62,28 50,0 Z', shirt.light, [['M60,-28 L78,10 L70,60 L56,92 L120,80 L110,0 Z', shirt.base]]);
}
function manArms(ctx, t, k, shirt) {
  const { skin } = k;
  const tap = Math.max(0, wave(t, 1.1)) * (t % 6 < 2.2 ? 1 : 0); // fingers that tap
  // His left arm goes behind the other one, with the hand on the sleeve.
  part(ctx, 'M-184,74 C-222,146 -238,236 -226,306 C-216,344 -168,350 -128,326 L-92,250 L-112,140 Z', shirt.base, [['M-230,200 C-214,260 -190,300 -110,310 L-110,360 L-240,360 Z', shirt.dark], ['M-150,130 L-128,220 L-168,196 Z', shirt.dark], ['M-196,120 L-216,190 L-204,186 L-180,130 Z', shirt.light]]);
  part(ctx, 'M168,338 L176,262 C84,264 -10,238 -92,196 L-122,236 C-50,280 60,330 168,338 Z', skin.base, [['M-60,262 C20,286 90,306 170,306 L170,350 L0,330 Z', skin.dark]]);
  const fingers = [[-92, 210, -166, 168], [-96, 218, -178, 190], [-100, 228, -178, 212], [-104, 238, -166, 232]];
  paint(ctx, 'M-70,204 C-90,186 -112,186 -124,196 L-134,226 C-124,246 -104,252 -84,248 Z', skin.base);
  fingers.forEach(([x, y, X, Y], i) => { const lift = (i === 1 || i === 0) ? tap * (7 - i * 3) : 0; ink(ctx, `M${x},${y} Q${(x + X) / 2},${(y + Y) / 2 - 8 - lift} ${X},${Y - Math.round(lift)}`, skin.base, 17); });
  ink(ctx, 'M-108,205 L-164,180 M-112,220 L-170,202 M-114,234 L-164,223', skin.dark, 3);
  ink(ctx, 'M-92,200 Q-112,166 -132,160', skin.base, 16);
  // His right arm in front of it.
  part(ctx, 'M-160,344 L-148,262 C-60,238 40,226 104,206 C136,196 160,214 150,238 C132,266 40,296 -40,314 Z', skin.base, [['M-160,344 L-154,314 C-60,296 60,270 150,226 L160,260 L0,340 Z', skin.dark]]);
  ink(ctx, 'M-60,276 Q-30,272 -10,264', skin.dark, 3.4);
  // The other sleeve is over the hand.
  part(ctx, 'M186,72 C224,146 242,236 230,306 C220,346 172,350 134,328 C112,300 100,262 104,214 L118,140 Z', shirt.base, [['M176,90 C196,170 196,260 150,344 L250,350 L250,100 Z', shirt.dark], ['M112,196 C150,214 176,212 196,198 L176,240 C150,246 124,238 104,230 Z', shirt.deep], ['M132,262 L190,280 L150,292 Z', shirt.dark]]);
  // Sleeves that are rolled up.
  part(ctx, 'M-226,296 C-222,262 -186,244 -146,250 C-132,274 -132,306 -146,336 C-176,356 -226,350 -226,296 Z', shirt.light, [['M-226,310 C-200,330 -170,330 -138,312 L-140,360 L-230,360 Z', shirt.base], ['M-160,250 C-148,276 -148,310 -158,340 L-130,340 L-130,250 Z', shirt.dark]]);
  part(ctx, 'M230,298 C226,262 200,246 164,252 C150,276 150,310 160,340 C188,356 232,350 230,298 Z', shirt.light, [['M230,300 C206,326 186,328 156,318 L160,360 L236,360 Z', shirt.base], ['M206,256 L236,300 L210,350 L196,350 C210,320 210,290 206,256 Z', shirt.dark]]);
}
function manHead(ctx, t, k, look) {
  const { skin, hair } = k;
  const { turn } = look;
  const w = wave(t, 3.6) * 3;
  for (const [d, inner] of [['M-78,-204 C-102,-220 -114,-196 -108,-170 C-104,-146 -90,-134 -74,-142 Z', 'M-86,-190 C-100,-196 -104,-180 -98,-164 L-86,-156 Z'], ['M82,-204 C106,-220 118,-196 112,-170 C108,-146 94,-134 78,-142 Z', 'M90,-190 C104,-196 108,-180 102,-164 L90,-156 Z']]) { ctx.save(); ctx.translate(-turn * 4, 0); paint(ctx, d, skin.base); paint(ctx, inner, skin.dark); ctx.restore(); }
  part(ctx, M_FACE, skin.base, [
    ['M52,-300 L66,-214 L56,-172 L70,-138 L44,-104 L52,-76 L20,-40 L110,-40 L110,-300 Z', skin.dark],
    ['M-96,-262 C-60,-236 -20,-240 20,-256 C50,-262 70,-250 96,-226 L96,-310 L-96,-310 Z', skin.dark],
    ['M-80,-140 L-60,-152 L-40,-140 L-62,-112 Z', mix(skin.base, '#E0523E', 0.16)],
    ['M-70,-206 L-52,-214 L-64,-190 Z', skin.light],
  ]);
  features(ctx, t, look);
  // The hair: one shape, then dark and light locks, then loose ones.
  part(ctx, `M-90,-176 C-104,-206 -110,-240 -104,-276 C-118,-280 -130,-292 -${134 - w},-310 C-120,-304 -110,-304 -102,-308 C-104,-352 -66,-386 -18,-388 C-26,-394 -30,-398 -${30 - w},-406 C-10,-394 8,-394 26,-392 C76,-388 104,-364 110,-332 C122,-332 132,-338 ${140 + w},-348 C140,-326 130,-308 116,-300 C122,-262 112,-216 96,-176 C92,-200 92,-218 86,-236 C80,-256 66,-268 48,-272 C22,-254 -26,-250 -58,-270 C-74,-256 -80,-238 -82,-222 C-83,-204 -86,-190 -90,-176 Z`, hair.base, [
    ['M-110,-300 C-70,-262 -10,-262 40,-292 C70,-300 96,-280 120,-250 L120,-170 L-120,-170 Z', hair.dark],
    ['M-74,-282 C-40,-262 6,-262 46,-284 L48,-262 L-60,-256 Z', hair.deep],
    ['M-98,-306 C-72,-356 0,-378 74,-356 C22,-352 -34,-332 -62,-286 Z', hair.light],
    ['M-26,-280 C0,-322 58,-338 112,-314 C66,-314 28,-300 6,-272 Z', hair.light],
    ['M-46,-276 C-20,-318 34,-344 92,-342 C44,-330 4,-306 -18,-270 Z', hair.dark],
    ['M96,-300 L118,-300 L100,-190 L90,-230 Z', hair.deep],
  ]);
  ink(ctx, 'M-84,-316 Q-50,-362 20,-374 M-52,-292 Q-10,-346 60,-352 M4,-280 Q40,-312 96,-314', hair.deep, 2.6);
  ink(ctx, `M-60,-376 Q-86,-396 -${98 - w},-378 M40,-390 Q74,-408 ${96 + w},-384 M-100,-290 Q-120,-270 -${116 - w},-250 M108,-318 Q128,-300 ${122 + w},-272`, hair.base, 4);
}

// ---- the woman ----

const W_FACE = 'M-82,-300 C-92,-240 -90,-186 -74,-146 C-60,-112 -34,-82 -12,-66 Q3,-56 18,-66 C42,-84 66,-112 78,-146 C92,-186 94,-240 84,-300 Z';
function womanBack(ctx, t, { hair }) {
  const w = wave(t, 3.8) * 5;
  part(ctx, `M-60,-374 C-122,-362 -146,-292 -138,-222 C-134,-172 -166,-140 -178,-86 C-186,-40 -166,-6 -132,-10 C-138,14 -118,26 -${98 - w},16 C-72,8 -58,-14 -54,-40 Q0,-92 62,-40 C66,-12 88,12 ${112 + w},8 C128,20 148,8 142,-12 C174,-12 190,-50 180,-92 C168,-138 136,-172 140,-226 C144,-302 114,-366 58,-380 C20,-394 -30,-392 -60,-374 Z`, hair.dark, [
    ['M-138,-222 C-134,-172 -166,-140 -178,-86 C-184,-50 -170,-20 -150,-12 C-156,-70 -120,-110 -112,-170 Z', hair.base], ['M140,-226 C136,-172 168,-138 180,-92 C188,-56 176,-22 156,-14 C158,-76 122,-116 114,-176 Z', hair.base],
    ['M-60,-200 L-54,-40 L-84,8 C-110,-40 -84,-110 -92,-200 Z', hair.deep], ['M62,-200 L62,-40 L94,6 C116,-44 88,-110 94,-200 Z', hair.deep],
  ]);
  ink(ctx, `M-150,-130 Q-176,-70 -140,-14 M-130,-120 Q-146,-60 -112,8 M152,-134 Q178,-74 146,-16 M132,-124 Q148,-64 118,4`, hair.light, 4);
  ink(ctx, `M-168,-110 Q-200,-60 -${176 - w},-14 M172,-116 Q204,-66 ${180 + w},-20`, hair.base, 3.6);
}
function womanBody(ctx, t, c, k, top, second) {
  const { skin } = k;
  part(ctx, 'M-28,-100 C-26,-48 -32,-4 -84,30 L-110,52 C-60,112 64,112 112,50 L86,28 C34,-6 28,-48 30,-100 Z', skin.base, [
    ['M-34,-84 L-8,-50 Q12,-42 34,-76 L34,10 C20,-10 4,-30 -12,-40 C-24,-48 -30,-54 -34,-58 Z', skin.dark], ['M34,0 L112,50 L60,110 L30,70 Z', skin.dark],
  ]);
  ink(ctx, 'M-62,46 Q-36,46 -14,60 M66,44 Q40,46 20,60', skin.dark, 4);
  // A skirt or trousers at the waist, and the top.
  paint(ctx, 'M-104,330 C-116,356 -122,380 -124,402 L126,402 C124,380 118,356 106,330 Z', second.deep);
  part(ctx, 'M-94,34 C-122,42 -140,58 -146,96 C-148,150 -122,214 -108,290 L-108,352 Q0,372 110,352 L110,290 C124,214 150,150 148,94 C142,56 124,40 96,32 C56,92 -52,92 -94,34 Z', top.base, [
    ['M150,60 C108,110 84,200 88,300 L96,380 L160,380 L170,60 Z', top.dark], ['M-140,130 L-86,196 L-110,214 L-150,180 Z', top.dark], ['M-110,312 L-20,330 L110,306 L110,372 L-110,372 Z', top.dark],
    ['M-94,34 C-52,92 56,92 96,32 L104,46 C60,112 -58,112 -104,46 Z', top.light], ['M-128,74 L-138,120 L-122,110 L-110,72 Z', top.light],
  ]);
}
function womanArms(ctx, t, k, top, book) {
  const { skin } = k;
  const tap = Math.max(0, wave(t, 0.9)) * (t % 7 > 4.4 ? 1 : 0);
  // She holds a notebook in front of her.
  turned(ctx, 0, 240, -0.1 + wave(t, 3.4) * 0.008, () => {
    part(ctx, 'M-74,146 Q-74,138 -66,138 L78,138 Q86,138 86,146 L86,332 Q86,340 78,340 L-66,340 Q-74,340 -74,332 Z', book.base, [['M40,130 L90,130 L90,350 L-10,350 Z', book.dark], ['M-74,130 L-56,130 L-56,350 L-74,350 Z', book.deep]]);
    paint(ctx, 'M-34,176 L54,176 L54,206 L-34,206 Z', book.light);
    ink(ctx, 'M-22,186 L42,186 M-22,196 L20,196', book.deep, 4);
    paint(ctx, 'M66,138 L78,138 L78,340 L66,340 Z', book.deep);
  });
  // Her right arm is below it.
  part(ctx, 'M-160,236 C-172,296 -150,330 -110,326 C-60,318 -14,306 28,296 L22,254 C-24,262 -70,268 -106,262 L-104,226 Z', skin.base, [['M-170,296 C-120,316 -40,296 34,276 L34,320 L-120,344 Z', skin.dark]]);
  [[18, 264, 78, 246], [20, 274, 86, 262], [20, 284, 82, 279], [18, 292, 70, 293]].forEach(([x, y, X, Y]) => ink(ctx, `M${x},${y} Q${(x + X) / 2},${(y + Y) / 2 - 3} ${X},${Y}`, skin.base, 13.5));
  paint(ctx, 'M10,256 C24,250 40,252 46,262 L44,292 C34,300 18,300 8,296 Z', skin.base);
  ink(ctx, 'M42,266 L78,256 M42,277 L80,271 M42,287 L74,286', skin.dark, 2.8);
  part(ctx, 'M-140,74 C-164,130 -178,196 -170,262 C-150,276 -120,276 -98,264 C-100,210 -98,170 -100,126 Z', top.base, [['M-176,210 C-150,236 -124,236 -96,220 L-96,280 L-180,280 Z', top.dark], ['M-132,120 L-110,190 L-134,176 Z', top.dark], ['M-150,116 L-168,190 L-156,186 L-138,122 Z', top.light], ['M-174,252 Q-134,270 -96,252 L-96,280 L-176,280 Z', top.light]]);
  // Her left arm is in front, with the hand on the notebook.
  part(ctx, 'M170,240 C178,300 150,330 120,308 L42,204 C36,186 52,170 68,180 L116,232 Z', skin.base, [['M176,270 C150,310 130,290 60,204 L40,210 L120,330 L190,320 Z', skin.dark]]);
  paint(ctx, 'M74,186 C60,166 40,158 26,166 C14,176 18,200 34,212 C50,218 66,210 74,186 Z', skin.base);
  [[36, 172, -18, 158], [30, 184, -30, 176], [32, 196, -26, 195], [38, 206, -10, 211]].forEach(([x, y, X, Y], i) => ink(ctx, `M${x},${y} Q${(x + X) / 2},${(y + Y) / 2 - 6 - (i === 1 ? tap * 9 : 0)} ${X},${Y - (i === 1 ? tap * 7 : 0)}`, skin.base, 13.5));
  ink(ctx, 'M22,178 L-20,168 M20,190 L-24,186 M24,202 L-14,203', skin.dark, 2.8);
  ink(ctx, 'M56,172 Q46,148 30,142', skin.base, 13.5);
  part(ctx, 'M142,72 C166,130 180,196 174,264 C154,278 124,276 102,264 C104,210 100,170 102,126 Z', top.base, [['M150,80 C152,150 140,220 130,280 L190,280 L190,80 Z', top.dark], ['M108,140 L128,200 L108,214 Z', top.deep], ['M98,252 Q138,270 178,252 L178,282 L98,282 Z', top.light], ['M146,262 L180,250 L180,282 L146,282 Z', top.base]]);
}
function womanHead(ctx, t, c, k, look) {
  const { skin, hair } = k;
  const { turn } = look;
  const w = wave(t, 3.2) * 4;
  ctx.save(); ctx.translate(-turn * 4, 0);
  paint(ctx, 'M80,-194 C102,-206 110,-184 104,-162 C100,-142 88,-132 74,-138 Z', skin.base); paint(ctx, 'M86,-182 C98,-186 100,-172 94,-158 L84,-152 Z', skin.dark);
  ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.arc(94 + wave(t, 1.9), -126, 9, 0, TAU); ctx.fill();
  ctx.restore();
  part(ctx, W_FACE, skin.base, [
    ['M58,-310 L70,-216 L62,-176 L70,-142 L40,-104 L18,-50 L110,-50 L110,-310 Z', skin.dark],
    ['M-96,-150 C-80,-200 -74,-236 -30,-262 C6,-282 30,-300 44,-318 C54,-290 76,-262 96,-240 L96,-330 L-100,-330 Z', skin.dark],
    ['M-66,-196 L-48,-206 L-62,-180 Z', skin.light],
  ]);
  ctx.save();
  ctx.clip(P(W_FACE));
  for (const x of [-54, 60]) faded(ctx, 0.3, () => { ctx.fillStyle = '#E8485A'; ctx.beginPath(); ctx.ellipse(x + turn * 6, -130, 21, 13, 0, 0, TAU); ctx.fill(); });
  ctx.restore();
  features(ctx, t, look);
  part(ctx, `M30,-376 C-44,-406 -126,-376 -140,-292 C-148,-236 -140,-186 -${114 - w},-134 C-104,-170 -104,-204 -86,-234 C-44,-248 18,-278 44,-336 Z`, hair.base, [
    ['M-150,-240 C-120,-240 -60,-262 20,-330 L60,-340 L30,-250 L-120,-120 L-150,-130 Z', hair.dark], ['M20,-368 C-50,-380 -112,-344 -126,-280 C-90,-336 -40,-350 30,-352 Z', hair.light], ['M-128,-262 C-96,-300 -40,-312 24,-344 C-20,-296 -76,-280 -122,-226 Z', hair.light], ['M-92,-226 C-50,-246 4,-272 36,-324 L48,-330 C26,-270 -40,-240 -92,-222 Z', hair.deep],
  ]);
  part(ctx, `M30,-376 C86,-398 136,-356 142,-288 C146,-240 138,-206 ${112 + w},-168 C112,-206 106,-240 90,-262 C68,-286 50,-308 44,-336 Z`, hair.base, [['M44,-336 C56,-300 84,-276 100,-240 L112,-160 L150,-200 L120,-300 Z', hair.dark], ['M44,-362 C92,-370 122,-336 128,-280 C110,-326 84,-344 48,-346 Z', hair.light]]);
  ink(ctx, 'M22,-362 Q-70,-366 -118,-272 M30,-346 Q-40,-318 -112,-240 M52,-352 Q104,-340 122,-256', hair.deep, 2.6);
  ink(ctx, `M10,-386 Q60,-412 ${104 + w},-376 M-96,-352 Q-150,-330 -${152 - w},-262 M-112,-150 Q-130,-116 -${116 - w},-84 M-90,-232 Q-104,-190 -${92 - w},-152`, hair.base, 3.8);
}

// ---- what they do ----

// These have arms and things of their own. The other actions tell where the hands are: see `holding`.
export const COMIC_DEEDS = ['typing', 'calling', 'pointing', 'drinking'];

// A round-ended piece of an arm, thicker or thinner toward `b`.
function capsule(path, [ax, ay], [bx, by], ra, rb) {
  const angle = Math.atan2(by - ay, bx - ax);
  path.moveTo(ax + Math.cos(angle + Math.PI / 2) * ra, ay + Math.sin(angle + Math.PI / 2) * ra);
  path.arc(ax, ay, ra, angle + Math.PI / 2, angle + Math.PI * 1.5);
  path.arc(bx, by, rb, angle - Math.PI / 2, angle + Math.PI / 2);
  path.closePath();
}
// A shape with its shadow on the right and below.
function shaded(ctx, path, color, by) {
  ctx.fillStyle = color.dark; ctx.fill(path);
  ctx.save(); ctx.clip(path); ctx.translate(-by, -by * 0.8); ctx.fillStyle = color.base; ctx.fill(path); ctx.restore();
}
const between = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
// An arm from the shoulder to the wrist. His sleeves are rolled up below the elbow, hers end above it.
function limb(ctx, shoulder, elbow, wrist, soft, skin, cloth) {
  const [R, E, F, W] = soft ? [37, 33, 27, 19] : [48, 43, 35, 24];
  const arm = new Path2D();
  capsule(arm, elbow, wrist, F, W);
  if (soft) capsule(arm, between(shoulder, elbow, 0.6), elbow, F + 1, F);
  shaded(ctx, arm, skin, 12);
  const end = soft ? between(shoulder, elbow, 0.72) : between(elbow, wrist, 0.16);
  const before = soft ? shoulder : elbow;
  const sleeve = new Path2D();
  if (soft) capsule(sleeve, shoulder, end, R, E + 2);
  else { capsule(sleeve, shoulder, elbow, R, E); capsule(sleeve, elbow, end, E, E); }
  // The cuff is cut straight.
  const angle = Math.atan2(end[1] - before[1], end[0] - before[0]);
  const wide = E + (soft ? 3 : 4);
  const cut = new Path2D(); // everything up to the end of the sleeve
  const at = (along, across) => [end[0] + Math.cos(angle) * along - Math.sin(angle) * across, end[1] + Math.sin(angle) * along + Math.cos(angle) * across];
  const quad = (path, from, to, w) => { [[from, -w], [to, -w], [to, w], [from, w]].forEach(([a, b], i) => (i ? path.lineTo(...at(a, b)) : path.moveTo(...at(a, b)))); path.closePath(); };
  const long = soft ? 14 : 20;
  if (soft) { quad(cut, -400, long, 400); ctx.save(); ctx.clip(cut); shaded(ctx, sleeve, cloth, 14); ctx.restore(); } else shaded(ctx, sleeve, cloth, 16);
  const cuff = new Path2D();
  const [a, b] = [soft ? -4 : -8, soft ? 14 : 40];
  cuff.moveTo(...at(a, -wide)); cuff.quadraticCurveTo(...at(a + 9, 0), ...at(a, wide)); cuff.lineTo(...at(b, wide - 3)); cuff.quadraticCurveTo(...at(b + 9, 0), ...at(b, 3 - wide)); cuff.closePath();
  ctx.fillStyle = cloth.light; ctx.fill(cuff);
  ctx.save(); ctx.clip(cuff); ctx.translate(wide * 0.95, wide * 0.55); ctx.fillStyle = cloth.base; ctx.fill(cuff); ctx.restore();
}
const placed = (ctx, [x, y], angle, side, draw) => { ctx.save(); ctx.translate(x, y); ctx.scale(side, 1); ctx.rotate(angle); draw(); ctx.restore(); };
const fingers = (ctx, list, skin, width) => { for (const d of list) ink(ctx, d, skin.base, width); };

// Hands start at the wrist and go up. `side` 1 is on the right of the picture.
function phoneHand(ctx, wrist, angle, soft, skin) {
  placed(ctx, wrist, angle, 1, () => {
    const s = soft ? 0.86 : 1;
    ctx.scale(s, s);
    part(ctx, 'M-24,10 C-36,-18 -38,-52 -26,-76 L30,-72 C46,-46 38,-14 25,10 Z', skin.base, [['M8,14 C22,-20 22,-50 12,-80 L60,-80 L60,14 Z', skin.dark]]);
    part(ctx, 'M-32,-172 Q-32,-182 -22,-182 L6,-182 Q16,-182 16,-172 L16,-34 Q16,-24 6,-24 L-22,-24 Q-32,-24 -32,-34 Z', '#27313F', [['M4,-190 L30,-190 L30,-20 L4,-20 Z', '#18202B']]);
    ctx.fillStyle = '#8FA0B8'; ctx.beginPath(); ctx.arc(-18, -166, 6, 0, TAU); ctx.arc(-18, -148, 6, 0, TAU); ctx.fill();
    fingers(ctx, ['M32,-34 Q12,-48 -16,-42', 'M36,-54 Q14,-68 -18,-62', 'M35,-74 Q14,-88 -16,-82', 'M30,-92 Q12,-106 -10,-101'], skin, 17);
    ink(ctx, 'M28,-46 Q8,-58 -14,-52 M30,-66 Q8,-78 -14,-72 M28,-85 Q8,-97 -10,-92', skin.dark, 3);
    ink(ctx, 'M-24,-14 Q-40,-36 -38,-62', skin.base, 16);
  });
}
function pointingHand(ctx, wrist, angle, side, soft, skin) {
  placed(ctx, wrist, angle, side, () => {
    const s = soft ? 0.86 : 1;
    ctx.scale(s, s);
    ink(ctx, 'M-19,-70 Q-24,-112 -21,-152', skin.base, 19);
    ink(ctx, 'M-14,-96 Q-15,-120 -13,-146', skin.dark, 3);
    part(ctx, 'M-24,10 C-38,-18 -40,-52 -30,-82 C-10,-94 20,-92 36,-76 C44,-46 38,-14 25,10 Z', skin.base, [['M10,14 C24,-20 26,-50 18,-92 L60,-90 L60,14 Z', skin.dark]]);
    fingers(ctx, ['M0,-80 Q4,-62 -2,-46', 'M17,-78 Q22,-62 15,-44', 'M32,-70 Q36,-56 29,-42'], skin, 17);
    ink(ctx, 'M9,-82 Q13,-62 7,-44 M25,-76 Q30,-60 23,-42', skin.dark, 3);
    ink(ctx, 'M-26,-18 Q-24,-44 6,-44', skin.base, 16); ink(ctx, 'M-14,-32 Q-6,-36 8,-35', skin.dark, 3);
  });
}
// The fist on the hip, with the elbow out.
function hip(ctx, soft, side, k, cloth) {
  const [S, E, W] = soft ? [116, 206, 104] : [150, 254, 172];
  const [shoulder, elbow, wrist] = [[side * S, 104], [side * E, 236], [side * W, soft ? 306 : 322]];
  limb(ctx, shoulder, elbow, wrist, soft, k.skin, cloth);
  placed(ctx, wrist, 0, side, () => { const s = soft ? 0.82 : 1; ctx.scale(s, s); fingers(ctx, ['M4,-14 Q-22,-8 -40,4', 'M4,0 Q-22,8 -42,20', 'M4,12 Q-18,22 -36,35'], k.skin, 17); ink(ctx, 'M0,-5 Q-20,1 -38,12 M0,9 Q-18,16 -36,28', k.skin.dark, 3); });
}
function laptop(ctx, t, c, soft) {
  const w = soft ? 146 : 172;
  const lid = shades(c.tones.gray ?? c.dim);
  part(ctx, `M${-w},182 Q${-w},168 ${14 - w},168 L${w - 14},168 Q${w},168 ${w},182 L${w + 10},352 L${-w - 10},352 Z`, lid.base, [[`M${w * 0.35},160 L${w + 30},160 L${w + 30},360 L${-w * 0.2},360 Z`, lid.dark], [`M${-w + 16},186 L${-w * 0.3},186 L${-w * 0.62},300 L${-w + 8},300 Z`, lid.light]]);
  ctx.fillStyle = EYE; ctx.beginPath(); ctx.arc(0, 262, 20, 0, TAU); ctx.fill();
  part(ctx, `M${-w - 62},350 L${w + 62},350 Q${w + 66},384 ${w + 40},386 L${-w - 40},386 Q${-w - 66},384 ${-w - 62},350 Z`, lid.light, [[`M${-w - 80},370 L${w + 80},366 L${w + 80},400 L${-w - 80},400 Z`, lid.deep]]);
}
function cup(ctx, [x, y], angle, color, t, steam) {
  placed(ctx, [x, y], angle, 1, () => {
    if (steam > 0) faded(ctx, steam * 0.6, () => { for (const q of [-18, 16]) { const w = wave(t, 1.8, q * 0.02) * 8; ink2(ctx, [q, -56, q + 14 + w, -78, q - 14 + w, -98, q + w, -122], '#FFFFFF', 8); } });
    ctx.strokeStyle = color.dark; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(50, -6, 22, 20, 0, 0, TAU); ctx.stroke();
    part(ctx, 'M-52,-42 L52,-42 C52,10 36,40 20,44 L-20,44 C-36,40 -52,10 -52,-42 Z', color.base, [['M14,-50 L60,-50 L60,50 L-10,50 C16,26 20,-10 14,-50 Z', color.dark], ['M-42,-34 L-30,-34 C-30,-8 -26,10 -18,28 C-34,14 -42,-8 -42,-34 Z', color.light]]);
    ctx.fillStyle = color.light; ctx.beginPath(); ctx.ellipse(0, -42, 52, 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#9A5B2E'; ctx.beginPath(); ctx.ellipse(0, -41, 43, 6.5, 0, 0, TAU); ctx.fill();
  });
}
const ink2 = (ctx, [x, y, ...b], color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(...b); ctx.stroke(); };

// How far the cup is up, from 0 to 1.
const sip = (t) => during(t % 5, 1.2, 3.6, 0.7);

// The arms and things of an action: `back` is behind the head, `front` before it.
const DOING = {
  typing: {
    back(ctx, t, c, k, cloth, second, soft) {
      for (const s of [-1, 1]) limb(ctx, [s * (soft ? 116 : 150), 104], [s * (soft ? 172 : 216), 268], [s * (soft ? 104 : 126), 330 - 12 * Math.max(0, wave(t, 0.42, s * 0.25))], soft, k.skin, cloth);
      laptop(ctx, t, c, soft);
    },
  },
  calling: {
    back(ctx, t, c, k, cloth, second, soft) { hip(ctx, soft, -1, k, cloth); },
    front(ctx, t, c, k, cloth, second, soft, talking) {
      const wrist = soft ? [132, -66] : [140, -62];
      limb(ctx, [soft ? 116 : 150, 104], [soft ? 204 : 246, 196], wrist, soft, k.skin, cloth);
      phoneHand(ctx, wrist, -0.16, soft, k.skin);
      for (let i = 0; i < 3; i++) faded(ctx, talking ? 0.12 : 0.25 + 0.75 * Math.max(0, wave(t, 1.2, -i * 0.18)), () => { ctx.strokeStyle = c.tones.green; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(150, -196, 46 + i * 36, -0.75, 0.35); ctx.stroke(); });
    },
  },
  pointing: {
    back(ctx, t, c, k, cloth, second, soft) { hip(ctx, soft, soft ? 1 : -1, k, cloth); },
    front(ctx, t, c, k, cloth, second, soft) {
      const side = soft ? -1 : 1;
      const jab = 14 * Math.max(0, wave(t, 1.3)) * smooth(t / 0.5);
      const wrist = [side * ((soft ? 262 : 304) + jab * 0.3), 6 - jab];
      limb(ctx, [side * (soft ? 116 : 150), 104], [side * (soft ? 214 : 260), 200], wrist, soft, k.skin, cloth);
      pointingHand(ctx, wrist, 0.2, side, soft, k.skin);
    },
  },
  drinking: {
    back(ctx, t, c, k, cloth, second, soft) {
      // The other hand holds the saucer.
      const wrist = [soft ? -84 : -100, 268];
      limb(ctx, [soft ? -116 : -150, 104], [soft ? -176 : -220, 262], wrist, soft, k.skin, cloth);
      paint(ctx, 'M-104,250 C-70,238 -30,234 6,240 L10,262 C-30,280 -70,288 -100,290 Z', k.skin.base);
      ink(ctx, 'M-60,262 Q-10,262 34,248 M-56,276 Q-14,276 24,262', k.skin.base, 16);
      const plate = shades(EYE);
      ctx.fillStyle = plate.dark; ctx.beginPath(); ctx.ellipse(4, 236, 92, 17, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = plate.base; ctx.beginPath(); ctx.ellipse(4, 230, 92, 16, 0, 0, TAU); ctx.fill();
      ink(ctx, 'M-96,256 Q-88,228 -58,226', k.skin.base, 16);
    },
    front(ctx, t, c, k, cloth, second, soft) {
      const up = sip(t);
      const at = [4 + 6 * up, 184 - (soft ? 262 : 258) * up];
      const turn = -0.3 * up;
      const wrist = [at[0] + 104 - 8 * up, at[1] + 22 + 14 * up];
      limb(ctx, [soft ? 116 : 150, 104], [(soft ? 176 : 220) + 22 * up, 264 - 56 * up], wrist, soft, k.skin, cloth);
      const s = soft ? 0.88 : 1;
      placed(ctx, at, turn, 1, () => { part(ctx, 'M112,46 C90,48 70,34 68,12 C66,-10 78,-26 96,-26 C114,-22 124,2 122,28 Z', k.skin.base, [['M112,50 C104,30 104,4 108,-26 L140,-20 L140,50 Z', k.skin.dark]]); });
      cup(ctx, at, turn, second, t, 1 - up);
      placed(ctx, at, turn, 1, () => { fingers(ctx, ['M88,-16 Q70,-32 48,-30', 'M86,2 Q70,-8 56,-6', 'M86,17 Q72,10 58,12', 'M88,31 Q78,28 64,32'], k.skin, 15 * s + 1); ink(ctx, 'M80,-6 Q68,-16 54,-17 M80,10 Q70,3 58,4 M82,25 Q74,20 62,23', k.skin.dark, 2.8); });
    },
  },
};

// ---- arms for every other action ----

// The elbow of an arm to `wrist`. It goes out and down, and slowly from one side of the arm
// to the other. An arm that is too short or too long for its two parts is seen at an angle.
function elbowOf([sx, sy], [wx, wy], side, soft) {
  const [dx, dy] = [wx - sx, wy - sy];
  const d = Math.max(1, Math.hypot(dx, dy));
  const [upper, lower] = soft ? [128, 150] : [142, 168];
  const s = Math.max(1, d / (upper + lower - 4));
  const [a, b] = [upper * s, Math.min(lower * s, upper * s + d - 2)];
  const along = Math.max(-a, Math.min(a, (a * a - b * b + d * d) / (2 * d)));
  const [nx, ny] = [-dy / d, dx / d];
  const out = Math.max(-1, Math.min(1, (nx * side + ny * 0.6) / 0.3));
  const off = Math.sqrt(Math.max(0, a * a - along * along)) * out;
  // With the hand near the shoulder, the elbow hangs down.
  return between([sx + (dx / d) * along + nx * off, sy + (dy / d) * along + ny * off], [sx + side * 56, sy + upper * 0.9], smooth((190 - d) / 110));
}
// A closed hand that holds something. It is drawn around its middle, with the arm below it.
function fist(ctx, [x, y], angle, side, soft, skin) {
  placed(ctx, [x, y], 0, 1, () => {
    const s = soft ? 0.76 : 0.9;
    ctx.rotate(angle); ctx.scale(s * side, s);
    part(ctx, 'M-22,40 C-38,16 -40,-14 -28,-34 C-10,-44 16,-44 32,-32 C40,-10 36,18 22,40 Z', skin.base, [['M8,44 C22,14 24,-14 14,-46 L60,-46 L60,44 Z', skin.dark]]);
    fingers(ctx, ['M30,-26 Q12,-36 -14,-30', 'M33,-9 Q14,-19 -16,-13', 'M32,8 Q14,-2 -14,4', 'M27,23 Q12,15 -8,20'], skin, 16);
    ink(ctx, 'M28,-18 Q10,-27 -12,-22 M29,-1 Q12,-10 -13,-5 M26,15 Q10,7 -10,12', skin.dark, 3);
    ink(ctx, 'M-24,22 Q-36,2 -26,-18', skin.base, 16);
  });
}
// Where the hands are on the canvas. A dot in the color of the skin that is drawn there later,
// over the thing they hold, becomes a hand too: see `dot` in motion-parts.js.
function holds(ctx, hands, skin, soft) {
  const m = ctx.getTransform();
  const size = Math.hypot(m.a, m.b);
  const list = hands.map((h) => ({ ...h, x: m.a * h.at[0] + m.c * h.at[1] + m.e, y: m.b * h.at[0] + m.d * h.at[1] + m.f }));
  (ctx.comic.hands ??= []).push(...list.map((h) => ({ ...h, size, color: skin.base, draw: (dx, dy) => ctx.comic.raw(() => { ctx.save(); ctx.setTransform(m); fist(ctx, [h.at[0] + dx, h.at[1] + dy], h.angle, h.side, soft, skin); ctx.restore(); }) })));
  ctx.comic.hand ??= (x, y, r, fill) => {
    const n = ctx.getTransform();
    const [X, Y] = [n.a * x + n.c * y + n.e, n.b * x + n.d * y + n.f];
    const real = r * Math.hypot(n.a, n.b);
    // The last one first: it is on top.
    const found = ctx.comic.hands.findLast((h) => h.color.toLowerCase() === String(fill).toLowerCase() && Math.hypot(X - h.x, Y - h.y) < 76 * h.size && real > 22 * h.size && real < 60 * h.size);
    if (!found) return false;
    const [dx, dy] = [X - found.x, Y - found.y];
    const det = m.a * m.d - m.b * m.c;
    found.draw((dx * m.d - dy * m.c) / det, (dy * m.a - dx * m.b) / det);
    return true;
  };
}
// `hands`: { left, right } in the coordinates of the other drawings. One that is not there is on the hip.
const holding = (hands, breath) => ({
  back(ctx, t, c, k, cloth, second, soft) { for (const [name, side] of [['left', -1], ['right', 1]]) if (!hands[name]) hip(ctx, soft, side, k, cloth); },
  front(ctx, t, c, k, cloth, second, soft) {
    const all = [];
    for (const [name, side] of [['left', -1], ['right', 1]]) {
      if (!hands[name]) continue;
      const at = [hands[name][0] * 4, hands[name][1] * 4 - breath];
      const shoulder = [side * (soft ? 116 : 150), 104];
      const elbow = elbowOf(shoulder, at, side, soft);
      const angle = Math.atan2(at[0] - elbow[0], elbow[1] - at[1]);
      const wrist = [at[0] - Math.sin(angle) * 26, at[1] + Math.cos(angle) * 26];
      limb(ctx, shoulder, elbow, wrist, soft, k.skin, cloth);
      fist(ctx, at, angle, side, soft, k.skin);
      all.push({ at, angle, side });
    }
    holds(ctx, all, k.skin, soft);
  },
});

// `who`: { soft, mood, talking, shirt, twin, deed }. False when this is not the comic design.
// For an action without arms of its own, `hands` says where they are, and `behind`, `chest`
// and `over` (around the middle of the head) draw what they wear.
export function comicPerson(ctx, t, c, { soft = false, mood, talking, shirt, glasses, twin = 0, deed, family, hands, behind, chest, over, hair: chosen, wear }) {
  // Hair and hats that someone chose are only on the simpler people.
  if (!ctx.comic?.raw || chosen || wear || (deed && !COMIC_DEEDS.includes(deed))) return false;
  const doing = hands ? holding(hands, wave(t, 3.4) * 3) : DOING[deed];
  // On the phone and while pointing they talk by themselves, except in a dialogue.
  talking ??= (deed === 'calling' && t % 4 < 2.2) || (deed === 'pointing' && t % 5 < 3);
  mood ??= deed === 'drinking' && sip(t) > 0.6 ? 'laugh' : 'smile';
  const k = tints(c);
  const hairs = [mix(k.hair, '#1E1210', 0.5), mix(k.hair, '#0E0C12', 0.75), mix(k.hair, '#A8491E', 0.35), k.hair];
  const both = { skin: shades(k.skin), hair: shades(hairs[twin % 4]) };
  both.skin.dark = mix(k.skin, '#A8321E', 0.3); both.skin.deep = mix(k.skin, '#7A1E1E', 0.5);
  both.hair.light = mix(both.hair.base, '#D8915C', 0.3);
  const cloth = shades(c.tone ?? shirt ?? c.accent);
  // The other color of the theme, for the notebook.
  const second = shades([c.hot, c.accent, c.tones.yellow, c.tones.blue].find((v) => contrast(v, cloth.base) > 1.25) ?? c.dim);
  // The head turns to one side, waits, and turns to the other.
  const q = (t % 9) / 9;
  let turn = (soft ? -1 : 1) * (0.75 - 1.5 * smooth((q - 0.45) / 0.06) + 1.5 * smooth((q - 0.93) / 0.06));
  // They look at the laptop, or toward the hand that points.
  if (deed === 'typing') turn *= 0.25;
  if (deed === 'calling') turn = -0.5;
  if (deed === 'pointing') turn = soft ? -0.8 : 0.8;
  if (deed === 'drinking') turn *= 0.3;
  if (hands) turn *= 0.6;
  const gaze = deed === 'typing' ? [turn * 5, t % 6 > 4.8 ? -2 : 8] : undefined;
  const look = { gaze, mood, talking, soft, skin: both.skin, hair: both.hair, turn, glasses: glasses ?? twin % 2 === 1 };
  const breath = wave(t, 3.4) * 3;
  const nod = talking ? wave(t, 0.9) * 0.018 : 0;
  const tilt = (soft ? 0.05 : -0.03) + turn * 0.025 + wave(t, 5.2) * 0.012 + nod;
  const head = (draw) => turned(ctx, 0, -70, tilt, () => { ctx.translate(0, breath * 0.8 + 4); draw(); });
  const worn = () => { if (!chest) return; ctx.save(); ctx.scale(4, 4); ctx.translate(0, breath / 4); chest(k); ctx.restore(); };
  const arms = (when) => { if (!doing[when]) return; ctx.save(); ctx.translate(0, breath); doing[when](ctx, t, c, both, cloth, second, soft, talking); ctx.restore(); };
  behind?.(-46);
  ctx.comic.raw(() => {
    if (deed === 'typing') 'ABCDE'.split('').forEach((letter, i) => { const p = (t / 3 + i / 5) % 1; faded(ctx, Math.sin(p * Math.PI), () => words(ctx, letter, [-76, 74, -62, 84, 66][i] + wave(p, 1, i * 0.2) * 5, 30 - p * 108, 23, c.tones[['blue', 'pink', 'green', 'yellow', 'orange'][i]], family)); });
    ctx.save();
    ctx.scale(0.25, 0.25);
    ctx.beginPath(); ctx.rect(-1600, -1600, 3200, 1988); ctx.clip();
    if (soft) {
      head(() => womanBack(ctx, t, both));
      ctx.save(); ctx.translate(0, breath); womanBody(ctx, t, c, both, cloth, second); if (!doing) womanArms(ctx, t, both, cloth, second); ctx.restore();
      if (doing) arms('back');
      worn();
      head(() => womanHead(ctx, t, c, both, look));
    } else {
      ctx.save(); ctx.translate(0, breath); manBody(ctx, t, c, both, cloth, breath); if (!doing) manArms(ctx, t, both, cloth); ctx.restore();
      if (doing) arms('back');
      worn();
      head(() => manHead(ctx, t, both, look));
    }
    if (over) head(() => { ctx.translate(0, -172); ctx.scale(3.5, 3.5); ctx.comic.blush = true; try { over(k); } finally { ctx.comic.blush = false; } });
    if (doing) arms('front');
    ctx.restore();
  });
  return true;
}
