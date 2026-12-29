// Moving drawings for toddlers: animals that can also talk in a dialogue, and
// things to play with and learn. Movements are slow and shapes are large.
// Same rules as motion.js.
import { CHEEK, INK, RAINBOW, WHITE, animal, bubbleBall, cheeks, human, nose, oval, puff, smiley, star, wheel, withBright } from './motion-bright.js';
import { TAU, at, box, clamp, dot, during, faded, line, shape, smooth, wave, words, chosen, fit } from './motion-parts.js';
import { curve, drop, face, heart } from './motion-figure.js';

export const ANIMALS = withBright({
  bunny(ctx, t, c, family, act) {
    // One ear folds down and comes up again. Holds a carrot.
    const fold = during(t % 4, 1.4, 2.8, 0.4);
    const hand = [50, 40 + wave(t, 1.8) * 3];
    animal(ctx, t, c, act, { fur: c.cream, headY: -10, right: hand, back: (fur) => {
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 20, -30);
        ctx.rotate(s * (0.12 + (s > 0 ? fold * 0.95 : 0)) + wave(t, 2.2) * 0.03);
        oval(ctx, 0, -27, 13, 32, fur);
        oval(ctx, 0, -26, 6.5, 23, c.tones.pink);
        ctx.restore();
      }
    }, over: () => {
      nose(ctx, 9, c.tones.pink, 5);
      if (act?.talking) return;
      for (const s of [0, 1]) box(ctx, -6 + s * 6.4, 27, 5.6, 9, 2, WHITE);
    } });
    ctx.save();
    ctx.translate(...hand);
    ctx.rotate(0.35);
    for (const a of [-0.5, 0, 0.5]) line(ctx, [[0, -14], [Math.sin(a) * 18, -16 - Math.cos(a) * 16]], 6, c.tones.green);
    shape(ctx, [[-10, -14], [10, -14], [3, 26], [-3, 26]], c.tones.orange);
    dot(ctx, 0, -13, 10, c.tones.orange);
    ctx.restore();
    dot(ctx, hand[0] - 4, hand[1] + 2, 9, act?.shirt ?? c.cream);
  },

  bear(ctx, t, c, family, act) {
    // Hugs a heart that beats.
    const beat = 1 + 0.09 * Math.max(0, wave(t, 1.5));
    animal(ctx, t, c, act, { fur: c.brown, back: (fur) => {
      for (const s of [-1, 1]) { dot(ctx, s * 37, -33, 17, fur); dot(ctx, s * 37, -33, 9, c.pale); }
    }, front: () => oval(ctx, 0, 18, 23, 17, c.pale), over: () => nose(ctx, 8) });
    heart(ctx, 0, 62, 54 * beat, c.tones.red);
    for (const s of [-1, 1]) line(ctx, [[s * 30, 46], [s * 18, 66]], 17, act?.shirt ?? c.brown);
  },

  duck(ctx, t, c, family, act) {
    // Flaps its wings, then rests.
    const flap = during(t % 3.6, 0.4, 2.2, 0.3) * (0.55 + 0.45 * wave(t, 0.5));
    const fur = act?.shirt ?? c.tones.yellow;
    animal(ctx, t, c, act, { fur: c.tones.yellow, belly: c.pale, foot: c.tones.orange, left: [-30, 52], right: [30, 52], rx: 45, ry: 41, back: (color) => {
      for (const a of [-0.5, 0, 0.5]) line(ctx, [[0, -36], [Math.sin(a) * 16, -40 - Math.cos(a) * 13]], 7, color);
    }, front: () => { oval(ctx, 0, 18, 25, 13, c.tones.orange); } });
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s * 30, 44);
      ctx.rotate(-s * (0.25 + 1.35 * flap));
      oval(ctx, s * 3, 19, 13, 25, fur);
      faded(ctx, 0.14, () => oval(ctx, s * 3, 19, 13, 25, INK));
      ctx.restore();
    }
  },

  elephant(ctx, t, c, family, act) {
    // Flaps its ears and sprays water with its trunk.
    const spray = during(t % 4.5, 1, 3.4, 0.4);
    const lift = 14 * spray;
    const ears = wave(t, 1.8) * 0.12;
    const fur = act?.shirt ?? c.tones.blue;
    animal(ctx, t, c, act, { fur: c.tones.blue, rx: 44, ry: 40, faceX: -7, back: () => {
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 34, -4);
        ctx.rotate(s * ears);
        oval(ctx, s * 26, 0, 32, 36, fur);
        oval(ctx, s * 28, 2, 21, 25, c.tones.pink);
        ctx.restore();
      }
    }, over: () => {
      for (const [width, color, a] of [[20, INK, 0.2], [16, fur, 1]]) faded(ctx, a, () => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(15, 13);
        ctx.bezierCurveTo(18, 42, 52, 50, 57, 22 - lift);
        ctx.stroke();
      });
    } });
    for (let i = 0; i < 5; i++) {
      const p = (t / 1.1 + i / 5) % 1;
      const s = i % 2 ? 1 : -0.55;
      faded(ctx, spray * smooth((1 - p) / 0.3), () => drop(ctx, 58 + s * 30 * p, -14 - lift - 150 * p * (0.62 - p), 5.5, c.tones.blue));
    }
  },

  lion(ctx, t, c, family, act) {
    // The mane sways and it roars softly.
    const roar = !act && t % 4 > 1.4 && t % 4 < 2.8;
    ctx.strokeStyle = act?.shirt ?? c.tones.yellow;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(30, 82);
    ctx.quadraticCurveTo(76, 88, 74 + wave(t, 2.4) * 6, 48);
    ctx.stroke();
    dot(ctx, 74 + wave(t, 2.4) * 6, 44, 11, c.brown);
    animal(ctx, t, c, roar ? { talking: true, mood: 'laugh' } : act, { fur: c.tones.yellow, headY: -20, rx: 42, ry: 38, back: (fur) => {
      for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + wave(t, 3.4) * 0.05; dot(ctx, Math.cos(a) * 49, Math.sin(a) * 46, 19 + (roar ? 2 : 0), c.brown); }
      for (const s of [-1, 1]) dot(ctx, s * 31, -33, 12, fur);
    }, front: () => oval(ctx, 0, 18, 20, 14, c.pale), over: () => nose(ctx, 8) });
  },

  monkey(ctx, t, c, family, act) {
    // Swings its tail and lifts a banana.
    const up = smooth(0.5 + 0.8 * wave(t, 2.8));
    const hand = [54, 48 - 34 * up];
    const fur = act?.shirt ?? c.brown;
    ctx.strokeStyle = fur;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-30, 82);
    ctx.bezierCurveTo(-88, 92, -84, 40, -66 + wave(t, 2.6) * 6, 46);
    ctx.stroke();
    animal(ctx, t, c, act, { fur: c.brown, mood: 'laugh', rx: 44, ry: 40, right: hand, back: () => {
      for (const s of [-1, 1]) { dot(ctx, s * 46, 0, 17, fur); dot(ctx, s * 46, 0, 10, c.pale); }
    }, front: () => {
      for (const s of [-1, 1]) dot(ctx, s * 14, -2, 18, c.pale);
      oval(ctx, 0, 17, 30, 19, c.pale);
    }, over: () => { for (const s of [-1, 1]) dot(ctx, s * 3.6, 9, 2, INK); } });
    curve(ctx, hand[0] - 10, hand[1] - 24, 24, -0.75, 1.05, 12, c.tones.yellow);
    dot(ctx, hand[0] + 8, hand[1] - 41, 4, INK);
    dot(ctx, ...hand, 10, fur);
  },

  pig(ctx, t, c, family, act) {
    // Jumps in a puddle.
    const p = (t % 2.4) / 1.1;
    const jump = act || p >= 1 ? 0 : 4 * p * (1 - p);
    const land = act ? 0 : during(t % 2.4, 1.05, 1.9, 0.25);
    if (!act) oval(ctx, 0, 92, 62 + 8 * land, 7, c.tones.blue);
    for (const s of [-1, 1]) for (const k of [0, 1]) faded(ctx, land, () => drop(ctx, s * (58 + k * 18), 76 - 22 * land + k * 10, 5, c.tones.blue));
    at(ctx, 0, 4 - 12 * jump, 0.96, () => animal(ctx, t, c, act, { fur: c.tones.pink, rx: 53, back: (fur) => {
      curve(ctx, 56, 66, 8, 0.4, 5.6, 4.5, fur);
    }, over: (fur) => {
      // Ears that fold over the forehead, and a wide snout.
      for (const s of [-1, 1]) {
        const ear = [[s * 14, -39], [s * 47, -43], [s * 40, -13 + wave(t, 2.4, s * 0.1) * 2]];
        shape(ctx, ear, fur);
        line(ctx, [...ear, ear[0]], 7, fur);
        faded(ctx, 0.3, () => { shape(ctx, ear, '#C2255C'); line(ctx, [...ear, ear[0]], 7, '#C2255C'); });
      }
      oval(ctx, 0, 7, 17, 10.5, fur);
      faded(ctx, 0.35, () => oval(ctx, 0, 7, 17, 10.5, '#C2255C'));
      for (const s of [-1, 1]) oval(ctx, s * 6, 7, 2.8, 4, INK);
    } }));
  },

  cow(ctx, t, c, family, act) {
    // Its bell rings and it chews.
    const swing = wave(t, 1.4) * 0.3;
    animal(ctx, t, c, act, { fur: c.cream, rx: 45, ry: 43, foot: c.brown, back: (fur) => {
      for (const s of [-1, 1]) {
        curve(ctx, s * 15, -44, 14, s > 0 ? -0.5 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 0.5, 9, c.tones.yellow);
        oval(ctx, s * 52, -20 + wave(t, 2.4, s * 0.2) * 3, 20, 10, fur, s * 0.35);
        oval(ctx, s * 53, -19 + wave(t, 2.4, s * 0.2) * 3, 12, 5.5, c.tones.pink, s * 0.35);
      }
    }, front: () => {
      oval(ctx, 22, -10, 18, 20, c.brown, 0.3);
      oval(ctx, 0, 20, 33, 18, c.tones.pink);
    }, over: () => { for (const s of [-1, 1]) oval(ctx, s * 17, 13, 3, 4, INK); } });
    ctx.save();
    ctx.translate(0, 32);
    ctx.rotate(swing);
    box(ctx, -11, 2, 22, 20, [10, 10, 3, 3], c.tones.yellow);
    dot(ctx, 0, 24, 4.5, INK);
    ctx.restore();
  },

  frog(ctx, t, c, family, act) {
    // Hops on a leaf.
    const p = ((t % 2.6) - 0.5) / 0.9;
    const hop = act || p <= 0 || p >= 1 ? 0 : 4 * p * (1 - p);
    const fur = act?.shirt ?? c.tones.green;
    if (!act) { oval(ctx, 0, 93, 84, 7, c.tones.blue); faded(ctx, 0.9, () => oval(ctx, 0, 90, 62, 7, c.brown)); }
    ctx.save();
    ctx.translate(0, (act ? 0 : -3) - 28 * hop);
    animal(ctx, t, c, act, { fur: c.tones.green, headY: -4, rx: 53, ry: 36, faceY: -31, back: () => { for (const s of [-1, 1]) dot(ctx, s * 19, -28, 20, fur); },
      front: () => { for (const s of [-1, 1]) dot(ctx, s * 17, -28, 13.5, WHITE); } });
    ctx.restore();
  },

  owl(ctx, t, c, family, act) {
    // Tilts its head on a branch at night.
    const fur = act?.shirt ?? c.tones.purple;
    const tilt = 0.2 * during(t % 4.6, 1, 2.8, 0.5);
    line(ctx, [[-90, 92], [90, 88]], 11, c.brown);
    for (const [x, y] of [[-76, 82], [80, 78]]) oval(ctx, x, y, 13, 6, c.tones.green, -0.5);
    oval(ctx, 0, 48, 42, 42, fur);
    oval(ctx, 0, 56, 27, 30, c.pale);
    for (let i = 0; i < 5; i++) faded(ctx, 0.5, () => curve(ctx, -12 + (i % 3) * 12 + (i > 2 ? 6 : 0), 46 + (i > 2 ? 14 : 0), 5, 0.2, Math.PI - 0.2, 3, fur));
    for (const s of [-1, 1]) {
      oval(ctx, s * 41, 48 + wave(t, 2.8), 13, 29, fur, s * 0.18);
      faded(ctx, 0.18, () => oval(ctx, s * 41, 48 + wave(t, 2.8), 13, 29, INK, s * 0.18));
      for (const k of [-6, 0, 6]) line(ctx, [[s * 16 + k, 86], [s * 16 + k, 92]], 5, c.tones.orange);
    }
    ctx.save();
    ctx.translate(0, -26);
    ctx.rotate(tilt);
    for (const s of [-1, 1]) shape(ctx, [[s * 12, -32], [s * 44, -56], [s * 47, -8]], fur);
    oval(ctx, 0, 0, 50, 41, fur);
    for (const s of [-1, 1]) dot(ctx, s * 18, -5, 19, WHITE);
    cheeks(ctx, 37, 14, 6);
    at(ctx, 0, -7, 1.25, () => face(ctx, t, c, act?.mood ?? 'smile', act?.talking));
    shape(ctx, [[-6, 1], [6, 1], [0, 11]], c.tones.orange);
    ctx.restore();
  },
});

