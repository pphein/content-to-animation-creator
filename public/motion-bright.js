// Shared by the drawings with bright colors: the palette, an animal, a person,
// and small things such as stars and wheels.
import { contrast } from './look.js';
import { TAU, at, box, dot, faded, line, natural, shape, wave } from './motion-parts.js';
import { WEAR, catches, character, curve, face, spectacles, tints } from './motion-figure.js';
export { WEAR, spectacles };

// Theme tones are made for text and turn dark on light themes: a yellow sun
// would be brown. These are brighter. [on a dark background, on a light one]
const BRIGHT = {
  red: ['#F2646A', '#EF4A4A'], orange: ['#FFA94D', '#EE7B10'], yellow: ['#FFD43B', '#F5A800'], green: ['#5FD474', '#40B35A'],
  blue: ['#5BB3FA', '#3D97E8'], purple: ['#B79CFF', '#8B6BEF'], pink: ['#FF9CC8', '#F0719F'], gray: ['#B4BDC8', '#8E9AA8'],
};
export const INK = '#2B2233';
export const WHITE = '#FFFFFF';
export const CHEEK = '#FF8FA8';

const palettes = new Map();
// The theme's palette with bright colors, and dark ink for faces.
function bright(c) {
  if (c.sky) return c; // one drawing inside another
  const key = `${c.bg}|${c.key}`;
  if (palettes.has(key)) return palettes.get(key);
  const i = contrast(c.bg, WHITE) > contrast(c.bg, '#000000') ? 0 : 1;
  // On an orange background, for example, only the other yellow can be seen.
  const pick = (pair, other) => [pair[i], pair[1 - i]].find((v) => contrast(v, c.bg) >= 1.35) ?? other;
  const tones = Object.fromEntries(Object.entries(BRIGHT).map(([name, pair]) => [name, pick(pair, c.tones[name])]));
  const k = {
    ...c, tones, light: i === 1, cloud: contrast(WHITE, c.bg) >= 1.2 ? WHITE : '#9FB3C8', bg: INK, text: WHITE, sky: c.bg, front: c.text,
    skin: tints(c).skin, person: tints({ ...c, fur: undefined }).skin, hair: tints(c).hair, grey: tints(c).grey,
    brown: pick(['#C68A5B', '#8D5A34'], c.tones.orange), cream: pick(['#FFF4E2', '#C9A58B'], c.tones.gray), pale: '#FFF1DC',
  };
  if (palettes.size > 100) palettes.clear();
  palettes.set(key, k);
  return k;
}
// "girl typing" must look like the girl in a dialogue, so her clothes have the
// theme's own colors.
const people = new WeakMap();
function likeDialogue(k, c) {
  if (!people.has(k)) people.set(k, { ...k, clothes: c.tones });
  return people.get(k);
}
export const withBright = (drawings) => Object.fromEntries(Object.entries(drawings).map(([name, draw]) => [name, (ctx, t, c, family, act) => {
  const k = act?.hair && !c.sky ? likeDialogue(bright(c), c) : bright(c);
  // The color of a second bunny, in the bright version.
  const name = act?.shirt && Object.keys(BRIGHT).find((n) => c.tones[n] === act.shirt);
  draw(ctx, t, k, family, name ? { ...act, shirt: k.tones[name] } : act);
}]));

export function oval(ctx, x, y, rx, ry, fill, turn = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, TAU);
  ctx.fill();
}

// The people drawn by hand in comic-people.js have cheeks already.
export const cheeks = (ctx, x, y, r) => !ctx.comic?.blush && natural(() => { for (const s of [-1, 1]) faded(ctx, 0.75, () => dot(ctx, s * x, y, r, CHEEK)); });
// A face for things that are not people, such as the sun.
export const smiley = (ctx, x, y, scale, t, c, mood) => at(ctx, x, y, scale, () => { cheeks(ctx, 24, 13, 6); face(ctx, t, c, mood); });

export function star(ctx, x, y, r, color, turn = 0) {
  // Round corners, so it looks soft.
  const points = Array.from({ length: 11 }, (_, i) => { const a = -Math.PI / 2 + turn + (i * TAU) / 10; const d = i % 2 ? r * 0.55 : r; return [x + Math.cos(a) * d, y + Math.sin(a) * d]; });
  shape(ctx, points, color);
  line(ctx, points, r * 0.22, color);
}

export function puff(ctx, x, y, scale, color) {
  at(ctx, x, y, scale, () => {
    box(ctx, -50, -4, 100, 32, 16, color);
    for (const [a, b, r] of [[-24, -4, 21], [8, -12, 28], [32, 4, 18]]) dot(ctx, a, b, r, color);
  });
}

