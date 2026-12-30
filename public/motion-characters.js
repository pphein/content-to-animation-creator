// Characters for stories and short videos: one at a time, showing a feeling,
// and several in one drawing. Same rules as motion.js.
import { IRIS, eye } from './anime.js';
import { comicGlasses, styledDot } from './comic.js';
import { TAU, at, box, dot, during, faded, line, ring, shape, smooth, wave, words } from './motion-parts.js';
import { body, bubble, character, curve, drop, face, heart, say, stride, tints, drawHead, solo, extras, hairBack } from './motion-figure.js';

// ---- things to wear, drawn around the middle of the head ----

const glasses = (ctx, color) => {
  if (ctx.comic?.raw) { comicGlasses(ctx); return; }
  for (const s of [-1, 1]) ring(ctx, s * 13, 3, 10.5, 3.4, color);
  line(ctx, [[-3, 2], [3, 2]], 3.4, color);
};
const tie = (ctx, color) => shape(ctx, [[-6, 10], [6, 10], [4, 18], [10, 52], [0, 64], [-10, 52], [-4, 18]], color);
const collar = (ctx, color) => shape(ctx, [[-17, 2], [17, 2], [0, 30]], color);
const crown = (ctx, c, y, w, points) => {
  const step = (w * 2) / (points * 2);
  const top = Array.from({ length: points * 2 + 1 }, (_, i) => [-w + i * step, y - (i % 2 ? 8 : 30)]);
  shape(ctx, [[-w, y], ...top, [w, y]], c.tones.yellow);
  for (let i = 0; i <= points; i++) dot(ctx, -w + i * step * 2, y - 31, 4, i % 2 ? c.tones.red : c.tones.blue);
};
const cape = (ctx, t, color) => {
  const blow = wave(t, 1.3) * 7;
  shape(ctx, [[-34, 4], [34, 4], [70 + blow, 90], [40 + blow, 82], [10, 92], [-24 + blow, 84], [-66 + blow, 92]], color);
};
const beard = (ctx, color, long) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-35, 4);
  ctx.bezierCurveTo(-32, 28 + long, -14, 40 + long, 0, 41 + long);
  ctx.bezierCurveTo(14, 40 + long, 32, 28 + long, 35, 4);
  ctx.quadraticCurveTo(22, 12, 12, 9);
  ctx.quadraticCurveTo(0, 5, -12, 9);
  ctx.quadraticCurveTo(-22, 12, -35, 4);
  ctx.fill();
};

const bookIn = (ctx, x, y, color, page) => {
  box(ctx, x - 23, y - 17, 46, 34, 4, color);
  box(ctx, x - 18, y - 12, 16, 24, 2, page);
  box(ctx, x + 2, y - 12, 16, 24, 2, page);
};

const every = (t, period, from, to) => during(t % period, from, to, 0.35);
// The hand follows a point that moves a little, so held things look alive.
const hold = (t, x, y, move = 3) => [x, y + wave(t, 1.7) * move];

