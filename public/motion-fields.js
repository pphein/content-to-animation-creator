// Moving drawings for many fields: business, health, science, industry, farming,
// travel, shops, homes, nature, public life, sport and culture. Same rules as motion.js.
import { INK, WHITE, oval, puff, star, wheel, withBright } from './motion-bright.js';
import { TAU, arrow, at, box, clamp, cross, dot, during, faded, gear, line, ring, shape, smooth, tick, wave, words, chosen, fit } from './motion-parts.js';
import { curve, drop, heart } from './motion-figure.js';

const STEEL = '#8A95A8';
const PALE = '#DCE4EE';
const GLASS = '#BFE3FF';
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const clipped = (ctx, x, y, w, h, r, fn) => { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
const floor = (ctx, c, y = 88) => line(ctx, [[-94, y], [94, y]], 6, c.line);
// Lines on the ground that pass by, so a vehicle seems to move.
const road = (ctx, t, c, speed = 90) => { floor(ctx, c); for (let i = 0; i < 5; i++) { const x = 94 - ((t * speed + i * 46) % 230); if (x > -88 && x < 80) line(ctx, [[x, 97], [x + 13, 97]], 4, c.line); } };
const paper = (ctx, x, y, w, h) => { box(ctx, x - 3, y - 3, w + 6, h + 6, 9, STEEL); box(ctx, x, y, w, h, 7, WHITE); };
const coin = (ctx, x, y, r, c, family) => { dot(ctx, x, y, r, '#C98A00'); dot(ctx, x, y, r * 0.84, '#FFD43B'); words(ctx, '$', x, y + r * 0.42, r * 1.25, '#8A5A00', family); };
const redCross = (ctx, x, y, r, color) => { box(ctx, x - r, y - r * 0.33, r * 2, r * 0.66, 2, color); box(ctx, x - r * 0.33, y - r, r * 0.66, r * 2, 2, color); };

const BUSINESS = withBright({
  bank(ctx, t, c, family) {
    // Coins fall into a bank.
    const p = (t % 2) / 2;
    if (p < 0.7) coin(ctx, wave(t, 2) * 4, -100 + 62 * (p / 0.7) ** 2 + 12, 13, c, family);
    shape(ctx, [[-88, -22], [0, -72], [88, -22]], c.tones.yellow);
    dot(ctx, 0, -40, 14, WHITE);
    words(ctx, '$', 0, -32, 23, INK, family);
    box(ctx, -84, -22, 168, 12, 3, c.tones.orange);
    for (let i = 0; i < 4; i++) box(ctx, -72 + i * 40, -8, 24, 66, 4, c.cloud);
    box(ctx, -84, 60, 168, 12, 3, c.tones.orange);
    box(ctx, -94, 74, 188, 14, 4, c.tones.yellow);
  },
  stocks(ctx, t, c, family) {
    // Candles rise and fall, and end higher.
    const own = chosen()?.list;
    const [least, most] = own ? [Math.min(...own), Math.max(...own)] : [];
    const at0 = own && ((v) => 66 - ((v - least) / (most - least || 1)) * 128);
    const up = own ? own.slice(1).map((v, i) => [Math.min(at0(v), at0(own[i])), Math.max(4, Math.abs(at0(v) - at0(own[i]))), v >= own[i] ? 1 : 0]) : [[50, 24, 1], [36, 30, 1], [44, 22, 0], [20, 34, 1], [2, 28, 1], [14, 20, 0], [-28, 44, 1], [-54, 36, 1]];
    const loop = t % 7;
    line(ctx, [[-92, -88], [-92, 86], [94, 86]], 6, c.line);
    up.forEach(([y, h, good], i) => {
      const p = smooth((loop - i * 0.45) / 0.4) * smooth((7 - loop) / 0.4);
      const color = good ? c.tones.green : c.tones.red;
      const x = -74 + i * 21.5;
      faded(ctx, p, () => { line(ctx, [[x + 6, y - 14], [x + 6, y + h + 14]], 4, color); box(ctx, x - 1, y + h * (1 - p), 14, h * p, 3, color); });
    });
    const q = during(loop, 4, 6.8, 0.4);
    if (own) { faded(ctx, q, () => fit(ctx, `${own.at(-1) >= own[0] ? '+' : '−'}${Math.round(Math.abs(own.at(-1) / (own[0] || 1) - 1) * 100)}%`, 52, own.at(-1) >= own[0] ? 74 : -66, 28, 80, own.at(-1) >= own[0] ? c.tones.green : c.tones.red, family)); return; }
    faded(ctx, q, () => { line(ctx, [[-66, 16], [-10, -10], [36, -56], [62, -84]], 6, c.tones.blue); arrow(ctx, 66, -88, -0.85, 18, 6, c.tones.blue); });
  },
  savings(ctx, t, c, family) {
    // A coin goes into a piggy bank, and it jumps a little.
    const p = (t % 1.8) / 1.8;
    const hop = during(p, 0.55, 0.85, 0.12) * 5;
    if (p < 0.55) coin(ctx, 0, -98 + 74 * (p / 0.55) ** 2 + 8, 15, c, family);
    at(ctx, 0, -hop, 1, () => {
      for (const x of [-38, -14, 22, 44]) box(ctx, x - 9, 58, 18, 30, 6, '#E0709A');
      curve(ctx, -76, 18, 11, 0.6, 5, 6, '#E0709A');
      oval(ctx, 0, 22, 70, 50, c.tones.pink);
      shape(ctx, [[30, -26], [58, -42], [58, -10]], '#E0709A');
      oval(ctx, 74, 28, 15, 19, '#E0709A');
      for (const s of [-1, 1]) dot(ctx, 74 + s * 5, 28, 3, INK);
      dot(ctx, 48, 8, 5.5, INK);
      box(ctx, -20, -25, 40, 7, 3, INK);
      curve(ctx, 56, 42, 9, 0.4, Math.PI - 0.6, 4, INK);
    });
    floor(ctx, c, 92);
  },
  contract(ctx, t, c) {
    // A pen signs at the end of a page, and it is approved.
    const loop = t % 5;
    const p = clamp((loop - 0.6) / 1.8);
    paper(ctx, -62, -88, 124, 176);
    box(ctx, -44, -72, 60, 9, 4, c.tones.blue);
    for (let i = 0; i < 6; i++) box(ctx, -44, -50 + i * 15, i % 3 === 2 ? 58 : 88, 6, 3, '#C2CAD6');
    line(ctx, [[-44, 70], [30, 70]], 3, STEEL);
    const spot = (u) => [-42 + u * 66, 56 + Math.sin(u * 22) * 9 * (1 - u * 0.4)];
    const pts = [];
    for (let u = 0; u <= p; u += 0.02) pts.push(spot(u));
    if (pts.length > 1) line(ctx, pts, 4, '#1F4FBF');
    const [x, y] = spot(p);
    faded(ctx, 1 - smooth((loop - 2.5) / 0.3), () => { line(ctx, [[x + 9, y - 14], [x + 38, y - 60]], 13, c.tones.orange); shape(ctx, [[x, y], [x + 4, y - 18], [x + 15, y - 11]], INK); });
    const s = smooth((loop - 2.8) / 0.25) * smooth((5 - loop) / 0.3);
    at(ctx, 48, 46, s * (1.35 - 0.35 * smooth((loop - 2.9) / 0.3)), () => { dot(ctx, 0, 0, 29, c.tones.green); tick(ctx, 0, 0, 16, 8, WHITE); });
  },
  invoice(ctx, t, c, family) {
    // A receipt comes out of a printer.
    const p = smooth((t % 4.5) / 2.4) * smooth((4.5 - (t % 4.5)) / 0.4);
    clipped(ctx, -60, -46, 120, 146, 0, () => at(ctx, 0, -142 + 142 * p, 1, () => {
      box(ctx, -46, -50, 92, 126, 0, WHITE);
      shape(ctx, [[-46, 75], ...Array.from({ length: 9 }, (_, i) => [-46 + i * 11.5, i % 2 ? 86 : 75])], WHITE);
      for (let i = 0; i < 4; i++) { box(ctx, -36, -32 + i * 17, 34 + (i % 2) * 8, 6, 3, '#C2CAD6'); box(ctx, 18, -32 + i * 17, 18, 6, 3, STEEL); }
      line(ctx, [[-36, 38], [36, 38]], 3, INK);
      words(ctx, '$ 95', 12, 63, 23, c.light ? c.tones.green : '#2E9E4F', family);
    }));
    box(ctx, -80, -90, 160, 46, 12, c.tones.blue);
    box(ctx, -58, -54, 116, 9, 4, INK);
    for (const [i, n] of ['green', 'yellow'].entries()) dot(ctx, 46 + i * 16, -74, 5, i === Math.floor(t * 3) % 2 ? c.tones[n] : PALE);
  },
  funnel(ctx, t, c, family) {
    // Many go in, a few come out.
    for (let i = 0; i < 12; i++) {
      const p = (t / 3 + i / 12) % 1;
      const keep = i % 4 === 0;
      const x0 = -60 + ((i * 47) % 120);
      if (p < 0.6) faded(ctx, keep ? 1 : smooth((0.55 - p) / 0.2), () => dot(ctx, x0 * (1 - p * 1.35), -96 + p * 180, 8, keep ? c.tones.green : c.tones.blue));
      else if (keep) dot(ctx, 0, 12 + ((p - 0.6) / 0.4) * 78, 9, c.tones.green);
    }
    ['blue', 'purple', 'pink'].forEach((n, i) => faded(ctx, 0.72, () => shape(ctx, [[-84 + i * 24, -58 + i * 30], [84 - i * 24, -58 + i * 30], [64 - i * 24, -32 + i * 30], [-64 + i * 24, -32 + i * 30]], c.tones[n])));
    faded(ctx, 0.72, () => box(ctx, -13, 34, 26, 24, 3, c.tones.orange));
    chosen()?.list.forEach((text, i) => fit(ctx, text, 0, -38 + i * 30, 21, 132 - i * 42, WHITE, family));
  },
  target(ctx, t, c) {
    // An arrow hits the middle.
    const loop = t % 3;
    const p = clamp((loop - 0.5) / 0.35);
    const shake = p >= 1 ? wave(loop, 0.12) * 5 * smooth((1.3 - loop) / 0.45) : 0;
    [[78, 'red'], [60, null], [42, 'red'], [24, null], [11, 'red']].forEach(([r, n]) => dot(ctx, -8, 10, r, n ? c.tones[n] : WHITE));
    faded(ctx, smooth((loop - 0.35) / 0.15) * smooth((3 - loop) / 0.25), () => turned(ctx, -8 + (1 - p) * 110, 10 - (1 - p) * 110, -Math.PI / 4 + shake * 0.02, () => {
      line(ctx, [[0, 0], [84, 0]], 7, c.brown);
      for (const s of [-1, 1]) shape(ctx, [[62, 0], [78, s * 15], [98, s * 15], [84, 0]], c.tones.blue);
      shape(ctx, [[-4, 0], [13, -8], [13, 8]], INK);
    }));
  },
});

const HEALTH = withBright({
  heartbeat(ctx, t, c, family) {
    // A heart beats and draws its line.
    const { bpm } = chosen() ?? {};
    if (bpm) t = (t * bpm) / 60;
    const beat = Math.max(0, wave(t, 1)) ** 4;
    if (bpm) fit(ctx, `${bpm} bpm`, 0, 94, 28, 180, c.front, family);
    heart(ctx, 0, -8, 150 * (1 + 0.1 * beat), c.tones.red);
    const y = (x) => { const u = ((x + 94) % 94) / 94; return u < 0.35 ? 0 : u < 0.42 ? -14 : u < 0.5 ? 18 : u < 0.58 ? -48 : u < 0.66 ? 28 : u < 0.74 ? -8 : 0; };
    const head = -94 + ((t / 2) % 1) * 188;
    const pts = Array.from({ length: 95 }, (_, i) => -94 + i * 2).filter((x) => x <= head).map((x) => [x, 4 + y(x)]);
    line(ctx, [[-94, 4], [94, 4]], 3, c.line);
    if (pts.length > 1) line(ctx, pts, 7, WHITE);
    dot(ctx, head, 4 + y(head), 8, c.tones.yellow);
  },
  medicine(ctx, t, c) {
    // Pills fall out of a bottle.
    turned(ctx, -26, -26, 0.5 + wave(t, 1.6) * 0.06, () => {
      box(ctx, -34, -52, 68, 96, 14, c.tones.orange);
      box(ctx, -34, -26, 68, 42, 0, WHITE);
      redCross(ctx, 0, -5, 14, c.tones.red);
      box(ctx, -28, 44, 56, 12, 4, '#C96F12');
    });
    for (let i = 0; i < 4; i++) {
      const p = (t / 1.8 + i / 4) % 1;
      faded(ctx, smooth(p / 0.1) * smooth((1 - p) / 0.15), () => turned(ctx, -46 + p * 44 + i * 5, 26 + p * p * 60, p * 5 + i, () => { box(ctx, -14, -7, 14, 14, [7, 0, 0, 7], c.tones.red); box(ctx, 0, -7, 14, 14, [0, 7, 7, 0], PALE); }));
    }
    for (const [x, a, n] of [[44, 0.3, 'blue'], [70, -0.4, 'green'], [22, 0.1, 'purple']]) turned(ctx, x, 80, a, () => { box(ctx, -15, -8, 15, 16, [8, 0, 0, 8], c.tones[n]); box(ctx, 0, -8, 15, 16, [0, 8, 8, 0], PALE); });
    floor(ctx, c, 94);
  },
  syringe(ctx, t, c) {
    // The plunger is pushed and a drop falls.
    const p = smooth((t % 3) / 1.6) * smooth((3 - (t % 3)) / 0.5);
    turned(ctx, 0, 0, Math.PI / 4, () => {
      line(ctx, [[46, 0], [88, 0]], 4, STEEL);
      box(ctx, -46, -19, 92, 38, 6, GLASS);
      box(ctx, -40 + 56 * p, -13, 80 - 56 * p, 26, 3, c.tones.green);
      for (let i = 0; i < 5; i++) line(ctx, [[-26 + i * 15, -18], [-26 + i * 15, -7]], 3, INK);
      box(ctx, -98 + 50 * p, -5, 58, 10, 3, STEEL);
      box(ctx, -104 + 50 * p, -20, 11, 40, 4, c.front);
      box(ctx, -53, -27, 9, 54, 4, STEEL);
      box(ctx, 44, -8, 12, 16, 3, STEEL);
    });
    const q = clamp((t % 3) - 1.3);
    if (q > 0 && q < 1) faded(ctx, 1 - q, () => drop(ctx, 66, 72 + q * 24, 6, c.tones.green));
  },
  hospital(ctx, t, c) {
    // Lights go on in a hospital.
    box(ctx, -80, -34, 160, 122, 8, c.cloud);
    box(ctx, -40, -80, 80, 168, 8, WHITE);
    redCross(ctx, 0, -50, 20 + Math.max(0, wave(t, 1.6)) * 2.5, c.tones.red);
    for (const [i, [x, y]] of [[-68, -18], [-68, 14], [-68, 46], [50, -18], [50, 14], [50, 46], [-26, -14], [8, -14], [-26, 18], [8, 18]].entries()) box(ctx, x, y, 18, 20, 3, Math.floor(t * 1.2 + i * 1.7) % 4 ? '#5AA9E6' : c.tones.yellow);
    box(ctx, -17, 50, 34, 38, [6, 6, 0, 0], '#3D7EB8');
    line(ctx, [[0, 54], [0, 88]], 3, WHITE);
    floor(ctx, c);
  },
  ambulance(ctx, t, c) {
    // Hurries with its light on.
    const y = wave(t, 0.4) * 1.5;
    const on = Math.floor(t * 4) % 2;
    faded(ctx, 0.35, () => dot(ctx, 14, -58, 27, on ? c.tones.red : c.tones.blue));
    box(ctx, 2, -62 + y, 24, 15, 5, on ? c.tones.red : c.tones.blue);
    shape(ctx, [[36, -34 + y], [70, -34 + y], [90, 10 + y], [90, 58 + y], [36, 58 + y]], PALE);
    shape(ctx, [[48, -22 + y], [65, -22 + y], [79, 10 + y], [48, 10 + y]], '#5AA9E6');
    box(ctx, -90, -48 + y, 130, 106, 10, WHITE);
    box(ctx, -90, 24 + y, 180, 12, 0, c.tones.red);
    redCross(ctx, -28, -12 + y, 21, c.tones.red);
    for (const x of [-52, 52]) wheel(ctx, x, 68, 20, t * 7, c);
    road(ctx, t, c, 130);
  },
  dna(ctx, t, c) {
    // A double helix turns.
    const side = (y, s) => Math.sin(y / 27 + t * 1.6 + s * Math.PI) * 44;
    for (let y = -84; y <= 84; y += 14) {
      const [a, b] = [side(y, 0), side(y, 1)];
      const k = Math.round((y + 84) / 14);
      line(ctx, [[a, y], [(a + b) / 2, y]], 6, c.tones[['red', 'green'][k % 2]]);
      line(ctx, [[(a + b) / 2, y], [b, y]], 6, c.tones[['yellow', 'blue'][k % 2]]);
    }
    for (const s of [0, 1]) line(ctx, Array.from({ length: 60 }, (_, i) => [side(-92 + i * 3.12, s), -92 + i * 3.12]), 10, s ? c.tones.purple : c.tones.pink);
  },
  lungs(ctx, t, c) {
    // Breathe in and out.
    const p = 0.5 + 0.5 * wave(t, 3.6);
    line(ctx, [[0, -88], [0, -36]], 15, c.cloud);
    for (const s of [-1, 1]) {
      line(ctx, [[0, -38], [s * 26, -12]], 11, c.cloud);
      at(ctx, s * 12, 12, 0.94 + 0.12 * p, () => {
        ctx.fillStyle = c.tones.pink;
        ctx.beginPath();
        ctx.moveTo(s * 6, -30);
        ctx.bezierCurveTo(s * 26, -78, s * 76, -14, s * 74, 46);
        ctx.bezierCurveTo(s * 72, 82, s * 40, 62, s * 10, 54);
        ctx.closePath();
        ctx.fill();
        line(ctx, [[s * 14, -16], [s * 34, 8], [s * 52, 34]], 5, '#C94F7C');
        line(ctx, [[s * 34, 8], [s * 26, 36]], 5, '#C94F7C');
      });
    }
    for (let i = 0; i < 3; i++) { const q = (t / 1.8 + i / 3) % 1; const inward = t % 3.6 < 0.9 || t % 3.6 > 2.7; faded(ctx, Math.sin(q * Math.PI) * 0.9, () => dot(ctx, 24 + i * 9, inward ? -98 + q * 30 : -68 - q * 30, 5, c.tones.blue)); }
  },
  virus(ctx, t, c) {
    // A germ wobbles, and small ones float around it.
    const germ = (x, y, r, turn, color) => turned(ctx, x, y, turn, () => {
      for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10; line(ctx, [[0, 0], [Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35]], r * 0.13, color); dot(ctx, Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4, r * 0.15, color); }
      dot(ctx, 0, 0, r, color);
    });
    germ(0, 2, 48 + wave(t, 1.4) * 2, wave(t, 5) * 0.4, c.tones.green);
    for (const s of [-1, 1]) { dot(ctx, s * 17, -6, 7, INK); line(ctx, [[s * 8, -22], [s * 27, -28]], 5, INK); }
    curve(ctx, 0, 32, 14, Math.PI + 0.4, TAU - 0.4, 5, INK);
    [[-76, -66, 'purple'], [78, -58, 'orange'], [74, 72, 'purple'], [-78, 70, 'orange']].forEach(([x, y, n], i) => germ(x + wave(t, 3, i * 0.2) * 5, y + wave(t, 2.4, i * 0.3) * 6, 10, t + i, c.tones[n]));
  },
  tooth(ctx, t, c) {
    // A tooth is brushed until it shines.
    const loop = t % 4;
    ctx.fillStyle = c.light ? '#D9E6F2' : WHITE;
    ctx.beginPath();
    ctx.moveTo(0, -46);
    ctx.bezierCurveTo(34, -72, 74, -50, 62, 4);
    ctx.bezierCurveTo(54, 40, 50, 86, 34, 86);
    ctx.bezierCurveTo(18, 86, 22, 38, 0, 38);
    ctx.bezierCurveTo(-22, 38, -18, 86, -34, 86);
    ctx.bezierCurveTo(-50, 86, -54, 40, -62, 4);
    ctx.bezierCurveTo(-74, -50, -34, -72, 0, -46);
    ctx.fill();
    for (const s of [-1, 1]) dot(ctx, s * 18, -4, 5.5, INK);
    curve(ctx, 0, 6, 13, 0.4, Math.PI - 0.4, 4.5, INK);
    const x = wave(t, 0.7) * 20;
    faded(ctx, during(loop, 0.1, 2.4, 0.3), () => {
      box(ctx, -26 + x, -66, 52, 14, 3, PALE);
      box(ctx, -30 + x, -80, 128, 15, 7, c.tones.blue);
      for (let i = 0; i < 4; i++) dot(ctx, -34 + i * 22 + x * 0.4, -48 + (i % 2) * 7, 8, GLASS);
    });
    for (const [a, b, r] of [[62, -58, 13], [-68, -40, 10], [70, 40, 9]]) faded(ctx, during(loop, 2.4, 3.9, 0.3), () => star(ctx, a, b, r * (1 + 0.2 * wave(t, 0.8, a)), c.tones.yellow, t));
  },
});

