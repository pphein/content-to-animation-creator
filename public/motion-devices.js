// Things people do with a device, an instrument or other equipment. `who` works
// as in motion-actions.js: "girl typing computer" or "father watching laptop".
import { INK, WHITE, human, oval, withBright } from './motion-bright.js';
import { TAU, at, box, clamp, dot, during, faded, line, ring, shape, smooth, wave, words } from './motion-parts.js';
import { character, curve } from './motion-figure.js';
import { figure, ground, reach } from './motion-actions.js';
import { notes } from './motion-people.js';

const BEZEL = '#4A4458';
const STEEL = '#8A95A8';
const PAPER = '#F4F7FB';
const GREY = '#9AA5B5';
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const hand = (ctx, c, x, y, r = 10) => dot(ctx, x, y, r, c.skin);

// What is on the screen, in a box of w x h around (0, 0).
const SHOWS = {
  watching(ctx, t, c, w, h) {
    // A cartoon with a progress bar.
    const p = (t % 6) / 6;
    box(ctx, -w / 2, -h / 2, w, h, 0, '#8FD0FF');
    dot(ctx, w * 0.3, -h * 0.28, 9, '#FFD43B');
    oval(ctx, -w * 0.25, h * 0.42, w * 0.45, h * 0.28, '#5CC46F');
    oval(ctx, w * 0.3, h * 0.45, w * 0.42, h * 0.25, '#40A957');
    const x = (p - 0.5) * w * 0.62;
    const y = h * 0.1 - Math.abs(wave(t, 1.2)) * h * 0.2;
    dot(ctx, x, y, 11, '#F2646A');
    for (const s of [-1, 1]) dot(ctx, x + 1 + s * 4, y - 2, 1.8, INK);
    curve(ctx, x + 1, y + 1, 4, 0.4, Math.PI - 0.4, 2, INK);
    box(ctx, -w / 2 + 6, h / 2 - 9, w - 12, 4, 2, WHITE);
    box(ctx, -w / 2 + 6, h / 2 - 9, (w - 12) * p, 4, 2, '#FF0033');
    dot(ctx, -w / 2 + 6 + (w - 12) * p, h / 2 - 7, 4, '#FF0033');
  },
  typing(ctx, t, c, w, h) {
    // A page fills with words.
    const done = clamp((t % 6) / 5.2) * 4;
    box(ctx, -w / 2, -h / 2, w, h, 0, PAPER);
    box(ctx, -w / 2 + 8, -h / 2 + 8, w * 0.4, 7, 3, c.tones.blue);
    for (let i = 0; i < 4; i++) {
      const p = clamp(done - i);
      const y = -h / 2 + 25 + i * ((h - 32) / 4);
      if (p > 0) box(ctx, -w / 2 + 8, y, Math.max(3, (w - 16) * [1, 0.86, 0.95, 0.6][i] * p), 5, 2.5, GREY);
      if (Math.floor(done) === i && t % 0.6 < 0.36) box(ctx, -w / 2 + 10 + (w - 16) * [1, 0.86, 0.95, 0.6][i] * p, y - 4, 2.5, 13, 1, INK);
    }
  },
  gaming(ctx, t, c, w, h, family) {
    // The hero jumps over blocks and scores.
    const p = (t % 1.6) / 1.6;
    box(ctx, -w / 2, -h / 2, w, h, 0, '#2B2350');
    for (let i = 0; i < 6; i++) dot(ctx, -w * 0.42 + i * w * 0.17, -h * 0.32 + (i % 3) * 9, 1.6, WHITE);
    box(ctx, -w / 2, h * 0.32, w, h * 0.2, 0, '#5CC46F');
    box(ctx, w / 2 - p * (w + 14), h * 0.32 - 14, 14, 14, 2, '#FF9F43');
    const x = -w * 0.2;
    const y = h * 0.32 - 18 - 28 * Math.max(0, Math.sin(clamp((p - 0.32) / 0.56) * Math.PI));
    box(ctx, x - 9, y, 18, 18, 4, '#F2646A');
    for (const s of [-1, 1]) dot(ctx, x + 1 + s * 4, y + 7, 2, WHITE);
    words(ctx, String(10 * (1 + (Math.floor(t / 1.6) % 9))), w / 2 - 17, -h / 2 + 14, 15, '#FFD43B', family);
  },
  reading(ctx, t, c, w, h) {
    // An article scrolls.
    box(ctx, -w / 2, -h / 2, w, h, 0, PAPER);
    const y = -h / 2 + 8 - smooth(((t % 6) - 1.2) / 3.6) * 34 * smooth((6 - (t % 6)) / 0.4);
    box(ctx, -w / 2 + 8, y, w * 0.6, 8, 3, INK);
    box(ctx, -w / 2 + 8, y + 15, w - 16, 28, 4, '#BDE7FF');
    shape(ctx, [[-w * 0.3, y + 43], [-w * 0.1, y + 24], [w * 0.1, y + 43]], '#5CC46F');
    dot(ctx, w * 0.25, y + 25, 5, '#FFD43B');
    for (let i = 0; i < 8; i++) box(ctx, -w / 2 + 8, y + 51 + i * 11, (w - 16) * (i % 3 === 2 ? 0.6 : 1), 4.5, 2, GREY);
  },
  videocall(ctx, t, c, w, h) {
    // A friend talks. The small picture is the person who calls.
    box(ctx, -w / 2, -h / 2, w, h, 0, '#CDEBFF');
    at(ctx, -2, h * 0.12, 0.5, () => character(ctx, t + 1, c, { skin: c.person, hairColor: c.hair, hair: 'bob', shirt: c.tones.green, mood: t % 4 < 2 ? 'talk' : 'smile', right: [50, 6 + wave(t, 0.8) * 8] }));
    box(ctx, w / 2 - 25, -h / 2 + 5, 20, 24, 4, c.tones.purple);
    dot(ctx, w / 2 - 15, -h / 2 + 15, 5.5, c.skin);
    for (const [x, color] of [[-13, STEEL], [13, '#F2646A']]) dot(ctx, x, h / 2 - 10, 7, color);
  },
  studying(ctx, t, c, w, h, family) {
    // An online lesson: a sum gets its answer.
    const p = t % 5;
    box(ctx, -w / 2, -h / 2, w, h, 0, '#2F6B52');
    words(ctx, '2 + 3 =', -8, -h * 0.2, Math.min(21, w / 4.4), WHITE, family);
    faded(ctx, during(p, 1.6, 4.7, 0.3), () => { dot(ctx, 0, h * 0.18, 15, '#FFD43B'); words(ctx, '5', 0, h * 0.18 + 5, 21, INK, family); });
    faded(ctx, during(p, 0.2, 1.5, 0.2), () => words(ctx, '?', 0, h * 0.18, 26, '#FFD43B', family));
  },
};