export const CHARACTERS = {
  boy(ctx, t, c, family, act) {
    // Throws a ball up and catches it.
    const p = (t % 1.5) / 1.5;
    const lift = 4 * p * (1 - p);
    character(ctx, t, c, { act, shirt: c.tones.green, hair: 'spiky', mood: 'laugh', right: [70, 22 + 5 * (1 - lift)], chest: () => {
      box(ctx, -46, 38, 92, 9, 0, c.bg);
      box(ctx, -46, 54, 92, 9, 0, c.bg);
    } });
    dot(ctx, 71, 3 - lift * 82, 14, c.hot);
    curve(ctx, 71, 3 - lift * 82, 8, t * 4, t * 4 + 1.8, 3, c.bg);
  },

  girl(ctx, t, c, family, act) {
    // A balloon pulls gently at its string.
    const sway = wave(t, 3) * 5;
    line(ctx, [[66, 26], [64 + sway * 0.4, -8], [66 + sway, -36]], 3, c.text);
    at(ctx, 66 + sway, -64, 1, () => {
      ctx.fillStyle = c.tones.red;
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 27, sway * 0.02, 0, TAU);
      ctx.fill();
      shape(ctx, [[0, 24], [-6, 33], [6, 33]], c.tones.red);
      curve(ctx, -2, -4, 13, Math.PI * 1.05, Math.PI * 1.4, 4, c.bg);
    });
    character(ctx, t, c, { act, shirt: c.tones.pink, hair: 'pigtails', right: [66, 32], head: () => {
      for (const s of [-1, 1]) dot(ctx, s * 38, -6, 6, c.hot);
    } });
  },

  mother(ctx, t, c, family, act) {
    // Holds a baby and rocks it.
    const rock = wave(t, 2.4) * 0.12;
    character(ctx, t, c, { act, shirt: c.tones.purple, hair: 'long', left: [-24, 62], right: [36, 48] });
    ctx.save();
    ctx.translate(4, 48);
    ctx.rotate(-0.25 + rock);
    box(ctx, -38, -19, 80, 40, 20, tints(c).white);
    dot(ctx, 27, -1, 17, tints(c).skin);
    at(ctx, 27, -1, 0.45, () => face(ctx, t, { ...c, ink: tints(c).ink }, 'sleep'));
    ctx.restore();
    dot(ctx, -22, 64, 11, tints(c).skin);
  },

  father(ctx, t, c, family, act) {
    const k = every(t, 4, 0.6, 2.8);
    character(ctx, t, c, { act, shirt: c.tones.blue, raise: k, head: ({ hair }) => {
      for (const s of [-1, 1]) line(ctx, [[0, 12], [s * 12, 14], [s * 17, 11]], 6, hair);
    }, chest: ({ white }) => { collar(ctx, white); } });
  },

  grandma(ctx, t, c, family, act) {
    // Knits: the needles move and the wool grows.
    const n = wave(t, 0.7) * 0.18;
    const { grey } = tints(c);
    character(ctx, t, c, { act, shirt: c.tones.purple, hair: 'bun', hairColor: grey, left: [-22, 52], right: [22, 52], head: () => glasses(ctx, tints(c).ink) });
    box(ctx, -17, 54, 34, 16 + (t % 6) * 4, 4, c.hot);
    for (const s of [-1, 1]) {
      const a = s * (0.75 + n);
      line(ctx, [[s * 16, 58], [s * 16 - Math.sin(a) * 40, 58 - Math.cos(a) * 34]], 4, c.text);
    }
    dot(ctx, 66, 82, 15, c.hot);
    for (const r of [6, 11]) curve(ctx, 66, 82, r, 0.4, 2.6, 2.4, c.bg);
  },

  grandpa(ctx, t, c, family, act) {
    const { grey, hair } = tints(c);
    const tap = Math.abs(wave(t, 2)) * 5;
    line(ctx, [[72, 96 - tap], [72, 26 - tap]], 8, hair);
    curve(ctx, 62, 26 - tap, 10, Math.PI, TAU, 8, hair);
    character(ctx, t, c, { act, shirt: c.tones.green, hair: 'bald', hairColor: grey, right: [68, 28 - tap], head: () => {
      beard(ctx, grey, 14);
      face(ctx, t, { ...c, ink: tints(c).ink }, act?.mood, act?.talking);
      glasses(ctx, tints(c).ink);
    } });
  },

  baby(ctx, t, c, family, act) {
    // Shakes a rattle.
    const { skin, white, hair } = tints(c);
    const shake = wave(t, 0.42) * 0.3 * (t % 3 < 2 ? 1 : 0.1);
    box(ctx, -40, 34, 80, 62, 34, c.tones.blue);
    for (const s of [-1, 1]) dot(ctx, s * 32, 88, 13, skin);
    line(ctx, [[-32, 52], [-52, 70]], 17, c.tones.blue);
    dot(ctx, -55, 73, 10, skin);
    ctx.save();
    ctx.translate(48, 34);
    ctx.rotate(0.4 + shake);
    line(ctx, [[0, 0], [0, -26]], 6, c.text);
    dot(ctx, 0, -38, 15, c.hot);
    dot(ctx, 0, -38, 5, c.bg);
    ctx.restore();
    line(ctx, [[32, 52], [48, 36]], 17, c.tones.blue);
    dot(ctx, 49, 33, 10, skin);
    at(ctx, 0, -20, 1.55, () => {
      for (const s of [-1, 1]) dot(ctx, s * 34, 3, 8, skin);
      dot(ctx, 0, 0, 35, skin);
      face(ctx, t, { ...c, ink: tints(c).ink }, act?.mood ?? (t % 3 < 2 ? 'laugh' : 'smile'), act?.talking);
    });
    curve(ctx, 4, -76, 11, Math.PI * 0.6, Math.PI * 1.9, 6, hair);
    shape(ctx, [[-22, 37], [22, 37], [0, 62]], white);
  },

  student(ctx, t, c, family, act) {
    // Reads, then has the answer.
    const up = every(t, 5, 2.4, 4.7);
    character(ctx, t, c, { act, shirt: c.tones.blue, raise: up, left: [-26, 62], mood: up > 0.5 ? 'laugh' : 'smile', chest: ({ white }) => {
      for (const s of [-1, 1]) line(ctx, [[s * 28, 6], [s * 30, 60]], 9, white);
    }, head: ({ dark }) => {
      box(ctx, -24, -36, 48, 18, 5, dark);
      shape(ctx, [[-50, -34], [0, -54], [50, -34], [0, -15]], c.text);
      line(ctx, [[0, -34], [36, -28], [37 + wave(t, 1.6) * 3, -6]], 3.4, c.hot);
      dot(ctx, 37 + wave(t, 1.6) * 3, -4, 5, c.hot);
    } });
    bookIn(ctx, -26, 66, c.hot, c.panel);
  },

  teacher(ctx, t, c, family, act) {
    // Points at the board, where the sum is completed.
    if (act) { // no board: it would point away from the others
      character(ctx, t, c, { act, hair: 'bob', left: [-24, 60], head: () => glasses(ctx, tints(c).ink) });
      bookIn(ctx, -24, 64, c.hot, c.panel);
      return;
    }
    const loop = t % 5;
    box(ctx, -98, -90, 122, 92, 8, c.text);
    box(ctx, -92, -84, 110, 80, 4, c.panel);
    words(ctx, '2 + 3', -37, -48, 28, c.text, family);
    faded(ctx, during(loop, 1.4, 4.8), () => words(ctx, '= 5', -37, -15, 28, c.accent, family));
    const tip = [2, -34 + 12 * smooth((loop - 0.8) / 0.5) * smooth((4.9 - loop) / 0.4)];
    at(ctx, 48, 22, 0.8, () => character(ctx, t, c, { act, shirt: c.accent, hair: 'bob', mood: 'talk', left: [-46, 6], head: () => glasses(ctx, tints(c).ink) }));
    line(ctx, [[12, 27], tip], 4.5, c.hot);
  },

  boss(ctx, t, c, family, act) {
    // Looks at the watch and taps a finger.
    const look = every(t, 4.4, 1, 3.4);
    character(ctx, t, c, { act, shirt: tints(c).dark, hair: 'parted', mood: look > 0.5 ? 'flat' : 'smile', left: [-58 + 40 * look, 62 - 18 * look], chest: ({ white }) => {
      if (!ctx.comic?.raw) {
        ctx.strokeStyle = c.line;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-46, 0, 92, 93, [34, 34, 12, 12]);
        ctx.stroke();
      }
      shape(ctx, [[-19, 1], [19, 1], [0, 66]], white);
      tie(ctx, c.tones.red);
    } });
    faded(ctx, look, () => {
      dot(ctx, -28, 51, 11, c.accent);
      dot(ctx, -28, 51, 7.5, c.panel);
      line(ctx, [[-28, 46], [-28, 51], [-24, 52]], 2, c.text);
    });
    box(ctx, 44, 66, 46, 32, 5, c.hot);
    line(ctx, [[58, 65], [58, 59], [76, 59], [76, 65]], 4.5, c.hot);
    line(ctx, [[46, 80], [88, 80]], 3, c.bg);
  },

  developer(ctx, t, c, family, act) {
    // Headphones on, typing behind a laptop.
    const hit = (s) => 72 + 3 * wave(t, 0.36, s * 0.25);
    character(ctx, t, c, { act, shirt: c.tones.purple, hair: 'curly', left: [-42, hit(-1)], right: [42, hit(1)], head: () => {
      glasses(ctx, tints(c).ink);
      curve(ctx, 0, -4, 42, Math.PI * 1.02, Math.PI * 1.98, 6, c.text);
      for (const s of [-1, 1]) box(ctx, s * 40 - 7, -12, 14, 28, 7, c.hot);
    } });
    box(ctx, -52, 24, 104, 66, 7, c.text);
    words(ctx, '</>', 0, 67, 34, t % 1.6 < 1.1 ? c.accent : c.bg, 'monospace');
    box(ctx, -66, 88, 132, 9, 4, c.line);
  },

  doctor(ctx, t, c, family, act) {
    // A heartbeat runs across a clipboard.
    const { white } = tints(c);
    character(ctx, t, c, { act, shirt: white, hair: 'parted', right: [42, 58], chest: () => {
      shape(ctx, [[-16, 1], [16, 1], [0, 34]], c.tones.blue);
      line(ctx, [[-20, 6], [-20, 34], [-10, 44]], 4.5, c.bg);
      line(ctx, [[20, 6], [18, 26]], 4.5, c.bg);
      dot(ctx, -9, 48, 7, c.bg);
    }, head: () => {
      dot(ctx, 0, -29, 10, c.panel);
      dot(ctx, 0, -29, 5, c.text);
    } });
    box(ctx, 28, 28, 66, 66, 6, c.accent);
    box(ctx, 33, 34, 56, 55, 3, c.panel);
    box(ctx, 50, 23, 22, 10, 4, c.text);
    const trace = [[36, 62], [48, 62], [54, 46], [62, 78], [68, 62], [86, 62]];
    ctx.save();
    ctx.beginPath();
    ctx.rect(33, 34, 56 * ((t % 1.8) / 1.5), 55);
    ctx.clip();
    line(ctx, trace, 4.5, c.tones.red);
    ctx.restore();
    dot(ctx, 32, 66, 9, tints(c).skin);
  },

  chef(ctx, t, c, family, act) {
    // Tosses food in a pan.
    ctx.save();
    ctx.translate(0, 10);
    ctx.scale(0.9, 0.9);
    const p = (t % 1.6) / 1.6;
    const lift = Math.max(0, Math.sin(p * Math.PI));
    const { white } = tints(c);
    character(ctx, t, c, { act, shirt: white, hair: 'short', right: [46, 50], chest: () => {
      for (const s of [-1, 1]) for (const y of [34, 52, 70]) dot(ctx, s * 9 - 14, y, 3.4, c.bg);
      shape(ctx, [[-22, 2], [22, 2], [0, 24]], c.tones.red);
    }, head: () => {
      for (const [x, y, r] of [[-22, -56, 17], [0, -64, 20], [22, -56, 17]]) dot(ctx, x, y, r, white);
      box(ctx, -31, -52, 62, 28, 5, white);
      line(ctx, [[-29, -30], [29, -30]], 3, c.line);
    } });
    line(ctx, [[42, 58], [62, 58]], 8, c.hot);
    box(ctx, 58, 50, 40, 15, [2, 2, 12, 12], c.text);
    for (const [i, color] of [c.tones.green, c.hot, c.tones.yellow].entries()) dot(ctx, 67 + i * 11, 45 - lift * (30 + i * 9), 5.5, color);
    ctx.restore();
  },

  farmer(ctx, t, c, family, act) {
    // A plant grows next to the farmer.
    character(ctx, t, c, { act, shirt: c.tones.red, right: [48, 62], chest: () => {
      box(ctx, -27, 36, 54, 58, 5, c.tones.blue);
      for (const s of [-1, 1]) { line(ctx, [[s * 24, 4], [s * 20, 40]], 8, c.tones.blue); dot(ctx, s * 19, 43, 4, c.tones.yellow); }
    }, head: () => {
      ctx.fillStyle = c.tones.yellow;
      ctx.beginPath();
      ctx.ellipse(0, -22, 58, 11, 0, 0, TAU);
      ctx.fill();
      box(ctx, -28, -52, 56, 32, [24, 24, 0, 0], c.tones.yellow);
      box(ctx, -28, -31, 56, 7, 0, c.hot);
    } });
    const g = smooth((t % 5) / 3) * smooth((5 - (t % 5)) / 0.4);
    const top = 84 - 60 * g;
    line(ctx, [[80, 90], [80, top]], 5, c.tones.green);
    for (const [s, f] of [[-1, 0.35], [1, 0.6], [-1, 0.85]]) if (g > f) at(ctx, 80, 90 - 62 * f, smooth((g - f) / 0.15), () => {
      ctx.fillStyle = c.tones.green;
      ctx.beginPath();
      ctx.ellipse(s * 9, -4, 11, 5.5, -s * 0.5, 0, TAU);
      ctx.fill();
    });
    box(ctx, 62, 86, 36, 11, 5, tints(c).hair);
  },

  police(ctx, t, c, family, act) {
    // Raises a hand to stop the traffic. The lights flash.
    const up = every(t, 4, 0.5, 3.2);
    const on = Math.floor(t * 4) % 2;
    for (const s of [-1, 1]) faded(ctx, on === (s > 0 ? 1 : 0) ? 0.55 : 0.12, () => dot(ctx, s * 66, -66, 25, s > 0 ? c.tones.red : c.tones.blue));
    character(ctx, t, c, { act, shirt: c.tones.blue, mood: 'flat', raise: 0, right: [58 + 6 * up, 62 - 78 * up], chest: () => {
      shape(ctx, [[-25, 28], [-15, 24], [-5, 28], [-7, 42], [-15, 50], [-23, 42]], c.tones.yellow);
      box(ctx, -46, 72, 92, 11, 0, c.bg);
      box(ctx, -9, 70, 18, 15, 3, c.tones.yellow);
    }, head: ({ dark }) => {
      ctx.fillStyle = c.tones.blue;
      ctx.beginPath();
      ctx.ellipse(0, -39, 45, 18, 0, 0, TAU);
      ctx.fill();
      box(ctx, -35, -36, 70, 15, 0, c.text);
      box(ctx, -31, -23, 62, 8, [0, 0, 14, 14], dark);
      dot(ctx, 0, -38, 7, c.tones.yellow);
    } });
  },

  hacker(ctx, t, c, family, act) {
    // Green text runs down behind a hooded figure.
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) {
      const y = ((t * (34 + (i * 13) % 22) + j * 46 + i * 31) % 184) - 92;
      faded(ctx, 0.75 * smooth((92 - Math.abs(y)) / 40), () => words(ctx, (i * 7 + j * 3 + Math.floor(t * 3 + i)) % 2 ? '1' : '0', -87 + i * 29, y + 7, 20, c.tones.green, 'monospace'));
    }
    const { dark } = tints(c);
    character(ctx, t, c, { act, shirt: c.line, hair: 'none', mood: 'flat', skin: dark, left: [-34, 80 + 3 * wave(t, 0.4)], right: [34, 80 + 3 * wave(t, 0.4, 0.3)], behind: (y) => box(ctx, -46, y - 46, 92, 104, [46, 46, 20, 20], c.line), head: () => {
      dot(ctx, 0, 0, 35, tints(c).dark);
      const lid = t % 3.1 > 2.95 ? 0.2 : 1;
      for (const x of [-12, 12]) box(ctx, x - 7, 2 - 3 * lid, 14, 6 * lid, 3, c.tones.green);
    } });
    box(ctx, -48, 44, 96, 52, 6, c.text);
    faded(ctx, 0.75 + 0.25 * wave(t, 1), () => {
      dot(ctx, 0, 64, 11, c.bg);
      box(ctx, -7, 70, 14, 10, 3, c.bg);
      for (const x of [-4, 4]) dot(ctx, x, 64, 3, c.text);
    });
  },

  hero(ctx, t, c, family, act) {
    // Floats with a cape in the wind.
    const y = -4 + wave(t, 2.6) * 5;
    for (let i = 0; i < 4; i++) {
      const p = (t / 0.9 + i / 4) % 1;
      faded(ctx, Math.sin(p * Math.PI) * 0.7, () => line(ctx, [[-84 + i * 56, 20 + p * 60], [-84 + i * 56, 40 + p * 60]], 5, c.line));
    }
    at(ctx, 0, y, 0.95, () => {
      cape(ctx, t, c.tones.red);
      character(ctx, t, c, { act, shirt: c.tones.blue, right: [62, -58], left: [-42, 58], chest: () => {
        shape(ctx, [[-21, 24], [21, 24], [26, 36], [0, 64], [-26, 36]], c.tones.yellow);
        shape(ctx, [[3, 28], [-10, 46], [-1, 46], [-4, 59], [10, 40], [1, 40]], c.tones.red);
      }, head: () => {
        for (const s of [-1, 1]) shape(ctx, [[0, -6], [s * 36, -11], [s * 34, 9], [s * 16, 14], [0, 5]], c.tones.red);
        for (const s of [-1, 1]) { dot(ctx, s * 13, 2, 6, c.text); dot(ctx, s * 13, 2, 3, c.bg); }
      } });
    });
  },

  villain(ctx, t, c, family, act) {
    // Rubs his hands and laughs. Lightning flashes.
    const loop = t % 3.6;
    const flash = during(loop, 0.2, 0.38, 0.06) + during(loop, 0.5, 0.8, 0.08);
    faded(ctx, flash, () => {
      shape(ctx, [[-78, -96], [-92, -52], [-78, -54], [-90, -14], [-58, -64], [-73, -61], [-60, -96]], c.tones.yellow);
      shape(ctx, [[72, -92], [60, -52], [73, -54], [64, -16], [94, -62], [80, -59], [90, -92]], c.tones.yellow);
    });
    const rub = wave(t, 0.8) * 6;
    character(ctx, t, c, { act, shirt: c.tones.purple, hair: 'none', mood: 'shout', skin: c.tones.green, left: [-9 + rub, 58], right: [9 - rub, 52], behind: () => {
      shape(ctx, [[-56, -34], [-30, 20], [30, 20], [56, -34], [64, 92], [-64, 92]], tints(c).cloth);
    }, head: ({ dark }) => {
      for (const s of [-1, 1]) shape(ctx, [[s * 12, -31], [s * 31, -18], [s * 37, -52]], c.tones.red);
      line(ctx, [[-13, 13], [0, 9], [13, 13]], 5, dark);
      for (const s of [-1, 1]) line(ctx, [[s * 13, 13], [s * 21, 8]], 4, dark);
    } });
  },

  king(ctx, t, c, family, act) {
    const { white, hair } = tints(c);
    const lift = every(t, 4, 0.6, 2.9);
    const x = 66;
    line(ctx, [[x, 92 - 12 * lift], [x, -28 - 12 * lift]], 7, c.tones.yellow);
    dot(ctx, x, -38 - 12 * lift, 12, c.tones.red);
    for (let i = 0; i < 4; i++) faded(ctx, lift, () => {
      const a = (i * TAU) / 4 + 0.78;
      line(ctx, [[x + Math.cos(a) * 18, -50 + Math.sin(a) * 18], [x + Math.cos(a) * 26, -50 + Math.sin(a) * 26]], 4, c.tones.yellow);
    });
    character(ctx, t, c, { act, shirt: c.tones.red, right: [x, 34 - 12 * lift], hair: 'none', chest: () => {
      box(ctx, -40, 0, 80, 24, 12, white);
      for (let i = 0; i < 5; i++) dot(ctx, -28 + i * 14, i % 2 ? 9 : 16, 3, c.bg);
      box(ctx, -8, 22, 16, 72, 0, white);
    }, head: () => {
      beard(ctx, hair, 6);
      face(ctx, t, { ...c, ink: tints(c).ink }, act?.mood, act?.talking);
      crown(ctx, c, -20, 32, 4);
    } });
  },

  queen(ctx, t, c, family, act) {
    // Waves slowly with a fan in the other hand.
    character(ctx, t, c, { act, shirt: c.tones.pink, hair: 'long', raise: 0, right: [66 + wave(t, 1.6) * 6, -22], chest: () => {
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.12 + i * 0.127); dot(ctx, Math.cos(a) * 25, 0 + Math.sin(a) * 22, 4, tints(c).white); }
      dot(ctx, 0, 30, 6.5, c.tones.blue);
    }, head: () => crown(ctx, c, -25, 26, 3), left: [-52, 58] });
    ctx.save();
    ctx.translate(-54, 56);
    ctx.rotate(-0.4 + wave(t, 0.8) * 0.2);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + 0.3 + (i * (Math.PI - 0.6)) / 6;
      shape(ctx, [[0, 0], [Math.cos(a - 0.2) * 38, Math.sin(a - 0.2) * 38], [Math.cos(a + 0.2) * 38, Math.sin(a + 0.2) * 38]], i % 2 ? c.accent : c.tones.purple);
    }
    ctx.restore();
  },

  robot(ctx, t, c, family, act) {
    // Its eyes look around, the antenna blinks and an arm waves.
    const look = 5 * smooth(wave(t, 4) * 3 + 0.5) - 2.5;
    const turn = every(t, 4, 0.5, 2.7);
    const a = 0.4 + turn * (2.1 + wave(t, 0.7) * 0.3);
    line(ctx, [[-44, 30], [-66, 52], [-60, 76]], 11, c.line);
    curve(ctx, -59, 84, 9, Math.PI * 1.75, Math.PI * 1.25 + TAU, 6, c.text);
    const elbow = [66, 38 - 8 * turn];
    const hand = [elbow[0] + Math.sin(a) * 34, elbow[1] + Math.cos(a) * 34];
    line(ctx, [[44, 30], elbow, hand], 11, c.line);
    dot(ctx, ...hand, 9, c.text);
    box(ctx, -46, 14, 92, 72, 14, act?.shirt ?? c.accent);
    box(ctx, -31, 26, 62, 34, 6, c.panel);
    for (let i = 0; i < 5; i++) { const h = 7 + 17 * Math.abs(wave(t, 1.1 + i * 0.2, i * 0.27)); box(ctx, -24 + i * 10.5, 55 - h, 6, h, 2, c.tones.green); }
    for (let i = 0; i < 3; i++) faded(ctx, Math.floor(t * 2) % 3 === i ? 1 : 0.35, () => dot(ctx, -16 + i * 16, 73, 5, c.onAccent));
    for (const s of [-1, 1]) box(ctx, s * 24 - 13, 88, 26, 11, 4, c.text);
    box(ctx, -12, 2, 24, 16, 2, c.line);
    line(ctx, [[0, -66], [0, -84]], 5, c.text);
    faded(ctx, t % 1 < 0.6 ? 1 : 0.35, () => dot(ctx, 0, -89, 9, c.tones.red));
    for (const s of [-1, 1]) box(ctx, s * 54 - 6, -44, 12, 28, 4, c.hot);
    box(ctx, -52, -68, 104, 74, 20, c.text);
    box(ctx, -42, -56, 84, 50, 14, c.bg);
    const lid = t % 2.9 > 2.75 ? 0.15 : 1;
    for (const s of [-1, 1]) box(ctx, s * 19 - 8 + look, -34 - 11 * lid, 16, 22 * lid, 7, c.accent);
    if (act?.talking) box(ctx, -12, -19, 24, 3 + 9 * Math.abs(wave(t, 0.5)), 3, c.accent);
    else curve(ctx, 0, -22, 9, 0.5, Math.PI - 0.5, 4, c.accent);
  },

  ghost(ctx, t, c, family, act) {
    const y = -8 + wave(t, 2.4) * 8;
    faded(ctx, 0.35, () => { ctx.fillStyle = c.text; ctx.beginPath(); ctx.ellipse(0, 92, 40 - y * 0.6, 6, 0, 0, TAU); ctx.fill(); });
    const { white } = tints(c);
    const arm = wave(t, 1.2) * 6;
    line(ctx, [[-46, 8 + y], [-74, -8 + y + arm]], 20, white);
    line(ctx, [[46, 8 + y], [74, -8 + y - arm]], 20, white);
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.arc(0, -24 + y, 54, Math.PI, 0);
    for (let i = 0; i <= 24; i++) ctx.lineTo(54 - i * 4.5, 66 + y + 9 * Math.sin(i * 0.785 + t * 4));
    ctx.fill();
    for (const s of [-1, 1]) { ctx.fillStyle = c.bg; ctx.beginPath(); ctx.ellipse(s * 19, -26 + y, 9, 13, 0, 0, TAU); ctx.fill(); dot(ctx, s * 19 + 3, -31 + y, 3.5, white); }
    ctx.fillStyle = c.bg;
    ctx.beginPath();
    ctx.ellipse(0, 6 + y, 10, act ? (act.talking ? 4 + 9 * Math.abs(wave(t, 0.62)) : 4) : 8 + 5 * wave(t, 1.6), 0, 0, TAU);
    ctx.fill();
    for (const s of [-1, 1]) faded(ctx, 0.5, () => dot(ctx, s * 35, -5 + y, 7, c.tones.pink));
  },

  cat(ctx, t, c, family, act) {
    // The tail swings and one ear twitches.
    const fur = act?.shirt ?? c.tones.gray;
    const swing = wave(t, 2.2) * 14;
    ctx.strokeStyle = fur;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(34, 84);
    ctx.bezierCurveTo(84, 92, 84, 44, 66 + swing, 8);
    ctx.stroke();
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(0, 58, 40, 40, 0, 0, TAU);
    ctx.fill();
    for (const s of [-1, 1]) box(ctx, s * 17 - 12, 82, 24, 15, 7, tints(c).white);
    const ear = t % 3 > 2.6 ? wave(t, 0.13) * 4 : 0;
    for (const s of [-1, 1]) {
      const tip = [s * 45 + (s > 0 ? ear : 0), -88];
      shape(ctx, [[s * 48, -30], tip, [s * 10, -60]], fur);
      shape(ctx, [[s * 41, -46], [tip[0] - s * 3, -74], [s * 24, -56]], c.tones.pink);
    }
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(0, -22, 52, 44, 0, 0, TAU);
    ctx.fill();
    const lid = t % 3.4 > 3.15 ? 0.12 : 1;
    for (const s of [-1, 1]) {
      if (ctx.anime?.raw) ctx.anime.raw(() => eye(ctx, s * 21, -25, 11.5, 14, s, lid, IRIS.green, wave(t, 5)));
      else if (lid !== 1 || !styledDot(ctx, s * 21, -25, 7.6)) {
        ctx.fillStyle = c.bg;
        ctx.beginPath();
        ctx.ellipse(s * 21, -26, 9, 11 * lid, 0, 0, TAU);
        ctx.fill();
      }
      if (lid === 1 && !ctx.anime?.raw && !ctx.comic?.raw) dot(ctx, s * 21 + 3, -30, 3.4, c.text);
      curve(ctx, s * 7, -4, 7, 0.2, Math.PI - 0.2, 3.4, c.bg);
      for (const y of [-10, -1]) line(ctx, [[s * 34, y], [s * 66, y + (y + 5) * 0.8]], 2.6, c.text);
    }
    if (act?.talking) box(ctx, -6, -1, 12, 3 + 11 * Math.abs(wave(t, 0.62)), 6, c.tones.red);
    shape(ctx, [[-6, -13], [6, -13], [0, -6]], c.tones.pink);
  },

  dog(ctx, t, c, family, act) {
    // Wags its tail and pants.
    const { hair, white } = tints(c);
    const fur = act?.shirt ?? c.tones.orange;
    ctx.save();
    ctx.translate(32, 66);
    ctx.rotate(0.8 + wave(t, 0.36) * 0.35);
    line(ctx, [[0, 0], [0, -46]], 13, fur);
    ctx.restore();
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(0, 58, 38, 40, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.ellipse(0, 58, 20, 28, 0, 0, TAU);
    ctx.fill();
    for (const s of [-1, 1]) box(ctx, s * 21 - 13, 82, 26, 15, 7, fur);
    const y = wave(t, 0.5) * 1.5;
    box(ctx, -44, -72 + y, 88, 84, 40, fur);
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.translate(s * 40, -62 + y);
      ctx.rotate(-s * (0.16 + 0.05 * wave(t, 0.5)));
      box(ctx, -13, -4, 26, 58, 13, hair);
      ctx.restore();
      if (ctx.anime?.raw) ctx.anime.raw(() => eye(ctx, s * 18, -36 + y, 10, 12.5, s, t % 3.4 > 3.2 ? 0 : 1, IRIS.amber, wave(t, 5)));
      else if (!styledDot(ctx, s * 18, -35 + y, 6.6)) dot(ctx, s * 18, -34 + y, 6.5, c.bg);
    }
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.ellipse(0, -10 + y, 27, 19, 0, 0, TAU);
    ctx.fill();
    box(ctx, -8, -2 + y, 16, act ? (act.talking ? 14 + 12 * Math.abs(wave(t, 0.62)) : 10) : 19 + 3 * wave(t, 0.5), 8, c.tones.red);
    for (const s of [-1, 1]) curve(ctx, s * 9, -5 + y, 9, 0.1, Math.PI - 0.1, 3.4, c.bg);
    ctx.fillStyle = c.bg;
    ctx.beginPath();
    ctx.ellipse(0, -20 + y, 10, 7, 0, 0, TAU);
    ctx.fill();
    box(ctx, -30, 16, 60, 10, 5, c.hot);
    dot(ctx, 0, 30, 7, c.tones.yellow);
  },
};