// Sits and looks at you. Options: fur, belly, headY, faceY (where the eyes
// are, also faceX), rx and ry of the head, left and right (hands), limb (arm color), and
// behind, back, front and over: parts drawn at that depth. `back`, `front` and
// `over` are drawn around the middle of the head; `front` is under the face.
export function animal(ctx, t, c, act, o) {
  const head = (ctx, c, mood, talking, fur) => {
    o.back?.(fur);
    oval(ctx, 0, 0, o.rx ?? 50, o.ry ?? 42, fur);
    o.front?.(fur);
    cheeks(ctx, (o.rx ?? 50) * 0.66, (o.faceY ?? -4) + 16, 7);
    at(ctx, o.faceX ?? 0, o.faceY ?? -4, 1.25, () => face(ctx, t, c, mood, talking));
    o.over?.(fur);
  };
  if (catches({ o, c, animal: (to, k, mood, talking) => head(to, k, mood, talking, o.fur) })) return;
  const fur = act?.shirt ?? o.fur;
  const { belly = c.pale, headY = -16, limb = fur, foot = fur, mood = 'smile' } = o;
  const breath = wave(t, 2.8) * 1.4;
  const arm = (side, hand) => {
    faded(ctx, 0.35, () => line(ctx, [[side * 26, 40 + breath], hand], 23, c.sky));
    line(ctx, [[side * 26, 40 + breath], hand], 18, limb);
  };
  o.behind?.(fur);
  oval(ctx, 0, 60, 38, 37 + breath, fur);
  oval(ctx, 0, 65, 24, 26 + breath, belly);
  for (const s of [-1, 1]) oval(ctx, s * 22, 90, 17, 9, foot);
  if (!o.left) arm(-1, [-47, 62 + breath]);
  if (!o.right) arm(1, [47, 62 + breath]);
  ctx.save();
  ctx.translate(0, headY + breath);
  ctx.rotate(wave(t, 4.4) * 0.035);
  head(ctx, c, act?.mood ?? mood, act?.talking, fur);
  ctx.restore();
  if (o.left) arm(-1, o.left);
  if (o.right) arm(1, o.right);
}
export const nose = (ctx, y, color = INK, r = 6) => oval(ctx, 0, y, r * 1.25, r * 0.85, color);

// In a dialogue, `who` also has the mood and whether they talk now. Without a
// mood of their own they keep the one of the action.
export const speaking = (options, who) => (who?.talking === undefined ? {} : { mood: who.mood ?? options.mood, talking: who.talking || options.talking || false });
// Head and shoulders in bright colors. `who` is an entry of WHO, or nothing.
// `c.skin` is the one of `who`. Others in the drawing have a person's skin.
export function human(ctx, t, c, options, who) {
  const { hair = options.hair, grey, dress } = who ?? {};
  character(ctx, t, c, { skin: who ? c.skin : c.person, edge: c.sky, ...options, ...speaking(options, who), who, dress, hair, hairColor: dress?.hairColor ?? options.hairColor ?? (grey ? c.grey : c.hair), shirt: c.tone ?? (who?.shirt ? c.clothes[who.shirt] : dress?.shirt ?? options.shirt) });
}

// Who can do an action, as in "girl typing".
export const WHO = {
  man: { hair: 'short', shirt: 'blue' }, woman: { hair: 'bob', shirt: 'purple' }, boy: { hair: 'spiky', shirt: 'green' }, girl: { hair: 'pigtails', shirt: 'pink' },
  mother: { hair: 'long', shirt: 'purple' }, father: { hair: 'parted', shirt: 'blue' }, grandma: { hair: 'bun', shirt: 'purple', grey: true, glasses: true }, grandpa: { hair: 'bald', shirt: 'green', grey: true, glasses: true },
  student: { hair: 'parted', shirt: 'green' }, teacher: { hair: 'bob', shirt: 'yellow', glasses: true }, developer: { hair: 'curly', shirt: 'purple', glasses: true }, boss: { hair: 'parted', shirt: 'gray' },
  devopsengineer: { hair: 'spiky', shirt: 'purple' }, sreengineer: { hair: 'bob', shirt: 'green', wear: 'headset' }, platformengineer: { hair: 'short', shirt: 'blue', wear: 'helmet' }, sysadmin: { hair: 'parted', shirt: 'orange' }, baby: { hair: 'none', shirt: 'blue', wear: 'curl' },
};

export function wheel(ctx, x, y, r, turn, c) {
  dot(ctx, x, y, r, c.front);
  dot(ctx, x, y, r * 0.62, c.tones.yellow);
  for (const a of [0, Math.PI / 2]) line(ctx, [[x - Math.cos(a + turn) * r * 0.45, y - Math.sin(a + turn) * r * 0.45], [x + Math.cos(a + turn) * r * 0.45, y + Math.sin(a + turn) * r * 0.45]], r * 0.16, INK);
}

export function bubbleBall(ctx, x, y, r) {
  faded(ctx, 0.45, () => dot(ctx, x, y, r, '#BFE6FF'));
  faded(ctx, 0.7, () => curve(ctx, x, y, r, 0, TAU, 1.8, '#6DB9EE'));
  faded(ctx, 0.95, () => dot(ctx, x - r * 0.35, y - r * 0.35, r * 0.24, WHITE));
}

export const RAINBOW = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
