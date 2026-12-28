// People at work and in public life. Each can stand alone or talk in a dialogue.
// Same rules as motion.js.
import { contrast } from './look.js';
import { INK, WHITE, cheeks, human, oval, spectacles, star, withBright } from './motion-bright.js';
import { TAU, at, box, dot, during, faded, line, ring, shape, smooth, tick, wave, words } from './motion-parts.js';
import { curve, drop } from './motion-figure.js';

const STEEL = '#8A95A8';
const NAVY = '#34507E';
// White clothes would be lost on a light background.
const white = (c) => (contrast(WHITE, c.sky) >= 1.5 ? WHITE : '#C9D6E6');
const navy = (c) => (contrast(NAVY, c.sky) >= 1.5 ? NAVY : '#5F86C4');
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const hand = (ctx, c, [x, y]) => dot(ctx, x, y, 11, c.skin);

// A half circle on the head, with a peak at the front.
function cap(ctx, color, peak = INK) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -13, 38, Math.PI, 0);
  ctx.fill();
  box(ctx, -40, -18, 80, 9, 4, peak);
}
// The flat cap of a pilot or a sailor.
function peaked(ctx, color, badge) {
  shape(ctx, [[-46, -36], [-30, -56], [30, -56], [46, -36], [36, -24], [-36, -24]], color);
  box(ctx, -37, -28, 74, 9, 2, INK);
  oval(ctx, 0, -19, 30, 6, INK);
  star(ctx, 0, -40, 7, badge);
}
function helmet(ctx, color, edge) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -14, 39, Math.PI, 0);
  ctx.fill();
  box(ctx, -45, -19, 90, 9, 4, edge);
}
// A wide hat against the sun.
function sunhat(ctx, color, band) {
  oval(ctx, 0, -20, 58, 11, color);
  box(ctx, -29, -52, 58, 34, [22, 22, 4, 4], color);
  box(ctx, -29, -31, 58, 9, 0, band);
}
// The open front of a suit, with a shirt and a tie.
function suit(ctx, tie, k = '#F4F7FB') {
  shape(ctx, [[-18, 1], [18, 1], [0, 46]], k);
  shape(ctx, [[-5, 6], [5, 6], [7, 32], [0, 42], [-7, 32]], tie);
}
const bow = (ctx, color, y = 8) => { shape(ctx, [[-15, y - 8], [0, y], [-15, y + 8]], color); shape(ctx, [[15, y - 8], [0, y], [15, y + 8]], color); dot(ctx, 0, y, 4, color); };