const SCIENCE = withBright({
  atom(ctx, t, c) {
    // Electrons run around a nucleus.
    for (const [i, n] of ['blue', 'green', 'pink'].entries()) turned(ctx, 0, 0, (i * Math.PI) / 3, () => {
      ctx.strokeStyle = c.tones[n];
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 90, 32, 0, 0, TAU);
      ctx.stroke();
      const a = t * 2.4 + i * 2.1;
      dot(ctx, Math.cos(a) * 90, Math.sin(a) * 32, 9, c.tones[n]);
    });
    for (const [x, y, n] of [[-8, -6, 'red'], [8, -5, 'orange'], [0, 9, 'red'], [-3, 1, 'orange']]) dot(ctx, x, y, 12, c.tones[n]);
  },
  magnet(ctx, t, c) {
    // Pulls steel balls.
    const loop = t % 3.2;
    const p = smooth((loop - 0.4) / 0.9) ** 2;
    ctx.lineCap = 'butt';
    for (const [n, from, to] of [['red', Math.PI, Math.PI * 1.5], ['blue', Math.PI * 1.5, TAU]]) { ctx.strokeStyle = c.tones[n]; ctx.lineWidth = 32; ctx.beginPath(); ctx.arc(0, -36, 44, from, to); ctx.stroke(); }
    for (const [s, n] of [[-1, 'red'], [1, 'blue']]) { box(ctx, s * 44 - 16, -37, 32, 34, 0, c.tones[n]); box(ctx, s * 44 - 16, -4, 32, 18, 2, PALE); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) faded(ctx, 0.25 + 0.6 * Math.max(0, wave(t, 0.9, -i * 0.2)), () => curve(ctx, s * 44, 18, 12 + i * 10, 0.6, Math.PI - 0.6, 4, c.tones.yellow));
    [[-60, 0], [-32, 6], [32, 4], [60, 0]].forEach(([x, d], i) => { const to = [x > 0 ? 36 + (i % 2) * 17 : -53 + i * 17, 24]; dot(ctx, x + (to[0] - x) * p, 80 + d * 0.5 + (to[1] - 80) * p, 9.5, STEEL); });
    floor(ctx, c, 95);
  },
  planets(ctx, t, c) {
    // Planets circle the sun.
    for (const [r, n, size, speed] of [[42, 'gray', 6, 1.9], [62, 'blue', 9, 1.2], [84, 'orange', 11, 0.75]]) {
      ring(ctx, 0, 0, r, 2.5, c.line);
      const a = t * speed + r;
      const [x, y] = [Math.cos(a) * r, Math.sin(a) * r];
      dot(ctx, x, y, size, c.tones[n]);
      if (n === 'blue') dot(ctx, x - 2, y - 2, 4, c.tones.green);
      if (n === 'orange') turned(ctx, x, y, -0.4, () => line(ctx, [[-18, 0], [18, 0]], 3.5, c.tones.yellow));
    }
    faded(ctx, 0.3, () => dot(ctx, 0, 0, 29 + wave(t, 2) * 2, c.tones.yellow));
    dot(ctx, 0, 0, 22, c.tones.yellow);
  },
  volcano(ctx, t, c) {
    // Lava shoots out and runs down.
    for (let i = 0; i < 9; i++) { const p = (t / 1.5 + i / 9) % 1; const v = ((i * 37) % 60) - 30; faded(ctx, smooth((1 - p) / 0.3), () => dot(ctx, v * p * 1.7, -30 - 118 * p * (1 - p) * 1.9 + p * 46 - 10, 7 - p * 3, c.tones[i % 2 ? 'red' : 'orange'])); }
    for (let i = 0; i < 3; i++) { const p = (t / 3.2 + i / 3) % 1; faded(ctx, 0.6 * Math.sin(p * Math.PI), () => puff(ctx, 14 + p * 36, -46 - p * 40, 0.3 + p * 0.3, c.tones.gray)); }
    shape(ctx, [[-94, 88], [-26, -34], [26, -34], [94, 88]], c.brown);
    shape(ctx, [[-26, -34], [26, -34], [31, -24], [18, -6 + wave(t, 2) * 4], [8, 32 + wave(t, 2.4) * 8], [-2, -4], [-12, 12 + wave(t, 1.8) * 6], [-31, -24]], c.tones.orange);
    oval(ctx, 0, -34, 26, 7, c.tones.red);
  },
  microscope(ctx, t, c) {
    // Shows small cells in a big circle.
    ctx.strokeStyle = c.front;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-46, 18, 50, -1.2, 1.35);
    ctx.stroke();
    turned(ctx, -46, -26, -0.35, () => { box(ctx, -13, -56, 26, 78, 7, c.tones.blue); box(ctx, -9, -72, 18, 19, 4, STEEL); box(ctx, -8, 20, 16, 18, 3, STEEL); });
    box(ctx, -82, 36, 62, 9, 4, STEEL);
    box(ctx, -92, 74, 100, 14, 6, c.front);
    dot(ctx, 52, -14, 45, STEEL);
    ctx.save();
    ctx.beginPath();
    ctx.arc(52, -14, 39, 0, TAU);
    ctx.clip();
    dot(ctx, 52, -14, 40, '#EAF6E6');
    [[34, -32, 'green'], [70, -26, 'purple'], [52, 8, 'pink'], [28, 4, 'blue']].forEach(([x, y, n], i) => { const [a, b] = [x + wave(t, 3, i * 0.2) * 5, y + wave(t, 2.6, i * 0.3) * 5]; oval(ctx, a, b, 13 + wave(t, 1.7, i * 0.25) * 1.5, 11, c.tones[n]); dot(ctx, a, b, 4, INK); });
    ctx.restore();
  },
  earth(ctx, t, c) {
    // The world turns, with the moon around it.
    const a = t * 0.9;
    const moon = () => dot(ctx, Math.cos(a) * 90, Math.sin(a) * 24, 9, c.tones.gray);
    if (Math.sin(a) < 0) moon();
    dot(ctx, 0, 0, 66, '#3D97E8');
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 66, 0, TAU);
    ctx.clip();
    const shift = (t * 26) % 220;
    for (const k of [-220, 0]) for (const [x, y, rx, ry, r] of [[-20, -30, 32, 18, 0.3], [6, 10, 17, 32, 0.2], [82, -22, 40, 24, -0.2], [104, 30, 18, 14, 0.4], [160, 6, 22, 30, 0]]) oval(ctx, x + k + shift, y, rx, ry, '#5CC46F', r);
    oval(ctx, 0, -66, 40, 10, WHITE);
    oval(ctx, 0, 66, 34, 9, WHITE);
    faded(ctx, 0.16, () => dot(ctx, 34, 24, 74, INK));
    ctx.restore();
    if (Math.sin(a) >= 0) moon();
  },
  telescope(ctx, t, c) {
    // Follows a star at night.
    const turn = -0.62 + wave(t, 6) * 0.12;
    [[-70, -72, 7], [-30, -88, 5], [84, -20, 6], [10, -66, 5], [-84, -20, 5]].forEach(([x, y, r], i) => faded(ctx, 0.4 + 0.6 * Math.max(0, wave(t, 2, i * 0.23)), () => star(ctx, x, y, r, c.tones.yellow)));
    star(ctx, 74, -74, 14 + wave(t, 1) * 1.5, c.tones.yellow, t * 0.5);
    for (const x of [-46, 0, 40]) line(ctx, [[-4, 22], [x - 2, 88]], 8, c.brown);
    turned(ctx, -4, 18, turn, () => { box(ctx, -66, -11, 50, 22, 4, c.tones.purple); box(ctx, -20, -15, 54, 30, 4, c.tones.blue); box(ctx, 30, -20, 34, 40, 5, c.tones.purple); box(ctx, 62, -21, 7, 42, 3, GLASS); box(ctx, -76, -7, 12, 14, 3, STEEL); });
    dot(ctx, -4, 22, 9, STEEL);
  },
  circuit(ctx, t, c) {
    // A switch closes and a bulb lights up.
    const on = smooth(((t % 4) - 1) / 0.25) * smooth((3.7 - (t % 4)) / 0.25);
    line(ctx, [[-24, 66], [-78, 66], [-78, -10], [-78, -50], [-32, -50]], 6, c.front);
    line(ctx, [[24, 66], [78, 66], [78, -50], [32, -50]], 6, c.front);
    faded(ctx, on * 0.35, () => dot(ctx, 0, -54, 44, c.tones.yellow));
    dot(ctx, 0, -58, 27, on > 0.5 ? c.tones.yellow : PALE);
    line(ctx, [[-9, -38], [-9, -58], [0, -50], [9, -58], [9, -38]], 3.5, INK);
    box(ctx, -13, -36, 26, 16, 4, STEEL);
    line(ctx, [[-32, -50], [-13, -30]], 6, c.front);
    line(ctx, [[32, -50], [13, -30]], 6, c.front);
    box(ctx, -88, -6, 20, 34, 0, c.sky);
    turned(ctx, -78, 28, -0.75 * (1 - on), () => line(ctx, [[0, 0], [0, -34]], 7, c.tones.orange));
    dot(ctx, -78, 28, 6, c.tones.orange);
    dot(ctx, -78, -8, 6, c.tones.orange);
    box(ctx, -28, 50, 56, 32, 5, c.tones.green);
    box(ctx, 12, 50, 16, 32, 4, c.tones.red);
    if (on > 0.5) for (let i = 0; i < 4; i++) { const u = ((t / 2 + i / 4) % 1) * 116; dot(ctx, 78, 66 - u, 5, c.tones.yellow); }
  },
  gravity(ctx, t, c) {
    // An apple falls from a tree and bounces.
    const loop = t % 3;
    const p = clamp((loop - 0.8) / 0.55);
    const hop = Math.abs(Math.sin(clamp((loop - 1.35) / 0.9) * TAU)) * 16 * (1 - clamp((loop - 1.35) / 0.9));
    box(ctx, -42, 0, 24, 88, 6, c.brown);
    for (const [x, y, r] of [[-30, -46, 46], [-66, -22, 28], [10, -28, 34]]) dot(ctx, x, y, r, c.tones.green);
    for (const [x, y] of [[-58, -34], [-20, -64]]) dot(ctx, x, y, 8, c.tones.red);
    const y = -10 + 84 * p * p - hop;
    line(ctx, [[38, y - 10], [41, y - 18]], 4, c.brown);
    dot(ctx, 38, y, 12, c.tones.red);
    faded(ctx, during(loop, 0.8, 1.7, 0.2), () => { line(ctx, [[74, -18], [74, 44]], 6, c.tones.yellow); arrow(ctx, 74, 50, Math.PI / 2, 16, 6, c.tones.yellow); });
    floor(ctx, c);
  },
});

