// Things people do. `who` is an entry of WHO in motion-bright.js, so the same
// drawing works for "girl typing" and "grandpa typing". Same rules as motion.js.
import { INK, WHITE, cheeks, human, oval, puff, speaking, star, withBright } from './motion-bright.js';
import { TAU, at, box, clamp, dot, during, faded, line, mixPoint, ring, shape, smooth, wave, words } from './motion-parts.js';
import { body, bubble, curve, drop, heart, stride } from './motion-figure.js';
import { notes } from './motion-people.js';

const SCREEN = '#F4F7FB';
const FACEBOOK = '#1877F2';
const YOUTUBE = '#FF0033';
const BEZEL = '#4A4458';

// A whole person from the side.
export const figure = (ctx, x, y, scale, t, c, who, o) => body(ctx, x, y, scale, t, { ...c, text: c.front, tones: { ...c.tones, orange: c.skin } },
  { hair: 'short', shirt: c.tones.blue, ...o, ...(who && { hair: who.hair ?? o.hair ?? 'short', shirt: c.clothes?.[who.shirt] ?? c.tones[who.shirt] ?? who.dress?.shirt ?? o.shirt ?? c.tones.blue, ...speaking(o, who) }), who, dress: who?.dress, skin: who ? c.skin : c.person, hairColor: who?.dress?.hairColor ?? (who?.grey ? c.grey : c.hair) });

// Angles for a leg of two parts of 25 from the hip to a foot at (x, y).
export function reach(x, y) {
  const d = Math.min(49.5, Math.hypot(x, y));
  const to = Math.atan2(x, y);
  const bend = Math.acos(d / 50);
  return [to + bend, to - bend];
}

export function ground(ctx, t, c, speed) {
  line(ctx, [[-94, 88], [94, 88]], 6, c.line);
  for (let i = 0; i < 5; i++) { const x = 94 - ((t * speed + i * 46) % 230); if (x > -88 && x < 80) line(ctx, [[x, 96], [x + 13, 96]], 4, c.line); }
}

// A phone in one or two hands, seen from behind.
export const phoneBack = (ctx, x, y, turn = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); box(ctx, -13, -22, 26, 44, 5, BEZEL); dot(ctx, -6, -15, 3.4, '#A9B4C6'); ctx.restore(); };

function thumb(ctx, x, y, s, color) {
  at(ctx, x, y, s, () => { box(ctx, -12, -2, 7, 16, 2, color); box(ctx, -3, -2, 17, 16, 5, color); line(ctx, [[1, 0], [4, -11]], 7, color); });
}

