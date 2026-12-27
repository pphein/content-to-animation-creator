// More animals. They sit like the ones in motion-toddler.js and can talk too.
import { contrast } from './look.js';
import { INK, WHITE, animal, cheeks, nose, oval, withBright } from './motion-bright.js';
import { TAU, at, box, dot, during, faded, line, shape, smooth, wave } from './motion-parts.js';
import { face } from './motion-figure.js';

// Black fur would be lost on a dark background.
const black = (c) => (contrast('#3B3548', c.sky) >= 1.5 ? '#3B3548' : '#77708C');

// White fur, where it can be seen.
const snow = (c) => (contrast(WHITE, c.sky) >= 1.2 ? (c.light ? WHITE : c.cream) : c.cream);

function tail(ctx, points, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  ctx.bezierCurveTo(...points[1], ...points[2], ...points[3]);
  ctx.stroke();
}

// For animals with a head of their own shape.
const headFace = (ctx, t, c, act, y, scale) => { cheeks(ctx, 26, y + 13, 5.5); at(ctx, 0, y, scale, () => face(ctx, t, c, act?.mood ?? 'smile', act?.talking)); };

export const MORE_ANIMALS = withBright({
  tiger(ctx, t, c, family, act) {
    // The striped tail swings.
    const x = 72 + wave(t, 2.4) * 8;
    tail(ctx, [[28, 84], [70, 94], [84, 66], [x, 34]], 12, act?.shirt ?? c.tones.orange);
    tail(ctx, [[x + 4, 50], [x + 3, 45], [x + 1, 39], [x, 34]], 12, INK);
    animal(ctx, t, c, act, { fur: c.tones.orange, back: (fur) => {
      for (const s of [-1, 1]) { dot(ctx, s * 36, -32, 15, fur); dot(ctx, s * 36, -32, 8, c.pale); }
    }, front: () => {
      shape(ctx, [[-5, -41], [5, -41], [0, -20]], INK);
      for (const s of [-1, 1]) {
        shape(ctx, [[s * 14, -39], [s * 22, -36], [s * 14, -22]], INK);
        for (const y of [-6, 8]) shape(ctx, [[s * 49, y - 5], [s * 49, y + 4], [s * 34, y]], INK);
      }
      oval(ctx, 0, 18, 24, 16, c.pale);
    }, over: () => nose(ctx, 8, c.tones.pink) });
  },

  panda(ctx, t, c, family, act) {
    // Eats a stick of bamboo.
    const dark = black(c);
    const near = during(t % 4, 0.6, 2.8, 0.6);
    const hand = [44 - 12 * near, 48 - 24 * near];
    animal(ctx, t, c, act, { fur: snow(c), belly: c.pale, limb: dark, foot: dark, right: hand, back: () => { for (const s of [-1, 1]) dot(ctx, s * 37, -32, 16, dark); },
      front: () => { for (const s of [-1, 1]) oval(ctx, s * 18, 0, 13, 16, act?.shirt ?? '#8E87A0', s * 0.45); }, over: () => nose(ctx, 10) });
    line(ctx, [[hand[0] + 14, hand[1] + 26], [hand[0] - 10, hand[1] - 22]], 8, c.tones.green);
    oval(ctx, hand[0] + 2, hand[1] - 26, 13, 5, c.tones.green, -0.5);
    dot(ctx, ...hand, 10, dark);
  },

  fox(ctx, t, c, family, act) {
    // A large tail with a white tip.
    const fur = act?.shirt ?? c.tones.orange;
    const sway = wave(t, 2.6) * 6;
    tail(ctx, [[24, 80], [60, 96], [82, 70], [70 + sway, 34]], 30, fur);
    dot(ctx, 70 + sway, 32, 14.5, WHITE);
    animal(ctx, t, c, act, { fur: c.tones.orange, back: () => {
      for (const s of [-1, 1]) { shape(ctx, [[s * 10, -34], [s * 42, -70], [s * 48, -12]], fur); shape(ctx, [[s * 24, -38], [s * 39, -58], [s * 42, -26]], INK); }
    }, front: () => { for (const s of [-1, 1]) oval(ctx, s * 21, 16, 26, 18, c.pale, -s * 0.45); }, over: () => nose(ctx, 9) });
  },

  mouse(ctx, t, c, family, act) {
    // Nibbles cheese. Its whiskers shake.
    const bite = Math.abs(wave(t, 0.9)) * 3;
    const fur = act?.shirt ?? c.tones.gray;
    tail(ctx, [[-28, 86], [-70, 98], [-66, 58], [-84, 52 + wave(t, 2) * 5]], 5, c.tones.pink);
    animal(ctx, t, c, act, { fur: c.tones.gray, rx: 43, ry: 38, headY: -10, left: [-14, 50 - bite], right: [14, 50 - bite], back: () => {
      for (const s of [-1, 1]) { dot(ctx, s * 42, -34, 27, fur); dot(ctx, s * 42, -34, 18, c.tones.pink); }
    }, over: () => {
      nose(ctx, 9, c.tones.pink, 5.5);
      const w = wave(t, 0.5) * 2;
      for (const s of [-1, 1]) for (const y of [8, 15]) line(ctx, [[s * 24, y], [s * 52, y + (y - 11) * 1.2 + w]], 2, c.front);
    } });
    shape(ctx, [[-20, 58 - bite], [18, 40 - bite], [22, 58 - bite], [22, 74 - bite], [-20, 74 - bite]], c.tones.yellow);
    for (const [x, y, r] of [[-8, 66, 4], [9, 62, 5], [12, 52, 3]]) faded(ctx, 0.35, () => dot(ctx, x, y - bite, r, '#B36B00'));
    for (const s of [-1, 1]) dot(ctx, s * 19, 60 - bite, 8, fur);
  },

  sheep(ctx, t, c, family, act) {
    // The wool breathes softly.
    const wool = act?.shirt ?? snow(c);
    const p = wave(t, 2.8);
    const cloud = (x, y, rx, ry, n, r) => { for (let i = 0; i < n; i++) { const a = (i * TAU) / n; dot(ctx, x + Math.cos(a) * rx, y + Math.sin(a) * ry, r + p, wool); } oval(ctx, x, y, rx, ry, wool); };
    for (const s of [-1, 1]) line(ctx, [[s * 17, 76], [s * 17, 92]], 13, black(c));
    cloud(0, 52, 38, 26, 11, 13);
    ctx.save();
    ctx.translate(0, p);
    for (const s of [-1, 1]) oval(ctx, s * 45, -10 + wave(t, 2.2, s * 0.2) * 2, 18, 9, c.skin, s * 0.4);
    ctx.restore();
    oval(ctx, 0, -16 + p, 36, 36, c.skin);
    at(ctx, 0, -20 + p, 1.1, () => { cheeks(ctx, 24, 14, 6); face(ctx, t, c, act?.mood ?? 'smile', act?.talking); });
    cloud(0, -48 + p, 24, 9, 8, 11);
  },

  horse(ctx, t, c, family, act) {
    // Shakes its mane.
    const fur = act?.shirt ?? c.brown;
    const mane = c.light ? '#4A2C1A' : '#7A4A2B';
    const shake = wave(t, 0.8) * during(t % 4, 1.2, 2.6, 0.3) * 5;
    tail(ctx, [[30, 70], [66, 58], [66, 84], [76 + shake, 94]], 13, mane);
    animal(ctx, t, c, act, { fur: c.brown, foot: mane, rx: 38, ry: 44, headY: -20, faceY: -9, back: () => {
      for (let i = 0; i < 5; i++) dot(ctx, -36 - (i % 2) * 4 + shake * 0.5, -30 + i * 15, 13, mane);
      for (const s of [-1, 1]) { shape(ctx, [[s * 12, -36], [s * 26, -66], [s * 34, -28]], fur); shape(ctx, [[s * 18, -40], [s * 25, -57], [s * 29, -34]], c.tones.pink); }
    }, front: () => oval(ctx, 0, 24, 32, 21, c.pale), over: () => {
      for (const s of [-1, 1]) oval(ctx, s * 18, 20, 3.4, 4.6, INK);
      for (const [x, r] of [[-12, 11], [2, 13], [13, 9]]) dot(ctx, x + shake, -40, r, mane);
      shape(ctx, [[-13, -36], [12, -36], [-3 + shake, -18]], mane);
    } });
  },

  chicken(ctx, t, c, family, act) {
    // Flaps, and an egg appears.
    const loop = t % 4.5;
    const flap = during(loop, 0.5, 2, 0.25) * Math.abs(wave(t, 0.5));
    const fur = act?.shirt ?? snow(c);
    for (const a of [-0.35, 0, 0.35]) oval(ctx, 44 + Math.cos(a) * 8, 44 + a * 34, 23, 9, fur, a - 0.5);
    animal(ctx, t, c, act, { fur: snow(c), foot: c.tones.orange, left: [-30, 54], right: [30, 54], rx: 42, ry: 39, back: () => { for (const [x, y] of [[-12, -38], [1, -45], [14, -38]]) dot(ctx, x, y, 11, c.tones.red); }, over: () => {
      shape(ctx, [[-10, 6], [10, 6], [0, 17]], c.tones.orange);
      for (const s of [-1, 1]) oval(ctx, s * 5, 36, 5, 8, c.tones.red);
    } });
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s * 30, 42);
      ctx.rotate(-s * (0.2 + 1.2 * flap));
      oval(ctx, s * 3, 18, 13, 23, fur);
      faded(ctx, 0.15, () => oval(ctx, s * 3, 18, 13, 23, INK));
      ctx.restore();
    }
    const egg = smooth((loop - 2) / 0.3) * smooth((4.5 - loop) / 0.3);
    if (egg > 0 && !act) { oval(ctx, -72, 82, 13 * egg, 16 * egg, c.pale); faded(ctx, 0.5, () => oval(ctx, -76, 76, 3 * egg, 5 * egg, WHITE)); }
  },

  penguin(ctx, t, c, family, act) {
    // Waddles from side to side.
    const dark = act?.shirt ?? black(c);
    ctx.save();
    ctx.translate(0, 94);
    ctx.rotate(wave(t, 1.6) * 0.07 * (act ? 0.3 : 1));
    ctx.translate(0, -94);
    const w = Math.abs(wave(t, 1.6)) * 8;
    animal(ctx, t, c, act, { fur: dark, belly: WHITE, foot: c.tones.orange, left: [-46 - w, 60 - w], right: [46 + w, 60 - w], rx: 46, ry: 42, front: () => {
      for (const s of [-1, 1]) oval(ctx, s * 14, 0, 19, 20, WHITE);
      oval(ctx, 0, 16, 28, 18, WHITE);
    }, over: () => shape(ctx, [[-9, 5], [9, 5], [0, 14]], c.tones.orange) });
    box(ctx, -30, 21, 60, 11, 5, c.tones.red);
    box(ctx, 12, 26, 12, 26, 4, c.tones.red);
    ctx.restore();
  },

  turtle(ctx, t, c, family, act) {
    // Hides in its shell, then looks out.
    const hide = act ? 0 : during(t % 5, 2.6, 4.2, 0.5);
    const y = 34 * hide;
    animal(ctx, t, c, act, { fur: c.tones.green, headY: -14 + y, rx: 42, ry: 38, left: [-54 + 16 * hide, 62], right: [54 - 16 * hide, 62], behind: () => {
      oval(ctx, 0, 50, 62, 48, c.brown);
      for (const [a, b] of [[-46, 30], [46, 30], [-50, 62], [50, 62]]) faded(ctx, 0.4, () => dot(ctx, a, b, 9, INK));
    } });
    if (hide > 0) faded(ctx, hide, () => { ctx.fillStyle = c.brown; ctx.beginPath(); ctx.ellipse(0, 52, 60, 44, 0, 0, Math.PI); ctx.fill(); });
  },

  giraffe(ctx, t, c, family, act) {
    // Bends its long neck.
    const fur = act?.shirt ?? c.tones.yellow;
    const lean = wave(t, 3.6) * 5;
    oval(ctx, 0, 72, 40, 24, fur);
    for (const s of [-1, 1]) { line(ctx, [[s * 22, 76], [s * 22, 90]], 14, fur); box(ctx, s * 22 - 8, 87, 16, 9, 3, c.brown); }
    line(ctx, [[0, 70], [lean, -30]], 27, fur);
    for (const [x, y, r] of [[-22, 66, 8], [6, 76, 8], [26, 68, 7], [-4, 48, 7], [7, 28, 6], [-5, 10, 6]]) dot(ctx, x + lean * (70 - y) / 100, y, r, c.brown);
    ctx.save();
    ctx.translate(lean, -48);
    ctx.rotate(wave(t, 3.6) * 0.06);
    for (const s of [-1, 1]) {
      line(ctx, [[s * 11, -22], [s * 13, -42]], 6, fur);
      dot(ctx, s * 13, -43, 6.5, c.brown);
      oval(ctx, s * 41, -14 + wave(t, 1.8, s * 0.2) * 2, 14, 7, fur, -s * 0.35);
    }
    oval(ctx, 0, 0, 34, 31, fur);
    oval(ctx, 0, 15, 28, 17, c.pale);
    headFace(ctx, t, c, act, -5, 1.08);
    for (const s of [-1, 1]) oval(ctx, s * 14, 9, 2.6, 3.6, INK);
    ctx.restore();
  },

  crocodile(ctx, t, c, family, act) {
    // Snaps its long mouth.
    const fur = act?.shirt ?? c.tones.green;
    const snap = act ? (act.talking ? Math.abs(wave(t, 0.62)) : 0.12) : during(t % 3, 0.6, 1.9, 0.35);
    tail(ctx, [[30, 82], [66, 96], [88, 80], [84 + wave(t, 2) * 4, 56]], 15, fur);
    oval(ctx, 0, 62, 37, 35, fur);
    oval(ctx, 0, 66, 23, 25, c.pale);
    for (const s of [-1, 1]) { oval(ctx, s * 22, 90, 17, 9, fur); line(ctx, [[s * 28, 44], [s * 46, 62]], 17, fur); }
    const y = wave(t, 2.8) * 1.4;
    const jaw = 16 * snap;
    box(ctx, -42, 2 + y + jaw, 84, 24, [4, 4, 22, 22], fur);
    if (snap > 0.05) box(ctx, -34, 4 + y, 68, 6 + jaw, 3, c.tones.red);
    for (const s of [-1, 1]) { dot(ctx, s * 21, -42 + y, 18, fur); dot(ctx, s * 21, -43 + y, 12, WHITE); }
    box(ctx, -46, -44 + y, 92, 52, [26, 26, 22, 22], fur);
    for (const s of [-1, 1]) { dot(ctx, s * 21, -42 + y, 12.5, WHITE); oval(ctx, s * 14, -9 + y, 3.4, 2.6, INK); }
    for (let i = 0; i < 6; i++) shape(ctx, [[-36 + i * 12.4, 7 + y], [-26 + i * 12.4, 7 + y], [-31 + i * 12.4, 15 + y]], WHITE);
    // Only the eyes and brows of the face: the mouth is the jaw.
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -80, 120, 58 + y);
    ctx.clip();
    at(ctx, 0, -46 + y, 1.55, () => face(ctx, t, c, act?.mood ?? 'smile', false));
    ctx.restore();
  },

  squirrel(ctx, t, c, family, act) {
    // A curled tail and an acorn.
    const fur = act?.shirt ?? c.brown;
    const sway = wave(t, 2.4) * 4;
    tail(ctx, [[22, 80], [84, 92], [86, 30], [58 + sway, 6]], 32, fur);
    faded(ctx, 0.35, () => tail(ctx, [[30, 80], [80, 84], [80, 34], [58 + sway, 10]], 11, c.pale));
    const bite = Math.abs(wave(t, 1)) * 3;
    animal(ctx, t, c, act, { fur: c.brown, rx: 44, ry: 39, left: [-13, 52 - bite], right: [13, 52 - bite], back: () => {
      for (const s of [-1, 1]) { shape(ctx, [[s * 14, -30], [s * 34, -62], [s * 42, -18]], fur); shape(ctx, [[s * 24, -34], [s * 33, -50], [s * 37, -26]], c.pale); }
    }, front: () => { for (const s of [-1, 1]) oval(ctx, s * 13, 17, 17, 13, c.pale); }, over: () => { nose(ctx, 9); } });
    oval(ctx, 0, 60 - bite, 13, 16, c.tones.orange);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(0, 52 - bite, 16, 10, 0, Math.PI, 0);
    ctx.fill();
    line(ctx, [[0, 43 - bite], [2, 37 - bite]], 4, INK);
    for (const s of [-1, 1]) dot(ctx, s * 15, 60 - bite, 8, fur);
  },
});