const INDUSTRY = withBright({
  factory(ctx, t, c) {
    // Chimneys smoke and a gear turns.
    for (const [k, x] of [-66, -30].entries()) for (let i = 0; i < 3; i++) { const p = (t / 2.6 + i / 3 + k * 0.17) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.8, () => dot(ctx, x + 10 + p * 22, -58 - p * 36, 7 + p * 8, c.cloud)); }
    for (const x of [-66, -30]) { box(ctx, x, -52, 19, 76, 3, c.tones.red); box(ctx, x, -42, 19, 8, 0, WHITE); }
    shape(ctx, [[-84, 88], [-84, 10], [-34, -16], [-34, 10], [16, -16], [16, 10], [84, -16], [84, 88]], c.tones.blue);
    for (let i = 0; i < 3; i++) box(ctx, -70 + i * 26, 26, 17, 17, 3, Math.floor(t * 1.5 + i) % 3 ? c.tones.yellow : PALE);
    gear(ctx, 46, 42, 27, 8, t * 1.3, c.tones.yellow, INK);
    box(ctx, -66, 56, 34, 32, [4, 4, 0, 0], INK);
    floor(ctx, c);
  },
  crane(ctx, t, c) {
    // Lifts blocks onto a building.
    const loop = t % 5;
    const up = smooth((loop - 0.4) / 1.4);
    const over = smooth((loop - 1.9) / 1.2);
    const x = 8 + 44 * over;
    const y = 72 - 98 * up + 27 * smooth((loop - 3.2) / 0.6);
    for (let i = 0; i < 8; i++) line(ctx, [[i % 2 ? -72 : -54, 84 - i * 18], [i % 2 ? -54 : -72, 66 - i * 18]], 4, c.tones.orange);
    for (const q of [-72, -54]) line(ctx, [[q, 88], [q, -76]], 6, c.tones.yellow);
    line(ctx, [[-94, -70], [90, -70]], 9, c.tones.yellow);
    line(ctx, [[-63, -94], [84, -70]], 4, c.tones.orange);
    line(ctx, [[-63, -94], [-63, -70]], 7, c.tones.yellow);
    box(ctx, -96, -66, 24, 20, 3, STEEL);
    line(ctx, [[x, -68], [x, y - 14]], 3, c.front);
    faded(ctx, smooth((5 - loop) / 0.3), () => box(ctx, x - 22, y - 14, 44, 28, 4, c.tones.red));
    for (let i = 0; i < 2; i++) for (let k = 0; k < 1 + i; k++) box(ctx, 30, 58 - i * 29, 44, 28, 4, c.tones[i ? 'orange' : 'blue']);
    floor(ctx, c);
  },
  robotarm(ctx, t, c) {
    // An arm picks a part and puts it down.
    const p = smooth((t % 4) / 1.4) * (1 - smooth(((t % 4) - 2) / 1.4));
    const a = -0.95 + 1.5 * p;
    const elbow = [-20 + Math.sin(a * 0.55) * 62, 42 - Math.cos(a * 0.55) * 62];
    const hand = [-54 + 118 * p, 34 - Math.sin(p * Math.PI) * 54];
    line(ctx, [[-20, 46], elbow], 20, c.tones.orange);
    line(ctx, [elbow, [hand[0], hand[1] - 20]], 15, c.tones.yellow);
    dot(ctx, ...elbow, 13, c.front);
    dot(ctx, hand[0], hand[1] - 20, 9, c.front);
    for (const s of [-1, 1]) line(ctx, [[hand[0], hand[1] - 16], [hand[0] + s * 16, hand[1] - 5], [hand[0] + s * 15, hand[1] + 10]], 6, STEEL);
    box(ctx, hand[0] - 12, hand[1] + 2, 24, 24, 4, c.tones.blue);
    shape(ctx, [[-44, 88], [-36, 46], [-4, 46], [4, 88]], c.front);
    dot(ctx, -20, 46, 14, c.tones.red);
    for (const x of [-92, 38]) box(ctx, x, 62, 54, 9, 3, STEEL);
    floor(ctx, c);
  },
  conveyor(ctx, t, c) {
    // Boxes pass and get a stamp.
    const step = t % 2;
    const x = (n) => -92 + n * 62 + 62 * smooth(step / 0.9);
    const press = during(step, 1.15, 1.7, 0.2);
    clipped(ctx, -96, -100, 192, 200, 0, () => { for (let n = -1; n < 4; n++) { const q = x(n); box(ctx, q - 20, 6, 40, 38, 4, c.brown); box(ctx, q - 4, 6, 8, 38, 0, c.pale); if (q > 36 || (q > -8 && step > 1.4 && q > 28)) { dot(ctx, q, 25, 12, c.tones.green); tick(ctx, q, 25, 6, 4, WHITE); } } });
    box(ctx, 16, -92, 34, 40, 5, c.tones.blue);
    box(ctx, 27, -54, 12, 18 + 24 * press, 2, STEEL);
    box(ctx, 14, -38 + 24 * press, 38, 14, 4, c.tones.red);
    box(ctx, -96, 45, 192, 24, 12, c.front);
    for (let i = 0; i < 6; i++) turned(ctx, -80 + i * 32, 57, smooth(step / 0.9) * TAU, () => { dot(ctx, 0, 0, 8, STEEL); line(ctx, [[0, 0], [6, 0]], 3, INK); });
    for (const q of [-66, 66]) line(ctx, [[q, 70], [q, 92]], 9, STEEL);
  },
  battery(ctx, t, c, family) {
    // Charges to 100%.
    const own = chosen();
    const p = own ? (own.from + (own.to - own.from) * smooth((t % 5.5) / 2.6)) / 100 : clamp((t % 4.5) / 3.4);
    box(ctx, -88, -42, 164, 84, 16, c.front);
    box(ctx, -78, -32, 144, 64, 9, INK);
    box(ctx, 78, -18, 14, 36, 5, c.front);
    clipped(ctx, -72, -26, 132, 52, 5, () => box(ctx, -72, -26, 132 * p, 52, 0, p < 0.3 ? c.tones.red : p < 0.65 ? c.tones.yellow : c.tones.green));
    const s = 1 + 0.08 * wave(t, 0.9);
    at(ctx, -6, 0, s, () => { const bolt = [[8, -34], [-18, 5], [-2, 5], [-8, 34], [18, -7], [2, -7]]; line(ctx, [...bolt, bolt[0]], 7, INK); shape(ctx, bolt, WHITE); });
    words(ctx, `${Math.round(p * 100)}%`, 0, 80, 32, c.front, family);
  },
  solar(ctx, t, c) {
    // Sunlight falls on a panel and lights a bulb.
    turned(ctx, -58, -60, t * 0.4, () => { for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; line(ctx, [[Math.cos(a) * 28, Math.sin(a) * 28], [Math.cos(a) * 38, Math.sin(a) * 38]], 6, c.tones.yellow); } });
    dot(ctx, -58, -60, 21, c.tones.yellow);
    for (let i = 0; i < 3; i++) { const p = (t / 1.3 + i / 3) % 1; faded(ctx, Math.sin(p * Math.PI), () => dot(ctx, -34 + p * 30 + i * 9, -36 + p * 44 - i * 6, 5, c.tones.orange)); }
    line(ctx, [[-10, 50], [-10, 88]], 10, STEEL);
    const at2 = (u, v) => [-62 + u * 78 + v * 26, 58 - v * 54 + u * 4];
    shape(ctx, [at2(-0.05, -0.05), at2(1.05, -0.05), at2(1.05, 1.05), at2(-0.05, 1.05)], PALE);
    shape(ctx, [at2(0, 0), at2(1, 0), at2(1, 1), at2(0, 1)], '#2B5FC4');
    for (const u of [0.25, 0.5, 0.75]) line(ctx, [at2(u, 0), at2(u, 1)], 2.5, GLASS);
    for (const v of [0.33, 0.66]) line(ctx, [at2(0, v), at2(1, v)], 2.5, GLASS);
    line(ctx, [[-10, 78], [68, 78], [68, 44]], 5, c.front);
    faded(ctx, 0.3 + 0.12 * wave(t, 1), () => dot(ctx, 68, 14, 32, c.tones.yellow));
    dot(ctx, 68, 14, 20, c.tones.yellow);
    box(ctx, 58, 30, 20, 16, 4, STEEL);
    floor(ctx, c);
  },
  turbine(ctx, t, c) {
    // Wind turns two turbines.
    for (let i = 0; i < 3; i++) { const p = (t / 2.4 + i / 3) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.8, () => line(ctx, [[-94 + p * 130, -70 + i * 46], [-62 + p * 130, -70 + i * 46]], 5, c.tones.blue)); }
    oval(ctx, -40, 100, 80, 26, c.tones.green);
    oval(ctx, 56, 102, 70, 22, c.tones.green);
    for (const [x, y, s, v] of [[-26, -30, 1, 2.4], [54, 2, 0.66, 3]]) at(ctx, x, y, s, () => {
      shape(ctx, [[-4, 0], [4, 0], [8, 116], [-8, 116]], c.cloud);
      for (let i = 0; i < 3; i++) turned(ctx, 0, 0, t * v + (i * TAU) / 3, () => shape(ctx, [[-3, 0], [-7, -18], [0, -62], [5, -16], [3, 0]], c.cloud));
      dot(ctx, 0, 0, 8, c.tones.red);
    });
  },
  repair(ctx, t, c) {
    // A wrench turns a nut.
    const turn = -0.5 + 0.9 * smooth((t % 1.4) / 0.8) * smooth((1.4 - (t % 1.4)) / 0.3);
    gear(ctx, -24, 22, 58, 10, t * 0.3, STEEL, INK);
    gear(ctx, 62, -40, 30, 8, -t * 0.55, c.tones.yellow, INK);
    turned(ctx, -24, 22, turn, () => {
      line(ctx, [[14, -14], [72, -72]], 19, c.tones.red);
      line(ctx, [[24, -24], [68, -68]], 6, '#FFB3B3');
      ctx.strokeStyle = c.tones.red;
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.arc(0, 0, 24, -0.2, Math.PI * 1.42);
      ctx.stroke();
      shape(ctx, Array.from({ length: 6 }, (_, i) => [Math.cos((i * TAU) / 6) * 16, Math.sin((i * TAU) / 6) * 16]), c.tones.orange);
    });
  },
});