export const JOBS = withBright({
  judge(ctx, t, c, family, act) {
    // Brings down a hammer behind a bench.
    const p = (t % 2.4) / 2.4;
    const down = act ? 0 : p < 0.5 ? 1 - smooth(p / 0.5) : smooth((p - 0.5) / 0.08);
    const h = [60, 22 + 24 * down];
    human(ctx, t, c, { act, shirt: c.front === WHITE || !c.light ? '#5A5570' : '#3A3548', hair: 'none', mood: 'flat', right: h, chest: () => { box(ctx, -15, 2, 13, 30, 2, WHITE); box(ctx, 2, 2, 13, 30, 2, WHITE); }, head: () => {
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) dot(ctx, s * (35 + (i > 1 ? 2 : 0)), -14 + i * 15, 9, '#DDE2EA');
      for (let i = 0; i < 6; i++) dot(ctx, -30 + i * 12, -30 - Math.sin((i / 5) * Math.PI) * 11, 12, '#EEF1F6');
    } });
    turned(ctx, ...h, -0.9 + 0.9 * down, () => { line(ctx, [[0, 0], [16, -28]], 7, c.brown); turned(ctx, 18, -32, 0.5, () => box(ctx, -20, -10, 40, 20, 4, '#A86F42')); });
    hand(ctx, c, h);
    box(ctx, -96, 74, 192, 24, 5, c.brown);
    box(ctx, 58, 66, 38, 9, 3, '#A86F42');
  },
  lawyer(ctx, t, c, family, act) {
    // Points out a line in a case file.
    const y = 34 + wave(t, 2.4) * 8;
    human(ctx, t, c, { act, shirt: navy(c), hair: 'parted', left: [-54, 56], right: [act ? 58 : -22, act ? 62 : y + 12], chest: () => suit(ctx, c.tones.red) });
    turned(ctx, -54, 46, -0.1, () => { box(ctx, -30, -36, 58, 76, 4, '#C9843F'); box(ctx, -25, -30, 48, 65, 2, WHITE); for (let i = 0; i < 5; i++) box(ctx, -18, -22 + i * 11, i % 2 ? 26 : 34, 4, 2, '#B4BDC8'); });
    hand(ctx, c, [-74, 66]);
    if (!act) hand(ctx, c, [-24, y + 12]);
  },
  pilot(ctx, t, c, family, act) {
    // Salutes while a plane passes.
    if (!act) { const x = -120 + ((t * 38) % 250); at(ctx, x, -80, 0.3, () => { shape(ctx, [[-50, -4], [-64, -34], [-46, -34], [-26, -4]], c.tones.red); box(ctx, -56, -12, 112, 24, 12, c.cloud); shape(ctx, [[0, 4], [-26, 40], [-8, 40], [24, 4]], c.tones.blue); }); }
    const up = act ? 0 : during(t % 4, 0.5, 3, 0.35);
    human(ctx, t, c, { act, shirt: white(c), hair: 'short', right: [58 - 24 * up, 62 - 116 * up], chest: () => { shape(ctx, [[-5, 4], [5, 4], [7, 40], [0, 50], [-7, 40]], INK); for (const s of [-1, 1]) { box(ctx, s * 34 - 11, 8, 22, 5, 1, c.tones.yellow); box(ctx, s * 34 - 11, 16, 22, 5, 1, c.tones.yellow); } shape(ctx, [[14, 34], [36, 30], [36, 36], [24, 40]], c.tones.yellow); }, head: () => peaked(ctx, navy(c), c.tones.yellow) });
  },
  reporter(ctx, t, c, family, act) {
    // Speaks into a microphone while a camera records.
    human(ctx, t, c, { act, shirt: c.tones.red, hair: 'bob', mood: 'talk', left: [-56, 60], right: [30, 26], chest: () => shape(ctx, [[-15, 1], [15, 1], [0, 26]], WHITE) });
    line(ctx, [[30, 36], [18, 6]], 9, INK);
    dot(ctx, 15, -2, 10, STEEL);
    box(ctx, 15, 11, 22, 14, 3, c.tones.blue);
    hand(ctx, c, [31, 32]);
    turned(ctx, -58, 56, 0.1, () => { box(ctx, -18, -24, 36, 46, 4, c.tones.yellow); box(ctx, -13, -18, 26, 34, 2, WHITE); for (let i = 0; i < 3; i++) box(ctx, -9, -12 + i * 9, 18, 3.5, 1, STEEL); });
    if (!act) { box(ctx, 58, -86, 34, 26, 5, STEEL); shape(ctx, [[58, -80], [44, -88], [44, -58], [58, -66]], STEEL); faded(ctx, 0.3 + 0.7 * Math.max(0, wave(t, 1)), () => dot(ctx, 82, -77, 5, c.tones.red)); }
  },
  dentist(ctx, t, c, family, act) {
    // Holds a mirror next to a shining tooth.
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'bun', left: act ? undefined : [-54, 32], right: [56, 36], chest: () => shape(ctx, [[-15, 1], [15, 1], [0, 22]], WHITE), head: () => { cheeks(ctx, 25, 13, 5); dot(ctx, 0, -33, 10, STEEL); dot(ctx, 0, -33, 6, WHITE); } });
    line(ctx, [[56, 40], [68, 2]], 5, STEEL);
    dot(ctx, 70, -8, 12, STEEL);
    dot(ctx, 70, -8, 8, '#BFE3FF');
    hand(ctx, c, [56, 36]);
    if (act) return;
    at(ctx, -64, 6, 0.9 + 0.04 * wave(t, 1.6), () => { ctx.fillStyle = white(c); ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(18, -34, 34, -22, 28, 4); ctx.bezierCurveTo(24, 22, 22, 36, 14, 36); ctx.bezierCurveTo(8, 36, 8, 16, 0, 16); ctx.bezierCurveTo(-8, 16, -8, 36, -14, 36); ctx.bezierCurveTo(-22, 36, -24, 22, -28, 4); ctx.bezierCurveTo(-34, -22, -18, -34, 0, -22); ctx.fill(); });
    faded(ctx, Math.max(0, wave(t, 1.4)), () => star(ctx, -40, -26, 10, c.tones.yellow, t));
  },
  mechanic(ctx, t, c, family, act) {
    // Turns a big wrench.
    const a = act ? 0 : wave(t, 1.6) * 0.35;
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'short', right: [58, 30], chest: () => { box(ctx, -26, 28, 52, 66, 6, navy(c)); for (const s of [-1, 1]) line(ctx, [[s * 24, 4], [s * 20, 32]], 9, navy(c)); box(ctx, -13, 42, 26, 18, 3, c.tones.blue); }, head: () => { cap(ctx, c.tones.red, '#B8322F'); faded(ctx, 0.5, () => oval(ctx, 20, 14, 7, 4, INK, 0.4)); } });
    turned(ctx, 58, 30, 0.25 + a, () => { line(ctx, [[0, 34], [0, -34]], 10, STEEL); curve(ctx, 0, -46, 12, -0.9, Math.PI + 0.9, 9, STEEL); });
    hand(ctx, c, [58, 30]);
  },
  waiter(ctx, t, c, family, act) {
    // Carries a hot dish on a tray.
    const y = -4 + wave(t, 2.2) * 3;
    human(ctx, t, c, { act, shirt: WHITE === c.sky ? '#C9D6E6' : white(c), hair: 'parted', right: [62, y + 10], left: [-34, 58], chest: () => { shape(ctx, [[-46, 20], [-14, 2], [0, 42], [14, 2], [46, 20], [46, 93], [-46, 93]], '#4A4458'); bow(ctx, c.tones.red); } });
    box(ctx, -48, 54, 26, 38, 3, c.tones.red);
    hand(ctx, c, [-34, 56]);
    hand(ctx, c, [62, y + 10]);
    box(ctx, 28, y - 6, 70, 8, 4, STEEL);
    ctx.fillStyle = c.tones.yellow;
    ctx.beginPath();
    ctx.arc(63, y - 7, 25, Math.PI, 0);
    ctx.fill();
    dot(ctx, 63, y - 34, 5, c.tones.orange);
    if (!act) for (let i = 0; i < 2; i++) { const p = (t / 1.8 + i / 2) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.7, () => dot(ctx, 56 + i * 14, y - 44 - p * 26, 4 + p * 4, c.cloud)); }
  },
  soldier(ctx, t, c, family, act) {
    // Stands straight and salutes.
    const up = act ? 0 : during(t % 4, 0.5, 3, 0.25);
    human(ctx, t, c, { act, shirt: '#6E8B4E', hair: 'short', mood: 'flat', right: [58 - 24 * up, 62 - 114 * up], chest: () => { for (const [x, y] of [[-28, 24], [16, 50], [-18, 70], [30, 80]]) oval(ctx, x, y, 11, 7, '#4F6B38', 0.4); box(ctx, -46, 78, 92, 9, 0, INK); for (let i = 0; i < 3; i++) box(ctx, 12 + i * 9, 26, 8, 7, 1, c.tones[['red', 'yellow', 'blue'][i]]); }, head: () => { helmet(ctx, '#6E8B4E', '#4F6B38'); for (const [x, y] of [[-18, -32], [12, -40]]) oval(ctx, x, y, 8, 5, '#4F6B38', 0.3); } });
  },
  driver(ctx, t, c, family, act) {
    // Holds a steering wheel and turns it.
    const a = wave(t, 3) * 0.35;
    const grip = (s) => [Math.cos(a) * s * 31, 58 + Math.sin(a) * s * 31];
    human(ctx, t, c, { act, shirt: c.tones.yellow, hair: 'short', left: grip(-1), right: grip(1), head: () => cap(ctx, c.tones.blue) });
    ring(ctx, 0, 58, 32, 9, INK);
    ring(ctx, 0, 58, 32, 5, STEEL);
    turned(ctx, 0, 58, a, () => { line(ctx, [[-30, 0], [30, 0]], 7, STEEL); line(ctx, [[0, 0], [0, 30]], 7, STEEL); });
    dot(ctx, 0, 58, 10, INK);
    for (const s of [-1, 1]) hand(ctx, c, grip(s));
  },
  courier(ctx, t, c, family, act) {
    // Brings a parcel and it gets a tick.
    const y = 46 + wave(t, 2) * 2;
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'short', left: [-32, y + 16], right: [32, y + 16], head: () => cap(ctx, c.tones.green, '#2E8B47') });
    box(ctx, -34, y - 14, 68, 50, 5, '#C68A5B');
    box(ctx, -7, y - 14, 14, 50, 0, '#F2D9B5');
    for (const s of [-1, 1]) hand(ctx, c, [s * 35, y + 16]);
    if (!act) at(ctx, 68, -30, during(t % 4, 1, 3.6, 0.3), () => { dot(ctx, 0, 0, 23, '#40B35A'); tick(ctx, 0, 0, 12, 7, WHITE); });
  },
  athlete(ctx, t, c, family, act) {
    // Lifts a gold cup.
    const up = act ? 0 : smooth((t % 4) / 0.7) * smooth((4 - (t % 4)) / 0.5);
    const h = [58, 40 - 88 * up];
    human(ctx, t, c, { act, shirt: c.tones.red, hair: 'spiky', mood: up > 0.5 ? 'laugh' : 'smile', right: h, chest: () => words(ctx, '7', 0, 68, 42, WHITE, family), head: () => box(ctx, -36, -22, 72, 10, 3, c.tones.yellow) });
    at(ctx, h[0], h[1] - 12, 0.9, () => { for (const s of [-1, 1]) curve(ctx, s * 17, -20, 9, 0, TAU, 5, '#E09A00'); shape(ctx, [[-19, -36], [19, -36], [11, -4], [-11, -4]], '#FFC72E'); box(ctx, -4, -6, 8, 12, 0, '#E09A00'); box(ctx, -13, 4, 26, 8, 2, '#E09A00'); });
    hand(ctx, c, h);
  },
  coach(ctx, t, c, family, act) {
    // Blows a whistle and points.
    const blow = act ? 0 : during(t % 3, 0.4, 1.6, 0.2);
    human(ctx, t, c, { act, shirt: c.tones.orange, hair: 'short', mood: 'smile', left: [-52, 56], right: blow > 0 ? [58 - 44 * blow, 60 - 74 * blow] : undefined, chest: () => { line(ctx, [[-16, 2], [0, 34], [16, 2]], 4, INK); if (!blow) box(ctx, -7, 32, 16, 11, 4, STEEL); }, head: () => cap(ctx, c.tones.blue) });
    if (blow > 0.8) { box(ctx, 0, -24, 22, 12, 4, STEEL); for (const a of [-0.6, 0, 0.6]) line(ctx, [[42 + Math.cos(a) * 6, -22 + Math.sin(a) * 16], [42 + Math.cos(a) * 24, -22 + Math.sin(a) * 38]], 5, c.tones.yellow); }
    box(ctx, -78, 32, 40, 54, 4, c.brown);
    box(ctx, -73, 39, 30, 42, 2, WHITE);
    for (let i = 0; i < 3; i++) box(ctx, -68, 46 + i * 11, 20, 4, 1, STEEL);
    hand(ctx, c, [-42, 62]);
  },
  tailor(ctx, t, c, family, act) {
    // Pulls a needle and thread through cloth.
    const p = act ? 0.3 : 0.5 + 0.5 * wave(t, 2);
    const h = [30 + 34 * p, 44 - 42 * p];
    human(ctx, t, c, { act, shirt: c.tones.purple, hair: 'bun', left: [-46, 60], right: h, chest: () => { for (const s of [-1, 1]) line(ctx, [[s * 15, 2], [s * 19, 62]], 8, c.tones.yellow); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) line(ctx, [[s * 16 - 3, 12 + i * 11], [s * 16 + 2, 12 + i * 11]], 2, INK); }, head: () => spectacles(ctx) });
    shape(ctx, [[-74, 58], [22, 52], [30, 96], [-82, 96]], c.tones.pink);
    for (let i = 0; i < 6; i++) line(ctx, [[-56 + i * 13, 68], [-50 + i * 13, 67]], 3.5, WHITE);
    line(ctx, [[22, 64], [(22 + h[0]) / 2 + 8, (64 + h[1]) / 2 + 8 * (1 - p)], [h[0] + 4, h[1] - 8]], 2.5, c.front);
    line(ctx, [[h[0] + 4, h[1] - 8], [h[0] + 14, h[1] - 24]], 3.5, STEEL);
    hand(ctx, c, h);
    hand(ctx, c, [-48, 62]);
  },
  barber(ctx, t, c, family, act) {
    // Snaps scissors and holds a comb.
    const open = 0.18 + 0.26 * Math.abs(wave(t, 0.9));
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'curly', left: [-58, 34], right: [58, 30], chest: () => { box(ctx, -28, 24, 56, 70, 6, c.pale); box(ctx, -15, 56, 30, 20, 3, c.brown); } });
    for (const s of [-1, 1]) turned(ctx, 66, -6, s * open, () => { line(ctx, [[0, 22], [0, -34]], 6, STEEL); ring(ctx, 0, 30, 8, 5, c.tones.red); });
    dot(ctx, 66, -6, 4, INK);
    hand(ctx, c, [58, 32]);
    box(ctx, -66, -26, 8, 56, 3, c.tones.orange);
    for (let i = 0; i < 9; i++) box(ctx, -80, -24 + i * 5.4, 16, 3, 1, c.tones.orange);
    hand(ctx, c, [-58, 34]);
  },
  photographer(ctx, t, c, family, act) {
    // Takes a photo with a flash.
    const loop = t % 3;
    const up = act ? 0 : during(loop, 0.3, 2.4, 0.3);
    const y = 44 - 72 * up;
    human(ctx, t, c, { act, shirt: c.tones.gray, hair: 'long', left: [-24, y + 8], right: [24, y + 8], chest: () => { line(ctx, [[-20, 2], [0, 40], [20, 2]], 5, c.tones.red); } });
    box(ctx, -14, y - 27, 28, 14, 4, INK);
    box(ctx, -33, y - 18, 66, 42, 8, '#3A3F4C');
    dot(ctx, 0, y + 3, 16, STEEL);
    dot(ctx, 0, y + 3, 11, '#5AA9E6');
    dot(ctx, -4, y - 1, 3.5, WHITE);
    for (const s of [-1, 1]) hand(ctx, c, [s * 33, y + 10]);
    const flash = act ? 0 : during(loop, 1.2, 1.5, 0.1);
    faded(ctx, flash, () => star(ctx, 22, y - 24, 28, '#FFF3B0', 0.3));
  },
  detective(ctx, t, c, family, act) {
    // Looks at footprints through a magnifier.
    const x = act ? 58 : 54 + wave(t, 3) * 8;
    const h = [x, 34];
    human(ctx, t, c, { act, shirt: '#B98A55', hair: 'short', mood: act ? 'smile' : 'think', right: h, chest: () => { shape(ctx, [[-22, 1], [22, 1], [0, 36]], WHITE); shape(ctx, [[-24, 0], [-4, 34], [-30, 30]], '#94693B'); shape(ctx, [[24, 0], [4, 34], [30, 30]], '#94693B'); box(ctx, -46, 62, 92, 9, 0, '#94693B'); }, head: () => sunhat(ctx, '#94693B', INK) });
    line(ctx, [h, [x + 10, 10]], 8, c.brown);
    faded(ctx, 0.45, () => dot(ctx, x + 16, -8, 19, '#BFE3FF'));
    ring(ctx, x + 16, -8, 19, 6, INK);
    ring(ctx, x + 16, -8, 19, 3.5, c.tones.yellow);
    hand(ctx, c, h);
    if (!act) for (let i = 0; i < 4; i++) faded(ctx, during(t % 5, 0.4 + i * 0.6, 4.8, 0.2), () => { oval(ctx, -88 + (i % 2) * 14, 84 - i * 28, 5, 9, c.front, 0.2); });
  },
  electrician(ctx, t, c, family, act) {
    // Joins two wires and a spark jumps.
    const near = act ? 0 : during(t % 2.6, 0.5, 2, 0.4);
    const [l, r] = [[-46 + 24 * near, 46], [46 - 24 * near, 46]];
    human(ctx, t, c, { act, shirt: c.tones.orange, hair: 'short', left: l, right: r, chest: () => { box(ctx, -46, 72, 92, 9, 0, c.brown); }, head: () => { helmet(ctx, c.tones.yellow, '#E09A00'); shape(ctx, [[5, -48], [-9, -31], [0, -31], [-4, -20], [10, -36], [1, -36]], INK); } });
    line(ctx, [[-96, 92], [-76, 60], l, [l[0] + 14, 40]], 6, c.tones.red);
    line(ctx, [[96, 92], [76, 60], r, [r[0] - 14, 40]], 6, c.tones.blue);
    hand(ctx, c, l);
    hand(ctx, c, r);
    if (near > 0.9) star(ctx, 0, 38, 13 + 5 * Math.abs(wave(t, 0.25)), c.tones.yellow, t * 5);
  },
  plumber(ctx, t, c, family, act) {
    // Stops a leaking pipe.
    const fixed = act || t % 4 > 2.2;
    const a = fixed ? 0 : wave(t, 0.8) * 0.3;
    if (!act) { line(ctx, [[82, -96], [82, 60]], 17, STEEL); box(ctx, 69, -26, 26, 14, 3, '#6B7688'); }
    human(ctx, t, c, { act, shirt: c.tones.red, hair: 'short', right: [54, 26], chest: () => { box(ctx, -26, 28, 52, 66, 6, c.tones.blue); for (const s of [-1, 1]) line(ctx, [[s * 24, 4], [s * 20, 32]], 9, c.tones.blue); for (const s of [-1, 1]) dot(ctx, s * 19, 35, 4, c.tones.yellow); }, head: () => cap(ctx, c.tones.red, '#B8322F') });
    turned(ctx, 54, 26, 0.6 + a, () => { line(ctx, [[0, 26], [0, -20]], 9, c.tones.orange); box(ctx, -13, -40, 9, 24, 2, STEEL); box(ctx, 4, -34, 9, 18, 2, STEEL); box(ctx, -13, -22, 26, 8, 2, STEEL); });
    hand(ctx, c, [54, 26]);
    if (act) return;
    if (!fixed) for (let i = 0; i < 3; i++) { const p = (t / 0.8 + i / 3) % 1; faded(ctx, 1 - p, () => drop(ctx, 72 - p * 8, -6 + p * 90, 5, c.tones.blue)); }
  },
  gardener(ctx, t, c, family, act) {
    // Holds a pot with a growing flower.
    const g = act ? 1 : smooth((t % 5) / 1.8) * smooth((5 - (t % 5)) / 0.4);
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'pigtails', left: [-58, 52], chest: () => box(ctx, -26, 30, 52, 64, 6, c.tones.orange), raise: act ? 0 : during(t % 5, 2, 4, 0.4), head: () => sunhat(ctx, '#F2D08A', c.tones.red) });
    line(ctx, [[-62, 46], [-62, 44 - 44 * g]], 5, '#3E9B57');
    oval(ctx, -52, 30 - 8 * g, 10 * g, 5 * g, '#3E9B57', -0.5);
    at(ctx, -62, 2, g, () => { for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; dot(ctx, Math.cos(a) * 11, Math.sin(a) * 11, 8, c.tones.pink); } dot(ctx, 0, 0, 8, c.tones.yellow); });
    shape(ctx, [[-84, 46], [-40, 46], [-46, 80], [-78, 80]], '#C96F12');
    hand(ctx, c, [-44, 62]);
  },
  fisherman(ctx, t, c, family, act) {
    // Lifts a fish on a line.
    const bite = act ? 0 : during(t % 4, 1.4, 3.6, 0.5);
    const h = [54, 38];
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'short', mood: bite > 0.5 ? 'laugh' : 'smile', right: h, chest: () => { for (const s of [-1, 1]) line(ctx, [[s * 24, 4], [s * 20, 40]], 9, c.tones.yellow); box(ctx, -28, 36, 56, 58, 6, c.tones.yellow); }, head: () => sunhat(ctx, c.tones.yellow, '#C96F12') });
    line(ctx, [[48, 54], [84, -80]], 5, c.brown);
    line(ctx, [[84, -80], [86, 60 - 54 * bite]], 2, c.front);
    hand(ctx, c, h);
    if (act) return;
    if (bite > 0.05) at(ctx, 86, 70 - 54 * bite, 0.8, () => turned(ctx, 0, 0, Math.PI / 2 + wave(t, 0.4) * 0.25, () => { oval(ctx, 12, 0, 18, 10, c.tones.orange); shape(ctx, [[26, 0], [40, -10], [40, 10]], c.tones.orange); dot(ctx, 3, -3, 2.5, INK); }));
    oval(ctx, 80, 90, 18, 6, c.tones.blue);
  },
  accountant(ctx, t, c, family, act) {
    // Adds up numbers next to a pile of papers.
    const press = (s) => 72 + 4 * Math.max(0, wave(t, 0.5, s * 0.25));
    human(ctx, t, c, { act, shirt: c.tones.gray, hair: 'parted', left: [-24, press(-1)], right: [24, press(1)], chest: () => suit(ctx, c.tones.green), head: () => spectacles(ctx) });
    box(ctx, -27, 48, 54, 46, 6, INK);
    box(ctx, -21, 53, 42, 12, 2, '#BFE8C8');
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) box(ctx, -21 + i * 11, 70 + r * 11, 8, 8, 2, Math.floor(t * 3) % 8 === r * 4 + i ? c.tones.yellow : '#B4BDC8');
    for (const s of [-1, 1]) hand(ctx, c, [s * 31, press(s)]);
    if (act) return;
    for (let i = 0; i < 5; i++) turned(ctx, 74, 88 - i * 8, ((i * 7) % 3 - 1) * 0.05, () => box(ctx, -20, -3, 40, 6, 1, i % 2 ? '#C2CAD6' : WHITE));
  },
  operator(ctx, t, c, family, act) {
    // Answers calls with a headset.
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'long', mood: t % 3 < 1.6 ? 'talk' : 'smile', chest: () => shape(ctx, [[-15, 1], [15, 1], [0, 26]], WHITE), head: () => { curve(ctx, 0, -2, 38, Math.PI * 1.08, Math.PI * 1.92, 6, INK); for (const s of [-1, 1]) box(ctx, s * 38 - 7, -10, 14, 23, 6, c.tones.red); line(ctx, [[-36, 12], [-28, 28], [-12, 26]], 4, INK); dot(ctx, -11, 25, 4.5, INK); } });
    if (act) return;
    for (let i = 0; i < 3; i++) faded(ctx, 0.15 + 0.85 * Math.max(0, wave(t, 1.2, -i * 0.17)), () => { curve(ctx, 46, -46, 16 + i * 12, -0.8, 0.5, 5, c.tones.green); });
  },
  patient(ctx, t, c, family, act) {
    // Has a bandage, an arm in a sling, and slowly gets better.
    const better = act ? false : t % 6 > 3.4;
    human(ctx, t, c, { act, shirt: '#9CC7E8', hair: 'short', mood: better ? 'smile' : 'sad', left: [-4, 50], raise: better ? 0.9 : 0, chest: () => { for (let i = 0; i < 4; i++) line(ctx, [[-28 + i * 19, 16], [-28 + i * 19, 90]], 3, '#C9E2F5'); }, head: () => { turned(ctx, 0, -20, -0.14, () => box(ctx, -37, -8, 74, 15, 4, WHITE)); box(ctx, 14, -29, 12, 12, 2, '#FFB3B3'); line(ctx, [[16, 22], [36, 34]], 5, WHITE); line(ctx, [[36, 34], [42, 37]], 6, c.tones.red); } });
    line(ctx, [[-26, 4], [14, 46]], 7, WHITE);
    shape(ctx, [[-44, 38], [14, 40], [10, 64], [-38, 66]], WHITE);
    hand(ctx, c, [14, 51]);
  },
  tourist(ctx, t, c, family, act) {
    // Reads a map with a big backpack.
    const y = 50 + wave(t, 2.4) * 2;
    human(ctx, t, c, { act, shirt: c.tones.orange, hair: 'bob', mood: act ? 'smile' : t % 5 < 2.4 ? 'think' : 'laugh', left: [-38, y + 4], right: [38, y + 4], behind: () => { box(ctx, -58, -10, 116, 90, 22, c.tones.green); box(ctx, -36, -32, 72, 20, 10, c.tones.red); }, chest: () => { for (const s of [-1, 1]) line(ctx, [[s * 28, 4], [s * 28, 60]], 9, '#2E8B47'); }, head: () => sunhat(ctx, '#F2D08A', c.tones.blue) });
    for (let i = 0; i < 4; i++) shape(ctx, [[-42 + i * 21, y - 20 + (i % 2) * 5], [-21 + i * 21, y - 15 - (i % 2) * 5], [-21 + i * 21, y + 33 - (i % 2) * 5], [-42 + i * 21, y + 28 + (i % 2) * 5]], i % 2 ? '#D7F0CF' : '#BDE5C0');
    ctx.setLineDash([1, 9]);
    line(ctx, [[-30, y + 18], [-8, y + 2], [10, y + 14], [28, y - 2]], 4.5, '#D9443F');
    ctx.setLineDash([]);
    dot(ctx, 28, y - 4, 5, '#D9443F');
    for (const s of [-1, 1]) hand(ctx, c, [s * 43, y + 6]);
  },
  sailor(ctx, t, c, family, act) {
    // Waves from a deck that rocks.
    ctx.save();
    if (!act) ctx.rotate(wave(t, 3.4) * 0.05);
    human(ctx, t, c, { act, shirt: white(c), hair: 'short', raise: act ? 0 : during(t % 4.4, 0.6, 3, 0.4), chest: () => { shape(ctx, [[-32, 0], [32, 0], [0, 40]], c.tones.blue); shape(ctx, [[-15, 0], [15, 0], [0, 20]], c.skin); shape(ctx, [[0, 34], [-9, 56], [9, 56]], c.tones.red); }, head: () => { box(ctx, -31, -50, 62, 16, [14, 14, 0, 0], white(c)); box(ctx, -38, -36, 76, 13, 4, c.tones.blue); } });
    ctx.restore();
    if (!act) shape(ctx, [...Array.from({ length: 21 }, (_, i) => [-98 + i * 9.8, 84 + Math.sin(i * 0.8 + t * 2.4) * 5]), [98, 100], [-98, 100]], c.tones.blue);
  },
  boxer(ctx, t, c, family, act) {
    // Throws punches.
    const a = act ? 0 : Math.max(0, wave(t, 1.3)) ** 3;
    const b = act ? 0 : Math.max(0, wave(t, 1.3, 0.5)) ** 3;
    const [l, r] = [[-34 - 34 * a, 18 - 34 * a], [34 + 34 * b, 18 - 34 * b]];
    human(ctx, t, c, { act, shirt: c.tones.yellow, hair: 'short', mood: act ? 'smile' : 'angry', left: l, right: r, head: () => { box(ctx, -37, -28, 74, 13, 4, c.tones.red); for (const s of [-1, 1]) box(ctx, s * 36 - 6, -22, 12, 34, 5, c.tones.red); } });
    for (const [h, s, p] of [[l, -1, a], [r, 1, b]]) { dot(ctx, h[0], h[1] - 4, 19, c.tones.red); dot(ctx, h[0] - s * 13, h[1] + 1, 9, '#C73A3A'); box(ctx, h[0] - 11, h[1] + 11, 22, 9, 3, WHITE); if (p > 0.75) star(ctx, h[0] + s * 16, h[1] - 25, 11, c.tones.orange); }
  },
  miner(ctx, t, c, family, act) {
    // Swings a pickaxe under a lamp.
    const p = (t % 1.7) / 1.7;
    const down = act ? 0.3 : p < 0.6 ? 1 - smooth(p / 0.6) : smooth((p - 0.6) / 0.1);
    const h = [56, 18 + 26 * down];
    human(ctx, t, c, { act, shirt: c.tones.orange, hair: 'short', right: h, chest: () => { for (const s of [-1, 1]) box(ctx, s * 24 - 5, 2, 10, 92, 0, '#E9F06B'); box(ctx, -46, 56, 92, 10, 0, '#E9F06B'); }, head: () => { helmet(ctx, c.tones.red, '#B8322F'); faded(ctx, 0.35, () => dot(ctx, 0, -36, 18 + wave(t, 1) * 2, '#FFF3B0')); dot(ctx, 0, -36, 9, '#FFF3B0'); } });
    turned(ctx, ...h, -0.5 + 0.95 * down, () => { line(ctx, [[0, 20], [0, -44]], 7, c.brown); ctx.strokeStyle = STEEL; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -8, 40, -Math.PI / 2 - 0.7, -Math.PI / 2 + 0.7); ctx.stroke(); });
    hand(ctx, c, h);
    if (act) return;
    shape(ctx, [[50, 98], [60, 76], [80, 68], [98, 80], [98, 98]], '#6B7688');
    faded(ctx, during(p, 0.68, 0.95, 0.08), () => { star(ctx, 76, 58, 9, c.tones.yellow); star(ctx, 92, 50, 6, c.tones.yellow); });
    star(ctx, 82, 84, 5, '#5BD6E8');
  },
  dancer(ctx, t, c, family, act) {
    // A Myanmar dancer with flowers in the hair and a silk scarf.
    const a = wave(t, 2.4);
    const [l, r] = act ? [[-58, 60], [58, 60]] : [[-66, 6 - 28 * a], [66, 6 + 28 * a]];
    human(ctx, t, c, { act, shirt: c.tones.pink, hair: 'bun', left: l, right: r, behind: () => { for (const [h, s] of [[l, -1], [r, 1]]) { ctx.strokeStyle = c.tones.yellow; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s * 30, 6); ctx.bezierCurveTo(s * 60, 60, h[0] + s * 18, h[1] + 50, h[0] + s * 8, h[1] + 58 + wave(t, 1.2) * 6); ctx.stroke(); } }, chest: () => { shape(ctx, [[-16, 1], [16, 1], [0, 20]], c.skin); for (let i = 0; i < 5; i++) dot(ctx, -16 + i * 8, 14 + (2 - Math.abs(i - 2)) * 5, 3.5, '#FFC72E'); box(ctx, -46, 66, 92, 28, [0, 0, 12, 12], c.tones.green); for (let i = 0; i < 7; i++) dot(ctx, -38 + i * 12.6, 80, 3.6, '#FFC72E'); }, head: () => { cheeks(ctx, 25, 13, 6); for (const [i, x] of [-22, -10, 2].entries()) dot(ctx, x, -45 - i * 3, 7, i % 2 ? c.tones.yellow : WHITE); for (const s of [-1, 1]) dot(ctx, s * 35, 14, 4, '#FFC72E'); } });
  },
  bride(ctx, t, c, family, act) {
    // Holds flowers under a veil.
    human(ctx, t, c, { act, shirt: white(c), hair: 'long', left: [-14, 56], right: [14, 56], behind: (y) => faded(ctx, 0.55, () => shape(ctx, [[-34, y - 34], [34, y - 34], [66 + wave(t, 3) * 3, 92], [-66 + wave(t, 3) * 3, 92]], c.light ? '#BFD0E4' : WHITE)), chest: () => { for (let i = 0; i < 5; i++) dot(ctx, -14 + i * 7, 8 + (2 - Math.abs(i - 2)) * 4, 3, '#FFC72E'); }, head: () => { cheeks(ctx, 25, 13, 6); for (let i = 0; i < 5; i++) dot(ctx, -24 + i * 12, -34 - Math.sin((i / 4) * Math.PI) * 6, 6, i % 2 ? c.tones.yellow : c.tones.pink); } });
    shape(ctx, [[-9, 60], [9, 60], [4, 88], [-4, 88]], '#3E9B57');
    [[-15, 48, 'pink'], [15, 48, 'pink'], [0, 40, 'red'], [-9, 58, 'yellow'], [9, 58, 'orange']].forEach(([x, y, n]) => dot(ctx, x, y + wave(t, 2.6), 10, c.tones[n]));
    for (const s of [-1, 1]) hand(ctx, c, [s * 13, 70]);
  },
  groom(ctx, t, c, family, act) {
    // Opens a small box with a ring.
    const p = act ? 0 : during(t % 4, 0.7, 3.4, 0.4);
    human(ctx, t, c, { act, shirt: '#5A5570', hair: 'parted', mood: p > 0.5 ? 'laugh' : 'smile', right: [58, 32], chest: () => { shape(ctx, [[-18, 1], [18, 1], [0, 44]], WHITE); bow(ctx, c.tones.red); for (const [x, n] of [[-28, 'pink'], [-33, 'red']]) dot(ctx, x, 26, 5, c.tones[n]); } });
    box(ctx, 42, 8, 36, 18, 4, c.tones.red);
    turned(ctx, 42, 10, -1.1 * p, () => box(ctx, 0, -13, 36, 14, 4, '#B8322F'));
    faded(ctx, p, () => { ring(ctx, 62, 2, 8, 4, '#FFC72E'); star(ctx, 62, -11, 7 + 2 * wave(t, 0.8), '#BFF3FF', t); });
    hand(ctx, c, [60, 32]);
  },
});
