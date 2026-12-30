// The people in the moving drawings: one body and face, with hair, clothes and
// a mood as options, so that many characters can share it.
import { contrast } from './look.js';
import { animeBack, animeFace, animeFront, headShape, irisFor } from './anime.js';
import { comicPerson } from './comic-people.js';
import { comicArm, comicBack, comicBody, comicFace, comicFront, comicGlasses, comicHead, comicNeck, lookFor } from './comic.js';
import { TAU, at, box, dot, faded, line, natural, shape, smooth, wave, words } from './motion-parts.js';

const INK = '#2B2233';
const WHITE = '#FFFFFF';
// The first color that can be seen on the background, or `other`.
const seen = (bg, colors, other) => colors.find((v) => contrast(v, bg) >= 1.35) ?? other;

// Skin and hair are natural on every theme. `ink` is for eyes, mouths and
// glasses on skin, `cloth` for dark clothes.
export function tints(c) {
  const dark = contrast(c.text, '#000000') > 10;
  const bg = c.sky ?? c.bg; // `sky` is the background in motion-bright.js
  const light = contrast(bg, WHITE) < contrast(bg, '#000000');
  const pick = (onDark, onLight, other) => seen(bg, light ? [onLight, onDark] : [onDark, onLight], other);
  return { skin: c.fur ?? pick('#FFC08A', '#E8935A', c.tones.orange), hair: pick('#9A6240', '#5C3A25', c.text), ink: INK, cloth: dark ? c.line : c.text, grey: dark ? c.text : c.dim, white: dark ? c.text : c.panel, dark: dark ? c.panel : c.text };
}

export function curve(ctx, x, y, r, from, to, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, from, to);
  ctx.stroke();
}

function oval(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.fill();
}

// Eyes and mouth for a head of radius 35 around 0, 0. While
// `talking`, the mouth moves and the eyes keep the mood.
export const face = (ctx, ...rest) => natural(() => drawFace(ctx, ...rest));
function drawFace(ctx, t, c, mood = 'smile', talking = mood === 'talk') {
  const ink = c.ink ?? c.bg;
  if (ctx.anime?.raw) { ctx.anime.raw(() => animeFace(ctx, t, { ink, iris: c.iris }, mood, talking)); return; }
  if (ctx.comic?.raw) { ctx.comic.raw(() => comicFace(ctx, t, { ink, look: c.look }, mood, talking)); return; }
  const lid = t % 3.1 > 2.95 ? 0.15 : 1;
  const eyes = (rx = 4.2, ry = 5.2, dx = 0, dy = 3) => { for (const x of [-12, 12]) oval(ctx, x + dx, dy, rx, ry * lid, ink); };
  const brows = (inner, outer, y = -9) => { for (const s of [-1, 1]) line(ctx, [[s * 6, y + inner], [s * 19, y + outer]], 3.6, ink); };
  const mouth = (fn) => {
    if (talking) oval(ctx, 0, 17, 7, 2 + 5 * Math.abs(wave(t, 0.62)) * (0.6 + 0.4 * wave(t, 1.7)), ink);
    else fn();
  };
  switch (mood) {
    case 'laugh':
      for (const x of [-12, 12]) curve(ctx, x, 5, 5, Math.PI * 1.1, Math.PI * 1.9, 3.6, ink);
      mouth(() => {
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(0, 11, 13, 0, Math.PI);
        ctx.fill();
      });
      break;
    case 'sad':
      eyes();
      brows(-3, 3);
      mouth(() => curve(ctx, 0, 25, 9, Math.PI + 0.5, TAU - 0.5, 3.6, ink));
      break;
    case 'cry':
      for (const x of [-12, 12]) curve(ctx, x, 0, 5, 0.3, Math.PI - 0.3, 3.6, ink);
      brows(-4, 3);
      mouth(() => {
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(0, 23, 9, Math.PI, 0);
        ctx.fill();
      });
      break;
    case 'angry':
      eyes(4.2, 4.6);
      brows(3, -4, -7);
      mouth(() => curve(ctx, 0, 25, 10, Math.PI + 0.45, TAU - 0.45, 4, ink));
      break;
    case 'shout':
      eyes(4.2, 4.6);
      brows(3, -4, -7);
      mouth(() => oval(ctx, 0, 18, 9, 5 + 4 * Math.abs(wave(t, 0.5)), ink));
      break;
    case 'surprised':
      eyes(5.4, 7.5, 0, 1);
      brows(-1, 1, -16);
      mouth(() => oval(ctx, 0, 20, 6, 8, ink));
      break;
    case 'think':
      eyes(4.2, 5.2, 4, -1);
      line(ctx, [[-19, -11], [-6, -10]], 3.6, ink);
      line(ctx, [[6, -15], [19, -14]], 3.6, ink);
      mouth(() => line(ctx, [[-4, 18], [8, 16]], 3.6, ink));
      break;
    case 'confused':
      eyes();
      line(ctx, [[-19, -7], [-6, -9]], 3.6, ink);
      line(ctx, [[6, -17], [19, -13]], 3.6, ink);
      mouth(() => line(ctx, [[-12, 18], [-6, 15], [0, 19], [6, 15], [12, 18]], 3.6, ink));
      break;
    case 'scared':
      for (const x of [-12, 12]) { dot(ctx, x, 1, 8, ink); dot(ctx, x + wave(t, 0.23), 1, 2.6, c.ink ? WHITE : c.text); }
      brows(-4, 2, -14);
      mouth(() => line(ctx, [[-12, 20], [-6, 16], [0, 20], [6, 16], [12, 20]], 3.6, ink));
      break;
    case 'sleep':
      for (const x of [-12, 12]) curve(ctx, x, 1, 5, 0.3, Math.PI - 0.3, 3.6, ink);
      mouth(() => oval(ctx, 0, 18, 4, 3 + 1.5 * wave(t, 2.6), ink));
      break;
    case 'flat':
      eyes();
      mouth(() => line(ctx, [[-9, 17], [9, 17]], 3.6, ink));
      break;
    default:
      eyes();
      mouth(() => curve(ctx, 0, 9, 11, 0.45, Math.PI - 0.45, 3.6, ink));
  }
}