const FOOD = withBright({
  tractor(ctx, t, c) {
    // Drives over a field.
    const y = wave(t, 0.5) * 1.5;
    for (let i = 0; i < 3; i++) { const p = (t / 1.4 + i / 3) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.7, () => dot(ctx, 45 - p * 22, -48 - p * 36, 5 + p * 7, c.tones.gray)); }
    box(ctx, 41, -42 + y, 8, 36, 2, INK);
    box(ctx, 4, -10 + y, 78, 46, 8, c.tones.red);
    box(ctx, -56, 4 + y, 66, 36, 6, c.tones.red);
    line(ctx, [[-50, 6 + y], [-44, -58 + y], [8, -58 + y], [14, -8 + y]], 7, c.front);
    box(ctx, -50, -66 + y, 66, 11, 5, c.tones.red);
    faded(ctx, 0.5, () => shape(ctx, [[-42, 2 + y], [-39, -53 + y], [4, -53 + y], [9, 2 + y]], GLASS));
    dot(ctx, 80, 6 + y, 6, c.tones.yellow);
    wheel(ctx, -36, 48, 38, t * 2.6, c);
    wheel(ctx, 60, 64, 22, t * 4.5, c);
    floor(ctx, c, 89);
    for (let i = 0; i < 6; i++) { const x = 92 - ((t * 60 + i * 34) % 190); for (const s of [-1, 1]) line(ctx, [[x, 98], [x + s * 5, 91]], 3.5, c.tones.green); }
  },
  harvest(ctx, t, c) {
    // Rice grows golden and sways.
    const p = smooth((t % 6) / 2.4) * smooth((6 - (t % 6)) / 0.4);
    for (let i = 0; i < 7; i++) {
      const x = -78 + i * 26;
      const h = (92 + ((i * 29) % 34)) * p;
      const lean = (wave(t, 2.6, i * 0.09) * 10 + 9) * p;
      const top = [x + lean, 86 - h];
      line(ctx, [[x, 88], [x + lean * 0.3, 88 - h * 0.55], top], 5, c.tones.green);
      for (let k = 0; k < 5; k++) for (const s of [-1, 1]) oval(ctx, top[0] + s * 5 + lean * k * 0.05, top[1] + k * 9, 4, 6.5 * p, c.tones.yellow, s * 0.5);
      line(ctx, [[x, 78], [x - 13, 78 - 26 * p]], 5, c.tones.green);
    }
    floor(ctx, c, 90);
  },
  watering(ctx, t, c) {
    // A can waters a plant and it grows.
    const loop = t % 5;
    const g = smooth((loop - 1) / 2.4) * smooth((5 - loop) / 0.3);
    const tip = during(loop, 0.3, 3.4, 0.4);
    turned(ctx, -34, -44, 0.5 * tip, () => {
      box(ctx, -34, -22, 54, 46, 6, c.tones.blue);
      line(ctx, [[18, 12], [52, -16]], 10, c.tones.blue);
      turned(ctx, 54, -18, -0.7, () => box(ctx, -3, -13, 9, 26, 3, STEEL));
      curve(ctx, -36, 0, 17, 1.4, 4.9, 7, STEEL);
    });
    for (let i = 0; i < 7; i++) { const p = (t / 0.8 + i / 7) % 1; faded(ctx, tip * smooth((1 - p) / 0.2), () => drop(ctx, 20 + (i % 4) * 9 + p * 6, -34 + p * 84, 3.6, c.tones.blue)); }
    line(ctx, [[38, 60], [38, 56 - 44 * g]], 6, c.tones.green);
    for (const s of [-1, 1]) oval(ctx, 38 + s * 13 * g, 44 - 18 * g, 14 * g, 7 * g, c.tones.green, s * -0.5);
    if (g > 0.6) { for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; dot(ctx, 38 + Math.cos(a) * 10, 8 + Math.sin(a) * 10, 7 * (g - 0.6) * 2.5, c.tones.pink); } dot(ctx, 38, 8, 6, c.tones.yellow); }
    shape(ctx, [[12, 58], [64, 58], [56, 90], [20, 90]], c.tones.orange);
    box(ctx, 8, 54, 60, 11, 3, '#C96F12');
  },
  pizza(ctx, t, c) {
    // Slices are taken one by one.
    const left = 6 - Math.min(6, Math.floor((t % 7) / 1));
    oval(ctx, 0, 6, 94, 90, c.cloud);
    for (let i = 0; i < 6; i++) {
      const go = i === left ? smooth(((t % 7) % 1) / 0.6) : 0;
      if (i > left || (i === left && go >= 1)) continue;
      const a = (i * TAU) / 6 - Math.PI / 2;
      const m = a + TAU / 12;
      faded(ctx, 1 - go, () => at(ctx, Math.cos(m) * (3 + go * 34), 6 + Math.sin(m) * (3 + go * 34), 1, () => {
        const wedge = (r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a + 0.03, a + TAU / 6 - 0.03); ctx.closePath(); ctx.fill(); };
        wedge(80, '#D9923B');
        wedge(68, '#FFD36B');
        for (const [r, d] of [[48, -0.22], [54, 0.24], [27, 0]]) dot(ctx, Math.cos(m + d) * r, Math.sin(m + d) * r, 8, '#D9443F');
        dot(ctx, Math.cos(m) * 44, Math.sin(m) * 44, 4, '#4CAF6A');
      }));
    }
  },
  noodles(ctx, t, c) {
    // Chopsticks lift noodles from a hot bowl.
    const p = 0.5 + 0.5 * wave(t, 2.6);
    for (let i = 0; i < 3; i++) faded(ctx, 0.35 + 0.3 * wave(t, 2, i * 0.3), () => line(ctx, Array.from({ length: 9 }, (_, k) => [-64 + i * 24 + Math.sin(k * 0.9 + t * 3 + i) * 5, -18 - k * 8]), 5, c.cloud));
    const y = -10 - 44 * p;
    for (let i = 0; i < 6; i++) line(ctx, Array.from({ length: 8 }, (_, k) => [12 + i * 7 + Math.sin(k + t * 2 + i) * 2, y + ((14 - y) * k) / 7]), 4.5, '#FFD98A');
    for (const s of [0, 10]) line(ctx, [[4, y + 8 - s * 0.6], [92, y - 28 - s]], 6, c.brown);
    oval(ctx, 0, 14, 84, 17, '#C96F12');
    oval(ctx, 0, 14, 75, 12, '#FFC766');
    dot(ctx, -34, 12, 11, WHITE);
    dot(ctx, -34, 12, 5.5, c.tones.yellow);
    for (const x of [-10, 48]) dot(ctx, x, 17, 4.5, c.tones.green);
    ctx.fillStyle = c.tones.red;
    ctx.beginPath();
    ctx.moveTo(-84, 14);
    ctx.ellipse(0, 14, 84, 17, 0, Math.PI, 0, true);
    ctx.bezierCurveTo(84, 62, 44, 82, 0, 82);
    ctx.bezierCurveTo(-44, 82, -84, 62, -84, 14);
    ctx.fill();
    box(ctx, -32, 78, 64, 13, 4, '#B8322F');
    for (let i = 0; i < 5; i++) dot(ctx, -44 + i * 22, 54 + Math.abs(i - 2) * -2, 5, c.tones.yellow);
  },
  icecream(ctx, t, c) {
    // Three scoops land on a cone.
    const loop = t % 5;
    shape(ctx, [[-31, 14], [31, 14], [0, 96]], '#E0A050');
    for (const [a, b] of [[-20, 1], [-2, 1], [2, -1], [20, -1]]) line(ctx, [[a, 18], [a + b * 17, 52]], 3, '#B87A30');
    ['pink', 'cream', 'green'].forEach((n, i) => {
      const p = smooth((loop - 0.2 - i * 0.7) / 0.4) * smooth((5 - loop) / 0.3);
      const color = n === 'cream' ? '#FFF0C9' : c.tones[n];
      faded(ctx, p, () => { const y = 2 - i * 32 - (1 - p) * 40; dot(ctx, 0, y, 31 - i * 3, color); for (const x of [-20, -4, 14]) dot(ctx, x, y + 21 - i * 2, 9, color); });
    });
    const q = smooth((loop - 2.5) / 0.3) * smooth((5 - loop) / 0.3);
    faded(ctx, q, () => { line(ctx, [[2, -92], [9, -100]], 4, c.brown); dot(ctx, 0, -86, 10, c.tones.red); });
  },
});