const burst = (ctx, x, y, from, to, n, color, width = 6) => {
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n;
    line(ctx, [[x + Math.cos(a) * from, y + Math.sin(a) * from], [x + Math.cos(a) * to, y + Math.sin(a) * to]], width, color);
  }
};

export const EMOTIONS = {
  happy(ctx, t, c) {
    // Jumps with both arms up.
    const p = (t % 0.9) / 0.9;
    const y = -16 * 4 * p * (1 - p);
    const colors = [c.hot, c.tones.green, c.tones.pink, c.tones.yellow, c.tones.blue];
    for (let i = 0; i < 12; i++) {
      const q = (t / 2.4 + i * 0.29) % 1;
      const x = -92 + ((i * 47) % 184);
      faded(ctx, smooth(q / 0.1) * smooth((1 - q) / 0.2), () => box(ctx, x + wave(q, 0.5, i * 0.2) * 7, -98 + q * 180, 9, 9 * Math.abs(wave(t, 0.8, i * 0.1)) + 2, 2, colors[i % 5]));
    }
    at(ctx, 0, 12 + y, 0.92, () => character(ctx, t, c, { mood: 'laugh', left: [-68, -50], right: [68, -50] }));
  },

  sad(ctx, t, c) {
    // A rain cloud stays above the head.
    const x = wave(t, 4) * 4;
    for (let i = 0; i < 7; i++) {
      const p = (t / 0.9 + i * 0.37) % 1;
      faded(ctx, 0.9 * smooth((1 - p) / 0.3), () => line(ctx, [[-42 + i * 14, -58 + p * 60], [-44 + i * 14, -49 + p * 60]], 4, c.tones.blue));
    }
    at(ctx, 0, 30, 0.78, () => character(ctx, t, c, { shirt: c.tones.blue, mood: 'sad' }));
    box(ctx, -48 + x, -76, 96, 24, 12, c.tones.gray);
    for (const [a, b, r] of [[-20, -76, 17], [8, -80, 20], [30, -72, 13]]) dot(ctx, a + x, b, r, c.tones.gray);
  },

  angry(ctx, t, c) {
    // Steam comes out of both ears.
    const shake = wave(t, 0.11) * 1.6;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const p = (t / 0.9 + i / 3) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => dot(ctx, s * (44 + p * 44), -44 - p * 26, 7 + p * 10, c.text));
    }
    at(ctx, shake, 6, 1, () => character(ctx, t, c, { shirt: c.tones.red, mood: 'angry', left: [-58, 44], right: [58, 44], head: () => {
      at(ctx, 22, -24, 1 + 0.12 * wave(t, 0.6), () => { for (const a of [0, 1, 2, 3]) curve(ctx, Math.cos(a * 1.57 + 0.78) * 11, Math.sin(a * 1.57 + 0.78) * 11, 6, a * 1.57 + 0.78 + Math.PI - 0.8, a * 1.57 + 0.78 + Math.PI + 0.8, 3.4, c.tones.red); });
    } }));
  },

  surprised(ctx, t, c, family) {
    const loop = t % 2.6;
    const pop = smooth(loop / 0.18) * (1 + 0.25 * Math.exp(-loop * 5) * Math.sin(loop * 22));
    faded(ctx, smooth(loop / 0.2) * smooth((2.6 - loop) / 0.3), () => {
      burst(ctx, 0, -22, 50 + 6 * pop, 66 + 6 * pop, 14, c.hot);
    });
    at(ctx, 0, 14 - 8 * Math.exp(-loop * 4), 0.86, () => character(ctx, t, c, { mood: 'surprised', left: [-38, -8], right: [38, -8] }));
    for (const s of [-1, 1]) at(ctx, s * 78, 54, pop, () => words(ctx, '!', 0, 14, 48, c.hot, family));
  },

  laughing(ctx, t, c, family) {
    // Shakes with laughter, holding the belly.
    const go = t % 3 < 2.3 ? 1 : 0.2;
    const y = Math.abs(wave(t, 0.36)) * 5 * go;
    [['HA', -68, -54, 0], ['HA', 68, -60, 0.35], ['HA', 74, -18, 0.7]].forEach(([w, x, ty, d]) => {
      const p = (t / 1.5 + d) % 1;
      faded(ctx, Math.sin(p * Math.PI) * go, () => at(ctx, x, ty - p * 12, 0.7 + p * 0.4, () => words(ctx, w, 0, 0, 30, c.hot, family)));
    });
    ctx.save();
    ctx.translate(0, 6 - y);
    ctx.rotate(wave(t, 0.72) * 0.05 * go);
    character(ctx, t, c, { shirt: c.tones.green, mood: 'laugh', left: [-15, 58], right: [18, 62], head: () => {
      for (const s of [-1, 1]) drop(ctx, s * 27, 11 + ((t * 9 + s) % 5), 4.5, c.tones.blue);
    } });
    ctx.restore();
  },

  crying(ctx, t, c) {
    // Tears fall and fill a puddle.
    const loop = t % 6;
    const w = 34 + 54 * smooth(loop / 5) * smooth((6 - loop) / 0.5);
    at(ctx, 0, -4, 0.95, () => character(ctx, t, c, { shirt: c.tones.purple, mood: 'cry', hair: 'bob' }));
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const p = (t / 1.1 + i / 3) % 1;
      drop(ctx, s * (13 + 26 * p), -34 + p * p * 116, 5.5, c.tones.blue);
    }
    ctx.fillStyle = c.tones.blue;
    ctx.beginPath();
    ctx.ellipse(0, 88, w, 9, 0, 0, TAU);
    ctx.fill();
  },

  thinking(ctx, t, c, family) {
    // Dots grow into a thought.
    const loop = t % 5;
    const step = (i) => smooth((loop - 0.3 - i * 0.35) / 0.3) * smooth((5 - loop) / 0.3);
    at(ctx, -22, 14, 0.88, () => character(ctx, t, c, { mood: 'think', right: [18, -2], left: [-54, 62] }));
    dot(ctx, 24, -58, 5 * step(0), c.text);
    dot(ctx, 36, -68, 7 * step(1), c.text);
    at(ctx, 66, -66, step(2), () => {
      for (const [x, y, r] of [[-14, 2, 16], [4, -8, 19], [16, 4, 16], [0, 10, 15]]) dot(ctx, x, y, r, c.text);
      words(ctx, loop < 3.2 ? '?' : '!', 2, 13, 34, c.bg, family);
    });
  },

  confused(ctx, t, c, family) {
    [[-66, -56, 40], [66, -64, 48], [82, -8, 32]].forEach(([x, y, size], i) => {
      const p = (t / 2.4 + i / 3) % 1;
      ctx.save();
      ctx.translate(x, y - p * 14);
      ctx.rotate(wave(t, 1.8, i * 0.3) * 0.25);
      faded(ctx, Math.sin(p * Math.PI), () => words(ctx, '?', 0, size * 0.35, size, [c.hot, c.accent, c.tones.green][i], family));
      ctx.restore();
    });
    ctx.save();
    ctx.translate(0, 8);
    ctx.rotate(0.04 + wave(t, 3) * 0.04);
    character(ctx, t, c, { shirt: c.tones.purple, mood: 'confused', right: [36, -62 + wave(t, 0.4) * 3], hair: 'short' });
    ctx.restore();
  },

  scared(ctx, t, c) {
    const x = wave(t, 0.12) * 2;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) curve(ctx, s * (62 + i * 10), 20 + i * 14, 8, s > 0 ? -0.8 : Math.PI - 0.8, s > 0 ? 0.8 : Math.PI + 0.8, 4, c.line);
    at(ctx, x, 8, 0.96, () => character(ctx, t, c, { shirt: c.tones.gray, hair: 'spiky', mood: 'scared', left: [-22, 6], right: [22, 6] }));
    const p = (t % 1.3) / 1.3;
    faded(ctx, smooth(p / 0.2) * smooth((1 - p) / 0.3), () => drop(ctx, 46, -58 + p * 34, 6.5, c.tones.blue));
  },

  sleeping(ctx, t, c, family) {
    // In bed: the blanket rises and falls, and Zs float up.
    const { white } = tints(c);
    const breath = wave(t, 2.6) * 4;
    box(ctx, -96, -14, 12, 104, 5, c.hot);
    box(ctx, 84, 26, 12, 64, 5, c.hot);
    box(ctx, -88, 62, 176, 16, 4, c.hot);
    box(ctx, -82, 14, 62, 34, 14, white);
    at(ctx, -48, 6, 0.86, () => {
      const { skin, hair, ink } = tints(c);
      const one = solo(c, { hair: 'short' });
      hairBack(ctx, one.hair, one.hairColor ?? hair);
      drawHead(ctx, t, c, { ...one, skin, ink, hairColor: one.hairColor ?? hair, mood: 'sleep' });
      one.dress?.head?.(ctx, tints(c));
      extras(ctx, c, one.who);
    });
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.moveTo(-74, 66);
    ctx.lineTo(-66, 34);
    ctx.quadraticCurveTo(-10, 6 - breath, 40, 20 - breath * 0.5);
    ctx.quadraticCurveTo(84, 26, 84, 66);
    ctx.fill();
    for (let i = 0; i < 3; i++) {
      const p = (t / 3 + i / 3) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => words(ctx, 'Z', -8 + p * 66 + wave(p, 0.5) * 5, -26 - p * 58, 18 + p * 26, c.text, family));
    }
  },

  romance(ctx, t, c) {
    // Two people and a heart that grows between them.
    at(ctx, -48, 30, 0.7, () => character(ctx, t, c, { shirt: c.tones.blue, right: [66, 58] }));
    at(ctx, 48, 30, 0.7, () => character(ctx, t + 1.2, c, { shirt: c.tones.pink, hair: 'long', left: [-66, 58] }));
    const beat = Math.max(0, wave(t, 1)) ** 3;
    heart(ctx, 0, -58, 46 + 10 * beat, c.tones.red);
    for (let i = 0; i < 4; i++) {
      const p = (t / 2.6 + i / 4) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => heart(ctx, [-78, 74, -44, 48][i] + wave(p, 0.7) * 5, -30 - p * 56, 18, c.tones.pink));
    }
  },
};