// ---- things to see, play with and learn ----

function apple(ctx, x, y, r, c) {
  line(ctx, [[x, y - r * 0.6], [x + r * 0.12, y - r * 1.25]], r * 0.2, c.brown);
  oval(ctx, x + r * 0.5, y - r * 1.12, r * 0.42, r * 0.2, c.tones.green, -0.4);
  for (const s of [-1, 1]) oval(ctx, x + s * r * 0.36, y, r * 0.66, r * 0.86, c.tones.red);
  faded(ctx, 0.5, () => oval(ctx, x - r * 0.5, y - r * 0.3, r * 0.14, r * 0.24, WHITE, 0.4));
}

export const PLAY = withBright({
  sun(ctx, t, c) {
    // Rays turn slowly around a smiling face.
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12 + t * 0.18;
      const r = 84 + 6 * wave(t, 2.4, i * 0.5);
      line(ctx, [[Math.cos(a) * 68, Math.sin(a) * 68], [Math.cos(a) * r, Math.sin(a) * r]], 12, i % 2 ? c.tones.yellow : c.tones.orange);
    }
    dot(ctx, 0, 0, 56 + wave(t, 2.8), c.tones.yellow);
    smiley(ctx, 0, -8, 1.5, t, c, t % 6 > 3.6 ? 'laugh' : 'smile');
  },

  rainbow(ctx, t, c) {
    // The colors are painted one after another.
    const loop = t % 9;
    const end = smooth((9 - loop) / 0.6);
    RAINBOW.forEach((name, i) => {
      const p = smooth((loop - 0.3 - i * 0.55) / 0.8);
      if (p > 0) faded(ctx, end, () => { ctx.lineCap = 'butt'; ctx.strokeStyle = c.tones[name]; ctx.lineWidth = 11.5; ctx.beginPath(); ctx.arc(0, 48, 90 - i * 11, Math.PI, Math.PI + Math.PI * p); ctx.stroke(); });
    });
    const y = 54 + wave(t, 3.2) * 2;
    puff(ctx, -60, y, 0.72, c.cloud);
    puff(ctx, 60, y, 0.72, c.cloud);
    faded(ctx, smooth((loop - 4.4) / 0.5) * end, () => { heart(ctx, 0, 34 + wave(t, 2) * 3, 34, c.tones.pink); });
  },

  rain(ctx, t, c) {
    // A cloud with a face lets drops fall into a puddle.
    for (let i = 0; i < 7; i++) {
      const p = (t / 1.7 + i * 0.37) % 1;
      faded(ctx, smooth(p / 0.12) * smooth((1 - p) / 0.1), () => drop(ctx, -54 + i * 18, 12 + p * 68, 6.5, c.tones.blue));
    }
    oval(ctx, 0, 88, 80, 9, c.tones.blue);
    for (let i = 0; i < 3; i++) {
      const p = (t / 1.7 + i / 3) % 1;
      faded(ctx, (1 - p) * 0.8, () => { ctx.strokeStyle = WHITE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse([-40, 6, 42][i], 88, 4 + p * 22, 1 + p * 5, 0, 0, TAU); ctx.stroke(); });
    }
    const x = wave(t, 5) * 4;
    puff(ctx, x, -38, 1.55, c.tones.gray);
    smiley(ctx, x + 4, -44, 1.1, t, c);
  },

  flower(ctx, t, c) {
    // Grows from the ground, opens and smiles.
    const loop = t % 8;
    const end = smooth((8 - loop) / 0.5);
    const grow = smooth((loop - 0.2) / 1.8);
    const open = smooth((loop - 1.8) / 1);
    const sway = wave(t, 3) * 5 * grow;
    faded(ctx, end, () => {
      const top = 84 - 106 * grow;
      ctx.strokeStyle = c.tones.green;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 86);
      ctx.quadraticCurveTo(0, (86 + top) / 2, sway, top);
      ctx.stroke();
      const leaf = smooth((loop - 1) / 0.8);
      for (const s of [-1, 1]) oval(ctx, s * 22 * leaf, 58, 21 * leaf, 9 * leaf, c.tones.green, -s * 0.45);
      at(ctx, sway, top, 0.2 + 0.8 * open, () => {
        for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + wave(t, 4) * 0.06; oval(ctx, Math.cos(a) * 38, Math.sin(a) * 38, 22, 16, i % 2 ? c.tones.pink : c.tones.red, a); }
        dot(ctx, 0, 0, 31, c.tones.yellow);
        if (open > 0.6) smiley(ctx, 0, -5, 0.84, t, c, loop > 4.5 ? 'laugh' : 'smile');
      });
    });
    oval(ctx, 0, 91, 72, 9, c.brown);
  },

  butterfly(ctx, t, c) {
    // Flies in a slow eight above flowers.
    [[-66, 'red'], [0, 'yellow'], [66, 'blue']].forEach(([x, color], i) => {
      const lean = wave(t, 3, i * 0.3) * 3;
      line(ctx, [[x, 96], [x + lean, 72]], 5, c.tones.green);
      for (let k = 0; k < 5; k++) { const a = (k * TAU) / 5; dot(ctx, x + lean + Math.cos(a) * 9, 68 + Math.sin(a) * 9, 7, c.tones[color]); }
      dot(ctx, x + lean, 68, 6, WHITE);
    });
    ctx.save();
    ctx.translate(wave(t, 7) * 26, -24 + wave(t, 3.5) * 14);
    ctx.rotate(wave(t, 7, 0.25) * 0.2);
    const flap = 0.68 + 0.32 * wave(t, 0.8);
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.scale(s * flap, 1);
      oval(ctx, 32, 22, 22, 20, c.tones.pink, 0.5);
      oval(ctx, 36, -16, 32, 27, c.tones.purple, -0.5);
      dot(ctx, 40, -18, 12, c.tones.yellow);
      dot(ctx, 33, 24, 7, WHITE);
      ctx.restore();
      curve(ctx, s * 12, -40, 12, s > 0 ? Math.PI : -1.4, s > 0 ? Math.PI + 1.4 : 0, 3.6, c.front);
    }
    box(ctx, -7, -22, 14, 58, 7, c.brown);
    dot(ctx, 0, -28, 16, c.brown);
    at(ctx, 0, -31, 0.5, () => face(ctx, t, { ...c, bg: WHITE }, 'smile'));
    ctx.restore();
  },

  star(ctx, t, c) {
    // A star with a face rocks, and small stars shine around it.
    [[-80, -66, 9], [76, -78, 7], [84, 34, 10], [-84, 40, 7], [-46, 86, 8], [50, 86, 6]].forEach(([x, y, r], i) => faded(ctx, 0.25 + 0.75 * (0.5 + 0.5 * wave(t, 2.6, i * 0.19)), () => star(ctx, x, y, r, i % 2 ? c.tones.pink : c.tones.blue)));
    faded(ctx, (c.light ? 0.4 : 0.12) + 0.06 * wave(t, 2.8), () => dot(ctx, 0, 0, 82, c.light ? WHITE : c.tones.yellow));
    ctx.save();
    ctx.rotate(wave(t, 3.6) * 0.13);
    star(ctx, 0, 0, 66 + 2 * wave(t, 2.8), c.tones.yellow);
    smiley(ctx, 0, -7, 1.05, t, c, t % 6 > 4 ? 'laugh' : 'smile');
    ctx.restore();
  },

  fish(ctx, t, c) {
    // Swims among weeds and blows bubbles.
    [[-78, 48], [-62, 66], [66, 60], [82, 42]].forEach(([x, h], i) => {
      ctx.strokeStyle = c.tones.green;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, 92);
      ctx.bezierCurveTo(x - 12, 92 - h * 0.4, x + 12, 92 - h * 0.6, x + wave(t, 2.8, i * 0.2) * 9, 92 - h);
      ctx.stroke();
    });
    ctx.save();
    ctx.translate(-4 + wave(t, 6) * 10, -10 + wave(t, 3) * 8);
    ctx.rotate(wave(t, 3, 0.25) * 0.06);
    const tail = 1 + 0.22 * wave(t, 0.9);
    shape(ctx, [[-40, 0], [-78 * tail, -32], [-68 * tail, 0], [-78 * tail, 32]], c.tones.red);
    shape(ctx, [[-16, -34], [6, -60], [24, -30]], c.tones.red);
    oval(ctx, 4, 0, 56, 42, c.tones.orange);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(4, 0, 56, 42, 0, 0, TAU);
    ctx.clip();
    for (const x of [-34, -10]) box(ctx, x, -44, 11, 88, 5, WHITE);
    ctx.restore();
    oval(ctx, -4, 14, 14, 8, c.tones.red, 0.5 + wave(t, 1.2) * 0.3);
    dot(ctx, 34, -10, 11, WHITE);
    dot(ctx, 37, -9, 6, INK);
    faded(ctx, 0.75, () => dot(ctx, 30, 11, 6, CHEEK));
    curve(ctx, 48, 6, 9, 0.7, 2.5, 4, INK);
    ctx.restore();
    for (let i = 0; i < 4; i++) {
      const p = (t / 3.2 + i / 4) % 1;
      faded(ctx, smooth(p / 0.1) * smooth((1 - p) / 0.2), () => bubbleBall(ctx, 68 + wave(p, 0.6, i * 0.3) * 6, 2 - p * 92, 5 + p * 6));
    }
  },

  ball(ctx, t, c) {
    // Bounces and gets flat when it lands.
    const p = (t % 1.5) / 1.5;
    const up = 4 * p * (1 - p);
    const squash = 0.2 * smooth(1 - up / 0.18);
    faded(ctx, 0.3, () => oval(ctx, 0, 90, 46 - 20 * up, 6 - 2 * up, c.front));
    ctx.save();
    ctx.translate(0, 88 - 104 * up);
    ctx.scale(1 + squash * 0.7, 1 - squash);
    ctx.translate(0, -44);
    ctx.rotate(t * 0.9);
    ['red', 'yellow', 'blue', 'red', 'yellow', 'blue'].forEach((name, i) => {
      ctx.fillStyle = i % 2 ? WHITE : c.tones[name];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 44, (i * TAU) / 6, ((i + 1) * TAU) / 6 + 0.01);
      ctx.fill();
    });
    dot(ctx, 0, 0, 9, c.tones.green);
    ctx.restore();
  },

  blocks(ctx, t, c, family) {
    // A, B and C fall into a tower.
    const loop = t % 7;
    faded(ctx, smooth((7 - loop) / 0.5), () => [['A', -37, 60, 'red', -0.02], ['B', 37, 60, 'blue', 0.02], ['C', 0, -8, 'green', -0.05]].forEach(([text, x, y, color, turn], i) => {
      const p = clamp((loop - 0.3 - i * 1.1) / 0.6);
      if (!p) return;
      const bounce = Math.sin(clamp((loop - 0.9 - i * 1.1) / 0.35) * Math.PI) * 6;
      ctx.save();
      ctx.translate(x, y - 90 * (1 - p * p) - bounce);
      ctx.rotate(turn);
      faded(ctx, smooth(p / 0.3), () => {
        box(ctx, -33, -33, 66, 66, 11, c.tones[color]);
        box(ctx, -25, -25, 50, 50, 7, WHITE);
        words(ctx, text, 0, 16, 44, c.tones[color], family);
      });
      ctx.restore();
    }));
    if (loop > 4) faded(ctx, during(loop, 4, 6.6, 0.4), () => { for (const s of [-1, 1]) star(ctx, s * 70, -36 + wave(t, 1.8, s * 0.2) * 5, 13, c.tones.yellow, wave(t, 3) * 0.2); });
    line(ctx, [[-88, 97], [88, 97]], 5, c.line);
  },

  train(ctx, t, c) {
    // Rolls along the track, with smoke in small round clouds.
    for (let i = 0; i < 4; i++) {
      const p = (t / 2.8 + i / 4) % 1;
      faded(ctx, smooth(p / 0.12) * (1 - p) * 0.95, () => dot(ctx, 62 - p * 82, -50 - p * 38, 7 + p * 12, c.light ? c.tones.gray : c.front));
    }
    for (let i = 0; i < 9; i++) { const x = -100 + ((((i * 25 - t * 34) % 225) + 225) % 225); if (x < 96) box(ctx, x - 4, 84, 9, 11, 2, c.brown); }
    line(ctx, [[-96, 83], [96, 83]], 5, c.line);
    const bob = Math.abs(wave(t, 1.1)) * 2;
    line(ctx, [[-60, 58], [20, 58]], 7, c.line);
    [[-92, 'green'], [-38, 'yellow']].forEach(([x, color], i) => {
      const y = Math.abs(wave(t, 1.1, 0.2 + i * 0.2)) * 2;
      dot(ctx, x + 23, 14 - y, 14, i ? c.brown : c.cream);
      for (const s of [-1, 1]) dot(ctx, x + 23 + s * 11, 3 - y, 6, i ? c.brown : c.cream);
      at(ctx, x + 23, 12 - y, 0.4, () => face(ctx, t + i, c, 'laugh'));
      box(ctx, x, 26 - y, 47, 40, 7, c.tones[color]);
      for (const k of [12, 35]) wheel(ctx, x + k, 71, 10, t * 3.2, c);
    });
    ctx.save();
    ctx.translate(0, -bob);
    box(ctx, 54, -36, 16, 34, 3, c.tones.blue);
    box(ctx, 49, -42, 26, 10, 4, c.tones.yellow);
    box(ctx, 16, -30, 40, 96, 8, c.tones.red);
    box(ctx, 10, -38, 52, 11, 5, c.tones.blue);
    box(ctx, 23, -18, 25, 25, 5, WHITE);
    box(ctx, 44, 8, 48, 58, [8, 26, 8, 8], c.tones.red);
    smiley(ctx, 71, 30, 0.62, t, c);
    ctx.restore();
    wheel(ctx, 34, 67, 15, t * 2.4, c);
    wheel(ctx, 76, 70, 12, t * 2.9, c);
  },

  car(ctx, t, c) {
    // Drives past hills and trees.
    ctx.save();
    ctx.beginPath();
    ctx.rect(-98, -98, 196, 196);
    ctx.clip();
    dot(ctx, 62, -66, 17, c.tones.yellow);
    puff(ctx, 110 - ((t * 9 + 120) % 260), -62, 0.6, c.cloud);
    for (let i = 0; i < 3; i++) {
      const x = 140 - ((t * 26 + i * 95) % 285);
      box(ctx, x - 4, 14, 8, 42, 3, c.brown);
      dot(ctx, x, 6, 20, c.tones.green);
    }
    box(ctx, -98, 54, 196, 44, 0, c.line);
    for (let i = 0; i < 5; i++) box(ctx, 110 - ((t * 60 + i * 50) % 250), 82, 24, 6, 3, c.tones.yellow);
    ctx.restore();
    const bob = Math.abs(wave(t, 1)) * 2.5;
    ctx.save();
    ctx.translate(0, -bob);
    box(ctx, -42, -24, 78, 56, [28, 28, 0, 0], c.tones.red);
    box(ctx, -34, -15, 28, 28, [18, 4, 4, 4], WHITE);
    box(ctx, 0, -15, 28, 28, [4, 18, 4, 4], WHITE);
    at(ctx, 14, 2, 0.36, () => { dot(ctx, 0, 0, 35, c.skin); face(ctx, t, c, 'laugh'); });
    box(ctx, -72, 12, 144, 46, [20, 26, 12, 12], c.tones.red);
    dot(ctx, 64, 28, 7, c.tones.yellow);
    curve(ctx, 48, 34, 9, 0.4, Math.PI - 0.4, 4, INK);
    ctx.restore();
    for (const x of [-40, 40]) wheel(ctx, x, 60, 18, t * 3, c);
  },

  boat(ctx, t, c) {
    // Rocks on the waves.
    dot(ctx, -64, -66, 18, c.tones.yellow);
    puff(ctx, 58 + wave(t, 7) * 8, -72, 0.5, c.cloud);
    ctx.save();
    ctx.translate(0, 38 + wave(t, 3) * 4);
    ctx.rotate(wave(t, 3, 0.2) * 0.09);
    line(ctx, [[0, 0], [0, -100]], 6, c.brown);
    shape(ctx, [[7, -94], [62, -14], [7, -14]], c.tones.pink);
    shape(ctx, [[-7, -78], [-46, -14], [-7, -14]], c.tones.yellow);
    shape(ctx, [[0, -106], [22, -100], [0, -92]], c.tones.red);
    shape(ctx, [[-70, -4], [74, -4], [50, 38], [-48, 38]], c.tones.red);
    box(ctx, -70, -8, 144, 11, 5, WHITE);
    smiley(ctx, 2, 14, 0.55, t, c);
    ctx.restore();
    for (const [y, color, speed, a] of [[62, c.tones.blue, 5, 1], [76, INK, 3.6, 0.15]]) faded(ctx, a, () => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-96, 97);
      for (let x = -96; x <= 96; x += 6) ctx.lineTo(x, y + Math.sin(x / 13 + (t * TAU) / speed) * 5);
      ctx.lineTo(96, 97);
      ctx.fill();
    });
  },

  balloons(ctx, t, c) {
    // Three balloons sway on their strings.
    [[-46, -20, 'red'], [46, -26, 'blue'], [0, -48, 'yellow']].forEach(([x, y, color], i) => {
      const dx = x + wave(t, 3.6, i * 0.27) * 7;
      const dy = y + wave(t, 2.8, i * 0.33) * 5;
      ctx.strokeStyle = c.front;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(dx, dy + 40);
      ctx.quadraticCurveTo(dx * 0.7, 60, 0, 86);
      ctx.stroke();
      shape(ctx, [[dx, dy + 34], [dx - 7, dy + 46], [dx + 7, dy + 46]], c.tones[color]);
      oval(ctx, dx, dy, 32, 39, c.tones[color]);
      faded(ctx, 0.55, () => oval(ctx, dx - 14, dy - 17, 5, 10, WHITE, 0.5));
      at(ctx, dx, dy - 2, 0.78, () => face(ctx, t + i * 0.8, c, i === 2 ? 'laugh' : 'smile'));
    });
    for (const s of [-1, 1]) oval(ctx, s * 11, 88, 11, 7, c.tones.pink, s * 0.35);
    dot(ctx, 0, 88, 5, c.tones.red);
  },

  counting(ctx, t, c, family) {
    // Five apples arrive and are counted: 1, 2, 3, 4, 5.
    const step = 1.3;
    const all = chosen()?.to ?? 5;
    const loop = t % (step * all + 2.2);
    const n = Math.min(all, Math.floor(loop / step) + 1);
    const p = loop - (n - 1) * step;
    const end = smooth((step * all + 2.2 - loop) / 0.4);
    faded(ctx, end, () => {
      const pop = 1 + 0.28 * Math.sin(clamp(p / 0.4) * Math.PI);
      dot(ctx, 0, -46, 46, c.tones[RAINBOW[(n - 1) % RAINBOW.length]]);
      at(ctx, 0, -46, pop, () => fit(ctx, String(n), 0, 25, 70, 76, INK, family));
      for (let i = 0; i < n; i++) {
        const q = i === n - 1 ? smooth(p / 0.35) : 1;
        const jump = n === all && p > 1 ? Math.max(0, wave(t, 1.2, -i * 0.12)) * 7 : 0;
        faded(ctx, q, () => apple(ctx, all > 5 ? -76 + (i % 5) * 38 : (i - (all - 1) / 2) * 38, (all > 5 ? (i > 4 ? 66 : 30) : 58) - 34 * (1 - q) - jump, all > 5 ? 14 : 18, c));
      }
    });
    line(ctx, [[-92, 82], [92, 82]], 7, c.brown);
  },

  shapes(ctx, t, c) {
    // A circle, a square and a triangle jump in turn.
    const turn = Math.floor(t / 1.5) % 3;
    const p = clamp((t % 1.5) / 0.9);
    const hop = (i) => (i === turn ? 4 * p * (1 - p) * 24 : 0);
    const mood = (i) => (i === turn ? 'laugh' : 'smile');
    const a = hop(0);
    dot(ctx, -48, 46 - a, 41, c.tones.red);
    smiley(ctx, -48, 40 - a, 0.95, t, c, mood(0));
    const b = hop(1);
    box(ctx, 11, 8 - b, 78, 78, 9, c.tones.blue);
    smiley(ctx, 50, 40 - b, 0.95, t, c, mood(1));
    const d = hop(2);
    const tri = [[0, -84 - d], [46, -8 - d], [-46, -8 - d], [0, -84 - d]];
    shape(ctx, tri, c.tones.yellow);
    line(ctx, tri, 9, c.tones.yellow);
    smiley(ctx, 0, -38 - d, 0.72, t, c, mood(2));
    line(ctx, [[-94, 92], [94, 92]], 5, c.line);
  },

  colors(ctx, t, c) {
    // Crayons draw red, yellow, green and blue lines.
    const loop = t % 8;
    const end = smooth((8 - loop) / 0.5);
    box(ctx, -92, -88, 184, 176, 12, WHITE);
    ['red', 'yellow', 'green', 'blue'].forEach((name, i) => {
      const p = smooth((loop - 0.2 - i * 1.6) / 1.4);
      const y = -60 + i * 39;
      const at2 = (x) => [x, y + Math.sin(x / 9) * 9];
      const x = -72 + p * 128;
      const color = c.tones[name];
      if (p > 0) faded(ctx, end, () => { const pts = []; for (let k = -72; k <= x; k += 3) pts.push(at2(k)); if (pts.length > 1) line(ctx, pts, 11, color); });
      if (p <= 0 || p >= 1) return;
      ctx.save();
      ctx.translate(...at2(x));
      ctx.rotate(0.6);
      shape(ctx, [[0, 0], [9, -17], [-9, -17]], color);
      box(ctx, -11, -66, 22, 50, 4, color);
      faded(ctx, 0.3, () => { box(ctx, -11, -58, 22, 6, 0, INK); box(ctx, -11, -28, 22, 6, 0, INK); });
      ctx.restore();
    });
  },

  brushing(ctx, t, c, family, who) {
    // A child brushes teeth. Clean teeth shine at the end.
    const loop = t % 6;
    const on = during(loop, 0.1, 4.3, 0.35);
    const x = wave(t, 0.7) * 9 * on;
    const hand = [46 + x * 0.7, -14 + 34 * (1 - on)];
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'spiky', mood: 'laugh', right: hand, head: () => { box(ctx, -10, 11, 20, 6, 2, WHITE); cheeks(ctx, 25, 13, 6); } }, who);
    line(ctx, [hand, [hand[0] - 42, hand[1] - 11]], 6, c.tones.green);
    line(ctx, [[hand[0] - 42, hand[1] - 16], [hand[0] - 28, hand[1] - 12]], 9, WHITE);
    dot(ctx, ...hand, 11, c.skin);
    faded(ctx, on, () => [[-14, -20, 6], [-4, -15, 7], [7, -17, 6], [-20, -13, 4]].forEach(([a, b, r], i) => dot(ctx, a + x * 0.3, b, r + wave(t, 1, i * 0.3), WHITE)));
    const shine = during(loop, 4.4, 5.9, 0.3);
    if (shine > 0) for (const [a, b] of [[-56, -66], [58, -60], [-66, -14]]) star(ctx, a, b, 11 * shine, c.tones.yellow, t * 0.4);
  },

  handwash(ctx, t, c, family, who) {
    // Hands rub under the tap and bubbles rise.
    const rub = wave(t, 0.9) * 6;
    human(ctx, t, c, { shirt: c.tones.yellow, hair: 'pigtails', mood: 'laugh', left: [-9 - rub, 42 + rub * 0.5], right: [9 + rub, 42 - rub * 0.5], head: () => cheeks(ctx, 25, 13, 6) }, who);
    line(ctx, [[88, 72], [88, 14], [30, 14]], 13, c.tones.gray);
    line(ctx, [[30, 14], [30, 21]], 13, c.tones.gray);
    line(ctx, [[74, 0], [98, 0]], 8, c.tones.red);
    line(ctx, [[88, 2], [88, 10]], 7, c.tones.gray);
    faded(ctx, 0.8, () => { box(ctx, 24, 26, 12, 50, 5, c.tones.blue); box(ctx, 27 + wave(t, 0.8), 26, 3, 48, 2, WHITE); });
    for (const [x, y, r] of [[-20, 38, 8], [-8, 32, 9], [6, 34, 8], [18, 42, 7], [0, 46, 9], [-14, 50, 7]]) dot(ctx, x + rub * 0.4, y, r + wave(t, 1.3, x * 0.05), WHITE);
    shape(ctx, [[-84, 66], [84, 66], [56, 97], [-56, 97]], c.tones.blue);
    box(ctx, -90, 60, 180, 13, 6, WHITE);
    for (let i = 0; i < 6; i++) {
      const p = (t / 3.4 + i / 6) % 1;
      faded(ctx, smooth(p / 0.1) * smooth((1 - p) / 0.2), () => bubbleBall(ctx, -78 + i * 11 + wave(p, 0.7, i * 0.3) * 7, 54 - p * 130, 6 + (i % 3) * 3));
    }
  },

  bath(ctx, t, c) {
    // A child splashes in the tub with a toy duck.
    const splash = Math.abs(wave(t, 1.6)) * 16;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-100, -100, 200, 160);
    ctx.clip();
    at(ctx, -22, 8, 0.88, () => human(ctx, t, c, { shirt: c.skin, hair: 'none', mood: 'laugh', left: [-62, 26 - splash], right: [56, 12 + splash], head: () => {
      cheeks(ctx, 25, 13, 6);
      for (const [x, y, r] of [[-22, -28, 13], [-4, -37, 16], [17, -30, 14], [2, -24, 13]]) dot(ctx, x, y, r, WHITE);
    } }));
    ctx.restore();
    ctx.save();
    ctx.translate(58, 22 + wave(t, 2) * 3);
    ctx.rotate(wave(t, 2, 0.2) * 0.12);
    oval(ctx, 0, 8, 24, 15, c.tones.yellow);
    dot(ctx, -10, -13, 14, c.tones.yellow);
    oval(ctx, -25, -10, 9, 5, c.tones.orange);
    dot(ctx, -13, -16, 2.8, INK);
    ctx.restore();
    for (let i = 0; i < 9; i++) dot(ctx, -76 + i * 19, 35 + (i % 2) * 5 + wave(t, 2, i * 0.2) * 2, 13, WHITE);
    box(ctx, -88, 40, 176, 48, [6, 6, 36, 36], c.tones.pink);
    box(ctx, -96, 36, 192, 13, 6, c.tones.purple);
    for (const s of [-1, 1]) line(ctx, [[s * 52, 88], [s * 58, 95]], 9, c.tones.purple);
    for (let i = 0; i < 5; i++) {
      const p = (t / 3.6 + i / 5) % 1;
      faded(ctx, smooth(p / 0.1) * smooth((1 - p) / 0.2), () => bubbleBall(ctx, [-84, 78, 44, -70, 88][i] + wave(p, 0.8, i * 0.2) * 6, 26 - p * 110, 7 + (i % 3) * 3));
    }
  },

  eating(ctx, t, c, family, who) {
    // The spoon goes from the bowl to the mouth.
    const loop = t % 3.6;
    const up = during(loop, 0.7, 2.2, 0.6);
    const chew = loop > 1.9 && loop < 3.4;
    const hand = [50 - 6 * up, 48 - 52 * up];
    human(ctx, t, c, { shirt: c.tones.green, hair: 'short', left: [-40, 58], right: hand, mood: up > 0.3 && !chew ? 'surprised' : 'laugh', talking: chew, chest: () => {
      ctx.fillStyle = WHITE;
      ctx.beginPath();
      ctx.arc(0, 8, 25, 0, Math.PI);
      ctx.fill();
      heart(ctx, 0, 18, 17, c.tones.red);
    }, head: () => cheeks(ctx, 25, 13, 6) }, who);
    const tip = [hand[0] - 34, hand[1] - 14 + 10 * (1 - up)];
    line(ctx, [hand, tip], 5, c.tones.gray);
    oval(ctx, ...tip, 10, 6.5, c.tones.gray, 0.3);
    if (loop < 1.9) dot(ctx, tip[0], tip[1] - 4, 6.5, WHITE);
    dot(ctx, ...hand, 11, c.skin);
    for (const x of [-20, -7, 7, 20]) dot(ctx, x, 60, 10, WHITE);
    ctx.fillStyle = c.tones.red;
    ctx.beginPath();
    ctx.arc(0, 60, 36, 0, Math.PI);
    ctx.fill();
    box(ctx, -92, 86, 184, 11, 5, c.brown);
    for (const s of [-1, 1]) curve(ctx, s * 12 + wave(t, 2.4, s * 0.2) * 3, 40 - ((t * 9 + s * 5) % 12), 5, s > 0 ? -1 : 2, s > 0 ? 1 : 4, 3, WHITE);
  },

  peekaboo(ctx, t, c, family, who) {
    // Hides behind two hands, then looks out.
    const open = during(t % 4, 1.6, 3.8, 0.28);
    const y = -40;
    const hands = [-1, 1].map((s) => [s * (15 + 52 * open), y - 6 * open + (open < 0.1 ? wave(t, 0.9) * 1.5 : 0)]);
    human(ctx, t, c, { shirt: c.tones.pink, hair: 'bob', mood: 'laugh', left: hands[0], right: hands[1], head: () => cheeks(ctx, 25, 13, 6) }, who);
    hands.forEach(([x, z], i) => {
      dot(ctx, x, z, 15, c.skin);
      for (let k = 0; k < 4; k++) line(ctx, [[x, z], [x + (k - 1.5) * 8, z - 19 + Math.abs(k - 1.5) * 3]], 7.5, c.skin);
      line(ctx, [[x, z + 4], [x + (i ? -1 : 1) * 14, z - 4]], 7.5, c.skin);
      if (open < 0.9) for (let k = 0; k < 3; k++) faded(ctx, 0.25 * (1 - open), () => line(ctx, [[x + (k - 1) * 8, z - 4], [x + (k - 1) * 8, z - 17]], 2, INK));
    });
    if (open > 0) for (const [x, z, color] of [[-58, -84, 'yellow'], [58, -84, 'blue'], [0, -94, 'red']]) faded(ctx, open, () => star(ctx, x, z, 10 * open, c.tones[color], wave(t, 3) * 0.3));
  },

  clapping(ctx, t, c, family, who) {
    // Claps to a slow beat, with a small burst each time.
    const p = (t % 1) / 1;
    const apart = Math.sin(p * Math.PI);
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'curly', mood: 'laugh', left: [-9 - 38 * apart, 34], right: [9 + 38 * apart, 34], head: () => cheeks(ctx, 25, 13, 6) }, who);
    for (const s of [-1, 1]) oval(ctx, s * (7 + 38 * apart), 26, 9, 15, c.skin, s * 0.1);
    faded(ctx, smooth((0.5 - p) / 0.4) * smooth(p / 0.05), () => { for (const a of [-2.5, -2, -1.57, -1.14, -0.64]) line(ctx, [[Math.cos(a) * (24 + p * 20), 22 + Math.sin(a) * (24 + p * 20)], [Math.cos(a) * (32 + p * 26), 22 + Math.sin(a) * (32 + p * 26)]], 5, c.tones.yellow); });
    [[-72, 'pink'], [74, 'blue']].forEach(([x, color], i) => {
      const q = (t / 3 + i * 0.5) % 1;
      const y = 10 - q * 84;
      faded(ctx, Math.sin(q * Math.PI), () => { oval(ctx, x - 6, y + 14, 8, 6, c.tones[color], -0.3); line(ctx, [[x, y + 12], [x, y - 14], [x + 13, y - 8]], 4.5, c.tones[color]); });
    });
  },

  hug(ctx, t, c, family) {
    // A child and a bear come close, and hearts rise.
    const loop = t % 6;
    const near = smooth((loop - 0.4) / 1.1) * smooth((6 - loop) / 0.7);
    const d = 52 - 16 * near;
    at(ctx, d, 26, 0.7, () => { ctx.rotate(-0.07 * near); ANIMALS.bear(ctx, t, c, family, { mood: near > 0.6 ? 'laugh' : 'smile' }); });
    at(ctx, -d, 26, 0.7, () => { ctx.rotate(0.07 * near); human(ctx, t, c, { shirt: c.tones.yellow, hair: 'pigtails', mood: near > 0.6 ? 'laugh' : 'smile', right: [58 - 6 * near, 46 - 12 * near], head: () => cheeks(ctx, 25, 13, 6) }); });
    for (let i = 0; i < 3; i++) {
      const p = (t / 2.7 + i / 3) % 1;
      faded(ctx, near * Math.sin(p * Math.PI), () => heart(ctx, [-20, 4, 22][i] + wave(p, 1, i * 0.3) * 5, -34 - p * 52, 20 + i * 4, c.tones.red));
    }
  },

  birthday(ctx, t, c) {
    // Candles burn, are blown out, and light again.
    const loop = t % 7;
    const lit = 1 - during(loop, 4, 6.8, 0.25);
    const party = during(loop, 4.2, 6.8, 0.3);
    for (let i = 0; i < 12; i++) {
      const p = ((t / 2.6 + i * 0.37) % 1);
      if (party > 0) faded(ctx, party * smooth(p / 0.1) * smooth((1 - p) / 0.2), () => { ctx.save(); ctx.translate(-88 + i * 16, -96 + p * 120); ctx.rotate(t * 2 + i); box(ctx, -5, -3, 10, 6, 1, c.tones[RAINBOW[i % 6]]); ctx.restore(); });
    }
    const n = chosen()?.candles ?? 3;
    const gap = Math.min(26, 84 / Math.max(1, n - 1));
    Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * gap).forEach((x, i) => {
      const w = Math.min(9, gap * 0.7);
      box(ctx, x - w / 2, -46, w, 34, 3, c.tones[['blue', 'yellow', 'green'][i % 3]]);
      const f = wave(t, 0.8, i * 0.3);
      faded(ctx, lit, () => { drop(ctx, x + f, -56, (8 + f * 0.6) * (w / 9) ** 0.5, c.tones.orange); drop(ctx, x + f * 0.6, -54.5, 4, WHITE); });
      faded(ctx, during(loop, 4.1, 5.2, 0.3) * 0.7, () => dot(ctx, x + wave(t, 1) * 3, -56 - (loop - 4.1) * 22, 4, c.front));
    });
    box(ctx, -50, -14, 100, 44, [12, 12, 0, 0], c.tones.pink);
    box(ctx, -76, 26, 152, 58, [12, 12, 4, 4], c.brown);
    for (const [y, w, n] of [[-14, 100, 5], [26, 152, 7]]) for (let i = 0; i < n; i++) box(ctx, -w / 2 + (i * w) / n, y - 2, w / n + 0.6, 17 + (i % 2) * 8, [3, 3, 11, 11], WHITE);
    smiley(ctx, 0, 60, 0.7, t, c, party > 0.5 ? 'laugh' : 'smile');
    box(ctx, -94, 83, 188, 11, 5, c.tones.blue);
  },
});