const TRAVEL = withBright({
  plane(ctx, t, c) {
    // Flies past the clouds.
    for (let i = 0; i < 3; i++) { const x = 130 - ((t * 60 + i * 95) % 260); faded(ctx, smooth((100 - Math.abs(x)) / 30), () => puff(ctx, x, [-62, 72, 42][i], [0.5, 0.6, 0.4][i], c.cloud)); }
    turned(ctx, 0, wave(t, 3) * 6, -0.16 + wave(t, 3, 0.2) * 0.04, () => {
      shape(ctx, [[-76, -4], [-94, -44], [-72, -44], [-46, -8]], c.tones.red);
      shape(ctx, [[4, 6], [-26, -52], [-8, -52], [38, 4]], c.tones.gray);
      box(ctx, -84, -20, 164, 40, [14, 34, 30, 22], c.light ? '#C9D9EA' : WHITE);
      box(ctx, -82, 4, 150, 7, 2, c.tones.red);
      for (let i = 0; i < 7; i++) box(ctx, -52 + i * 15, -11, 8, 10, 3, '#3D7EB8');
      shape(ctx, [[58, -15], [68, -13], [77, -2], [58, -2]], '#3D7EB8');
      shape(ctx, [[12, 8], [-30, 62], [-10, 62], [44, 8]], c.tones.blue);
    });
  },
  bus(ctx, t, c) {
    // Drives with people at the windows.
    const y = wave(t, 0.6) * 1.5;
    box(ctx, -92, -58 + y, 184, 118, 16, c.tones.yellow);
    box(ctx, -92, 18 + y, 184, 9, 0, INK);
    for (let i = 0; i < 4; i++) { const x = -82 + i * 36; box(ctx, x, -42 + y, 30, 40, 5, GLASS); clipped(ctx, x, -42 + y, 30, 40, 5, () => { box(ctx, x + 5, -8 + y, 20, 12, 5, c.tones[['red', 'blue', 'green', 'purple'][i]]); dot(ctx, x + 15, -16 + y + wave(t, 1.2, i * 0.2), 9, c.skin); curve(ctx, x + 15, -18 + y, 8, Math.PI, TAU, 5, c.hair); }); }
    box(ctx, 64, -42 + y, 24, 80, 5, '#8FC7EE');
    dot(ctx, 86, 40 + y, 6, WHITE);
    for (const x of [-52, 44]) wheel(ctx, x, 66, 21, t * 5, c);
    road(ctx, t, c);
  },
  motorcycle(ctx, t, c) {
    // Rides along a road.
    const y = wave(t, 0.4) * 1.5;
    line(ctx, [[-56, 56], [-20, 20 + y], [30, 24 + y], [58, 56]], 10, STEEL);
    line(ctx, [[58, 56], [38, -22 + y]], 8, STEEL);
    line(ctx, [[42, -22 + y], [24, -32 + y]], 8, c.front);
    oval(ctx, 8, 4 + y, 32, 17, c.tones.red, 0.1);
    box(ctx, -56, -6 + y, 48, 14, 7, INK);
    box(ctx, -16, 22 + y, 34, 26, 6, c.front);
    line(ctx, [[-4, 46 + y], [-66, 48 + y]], 8, STEEL);
    dot(ctx, 48, -8 + y, 10, c.tones.yellow);
    for (let i = 0; i < 3; i++) { const p = (t / 0.9 + i / 3) % 1; faded(ctx, (1 - p) * 0.7, () => dot(ctx, -72 - p * 22, 44 - p * 12, 4 + p * 6, c.tones.gray)); }
    for (const x of [-56, 58]) wheel(ctx, x, 60, 27, t * 8, c);
    road(ctx, t, c, 140);
  },
  truck(ctx, t, c) {
    // Carries goods along a road.
    const y = wave(t, 0.5) * 1.5;
    box(ctx, -94, -58 + y, 122, 112, 7, c.tones.orange);
    for (let i = 0; i < 5; i++) line(ctx, [[-78 + i * 23, -46 + y], [-78 + i * 23, 42 + y]], 4, '#D9822B');
    shape(ctx, [[34, -26 + y], [70, -26 + y], [92, 14 + y], [92, 56 + y], [34, 56 + y]], c.tones.blue);
    shape(ctx, [[46, -14 + y], [65, -14 + y], [79, 14 + y], [46, 14 + y]], GLASS);
    box(ctx, -94, 50 + y, 186, 9, 3, INK);
    dot(ctx, 88, 32 + y, 6, c.tones.yellow);
    for (const x of [-66, -22, 60]) wheel(ctx, x, 68, 19, t * 6, c);
    road(ctx, t, c, 110);
  },
  traffic(ctx, t, c) {
    // A traffic light changes from red to green.
    const now = chosen()?.light ?? (t % 6 < 2.4 ? 0 : t % 6 < 3.4 ? 1 : 2);
    box(ctx, -7, 58, 14, 40, 3, STEEL);
    box(ctx, -38, -96, 76, 158, 20, '#3A3F4C');
    ['red', 'yellow', 'green'].forEach((n, i) => {
      const y = -66 + i * 49;
      if (i === now) faded(ctx, 0.3 + 0.08 * wave(t, 0.8), () => dot(ctx, 0, y, 31, c.tones[n]));
      faded(ctx, i === now ? 1 : 0.22, () => dot(ctx, 0, y, 20, c.tones[n]));
      for (const s of [-1, 1]) shape(ctx, [[s * 38, y - 14], [s * 60, y - 14], [s * 38, y + 12]], '#3A3F4C');
    });
  },
  map(ctx, t, c) {
    // A route is drawn to a pin.
    const p = clamp((t % 5) / 2.6);
    ['#BDE5C0', '#D7F0CF', '#BDE5C0'].forEach((color, i) => shape(ctx, [[-90 + i * 60, -56 + (i % 2) * 14], [-30 + i * 60, -42 - (i % 2) * 14], [-30 + i * 60, 80 - (i % 2) * 14], [-90 + i * 60, 66 + (i % 2) * 14]], color));
    line(ctx, [[-88, 12], [-30, 32], [30, 14], [88, 40]], 13, '#8FC7EE');
    const path = [[-66, 52], [-46, 6], [-8, 16], [14, -20], [54, -12]];
    const u = p * (path.length - 1);
    const pts = path.slice(0, Math.floor(u) + 1);
    if (u % 1) { const [a, b] = [path[Math.floor(u)], path[Math.floor(u) + 1]]; pts.push([a[0] + (b[0] - a[0]) * (u % 1), a[1] + (b[1] - a[1]) * (u % 1)]); }
    ctx.setLineDash([1, 13]);
    if (pts.length > 1) line(ctx, pts, 7, '#D9443F');
    ctx.setLineDash([]);
    dot(ctx, -66, 52, 9, '#2B5FC4');
    dot(ctx, -66, 52, 4, WHITE);
    const s = smooth(((t % 5) - 2.6) / 0.3) * smooth((5 - (t % 5)) / 0.3);
    at(ctx, 54, -12, s, () => { shape(ctx, [[-19, -36], [19, -36], [0, 0]], '#EF4A4A'); dot(ctx, 0, -42, 22, '#EF4A4A'); dot(ctx, 0, -42, 9, WHITE); });
  },
  suitcase(ctx, t, c) {
    // Rolls along with stickers on it.
    const lean = 0.16 + wave(t, 1.2) * 0.03;
    turned(ctx, 0, 76, lean, () => {
      for (const x of [-20, 20]) line(ctx, [[x, -112], [x, -158]], 6, STEEL);
      line(ctx, [[-22, -160], [22, -160]], 10, c.front);
      box(ctx, -48, -118, 96, 116, 14, c.tones.blue);
      for (const x of [-26, 0, 26]) line(ctx, [[x, -106], [x, -14]], 4, '#2F78C4');
      dot(ctx, -20, -82, 15, c.tones.yellow);
      star(ctx, -20, -82, 7, WHITE);
      heart(ctx, 22, -42, 34, c.tones.red);
      for (const x of [-32, 32]) dot(ctx, x, 5, 9, c.front);
    });
    road(ctx, t, c, 70);
  },
});