export const TOGETHER = {
  conversation(ctx, t, c, family) {
    // They take turns. The one who listens nods.
    const loop = t % 4.4;
    const first = loop < 2.2;
    at(ctx, -48, 28, 0.72, () => character(ctx, t, c, { mood: first ? 'talk' : 'smile', right: first ? [62, 26 + wave(t, 0.9) * 7] : undefined }));
    at(ctx, 48, 28 + (first ? Math.abs(wave(t, 1.1)) * 2 : 0), 0.72, () => character(ctx, t + 1.3, c, { shirt: c.tones.blue, hair: 'bob', mood: first ? 'smile' : 'talk', left: first ? undefined : [-62, 26 + wave(t, 0.9) * 7] }));
    bubble(ctx, -48, -68, loop - 0.2, 1, c);
    const p = during(loop, 2.35, 4.2);
    say(ctx, 48, -66, p, -1, 'OK!', c.tones.blue, c.bg, family, 68);
  },

  argument(ctx, t, c) {
    // Both shout. Sparks fly between them.
    const lean = wave(t, 0.8);
    at(ctx, -52 + lean * 3, 24, 0.76, () => character(ctx, t, c, { shirt: c.tones.red, mood: lean > 0 ? 'shout' : 'angry', right: [56, 8 + wave(t, 0.4) * 5] }));
    at(ctx, 52 + lean * 3, 24, 0.76, () => character(ctx, t + 0.9, c, { shirt: c.tones.blue, hair: 'parted', mood: lean > 0 ? 'angry' : 'shout', left: [-56, 8 - wave(t, 0.4) * 5] }));
    at(ctx, 0, -58, 0.8 + 0.2 * Math.abs(wave(t, 0.7)), () => {
      const points = Array.from({ length: 18 }, (_, i) => { const a = (i * TAU) / 18; const r = i % 2 ? 20 : 37; return [Math.cos(a) * r, Math.sin(a) * r]; });
      shape(ctx, points, c.hot);
      shape(ctx, [[5, -20], [-11, 4], [-1, 4], [-5, 21], [12, -4], [2, -4]], c.bg);
    });
  },

  friends(ctx, t, c) {
    // Three friends sway with their arms around each other.
    const sway = (i) => wave(t, 1.8, i * 0.06) * 3;
    const faces = [['pigtails', c.tones.pink, -62], ['curly', c.tones.blue, 62], ['short', c.accent, 0]];
    faces.forEach(([hair, shirt, x], i) => at(ctx, x + sway(i), 26 - Math.abs(wave(t, 0.9, i * 0.2)) * 4, 0.66, () => character(ctx, t + i, c, { hair, shirt, mood: i === 2 || t % 3 < 1.8 ? 'laugh' : 'smile', left: i === 1 ? [-60, 6] : i === 2 ? [-72, 12] : undefined, right: i === 0 ? [60, 6] : i === 2 ? [72, 12] : undefined })));
    for (let i = 0; i < 3; i++) {
      const p = (t / 2.4 + i / 3) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => heart(ctx, -50 + i * 50, -46 - p * 38, 20, [c.tones.pink, c.tones.red, c.hot][i]));
    }
  },

  family(ctx, t, c) {
    // Two parents, two children and a roof.
    line(ctx, [[-96, -32], [0, -92], [96, -32]], 9, c.text);
    line(ctx, [[60, -72], [60, -56]], 13, c.text);
    at(ctx, -40, 18, 0.68, () => character(ctx, t, c, { shirt: c.tones.blue }));
    at(ctx, 40, 18, 0.68, () => character(ctx, t + 1.1, c, { shirt: c.tones.purple, hair: 'long' }));
    const hop = Math.abs(wave(t, 1)) * 5;
    at(ctx, -20, 58 - hop, 0.44, () => character(ctx, t + 0.4, c, { shirt: c.tones.green, hair: 'spiky', mood: 'laugh' }));
    at(ctx, 24, 58, 0.44, () => character(ctx, t + 2, c, { shirt: c.tones.pink, hair: 'pigtails', raise: every(t, 3.4, 0.5, 2.4) }));
  },

  classroom(ctx, t, c, family) {
    // The teacher asks and one student after another raises a hand.
    box(ctx, -94, -94, 124, 72, 7, c.text);
    box(ctx, -88, -88, 112, 60, 4, c.panel);
    words(ctx, 'A B C', -32, -48, 28, c.accent, family);
    at(ctx, 62, -28, 0.58, () => character(ctx, t, c, { mood: 'talk', hair: 'bun', left: [-52, -14 + wave(t, 1.4) * 8] }));
    const turn = Math.floor(t / 1.6) % 3;
    const up = during(t % 1.6, 0.1, 1.5, 0.25);
    [-60, 0, 60].forEach((x, i) => {
      const { skin, hair } = tints(c);
      const shirt = [c.tones.green, c.tones.blue, c.tones.pink][i];
      if (i === turn) { line(ctx, [[x + 17, 66], [x + 24, 66 - 48 * up]], 10, shirt); dot(ctx, x + 24, 60 - 48 * up, 6.5, skin); }
      box(ctx, x - 24, 52, 48, 40, 16, shirt);
      dot(ctx, x, 38, 18, skin);
      dot(ctx, x, 35, 19, hair);
      if (i === 2) for (const s of [-1, 1]) dot(ctx, x + s * 21, 41, 8, hair);
    });
    box(ctx, -96, 80, 192, 14, 5, c.hot);
  },

  meeting(ctx, t, c) {
    // Four people around a table, talking in turn.
    const turn = Math.floor(t / 1.5) % 4;
    const seats = [[-64, -14, c.tones.blue, 'short'], [-22, -24, c.tones.pink, 'bob'], [22, -24, c.tones.green, 'curly'], [64, -14, c.tones.purple, 'parted']];
    seats.forEach(([x, y, shirt, hair], i) => at(ctx, x, y + 34, 0.5, () => character(ctx, t + i * 0.8, c, { shirt, hair, mood: i === turn ? 'talk' : 'smile' })));
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.ellipse(0, 72, 95, 24, 0, 0, TAU);
    ctx.fill();
    for (const x of [-52, 0, 52]) box(ctx, x - 13, 64, 26, 14, 3, c.onAccent);
    const [x, y] = seats[turn];
    bubble(ctx, x, y - 40, (t % 1.5) * 1.13, x < 0 ? 1 : -1, c);
  },

  interview(ctx, t, c, family) {
    // A question, then an answer into the microphone.
    const loop = t % 4.8;
    const ask = loop < 2;
    at(ctx, -52, 28, 0.74, () => character(ctx, t, c, { shirt: c.tones.blue, hair: 'bob', mood: ask ? 'talk' : 'smile', right: ask ? [44, 6] : [72, -8] }));
    at(ctx, 52, 28, 0.74, () => character(ctx, t + 1, c, { shirt: c.tones.gray, mood: ask ? 'flat' : 'talk', chest: ({ white }) => { collar(ctx, white); tie(ctx, c.tones.red); } }));
    const m = ask ? [-18, 26] : [2, 14];
    line(ctx, [m, [m[0] + 5, m[1] - 18]], 6, c.text);
    dot(ctx, m[0] + 7, m[1] - 25, 9, c.hot);
    dot(ctx, ...m, 8, tints(c).skin);
    say(ctx, -50, -66, during(loop, 0.1, 1.9), 1, '?', c.accent, c.onAccent, family);
    bubble(ctx, 48, -66, (loop - 2.2) * 0.72, -1, c);
  },

  handshake(ctx, t, c) {
    // They meet, shake hands, and stars appear.
    const loop = t % 4.4;
    const near = smooth(loop / 0.7) * smooth((4.4 - loop) / 0.5);
    const shake = loop > 0.8 && loop < 3 ? wave(loop, 0.5) * 5 : 0;
    const x = 60 - 10 * near;
    const y = 38 + shake;
    at(ctx, -x, 24, 0.74, () => character(ctx, t, c, { shirt: c.tones.blue, right: [x / 0.74 - 4 - 16 * (1 - near), (y - 24) / 0.74] }));
    at(ctx, x, 24, 0.74, () => character(ctx, t + 1.4, c, { shirt: c.tones.green, hair: 'parted', left: [-x / 0.74 + 4 + 16 * (1 - near), (y - 24) / 0.74] }));
    faded(ctx, during(loop, 0.9, 3.6), () => burst(ctx, 0, y - 32, 12, 20 + 4 * wave(t, 0.7), 7, c.hot, 5));
  },

  crowd(ctx, t, c) {
    // Fans cheer in three rows.
    const shirts = [c.accent, c.tones.blue, c.tones.green, c.tones.pink, c.tones.purple, c.tones.red];
    const hairs = ['short', 'bob', 'spiky', 'curly', 'long', 'parted', 'pigtails'];
    [[4, -44, 0.42], [5, 6, 0.44], [4, 58, 0.48]].forEach(([n, y, s], r) => {
      for (let i = 0; i < n; i++) {
        const k = r * 5 + i;
        const jump = Math.max(0, wave(t, 0.9, k * 0.31)) * 10;
        const up = (k * 7) % 3 === 0;
        at(ctx, (i - (n - 1) / 2) * (r === 1 ? 40 : 46), y - jump, s, () => character(ctx, t + k * 0.7, c, { shirt: shirts[(k * 5) % 6], hair: hairs[(k * 3) % 7], mood: k % 2 ? 'laugh' : 'smile', left: up ? [-52, -46] : undefined, right: up || k % 2 ? [52, -46] : undefined }));
      }
    });
  },

  secret(ctx, t, c, family) {
    // One whispers, the other cannot believe it.
    const loop = t % 4.4;
    const tell = during(loop, 0.2, 2.4);
    at(ctx, 40, 26, 0.8, () => character(ctx, t + 1, c, { shirt: c.tones.pink, hair: 'long', mood: loop > 2.3 ? 'surprised' : 'smile', right: loop > 2.3 ? [26, -14] : undefined }));
    at(ctx, -42 + 10 * tell, 26, 0.8, () => character(ctx, t, c, { shirt: c.tones.purple, mood: tell > 0.5 ? 'talk' : 'smile', right: [28 + 8 * tell, 40 - 58 * tell] }));
    for (let i = 0; i < 3; i++) faded(ctx, tell * (0.4 + 0.6 * Math.max(0, wave(t, 0.9, -i * 0.2))), () => words(ctx, 's', -14 + i * 15, -58 - i * 5, 20 + i * 4, c.hot, family));
    faded(ctx, during(loop, 2.4, 4.2), () => { for (const x of [66, 80, 94]) words(ctx, '!', x - 8, -52, 32, c.hot, family); });
  },

  chase(ctx, t, c) {
    // One runs away, the other follows. The ground moves.
    const phase = t * 9;
    line(ctx, [[-96, 82], [96, 82]], 6, c.line);
    for (let i = 0; i < 5; i++) {
      const x = 96 - ((t * 130 + i * 48) % 230);
      if (x > -90 && x < 84) line(ctx, [[x, 92], [Math.min(96, x + 16), 92]], 5, c.line);
      const y = -70 + i * 26;
      const w = 96 - ((t * 190 + i * 67) % 250);
      if (w > -92 && w < 66) faded(ctx, 0.6, () => line(ctx, [[w, y], [w + 26, y]], 4, c.line));
    }
    const bob = (p) => Math.abs(Math.sin(p)) * 5;
    body(ctx, -48, 34 - bob(phase + 1), 0.92, t, c, { ...stride(phase + 1), arms: [[1.5, 1.7 + wave(t, 0.4) * 0.2], stride(phase + 1).arms[1]], shirt: c.tones.blue, lean: 0.25, mood: 'shout' });
    body(ctx, 44, 34 - bob(phase), 0.92, t, c, { ...stride(phase), shirt: c.tones.red, lean: 0.3, mood: 'scared', hair: 'spiky', over: () => {
      line(ctx, [[-14, -20], [-30, -4]], 5, c.hot);
      dot(ctx, -33, 0, 13, c.hot);
    } });
  },
};
