// More characters for stories. Each can stand alone or talk in a dialogue.
import { contrast } from './look.js';
import { CHEEK, INK, RAINBOW, WHITE, cheeks, human, oval, spectacles, star, withBright } from './motion-bright.js';
import { TAU, at, box, dot, during, faded, line, shape, smooth, wave } from './motion-parts.js';
import { curve, drop } from './motion-figure.js';

const cross = (ctx, x, y, r, color) => { box(ctx, x - r, y - r * 0.35, r * 2, r * 0.7, 1, color); box(ctx, x - r * 0.35, y - r, r * 0.7, r * 2, 1, color); };
// White clothes would be lost on a light background.
const white = (c) => (contrast(WHITE, c.sky) >= 1.5 ? WHITE : '#C9D6E6');

export const PEOPLE = withBright({
  nurse(ctx, t, c, family, act) {
    // Carries a first aid box and waves.
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'bun', raise: during(t % 4.4, 0.6, 2.8, 0.4), left: [-54, 58], chest: () => {
      shape(ctx, [[-17, 1], [17, 1], [0, 26]], WHITE);
      cross(ctx, 22, 36, 7, WHITE);
    }, head: () => { box(ctx, -23, -46, 46, 20, [9, 9, 3, 3], white(c)); cross(ctx, 0, -36, 7, c.tones.red); cheeks(ctx, 25, 13, 5); } });
    curve(ctx, -58, 64, 9, Math.PI, TAU, 5, c.tones.gray);
    box(ctx, -88, 64, 60, 32, 6, white(c));
    cross(ctx, -58, 80, 10, c.tones.red);
  },

  firefighter(ctx, t, c, family, act) {
    // Sprays water from a hose.
    const hand = [52, 38 + wave(t, 1.4) * 2];
    if (!act) for (let i = 0; i < 9; i++) {
      const p = (t / 0.9 + i / 9) % 1;
      faded(ctx, smooth((1 - p) / 0.25), () => drop(ctx, 76 + p * 20 + wave(i, 3) * 13 * p, 14 - p * 104, 4 + p * 3, c.tones.blue));
    }
    human(ctx, t, c, { act, shirt: c.tones.red, hair: 'short', right: hand, chest: () => {
      box(ctx, -46, 44, 92, 9, 0, c.tones.yellow);
      box(ctx, -46, 66, 92, 9, 0, c.tones.yellow);
      line(ctx, [[0, 8], [0, 92]], 3, INK);
    }, head: () => {
      ctx.fillStyle = c.tones.yellow;
      ctx.beginPath();
      ctx.arc(0, -16, 38, Math.PI, 0);
      ctx.fill();
      box(ctx, -50, -20, 100, 10, 5, c.tones.yellow);
      shape(ctx, [[-10, -44], [10, -44], [9, -26], [0, -19], [-9, -26]], c.tones.red);
    } });
    ctx.strokeStyle = c.tones.orange;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-20, 96);
    ctx.bezierCurveTo(30, 98, 20, 60, ...hand);
    ctx.stroke();
    line(ctx, [hand, [76, 14]], 11, c.tones.gray);
    dot(ctx, ...hand, 11, c.skin);
  },

  builder(ctx, t, c, family, act) {
    // Hits a nail with a hammer.
    const p = (t % 1.4) / 1.4;
    const down = act ? 0.35 : p < 0.55 ? smooth(p / 0.55) * -1 + 1 : smooth((p - 0.55) / 0.12);
    const hand = [58, 16 + 30 * down];
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'short', right: hand, chest: () => {
      for (const s of [-1, 1]) { shape(ctx, [[s * 14, 1], [s * 46, 10], [s * 46, 93], [s * 10, 93]], c.tones.orange); line(ctx, [[s * 28, 8], [s * 28, 92]], 7, c.tones.yellow); }
    }, head: () => {
      ctx.fillStyle = c.tones.yellow;
      ctx.beginPath();
      ctx.arc(0, -14, 38, Math.PI, 0);
      ctx.fill();
      box(ctx, -7, -56, 14, 40, 6, c.tones.orange);
      box(ctx, -44, -20, 88, 9, 4, c.tones.yellow);
    } });
    ctx.save();
    ctx.translate(...hand);
    ctx.rotate(-0.5 + 0.9 * down);
    line(ctx, [[0, 12], [0, -34]], 7, c.brown);
    box(ctx, -14, -46, 34, 15, 4, c.tones.gray);
    ctx.restore();
    dot(ctx, ...hand, 11, c.skin);
    if (act) return;
    box(ctx, 58, 80, 42, 14, 3, c.brown);
    line(ctx, [[84, 80], [84, 66]], 4, c.front);
    faded(ctx, during(p, 0.62, 0.95, 0.1), () => { for (const a of [-2.4, -1.57, -0.7]) line(ctx, [[84 + Math.cos(a) * 12, 60 + Math.sin(a) * 12], [84 + Math.cos(a) * 21, 60 + Math.sin(a) * 21]], 4, c.tones.yellow); });
  },

  scientist(ctx, t, c, family, act) {
    // A flask bubbles and changes its color.
    const color = c.tones[['green', 'purple', 'orange'][Math.floor(t / 2.4) % 3]];
    human(ctx, t, c, { act, shirt: white(c), hair: 'curly', hairColor: c.tones.gray, right: [58, 40], chest: () => {
      shape(ctx, [[-17, 1], [17, 1], [0, 38]], c.tones.blue);
      line(ctx, [[0, 40], [0, 92]], 3, c.tones.gray);
      box(ctx, -34, 44, 18, 16, 3, c.tones.gray);
      line(ctx, [[-28, 38], [-28, 48]], 4, c.tones.red);
    }, head: () => spectacles(ctx) });
    for (let i = 0; i < 4; i++) { const p = (t / 1.8 + i / 4) % 1; faded(ctx, Math.sin(p * Math.PI), () => dot(ctx, 66 + wave(p, 0.6, i * 0.3) * 9, 0 - p * 62, 4 + p * 5, color)); }
    shape(ctx, [[59, 8], [73, 8], [73, 30], [94, 64], [38, 64], [59, 30]], c.light ? '#A9C6E0' : '#DCEBFA');
    shape(ctx, [[52, 42], [80, 42], [91, 61], [41, 61]], color);
    box(ctx, 55, 3, 22, 7, 3, c.tones.gray);
    dot(ctx, 58, 36, 10, c.skin);
  },

  astronaut(ctx, t, c, family, act) {
    // Floats among stars.
    [[-80, -70, 8], [78, -80, 6], [-86, 10, 6], [84, -8, 8], [-70, 78, 6]].forEach(([x, y, r], i) => faded(ctx, 0.35 + 0.65 * Math.max(0, wave(t, 2.2, i * 0.21)), () => star(ctx, x, y, r, c.tones.yellow)));
    const suit = act?.shirt ?? white(c);
    ctx.save();
    ctx.translate(0, act ? 4 : wave(t, 3.4) * 6);
    ctx.rotate(wave(t, 5) * (act ? 0 : 0.07));
    at(ctx, 0, 6, 0.9, () => human(ctx, t, c, { act: act && { ...act, shirt: suit }, shirt: suit, hair: 'short', raise: during(t % 5, 0.8, 3, 0.4), behind: (y) => { box(ctx, -40, 0, 80, 66, 14, c.tones.gray); dot(ctx, 0, y, 51, c.tones.gray); dot(ctx, 0, y, 47, c.light ? '#7FA9D8' : '#3C5A86'); }, chest: () => {
      box(ctx, -23, 40, 46, 28, 6, c.tones.gray);
      for (const [i, n] of ['red', 'yellow', 'green'].entries()) dot(ctx, -12 + i * 12, 50, 4.5, c.tones[n]);
      box(ctx, -15, 59, 30, 4, 2, INK);
    }, head: () => {
      faded(ctx, 0.16, () => dot(ctx, 0, 0, 46, WHITE));
      curve(ctx, 0, 0, 48, 0, TAU, 6, suit);
      faded(ctx, 0.8, () => curve(ctx, 0, 0, 38, Math.PI * 1.12, Math.PI * 1.36, 5, WHITE));
    } }));
    ctx.restore();
  },

  artist(ctx, t, c, family, act) {
    // Paints a colored line in the air.
    const loop = t % 5;
    const q = act ? 0.5 : smooth(loop / 3);
    const spot = (u) => [82 + Math.sin(u * 9) * 9, 46 - 132 * u];
    if (!act) faded(ctx, smooth((5 - loop) / 0.5), () => { for (let k = 0; k < 6; k++) { const pts = []; for (let u = k / 6; u <= Math.min(q, k / 6 + 0.175); u += 0.02) pts.push(spot(u)); if (pts.length > 1) line(ctx, pts, 12, c.tones[RAINBOW[k]]); } });
    const hand = [56, 44 - 66 * q];
    at(ctx, 0, 10, 0.9, () => human(ctx, t, c, { act, shirt: c.tones.purple, hair: 'bob', right: hand, left: [-44, 54], chest: () => box(ctx, -24, 30, 48, 64, 7, c.pale), head: () => { oval(ctx, 6, -36, 38, 14, c.tones.red, -0.12); dot(ctx, 8, -50, 5, c.tones.red); } }));
    line(ctx, [[42, 18 + hand[1] * 0.9], spot(q)], 5, c.brown);
    dot(ctx, 50, 10 + hand[1] * 0.9, 9, c.skin);
    oval(ctx, -56, 62, 31, 21, c.brown, -0.2);
    ['red', 'yellow', 'green', 'blue'].forEach((n, i) => dot(ctx, -74 + i * 12, 58 - (i % 3) * 5, 5.5, c.tones[n]));
    dot(ctx, -44, 70, 7, c.skin);
  },

  singer(ctx, t, c, family, act) {
    // Sings into a microphone under lights.
    if (!act) for (const s of [-1, 1]) faded(ctx, 0.2 + 0.1 * wave(t, 2, s * 0.2), () => shape(ctx, [[s * 84, -98], [s * 70, -98], [s * (10 + wave(t, 3) * 14) - 34, 94], [s * (10 + wave(t, 3) * 14) + 34, 94]], s > 0 ? c.tones.yellow : c.tones.pink));
    human(ctx, t, c, { act, shirt: c.tones.pink, hair: 'long', mood: 'talk', right: [26, 10], left: [-66, 22 + wave(t, 1.4) * 14], chest: () => { for (const [x, y] of [[-28, 30], [-8, 48], [-28, 70], [16, 66], [4, 82]]) star(ctx, x, y, 5 + 1.5 * wave(t, 1.2, x), c.tones.yellow); }, head: () => star(ctx, 27, -26, 9, c.tones.yellow) });
    line(ctx, [[30, 20], [17, -2]], 9, INK);
    dot(ctx, 14, -8, 9.5, c.tones.gray);
    dot(ctx, 26, 10, 10, c.skin);
    if (!act) notes(ctx, t, c, 74, 20);
  },

  shopkeeper(ctx, t, c, family, act) {
    // Stands behind a table with fruit.
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'parted', raise: during(t % 4.4, 0.6, 2.8, 0.4), mood: 'laugh', chest: () => { box(ctx, -27, 26, 54, 70, 6, c.pale); for (const s of [-1, 1]) line(ctx, [[s * 20, 4], [s * 22, 30]], 7, c.pale); } });
    box(ctx, -94, 72, 188, 26, 5, c.brown);
    for (let i = 0; i < 8; i++) box(ctx, -94 + i * 23.5, 70, 23.6, 13, [0, 0, 9, 9], i % 2 ? WHITE : c.tones.red);
    ['red', 'red', 'orange', 'orange', 'green', 'green'].forEach((n, i) => dot(ctx, -76 + i * 15 + (i > 2 ? 62 : 0), 61, 9, c.tones[n]));
    for (const [x, n] of [[-68, 'red'], [38, 'orange'], [68, 'green']]) dot(ctx, x + 1, 47, 9, c.tones[n]);
  },

  monk(ctx, t, c, family, act) {
    // Stands calmly with an alms bowl.
    const robe = act?.shirt ?? (contrast('#A63C2B', c.sky) >= 1.5 ? '#A63C2B' : c.tones.orange);
    human(ctx, t, c, { act: act && { ...act, shirt: robe }, shirt: robe, hair: 'none', left: [-24, 62], right: [24, 62], chest: () => {
      ctx.fillStyle = c.skin;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(24, 0);
      ctx.quadraticCurveTo(44, 4, 46, 30);
      ctx.quadraticCurveTo(18, 30, -10, 0);
      ctx.fill();
      for (const k of [0, 1]) faded(ctx, 0.25, () => curve(ctx, 62, -34, 78 + k * 17, 1.7, 2.5, 3, INK));
    }, head: () => { for (const s of [-1, 1]) oval(ctx, s * 35, 4, 6, 10, c.skin); } });
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(0, 56, 31, 32, 0, 0, Math.PI);
    ctx.fill();
    oval(ctx, 0, 56, 31, 7, c.tones.gray);
    for (const s of [-1, 1]) dot(ctx, s * 28, 66, 9, c.skin);
  },

  princess(ctx, t, c, family, act) {
    // Smells a flower.
    const near = during(t % 5, 1, 3.4, 0.7);
    const hand = [52 - 18 * near, 40 - 26 * near];
    human(ctx, t, c, { act, shirt: c.tones.pink, hair: 'long', mood: near > 0.6 ? 'laugh' : 'smile', right: hand, chest: () => {
      shape(ctx, [[-46, 93], [-20, 46], [20, 46], [46, 93]], c.tones.purple);
      heart2(ctx, 0, 30, c.tones.yellow);
    }, head: () => {
      shape(ctx, [[-24, -26], [-26, -42], [-13, -34], [0, -50], [13, -34], [26, -42], [24, -26]], c.tones.yellow);
      dot(ctx, 0, -34, 4, c.tones.red);
      cheeks(ctx, 25, 13, 5.5);
    } });
    line(ctx, [[hand[0], hand[1] + 16], [hand[0] - 4, hand[1] - 22]], 4.5, c.tones.green);
    for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; dot(ctx, hand[0] - 4 + Math.cos(a) * 9, hand[1] - 26 + Math.sin(a) * 9, 6.5, c.tones.red); }
    dot(ctx, hand[0] - 4, hand[1] - 26, 6, c.tones.yellow);
    dot(ctx, ...hand, 10, c.skin);
  },

  fairy(ctx, t, c, family, act) {
    // Flies and waves a wand.
    const y = act ? 0 : wave(t, 2.4) * 6;
    const hand = [58 + wave(t, 1.8) * 8, 8 - 8 * wave(t, 1.8, 0.25)];
    ctx.save();
    ctx.translate(0, y);
    for (const s of [-1, 1]) {
      const f = 0.85 + 0.15 * wave(t, 0.6);
      faded(ctx, 0.75, () => { oval(ctx, s * 52 * f, 8, 40 * f, 24, c.tones.blue, -s * 0.6); oval(ctx, s * 44 * f, 50, 27 * f, 18, c.tones.purple, s * 0.5); });
    }
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'bun', mood: 'laugh', right: hand, chest: () => { for (let i = 0; i < 5; i++) oval(ctx, -36 + i * 18, 88, 12, 12, c.tones.yellow); }, head: () => { for (let i = 0; i < 5; i++) dot(ctx, -24 + i * 12, -27 - (2 - Math.abs(i - 2)) * 3, 5.5, c.tones[i % 2 ? 'yellow' : 'pink']); cheeks(ctx, 25, 13, 5.5); } });
    const tip = [hand[0] + 16, hand[1] - 38];
    line(ctx, [hand, tip], 5, c.brown);
    star(ctx, ...tip, 14, c.tones.yellow, t * 0.5);
    dot(ctx, ...hand, 10, c.skin);
    for (let i = 0; i < 5; i++) { const p = (t / 1.8 + i / 5) % 1; faded(ctx, Math.sin(p * Math.PI), () => star(ctx, tip[0] + wave(i, 2.7) * 18 * p, tip[1] + p * 60, 4, c.tones[i % 2 ? 'pink' : 'yellow'], t)); }
    ctx.restore();
  },

  wizard(ctx, t, c, family, act) {
    // The ball on the staff glows.
    const glow = 0.5 + 0.5 * wave(t, 2.2);
    line(ctx, [[66, 96], [66, -26]], 7, c.brown);
    faded(ctx, 0.25 + 0.25 * glow, () => dot(ctx, 66, -40, 25 + 4 * glow, c.tones.blue));
    dot(ctx, 66, -40, 14, c.tones.blue);
    faded(ctx, 0.8, () => dot(ctx, 61, -45, 4, WHITE));
    const beard = white(c);
    at(ctx, 0, 14, 0.88, () => human(ctx, t, c, { act, shirt: c.tones.purple, hair: 'none', right: [74, 28], chest: () => { for (const [x, y] of [[-30, 58], [30, 74], [-22, 82]]) star(ctx, x, y, 6, c.tones.yellow); }, head: () => {
      ctx.fillStyle = beard;
      ctx.beginPath();
      ctx.moveTo(-34, 6);
      ctx.bezierCurveTo(-36, 50, -12, 66, wave(t, 3) * 3, 78);
      ctx.bezierCurveTo(12, 66, 36, 50, 34, 6);
      ctx.quadraticCurveTo(20, 14, 0, 10);
      ctx.quadraticCurveTo(-20, 14, -34, 6);
      ctx.fill();
      oval(ctx, 0, 21, 9, act?.talking ? 3 + 5 * Math.abs(wave(t, 0.62)) : 3, INK);
      shape(ctx, [[-36, -16], [36, -16], [14, -52], [22 + wave(t, 2.6) * 3, -78], [-8, -60]], c.tones.purple);
      oval(ctx, 0, -17, 51, 9, c.tones.purple);
      line(ctx, [[-31, -24], [31, -24]], 7, c.tones.yellow);
      star(ctx, 2, -44, 7, c.tones.yellow);
    } }));
  },

  pirate(ctx, t, c, family, act) {
    // Looks through a telescope.
    const look = act ? 0 : during(t % 5, 1, 3.8, 0.6);
    const hand = [52 - 2 * look, 40 - 62 * look];
    const hat = contrast('#3B3548', c.sky) >= 1.5 ? '#3B3548' : '#6A6380';
    human(ctx, t, c, { act, shirt: WHITE, hair: 'short', right: hand, chest: () => {
      for (const y of [22, 44, 66]) box(ctx, -46, y, 92, 11, 0, c.tones.red);
      for (const s of [-1, 1]) shape(ctx, [[s * 24, 1], [s * 46, 14], [s * 46, 93], [s * 26, 93]], c.brown);
      box(ctx, -46, 78, 92, 10, 0, INK);
      box(ctx, -9, 76, 18, 14, 3, c.tones.yellow);
    }, head: () => {
      line(ctx, [[-34, -8], [30, 8]], 3.4, INK);
      oval(ctx, -13, 3, 10, 10, INK);
      ctx.fillStyle = hat;
      ctx.beginPath();
      ctx.moveTo(-54, -12);
      ctx.quadraticCurveTo(-46, -34, -26, -36);
      ctx.quadraticCurveTo(0, -72, 26, -36);
      ctx.quadraticCurveTo(46, -34, 54, -12);
      ctx.quadraticCurveTo(0, -30, -54, -12);
      ctx.fill();
      dot(ctx, 0, -38, 7, WHITE);
      for (const s of [-1, 1]) dot(ctx, s * 2.6, -39, 1.8, INK);
      line(ctx, [[-9, -28], [9, -24]], 3, WHITE);
      line(ctx, [[9, -28], [-9, -24]], 3, WHITE);
    } });
    ctx.save();
    ctx.translate(...hand);
    ctx.rotate(-0.15 + 0.9 * (1 - look));
    box(ctx, -36, -8, 26, 14, 3, c.tones.yellow);
    box(ctx, -12, -10, 28, 18, 3, c.brown);
    box(ctx, 14, -12, 30, 22, 4, c.tones.yellow);
    ctx.restore();
    dot(ctx, ...hand, 11, c.skin);
  },

  clown(ctx, t, c, family, act) {
    // Juggles three balls.
    if (!act) ['red', 'yellow', 'blue'].forEach((n, i) => {
      const p = (t / 1.8 + i / 3) % 1;
      const right = p < 0.5;
      const q = (p % 0.5) * 2;
      dot(ctx, (right ? -1 : 1) * (62 - 124 * q), 34 - 126 * 4 * q * (1 - q), 11, c.tones[n]);
    });
    at(ctx, 0, act ? 0 : 14, act ? 1 : 0.86, () => human(ctx, t, c, { act, shirt: c.tones.yellow, hair: 'none', mood: 'laugh', left: [-66, 44 + wave(t, 0.9) * 4], right: [66, 44 - wave(t, 0.9) * 4], behind: (y) => { for (const s of [-1, 1]) for (const [x, z, r, n] of [[34, -18, 17, 'orange'], [46, 0, 16, 'red'], [38, 18, 13, 'orange']]) dot(ctx, s * x, y + z, r, c.tones[n]); }, chest: () => {
      for (const [y, n] of [[34, 'red'], [58, 'blue'], [80, 'green']]) dot(ctx, 0, y, 7.5, c.tones[n]);
      for (let i = 0; i < 6; i++) oval(ctx, -30 + i * 12, 6, 9, 11, i % 2 ? WHITE : c.tones.blue);
    }, head: () => {
      dot(ctx, 0, 8, 8, c.tones.red);
      for (const s of [-1, 1]) dot(ctx, s * 24, 14, 6, CHEEK);
      shape(ctx, [[-17, -31], [17, -31], [4, -70]], c.tones.blue);
      dot(ctx, 4, -70, 7, c.tones.yellow);
    } }));
  },

  alien(ctx, t, c, family, act) {
    // Waves, and a small ship flies by.
    if (!act) {
      const x = wave(t, 6) * 60;
      const y = -84 + wave(t, 2) * 3;
      oval(ctx, x, y - 5, 13, 10, c.light ? '#9CC4E8' : '#CDE7FF');
      oval(ctx, x, y, 27, 8, c.tones.gray);
      for (const k of [-14, 0, 14]) faded(ctx, Math.floor(t * 2) % 3 === (k + 14) / 14 ? 1 : 0.4, () => dot(ctx, x + k, y + 1, 3, c.tones.red));
    }
    const skin = c.tones.green;
    at(ctx, 0, 14, 0.88, () => human(ctx, t, c, { act, shirt: c.tones.purple, hair: 'none', skin, raise: during(t % 4, 0.5, 2.6, 0.4), behind: (y) => { for (const s of [-1, 1]) { const a = [s * 26, y - 56 + wave(t, 1.4, s * 0.2) * 3]; line(ctx, [[s * 12, y - 28], a], 5, skin); dot(ctx, ...a, 8, c.tones.yellow); } }, chest: () => { dot(ctx, 0, 44, 15, c.tones.yellow); dot(ctx, 0, 44, 9, c.tones.pink); }, head: () => {
      for (const s of [-1, 1]) oval(ctx, s * 37, 0, 7, 11, skin);
      dot(ctx, 0, -17, 7.5, WHITE);
      dot(ctx, wave(t, 3) * 2, -17, 4.2, INK);
    } }));
  },
});

function heart2(ctx, x, y, color) {
  for (const s of [-1, 1]) dot(ctx, x + s * 4, y - 2, 5, color);
  shape(ctx, [[x - 9, y], [x + 9, y], [x, y + 11]], color);
}

// Notes that rise and fade.
export function notes(ctx, t, c, x, y) {
  for (let i = 0; i < 3; i++) {
    const p = (t / 2.7 + i / 3) % 1;
    const a = x + wave(p, 1, i * 0.3) * 10;
    const b = y - p * 96;
    faded(ctx, Math.sin(p * Math.PI), () => { oval(ctx, a - 5, b + 13, 7.5, 5.5, c.tones[['blue', 'pink', 'yellow'][i]], -0.3); line(ctx, [[a + 1, b + 11], [a + 1, b - 13], [a + 13, b - 7]], 4.2, c.tones[['blue', 'pink', 'yellow'][i]]); });
  }
}