const SHOPS = withBright({
  cart(ctx, t, c) {
    // Goods fall into a shopping cart.
    [['red', -22], ['yellow', 8], ['green', 34]].forEach(([n, x], i) => {
      const loop = t % 4.5;
      const p = clamp((loop - 0.3 - i * 0.7) / 0.45);
      if (p > 0) faded(ctx, smooth((4.5 - loop) / 0.3), () => (i === 1 ? dot(ctx, x, -96 + 62 * p * p, 16, c.tones[n]) : box(ctx, x - 13, -108 + 56 * p * p, 26, 34, 4, c.tones[n])));
    });
    line(ctx, [[-94, -52], [-72, -52], [-44, 50], [58, 50]], 8, c.front);
    ctx.save();
    shape(ctx, [[-66, -24], [82, -24], [64, 30], [-51, 30]], c.tones.blue);
    ctx.restore();
    for (let i = 0; i < 4; i++) line(ctx, [[-36 + i * 29, -18], [-32 + i * 24, 24]], 4, GLASS);
    line(ctx, [[-58, 3], [70, 3]], 4, GLASS);
    for (const x of [-34, 48]) { dot(ctx, x, 72, 13, c.front); dot(ctx, x, 72, 5, c.tones.yellow); }
  },
  parcel(ctx, t, c) {
    // A box is closed, taped and approved.
    const loop = t % 5;
    const shut = smooth((loop - 0.7) / 0.7) * smooth((5 - loop) / 0.4);
    if (shut < 0.95) faded(ctx, 1 - shut, () => star(ctx, 0, -44 + 40 * smooth(loop / 0.7), 22, c.tones.yellow, 0.2));
    box(ctx, -68, -12, 136, 96, 6, '#C68A5B');
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 68, -12); ctx.scale(s, 1); ctx.rotate(1.05 * (1 - shut)); box(ctx, -68, -9, 68, 10, 3, '#A86F42'); ctx.restore(); }
    faded(ctx, smooth((loop - 1.4) / 0.3) * smooth((5 - loop) / 0.3), () => { box(ctx, -13, -21, 26, 105, 0, '#F2D9B5'); });
    box(ctx, 22, 44, 36, 28, 3, WHITE);
    for (let i = 0; i < 5; i++) line(ctx, [[28 + i * 6, 50], [28 + i * 6, 65]], i % 2 ? 2 : 3.5, INK);
    at(ctx, -38, 34, smooth((loop - 2) / 0.3) * smooth((5 - loop) / 0.3), () => { dot(ctx, 0, 0, 21, '#40B35A'); tick(ctx, 0, 0, 11, 6, WHITE); });
  },
  store(ctx, t, c, family) {
    // A shop opens its door.
    box(ctx, -82, -34, 164, 122, 4, c.pale);
    for (let i = 0; i < 8; i++) box(ctx, -92 + i * 23, -62, 23, 42, [0, 0, 11, 11], i % 2 ? WHITE : c.tones.red);
    box(ctx, -92, -78, 184, 18, 4, c.tones.red);
    box(ctx, -70, -4, 76, 62, 5, '#8FC7EE');
    [['orange', -54], ['purple', -32], ['green', -10]].forEach(([n, x], i) => box(ctx, x - 8, 30 - (i % 2) * 10, 17, 26 + (i % 2) * 10, 4, c.tones[n]));
    box(ctx, 22, -2, 46, 90, 4, '#4A4458');
    const open = during(t % 5, 0.6, 4.2, 0.5);
    box(ctx, 22, -2, 46 - 30 * open, 90, 4, c.brown);
    dot(ctx, 60 - 30 * open, 46, 4, c.tones.yellow);
    turned(ctx, 45, -10, wave(t, 1.6) * 0.08, () => { box(ctx, -25, 0, 50, 20, 5, open > 0.5 ? '#40B35A' : '#D9443F'); words(ctx, open > 0.5 ? 'OPEN' : 'SHUT', 0, 15, 14, WHITE, family); });
    floor(ctx, c);
  },
  forklift(ctx, t, c) {
    // Puts a box on a shelf.
    const loop = t % 5;
    const up = smooth((loop - 1) / 1.1) * (1 - smooth((loop - 3.4) / 0.9));
    const go = smooth((loop - 0.1) / 0.8) * (1 - smooth((loop - 4.2) / 0.7));
    const x = -20 * (1 - go);
    for (const q of [38, 92]) line(ctx, [[q, 88], [q, -84]], 7, STEEL);
    for (const y of [-34, 28, 84]) box(ctx, 36, y, 60, 8, 2, c.tones.orange);
    for (const [q, y, n] of [[44, 4, 'green'], [68, 8, 'purple'], [48, 58, 'red'], [70, 62, 'blue']]) box(ctx, q, y, 20, 24 - (y % 4 ? 0 : 0), 3, c.tones[n]);
    at(ctx, x, 0, 1, () => {
      line(ctx, [[-8, 80], [-8, -76]], 8, c.front);
      line(ctx, [[-8, 70 - 112 * up], [32, 70 - 112 * up]], 7, STEEL);
      box(ctx, 0, 32 - 112 * up, 32, 34, 4, c.brown);
      box(ctx, -80, 24, 68, 44, 8, c.tones.yellow);
      line(ctx, [[-70, 24], [-64, -26], [-24, -26], [-16, 24]], 7, c.front);
      dot(ctx, -44, -6, 12, c.skin);
      box(ctx, -56, 6, 24, 22, 6, c.tones.blue);
      for (const q of [-64, -24]) wheel(ctx, q, 72, 15, x * 0.07, c);
    });
    floor(ctx, c);
  },
  discount(ctx, t, c, family) {
    // A price tag swings and the price drops.
    const loop = t % 4;
    turned(ctx, -44, -66, 0.12 + wave(t, 2) * 0.08, () => {
      shape(ctx, [[-14, 6], [22, -18], [128, 62], [88, 122], [-16, 42]], c.tones.red);
      dot(ctx, 8, 10, 9, c.sky);
      turned(ctx, 60, 54, 0.66, () => {
        const p = smooth((loop - 1.4) / 0.4) * smooth((4 - loop) / 0.3);
        faded(ctx, 1 - p, () => words(ctx, '$90', 0, 12, 36, WHITE, family));
        faded(ctx, p, () => words(ctx, '-50%', 0, 12, 34, '#FFE066', family));
      });
    });
    curve(ctx, -50, -80, 18, 1.2, 5.2, 4, c.front);
    for (const [x, y, k] of [[74, -56, 0], [-66, 62, 0.4], [82, 74, 0.7]]) faded(ctx, Math.max(0, wave(t, 1.4, k)), () => star(ctx, x, y, 11, c.tones.yellow, t));
  },
  gift(ctx, t, c) {
    // A present opens.
    const p = during(t % 4, 0.9, 3.5, 0.35);
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.36; faded(ctx, p, () => star(ctx, Math.cos(a) * 86 * p, 4 + Math.sin(a) * 92 * p, 8 + (i % 2) * 4, c.tones[['yellow', 'pink', 'blue', 'green'][i % 4]], t + i)); }
    box(ctx, -58, 4, 116, 84, 7, c.tones.purple);
    box(ctx, -13, 4, 26, 84, 0, c.tones.yellow);
    turned(ctx, -22 * p, -p * 26, -0.42 * p, () => {
      box(ctx, -68, -20, 136, 28, 6, c.tones.pink);
      box(ctx, -13, -20, 26, 28, 0, c.tones.yellow);
      for (const s of [-1, 1]) oval(ctx, s * 20, -32, 20, 12, c.tones.yellow, s * -0.4);
      dot(ctx, 0, -26, 9, c.tones.orange);
    });
  },
});

const HOME = withBright({
  house(ctx, t, c) {
    // Lights go on and smoke rises.
    for (let i = 0; i < 3; i++) { const p = (t / 2.6 + i / 3) % 1; faded(ctx, Math.sin(p * Math.PI) * 0.8, () => dot(ctx, 46 + p * 16, -70 - p * 24, 5 + p * 6, c.cloud)); }
    box(ctx, 36, -66, 20, 40, 3, '#A8553F');
    box(ctx, -62, -8, 124, 96, 4, c.pale);
    shape(ctx, [[-86, -2], [0, -78], [86, -2]], c.tones.red);
    const on = (k) => (Math.floor(t / 1.2 + k) % 3 ? '#FFD43B' : '#8FC7EE');
    for (const [x, k] of [[-48, 0], [24, 1]]) { box(ctx, x, 16, 26, 26, 3, on(k)); line(ctx, [[x + 13, 16], [x + 13, 42]], 3, WHITE); line(ctx, [[x, 29], [x + 26, 29]], 3, WHITE); }
    dot(ctx, 0, -32, 11, on(2));
    box(ctx, -14, 38, 28, 50, [12, 12, 0, 0], '#8D5A34');
    dot(ctx, 8, 64, 3, '#FFD43B');
    for (const x of [-78, 78]) dot(ctx, x, 76, 14, c.tones.green);
    floor(ctx, c);
  },
  city(ctx, t, c) {
    // Windows light up in tall buildings.
    [[-94, 44, 'purple', 96], [-54, 40, 'blue', 150], [-18, 46, 'orange', 118], [24, 34, 'pink', 172], [56, 40, 'green', 106]].forEach(([x, w, n, h], i) => {
      box(ctx, x, 88 - h, w - 4, h, [5, 5, 0, 0], c.tones[n]);
      for (let r = 0; r < Math.floor((h - 14) / 20); r++) for (let k = 0; k < 2; k++) box(ctx, x + 7 + k * (w - 24), 98 - h + r * 20, 9, 11, 2, (Math.floor(t * 0.9 + i * 3 + r * 5 + k * 2) % 4) ? '#FFF3B0' : '#4A4458');
    });
    line(ctx, [[39, -84], [39, -98]], 4, c.front);
    dot(ctx, 39, -98, 4 + Math.max(0, wave(t, 1)) * 2, c.tones.red);
    floor(ctx, c);
  },
  washer(ctx, t, c) {
    // Clothes turn in a washing machine.
    const x = wave(t, 0.14) * 0.8;
    at(ctx, x, 0, 1, () => {
      box(ctx, -66, -88, 132, 176, 13, c.light ? '#C3D2E2' : WHITE);
      line(ctx, [[-60, -52], [60, -52]], 3, STEEL);
      box(ctx, -52, -78, 42, 16, 4, STEEL);
      dot(ctx, 40, -70, 10, c.tones.blue);
      dot(ctx, 14, -70, 5, Math.floor(t * 2) % 2 ? c.tones.green : STEEL);
      dot(ctx, 0, 18, 52, STEEL);
      dot(ctx, 0, 18, 43, '#5AA9E6');
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 18, 43, 0, TAU);
      ctx.clip();
      turned(ctx, 0, 18, t * 3.4, () => { for (const [i, n] of ['red', 'yellow', 'pink', 'green'].entries()) { const a = (i * TAU) / 4; oval(ctx, Math.cos(a) * 22, Math.sin(a) * 22, 17, 10, c.tones[n], a + 1); } });
      for (let i = 0; i < 5; i++) dot(ctx, -28 + i * 14, 12 + wave(t, 1.6, i * 0.2) * 24, 5, WHITE);
      ctx.restore();
    });
  },
  elevator(ctx, t, c, family) {
    // Doors open and the floor number climbs.
    const loop = t % 6;
    const open = during(loop, 3.2, 5.6, 0.5);
    box(ctx, -66, -62, 132, 150, 6, STEEL);
    box(ctx, -52, -50, 104, 138, 0, '#FFE9B8');
    faded(ctx, open, () => { box(ctx, -17, 34, 34, 54, [14, 14, 0, 0], c.tones.blue); dot(ctx, 0, 14, 18, c.skin); curve(ctx, 0, 10, 15, Math.PI, TAU, 9, c.hair); });
    for (const s of [-1, 1]) box(ctx, s < 0 ? -52 : 52 * open, -50, 52 * (1 - open), 138, 0, PALE);
    if (open < 0.05) line(ctx, [[0, -50], [0, 88]], 2.5, STEEL);
    box(ctx, -32, -98, 64, 30, 6, INK);
    const { from, to } = chosen() ?? { from: 1, to: 5 };
    const floors = Math.abs(to - from);
    const down = to < from;
    fit(ctx, String(from + (down ? -1 : 1) * Math.min(floors, Math.floor((loop / 2.6) * floors))), 9, -75, 25, 36, '#FFD43B', family);
    arrow(ctx, -14, down ? -77 : -90, down ? Math.PI / 2 : -Math.PI / 2, 11, 4, '#5FD474');
    floor(ctx, c);
  },
});