export function hairBack(ctx, style, color) {
  if (ctx.anime?.raw && animeBack(ctx, style, color)) return;
  if (ctx.comic?.raw && comicBack(ctx, style, color)) return;
  if (style === 'long') box(ctx, -42, -40, 84, 92, [40, 40, 18, 18], color);
  if (style === 'bob') box(ctx, -42, -40, 84, 70, [40, 40, 20, 20], color);
  if (style === 'bun') dot(ctx, 0, -46, 15, color);
  if (style === 'pigtails') for (const s of [-1, 1]) { dot(ctx, s * 45, 2, 13, color); dot(ctx, s * 49, 17, 9, color); }
}

function hairFront(ctx, style, color) {
  if (ctx.anime?.raw && animeFront(ctx, style, color)) return;
  if (ctx.comic?.raw && comicFront(ctx, style, color)) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  if (style === 'bald') {
    for (const s of [-1, 1]) dot(ctx, s * 34, -3, 8, color);
  } else if (style === 'spiky') {
    shape(ctx, [[-37, -4], [-44, -24], [-29, -25], [-27, -45], [-12, -36], [0, -54], [11, -37], [27, -46], [28, -26], [44, -24], [37, -4], [22, -17], [6, -13], [-10, -20], [-26, -14]], color);
  } else if (style === 'curly') {
    for (const [x, y, r] of [[-33, -12, 12], [-26, -28, 13], [-9, -37, 14], [11, -37, 14], [27, -27, 13], [34, -11, 12], [0, -26, 12]]) dot(ctx, x, y, r, color);
  } else if (style === 'parted' || style === 'long' || style === 'bob' || style === 'bun' || style === 'pigtails') {
    ctx.arc(0, -3, 37, Math.PI * 1.0, Math.PI * 2);
    ctx.quadraticCurveTo(14, -10, 2, -27);
    ctx.quadraticCurveTo(-12, -10, -37, -3);
    ctx.fill();
  } else if (style !== 'none') {
    ctx.arc(0, -3, 37, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(8, -12, -14, -20);
    ctx.closePath();
    ctx.fill();
  }
}

// For motion-costumes.js: what a character is drawn with, instead of the drawing.
let catching = null;
export function caught(draw) {
  const all = catching = [];
  try { draw(); } finally { catching = null; }
  return all[0];
}
export const catches = (what) => { catching?.push(what); return !!catching; };

export const spectacles = (ctx) => {
  if (ctx.comic?.raw) { comicGlasses(ctx); return; }
  if (ctx.anime?.raw) { ctx.anime.raw(() => { for (const s of [-1, 1]) curve(ctx, s * 14.5, 4, 13, 0, TAU, 2.4, INK); line(ctx, [[-2, 2], [2, 2]], 2.4, INK); }); return; }
  for (const s of [-1, 1]) curve(ctx, s * 13, 3, 10.5, 0, TAU, 3.2, INK);
  line(ctx, [[-3, 2], [3, 2]], 3.2, INK);
};

// What someone has on the head.
export const WEAR = {
  headset(ctx) {
    curve(ctx, 0, -4, 40, Math.PI * 1.05, Math.PI * 1.95, 6, INK);
    for (const s of [-1, 1]) box(ctx, s * 38 - 7, -10, 14, 24, 6, INK);
    line(ctx, [[-38, 12], [-30, 24], [-14, 25]], 4, INK);
  },
  helmet(ctx, c) {
    ctx.fillStyle = c.tones.yellow;
    ctx.beginPath();
    ctx.arc(0, -14, 39, Math.PI, 0);
    ctx.fill();
    box(ctx, -45, -19, 90, 9, 4, c.tones.orange);
  },
  cap(ctx, c) {
    ctx.fillStyle = c.tones.blue;
    ctx.beginPath();
    ctx.arc(0, -15, 38, Math.PI, 0);
    ctx.fill();
    box(ctx, -6, -21, 58, 9, 5, c.tones.red);
  },
  hat(ctx, c) {
    oval(ctx, 0, -20, 58, 11, c.tones.yellow);
    box(ctx, -31, -54, 62, 34, [18, 18, 0, 0], c.tones.yellow);
    box(ctx, -31, -30, 62, 9, 0, c.tones.red);
  },
  crown(ctx, c) {
    shape(ctx, [[-31, -24], [-34, -52], [-16, -38], [0, -58], [16, -38], [34, -52], [31, -24]], c.tones.yellow);
    dot(ctx, 0, -33, 4.5, c.tones.red);
  },
  curl(ctx, c) { curve(ctx, 3, -40, 8, Math.PI * 0.6, Math.PI * 1.9, 4.5, tints(c).hair); },
};
// Glasses and hats, on anyone's head.
export const extras = (ctx, c, who) => { if (who?.glasses) spectacles(ctx); WEAR[who?.wear]?.(ctx, c); };

// The head of radius 35 around 0, 0.
export function drawHead(ctx, t, c, { hair, hairColor, skin, mood, talking, dress, ink }) {
  if (dress?.paint) { dress.paint(ctx, mood ?? 'smile', talking); return; }
  const iris = ctx.anime?.raw ? irisFor(hair) : undefined;
  const look = ctx.comic?.raw ? lookFor(hair, skin) : undefined;
  if (look) comicHead(ctx, look);
  else if (iris) { ctx.fillStyle = skin; ctx.beginPath(); headShape(ctx); ctx.fill(); } else dot(ctx, 0, 0, 35, skin);
  hairFront(ctx, hair, hairColor);
  // A villain's skin can be too dark for dark eyes.
  face(ctx, t, contrast(ink, skin) >= 3 ? { ...c, ink, iris, look } : { ...c, iris, look }, mood, talking);
}
// Feelings and the dance have no `who`: c.solo is the one who does them.
export function solo(c, options) {
  const who = c.solo;
  if (!who) return options;
  const { hair = options.hair, dress } = who;
  return { ...options, hair, dress, who, hairColor: dress?.hairColor ?? (who.grey ? tints(c).grey : undefined), skin: tints(c).skin, shirt: who.shirt ? c.tones[who.shirt] : dress?.shirt ?? options.shirt };
}

// Head and shoulders to the waist. Options:
// shirt, hair (style), hairColor, skin, mood, raise (0 to 1: how far the right
// arm is up), left and right (where a hand is, for holding things), edge (the
// color around an arm in front of the body), and
// behind, chest and head: extra parts drawn at that depth.
// act: { mood, talking, shirt } from a dialogue, used instead of the drawing's own.
export function character(ctx, t, c, options = {}) {
  if (catches({ o: options, c })) return;
  const o = solo(c, { ...options, ...options.act });
  const { dress } = o;
  // The man and the woman of the comic design are drawn by hand in every action.
  const own = o.byHand ?? o.who?.byHand;
  if (own && ctx.comic?.raw && options.hair !== 'none') {
    const turn = 0.35 + (o.raise ?? 0) * (2.25 + wave(t, 0.7) * 0.32);
    const right = o.right ?? (o.raise === undefined ? undefined : [44 + Math.sin(turn) * 46, 12 + Math.cos(turn) * 46]);
    const hands = o.left || right ? { left: o.left, right } : undefined;
    if (comicPerson(ctx, t, c, { ...own, mood: o.mood, talking: o.talking ?? false, glasses: o.who?.glasses ?? own.glasses, hands, behind: o.behind, chest: o.chest, over: o.head })) return;
  }
  const k = tints(c);
  const shirt = c.tone ?? o.shirt ?? c.accent; // `tone` is a color that someone chose
  const { hair = 'short', hairColor = k.hair, skin = k.skin, mood = 'smile', raise = 0, talking, edge = c.bg } = o;
  const breath = wave(t, 2.6) * 1.5;
  const y = -42 + breath * 1.6;
  const look = ctx.comic?.raw ? lookFor(hair, skin) : undefined;
  const shoulder = look?.soft ? 34 : 41;
  const arm = (side, hand) => {
    if (look) { comicArm(ctx, [shoulder * side, 15 + breath], hand, shirt, skin, true); return; }
    // A soft edge, so that an arm in front of the body can be seen.
    faded(ctx, 0.35, () => line(ctx, [[42 * side, 14 + breath], hand], 25, edge));
    line(ctx, [[42 * side, 14 + breath], hand], 19, shirt);
    dot(ctx, hand[0], hand[1], 11, skin);
  };
  dress?.behind?.(ctx, y);
  o.behind?.(y);
  at(ctx, 0, y, 1, () => hairBack(ctx, hair, hairColor));
  if (!o.left && look) comicArm(ctx, [-shoulder, 15 + breath], [look.soft ? -47 : -55, 64], shirt, skin);
  else if (!o.left) {
    line(ctx, [[-42, 14 + breath], [-56, 60]], 19, shirt);
    dot(ctx, -57, 66, 10, skin);
  }
  if (!o.right) {
    const turn = 0.35 + raise * 2.25 + raise * wave(t, 0.7) * 0.32;
    const hand = [44 + Math.sin(turn) * 46, 12 + breath + Math.cos(turn) * 46];
    if (look) comicArm(ctx, [shoulder, 15 + breath], hand, shirt, skin);
    else line(ctx, [[42, 14 + breath], hand], 19, shirt);
    if (!look) dot(ctx, hand[0] + Math.sin(turn) * 7, hand[1] + Math.cos(turn) * 7, 11, skin);
  }
  if (look) comicBody(ctx, shirt, skin, breath, look.soft, !dress && !o.chest);
  else box(ctx, -46, 0 + breath, 92, 94 - breath, [34, 34, 12, 12], shirt);
  if (dress?.chest) { ctx.save(); ctx.beginPath(); ctx.roundRect(-46, breath, 92, 94 - breath, [34, 34, 12, 12]); ctx.clip(); at(ctx, 0, breath, 1, () => dress.chest(ctx, k)); ctx.restore(); }
  if (o.chest) at(ctx, 0, breath, 1, () => o.chest(k));
  if (look) comicNeck(ctx, y, skin, look.soft);
  else box(ctx, -11, y + 24, 22, 26, 8, skin);
  at(ctx, 0, y, 1, () => {
    drawHead(ctx, t, c, { hair, hairColor, skin, mood, talking, dress, ink: k.ink });
    dress?.head?.(ctx, k);
    extras(ctx, c, o.who ?? o.act);
    o.head?.(k);
  });
  if (o.left) arm(-1, o.left);
  if (o.right) arm(1, o.right);
}

// A whole body for walking, running and dancing. The hips are at x, y. Angles
// are [upper, lower] for each limb: 0 hangs down, positive points right.
export function body(ctx, x, y, scale, t, c, options) {
  if (catches({ o: options, c })) return;
  const { shirt: usual = c.accent, legs, arms, lean = 0, mood, talking, hair = 'short', hairColor, over, who, skin, dress } = solo(c, options);
  const shirt = c.tone ?? usual;
  const k = { ...tints(c), ...(skin && { skin }) };
  const limb = (from, [a, b], length, width, color, end) => {
    const mid = [from[0] + Math.sin(a) * length, from[1] + Math.cos(a) * length];
    const tip = [mid[0] + Math.sin(b) * length, mid[1] + Math.cos(b) * length];
    line(ctx, [from, mid, tip], width, color);
    end(tip);
  };
  const up = (d) => [Math.sin(lean) * d, -Math.cos(lean) * d];
  const shoe = ([a, b]) => line(ctx, [[a, b], [a + 7, b]], 11, c.hot);
  const hand = ([a, b]) => dot(ctx, a, b, 6.5, k.skin);
  at(ctx, x, y, scale, () => {
    limb([0, 0], legs[1], 25, 12, c.dim, shoe);
    limb(up(38), arms[1], 19, 9, c.dim, hand);
    limb([0, 0], legs[0], 25, 12, c.text, shoe);
    line(ctx, [[0, 0], up(38)], 26, shirt);
    at(ctx, ...up(74), 0.62, () => {
      dress?.behind?.(ctx, 0);
      hairBack(ctx, hair, hairColor ?? k.hair);
      drawHead(ctx, t, c, { hair, hairColor: hairColor ?? k.hair, skin: k.skin, mood, talking, dress, ink: k.ink });
      dress?.head?.(ctx, k);
      extras(ctx, c, who);
    });
    limb(up(38), arms[0], 19, 9, c.text, hand);
    over?.(up);
  });
}

// Limbs for `body` while it moves right. `phase` is in radians.
export function stride(phase, size = 1) {
  const leg = (p) => { const a = 0.8 * size * Math.sin(p); return [a, a - 0.15 - 0.95 * size * Math.max(0, Math.cos(p))]; };
  const arm = (p) => { const a = 0.8 * size * Math.sin(p); return [a, a + 0.3 + 1.1 * size]; };
  return { legs: [leg(phase), leg(phase + Math.PI)], arms: [arm(phase + Math.PI), arm(phase)] };
}

// Three moving dots in a speech bubble, open for 1.6 s.
export function bubble(ctx, x, y, t, side, c) {
  // Each bubble is open for 1.6 s, then closed while the other person talks.
  const p = smooth(t / 0.25) * smooth((1.7 - t) / 0.25);
  if (t < 0 || p <= 0) return;
  at(ctx, x, y, p, () => {
    box(ctx, -31, -20, 62, 36, 16, c.accent);
    shape(ctx, [[side * 4, 12], [side * 20, 12], [side * 18, 27]], c.accent);
    for (let i = 0; i < 3; i++) dot(ctx, -15 + i * 15, -2 - Math.max(0, wave(t, 0.8, -i * 0.16)) * 5, 4.4, c.onAccent);
  });
}

// A speech bubble with a word or sign. `p` is 0 to 1: how far it is open.
export function say(ctx, x, y, p, side, text, color, ink, family, w = 56) {
  if (p <= 0) return;
  at(ctx, x, y, p, () => {
    box(ctx, -w / 2, -22, w, 40, 16, color);
    shape(ctx, [[side * 2, 14], [side * 18, 14], [side * 17, 30]], color);
    words(ctx, text, 0, 8, 28, ink, family);
  });
}

export function drop(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, -0.35, Math.PI + 0.35);
  ctx.lineTo(x, y - r * 2.1);
  ctx.closePath();
  ctx.fill();
}


export const heart = (ctx, x, y, size, color) => at(ctx, x, y, size / 100, () => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.bezierCurveTo(-78, -4, -46, -56, 0, -20);
  ctx.bezierCurveTo(46, -56, 78, -4, 0, 44);
  ctx.fill();
});