export const ACTIONS = withBright({
  typing(ctx, t, c, family, who) {
    // Fingers move behind a laptop and letters rise from it.
    const hit = (s) => 66 + 5 * Math.max(0, wave(t, 0.42, s * 0.25));
    'ABCDE'.split('').forEach((letter, i) => { const p = (t / 3 + i / 5) % 1; faded(ctx, Math.sin(p * Math.PI), () => words(ctx, letter, [-74, 72, -58, 84, 62][i] + wave(p, 1, i * 0.2) * 5, 34 - p * 112, 25, c.tones[['blue', 'pink', 'green', 'yellow', 'orange'][i]], family)); });
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'parted', left: [-49, hit(-1)], right: [49, hit(1)] }, who);
    box(ctx, -45, 32, 90, 57, 7, c.tones.gray);
    dot(ctx, 0, 60, 7, WHITE);
    box(ctx, -66, 85, 132, 9, 4, c.front);
    for (const s of [-1, 1]) dot(ctx, s * 53, hit(s) + 11, 10, c.skin);
  },

  texting(ctx, t, c, family, who) {
    // Types on a phone with two thumbs. Messages come and go.
    const loop = t % 5;
    const y = 40 + wave(t, 2.6);
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bob', mood: loop > 2.6 ? 'laugh' : 'smile', left: [-19, y + 9], right: [19, y + 9] }, who);
    phoneBack(ctx, 0, y);
    for (const s of [-1, 1]) dot(ctx, s * 15, y + 8 + Math.max(0, wave(t, 0.5, s * 0.25)) * 3, 9, c.skin);
    [[0.4, -66, -30, 'blue', 1], [2.4, 66, -46, 'green', -1]].forEach(([from, x, z, color, side]) => {
      const p = during(loop, from, 4.9, 0.3);
      if (p > 0) at(ctx, x, z, p, () => {
        box(ctx, -29, -19, 58, 36, 12, c.tones[color]);
        shape(ctx, [[side * 6, 12], [side * 22, 12], [side * 24, 27]], c.tones[color]);
        if (side > 0) for (const k of [0, 1]) box(ctx, -20, -10 + k * 11, k ? 24 : 40, 5, 2, WHITE);
        else heart(ctx, 0, -1, 27, WHITE);
      });
    });
  },

  calling(ctx, t, c, family, who) {
    // Talks, then listens to the phone.
    const talk = t % 4 < 2.2;
    human(ctx, t, c, { shirt: c.tones.orange, hair: 'short', mood: talk ? 'talk' : 'smile', right: [44, -28] }, who);
    phoneBack(ctx, 41, -36, 0.16);
    line(ctx, [[36, -24], [46, -22]], 11, c.skin);
    for (let i = 0; i < 3; i++) faded(ctx, talk ? 0.15 : 0.25 + 0.75 * Math.max(0, wave(t, 1.2, -i * 0.18)), () => curve(ctx, 48, -42, 20 + i * 11, -0.65, 0.45, 5, c.tones.green));
    bubble(ctx, -68, -58, (t % 4) - 0.3, 1, { ...c, accent: c.tones.blue, onAccent: WHITE });
  },

  pointing(ctx, t, c, family, who) {
    // Points up at something, and explains it.
    const jab = 4 * Math.max(0, wave(t, 1.3)) * smooth(t / 0.5);
    const [x, y] = [66 + jab * 0.3, -26 - jab];
    human(ctx, t, c, { shirt: c.tones.green, hair: 'short', mood: t % 5 < 3 ? 'talk' : 'smile', left: [-50, 62], right: [x, y] }, who);
    line(ctx, [[x, y], [x + 6, y - 22]], 9, c.skin);
    for (const [a, b] of [[-14, -40], [8, -46], [29, -38]]) faded(ctx, 0.35 + 0.65 * Math.max(0, wave(t, 1.3)), () => line(ctx, [[x + a * 0.8, y + b], [x + a * 1.2, y + b * 1.32]], 5, c.tones.yellow));
  },

  facebook(ctx, t, c, family, who) {
    // Scrolls through a feed, and likes a post.
    const loop = t % 5;
    at(ctx, 50, 24, 0.74, () => human(ctx, t, c, { shirt: c.tones.yellow, hair: 'bob', mood: loop > 3 ? 'laugh' : 'smile', left: [-30, 40], right: [20, 58] }, who));
    phoneBack(ctx, 32, 44, -0.12);
    dot(ctx, 25, 57, 8, c.skin);
    dot(ctx, 42, 60, 8, c.skin);
    box(ctx, -96, -94, 98, 182, 14, BEZEL);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-90, -88, 86, 170, 9);
    ctx.clip();
    box(ctx, -90, -88, 86, 170, 0, '#DDE3EC');
    const scroll = 92 * (Math.floor(t / 5) + smooth((loop - 0.3) / 0.9));
    for (let i = -1; i < 3; i++) {
      const n = i + Math.floor(scroll / 92);
      const y = -58 + n * 92 - scroll;
      const kind = ((n % 3) + 3) % 3;
      box(ctx, -90, y, 86, 87, 0, WHITE);
      dot(ctx, -79, y + 11, 6.5, c.tones[['orange', 'green', 'purple'][kind]]);
      box(ctx, -69, y + 6, 34, 4, 2, '#8A95A8');
      box(ctx, -69, y + 13, 22, 3.4, 2, '#C2CAD6');
      box(ctx, -90, y + 23, 86, 46, 0, ['#BFE3FF', '#FFE1B8', '#D9F2D0'][kind]);
      if (kind === 0) { dot(ctx, -24, y + 34, 7, '#FFC72E'); shape(ctx, [[-90, y + 69], [-64, y + 36], [-44, y + 58], [-32, y + 48], [-12, y + 69]], '#4CAF6A'); }
      else if (kind === 1) { dot(ctx, -47, y + 46, 14, '#F2A66B'); curve(ctx, -47, y + 47, 7, 0.4, Math.PI - 0.4, 2.6, INK); for (const s of [-1, 1]) dot(ctx, -47 + s * 5, y + 42, 1.9, INK); }
      else heart(ctx, -47, y + 46, 30, '#F0507A');
      const liked = n === Math.floor(t / 5) + 1 && loop > 2.4;
      thumb(ctx, -78, y + 76, 0.45 * (liked ? 1 + 0.6 * during(loop, 2.4, 3, 0.2) : 1), liked ? FACEBOOK : '#9AA5B5');
      box(ctx, -62, y + 76, 24, 4, 2, '#C2CAD6');
    }
    box(ctx, -90, -88, 86, 27, 0, FACEBOOK);
    dot(ctx, -77, -74.5, 9.5, WHITE);
    words(ctx, 'f', -76.5, -67, 21, FACEBOOK, family);
    box(ctx, -61, -80, 49, 11, 5, '#5B9BF5');
    ctx.restore();
    if (loop > 2.5) for (let i = 0; i < 3; i++) { const p = clamp((loop - 2.5 - i * 0.3) / 1.6); if (p > 0 && p < 1) faded(ctx, Math.sin(p * Math.PI), () => (i % 2 ? heart(ctx, 14 + i * 7, -36 - p * 52, 22, c.tones.red) : thumb(ctx, 14 + i * 12, -36 - p * 52, 0.95, FACEBOOK))); }
  },

  youtube(ctx, t, c, family, who) {
    // Presses play, watches and eats popcorn.
    const loop = t % 7;
    const on = smooth((loop - 0.9) / 0.25) * smooth((7 - loop) / 0.3);
    box(ctx, -98, -96, 196, 116, 12, BEZEL);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-91, -89, 182, 102, 7);
    ctx.clip();
    box(ctx, -91, -89, 182, 102, 0, '#8FD0FF');
    dot(ctx, 62, -66, 13, '#FFD43B');
    oval(ctx, -48, 22, 78, 40, '#5CC46F');
    oval(ctx, 54, 26, 74, 36, '#40A957');
    const x = -64 + 110 * clamp((loop - 1) / 6);
    const hop = Math.abs(wave(loop, 1.2)) * 16 * on;
    dot(ctx, x, -14 - hop, 14, '#F2646A');
    for (const s of [-1, 1]) dot(ctx, x + 2 + s * 5, -17 - hop, 2.2, INK);
    curve(ctx, x + 2, -13 - hop, 5, 0.4, Math.PI - 0.4, 2.4, INK);
    faded(ctx, 0.35, () => box(ctx, -91, 0, 182, 13, 0, INK));
    box(ctx, -83, 4, 166, 4, 2, WHITE);
    box(ctx, -83, 4, 166 * clamp((loop - 1) / 6), 4, 2, YOUTUBE);
    dot(ctx, -83 + 166 * clamp((loop - 1) / 6), 6, 5, YOUTUBE);
    ctx.restore();
    const press = 1 - 0.14 * during(loop, 0.55, 0.95, 0.15);
    faded(ctx, 1 - on, () => at(ctx, 0, -40, press, () => { box(ctx, -31, -21, 62, 42, 13, YOUTUBE); shape(ctx, [[-9, -12], [-9, 12], [13, 0]], WHITE); }));
    at(ctx, -76, -78, 0.36, () => { box(ctx, -31, -21, 62, 42, 13, YOUTUBE); shape(ctx, [[-9, -12], [-9, 12], [13, 0]], WHITE); });
    const eat = during(t % 2.6, 0.3, 1.5, 0.4);
    const hand = [44 - 30 * eat, 58 - 66 * eat];
    at(ctx, 0, 46, 0.55, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'spiky', mood: on > 0.5 ? 'laugh' : 'smile', left: [-26, 66], right: hand }, who));
    at(ctx, 0, 46, 0.55, () => {
      for (const [a, b] of [[-14, 48], [-2, 42], [10, 47], [2, 52]]) dot(ctx, a, b, 9, '#FFF3C4');
      shape(ctx, [[-24, 52], [22, 52], [16, 94], [-18, 94]], WHITE);
      for (const k of [-15, 1]) shape(ctx, [[k - 3, 52], [k + 7, 52], [k + 6, 94], [k - 1, 94]], c.tones.red);
      dot(ctx, hand[0], hand[1], 11, c.skin);
      if (eat > 0.2) dot(ctx, hand[0] - 7, hand[1] - 9, 7, '#FFF3C4');
    });
  },

  television(ctx, t, c, family, who) {
    // The channel changes.
    const channel = Math.floor(t / 2.6) % 3;
    const flip = smooth((t % 2.6) / 0.25);
    for (const s of [-1, 1]) line(ctx, [[-24, -76], [-24 + s * 17, -97]], 4.5, c.front);
    box(ctx, -98, -78, 148, 104, 12, BEZEL);
    for (const s of [-1, 1]) line(ctx, [[-24 + s * 34, 26], [-24 + s * 42, 40]], 7, BEZEL);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-90, -70, 132, 88, 8);
    ctx.clip();
    box(ctx, -90, -70, 132, 88, 0, ['#FFE08A', '#BDE7FF', '#CDB8FF'][channel]);
    if (channel === 0) { dot(ctx, -24, -24, 25 + wave(t, 1.6), '#FF9F43'); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + t * 0.4; line(ctx, [[-24 + Math.cos(a) * 31, -24 + Math.sin(a) * 31], [-24 + Math.cos(a) * 38, -24 + Math.sin(a) * 38]], 6, '#FF9F43'); } }
    else if (channel === 1) { const k = wave(t, 2.4) * 22; oval(ctx, -24 + k, -24, 25, 16, '#F2646A'); shape(ctx, [[-46 + k, -24], [-64 + k, -38], [-64 + k, -10]], '#F2646A'); dot(ctx, -10 + k, -28, 3.6, INK); for (let i = 0; i < 3; i++) dot(ctx, 14 + i * 9, 10 - ((t * 22 + i * 27) % 78), 4, WHITE); }
    else for (let i = 0; i < 5; i++) star(ctx, -76 + i * 26, -26 + wave(t, 1.8, i * 0.2) * 16, 11, '#FFD43B', t * 0.6);
    faded(ctx, 1 - flip, () => box(ctx, -90, -70, 132, 88, 0, WHITE));
    ctx.restore();
    const press = during(t % 2.6, 2.2, 2.6, 0.12);
    at(ctx, 52, 34, 0.66, () => human(ctx, t, c, { shirt: c.tones.red, hair: 'short', mood: 'laugh', left: [-52, 30 - 4 * press] }, who));
    line(ctx, [[17, 54], [8, 36]], 9, c.front);
    dot(ctx, 10, 40, 2.4 + press * 1.6, c.tones.red);
    dot(ctx, 18, 54, 8, c.skin);
  },

  gaming(ctx, t, c, family, who) {
    // Plays with a controller and scores.
    const j = wave(t, 0.7) * 3;
    const tilt = wave(t, 1.9) * 0.12;
    const sprite = (x, y, color) => ['0110', '1111', '1011', '1111', '1010'].forEach((row, r) => [...row].forEach((v, k) => { if (v === '1') box(ctx, x + k * 6, y + r * 6, 6.3, 6.3, 0, color); }));
    sprite(-90 + Math.floor(wave(t, 3) * 2) * 5, -72, c.tones.green);
    sprite(66 + Math.floor(wave(t, 3) * 2) * 5, -46, c.tones.pink);
    const p = (t % 2) / 1.3;
    if (p < 1) faded(ctx, Math.sin(p * Math.PI), () => words(ctx, '+10', -68, 10 - p * 36, 25, c.tones.yellow, family));
    human(ctx, t, c, { shirt: c.tones.red, hair: 'spiky', mood: t % 4 > 2.6 ? 'laugh' : 'smile', left: [-36, 58 + j], right: [36, 58 - j] }, who);
    ctx.save();
    ctx.translate(0, 58);
    ctx.rotate(tilt);
    for (const s of [-1, 1]) oval(ctx, s * 31, 9, 15, 21, BEZEL, s * -0.3);
    box(ctx, -38, -14, 76, 31, 14, BEZEL);
    line(ctx, [[-31, 1], [-15, 1]], 5.5, WHITE);
    line(ctx, [[-23, -7], [-23, 9]], 5.5, WHITE);
    [[23, -7, 'yellow'], [31, 1, 'red'], [23, 9, 'green'], [15, 1, 'blue']].forEach(([x, y, n], i) => dot(ctx, x, y, Math.floor(t * 4) % 4 === i ? 5 : 3.8, c.tones[n]));
    ctx.restore();
    for (const s of [-1, 1]) dot(ctx, s * 43, 66 - s * j * 0.6, 10, c.skin);
  },

  reading(ctx, t, c, family, who) {
    // Turns the pages of a book.
    const p = clamp(((t % 3.4) - 1.6) / 0.9);
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bun', left: [-50, 62], right: [50, 62] }, who);
    for (const s of [-1, 1]) {
      shape(ctx, [[0, 46], [s * 56, 36], [s * 56, 84], [0, 95]], c.tones.red);
      shape(ctx, [[0, 42], [s * 51, 33], [s * 51, 78], [0, 89]], SCREEN);
      for (let i = 0; i < 3; i++) line(ctx, [[s * 9, 52 + i * 11], [s * (i === 2 ? 28 : 42), 52 + i * 11 - (i === 2 ? 4 : 6)]], 3, '#9AA5B5');
    }
    if (p > 0 && p < 1) { const a = Math.cos(smooth(p) * Math.PI); const lift = Math.sin(p * Math.PI) * 18; shape(ctx, [[0, 42], [a * 51, 33 - lift], [a * 51, 78 - lift], [0, 89]], '#D5DEEA'); }
    line(ctx, [[0, 43], [0, 92]], 2.4, '#9AA5B5');
    for (const s of [-1, 1]) dot(ctx, s * 55, 64, 10, c.skin);
  },

  writing(ctx, t, c, family, who) {
    // Fills a page with lines. Homework, exams, diaries.
    const loop = t % 6;
    const done = clamp(loop / 5.2) * 3;
    const row = Math.min(2, Math.floor(done));
    const x = -27 + 50 * (done - row > 1 ? 1 : done - row);
    const y = 54 + row * 11;
    human(ctx, t, c, { shirt: c.tones.yellow, hair: 'pigtails', left: [-48, 74], right: [x + 23, y + 5] }, who);
    box(ctx, -94, 86, 188, 11, 5, c.brown);
    box(ctx, -38, 42, 76, 46, 4, SCREEN);
    faded(ctx, smooth((6 - loop) / 0.4), () => { for (let i = 0; i <= row; i++) { const to = i < row ? 23 : x; const pts = []; for (let k = -27; k <= to; k += 2) pts.push([k, 54 + i * 11 + Math.sin(k * 1.1) * 1.8]); if (pts.length > 1) line(ctx, pts, 2.8, c.tones.blue); } });
    line(ctx, [[x + 5, y - 6], [x + 27, y - 32]], 7, c.tones.orange);
    shape(ctx, [[x, y], [x + 8, y - 4], [x + 3, y - 9]], INK);
    dot(ctx, x + 14, y - 8 + wave(t, 0.4), 10, c.skin);
    dot(ctx, -42, 78, 10, c.skin);
  },

  cooking(ctx, t, c, family, who) {
    // Stirs a pot over the fire.
    const a = t * 2.4;
    const hand = [30 + Math.cos(a) * 13, 14 + Math.sin(a) * 4];
    human(ctx, t, c, { shirt: c.tones.pink, hair: 'bun', left: [-44, 54], right: [hand[0] + 6, hand[1]], chest: () => box(ctx, -25, 24, 50, 72, 6, c.pale) }, who);
    for (let i = 0; i < 4; i++) { const p = (t / 2.6 + i / 4) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.55, () => dot(ctx, -20 + i * 14 + wave(p, 0.8, i * 0.3) * 7, 32 - p * 60, 6 + p * 7, c.light ? '#A9B8C9' : WHITE)); }
    line(ctx, [hand, [Math.cos(a) * 17, 50]], 6, c.brown);
    dot(ctx, ...hand, 10, c.skin);
    oval(ctx, 0, 48, 41, 7, '#7A8494');
    box(ctx, -41, 48, 82, 34, [0, 0, 14, 14], c.tones.gray);
    for (const s of [-1, 1]) line(ctx, [[s * 41, 58], [s * 53, 58]], 8, INK);
    for (let i = 0; i < 5; i++) drop(ctx, -26 + i * 13, 90, 4.5 + wave(t, 0.6, i * 0.27), c.tones[i % 2 ? 'yellow' : 'orange']);
    line(ctx, [[-66, 97], [66, 97]], 5, c.front);
  },

  drinking(ctx, t, c, family, who) {
    // Lifts a cup of tea.
    const up = during(t % 4, 0.8, 2.8, 0.6);
    const hand = [48 - 14 * up, 48 - 58 * up];
    human(ctx, t, c, { shirt: c.tones.orange, hair: 'parted', mood: t % 4 > 2.6 ? 'laugh' : 'smile', left: [-50, 62], right: hand }, who);
    ctx.save();
    ctx.translate(hand[0] - 15, hand[1] - 5);
    ctx.rotate(-0.45 * up);
    curve(ctx, 14, 1, 8, -1.3, 1.3, 4.5, SCREEN);
    box(ctx, -15, -12, 30, 27, [3, 3, 11, 11], c.tones.blue);
    oval(ctx, 0, -12, 15, 4, '#9A5B2E');
    ctx.restore();
    dot(ctx, ...hand, 10, c.skin);
    faded(ctx, 1 - up, () => { for (const k of [0, 1]) { const p = (t / 1.8 + k / 2) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.7, () => curve(ctx, hand[0] - 18 + k * 9, 20 - p * 24, 6, k ? -1 : 2.1, k ? 1 : 4.1, 3.4, c.front)); } });
  },

  shopping(ctx, t, c, family, who) {
    // Shows full shopping bags.
    const s1 = wave(t, 1.6) * 0.12;
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'long', mood: 'laugh', left: [-64, 32 + wave(t, 1.6) * 4], right: [64, 32 - wave(t, 1.6) * 4] }, who);
    [[-64, 'red', 1], [64, 'yellow', -1]].forEach(([x, color, s]) => {
      ctx.save();
      ctx.translate(x, 32 + s * wave(t, 1.6) * 4);
      ctx.rotate(s1 * s);
      curve(ctx, 0, 15, 11, Math.PI, TAU, 4, c.front);
      if (s > 0) { oval(ctx, -8, 15, 6, 11, c.tones.green, -0.3); oval(ctx, 4, 13, 6, 12, c.tones.green, 0.2); } else box(ctx, -4, 1, 9, 20, 3, c.brown);
      box(ctx, -25, 16, 50, 46, 5, c.tones[color]);
      heart(ctx, 0, 40, 24, WHITE);
      ctx.restore();
      dot(ctx, x, 32 + s * wave(t, 1.6) * 4, 10, c.skin);
    });
  },

  sweeping(ctx, t, c, family, who) {
    // Sweeps dust away.
    const k = wave(t, 1.5) * 15;
    const top = [28 + k * 0.2, 4];
    const foot = [58 + k, 84];
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bun', right: mixPoint(top, foot, 0.3), left: mixPoint(top, foot, 0.62) }, who);
    line(ctx, [top, foot], 6, c.brown);
    shape(ctx, [[foot[0] - 9, 72], [foot[0] + 9, 72], [foot[0] + 20 - k * 0.3, 96], [foot[0] - 20 - k * 0.3, 96]], c.tones.yellow);
    box(ctx, foot[0] - 10, 69, 20, 7, 2, c.tones.red);
    for (const f of [0.3, 0.62]) dot(ctx, ...mixPoint(top, foot, f), 10, c.skin);
    for (let i = 0; i < 4; i++) { const p = (t / 1.5 + i / 4) % 1; faded(ctx, (1 - p) * 0.7, () => dot(ctx, 76 + p * 18, 90 - p * (10 + i * 9), 3 + p * 4, c.line)); }
  },

  walking(ctx, t, c, family, who) {
    // Walks along a street with trees.
    ctx.save();
    ctx.beginPath();
    ctx.rect(-96, -98, 192, 196);
    ctx.clip();
    puff(ctx, 120 - ((t * 7 + 90) % 250), -72, 0.55, c.cloud);
    for (let i = 0; i < 2; i++) { const x = 130 - ((t * 26 + i * 130) % 260); box(ctx, x - 5, 26, 10, 60, 3, c.brown); dot(ctx, x, 14, 27, c.tones.green); }
    ctx.restore();
    ground(ctx, t, c, 34);
    const phase = t * 4.4;
    figure(ctx, 0, 34 - Math.abs(Math.sin(phase)) * 3, 1.02, t, c, who, { ...stride(phase, 0.62), mood: 'smile' });
  },

  running(ctx, t, c, family, who) {
    // Runs fast. Sport, being late.
    for (let i = 0; i < 4; i++) { const x = 96 - ((t * 190 + i * 67) % 230); if (x > -92 && x < 62) faded(ctx, 0.6, () => line(ctx, [[x, -62 + i * 30], [x + 26, -62 + i * 30]], 4.5, c.line)); }
    ground(ctx, t, c, 120);
    const phase = t * 8.5;
    figure(ctx, 0, 32 - Math.abs(Math.sin(phase + 0.6)) * 7, 1.04, t, c, who, { ...stride(phase), lean: 0.26, mood: 'smile', shirt: c.tones.red });
    for (let i = 0; i < 2; i++) { const p = (t / 0.9 + i / 2) % 1; faded(ctx, 1 - p, () => drop(ctx, -6 - p * 34, -52 - p * 12 + i * 8, 4.5, c.tones.blue)); }
  },

  cycling(ctx, t, c, family, who) {
    // Rides a bicycle.
    ground(ctx, t, c, 80);
    const turn = t * 4.4;
    const hub = [2, 58];
    const hip = [-19, 13];
    const scale = 0.98;
    const pedal = (a) => [hub[0] + Math.cos(a) * 11, hub[1] + Math.sin(a) * 11];
    const leg = (a) => { const [x, y] = pedal(a); return reach((x - hip[0]) / scale, (y - 3 - hip[1]) / scale); };
    for (const x of [-48, 50]) { ring(ctx, x, 60, 25, 6, c.front); for (let i = 0; i < 3; i++) { const a = turn + (i * Math.PI) / 3; line(ctx, [[x - Math.cos(a) * 22, 60 - Math.sin(a) * 22], [x + Math.cos(a) * 22, 60 + Math.sin(a) * 22]], 1.8, c.line); } }
    const frame = c.tones.red;
    line(ctx, [[-48, 60], hub, [38, 24], [-22, 24], [-48, 60]], 6, frame);
    line(ctx, [hub, [-24, 18]], 6, frame);
    line(ctx, [[50, 60], [36, 10], [26, 8]], 6, frame);
    line(ctx, [[-33, 17], [-13, 17]], 8, INK);
    figure(ctx, ...hip, scale, t, c, who, { legs: [leg(turn), leg(turn + Math.PI)], arms: [[1.05, 1.5], [1.15, 1.6]], lean: 0.34, mood: 'laugh', shirt: c.tones.yellow });
    line(ctx, [pedal(turn), hub], 4, c.tones.gray);
    dot(ctx, ...hub, 6, c.tones.gray);
  },

  driving(ctx, t, c, family, who) {
    // Turns the wheel while trees pass the window.
    const turn = wave(t, 3) * 0.4;
    box(ctx, -94, -92, 188, 150, [44, 44, 8, 8], c.tones.red);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-82, -80, 164, 122, [34, 34, 4, 4]);
    ctx.clip();
    box(ctx, -82, -80, 164, 122, 0, '#BFE3FF');
    box(ctx, -82, 8, 164, 40, 0, '#8CD29A');
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const p = (t / 2.6 + i / 2 + (s > 0 ? 0.25 : 0)) % 1; const k = 1 - p; const x = s * (92 - 50 * p); at(ctx, x, 14 - 6 * p, 0.35 + k * 0.7, () => { box(ctx, -4, 0, 8, 28, 2, '#8D5A34'); dot(ctx, 0, -10, 19, '#3FA45A'); }); }
    ctx.restore();
    at(ctx, 0, 24, 0.76, () => human(ctx, t, c, { shirt: c.tones.blue, hair: 'short', left: [-30 - turn * 12, 48 - turn * 26], right: [30 - turn * 12, 48 + turn * 26], behind: () => { box(ctx, -40, -56, 80, 60, 20, '#6B6480'); } }, who));
    box(ctx, -94, 62, 188, 34, [10, 10, 22, 22], c.tones.red);
    for (const s of [-1, 1]) dot(ctx, s * 74, 78, 10, '#FFE9A3');
    ctx.save();
    ctx.translate(0, 62);
    ctx.rotate(turn);
    ring(ctx, 0, 0, 25, 7, INK);
    line(ctx, [[-23, 0], [23, 0]], 6, INK);
    line(ctx, [[0, 0], [0, 23]], 6, INK);
    dot(ctx, 0, 0, 8, c.tones.gray);
    for (const s of [-1, 1]) dot(ctx, s * 24, -4, 8, c.skin);
    ctx.restore();
  },

  swimming(ctx, t, c, family, who) {
    // Arms go round, water splashes.
    const a = t * 2.6;
    const arm = (s, p) => [s * (52 + 10 * Math.cos(p)), 22 - 42 * Math.sin(p)];
    dot(ctx, 74, -74, 16, c.tones.yellow);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-100, -100, 200, 170);
    ctx.clip();
    at(ctx, 0, 14 + wave(t, 1.2) * 3, 0.9, () => human(ctx, t, c, { shirt: c.tones.red, hair: 'none', mood: 'laugh', left: arm(-1, a), right: arm(1, a + Math.PI), head: () => {
      ctx.fillStyle = c.tones.yellow;
      ctx.beginPath();
      ctx.arc(0, -4, 37, Math.PI, 0);
      ctx.fill();
      for (const s of [-1, 1]) curve(ctx, s * 13, 3, 11, 0, TAU, 3.4, c.tones.blue);
    } }, who && { ...who, hair: 'none', glasses: false }));
    ctx.restore();
    for (const s of [-1, 1]) { const p = ((a + (s > 0 ? Math.PI : 0)) / TAU) % 1; const q = clamp((p - 0.5) / 0.3); if (q > 0 && q < 1) for (let i = 0; i < 3; i++) faded(ctx, 1 - q, () => drop(ctx, s * (50 + i * 13 + q * 6), 34 - 40 * q * (1.4 - q) - i * 3, 5, c.tones.blue)); }
    for (const [y, color, shift, alpha] of [[40, c.tones.blue, 0, 1], [58, WHITE, 2, 0.18], [76, WHITE, 4, 0.18]]) faded(ctx, alpha, () => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-96, 97);
      for (let x = -96; x <= 96; x += 6) ctx.lineTo(x, y + Math.sin(x / 14 + t * 1.8 + shift) * 5);
      ctx.lineTo(96, 97);
      ctx.fill();
    });
  },

  jumping(ctx, t, c, family, who) {
    // Jumps over a rope.
    const p = (t % 0.9) / 0.9;
    const up = Math.max(0, Math.sin(p * TAU - 0.9)) * 17;
    const swing = Math.cos(p * TAU + Math.PI * 0.72);
    const rope = () => { ctx.strokeStyle = c.tones.orange; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-40, 6 - up); ctx.bezierCurveTo(-78, 6 + 118 * swing - up * 0.4, 78, 6 + 118 * swing - up * 0.4, 40, 6 - up); ctx.stroke(); };
    const behind = Math.sin(p * TAU + Math.PI * 0.72) > 0;
    faded(ctx, 0.3, () => oval(ctx, 0, 92, 32 - up * 0.7, 5, c.front));
    if (behind) rope();
    const b = 0.35 * (1 - up / 17);
    figure(ctx, 0, 36 - up, 0.96, t, c, who, { legs: [[0.3 * b * 3, -0.3 * b * 3], [0.2 * b * 3, -0.42 * b * 3]], arms: [[0.55, 1.75], [-0.55, -1.75]], mood: 'laugh', shirt: c.tones.pink });
    for (const s of [-1, 1]) dot(ctx, s * 40, 6 - up, 5.5, c.tones.red);
    if (!behind) rope();
  },

  exercise(ctx, t, c, family, who) {
    // Lifts a weight.
    const up = smooth(0.5 + 0.75 * wave(t, 2.6));
    const y = 14 - 92 * up;
    human(ctx, t, c, { shirt: c.tones.red, hair: 'short', mood: up > 0.5 ? 'shout' : 'smile', left: [-50, y], right: [50, y] }, who);
    line(ctx, [[-84, y], [84, y]], 6, c.tones.gray);
    for (const s of [-1, 1]) { box(ctx, s * 70 - 6, y - 20, 12, 40, 4, c.front); box(ctx, s * 83 - 5, y - 14, 10, 28, 4, c.tones.blue); dot(ctx, s * 50, y, 11, c.skin); }
    faded(ctx, up, () => { for (const s of [-1, 1]) drop(ctx, s * 47, -44 + (t % 0.9) * 26, 4.5, c.tones.blue); });
  },

  football(ctx, t, c, family, who) {
    // Kicks a ball into the goal.
    const loop = t % 3;
    const kick = during(loop, 0.45, 1.05, 0.25);
    const back = during(loop, 0.05, 0.6, 0.25);
    const p = smooth((loop - 0.75) / 0.6);
    for (let i = 0; i < 5; i++) line(ctx, [[62 + i * 8, 4], [62 + i * 8, 86]], 1.6, c.line);
    for (let i = 0; i < 6; i++) line(ctx, [[60, 10 + i * 14], [96, 10 + i * 14]], 1.6, c.line);
    line(ctx, [[60, 88], [60, 2], [97, 2]], 6, c.front);
    line(ctx, [[-94, 90], [96, 90]], 7, c.tones.green);
    figure(ctx, -46, 36, 0.98, t, c, who, { legs: [[1.15 * kick - 0.6 * back, 1.15 * kick - 1.3 * back], [-0.05, -0.12]], arms: [[-0.8 * kick - 0.2, -0.5 * kick], [0.9 * kick + 0.2, 1.2 * kick + 0.4]], lean: -0.12 * kick, mood: loop > 1.3 ? 'laugh' : 'smile', shirt: c.tones.red });
    faded(ctx, smooth((3 - loop) / 0.3) * smooth(loop / 0.2), () => {
      const x = -20 + 98 * p;
      const y = 77 - 78 * p * (1.45 - p);
      const drop2 = 34 * smooth((loop - 1.5) / 0.4);
      dot(ctx, x, Math.min(77, y + drop2), 11, WHITE);
      curve(ctx, x, Math.min(77, y + drop2), 11, 0, TAU, 1.8, INK);
      for (let i = 0; i < 3; i++) { const a = p * 9 + (i * TAU) / 3; dot(ctx, x + Math.cos(a) * 6.5, Math.min(77, y + drop2) + Math.sin(a) * 6.5, 3, INK); }
    });
    faded(ctx, during(loop, 1.35, 2.7, 0.25), () => at(ctx, 14, -62, 1 + 0.08 * wave(t, 0.6), () => words(ctx, 'GOAL!', 0, 12, 34, c.tones.yellow, family)));
  },

  playing(ctx, t, c, family, who) {
    // A child on a swing.
    const a = wave(t, 2.6) * 0.5;
    line(ctx, [[-94, 92], [94, 92]], 7, c.tones.green);
    for (const s of [-1, 1]) line(ctx, [[s * 62, -84], [s * 82, 90]], 9, c.brown);
    line(ctx, [[-72, -84], [72, -84]], 10, c.brown);
    ctx.save();
    ctx.translate(0, -82);
    ctx.rotate(-a);
    line(ctx, [[-15, 0], [-15, 132]], 3.6, c.front);
    figure(ctx, -4, 122, 0.84, t, c, who ?? { hair: 'pigtails', shirt: 'pink' }, { legs: [[1.45, 0.3 + a * 1.5], [1.35, 0.2 + a * 1.5]], arms: [[1.1, 2.7], [0.9, 2.6]], lean: -0.08 + a * 0.2, mood: 'laugh' });
    line(ctx, [[-24, 133], [22, 133]], 8, c.tones.red);
    line(ctx, [[13, 0], [13, 132]], 3.6, c.front);
    ctx.restore();
  },

  guitar(ctx, t, c, family, who) {
    // Plays and sings a song.
    notes(ctx, t, c, -76, 6);
    notes(ctx, t + 1.2, c, 76, 4);
    const strum = wave(t, 0.7) * 9;
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'curly', mood: t % 4 > 2 ? 'talk' : 'laugh', left: [-20, 66 + strum * 0.4], right: [60, 34] }, who);
    ctx.save();
    ctx.translate(-10, 66);
    ctx.rotate(-0.4);
    box(ctx, 16, -6, 78, 12, 3, c.brown);
    box(ctx, 90, -9, 18, 18, 4, INK);
    dot(ctx, -20, 0, 27, c.tones.orange);
    dot(ctx, 12, 0, 20, c.tones.orange);
    dot(ctx, 4, 0, 9, INK);
    for (const k of [-3, 0, 3]) line(ctx, [[-32, k], [92, k + wave(t, 0.12) * 0.5]], 1.1, WHITE);
    ctx.restore();
    dot(ctx, -8, 62 + strum, 11, c.skin);
    dot(ctx, 56, 38, 10, c.skin);
  },

  singing(ctx, t, c, family, who) {
    // Holds a microphone and sings.
    notes(ctx, t, c, -72, 22);
    notes(ctx, t + 0.9, c, 72, 0);
    human(ctx, t, c, { shirt: c.tones.pink, hair: 'bob', mood: 'talk', right: [27, 12], left: [-64, 26 + wave(t, 1.6) * 12], head: () => cheeks(ctx, 25, 13, 5.5) }, who);
    line(ctx, [[31, 22], [17, -2]], 9, BEZEL);
    dot(ctx, 14, -8, 9.5, c.tones.gray);
    dot(ctx, 27, 12, 10, c.skin);
  },
});