const NATURE = withBright({
  recycle(ctx, t, c) {
    // Three arrows turn around a leaf.
    turned(ctx, 0, 0, t * 0.8, () => { for (const [i, n] of ['green', 'blue', 'yellow'].entries()) { const a = (i * TAU) / 3; curve(ctx, 0, 0, 74, a, a + 1.5, 15, c.tones[n]); arrow(ctx, Math.cos(a + 1.66) * 74, Math.sin(a + 1.66) * 74, a + 1.66 + Math.PI / 2, 25, 13, c.tones[n]); } });
    turned(ctx, 0, 6, wave(t, 2.4) * 0.12, () => {
      ctx.fillStyle = c.tones.green;
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.bezierCurveTo(-46, 14, -30, -34, 14, -44);
      ctx.bezierCurveTo(34, -4, 28, 28, 0, 34);
      ctx.fill();
      line(ctx, [[-2, 44], [0, 24], [9, -20]], 5, '#2E8B47');
    });
  },
  storm(ctx, t, c) {
    // Lightning flashes under a dark cloud.
    const flash = Math.max(during(t % 2.6, 0.7, 0.95, 0.07), during(t % 2.6, 1.1, 1.5, 0.1));
    faded(ctx, flash * 0.35, () => dot(ctx, 4, 10, 92, c.tones.yellow));
    for (let i = 0; i < 9; i++) { const p = (t / 0.7 + i * 0.37) % 1; faded(ctx, 1 - p, () => line(ctx, [[-74 + i * 18 - p * 10, 10 + p * 76], [-77 + i * 18 - p * 10, 24 + p * 76]], 4.5, c.tones.blue)); }
    faded(ctx, flash, () => shape(ctx, [[12, -4], [-22, 46], [0, 46], [-14, 94], [34, 30], [10, 30], [28, -4]], c.tones.yellow));
    puff(ctx, wave(t, 4) * 3, -34, 1.65, c.tones.gray);
  },
  snow(ctx, t, c) {
    // Snow falls on a snowman.
    const w = c.light ? '#BFD4E8' : WHITE;
    oval(ctx, 0, 96, 98, 20, w);
    dot(ctx, 0, 58, 36, w);
    dot(ctx, 0, 12, 26, w);
    dot(ctx, 0, -26, 20, w);
    for (const s of [-1, 1]) { dot(ctx, s * 7, -30, 3, INK); line(ctx, [[s * 24, 8], [s * 52, -10 + wave(t, 1.4) * 5 * s], [s * 60, -22]], 4.5, c.brown); }
    shape(ctx, [[-1, -26], [20, -21], [-1, -19]], c.tones.orange);
    for (const y of [4, 18, 46]) dot(ctx, 0, y, 3.4, INK);
    box(ctx, -23, -10, 46, 10, 5, c.tones.red);
    box(ctx, 9, -6, 11, 28, 4, c.tones.red);
    box(ctx, -24, -46, 48, 7, 3, INK);
    box(ctx, -15, -70, 30, 26, 3, INK);
    for (let i = 0; i < 14; i++) { const p = (t / 4 + i * 0.29) % 1; dot(ctx, -90 + ((i * 53) % 184) + wave(t, 3, i * 0.13) * 6, -96 + p * 184, 3.5 + (i % 3), w); }
  },
  forest(ctx, t, c) {
    // Trees sway and birds fly by.
    for (let i = 0; i < 2; i++) { const x = -100 + ((t * 24 + i * 90) % 210); const f = wave(t, 0.7, i * 0.3) * 6; line(ctx, [[x - 10, -78 + i * 16 - f], [x, -74 + i * 16], [x + 10, -78 + i * 16 - f]], 4, c.front); }
    [[-62, 0.9, 0], [58, 1, 0.3], [-4, 1.25, 0.6]].forEach(([x, s, k]) => at(ctx, x, 88, s, () => {
      box(ctx, -7, -34, 14, 34, 2, c.brown);
      ctx.rotate(wave(t, 3.2, k) * 0.03);
      for (let i = 0; i < 3; i++) shape(ctx, [[-36 + i * 7, -26 - i * 26], [36 - i * 7, -26 - i * 26], [0, -70 - i * 24]], i % 2 ? c.tones.green : '#3E9B57');
    }));
    floor(ctx, c);
  },
  ocean(ctx, t, c) {
    // Waves roll and a dolphin jumps.
    const p = (t % 3.4) / 1.6;
    if (p < 1) { const a = -2.4 + p * 1.7; turned(ctx, -6 + (p - 0.5) * 100, 26 - Math.sin(p * Math.PI) * 74, a + 1.55, () => { oval(ctx, 0, 0, 38, 14, c.tones.gray); oval(ctx, 4, 6, 27, 7, PALE); shape(ctx, [[-4, -10], [-16, -28], [10, -12]], c.tones.gray); shape(ctx, [[-34, 0], [-54, -13], [-50, 11]], c.tones.gray); line(ctx, [[34, 2], [46, 4]], 7, c.tones.gray); dot(ctx, 24, -3, 2.8, INK); }); }
    ['#5BB3FA', '#3D97E8', '#2B78C4'].forEach((color, k) => {
      const pts = Array.from({ length: 25 }, (_, i) => [-98 + i * 8.17, 26 + k * 22 + Math.sin(i * 0.62 + t * (1.6 + k * 0.4) + k * 2) * 7]);
      shape(ctx, [...pts, [98, 96], [-98, 96]], color);
    });
  },
  sunrise(ctx, t, c) {
    // The sun comes up behind the hills.
    const p = smooth((t % 6) / 3) * smooth((6 - (t % 6)) / 0.5);
    const y = 62 - 82 * p;
    clipped(ctx, -98, -100, 196, 160, 0, () => {
      turned(ctx, 0, y, t * 0.25, () => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; line(ctx, [[Math.cos(a) * 46, Math.sin(a) * 46], [Math.cos(a) * 60, Math.sin(a) * 60]], 7, c.tones.orange); } });
      dot(ctx, 0, y, 36, c.tones.yellow);
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(-98, -100, 196, 190);
    ctx.clip();
    oval(ctx, -52, 92, 74, 50, '#3E9B57');
    oval(ctx, 50, 96, 80, 58, c.tones.green);
    ctx.restore();
  },
});

const PUBLIC = withBright({
  gavel(ctx, t, c) {
    // A judge's hammer comes down.
    const p = (t % 1.8) / 1.8;
    const down = p < 0.5 ? 1 - smooth(p / 0.5) : smooth((p - 0.5) / 0.09);
    turned(ctx, 64, 40, 0.75 * (1 - down) + 0.02, () => {
      line(ctx, [[-4, -4], [-88, -4]], 13, c.brown);
      turned(ctx, -86, -4, 0, () => { box(ctx, -21, -38, 42, 72, 6, '#A86F42'); box(ctx, -25, -30, 50, 11, 3, c.tones.yellow); box(ctx, -25, 15, 50, 11, 3, c.tones.yellow); });
    });
    box(ctx, -66, 72, 92, 16, 5, c.brown);
    faded(ctx, during(p, 0.56, 0.86, 0.08), () => { for (const a of [-2.8, -2.2, -0.9, -0.3]) line(ctx, [[-20 + Math.cos(a) * 56, 68 + Math.sin(a) * 30], [-20 + Math.cos(a) * 74, 68 + Math.sin(a) * 42]], 6, c.tones.yellow); });
    floor(ctx, c, 93);
  },
  justice(ctx, t, c) {
    // Scales tip and find their balance.
    const a = wave(t, 3.6) * 0.2 * (0.35 + 0.65 * Math.abs(wave(t, 11)));
    line(ctx, [[0, -70], [0, 78]], 10, c.tones.yellow);
    box(ctx, -40, 76, 80, 13, 5, c.tones.orange);
    turned(ctx, 0, -62, a, () => line(ctx, [[-70, 0], [70, 0]], 9, c.tones.yellow));
    dot(ctx, 0, -66, 11, c.tones.orange);
    for (const s of [-1, 1]) {
      const [x, y] = [s * 70 * Math.cos(a), -62 + s * 70 * Math.sin(a)];
      for (const k of [-1, 1]) line(ctx, [[x, y], [x + k * 25, y + 66]], 3, c.front);
      ctx.fillStyle = c.tones.yellow;
      ctx.beginPath();
      ctx.arc(x, y + 64, 29, 0, Math.PI);
      ctx.fill();
      dot(ctx, x, y + 54, 11, s < 0 ? c.tones.blue : c.tones.red);
    }
  },
  ballot(ctx, t, c) {
    // A vote goes into a box.
    const p = smooth((t % 2.8) / 1.7);
    clipped(ctx, -90, -100, 180, 106, 0, () => at(ctx, 0, -50 + 92 * p, 1, () => { box(ctx, -30, -42, 60, 78, 4, WHITE); box(ctx, -19, -29, 19, 19, 3, '#5BB3FA'); tick(ctx, -9.5, -19, 8, 4.5, WHITE); for (const y of [-24, 0, 14]) box(ctx, y < -20 ? 7 : -19, y, y < -20 ? 16 : 38, 6, 3, '#C2CAD6'); }));
    box(ctx, -72, 6, 144, 82, 8, c.tones.blue);
    box(ctx, -80, 0, 160, 16, 6, '#2F78C4');
    box(ctx, -40, 4, 80, 7, 3, INK);
    dot(ctx, 0, 52, 22, WHITE);
    tick(ctx, 0, 52, 13, 7, '#40B35A');
  },
  news(ctx, t, c, family) {
    // A news program with a moving headline.
    box(ctx, -96, -74, 192, 134, 12, '#4A4458');
    clipped(ctx, -88, -66, 176, 118, 6, () => {
      box(ctx, -88, -66, 176, 118, 0, '#2B5FC4');
      dot(ctx, 44, -22, 34, '#5BB3FA');
      for (const r of [12, 24]) { ctx.strokeStyle = GLASS; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(44, -22, Math.abs(Math.cos(t * 0.8 + r)) * 34, 34, 0, 0, TAU); ctx.stroke(); }
      line(ctx, [[10, -22], [78, -22]], 2.5, GLASS);
      box(ctx, -70, 8, 62, 44, [20, 20, 0, 0], '#3A3F4C');
      shape(ctx, [[-49, 8], [-29, 8], [-39, 30]], WHITE);
      dot(ctx, -39, -14, 20, c.skin);
      curve(ctx, -39, -18, 17, Math.PI, TAU, 9, c.hair);
      for (const s of [-1, 1]) dot(ctx, -39 + s * 7, -12, 2.4, INK);
      oval(ctx, -39, -3, 5, 1.5 + 2.5 * Math.abs(wave(t, 0.6)), INK);
      box(ctx, -88, 28, 176, 24, 0, WHITE);
      for (let i = 0; i < 5; i++) box(ctx, 96 - ((t * 40 + i * 52) % 250), 37, 40, 7, 3, '#8A95A8');
      box(ctx, -88, 28, 58, 24, 0, '#EF4A4A');
      words(ctx, 'NEWS', -59, 46, 17, WHITE, family);
    });
    line(ctx, [[-34, 88], [34, 88]], 9, STEEL);
    line(ctx, [[0, 60], [0, 86]], 11, STEEL);
  },
  flag(ctx, t, c) {
    // A flag waves in the wind.
    const edge = (u, v) => [-52 + u * 134, -80 + v * 84 + Math.sin(u * 5 - t * 4) * 9 * u];
    const strip = (a, b, fill) => { const top = Array.from({ length: 19 }, (_, i) => edge(i / 18, a)); const low = Array.from({ length: 19 }, (_, i) => edge(1 - i / 18, b)); shape(ctx, [...top, ...low], fill); };
    strip(0, 0.34, c.tones.blue);
    strip(0.33, 0.67, WHITE);
    strip(0.66, 1, c.tones.red);
    star(ctx, ...edge(0.45, 0.5), 11, c.tones.yellow);
    line(ctx, [[-56, -88], [-56, 88]], 9, STEEL);
    dot(ctx, -56, -91, 8, c.tones.yellow);
    floor(ctx, c, 92);
  },
  megaphone(ctx, t, c) {
    // Calls out loud.
    turned(ctx, -14, 4, -0.22 + wave(t, 0.5) * 0.03, () => {
      line(ctx, [[-30, 16], [-20, 62]], 17, c.tones.orange);
      box(ctx, -74, -21, 44, 42, 10, c.tones.orange);
      shape(ctx, [[-34, -21], [44, -58], [44, 58], [-34, 21]], c.tones.red);
      oval(ctx, 45, 0, 12, 58, WHITE);
      oval(ctx, 46, 0, 6, 36, c.tones.red);
    });
    for (let i = 0; i < 3; i++) faded(ctx, 0.15 + 0.85 * Math.max(0, wave(t, 1, -i * 0.17)), () => curve(ctx, 34, -10, 32 + i * 15, -0.6, 0.35, 7, c.tones.yellow));
  },
});