// Screens stand on the left and the person sits on the right.
const DEVICES = {
  laptop: { w: 116, h: 74, x: -36, y: -16, back(ctx) { box(ctx, -65, -44, 130, 88, 8, BEZEL); }, front(ctx) { shape(ctx, [[-60, 44], [60, 44], [63, 57], [-63, 57]], STEEL); box(ctx, -63, 55, 126, 6, 3, '#6D7789'); } },
  computer: { w: 122, h: 78, x: -30, y: -34, back(ctx) { box(ctx, -8, 42, 16, 34, 0, STEEL); box(ctx, -32, 72, 64, 7, 3, STEEL); box(ctx, -68, -46, 136, 94, 7, BEZEL); }, front() {} },
  tablet: { w: 108, h: 78, x: -34, y: -10, back(ctx) { box(ctx, -64, -47, 128, 94, 11, BEZEL); dot(ctx, 59, 0, 2.4, GREY); }, front() {} },
  phone: { w: 62, h: 108, x: -46, y: -14, back(ctx) { box(ctx, -37, -64, 74, 128, 12, BEZEL); box(ctx, -9, -60, 18, 3, 1.5, GREY); }, front() {} },
};
const MOODS = { typing: () => 'smile', watching: (t) => (t % 5 > 2 ? 'laugh' : 'smile'), gaming: (t) => (t % 3.2 > 1.8 ? 'laugh' : 'smile'), reading: () => 'smile', videocall: (t) => (t % 4 < 2 ? 'smile' : 'talk'), studying: (t) => (t % 5 > 1.6 ? 'laugh' : 'smile') };

