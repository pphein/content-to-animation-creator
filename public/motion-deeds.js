// More things people do, for work, faith, sport and home. `who` works as in
// motion-actions.js: "teacher presenting" or "grandma praying".
import { INK, WHITE, human, oval, star, wheel, withBright } from './motion-bright.js';
import { TAU, arrow, at, box, clamp, dot, during, faded, line, ring, shape, smooth, tick, wave, words, chosen, fit } from './motion-parts.js';
import { curve, drop, heart, stride } from './motion-figure.js';
import { figure, ground, phoneBack, reach } from './motion-actions.js';

const STEEL = '#8A95A8';
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const hand = (ctx, c, [x, y]) => dot(ctx, x, y, 11, c.skin);
const floor = (ctx, c, y = 88) => line(ctx, [[-94, y], [94, y]], 6, c.line);
const STAND = [[0.12, 0.05], [-0.12, -0.05]];

export const DEEDS_MORE = withBright({
  presenting(ctx, t, c, family, who) {
    // Points at a chart that grows.
    const p = smooth((t % 5) / 2) * smooth((5 - (t % 5)) / 0.4);
    box(ctx, -98, -92, 118, 96, 7, STEEL);
    box(ctx, -92, -86, 106, 84, 4, WHITE);
    ['blue', 'green', 'orange', 'red'].forEach((n, i) => { const h = (18 + i * 13) * p; box(ctx, -82 + i * 23, -12 - h, 16, h, 3, c.tones[n]); });
    line(ctx, [[-39, 6], [-39, 40]], 6, STEEL);
    line(ctx, [[-64, 92], [-39, 38], [-14, 92]], 6, STEEL);
    const h = [-42, 24 + wave(t, 1.8) * 5];
    at(ctx, 48, 22, 0.78, () => { human(ctx, t, c, { shirt: c.tones.blue, hair: 'parted', mood: 'talk', left: h }, who); });
    line(ctx, [[48 + h[0] * 0.78, 22 + h[1] * 0.78], [-14, -20 + wave(t, 1.8) * 4]], 4, c.brown);
    dot(ctx, 48 + h[0] * 0.78, 22 + h[1] * 0.78, 9, c.skin);
  },
  painting(ctx, t, c, family, who) {
    // Paints a wall with a roller.
    const p = clamp((t % 6) / 5);
    const w = 70 + 118 * p;
    const y = -44 + wave(t, 1.3) * 34;
    box(ctx, -94, -94, 188, 130, 4, c.pale);
    box(ctx, -94, -94, w, 130, 4, c.tones.blue);
    const x = -94 + w;
    at(ctx, x - 50, 34, 0.68, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'short', right: [58, (y + 44) * 0.6 - 6] }, who));
    box(ctx, x - 8, y - 24, 16, 48, 6, c.tones.blue);
    box(ctx, x - 8, y - 24, 6, 48, 3, '#2F78C4');
    const hx = x - 11;
    line(ctx, [[hx, 34 + ((y + 44) * 0.6 - 6) * 0.68], [x, y + 30], [x, y + 24]], 5, STEEL);
    dot(ctx, hx, 34 + ((y + 44) * 0.6 - 6) * 0.68, 8, c.skin);
  },
  planting(ctx, t, c, family, who) {
    // Puts a young tree in the ground, and it grows.
    const g = smooth(((t % 5) - 0.8) / 2.2) * smooth((5 - (t % 5)) / 0.4);
    const bend = wave(t, 1.8) * 0.05;
    figure(ctx, -36, 42, 0.92, t, c, who, { shirt: c.tones.green, lean: 0.42 + bend, legs: [reach(16, 46), reach(-14, 47)], arms: [[1.0, 0.7], [0.85, 0.5]] });
    oval(ctx, 50, 90, 32, 11, c.brown);
    line(ctx, [[50, 84], [50, 74 - 66 * g]], 6, '#8D5A34');
    for (const [y, s, k] of [[0.35, 1, 0.8], [0.55, -1, 0.9], [0.75, 1, 1], [1, -1, 0.9], [1.05, 1, 0.8]]) oval(ctx, 50 + s * 13 * g, 76 - 66 * g * y, 15 * g * k, 8 * g * k, c.tones.green, s * -0.5);
    floor(ctx, c, 94);
  },
  digging(ctx, t, c, family, who) {
    // Digs with a spade, and earth flies.
    const p = (t % 1.8) / 1.8;
    const lift = during(p, 0.35, 0.85, 0.2);
    const k = [30 + 14 * lift, 66 - 28 * lift];
    figure(ctx, -34, 40, 0.94, t, c, who, { shirt: c.tones.orange, lean: 0.4 - 0.22 * lift, legs: [reach(18, 46), reach(-16, 46)], arms: [[0.75 + 0.5 * lift, 0.9 + 0.3 * lift], [0.4 + 0.5 * lift, 1 + 0.2 * lift]] });
    turned(ctx, ...k, 0.75 - 0.55 * lift, () => { line(ctx, [[-54, -10], [2, 0]], 6, c.brown); shape(ctx, [[0, -12], [18, -10], [30, 0], [18, 11], [0, 12]], STEEL); if (lift > 0.3) oval(ctx, 14, -9, 13, 7, '#8D5A34'); });
    for (let i = 0; i < 4; i++) { const q = clamp((p - 0.62) / 0.36); if (q > 0 && q < 1) dot(ctx, 58 + q * (14 + i * 6), 30 - Math.sin(q * 2.6) * (30 + i * 6) + q * 44, 4, '#8D5A34'); }
    oval(ctx, 82, 88, 17, 13, '#8D5A34');
    floor(ctx, c, 92);
  },
  fishing(ctx, t, c, family, who) {
    // Waits on a pier until a fish bites.
    const bite = during(t % 5, 2.6, 4.6, 0.4);
    shape(ctx, [...Array.from({ length: 21 }, (_, i) => [-98 + i * 9.8, 62 + Math.sin(i * 0.8 + t * 2) * 4]), [98, 98], [-98, 98]], c.tones.blue);
    for (const x of [-84, -34]) box(ctx, x, 40, 10, 58, 0, '#8D5A34');
    box(ctx, -98, 32, 86, 12, 3, c.brown);
    figure(ctx, -46, 24, 0.88, t, c, who, { shirt: c.tones.yellow, mood: bite > 0.5 ? 'laugh' : 'smile', legs: [[1.5, 0.15 + wave(t, 2) * 0.12], [1.35, -0.05 - wave(t, 2) * 0.12]], arms: [[0.9, 1.5], [0.8, 1.4]] });
    const tip = [62, -52 + 10 * bite];
    line(ctx, [[-16, 2], tip], 4.5, c.brown);
    line(ctx, [tip, [66, 58 - 60 * bite]], 2, c.front);
    if (bite > 0.05) turned(ctx, 66, 66 - 60 * bite, Math.PI / 2 + wave(t, 0.4) * 0.3, () => { oval(ctx, 10, 0, 17, 10, c.tones.orange); shape(ctx, [[24, 0], [37, -10], [37, 10]], c.tones.orange); dot(ctx, 1, -3, 2.4, INK); });
    else { dot(ctx, 66, 58 + wave(t, 1.4) * 2, 6, c.tones.red); }
  },
  meditating(ctx, t, c, family, who) {
    // Sits with crossed legs and breathes.
    const p = 0.5 + 0.5 * wave(t, 4);
    for (let i = 0; i < 3; i++) faded(ctx, (0.4 - i * 0.1) * (0.5 + 0.5 * p), () => ring(ctx, 0, -8, 62 + i * 14 + p * 6, 4, c.tones[['yellow', 'orange', 'pink'][i]]));
    oval(ctx, 0, 92, 84, 9, c.tones.purple);
    at(ctx, 0, 6 - p * 3, 0.76, () => {
      human(ctx, t, c, { shirt: c.tones.orange, hair: 'short', mood: 'smile', left: [-62, 70], right: [62, 70] }, who);
    });
    for (const s of [-1, 1]) line(ctx, [[s * 24, 76], [s * 62, 80], [s * -8, 88]], 21, c.front);
    for (const s of [-1, 1]) { oval(ctx, s * 16, 92, 14, 7, c.skin); dot(ctx, s * 50, 62, 9, c.skin); }
  },
  praying(ctx, t, c, family, who) {
    // Holds the hands together before a candle and flowers.
    const p = 0.5 + 0.5 * wave(t, 3.4);
    human(ctx, t, c, { shirt: c.tones.yellow, hair: 'bun', left: [-7, 38], right: [7, 38] }, who);
    turned(ctx, 0, 26, 0, () => { for (const s of [-1, 1]) { ctx.fillStyle = c.skin; ctx.beginPath(); ctx.ellipse(s * 5, -4, 7, 19, s * 0.1, 0, TAU); ctx.fill(); } line(ctx, [[0, -20], [0, 14]], 2, '#B06A3A'); });
    for (const s of [-1, 1]) {
      box(ctx, s * 76 - 7, 58, 14, 34, 3, WHITE === c.sky ? '#C9D6E6' : c.pale);
      faded(ctx, 0.3 + 0.2 * p, () => dot(ctx, s * 76, 44, 20, c.tones.yellow));
      drop(ctx, s * 76 + wave(t, 0.5, s) * 1, 48, 6.5, c.tones.orange);
    }
    box(ctx, -94, 90, 188, 8, 3, c.brown);
  },
  photographing(ctx, t, c, family, who) {
    // Takes a picture with a phone, and it pops up.
    const loop = t % 4;
    human(ctx, t, c, { shirt: c.tones.pink, hair: 'bob', mood: loop > 1.2 && loop < 3.6 ? 'laugh' : 'smile', left: [-26, 26], right: [26, 26] }, who);
    turned(ctx, 0, 14, Math.PI / 2, () => phoneBack(ctx, 0, 0));
    for (const s of [-1, 1]) dot(ctx, s * 25, 17, 9, c.skin);
    faded(ctx, during(loop, 0.9, 1.25, 0.1), () => star(ctx, 14, 6, 26, '#FFF3B0', 0.3));
    at(ctx, 66, -56, during(loop, 1.4, 3.8, 0.3), () => turned(ctx, 0, 0, 0.12, () => { box(ctx, -28, -30, 56, 62, 3, WHITE); box(ctx, -23, -25, 46, 40, 1, '#8FD0FF'); dot(ctx, 10, -14, 6, '#FFC72E'); shape(ctx, [[-23, 15], [-8, -6], [4, 7], [12, 0], [23, 15]], '#4CAF6A'); }));
  },
  paying(ctx, t, c, family, who) {
    // Scans a code and the money is sent.
    const loop = t % 4;
    const done = smooth((loop - 2) / 0.3) * smooth((4 - loop) / 0.3);
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'short', mood: done > 0.5 ? 'laugh' : 'smile', right: [44, 34] }, who);
    phoneBack(ctx, 46, 22, 0.2);
    dot(ctx, 42, 36, 9, c.skin);
    box(ctx, -96, 20, 62, 72, 6, WHITE);
    box(ctx, -96, 20, 62, 12, [6, 6, 0, 0], c.tones.green);
    const on = '110101011011001110100110101101011';
    for (let r = 0; r < 5; r++) for (let i = 0; i < 5; i++) if (on[(r * 7 + i * 3) % 33] === '1' || (r % 4 === 0 && i % 4 === 0)) box(ctx, -88 + i * 9.4, 39 + r * 9.4, 8.4, 8.4, 1, INK);
    faded(ctx, during(loop, 0.4, 1.9, 0.2), () => line(ctx, [[-92, 40 + 44 * (0.5 + 0.5 * wave(t, 1))], [-38, 40 + 44 * (0.5 + 0.5 * wave(t, 1))]], 4, c.tones.red));
    at(ctx, 64, -52, done, () => { dot(ctx, 0, 0, 25, '#40B35A'); tick(ctx, 0, 0, 13, 7, WHITE); });
  },
  traveling(ctx, t, c, family, who) {
    // Walks with a suitcase while a plane flies over.
    const x = -120 + ((t * 34) % 250);
    at(ctx, x, -76, 0.32, () => turned(ctx, 0, 0, -0.1, () => { shape(ctx, [[-50, -4], [-64, -34], [-46, -34], [-26, -4]], c.tones.red); box(ctx, -56, -12, 112, 24, 12, c.cloud); shape(ctx, [[0, 4], [-26, 40], [-8, 40], [24, 4]], c.tones.blue); }));
    const s = stride(t * 4.4, 0.75);
    turned(ctx, -46, 82, 0.28, () => { line(ctx, [[-8, -48], [-8, -78]], 4, STEEL); line(ctx, [[8, -48], [8, -78]], 4, STEEL); box(ctx, -20, -54, 40, 52, 7, c.tones.purple); for (const q of [-9, 3]) line(ctx, [[q + 3, -48], [q + 3, -8]], 3, '#6D4FD0'); dot(ctx, -13, 1, 5, c.front); dot(ctx, 13, 1, 5, c.front); });
    figure(ctx, 16, 34, 0.96, t, c, who, { shirt: c.tones.red, legs: s.legs, arms: [s.arms[0], [-0.75, -0.95]] });
    ground(ctx, t, c, 70);
  },
  climbing(ctx, t, c, family, who) {
    // Climbs a rock wall to a flag.
    const p = clamp((t % 6) / 4.6);
    const [x, y] = [-16 + p * 20, 62 - p * 82];
    shape(ctx, [[4, 98], [14, 40], [30, 10], [34, -38], [52, -66], [98, -66], [98, 98]], '#8D7B6B');
    shape(ctx, [[40, 98], [50, 40], [66, 0], [70, -66], [98, -66], [98, 98]], '#74645A');
    for (const [a, b, n] of [[16, 70, 'red'], [22, 36, 'yellow'], [34, 4, 'blue'], [38, -28, 'green']]) dot(ctx, a, b, 6, c.tones[n]);
    line(ctx, [[78, -66], [78, -98]], 4, c.front);
    shape(ctx, [[78, -98], [78 - 26, -90 + wave(t, 0.8) * 2], [78, -80]], c.tones.red);
    line(ctx, [[56, -64], [x + 2, y - 14]], 3, c.tones.orange);
    const a = wave(t, 1.2) * (p < 1 ? 0.25 : 0);
    figure(ctx, x, y, 0.72, t, c, who, { shirt: c.tones.blue, mood: p >= 1 ? 'laugh' : 'smile', lean: 0.1, legs: [[0.9 + a, -0.1 + a], [0.5 - a, -0.35 - a]], arms: [[2.3 + a, 2.5 + a], [2.0 - a, 2.2 - a]] });
  },
  basketball(ctx, t, c, family, who) {
    // Throws a ball into a basket.
    const loop = t % 3.4;
    const p = clamp((loop - 0.9) / 0.9);
    const q = clamp((loop - 1.8) / 0.5);
    box(ctx, 84, -92, 9, 56, 2, WHITE === c.sky ? '#C9D6E6' : c.cloud);
    line(ctx, [[92, -64], [92, 88]], 6, STEEL);
    const jump = during(loop, 0.55, 1.4, 0.3) * 16;
    const up = smooth((loop - 0.3) / 0.45) * smooth((2.9 - loop) / 0.4);
    figure(ctx, -48, 38 - jump, 0.96, t, c, who, { shirt: c.tones.orange, mood: q > 0 ? 'laugh' : 'smile', legs: STAND, arms: [[1.0 + 1.5 * up, 1.6 + 1.0 * up], [0.8 + 1.5 * up, 1.4 + 1.1 * up]] });
    const from = [-10 + 0 * up, 0 - 72 * up - jump];
    const [bx, by] = p === 0 ? from : q > 0 ? [62, -52 + 132 * q * q] : [-10 + 72 * p, -72 + 20 * p - Math.sin(p * Math.PI) * 26];
    faded(ctx, smooth((3.3 - loop) / 0.25), () => { dot(ctx, bx, by, 13, '#E8772E'); line(ctx, [[bx - 12, by], [bx + 12, by]], 2, INK); line(ctx, [[bx, by - 12], [bx, by + 12]], 2, INK); });
    line(ctx, [[44, -48], [84, -48]], 5, c.tones.red);
    for (let i = 0; i < 4; i++) line(ctx, [[46 + i * 11, -46], [50 + i * 8, -20]], 2.5, c.cloud);
    floor(ctx, c, 92);
  },
  tennis(ctx, t, c, family, who) {
    // Hits a ball back again and again.
    const p = (t % 1.8) / 1.8;
    const hit = during(p, 0.86, 1.14, 0.12) + during(p + 1, 0.86, 1.14, 0.12);
    const u = p < 0.5 ? p * 2 : 2 - p * 2;
    const swing = 0.7 + 1.0 * hit;
    figure(ctx, -46, 38, 0.96, t, c, who, { shirt: c.tones.green, lean: 0.12, legs: [reach(18, 46), reach(-16, 46)], arms: [[swing, swing + 0.4], [-0.5, 0.5]] });
    turned(ctx, -14 + 5 * hit, 6 - 12 * hit, 0.9 - 0.5 * hit, () => { line(ctx, [[0, 4], [0, -18]], 6, c.brown); ctx.strokeStyle = c.tones.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -36, 14, 19, 0, 0, TAU); ctx.stroke(); for (const k of [-6, 0, 6]) { line(ctx, [[k, -51], [k, -21]], 1.4, c.cloud); line(ctx, [[-12, -36 + k * 1.5], [12, -36 + k * 1.5]], 1.4, c.cloud); } });
    dot(ctx, 14 + u * 84, -20 - Math.sin(u * Math.PI) * 34 + u * 20, 8, '#D6F03C');
    line(ctx, [[64, 90], [64, 46]], 5, STEEL);
    line(ctx, [[58, 48], [70, 48]], 4, WHITE === c.sky ? STEEL : c.cloud);
    floor(ctx, c, 92);
  },
  yoga(ctx, t, c, family, who) {
    // Stands on one leg and reaches up.
    const p = smooth((t % 6) / 1.4) * smooth((6 - (t % 6)) / 1);
    const sway = wave(t, 3) * 0.02;
    box(ctx, -58, 88, 116, 8, 4, c.tones.purple);
    figure(ctx, 0, 34, 1.04, t, c, who, { shirt: c.tones.pink, lean: sway, legs: [[1.15 * p, 1.15 * p - 2.35 * p], [0, 0]], arms: [[0.15 + 1.8 * p, 0.1 + 2.3 * p], [-0.15 - 1.8 * p, -0.1 - 2.3 * p]] });
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) faded(ctx, p * (0.4 + 0.4 * wave(t, 2.4, i * 0.3)), () => oval(ctx, s * (66 + i * 14), 10 - i * 44, 6, 13, c.tones.green, s * 0.5));
  },
  skating(ctx, t, c, family, who) {
    // Rides a skateboard and jumps.
    const p = clamp(((t % 3.2) - 1.2) / 0.9);
    const y = Math.sin(p * Math.PI) * 34;
    const tilt = -Math.sin(p * TAU) * 0.22;
    turned(ctx, 0, 72 - y, tilt, () => {
      line(ctx, [[-44, -6], [-34, 0], [34, 0], [44, -6]], 8, c.tones.orange);
      for (const x of [-26, 26]) dot(ctx, x, 9, 7, c.tones.yellow);
    });
    figure(ctx, 0, 26 - y, 0.92, t, c, who, { shirt: c.tones.purple, lean: 0.12, mood: y > 6 ? 'laugh' : 'smile', legs: [reach(20, 41), reach(-20, 41)], arms: [[1.25 + wave(t, 1.4) * 0.15, 1.6], [-1.25 + wave(t, 1.4) * 0.15, -1.6]] });
    ground(ctx, t, c, 100);
  },
  sewing(ctx, t, c, family, who) {
    // Works at a sewing machine.
    const n = Math.abs(wave(t, 0.3)) * 8;
    at(ctx, -30, 4, 0.8, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'bun', left: [-30, 74], right: [48, 74] }, who));
    box(ctx, -96, 72, 192, 11, 3, c.brown);
    shape(ctx, [[-60, 72], [40, 66], [96, 72], [96, 60], [30, 58]], c.tones.pink);
    box(ctx, 64, 0, 24, 62, 5, c.tones.blue);
    box(ctx, 14, -14, 78, 24, 8, c.tones.blue);
    box(ctx, 14, 8, 17, 22, 3, c.tones.blue);
    line(ctx, [[22, 30], [22, 46 + n]], 3.5, STEEL);
    turned(ctx, 92, 0, t * 6, () => { dot(ctx, 0, 0, 12, STEEL); line(ctx, [[-8, 0], [8, 0]], 3, INK); });
    box(ctx, 48, -30, 12, 17, 2, c.tones.red);
    line(ctx, [[54, -22], [22, -10], [22, 28]], 1.8, c.tones.red);
    dot(ctx, 0, 60, 9, c.skin);
  },
  ironing(ctx, t, c, family, who) {
    // Moves an iron over a shirt.
    const x = wave(t, 2.2) * 34;
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'long', left: [-56, 58], right: [22 + x, 34] }, who);
    box(ctx, -92, 66, 184, 12, 6, STEEL);
    line(ctx, [[-44, 96], [30, 78]], 6, STEEL);
    line(ctx, [[44, 96], [-30, 78]], 6, STEEL);
    box(ctx, -74, 56, 142, 12, 5, c.tones.yellow);
    at(ctx, 22 + x, 48, 1, () => { shape(ctx, [[-26, 10], [30, 10], [18, -8], [-22, -8]], c.tones.red); box(ctx, -26, 8, 56, 6, 2, STEEL); curve(ctx, -3, -9, 13, Math.PI, TAU, 6, INK); });
    dot(ctx, 20 + x, 27, 9, c.skin);
    hand(ctx, c, [-56, 56]);
    for (let i = 0; i < 3; i++) { const p = (t / 1.4 + i / 3) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.7, () => dot(ctx, 56 + x * 0.6 + i * 7, 40 - p * 44, 4 + p * 6, c.cloud)); }
  },
  carrying(ctx, t, c, family, who) {
    // Walks with a stack of boxes.
    const s = stride(t * 4, 0.6);
    const y = Math.abs(wave(t, 1.57)) * 2;
    figure(ctx, -20, 36, 0.98, t, c, who, { shirt: c.tones.green, legs: s.legs, arms: [[0.55, 1.75], [0.45, 1.65]], lean: -0.08 });
    [['#C68A5B', 0], ['#B4793F', 1]].forEach(([color, i]) => turned(ctx, 26, 12 - i * 33 - y, wave(t, 1.57, i * 0.2) * 0.03 * i, () => { box(ctx, -20, -16, 44, 32, 4, color); box(ctx, -3, -16, 9, 32, 0, '#F2D9B5'); }));
    dot(ctx, 12, 24 - y, 7, c.skin);
    ground(ctx, t, c, 62);
  },
  waiting(ctx, t, c, family, who) {
    // Looks at a watch while a clock turns.
    const look = during(t % 4, 1, 3, 0.4);
    human(ctx, t, c, { shirt: c.tones.gray, hair: 'short', mood: look > 0.5 ? 'flat' : 'think', right: [58 - 36 * look, 62 - 30 * look] }, who);
    if (look > 0.4) { box(ctx, 28, 21, 12, 24, 4, INK); dot(ctx, 34, 33, 9, c.tones.yellow); }
    dot(ctx, 66, -58, 31, c.tones.blue);
    dot(ctx, 66, -58, 25, WHITE);
    line(ctx, [[66, -58], [66 + Math.sin(t * 2) * 18, -58 - Math.cos(t * 2) * 18]], 4, INK);
    line(ctx, [[66, -58], [66 + Math.sin(t / 6) * 12, -58 - Math.cos(t / 6) * 12]], 5, c.tones.red);
    for (let i = 0; i < 3; i++) dot(ctx, -84 + i * 15, -70 - Math.max(0, wave(t, 1.2, -i * 0.15)) * 7, 5.5, c.front);
  },
  celebrating(ctx, t, c, family, who) {
    // Both arms go up under confetti.
    const hop = Math.abs(wave(t, 1.1)) * 9;
    for (let i = 0; i < 18; i++) { const p = (t / 2.8 + i * 0.381) % 1; faded(ctx, smooth((1 - p) / 0.2), () => turned(ctx, -90 + ((i * 67) % 182) + wave(t, 1.6, i * 0.13) * 6, -98 + p * 180, t * 3 + i, () => box(ctx, -4, -6, 8, 12, 2, c.tones[['red', 'yellow', 'green', 'blue', 'pink'][i % 5]]))); }
    at(ctx, 0, 6 - hop, 0.94, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'curly', mood: 'laugh', left: [-58 - wave(t, 0.55) * 5, -52], right: [58 + wave(t, 0.55) * 5, -52] }, who));
  },
  listening(ctx, t, c, family, who) {
    // Nods to music on headphones.
    ctx.save();
    ctx.translate(0, 94);
    ctx.rotate(wave(t, 1.2) * 0.04);
    ctx.translate(0, -94);
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bob', left: [-44, -26], right: [44, -26], head: () => { curve(ctx, 0, -3, 40, Math.PI * 1.05, Math.PI * 1.95, 7, INK); for (const s of [-1, 1]) box(ctx, s * 38 - 8, -13, 16, 28, 7, c.tones.red); } }, who);
    ctx.restore();
    for (let i = 0; i < 4; i++) { const p = (t / 2.6 + i / 4) % 1; const s = i % 2 ? 1 : -1; faded(ctx, Math.sin(p * Math.PI), () => at(ctx, s * (68 + p * 14), 10 - p * 90, 0.9, () => { const color = c.tones[['blue', 'pink', 'yellow', 'purple'][i]]; oval(ctx, -5, 12, 8, 6, color, -0.3); line(ctx, [[2, 11], [2, -14], [13, -9]], 4, color); })); }
  },
  donating(ctx, t, c, family, who) {
    // Puts a heart into a box.
    const loop = t % 3.6;
    const p = smooth((loop - 0.5) / 0.8);
    const back = smooth((loop - 1.7) / 0.6);
    const h = [40 + 20 * p * (1 - back), 26 - 18 * p * (1 - back)];
    at(ctx, -30, 4, 0.92, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'long', mood: p > 0.8 ? 'laugh' : 'smile', right: h }, who));
    const drop2 = clamp((loop - 1.3) / 0.45);
    if (drop2 < 1) heart(ctx, -30 + h[0] * 0.92 + 14, Math.max(-6, 4 + h[1] * 0.92 - 22) + drop2 * 44, 36 * smooth(loop / 0.3), c.tones.red);
    box(ctx, 24, 36, 70, 56, 6, c.tones.yellow);
    box(ctx, 20, 30, 78, 13, 4, '#E09A00');
    box(ctx, 40, 33, 38, 5, 2, INK);
    heart(ctx, 59, 66, 34, c.tones.red);
    dot(ctx, -30 + h[0] * 0.92, 4 + h[1] * 0.92, 10, c.skin);
  },
  weighing(ctx, t, c, family, who) {
    // Stands on a scale and the needle moves.
    const own = chosen();
    const a = -1 + (own ? 2 * Math.min(1, own.weight) : 1.5) * smooth((t % 5) / 1.6) + 0.1 * wave(t, 0.7) * smooth((2.4 - (t % 5)) / 1);
    at(ctx, -34, 0, 0.86, () => figure(ctx, 0, 36, 1.12, t, c, who, { shirt: c.tones.blue, legs: STAND, arms: [[0.2, 0.3], [-0.2, -0.1]] }));
    box(ctx, -76, 82, 84, 14, 4, STEEL);
    line(ctx, [[2, 86], [52, 86], [52, 30]], 8, STEEL);
    dot(ctx, 52, -4, 41, c.tones.red);
    dot(ctx, 52, -4, 34, WHITE);
    for (let i = 0; i < 7; i++) { const b = -Math.PI / 2 + (i - 3) * 0.45; line(ctx, [[52 + Math.cos(b) * 25, -4 + Math.sin(b) * 25], [52 + Math.cos(b) * 30, -4 + Math.sin(b) * 30]], 3, INK); }
    line(ctx, [[52, -4], [52 + Math.sin(a) * 23, -4 - Math.cos(a) * 23]], 4, c.tones.red);
    dot(ctx, 52, -4, 5, INK);
    if (own) fit(ctx, own.text, 52, 21, 15, 44, INK, family);
  },
  hammering(ctx, t, c, family, who) {
    // Drives a nail into wood.
    const p = (t % 1.3) / 1.3;
    const down = p < 0.55 ? 1 - smooth(p / 0.55) : smooth((p - 0.55) / 0.12);
    const h = [38, 10 + 20 * down];
    human(ctx, t, c, { shirt: c.tones.red, hair: 'short', left: [-52, 56], right: h }, who);
    box(ctx, -96, 72, 192, 20, 3, c.brown);
    line(ctx, [[74, 72], [74, 58]], 5, c.front);
    line(ctx, [[68, 58], [80, 58]], 4, c.front);
    turned(ctx, ...h, -0.5 + 1.55 * down, () => { line(ctx, [[-6, 6], [28, -28]], 8, '#8D5A34'); turned(ctx, 28, -28, -0.785, () => box(ctx, -11, -18, 20, 38, 4, STEEL)); });
    hand(ctx, c, h);
    hand(ctx, c, [-52, 62]);
    faded(ctx, during(p, 0.64, 0.94, 0.1), () => { for (const a of [-2.5, -0.6]) line(ctx, [[74 + Math.cos(a) * 14, 54 + Math.sin(a) * 12], [74 + Math.cos(a) * 25, 54 + Math.sin(a) * 22]], 4.5, c.tones.yellow); });
  },
  motorbike(ctx, t, c, family, who) {
    // Rides a motorbike.
    const y = wave(t, 0.4) * 1.2;
    line(ctx, [[-50, 62], [-16, 32 + y], [28, 34 + y], [54, 62]], 9, STEEL);
    line(ctx, [[54, 62], [38, 2 + y], [28, -4 + y]], 7, STEEL);
    box(ctx, -14, 36 + y, 32, 24, 6, c.front);
    figure(ctx, -20, 20 + y, 0.84, t, c, who, { shirt: c.tones.blue, lean: 0.2, legs: [[1.25, -0.2], [1.1, -0.3]], arms: [[0.95, 1.4], [0.85, 1.3]], over: (up) => at(ctx, ...up(74), 0.62, () => { ctx.fillStyle = c.tones.yellow; ctx.beginPath(); ctx.arc(0, -10, 41, Math.PI, 0); ctx.fill(); box(ctx, -41, -14, 82, 9, 4, '#E09A00'); }) });
    oval(ctx, 14, 20 + y, 24, 13, c.tones.red, 0.1);
    box(ctx, -52, 18 + y, 40, 11, 5, INK);
    dot(ctx, 46, 12 + y, 8, c.tones.yellow);
    for (let i = 0; i < 3; i++) { const p = (t / 0.9 + i / 3) % 1; faded(ctx, (1 - p) * 0.7, () => dot(ctx, -68 - p * 24, 56 - p * 12, 4 + p * 6, c.tones.gray)); }
    for (const x of [-50, 54]) wheel(ctx, x, 66, 22, t * 8, c);
    ground(ctx, t, c, 130);
  },
});