const SPORT = withBright({
  trophy(ctx, t, c, family) {
    // A cup shines.
    turned(ctx, 0, -14, t * 0.3, () => { for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10; faded(ctx, 0.3, () => shape(ctx, [[Math.cos(a - 0.13) * 96, Math.sin(a - 0.13) * 84], [Math.cos(a + 0.13) * 96, Math.sin(a + 0.13) * 84], [0, 0]], c.tones.yellow)); } });
    for (const s of [-1, 1]) curve(ctx, s * 45, -38, 21, s > 0 ? -1.6 : 1.5, s > 0 ? 1.6 : 4.8, 10, '#E09A00');
    ctx.fillStyle = '#FFC72E';
    ctx.beginPath();
    ctx.moveTo(-48, -74);
    ctx.lineTo(48, -74);
    ctx.bezierCurveTo(48, -10, 26, 16, 0, 20);
    ctx.bezierCurveTo(-26, 16, -48, -10, -48, -74);
    ctx.fill();
    box(ctx, -54, -80, 108, 12, 5, '#E09A00');
    box(ctx, -8, 16, 16, 34, 0, '#E09A00');
    box(ctx, -42, 48, 84, 38, 5, c.brown);
    box(ctx, -22, 57, 44, 20, 3, '#FFC72E');
    words(ctx, '1', 0, -20, 46, '#9A6200', family);
    [[-62, -84, 0], [66, -50, 0.35], [56, 22, 0.7]].forEach(([x, y, k]) => faded(ctx, Math.max(0, wave(t, 1.5, k)), () => star(ctx, x, y, 11, WHITE, t)));
  },
  medal(ctx, t, c, family) {
    // A medal swings on its ribbon.
    turned(ctx, 0, -92, wave(t, 2.2) * 0.13, () => {
      for (const s of [-1, 1]) { shape(ctx, [[s * 44, 0], [s * 16, 0], [s * -6, 86], [s * 14, 92]], s > 0 ? c.tones.blue : c.tones.red); }
      dot(ctx, 0, 128, 48, '#E09A00');
      dot(ctx, 0, 128, 38, '#FFC72E');
      star(ctx, 0, 128, 22, '#FFF0B3');
      words(ctx, '1', 0, 138, 27, '#9A6200', family);
    });
  },
  fireworks(ctx, t, c) {
    // Rockets burst into colors.
    [[-46, -34, 'pink', 0], [44, -54, 'yellow', 0.9], [6, 4, 'green', 1.8], [62, 22, 'blue', 2.5]].forEach(([x, y, n, k], i) => {
      const q = (t + 3.2 - k) % 3.2;
      if (q < 0.7) { const p = smooth(q / 0.7); line(ctx, [[x, 90 + (y - 90) * p], [x, 90 + (y - 90) * p + 15]], 5, c.tones[n]); return; }
      const p = clamp((q - 0.7) / 1.4);
      faded(ctx, 1 - p * p, () => { for (let j = 0; j < 12; j++) { const a = (j * TAU) / 12; const r = (40 + (i % 2) * 8) * (1 - (1 - p) ** 3); line(ctx, [[x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55 + p * p * 10], [x + Math.cos(a) * r, y + Math.sin(a) * r + p * p * 14]], 5, c.tones[j % 2 ? n : 'orange']); } });
    });
  },
  chess(ctx, t, c) {
    // A knight's move, and a check.
    const S = 42;
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) box(ctx, -84 + i * S, -84 + k * S, S, S, 0, (i + k) % 2 ? '#8D5A34' : '#F2D9B5');
    const mid = (i, k) => [-63 + i * S, -63 + k * S];
    const pawn = (x, y, fill, edge) => { for (const [f, d] of [[edge, 3], [fill, 0]]) { shape(ctx, [[x - 13 - d, y + 16 + d], [x + 13 + d, y + 16 + d], [x + 5 + d, y - 2], [x - 5 - d, y - 2]], f); dot(ctx, x, y - 7, 9 + d, f); } };
    pawn(...mid(3, 0), INK, WHITE);
    pawn(...mid(0, 1), INK, WHITE);
    pawn(...mid(3, 3), WHITE, INK);
    const p = smooth(((t % 4) - 0.8) / 0.5);
    const q = smooth(((t % 4) - 1.4) / 0.4);
    const [a, b] = [mid(1, 3), mid(2, 1)];
    const back = smooth((4 - (t % 4)) / 0.25);
    const [x, y] = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * p];
    faded(ctx, during(t % 4, 2, 3.7, 0.3) * 0.8, () => ring(ctx, ...mid(3, 0), 19, 5, '#EF4A4A'));
    faded(ctx, back, () => { for (const [f, d] of [[INK, 3], [WHITE, 0]]) shape(ctx, [[x - 14 - d, y + 16 + d], [x + 14 + d, y + 16 + d], [x + 11 + d, y - 8], [x + 2, y - 19 - d], [x - 5, y - 15 - d], [x - 17 - d, y - 1], [x - 13 - d, y + 5 + d], [x - 1, y + 1]], f); dot(ctx, x - 1, y - 8, 2.4, INK); });
  },
});

const CULTURE = withBright({
  pagoda(ctx, t, c) {
    // A golden pagoda shines.
    turned(ctx, 0, -30, t * 0.15, () => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; faded(ctx, 0.25 + 0.1 * wave(t, 2, i * 0.17), () => shape(ctx, [[0, 0], [Math.cos(a - 0.09) * 72, Math.sin(a - 0.09) * 72], [Math.cos(a + 0.09) * 72, Math.sin(a + 0.09) * 72]], c.tones.yellow)); } });
    const gold = '#F5B921';
    const deep = '#D08F00';
    for (const s of [-1, 1]) { shape(ctx, [[s * 72, 62], [s * 58, 62], [s * 65, 18]], gold); dot(ctx, s * 65, 18, 3.5, deep); }
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(-50, 52);
    ctx.bezierCurveTo(-42, 10, -22, 16, -14, -24);
    ctx.lineTo(0, -88);
    ctx.lineTo(14, -24);
    ctx.bezierCurveTo(22, 16, 42, 10, 50, 52);
    ctx.fill();
    for (const [y, w] of [[-28, 13], [-14, 16], [0, 19]]) box(ctx, -w - 2, y, (w + 2) * 2, 6, 3, deep);
    box(ctx, -44, 28, 88, 7, 3, deep);
    box(ctx, -66, 50, 132, 14, 3, deep);
    box(ctx, -80, 62, 160, 13, 3, gold);
    box(ctx, -94, 74, 188, 14, 3, c.cloud);
    star(ctx, 0, -92, 6 + Math.max(0, wave(t, 1.2)) * 3, WHITE, t);
  },
  lantern(ctx, t, c) {
    // Lights float up into the night.
    [[-52, 0, 0.62, 'orange'], [54, 0.36, 0.7, 'red'], [2, 0.7, 1, 'yellow']].forEach(([x, k, s, n]) => {
      const p = (t / 7 + k) % 1;
      faded(ctx, smooth(p / 0.12) * smooth((1 - p) / 0.15), () => at(ctx, x + wave(t, 4, k) * 7, 74 - p * 130, s, () => {
        faded(ctx, 0.25, () => dot(ctx, 0, -4, 46, c.tones.yellow));
        shape(ctx, [[-20, 30], [20, 30], [30, -20], [20, -36], [-20, -36], [-30, -20]], c.tones[n]);
        for (const q of [-10, 10]) line(ctx, [[q * 0.9, 28], [q * 1.2, -34]], 2.5, '#C96F12');
        oval(ctx, 0, 30, 19, 5, '#FFF3B0');
        shape(ctx, [[-7, 30], [7, 30], [wave(t, 0.4, k) * 3, 10]], '#FFF3B0');
      }));
    });
  },
  waterfestival(ctx, t, c) {
    // Thingyan: water flies from a silver bowl.
    const loop = t % 2.4;
    const tip = during(loop, 0.3, 1.5, 0.3);
    for (let i = 0; i < 14; i++) { const p = clamp((loop - 0.45 - (i % 7) * 0.05) / 1.1); if (p > 0 && p < 1) faded(ctx, smooth((1 - p) / 0.25), () => drop(ctx, -10 + p * (58 + (i % 5) * 11), 4 - Math.sin(p * Math.PI) * (52 + (i % 4) * 13) + p * 60, 4 + (i % 3) * 1.6, c.tones.blue)); }
    turned(ctx, -40, 34, 0.55 * tip, () => {
      ctx.fillStyle = c.light ? '#9FB0C4' : '#D5DEE9';
      ctx.beginPath();
      ctx.moveTo(-48, -10);
      ctx.bezierCurveTo(-46, 46, 46, 46, 48, -10);
      ctx.fill();
      oval(ctx, 0, -10, 48, 11, STEEL);
      oval(ctx, 0, -9, 41, 7, c.tones.blue);
      for (let i = 0; i < 5; i++) dot(ctx, -28 + i * 14, 12 - Math.abs(i - 2) * 2, 4, STEEL);
    });
    [[62, -70], [84, -44], [44, -50]].forEach(([x, y], i) => at(ctx, x, y, 0.9 + 0.08 * wave(t, 1.8, i * 0.3), () => { for (let k = 0; k < 5; k++) { const a = (k * TAU) / 5 + t * 0.2; dot(ctx, Math.cos(a) * 9, Math.sin(a) * 9, 7, '#FFC72E'); } dot(ctx, 0, 0, 5, '#E07B00'); }));
    floor(ctx, c, 92);
  },
  lotus(ctx, t, c) {
    // A lotus opens on the water.
    const p = 0.35 + 0.65 * smooth((t % 6) / 2.6) * smooth((6 - (t % 6)) / 0.8);
    oval(ctx, 0, 66, 96, 24, '#3D97E8');
    for (let i = 0; i < 2; i++) { const q = (t / 3 + i / 2) % 1; faded(ctx, 0.7 * (1 - q), () => { ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 66, 40 + q * 54, 9 + q * 13, 0, 0, TAU); ctx.stroke(); }); }
    oval(ctx, -58, 70, 27, 9, '#3E9B57');
    oval(ctx, 62, 64, 23, 8, c.tones.green);
    const petal = (a, h, fill) => turned(ctx, 0, 62, a, () => { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-26, -h * 0.4, -14, -h * 0.85, 0, -h); ctx.bezierCurveTo(14, -h * 0.85, 26, -h * 0.4, 0, 0); ctx.fill(); });
    for (const s of [-1, 1]) petal(s * 1.2 * p, 80, '#E0709A');
    for (const s of [-1, 1]) petal(s * 0.78 * p, 98, c.tones.pink);
    petal(0, 106, '#E0709A');
    for (const s of [-1, 1]) petal(s * 0.38 * p, 100, '#FFC2DC');
    for (let i = 0; i < 5; i++) faded(ctx, smooth((p - 0.7) / 0.3) * 0.9, () => dot(ctx, -12 + i * 6, 32 - Math.abs(wave(t, 2, i * 0.2)) * 4, 3.4, '#FFC72E'));
  },
});

export const FIELDS = {
  'Business and finance': BUSINESS, 'Health and medicine': HEALTH, 'Science': SCIENCE, 'Industry and energy': INDUSTRY, 'Farming and food': FOOD,
  'Travel and transport': TRAVEL, 'Shops and delivery': SHOPS, 'Home and city': HOME, 'Nature and weather': NATURE, 'Law, news and public life': PUBLIC,
  'Sport and events': SPORT, 'Myanmar culture': CULTURE,
};