function using(activity, device) {
  const { w, h, x, y, back, front } = DEVICES[device];
  const desk = device === 'laptop' || device === 'computer';
  const busy = activity === 'typing' || activity === 'gaming';
  return (ctx, t, c, family, who) => {
    if (desk) box(ctx, -98, 45, 196, 7, 3, c.brown);
    at(ctx, x, y, 1, () => {
      back(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 4);
      ctx.clip();
      SHOWS[activity](ctx, t, c, w, h, family);
      ctx.restore();
      front(ctx);
    });
    const tap = (s) => Math.max(0, wave(t, 0.44, s * 0.25)) * 5;
    const o = { shirt: c.tones.orange, hair: 'short', mood: MOODS[activity](t) };
    const [px, py, k] = [58, 38, 0.62];
    // Hands in the picture, and where they are for the person.
    const spots = desk
      ? busy ? [[34, 76 + tap(-1)], [80, 76 + tap(1)]] : [[24, 74], [88, 80]]
      : [busy ? [x + w * 0.3, y + h * 0.3 + tap(1)] : [x + w / 2 + 5, y + h * 0.3], [88, 80]];
    const local = ([a, b]) => [(a - px) / k, (b - py) / k];
    at(ctx, px, py, k, () => human(ctx, t, c, { ...o, left: local(spots[0]), right: local(spots[1]) }, who));
    if (desk && busy) {
      if (activity === 'gaming') {
        box(ctx, 34, 72, 46, 17, 8, BEZEL);
        line(ctx, [[41, 80], [49, 80]], 2.6, WHITE);
        line(ctx, [[45, 76], [45, 84]], 2.6, WHITE);
        for (const [a, b, n] of [[65, 80, 'red'], [72, 80, 'green'], [68.5, 76, 'yellow']]) dot(ctx, a, b, 2.2, c.tones[n]);
      } else {
        box(ctx, 16, 80, 82, 13, 4, PAPER);
        for (let i = 0; i < 7; i++) for (const r of [0, 1]) box(ctx, 21 + i * 10.6, 82.5 + r * 5, 7.6, 3.4, 1, GREY);
      }
      for (const s of spots) hand(ctx, c, s[0], s[1], 7.5);
    } else hand(ctx, c, ...spots[0], 7.5);
  };
}

// "typing laptop" is the drawing `typing`, and "typing phone" is `texting`.
export const DEVICE_NAMES = Object.keys(DEVICES);
export const SCREEN_DEEDS = Object.keys(SHOWS);
const USES = {};
for (const activity of SCREEN_DEEDS) for (const device of DEVICE_NAMES) if (activity !== 'typing' || device === 'computer' || device === 'tablet') USES[activity + device] = using(activity, device);
export const USING = withBright(USES);

