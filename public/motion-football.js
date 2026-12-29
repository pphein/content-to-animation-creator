// Football: players, what they do, things of a match, badges and trophies. Same rules as
// motion.js. Badges and trophies are our own drawings, see football-clubs.js.
import { contrast } from './look.js';
import { CLUBS, teamFor } from './football-clubs.js';
import { badgeOf } from './pictures.js';
import { INK, WHITE, human, oval, star, withBright } from './motion-bright.js';
import { TAU, at, box, chosen, clamp, cross, dot, during, faded, fit, line, mixPoint, ring, shape, smooth, tick, wave, wordOf, words } from './motion-parts.js';
import { curve, stride } from './motion-figure.js';
import { figure } from './motion-actions.js';

const GOLD = '#FFC72E';
const DEEP = '#E09A00';
const SILVER = '#D5DEE9';
const STEEL = '#93A1B5';
const GRASS = '#2F9E55';
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const inkFor = (fill) => (contrast(fill, WHITE) >= contrast(fill, INK) ? WHITE : INK);
const hand = (ctx, c, [x, y]) => dot(ctx, x, y, 11, c.skin);

function ball(ctx, x, y, r, turn = 0) {
  dot(ctx, x, y, r, WHITE);
  turned(ctx, x, y, turn, () => {
    const five = (cx, cy, s, a) => shape(ctx, Array.from({ length: 5 }, (_, i) => [cx + Math.cos(a + (i * TAU) / 5) * s, cy + Math.sin(a + (i * TAU) / 5) * s]), INK);
    five(0, 0, r * 0.36, -Math.PI / 2);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * TAU) / 5; line(ctx, [[Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36], [Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72]], r * 0.08, INK); shape(ctx, [[Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7], [Math.cos(a - 0.3) * r * 0.97, Math.sin(a - 0.3) * r * 0.97], [Math.cos(a + 0.3) * r * 0.97, Math.sin(a + 0.3) * r * 0.97]], INK); }
  });
  curve(ctx, x, y, r, 0, TAU, r * 0.1, INK);
}
const grass = (ctx) => line(ctx, [[-94, 90], [94, 90]], 8, GRASS);
function moving(ctx, t, speed) {
  grass(ctx);
  for (let i = 0; i < 5; i++) { const x = 94 - ((t * speed + i * 46) % 230); if (x > -88 && x < 80) line(ctx, [[x, 90], [x + 12, 90]], 3, '#8FD9A6'); }
}
// A goal from the side: its front post is at x.
function net(ctx, x, top, w, c, push = 0) {
  for (let i = 1; i < 5; i++) line(ctx, [[x + (i * w) / 5, top + i * 2], [x + (i * w) / 5 + push, 88]], 1.6, c.line);
  for (let i = 1; i < 6; i++) line(ctx, [[x, top + (i * (88 - top)) / 6], [x + w + push * Math.sin((i / 6) * Math.PI), top + (i * (88 - top)) / 6]], 1.6, c.line);
  line(ctx, [[x + w, 88], [x + w * 0.8, top], [x, top], [x, 88]], 6, c.front);
}

// ---- shirts ----