export const EQUIPMENT = withBright({
  watchingfootball(ctx, t, c, family, who) {
    // A goal on TV.
    const p = t % 4;
    const fly = smooth((p - 0.8) / 0.8);
    const goal = during(p, 1.6, 3.9, 0.2);
    box(ctx, -98, -92, 196, 106, 9, BEZEL);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-91, -85, 182, 92, 5);
    ctx.clip();
    box(ctx, -91, -85, 182, 92, 0, '#8FD0FF');
    box(ctx, -91, -36, 182, 50, 0, '#4DB861');
    line(ctx, [[30, -24], [30, -70], [82, -70], [82, -24]], 4.5, WHITE);
    for (let i = 1; i < 5; i++) line(ctx, [[30 + i * 10.4, -68], [30 + i * 10.4, -25]], 1.2, WHITE);
    for (let i = 1; i < 4; i++) line(ctx, [[32, -70 + i * 12], [80, -70 + i * 12]], 1.2, WHITE);
    figure(ctx, -52, -38, 0.5, t, c, null, { shirt: '#F2646A', arms: goal > 0.5 ? [[2.6, 2.9], [-2.6, -2.9]] : [[0.7, 1], [-0.7, -0.3]], legs: goal > 0.5 ? [[0.15, 0.1], [-0.15, -0.1]] : [[0.9 * during(p, 0.5, 1.1, 0.25), 0.5 * during(p, 0.5, 1.1, 0.25)], [-0.2, -0.3]] });
    dot(ctx, -34 + 92 * fly, -14 - 34 * fly, 6, WHITE);
    dot(ctx, -34 + 92 * fly, -14 - 34 * fly, 2.4, INK);
    ctx.restore();
    at(ctx, 0, 60 - goal * Math.abs(wave(t, 0.6)) * 5, 0.52, () => human(ctx, t, c, { shirt: c.tones.red, hair: 'short', mood: goal > 0.5 ? 'laugh' : 'smile', left: [-50 - 8 * goal, 62 - 112 * goal], right: [50 + 8 * goal, 62 - 112 * goal] }, who));
    faded(ctx, goal, () => { for (const s of [-1, 1]) words(ctx, 'GOAL', s * 72, 74 + wave(t, 0.7) * 3, 19, c.tones.yellow, family); });
  },
  piano(ctx, t, c, family, who) {
    // Hands run over the keys.
    notes(ctx, t, c, -76, 2);
    notes(ctx, t + 1.3, c, 76, 2);
    const spot = (s) => [s * 38 + wave(t, 2.4, s * 0.2) * 14, 54 + Math.max(0, wave(t, 0.5, s * 0.25)) * 6];
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'bun', mood: t % 4 > 2 ? 'laugh' : 'smile', left: spot(-1), right: spot(1) }, who);
    box(ctx, -92, 46, 184, 48, 6, BEZEL);
    for (let i = 0; i < 12; i++) { const on = [-1, 1].some((s) => Math.abs(spot(s)[0] - (-77 + i * 14)) < 7 && spot(s)[1] > 57); box(ctx, -84 + i * 14, 58, 13, 30, 2, on ? c.tones.yellow : WHITE); }
    for (let i = 0; i < 11; i++) if (i % 7 !== 2 && i % 7 !== 6) box(ctx, -75 + i * 14, 58, 8, 17, 1, INK);
    for (const s of [-1, 1]) hand(ctx, c, ...spot(s));
  },
  drums(ctx, t, c, family, who) {
    // Beats two drums and a cymbal.
    const hit = (s) => Math.max(0, wave(t, 0.62, s * 0.25));
    const h = (s) => [s * 48, 30 + hit(s) * 13];
    human(ctx, t, c, { shirt: c.tones.red, hair: 'spiky', mood: 'laugh', left: h(-1), right: h(1) }, who);
    line(ctx, [[84, -24], [84, 90]], 4, STEEL);
    turned(ctx, 84, -24, hit(1) * 0.16, () => oval(ctx, 0, 0, 16, 5, c.tones.yellow));
    for (const s of [-1, 1]) {
      box(ctx, s * 33 - 28, 60, 56, 32, [3, 3, 9, 9], c.tones[s < 0 ? 'blue' : 'green']);
      oval(ctx, s * 33, 60, 28, 7 - hit(s) * 1.5, PAPER);
      const [x, y] = h(s);
      line(ctx, [[x, y], [s * 26, 44 + hit(s) * 13]], 5, c.brown);
      hand(ctx, c, x, y);
    }
    for (const s of [-1, 1]) faded(ctx, clamp(hit(s) * 2 - 1), () => { for (const k of [-1, 0, 1]) line(ctx, [[s * 72 + k * 6, 40 - Math.abs(k) * -3], [s * 74 + k * 11, 30 - Math.abs(k) * -4]], 3.5, c.tones.yellow); });
  },
  violin(ctx, t, c, family, who) {
    // The bow moves over the strings.
    notes(ctx, t, c, -78, 0);
    const b = wave(t, 1.6) * 15;
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'long', left: [-24 + b, 62 - b * 0.3], right: [66, 22] }, who);
    turned(ctx, 22, 44, -0.45, () => {
      box(ctx, 14, -4, 48, 8, 2, INK);
      dot(ctx, 64, 0, 6, c.brown);
      oval(ctx, -16, 0, 19, 18, '#C8703A');
      oval(ctx, 10, 0, 14, 14, '#C8703A');
      for (const k of [-2.5, 0, 2.5]) line(ctx, [[-26, k], [58, k]], 1, WHITE);
    });
    line(ctx, [[-32 + b, 66 - b * 0.3], [46 + b, 34 - b * 0.3]], 3.5, c.front);
    hand(ctx, c, -28 + b, 64 - b * 0.3);
    hand(ctx, c, 66, 24);
  },
  flute(ctx, t, c, family, who) {
    // Fingers move on a flute.
    notes(ctx, t, c, 78, -8);
    const tap = (i) => Math.max(0, wave(t, 0.7, i * 0.3)) * 3;
    human(ctx, t, c, { shirt: c.tones.green, hair: 'curly', left: [12, 22], right: [52, 30] }, who);
    turned(ctx, 0, 5, 0.12, () => {
      box(ctx, -16, -5, 98, 10, 5, '#D8A24A');
      for (let i = 0; i < 6; i++) dot(ctx, 16 + i * 10, 0, 2.2, INK);
      for (const [x, i] of [[18, 0], [52, 1]]) { hand(ctx, c, x, 12, 9); for (const k of [-7, 0, 7]) dot(ctx, x + k, 1 - tap(i + k), 4, c.skin); }
    });
  },
  volleyball(ctx, t, c, family, who) {
    // Hits the ball over the net and back.
    const p = (t % 2.4) / 2.4;
    const q = p < 0.5 ? p * 2 : 2 - p * 2;
    const jump = Math.max(0, 1 - Math.min(p, 1 - p) * 7) * 16;
    const other = Math.max(0, 1 - Math.abs(p - 0.5) * 7) * 16;
    ground(ctx, 0, c, 0);
    line(ctx, [[8, 86], [8, -20]], 5, STEEL);
    for (let i = 0; i < 4; i++) line(ctx, [[4, -16 + i * 10], [12, -16 + i * 10]], 2.5, WHITE);
    const pose = (up) => ({ arms: [[2.2 + up * 0.05, 2.6], [1.7 + up * 0.05, 2.3]], legs: [reach(10, 47), reach(-11, 47)] });
    figure(ctx, -58, 36 - jump, 0.86, t, c, who, { shirt: c.tones.blue, mood: 'laugh', ...pose(jump) });
    ctx.save();
    ctx.translate(70, 36 - other);
    ctx.scale(-1, 1);
    figure(ctx, 0, 0, 0.86, t, c, null, { shirt: c.tones.orange, ...pose(other) });
    ctx.restore();
    const x = -26 + 64 * q;
    const y = -46 - Math.sin(q * Math.PI) * 34;
    dot(ctx, x, y, 11, c.tones.yellow);
    turned(ctx, x, y, t * 3, () => { for (const a of [0, 2.1, 4.2]) curve(ctx, Math.cos(a) * 11, Math.sin(a) * 11, 10, a + 2.4, a + 3.9, 2, c.tones.blue); });
  },
  playingchess(ctx, t, c, family, who) {
    // Moves a piece on a board.
    const p = smooth(((t % 4) - 0.8) / 1) * smooth((4 - (t % 4)) / 0.6);
    const x = -14 + 28 * p;
    const y = 58 - Math.sin(p * Math.PI) * 12;
    human(ctx, t, c, { shirt: c.tones.yellow, hair: 'parted', left: [-54, 64], right: [x + 16, y - 6] }, who);
    shape(ctx, [[-54, 58], [54, 58], [72, 92], [-72, 92]], '#F3DDB3');
    for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) if ((r + i) % 2) {
      const at4 = (k, j) => [(-1 + (2 * k) / 8) * (54 + 18 * (j / 4)), 58 + 34 * (j / 4)];
      shape(ctx, [at4(i, r), at4(i + 1, r), at4(i + 1, r + 1), at4(i, r + 1)], '#9A6A43');
    }
    const piece = (a, b, color, k = 1) => at(ctx, a, b, k, () => { shape(ctx, [[-4, -10], [4, -10], [8, 9], [-8, 9]], color); dot(ctx, 0, -13, 6.5, color); });
    piece(-40, 66, WHITE, 0.8); piece(38, 66, INK, 0.8); piece(-34, 82, WHITE); piece(44, 82, INK);
    piece(x, y + 18, WHITE);
    hand(ctx, c, x + 7, y);
  },
  newspaper(ctx, t, c, family, who) {
    // Holds a wide newspaper.
    const s = wave(t, 3) * 1.5;
    human(ctx, t, c, { shirt: c.tones.gray, hair: 'parted', left: [-60, 60 + s], right: [60, 60 + s] }, who);
    for (const k of [-1, 1]) {
      shape(ctx, [[0, 34 + s], [k * 62, 28 + s], [k * 62, 86 + s], [0, 93 + s]], k < 0 ? PAPER : '#E3E9F1');
      for (let i = 0; i < 4; i++) line(ctx, [[k * 8, 60 + i * 8 + s], [k * (i === 3 ? 34 : 52), 57 + i * 8 + s]], 2.8, GREY);
    }
    line(ctx, [[-54, 40 + s], [-9, 43 + s]], 7, INK);
    line(ctx, [[-54, 49 + s], [-24, 51 + s]], 4, INK);
    shape(ctx, [[9, 41 + s], [53, 37 + s], [53, 52 + s], [9, 55 + s]], c.tones.blue);
    for (const k of [-1, 1]) hand(ctx, c, k * 63, 60 + s);
  },
  whiteboard(ctx, t, c, family, who) {
    // Draws a plan on a board.
    const p = t % 6;
    const gone = smooth((6 - p) / 0.4);
    const boxes = [[-68, -62], [-14, -62], [-41, -14]];
    box(ctx, -98, -94, 150, 124, 6, STEEL);
    box(ctx, -92, -88, 138, 112, 3, WHITE);
    const i = Math.min(2, Math.floor(p / 1.6));
    const q = clamp((p - i * 1.6) / 1.1);
    faded(ctx, gone, () => boxes.forEach(([x, y], k) => {
      const d = clamp((p - k * 1.6) / 1.1);
      if (!d) return;
      const n = ['blue', 'green', 'red'][k];
      curve(ctx, x, y, 17, -1.57, -1.57 + TAU * d, 4.5, c.tones[n]);
      if (d === 1) box(ctx, x - 8, y - 2.5, 16, 5, 2, c.tones[n]);
      if (k && d > 0.6) line(ctx, k === 1 ? [[-47, -62], [-35, -62]] : [[-25, -45], [-32, -31]], 4, INK);
    }));
    const a = -1.57 + TAU * q;
    const pen = [boxes[i][0] + Math.cos(a) * 17, boxes[i][1] + Math.sin(a) * 17];
    const h = [pen[0] + 15, pen[1] + 14];
    at(ctx, 58, 34, 0.68, () => human(ctx, t, c, { shirt: c.tones.blue, hair: 'bob', left: [(h[0] - 58) / 0.68, (h[1] - 34) / 0.68] }, who));
    line(ctx, [pen, h], 6, c.tones[['blue', 'green', 'red'][i]]);
    hand(ctx, c, ...h, 8);
  },
  recordingvideo(ctx, t, c, family, who) {
    // Films with a camera on a stand.
    for (const s of [-1, 0, 1]) line(ctx, [[-42, 26], [-42 + s * 30, 92]], 5, STEEL);
    at(ctx, 40, 24, 0.78, () => human(ctx, t, c, { shirt: c.tones.green, hair: 'curly', left: [-62, 8], right: [50, 62] }, who));
    turned(ctx, -42, 6, wave(t, 4) * 0.05, () => {
      shape(ctx, [[-32, -9], [-52, -20], [-52, 22], [-32, 11]], STEEL);
      box(ctx, -34, -19, 66, 40, 7, BEZEL);
      for (const [x, k] of [[-16, 0], [14, 1]]) { dot(ctx, x, -32, 15, BEZEL); turned(ctx, x, -32, t * 2 + k, () => { for (let i = 0; i < 3; i++) dot(ctx, Math.cos((i * TAU) / 3) * 8, Math.sin((i * TAU) / 3) * 8, 3.4, GREY); }); }
      box(ctx, 26, -8, 20, 14, 3, BEZEL);
    });
    hand(ctx, c, -9, 31, 8.5);
    if (t % 1.2 < 0.8) dot(ctx, -88, -78, 8, '#F2646A');
    words(ctx, 'REC', -54, -71, 21, c.front, family);
  },
  usingcamera(ctx, t, c, family, who) {
    // Takes a photo with a camera. The flash lights up.
    const p = t % 3;
    const flash = during(p, 1.4, 1.75, 0.1);
    human(ctx, t, c, { shirt: c.tones.yellow, hair: 'parted', mood: p > 1.8 ? 'laugh' : 'smile', left: [-32, 50], right: [32, 50] }, who);
    box(ctx, -30, 28, 60, 42, 8, BEZEL);
    box(ctx, -12, 20, 24, 12, 3, BEZEL);
    dot(ctx, 0, 50, 17, GREY);
    dot(ctx, 0, 50, 13, INK);
    dot(ctx, -4, 46, 4, '#8FD0FF');
    dot(ctx, 21, 35, 4, flash > 0.3 ? WHITE : c.tones.yellow);
    for (const s of [-1, 1]) hand(ctx, c, s * 32, 52);
    faded(ctx, flash, () => { for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; line(ctx, [[21 + Math.cos(a) * 11, 35 + Math.sin(a) * 11], [21 + Math.cos(a) * 25, 35 + Math.sin(a) * 25]], 5, c.tones.yellow); } });
    const out = clamp((p - 1.8) / 0.4) * smooth((3 - p) / 0.25);
    faded(ctx, out, () => turned(ctx, -70, -34 - out * 12, -0.14, () => { box(ctx, -23, -23, 46, 52, 3, WHITE); box(ctx, -18, -18, 36, 32, 2, '#8FD0FF'); shape(ctx, [[-18, 14], [-4, -6], [8, 14]], '#5CC46F'); dot(ctx, 9, -8, 5, '#FFD43B'); }));
  },
  recordingpodcast(ctx, t, c, family, who) {
    // Talks into a microphone with headphones on.
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'short', mood: 'talk', left: [-48, 66], right: [50, 60 + wave(t, 1.4) * 5], head: () => {
      curve(ctx, 0, -4, 43, Math.PI * 1.04, Math.PI * 1.96, 7, BEZEL);
      for (const s of [-1, 1]) box(ctx, s * 42 - 7, -10, 14, 26, 6, c.tones.red);
    } }, who);
    line(ctx, [[0, 60], [0, 90]], 5, STEEL);
    box(ctx, -22, 86, 44, 7, 3, STEEL);
    box(ctx, -11, 34, 22, 34, 11, BEZEL);
    for (const y of [43, 49, 55]) line(ctx, [[-7, y], [7, y]], 2, GREY);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const h = 7 + Math.abs(wave(t, 0.9, i * 0.21 + (s > 0 ? 0.3 : 0))) * 24; box(ctx, s * (66 + i * 9) - 2.5, -46 - h / 2, 5, h, 2.5, c.tones[['blue', 'green', 'yellow', 'pink'][i]]); }
  },
  listeningradio(ctx, t, c, family, who) {
    // An old radio plays and the listener nods.
    notes(ctx, t, c, -62, -14);
    at(ctx, 46, 24 + Math.abs(wave(t, 1)) * 3, 0.76, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'bun', mood: t % 4 > 2 ? 'laugh' : 'smile', left: [-48, 66], right: [50, 62] }, who));
    line(ctx, [[-22, 14], [-8, -34]], 4, STEEL);
    dot(ctx, -8, -34, 4, STEEL);
    box(ctx, -96, 14, 88, 62, 9, '#C8703A');
    box(ctx, -90, 20, 76, 50, 5, '#F3DDB3');
    const beat = Math.abs(wave(t, 0.5)) * 1.6;
    dot(ctx, -70, 48, 16 + beat, BEZEL);
    ring(ctx, -70, 48, 9, 2.5, GREY);
    box(ctx, -48, 27, 30, 11, 2, WHITE);
    line(ctx, [[-33 + wave(t, 6) * 11, 28], [-33 + wave(t, 6) * 11, 37]], 2.4, '#F2646A');
    for (const x of [-41, -25]) dot(ctx, x, 55, 6, BEZEL);
    box(ctx, -98, 78, 196, 7, 3, c.brown);
  },
  ridinghorse(ctx, t, c, family, who) {
    // Gallops over a field.
    const hop = Math.abs(wave(t, 0.8)) * 7;
    const run = wave(t, 0.8);
    ground(ctx, t, c, 90);
    const coat = '#A8693A';
    const mane = '#5E3820';
    ctx.save();
    ctx.translate(0, -hop);
    for (const [x, s] of [[-34, 1], [-24, -1], [28, -1], [38, 1]]) line(ctx, [[x, 44], [x + run * s * 13, 66], [x + run * s * 20 - 4, 86 + (run * s > 0 ? -3 : 0)]], 9, s > 0 ? coat : '#8D5630');
    line(ctx, [[-48, 30], [-66, 38 + run * 4], [-74, 60 + run * 6]], 10, mane);
    oval(ctx, 0, 36, 52, 21, coat);
    shape(ctx, [[26, 30], [52, -20], [72, -14], [52, 46]], coat);
    turned(ctx, 70, -14, 0.5, () => { oval(ctx, 7, 0, 24, 12, coat); dot(ctx, 4, -4, 2.8, INK); dot(ctx, 26, 1, 2, INK); });
    shape(ctx, [[53, -20], [55, -38], [64, -22]], coat);
    line(ctx, [[52, -20], [40, 2], [32, 20]], 9, mane);
    figure(ctx, -4, 4, 0.8, t, c, who, { shirt: c.tones.red, mood: 'laugh', lean: 0.12, legs: [[0.75, 0.05], [0.6, -0.05]], arms: [[1.05, 1.5], [0.9, 1.4]] });
    line(ctx, [[30, -12], [80, 0]], 2.5, INK);
    ctx.restore();
  },
  flyingdrone(ctx, t, c, family, who) {
    // Steers a drone with a remote control.
    const x = -8 + wave(t, 5) * 36;
    const y = -68 + wave(t, 2.6) * 8;
    turned(ctx, x, y, wave(t, 5, 0.25) * 0.14, () => {
      line(ctx, [[-32, -4], [32, -4]], 5, STEEL);
      box(ctx, -15, -9, 30, 17, 7, c.front);
      dot(ctx, 0, 9, 5, BEZEL);
      if (t % 1 < 0.6) dot(ctx, 9, -1, 2.8, '#F2646A');
      for (const s of [-1, 1]) { line(ctx, [[s * 32, -4], [s * 32, -12]], 4, STEEL); faded(ctx, 0.8, () => oval(ctx, s * 32, -13, 10 + 8 * Math.abs(wave(t, 0.17)), 2.6, c.tones.blue)); }
    });
    at(ctx, 22, 40, 0.72, () => {
      human(ctx, t, c, { shirt: c.tones.green, hair: 'short', mood: 'laugh', left: [-24, 58], right: [24, 58] }, who);
      line(ctx, [[12, 46], [18, 22]], 3.5, STEEL);
      box(ctx, -27, 46, 54, 26, 8, BEZEL);
      for (const s of [-1, 1]) dot(ctx, s * 12 + wave(t, 5, 0.25) * 3, 57, 5, c.tones.yellow);
      for (const s of [-1, 1]) hand(ctx, c, s * 29, 60);
    });
  },
});