// The colors that someone chose with a club, such as `footballer: Arsenal 7`, or null.
const kit = () => CLUBS[chosen()?.kit] ?? null;
const RED_KIT = { main: '#E23D45', second: WHITE, kit: 'plain' };
// The second color on a shirt or a badge, in a box.
function cloth(ctx, k, x, y, w, h) {
  if (k.kit === 'stripes') for (let i = 0; i < 3; i++) box(ctx, x + (w * (2 * i + 1)) / 7, y, w / 7, h, 0, k.second);
  if (k.kit === 'hoops') for (let i = 0; i < 3; i++) box(ctx, x, y + (h * (2 * i + 1)) / 7, w, h / 7, 0, k.second);
  if (k.kit === 'halves') box(ctx, x + w / 2, y, w / 2, h, 0, k.second);
  if (k.kit === 'band') box(ctx, x + w * 0.34, y, w * 0.32, h, 0, k.second);
}
// A number that can be read on stripes.
function numbered(ctx, text, x, y, size, k, family) {
  const ink = k.kit === 'plain' || k.kit === 'sleeves' ? (contrast(k.main, k.second) >= 2.5 ? k.second : inkFor(k.main)) : WHITE;
  if (k.kit !== 'plain' && k.kit !== 'sleeves') {
    ctx.font = `700 ${size}px ${family}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size * 0.26;
    ctx.strokeStyle = INK;
    ctx.strokeText(wordOf(text), x, y);
  }
  words(ctx, text, x, y, size, ink, family);
}
function chest(ctx, k, family, number) {
  cloth(ctx, k, -46, 0, 92, 96);
  shape(ctx, [[-14, 0], [14, 0], [0, 15]], k.kit === 'plain' ? k.second : INK);
  if (number) numbered(ctx, number, 0, 70, 42, k, family);
}
// Who plays, in the shirt of the chosen club: [who, options].
function dressed(ctx, who, family, usual = RED_KIT) {
  const k = kit();
  const on = k ?? usual;
  const wear = () => chest(ctx, on, family, null);
  if (!who) return [who, { shirt: on.main, chest: k ? wear : undefined }];
  return k ? [{ ...who, shirt: undefined, dress: { ...who.dress, shirt: k.main, chest: (to) => chest(to, k, family, null) } }, {}] : [who, { shirt: on.main }];
}
// A whole person from the side, who plays.
const plays = (ctx, x, y, scale, t, c, who, family, o) => { const [w, more] = dressed(ctx, who, family); figure(ctx, x, y, scale, t, c, w, { ...o, shirt: more.shirt ?? RED_KIT.main }); };

// ---- badges ----

const shield = (ctx, s) => {
  ctx.beginPath();
  ctx.moveTo(0, -92 * s);
  ctx.quadraticCurveTo(40 * s, -72 * s, 74 * s, -78 * s);
  ctx.lineTo(74 * s, 6 * s);
  ctx.bezierCurveTo(74 * s, 52 * s, 36 * s, 78 * s, 0, 94 * s);
  ctx.bezierCurveTo(-36 * s, 78 * s, -74 * s, 52 * s, -74 * s, 6 * s);
  ctx.lineTo(-74 * s, -78 * s);
  ctx.quadraticCurveTo(-40 * s, -72 * s, 0, -92 * s);
  ctx.closePath();
};
// `team` is from football-clubs.js. In a box from -100 to 100.
export function badge(ctx, team, family, t = 9) {
  const own = badgeOf(team);
  if (own) { // the user's picture of it, whole and not changed
    const k = 192 / Math.max(own.width, own.height);
    ctx.save();
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(own, (-own.width * k) / 2, (-own.height * k) / 2, own.width * k, own.height * k);
    ctx.restore();
    return;
  }
  ctx.fillStyle = INK; shield(ctx, 1.04); ctx.fill();
  ctx.fillStyle = WHITE; shield(ctx, 0.99); ctx.fill();
  ctx.save();
  shield(ctx, 0.9);
  ctx.clip();
  box(ctx, -80, -100, 160, 200, 0, team.main);
  if (team.kit === 'sleeves') { box(ctx, -80, -100, 34, 200, 0, team.second); box(ctx, 46, -100, 34, 200, 0, team.second); } else cloth(ctx, team, -67, -100, 134, 200);
  // The short name is on a band, so it can be read on every pattern.
  const plate = contrast(team.main, WHITE) < 1.3 ? team.second : team.kit === 'plain' ? team.second : INK;
  box(ctx, -80, -26, 160, 58, 0, plate);
  if (contrast(plate, team.main) < 1.4) for (const y of [-27, 28]) box(ctx, -80, y, 160, 5, 0, INK);
  fit(ctx, team.short, 0, 21, 50, 118, inkFor(plate), family);
  const p = ((t - 0.6) % 4) / 0.9;
  if (p > 0 && p < 1) faded(ctx, 0.4, () => shape(ctx, [[-120 + 240 * p, -100], [-90 + 240 * p, -100], [-130 + 240 * p, 100], [-160 + 240 * p, 100]], WHITE));
  ctx.restore();
  ball(ctx, 0, 61, 14, 0.3);
}
export const BADGES = Object.fromEntries(Object.entries(CLUBS).map(([id, team]) => [id, (ctx, t, c, family) => at(ctx, 0, 0, 1 + 0.02 * wave(t, 2.6), () => badge(ctx, { id, ...team }, family, t))]));

// ---- players and others ----

export const PLAYERS = withBright({
  footballer(ctx, t, c, family, act) {
    // Spins a ball on a finger.
    const k = kit() ?? RED_KIT;
    const up = act ? 0 : smooth((t % 5) / 0.6) * smooth((5 - (t % 5)) / 0.5);
    const h = [64, 44 - 62 * up];
    human(ctx, t, c, { act, shirt: k.main, hair: 'spiky', mood: up > 0.5 ? 'laugh' : 'smile', left: [-56, 62], right: h, chest: () => chest(ctx, k, family, '10') });
    if (!act) ball(ctx, h[0], h[1] - 31, 20, t * 4);
    hand(ctx, c, h);
  },
  goalkeeper(ctx, t, c, family, act) {
    // Big gloves catch a ball.
    const k = kit() ?? { main: '#33B56B', second: WHITE, kit: 'plain' };
    const p = act ? 0 : during(t % 3.4, 0.7, 2.7, 0.25);
    const y = 54 - 26 * p;
    const x = 58 - 32 * p;
    human(ctx, t, c, { act, shirt: k.main, hair: 'short', mood: 'smile', left: [-x, y], right: [x, y], chest: () => { if (kit()) cloth(ctx, k, -46, 0, 92, 96); else for (const i of [0, 1, 2]) line(ctx, [[-46, 26 + i * 24], [0, 12 + i * 24], [46, 26 + i * 24]], 6, '#1F8A4C'); numbered(ctx, '1', 0, 72, 36, k, family); }, head: () => box(ctx, -36, -24, 72, 9, 3, k.second === WHITE ? INK : k.second) });
    if (p > 0) faded(ctx, p, () => ball(ctx, 0, y - 4 - 40 * (1 - p), 21, 0.4));
    for (const s of [-1, 1]) { oval(ctx, s * x, y, 16, 19, '#FF8A2A'); for (const i of [-1, 0, 1]) line(ctx, [[s * x + i * 8, y - 10], [s * x + i * 9, y - 22]], 8, '#FF8A2A'); box(ctx, s * x - 11, y + 13, 22, 8, 3, WHITE); }
  },
  referee(ctx, t, c, family, act) {
    // Looks at the watch and lifts a card.
    const p = act ? 0 : during(t % 4, 0.8, 3.2, 0.25);
    const h = [56, 46 - 104 * p];
    const shirt = '#2E3140';
    human(ctx, t, c, { act, shirt, hair: 'short', mood: 'flat', edge: '#F7E04B', left: [-50, 60], right: h, chest: () => { for (const s of [-1, 1]) line(ctx, [[s * 30, 0], [s * 34, 94]], 5, '#F7E04B'); shape(ctx, [[-15, 0], [15, 0], [0, 17]], '#F7E04B'); line(ctx, [[-12, 6], [0, 40], [12, 6]], 3, WHITE); box(ctx, -7, 38, 16, 11, 4, SILVER); }, head: () => { line(ctx, [[35, 2], [34, 16], [19, 23]], 4, INK); dot(ctx, 36, -1, 7, INK); dot(ctx, 18, 23, 4, INK); } });
    if (p > 0) turned(ctx, h[0], h[1], 0.1, () => faded(ctx, p, () => box(ctx, -12, -42, 24, 34, 3, Math.floor(t / 4) % 2 ? '#E5283A' : '#FFD42E')));
    hand(ctx, c, h);
  },
  footballmanager(ctx, t, c, family, act) {
    // Points and calls from the side of the pitch.
    const p = act ? 0 : during(t % 3, 0.5, 2.3, 0.25);
    const h = [58 + 20 * p, 56 - 48 * p];
    human(ctx, t, c, { act, shirt: '#3C4660', hair: 'parted', mood: p > 0.5 ? 'talk' : 'smile', left: [-50, 58], right: h, edge: '#8794AE', chest: () => { shape(ctx, [[-20, 0], [20, 0], [0, 52]], WHITE); shape(ctx, [[-5, 8], [5, 8], [7, 38], [0, 50], [-7, 38]], '#D9202E'); for (const s of [-1, 1]) line(ctx, [[s * 22, 0], [0, 56], [0, 94]], 4, '#8794AE'); } });
    if (p > 0) for (const a of [-0.45, 0, 0.45]) line(ctx, [[42 + Math.cos(a) * 6, -34 + Math.sin(a) * 14], [42 + Math.cos(a) * (6 + 20 * p), -34 + Math.sin(a) * 34]], 5, c.tones.yellow);
    hand(ctx, c, h);
  },
  footballfan(ctx, t, c, family, act) {
    // Holds up a scarf in the colors of the team.
    const k = kit() ?? RED_KIT;
    const up = act ? 0 : 1;
    const sway = wave(t, 1.6) * 7 * up;
    const l = [-66 + sway, 54 - 100 * up];
    const r = [66 + sway, 54 - 100 * up];
    human(ctx, t, c, { act, shirt: k.main, hair: 'curly', mood: 'laugh', left: l, right: r, chest: () => chest(ctx, k, family, null), head: () => { ctx.fillStyle = k.main; ctx.beginPath(); ctx.arc(0, -13, 38, Math.PI, 0); ctx.fill(); box(ctx, -40, -20, 80, 11, 4, k.second); dot(ctx, 0, -54, 9, k.second); } });
    if (up) {
      for (let i = 0; i < 8; i++) box(ctx, -80 + sway + i * 20, l[1] - 26 + Math.sin(i * 0.8 + t * 4) * 3, 20.6, 26, 0, i % 2 ? k.second : k.main);
      hand(ctx, c, l); hand(ctx, c, r);
    } else for (const [x, h] of [[-14, 46], [14, 40]]) for (let i = 0; i < 4; i++) box(ctx, x - 7, 4 + (i * h) / 4, 14, h / 4 + 0.5, 0, i % 2 ? k.second : k.main);
  },
  commentator(ctx, t, c, family, act) {
    // Talks about the match, with a headset.
    human(ctx, t, c, { act, shirt: '#5B4FC7', hair: 'parted', mood: 'talk', left: [-44, 70], right: [44, 70 - 16 * Math.max(0, wave(t, 1.4))], edge: '#8D83EA', chest: () => { shape(ctx, [[-17, 0], [17, 0], [0, 42]], WHITE); dot(ctx, 28, 30, 6, GOLD); }, head: () => { curve(ctx, 0, -4, 40, Math.PI * 1.05, Math.PI * 1.95, 6, INK); for (const s of [-1, 1]) box(ctx, s * 38 - 8, -11, 16, 26, 7, INK); line(ctx, [[38, 12], [32, 25], [16, 26]], 4, INK); dot(ctx, 14, 26, 5, '#E23D45'); } });
    if (!act) for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; faded(ctx, (1 - p) * 0.9, () => curve(ctx, 40, -20, 16 + 34 * p, -0.7, 0.5, 4, c.tones.yellow)); }
    box(ctx, -84, 80, 168, 12, 5, c.front);
  },
});

// ---- what they do ----

const confetti = (ctx, t, c) => { for (let i = 0; i < 16; i++) { const p = (t * 0.45 + i * 0.137) % 1; turned(ctx, -92 + ((i * 53) % 184) + wave(t, 2, i * 0.2) * 5, -98 + 186 * p, t * 3 + i, () => faded(ctx, 1 - p * 0.6, () => box(ctx, -5, -3, 10, 6, 1, [c.tones.yellow, c.tones.red, c.tones.blue, c.tones.green][i % 4]))); } };
const card = (color) => (ctx, t, c, family, who) => {
  const p = smooth((t % 4) / 0.4) * smooth((4 - (t % 4)) / 0.4);
  const h = [54, 50 - 112 * p];
  human(ctx, t, c, { shirt: '#2E3140', hair: 'short', mood: 'flat', left: [-50, 60], right: h, chest: () => { shape(ctx, [[-15, 0], [15, 0], [0, 17]], '#F7E04B'); line(ctx, [[-12, 6], [0, 40], [12, 6]], 3, WHITE); box(ctx, -7, 38, 16, 11, 4, SILVER); } }, who);
  if (p > 0.05) turned(ctx, h[0], h[1], 0.12, () => { box(ctx, -16, -54, 32, 46, 4, INK); box(ctx, -14, -52, 28, 42, 3, color); });
  hand(ctx, c, h);
  if (p > 0.9) for (const a of [-2.3, -1.6, -0.9]) line(ctx, [[h[0] + 4 + Math.cos(a) * 36, h[1] - 30 + Math.sin(a) * 34], [h[0] + 4 + Math.cos(a) * 46, h[1] - 30 + Math.sin(a) * 44]], 4, color);
};

export const FOOTBALL_DEEDS = withBright({
  shootingball(ctx, t, c, family, who) {
    // A hard shot that leaves a trail.
    const loop = t % 2.6;
    const back = during(loop, 0.1, 0.75, 0.25);
    const kick = during(loop, 0.7, 1.35, 0.18);
    const p = clamp((loop - 0.8) / 0.75);
    grass(ctx);
    plays(ctx, -50, 36, 1, t, c, who, family, { legs: [[1.3 * kick - 0.75 * back, 1.3 * kick - 1.6 * back], [-0.08, -0.16]], arms: [[-1 * kick - 0.2, -0.6 * kick], [1.2 * kick + 0.2, 1.5 * kick + 0.4]], lean: -0.2 * kick + 0.12 * back, mood: 'smile' });
    const [x, y] = [-20 + 126 * p, 78 - 124 * p];
    if (p > 0) for (let i = 1; i < 6; i++) faded(ctx, (0.5 - i * 0.08) * (1 - p * 0.4), () => dot(ctx, x - i * 13 * Math.min(1, p * 3), y + i * 12.6 * Math.min(1, p * 3), 11 - i * 1.6, c.tones.yellow));
    if (p < 1) ball(ctx, x, y, 12, p * 12);
  },
  dribbling(ctx, t, c, family, who) {
    // Runs with the ball at the feet.
    const s = stride(t * 8.5, 1.05);
    moving(ctx, t, 150);
    plays(ctx, -18, 34 - Math.abs(Math.sin(t * 8.5)) * 5, 1, t, c, who, family, { ...s, lean: 0.16, mood: 'smile' });
    for (const [x, w] of [[-74, 22], [-84, 14]]) line(ctx, [[x, 10 + (x === -74 ? 0 : 26)], [x + w, 10 + (x === -74 ? 0 : 26)]], 4, c.line);
    ball(ctx, 42 + 12 * Math.sin(t * 8.5), 78, 12, t * 9);
  },
  passingball(ctx, t, c, family, who) {
    // Two players pass to each other.
    const loop = t % 2.4;
    const there = loop < 1.2;
    const q = (loop % 1.2) / 1.2;
    const kick = (on) => (on ? during(q, 0, 0.3, 0.12) : 0);
    const legs = (k) => [[0.9 * k, 0.9 * k], [-0.06, -0.12]];
    grass(ctx);
    plays(ctx, -64, 44, 0.86, t, c, who, family, { legs: legs(kick(there)), arms: [[-0.5, -0.2], [0.5, 0.9]], mood: 'smile' });
    ctx.save(); ctx.scale(-1, 1); plays(ctx, -64, 44, 0.86, t + 1, c, null, family, { legs: legs(kick(!there)), arms: [[-0.5, -0.2], [0.5, 0.9]], mood: 'smile', hair: 'curly' }); ctx.restore();
    const p = smooth(clamp((q - 0.12) / 0.8));
    const x = -36 + 72 * (there ? p : 1 - p);
    ball(ctx, x, 79 - 26 * Math.sin(p * Math.PI), 11, x * 0.09);
  },
  headingball(ctx, t, c, family, who) {
    // Jumps and heads the ball.
    const loop = t % 2.4;
    const jump = Math.sin(clamp((loop - 0.45) / 1.1) * Math.PI);
    grass(ctx);
    faded(ctx, 0.25 + 0.2 * (1 - jump), () => oval(ctx, -14, 90, 26 - 8 * jump, 4, INK));
    const nod = during(loop, 0.9, 1.25, 0.12);
    plays(ctx, -16, 38 - 34 * jump, 0.96, t, c, who, family, { legs: [[-0.25 - 0.4 * jump, -0.5 - 1 * jump], [0.1, -0.2 - 0.7 * jump]], arms: [[-0.6 - 0.9 * jump, -1 - 0.8 * jump], [0.6 + 0.9 * jump, 1 + 0.8 * jump]], lean: -0.16 * jump + 0.4 * nod, mood: loop > 1.2 ? 'laugh' : 'smile' });
    const a = clamp(loop / 1); const b = clamp((loop - 1) / 0.8);
    const [x, y] = loop < 1 ? mixPoint([96, -84], [14, -70], a) : [14 + 92 * b, -70 + 116 * b * b];
    if (b < 1) ball(ctx, x, y - (loop < 1 ? 18 * Math.sin(a * Math.PI) : 0), 12, loop * 6);
    if (loop > 1 && loop < 1.4) for (const r of [-0.9, 0, 0.9]) line(ctx, [[20 + Math.cos(r) * 18, -68 + Math.sin(r) * 18], [20 + Math.cos(r) * 30, -68 + Math.sin(r) * 30]], 4, c.tones.yellow);
  },
  overheadkick(ctx, t, c, family, who) {
    // Kicks the ball backwards in the air.
    const loop = t % 3;
    const p = smooth((loop - 0.4) / 0.5) * smooth((2.4 - loop) / 0.5);
    grass(ctx);
    faded(ctx, 0.3, () => oval(ctx, 0, 90, 34, 4, INK));
    turned(ctx, 0, 40 - 28 * p, -1.75 * p, () => plays(ctx, 0, 0, 0.94, t, c, who, family, { legs: [[0.1 + 1.25 * p, 0.1 + 1.1 * p], [-0.1 + 0.5 * p, -0.1 - 0.6 * p]], arms: [[-0.4 - 0.8 * p, -0.4 - 0.8 * p], [0.4 + 0.8 * p, 0.6 + 0.8 * p]], mood: 'smile' }));
    const q = clamp((loop - 1) / 0.7);
    const [x, y] = loop < 1 ? mixPoint([92, -50], [30, -64], clamp(loop)) : [30 - 130 * q, -64 + 16 * q];
    if (q < 1) ball(ctx, x, y, 12, loop * 8);
    if (q > 0 && q < 0.35) star(ctx, 30, -64, 24 * (1 - q), c.tones.yellow, t);
  },
  savinggoal(ctx, t, c, family, who) {
    // Dives and pushes the ball away.
    const loop = t % 2.8;
    const p = smooth((loop - 0.55) / 0.5) * smooth((2.5 - loop) / 0.35);
    for (let i = 1; i < 9; i++) line(ctx, [[-88 + i * 19.6, -52], [-88 + i * 19.6, 88]], 1.4, c.line);
    for (let i = 1; i < 7; i++) line(ctx, [[-88, -52 + i * 20], [88, -52 + i * 20]], 1.4, c.line);
    line(ctx, [[-88, 88], [-88, -54], [88, -54], [88, 88]], 7, c.front);
    grass(ctx);
    turned(ctx, -30 + 38 * p, 42 - 8 * p, 1.15 * p, () => plays(ctx, 0, 0, 0.86, t, c, who, family, { legs: [[-0.1 - 0.2 * p, -0.1 - 0.5 * p], [0.1 + 0.2 * p, -0.2 * p]], arms: [[-0.4 + 3.3 * p, -0.2 + 3.2 * p], [0.4 + 2.5 * p, 0.7 + 2.3 * p]], mood: p > 0.8 ? 'laugh' : 'smile' }));
    const a = clamp((loop - 0.2) / 0.85); const b = clamp((loop - 1.05) / 0.5);
    const [x, y] = loop < 1.05 ? mixPoint([-20, 96], [74, 2], a) : [74 + 40 * b, 2 - 70 * b];
    if (b < 1) at(ctx, x, y, 1.5 - 0.5 * a, () => ball(ctx, 0, 0, 12, loop * 9));
  },
  takingpenalty(ctx, t, c, family, who) {
    // One player, one goalkeeper and a ball on the spot.
    const loop = t % 3.4;
    const run = clamp(loop / 0.9);
    const kick = during(loop, 0.9, 1.5, 0.15);
    const p = clamp((loop - 1.05) / 0.5);
    grass(ctx);
    net(ctx, 52, 8, 42, c, 10 * during(loop, 1.5, 2.2, 0.15));
    turned(ctx, 46 - 6 * p, 58, -1 * smooth((loop - 1.1) / 0.4), () => figure(ctx, 0, 0, 0.62, t, c, null, { shirt: '#FFD43B', legs: [[-0.2, -0.2], [0.2, 0.2]], arms: [[-2.2, -2.4], [2.2, 2.4]], mood: 'surprised' }));
    const s = loop < 0.9 ? stride(loop * 9, 0.9) : { legs: [[1.2 * kick, 1.2 * kick], [-0.06, -0.12]], arms: [[-0.8 * kick - 0.2, -0.4], [0.9 * kick + 0.2, 0.6]] };
    plays(ctx, -84 + 34 * run, 40, 0.9, t, c, who, family, { ...s, lean: loop < 0.9 ? 0.14 : -0.1 * kick, mood: loop > 1.6 ? 'laugh' : 'smile' });
    dot(ctx, -22, 88, 3.5, WHITE);
    const [x, y] = mixPoint([-22, 78], [80, 26], p);
    ball(ctx, x, loop > 1.6 ? Math.min(79, y + 90 * (loop - 1.6) ** 2) : y, 10, p * 9);
  },
  takingfreekick(ctx, t, c, family, who) {
    // The ball bends over the wall.
    const loop = t % 3;
    const kick = during(loop, 0.5, 1.15, 0.2);
    const p = clamp((loop - 0.7) / 1);
    grass(ctx);
    net(ctx, 62, 14, 32, c, 8 * during(loop, 1.65, 2.3, 0.15));
    [0, 1, 2].forEach((i) => figure(ctx, 4 + i * 15, 56 - 12 * Math.sin(clamp((loop - 0.8) / 0.6) * Math.PI), 0.66, t + i, c, null, { shirt: '#4C8DF0', hair: ['short', 'curly', 'spiky'][i], legs: [[-0.08, -0.12], [0.08, 0.04]], arms: [[0.35, -0.2], [0.2, -0.3]], mood: 'smile' }));
    plays(ctx, -68, 40, 0.92, t, c, who, family, { legs: [[1.15 * kick, 1.15 * kick], [-0.06, -0.12]], arms: [[-0.8 * kick - 0.2, -0.4], [0.9 * kick + 0.2, 0.7]], lean: -0.14 * kick, mood: loop > 1.7 ? 'laugh' : 'smile' });
    const spot = (q) => [-38 + 118 * q, 79 - 230 * q * (1.21 - q) * 1.1];
    for (let i = 1; i < 9; i++) if (p > 0 && p < 1 && p - i * 0.05 > 0) dot(ctx, ...spot(p - i * 0.05), 2.4, c.tones.yellow);
    ball(ctx, ...(loop > 1.7 ? [80, Math.min(79, spot(1)[1] + 100 * (loop - 1.7) ** 2)] : spot(p)), 10, p * 12);
  },
  tackling(ctx, t, c, family, who) {
    // Slides and takes the ball.
    const loop = t % 2.6;
    const p = smooth(clamp(loop / 1.1));
    const off = clamp((loop - 0.95) / 0.6);
    moving(ctx, 0, 0);
    turned(ctx, -66 + 60 * p, 70, -1.12, () => plays(ctx, 0, 0, 0.94, t, c, who, family, { legs: [[1.12, 1.1], [1.5, 0.2]], arms: [[-1.2, -1.5], [0.9, 1.2]], mood: 'smile' }));
    for (let i = 0; i < 6; i++) { const q = (t * 1.6 + i / 6) % 1; if (p < 1) faded(ctx, 1 - q, () => dot(ctx, -40 + 60 * p - q * 46, 84 - Math.sin(q * Math.PI) * (12 + i * 3), 4, i % 2 ? GRASS : '#8FD9A6')); }
    ball(ctx, 54 + 30 * off, 78 - 26 * Math.sin(off * Math.PI), 12, off * 8);
  },
  throwingin(ctx, t, c, family, who) {
    // Throws the ball in with two hands, from behind the line.
    const loop = t % 2.6;
    const back = during(loop, 0.1, 1, 0.3);
    const go = smooth((loop - 0.9) / 0.22) * smooth((2.4 - loop) / 0.4);
    grass(ctx);
    box(ctx, -4, 86, 6, 8, 0, WHITE);
    const a = 3 - 0.55 * back - 1.2 * go;
    plays(ctx, -44, 38, 1, t, c, who, family, { legs: [[0.06, 0], [-0.08, -0.14]], arms: [[a, a], [a - 0.12, a - 0.12]], lean: -0.18 * back + 0.2 * go, mood: 'smile' });
    const p = clamp((loop - 1) / 0.85);
    const from = [-46 - 16 * back, -54 + 5 * back];
    const [x, y] = p > 0 ? [-40 + 140 * p, -52 - 60 * p + 150 * p * p] : from;
    if (p < 1) ball(ctx, x, y, 13, p * 8);
  },
  jugglingball(ctx, t, c, family, who) {
    // Keeps the ball in the air.
    const q = (t % 0.9) / 0.9;
    const side = Math.floor(t / 0.9) % 2;
    const kick = Math.max(0, Math.cos(q * TAU)) ** 3;
    grass(ctx);
    const up = [0.75 * kick, 0.95 * kick];
    plays(ctx, -14, 36, 1, t, c, who, family, { legs: side ? [up, [-0.06, -0.12]] : [[-0.06, -0.12], up], arms: [[-0.7, -0.9], [0.8, 1.1]], mood: 'smile' });
    ball(ctx, 24, 58 - 96 * Math.sin(q * Math.PI), 12, t * 5);
    words(ctx, String(1 + (Math.floor(t / 0.9) % 20)), 66, -52, 34, c.tones.yellow, family);
  },
  celebratinggoal(ctx, t, c, family, who) {
    // Slides on the knees with open arms.
    const loop = t % 3.4;
    const p = smooth(clamp(loop / 1.2));
    confetti(ctx, t, c);
    grass(ctx);
    for (let i = 0; i < 3; i++) if (p < 0.98) line(ctx, [[-84 + 50 * p, 66 + i * 8], [-60 + 50 * p, 66 + i * 8]], 4, c.line);
    plays(ctx, -40 + 40 * p, 58, 1.08, t, c, who, family, { legs: [[0.7, -1.5], [0.4, -1.6]], arms: [[-2 - 0.2 * wave(t, 0.7), -2.3], [2 + 0.2 * wave(t, 0.7), 2.3]], lean: -0.16, mood: 'laugh' });
    at(ctx, 0, -76, 1 + 0.06 * wave(t, 0.6), () => words(ctx, 'GOAL!', 0, 8, 38, c.tones.yellow, family));
  },
  liftingtrophy(ctx, t, c, family, who) {
    // Holds the cup up high while confetti falls.
    const p = smooth((t % 5) / 0.7) * smooth((5 - (t % 5)) / 0.4);
    const y = 50 - 142 * p;
    const x = 26 + 26 * Math.sin(p * Math.PI);
    const [w, more] = dressed(ctx, who, family);
    confetti(ctx, t, c);
    at(ctx, 0, 24, 0.78, () => {
      human(ctx, t, c, { hair: 'spiky', ...more, mood: 'laugh', left: [-x, y], right: [x, y] }, w);
      at(ctx, 0, y - 22, 0.56, () => cup(ctx, GOLD, DEEP, { foot: null }));
      for (const s of [-1, 1]) dot(ctx, s * x, y, 11, w ? c.skin : c.person);
    });
  },
  showingyellowcard: card('#FFD42E'),
  showingredcard: card('#E5283A'),
  blowingwhistle(ctx, t, c, family, who) {
    // The match starts or ends.
    const p = during(t % 2.6, 0.3, 2.1, 0.2);
    const h = [40 - 18 * p, 44 - 62 * p];
    human(ctx, t, c, { shirt: '#2E3140', hair: 'short', mood: 'smile', left: [-60, 40 - 70 * p], right: h, chest: () => shape(ctx, [[-15, 0], [15, 0], [0, 17]], '#F7E04B') }, who);
    if (p > 0.8) { box(ctx, 2, -27, 22, 12, 5, SILVER); for (const a of [-0.6, 0, 0.6]) line(ctx, [[46 + Math.cos(a) * 4, -22 + Math.sin(a) * 16], [46 + Math.cos(a) * (22 + 5 * wave(t, 0.2)), -22 + Math.sin(a) * 38]], 5, c.tones.yellow); }
    dot(ctx, ...h, 11, who ? c.skin : c.person);
  },
  wavingscarf(ctx, t, c, family, who) {
    // Swings a scarf over the head.
    const k = kit() ?? RED_KIT;
    const [w, more] = dressed(ctx, who, family);
    const a = t * 6;
    const h = [62 + Math.cos(a) * 10, -62 + Math.sin(a) * 8];
    human(ctx, t, c, { hair: 'curly', ...more, mood: 'laugh', left: [-58, -20 + 10 * wave(t, 0.7)], right: h }, w);
    for (let i = 0; i < 8; i++) { const r = 8 + i * 9; const b = a - i * 0.22; dot(ctx, h[0] + Math.cos(b) * r * 0.9 - 6, h[1] + Math.sin(b) * r * 0.38, 9, i % 2 ? k.second : k.main); }
    dot(ctx, ...h, 11, w ? c.skin : c.person);
  },
});

// ---- trophies ----

// A cup with two handles around 0, 0, about 150 high.
function cup(ctx, light, dark, { ears = 24, wide = 46, foot = '#5C4433' } = {}) {
  for (const s of [-1, 1]) curve(ctx, s * wide, -36, ears, s > 0 ? -1.7 : 1.4, s > 0 ? 1.7 : 4.9, 9, dark);
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.moveTo(-wide, -72);
  ctx.lineTo(wide, -72);
  ctx.bezierCurveTo(wide, -8, wide * 0.5, 16, 0, 20);
  ctx.bezierCurveTo(-wide * 0.5, 16, -wide, -8, -wide, -72);
  ctx.fill();
  faded(ctx, 0.5, () => line(ctx, [[-wide * 0.62, -58], [-wide * 0.56, -22]], 8, WHITE));
  box(ctx, -wide - 6, -78, wide * 2 + 12, 11, 5, dark);
  box(ctx, -8, 16, 16, 32, 0, dark);
  box(ctx, -26, 42, 52, 10, 4, light);
  if (foot) box(ctx, -38, 52, 76, 28, 5, foot);
}
const shine = (ctx, t, c, color = '#FFD43B') => turned(ctx, 0, -10, t * 0.25, () => { for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10; faded(ctx, 0.22, () => shape(ctx, [[Math.cos(a - 0.12) * 98, Math.sin(a - 0.12) * 98], [Math.cos(a + 0.12) * 98, Math.sin(a + 0.12) * 98], [0, 0]], color)); } });
const glints = (ctx, t) => [[-64, -82, 0], [68, -56, 0.35], [58, 24, 0.7]].forEach(([x, y, k]) => faded(ctx, Math.max(0, wave(t, 1.5, k)), () => star(ctx, x, y, 11, WHITE, t)));
function ribbons(ctx, t, [a, b], y = -18) {
  for (const s of [-1, 1]) for (const [i, color] of [a, b].entries()) { const w = wave(t, 2, i * 0.2) * 4; line(ctx, [[s * 48, y], [s * (56 + i * 10) + w, y + 38], [s * (50 + i * 12) - w, y + 80 - i * 12]], 8, color); }
}
export const TROPHIES = withBright({
  leaguetrophy(ctx, t, c) {
    // For the champions of a league: silver, with a star on top and ribbons.
    shine(ctx, t, c, '#B79CFF');
    ribbons(ctx, t, ['#7B3FE4', '#FFFFFF']);
    cup(ctx, SILVER, STEEL, { wide: 42, foot: '#4B2A8C' });
    ctx.fillStyle = SILVER; ctx.beginPath(); ctx.arc(0, -76, 30, Math.PI, 0); ctx.fill();
    star(ctx, 0, -94 + wave(t, 2) * 1, 13, GOLD);
    glints(ctx, t);
  },
  europeancup(ctx, t, c) {
    // For the champions of Europe: a round silver bowl under a ring of stars.
    shine(ctx, t, c, '#7FB6FF');
    oval(ctx, 0, -18, 50, 50, SILVER); box(ctx, -40, -76, 80, 14, 6, STEEL); box(ctx, -30, -66, 60, 14, 0, SILVER);
    for (const s of [-1, 1]) line(ctx, [[s * 36, -70], [s * 62, -48], [s * 58, -8], [s * 40, 10]], 9, STEEL);
    faded(ctx, 0.6, () => curve(ctx, 0, -18, 38, 2.6, 3.9, 8, WHITE));
    star(ctx, 0, -16, 20, '#2C5FD0');
    box(ctx, -9, 30, 18, 22, 0, STEEL); box(ctx, -36, 50, 72, 30, 6, '#173A7A');
    for (let i = 0; i < 8; i++) { const a = t * 0.6 + (i * TAU) / 8; const y = -30 + Math.sin(a) * 18; if (Math.sin(a) > -0.2) star(ctx, Math.cos(a) * 88, y, 7, '#FFFFFF', a); }
    glints(ctx, t);
  },
  europatrophy(ctx, t, c) {
    // The second cup of Europe: a tall vase with orange bands.
    shine(ctx, t, c, '#FFA94D');
    shape(ctx, [[-34, -84], [34, -84], [44, -50], [28, 14], [16, 46], [-16, 46], [-28, 14], [-44, -50]], SILVER);
    shape(ctx, [[-44, -50], [44, -50], [38, -26], [-38, -26]], '#F47B20'); shape(ctx, [[-31, 4], [31, 4], [26, 20], [-26, 20]], '#F47B20');
    for (const x of [-14, 14]) line(ctx, [[x, -80], [x * 0.7, 40]], 2.5, STEEL);
    box(ctx, -40, 46, 80, 34, 5, '#2B2B33'); glints(ctx, t);
  },
  conferencetrophy(ctx, t, c) {
    // The third cup of Europe: silver with green lines around it.
    shine(ctx, t, c, '#5FD474');
    shape(ctx, [[-22, 50], [22, 50], [46, -84], [-46, -84]], SILVER);
    for (let i = 0; i < 6; i++) { const y = 34 - i * 21; const w = 24 + (50 - y) * 0.17; line(ctx, [[-w + 2, y], [w - 2, y - 12]], 6, i % 2 ? '#12A150' : '#0B6E38'); }
    box(ctx, -50, -90, 100, 10, 4, STEEL); box(ctx, -36, 50, 72, 30, 5, '#10291B'); glints(ctx, t);
  },
  domesticcup(ctx, t, c) {
    // The cup of a country: old and silver, with a lid and red ribbons.
    shine(ctx, t, c, '#FF8A8A');
    ribbons(ctx, t, ['#D9202E', '#FFFFFF']);
    cup(ctx, SILVER, STEEL, { ears: 28, wide: 44, foot: '#2B2B33' });
    shape(ctx, [[-44, -78], [44, -78], [12, -92], [-12, -92]], SILVER); dot(ctx, 0, -95, 7, STEEL);
    box(ctx, -20, 59, 40, 14, 2, SILVER); glints(ctx, t);
  },
  leaguecup(ctx, t, c) {
    // A small cup with green and white ribbons.
    shine(ctx, t, c, '#7CF0D8');
    ribbons(ctx, t, ['#12A150', '#FFFFFF'], -8);
    at(ctx, 0, 12, 0.9, () => cup(ctx, SILVER, STEEL, { ears: 32, wide: 36, foot: '#0E5E38' }));
    star(ctx, 0, -28, 15, '#12A150'); glints(ctx, t);
  },
  supercup(ctx, t, c) {
    // A shield of silver, for one match between two champions.
    shine(ctx, t, c);
    at(ctx, 0, -2, 0.94, () => { ctx.fillStyle = STEEL; shield(ctx, 1); ctx.fill(); ctx.fillStyle = SILVER; shield(ctx, 0.88); ctx.fill(); });
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i * TAU) / 9; dot(ctx, Math.cos(a) * 46, -8 + Math.sin(a) * 46, 5, STEEL); }
    dot(ctx, 0, -8, 32, GOLD); ring(ctx, 0, -8, 32, 5, DEEP); ball(ctx, 0, -8, 20, t * 0.5); glints(ctx, t);
  },
  goldenboot(ctx, t, c) {
    // For the player with the most goals.
    shine(ctx, t, c);
    at(ctx, 0, -14 + wave(t, 2.4) * 3, 1, () => boot(ctx, GOLD, DEEP));
    box(ctx, -52, 46, 104, 12, 4, DEEP); box(ctx, -44, 58, 88, 26, 5, '#5C4433'); glints(ctx, t);
  },
  goldenglove(ctx, t, c) {
    // For the best goalkeeper.
    shine(ctx, t, c);
    at(ctx, 0, -12 + wave(t, 2.4) * 3, 1, () => { box(ctx, -30, -20, 60, 56, 16, GOLD); for (const [i, h] of [30, 38, 36, 26].entries()) box(ctx, -30 + i * 15.4, -20 - h, 13.6, h + 16, 7, GOLD); line(ctx, [[34, 18], [50, -8]], 16, GOLD); box(ctx, -32, 32, 64, 16, 5, DEEP); for (let i = 0; i < 3; i++) line(ctx, [[-17 + i * 15.4, -20], [-17 + i * 15.4, 0]], 2.5, DEEP); });
    box(ctx, -44, 58, 88, 26, 5, '#5C4433'); box(ctx, -52, 46, 104, 12, 4, DEEP); glints(ctx, t);
  },
  bestplayer(ctx, t, c, family) {
    // The player of the match.
    shine(ctx, t, c);
    for (const s of [-1, 1]) shape(ctx, [[s * 8, 30], [s * 42, 26], [s * 50, 92], [s * 30, 78], [s * 14, 94]], s > 0 ? '#C8323C' : '#E23D45');
    const k = 1 + 0.03 * wave(t, 1.6);
    at(ctx, 0, -18, k, () => { star(ctx, 0, 0, 74, DEEP); star(ctx, 0, 0, 64, GOLD); words(ctx, 'MVP', 0, 13, 34, '#7A4B00', family); });
    glints(ctx, t);
  },
});

function boot(ctx, color, dark) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-62, -44);
  ctx.quadraticCurveTo(-34, -30, -14, -44);
  ctx.quadraticCurveTo(8, -6, 52, 2);
  ctx.quadraticCurveTo(82, 8, 78, 34);
  ctx.lineTo(-60, 34);
  ctx.quadraticCurveTo(-72, 0, -62, -44);
  ctx.fill();
  box(ctx, -62, 30, 140, 9, 4, dark);
  for (const x of [-50, -30, 18, 40, 60]) box(ctx, x, 38, 9, 12, 2, dark);
  for (let i = 0; i < 4; i++) line(ctx, [[-10 + i * 13, -30 + i * 9], [-22 + i * 13, -16 + i * 8]], 4, WHITE);
  line(ctx, [[-46, 18], [-20, -2], [10, 20]], 6, dark);
}

// ---- things of a match ----

const FIELD = { base: '#2F9E55', light: '#37AE60' };
// A pitch from above, standing, with the middle at 0, 0.
function field(ctx, w, h) {
  box(ctx, -w / 2, -h / 2, w, h, 6, FIELD.base);
  for (let i = 0; i < 4; i++) box(ctx, -w / 2, -h / 2 + (2 * i * h) / 8, w, h / 8, i ? 0 : [6, 6, 0, 0], FIELD.light);
  const m = 6;
  const pen = (pts) => line(ctx, pts, 2.2, 'rgba(255,255,255,.85)');
  pen([[-w / 2 + m, -h / 2 + m], [w / 2 - m, -h / 2 + m], [w / 2 - m, h / 2 - m], [-w / 2 + m, h / 2 - m], [-w / 2 + m, -h / 2 + m]]);
  pen([[-w / 2 + m, 0], [w / 2 - m, 0]]);
  ring(ctx, 0, 0, w * 0.14, 2.2, 'rgba(255,255,255,.85)');
  for (const s of [-1, 1]) pen([[-w * 0.24, s * (h / 2 - m)], [-w * 0.24, s * (h / 2 - m - h * 0.13)], [w * 0.24, s * (h / 2 - m - h * 0.13)], [w * 0.24, s * (h / 2 - m)]]);
}
export const ROWS = [4, 3, 3];
// Where the 11 players of a formation stand, from 0 to 1. The goalkeeper is first.
export function places(rows) {
  const all = [[0.5, 0.92]];
  rows.forEach((n, i) => { for (let k = 0; k < n; k++) all.push([(k + 0.5) / n * (n > 3 ? 0.94 : 0.8) + (n > 3 ? 0.03 : 0.1), 0.72 - (i * 0.58) / Math.max(1, rows.length - 1)]); });
  return all;
}

export const FOOTBALL = withBright({
  scoreboard(ctx, t, c, family) {
    // Two teams, and goals that go up to the result.
    const { teams = ['Home', 'Away'], score = [2, 1] } = chosen() ?? {};
    const [a, b] = teams.map(teamFor);
    const all = score[0] + score[1];
    const step = Math.min(0.9, 3.2 / Math.max(1, all));
    const goals = clamp((t - 0.7) / (step * Math.max(1, all))) * all;
    const now = Math.floor(goals + 1e-6);
    const first = Math.min(score[0], Math.ceil(now * (score[0] / Math.max(1, all))));
    const show = now >= all ? score : [first, Math.min(score[1], now - first)];
    box(ctx, -98, -62, 196, 124, 14, INK); box(ctx, -92, -56, 184, 112, 10, '#1F2540');
    at(ctx, -68, -14, 0.31, () => badge(ctx, a, family, t)); at(ctx, 68, -14, 0.31, () => badge(ctx, b, family, t));
    const hit = goals - now < 0.25 && now > 0 && now < all ? 1.12 : 1;
    at(ctx, 0, -2, hit, () => fit(ctx, `${show[0]} - ${show[1]}`, 0, 11, 38, 80, GOLD, family));
    fit(ctx, a.name, -62, 40, 18, 56, WHITE, family); fit(ctx, b.name, 62, 40, 18, 56, WHITE, family);
    if (t % 1 < 0.6) dot(ctx, 0, 40, 5, '#E5283A');
    for (const s of [-1, 1]) line(ctx, [[s * 62, 62], [s * 62, 92]], 8, c.line);
  },
  formation(ctx, t, c, family) {
    // The players run to their places.
    const rows = chosen()?.rows ?? ROWS;
    field(ctx, 136, 192);
    places(rows).forEach(([x, y], i) => {
      const p = smooth((t - 0.2 - i * 0.09) / 0.5);
      const [a, b] = mixPoint([0, 0], [-62 + 124 * x, -88 + 176 * y], p);
      const w = p >= 1 ? wave(t, 3, i * 0.17) * 1.2 : 0;
      dot(ctx, a + w, b, 11, INK); dot(ctx, a + w, b, 9.4, i ? '#E23D45' : '#FFD43B');
      words(ctx, String(i + 1), a + w, b + 4, 11, i ? WHITE : INK, family);
    });
  },
  stadium(ctx, t, c) {
    // Lights over full stands.
    ctx.fillStyle = '#3B4A6B'; ctx.beginPath(); ctx.ellipse(0, 20, 98, 62, 0, 0, TAU); ctx.fill();
    for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const a = Math.PI + (i / 25) * Math.PI; dot(ctx, Math.cos(a) * (92 - r * 9), 16 + Math.sin(a) * (52 - r * 8) - Math.max(0, wave(t, 2, i * 0.08)) * 4, 3.4, [c.tones.red, WHITE, c.tones.yellow, c.tones.blue][(i + r) % 4]); }
    ctx.fillStyle = FIELD.base; ctx.beginPath(); ctx.ellipse(0, 34, 70, 34, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 34, 60, 27, 0, 0, TAU); ctx.moveTo(0, 7); ctx.lineTo(0, 61); ctx.moveTo(16, 34); ctx.ellipse(0, 34, 16, 8, 0, 0, TAU); ctx.stroke();
    ball(ctx, 40 * wave(t, 4), 34 + 10 * wave(t, 2.7), 4.5, t * 6);
    for (const s of [-1, 1]) {
      faded(ctx, 0.16 + 0.06 * wave(t, 1.3), () => shape(ctx, [[s * 76, -78], [s * 88, -70], [s * 30, 50], [s * -40, 40]], '#FFF3B0'));
      line(ctx, [[s * 86, 10], [s * 86, -66]], 6, STEEL); box(ctx, s * 86 - 15, -88, 30, 22, 4, '#2E3140');
      for (const x of [-7, 7]) for (const y of [-82, -72]) dot(ctx, s * 86 + x, y, 3.6, '#FFF3B0');
    }
  },
  footballgoal(ctx, t, c, family) {
    // The ball hits the net.
    const loop = t % 2.8;
    const p = clamp((loop - 0.3) / 0.6);
    const push = during(loop, 0.85, 1.6, 0.18);
    for (let i = 0; i <= 8; i++) { const x = -80 + i * 20; line(ctx, [[x, -58], [x + (28 - x) * 0.18 * push, 0], [x, 74]], 1.8, c.line); }
    for (let i = 0; i <= 6; i++) { const y = -56 + i * 21; line(ctx, [[-80, y], [28, y + (-14 - y) * 0.22 * push], [80, y]], 1.8, c.line); }
    line(ctx, [[-84, 78], [-84, -62], [84, -62], [84, 78]], 9, c.front);
    grass(ctx);
    const [x, y] = mixPoint([-60, 96], [28, -14], p);
    at(ctx, x, loop > 1.3 ? Math.min(76, -14 + 120 * (loop - 1.3) ** 2) : y, 1.7 - 0.7 * p, () => ball(ctx, 0, 0, 14, loop * 7));
    faded(ctx, during(loop, 1, 2.6, 0.2), () => at(ctx, 0, -78, 1 + 0.06 * wave(t, 0.5), () => words(ctx, 'GOAL!', 0, 8, 32, c.tones.yellow, family)));
  },
  soccerball(ctx, t) {
    // A football jumps and turns.
    const h = Math.abs(Math.sin(t * 2.6));
    faded(ctx, 0.35 - 0.15 * h, () => oval(ctx, 0, 88, 46 - 14 * h, 7, INK));
    ball(ctx, 0, 34 - 44 * h, 52, t * 1.6);
  },
  footballshirt(ctx, t, c, family) {
    // The shirt of a team.
    const k = kit() ?? RED_KIT;
    turned(ctx, 0, -84, wave(t, 3) * 0.05, () => {
      curve(ctx, 0, -6, 8, 2.6, 6.8, 4, STEEL); line(ctx, [[0, 2], [-30, 14], [30, 14], [0, 2]], 4, STEEL);
      const arms = k.kit === 'sleeves' ? k.second : k.main;
      const outline = [[-26, 10], [-52, 20], [-92, 62], [-66, 86], [-50, 70], [-50, 166], [50, 166], [50, 70], [66, 86], [92, 62], [52, 20], [26, 10], [0, 26]];
      line(ctx, [...outline, outline[0]], 9, INK);
      shape(ctx, outline, k.main);
      for (const s of [-1, 1]) shape(ctx, [[s * 52, 20], [s * 92, 62], [s * 66, 86], [s * 50, 70]], arms);
      ctx.save(); ctx.beginPath(); ctx.rect(-50, 20, 100, 146); ctx.clip(); cloth(ctx, k, -50, 0, 100, 170); ctx.restore();
      shape(ctx, [[-26, 10], [26, 10], [0, 30]], INK);
      numbered(ctx, '10', 0, 128, 62, k, family);
    });
  },
  footballboots(ctx, t, c) {
    // A pair of boots, ready to play.
    at(ctx, -10, -34 + wave(t, 2) * 2, 0.86, () => boot(ctx, c.tones.blue, INK));
    at(ctx, 14, 36 - Math.max(0, wave(t, 1.2)) * 8, 1, () => boot(ctx, c.tones.orange, INK));
  },
  whistle(ctx, t, c) {
    // The referee blows.
    const p = during(t % 2, 0.2, 1.5, 0.15);
    turned(ctx, -6, 14, -0.2 + 0.05 * p * wave(t, 0.12), () => { box(ctx, -78, -36, 96, 34, 8, SILVER); dot(ctx, 16, 6, 44, SILVER); dot(ctx, 16, 6, 30, STEEL); dot(ctx, 16 + 12 * Math.cos(t * 20 * (p > 0 ? 1 : 0)), 6 + 12 * Math.sin(t * 20 * (p > 0 ? 1 : 0)), 11, c.tones.red); box(ctx, -28, -40, 24, 14, 2, INK); ring(ctx, 66, 16, 10, 6, STEEL); });
    for (const a of [-1.9, -1.45, -1]) faded(ctx, p, () => line(ctx, [[-18 + Math.cos(a) * 48, -10 + Math.sin(a) * 44], [-18 + Math.cos(a) * 80, -10 + Math.sin(a) * 78]], 7, c.tones.yellow));
  },
  yellowcard: (ctx, t, c) => bigCard(ctx, t, c, '#FFD42E'),
  redcard: (ctx, t, c) => bigCard(ctx, t, c, '#E5283A'),
  cornerflag(ctx, t, c) {
    // A flag in the corner, and the ball next to it.
    shape(ctx, [[-96, 92], [96, 92], [96, 58], [-30, 58]], FIELD.base);
    line(ctx, [[-30, 58], [96, 58]], 4, WHITE); line(ctx, [[-30, 58], [-94, 92]], 4, WHITE);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(-30, 58, 44, 22, 0, 0, 2.6); ctx.stroke();
    line(ctx, [[-30, 58], [-30, -86]], 7, c.front);
    const w = (x) => Math.sin(t * 5 - x * 0.06) * 5 * (x / 60);
    shape(ctx, [[-28, -84], [6, -80 + w(30)], [44, -60 + w(66)], [6, -44 + w(30)], [-28, -34]], c.tones.red);
    ball(ctx, 16, 66, 15, 0.4);
  },
  varcheck(ctx, t, c, family) {
    // The goal is looked at again on a screen.
    const loop = t % 5;
    box(ctx, -92, -72, 184, 122, 12, INK); box(ctx, -84, -64, 168, 106, 6, FIELD.base);
    for (let i = 0; i < 4; i++) box(ctx, -84 + i * 42, -64, 21, 106, 0, FIELD.light);
    const p = loop < 3.4 ? 0.5 + 0.5 * Math.sin(loop * 2.6) : 1;
    line(ctx, [[36, -64], [36, 42]], 3, '#FFD43B');
    figure(ctx, -34 + 40 * p, 8, 0.52, t, c, null, { shirt: '#E23D45', ...stride(p * 8, 0.9), mood: 'smile' });
    ball(ctx, 6 + 46 * p, 32, 6, p * 9);
    box(ctx, -80, -60, 48, 24, 4, INK); words(ctx, 'VAR', -56, -42, 18, WHITE, family);
    if (loop < 3.4) faded(ctx, t % 0.8 < 0.5 ? 1 : 0.2, () => dot(ctx, 70, -50, 6, '#E5283A'));
    faded(ctx, smooth((loop - 3.5) / 0.25) * smooth((5 - loop) / 0.25), () => { dot(ctx, 0, -10, 32, '#1FA35A'); tick(ctx, 0, -10, 18, 9, WHITE); });
    box(ctx, -10, 50, 20, 26, 0, c.line); box(ctx, -44, 74, 88, 12, 5, c.line);
  },
  substitution(ctx, t, c, family) {
    // One player goes off and another comes on.
    const lit = t % 1.4 < 1.1 ? 1 : 0.45;
    box(ctx, -92, -70, 184, 104, 14, INK);
    for (const [x, n, color, up] of [[-44, '7', '#FF5A5F', -1], [44, '10', '#3DDC84', 1]]) {
      box(ctx, x - 40, -62, 80, 88, 8, '#1C2233');
      faded(ctx, lit, () => words(ctx, n, x, 6, 56, color, family));
      const y = 64 + 6 * wave(t, 1) * up;
      line(ctx, [[x, y + 14 * up], [x, y - 14 * up]], 8, color); line(ctx, [[x - 12, y - 4 * up], [x, y - 16 * up], [x + 12, y - 4 * up]], 8, color);
    }
    line(ctx, [[0, 34], [0, 92]], 8, c.line);
  },
  matchclock(ctx, t, c, family) {
    // The time of the match.
    for (const [x, a] of [[0, 0], [34, 0.6], [-34, -0.6]]) turned(ctx, x, -62, a, () => box(ctx, -8, -22, 16, 18, 4, STEEL));
    dot(ctx, 0, 14, 76, INK); dot(ctx, 0, 14, 66, WHITE);
    ctx.strokeStyle = c.tones.green; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 14, 56, -Math.PI / 2, -Math.PI / 2 + TAU * (0.02 + 0.98 * ((t % 4) / 4))); ctx.stroke();
    words(ctx, "90'", 0, 30, 46, INK, family);
  },
  possession(ctx, t, c, family) {
    // How long each team had the ball.
    const share = chosen()?.percent ?? 60;
    const now = 50 + (share - 50) * smooth((t - 0.3) / 1.4);
    const cut = -Math.PI / 2 + (TAU * now) / 100;
    ctx.lineCap = 'butt'; ctx.lineWidth = 28;
    ctx.strokeStyle = '#4C8DF0'; ctx.beginPath(); ctx.arc(0, -8, 66, cut + 0.05, Math.PI * 1.5 - 0.05); ctx.stroke();
    ctx.strokeStyle = '#E23D45'; ctx.beginPath(); ctx.arc(0, -8, 66, -Math.PI / 2 + 0.05, cut - 0.05); ctx.stroke();
    ball(ctx, 0, -8, 30, t);
    words(ctx, `${Math.round(100 - now)}%`, -56, 96, 28, '#4C8DF0', family); words(ctx, `${Math.round(now)}%`, 56, 96, 28, '#E23D45', family);
  },
  leaguetable(ctx, t, c, family) {
    // One team climbs to the top.
    const loop = t % 6;
    const at4 = Math.min(3, Math.max(0, (loop - 0.8) / 0.9)) * smooth((6 - loop) / 0.3);
    const place = Math.floor(at4) + smooth((at4 % 1) / 0.6);
    box(ctx, -94, -88, 188, 176, 12, c.pale ?? '#E8EDF6');
    const colors = ['#4C8DF0', '#F5A800', '#8B6BEF', '#E23D45'];
    colors.forEach((color, i) => {
      const y = i === 3 ? 3 - place : i + clamp(place - (2 - i));
      const top = -80 + y * 41;
      const me = i === 3;
      box(ctx, -86, top, 172, 36, 7, me ? '#FFE9A8' : WHITE);
      words(ctx, String(Math.round(y) + 1), -68, top + 26, 22, INK, family);
      at(ctx, -38, top + 18, 0.17, () => badge(ctx, { main: color, second: WHITE, kit: 'plain', short: '' }, family));
      box(ctx, -18, top + 12, me ? 56 : 44, 12, 5, me ? '#E23D45' : '#B8C3D4');
      words(ctx, String(me ? 40 + Math.round(place) * 3 : 48 - i * 3), 66, top + 26, 21, INK, family);
    });
  },
  knockout(ctx, t, c) {
    // Eight teams, four, two, and one winner.
    const p = (t % 6) / 1.1;
    const level = (i, n) => { const y = -84 + ((i + 0.5) * 168) / n; return y; };
    const lit = [0, 0, 0];
    [8, 4, 2].forEach((n, k) => {
      const x = -84 + k * 50;
      for (let i = 0; i < n; i++) {
        const y = level(i, n);
        const wins = i === lit[k];
        const on = clamp(p - k * 1.2 - 0.5);
        line(ctx, [[x + 9, y], [x + 28, y], [x + 28, level(Math.floor(i / 2), n / 2)], [x + 50, level(Math.floor(i / 2), n / 2)]], 4, wins && on > 0.5 ? GOLD : c.line);
        faded(ctx, k ? 0.25 + 0.75 * clamp(p - (k - 1) * 1.2 - 0.9) : 1, () => dot(ctx, x, y, 10, wins ? '#E23D45' : ['#4C8DF0', '#8B6BEF', '#40B35A', '#F5A800'][i % 4]));
      }
    });
    const end = smooth((p - 3.2) / 0.5) * smooth((5.4 - p) / 0.3);
    at(ctx, 72, 2, 0.32 + 0.08 * end, () => cup(ctx, GOLD, DEEP));
    if (end > 0) for (let i = 0; i < 6; i++) { const a = t + (i * TAU) / 6; faded(ctx, end, () => star(ctx, 70 + Math.cos(a) * 28, -4 + Math.sin(a) * 42, 5, c.tones.yellow, a)); }
  },
  offside(ctx, t, c, family) {
    // The attacker is behind the last defender when the ball is passed.
    const loop = t % 5;
    const run = smooth((loop - 0.4) / 1);
    box(ctx, -94, -62, 188, 128, 8, FIELD.base);
    for (let i = 0; i < 4; i++) box(ctx, -94 + i * 47, -62, 23.5, 128, 0, FIELD.light);
    line(ctx, [[92, -26], [70, -26], [70, 30], [92, 30]], 3, WHITE);
    const last = 22;
    faded(ctx, smooth((loop - 1.4) / 0.3), () => { faded(ctx, 0.35, () => box(ctx, last, -62, 72, 128, 0, '#E5283A')); line(ctx, [[last, -62], [last, 66]], 4, '#FFD43B'); });
    for (const [x, y] of [[last - 9, 30], [-4, -34], [82, 2]]) { dot(ctx, x, y, 10, INK); dot(ctx, x, y, 8.4, '#4C8DF0'); }
    const me = [-8 + 58 * run, -12];
    for (const [x, y] of [[-66, 18], me]) { dot(ctx, x, y, 10, INK); dot(ctx, x, y, 8.4, '#E23D45'); }
    const p = clamp((loop - 1.4) / 0.8);
    ball(ctx, ...mixPoint([-52, 18], [me[0] - 12, me[1] + 8], p), 6, p * 8);
    faded(ctx, smooth((loop - 2.4) / 0.25) * smooth((5 - loop) / 0.3), () => { box(ctx, -64, -96, 128, 32, 8, '#E5283A'); fit(ctx, 'OFFSIDE', 0, -72, 24, 118, WHITE, family); });
  },
  penaltyshootout(ctx, t, c) {
    // Five kicks for each team.
    const loop = t % 8;
    box(ctx, -96, -58, 192, 116, 14, INK);
    [[1, 1, 0, 1, 1], [1, 0, 1, 1, 0]].forEach((kicks, row) => {
      const y = -27 + row * 54;
      at(ctx, -74, y, 0.18, () => badge(ctx, { main: row ? '#4C8DF0' : '#E23D45', second: WHITE, kit: 'plain', short: '' }, 'sans-serif'));
      kicks.forEach((good, i) => {
        const x = -36 + i * 28;
        ring(ctx, x, y, 11, 3, STEEL);
        const p = smooth((loop - 0.5 - (i * 2 + row) * 0.6) / 0.2);
        if (p > 0) at(ctx, x, y, p, () => { dot(ctx, 0, 0, 12, good ? '#1FA35A' : '#E5283A'); (good ? tick : cross)(ctx, 0, 0, good ? 6 : 4.5, 4, WHITE); });
      });
    });
    ball(ctx, 0, 80, 12, t * 2);
  },
  club(ctx, t, c, family) {
    // A badge for any team, with your own letters.
    at(ctx, 0, 0, 1 + 0.02 * wave(t, 2.6), () => badge(ctx, { main: '#1F6FD1', second: WHITE, kit: 'plain', short: wordOf('FC'), name: wordOf('FC') }, family, t));
  },
});

function bigCard(ctx, t, c, color) {
  const p = smooth((t % 4) / 0.4);
  const y = 60 * (1 - p);
  turned(ctx, 4, 70, 0.1 + 0.04 * wave(t, 1.8), () => {
    box(ctx, -42, -150 + y, 84, 116, 9, INK); box(ctx, -38, -146 + y, 76, 108, 7, color);
    faded(ctx, 0.45, () => shape(ctx, [[-30, -138 + y], [-8, -138 + y], [-30, -96 + y]], WHITE));
    line(ctx, [[0, 40], [0, -26 + y]], 34, '#2E3140'); dot(ctx, 0, -34 + y, 21, c.person); for (let i = 0; i < 3; i++) box(ctx, -20 + i * 13, -58 + y, 12, 26, 6, c.person);
  });
  if (p >= 1) for (const a of [-2.7, -0.45]) line(ctx, [[12 + Math.cos(a) * 62, -22 + Math.sin(a) * 74], [12 + Math.cos(a) * 78, -22 + Math.sin(a) * 94]], 6, color);
}
