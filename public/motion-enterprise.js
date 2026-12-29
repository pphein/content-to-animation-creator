// Moving drawings for companies and their social media pages, and things people
// do at work. Same rules as motion.js; `who` works as in motion-actions.js.
import { INK, WHITE, human, oval, smiley, star, withBright } from './motion-bright.js';
import { TAU, arrow, at, box, clamp, dot, during, faded, gear, line, ring, shape, smooth, tick, cross, wave, words, chosen, fit, wordOf } from './motion-parts.js';
import { curve, heart } from './motion-figure.js';

const STEEL = '#8A95A8';
const BEZEL = '#4A4458';
const GREY = '#9AA5B5';
const PAPER = '#F4F7FB';
const turned = (ctx, x, y, angle, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); fn(); ctx.restore(); };
const hand = (ctx, c, x, y, r = 10) => dot(ctx, x, y, r, c.skin);
// In at the start of each round and out at its end.
const round = (t, len, i = 0, gap = 0.4) => smooth(((t % len) - 0.2 - i * gap) / 0.35) * smooth((len - (t % len)) / 0.35);
const sheet = (ctx, x, y, w, h) => { box(ctx, x + 4, y + 5, w, h, 6, 'rgba(0,0,0,.18)'); box(ctx, x, y, w, h, 6, PAPER); };
const person = (ctx, x, y, k, t, c, shirt, hair, mood = 'smile') => at(ctx, x, y, k, () => human(ctx, t, c, { shirt: c.tones[shirt], hair, mood }));

export const ENTERPRISE = withBright({
  email(ctx, t, c) {
    // A letter flies out of an envelope and is sent.
    const p = t % 4;
    const up = smooth((p - 0.5) / 0.8);
    const y = 6 + wave(t, 3) * 3;
    box(ctx, -78, y - 26, 156, 96, 10, c.tones.blue);
    shape(ctx, [[-76, y - 24], [76, y - 24], [0, y - 24 - 52 * up]], '#3D7FC4');
    faded(ctx, smooth((4 - p) / 0.4), () => { const k = -20 - 50 * up; sheet(ctx, -58, y + k, 116, 84); box(ctx, -46, y + k + 13, 54, 8, 4, c.tones.orange); for (let i = 0; i < 3; i++) box(ctx, -46, y + k + 30 + i * 12, i === 2 ? 56 : 92, 5, 2, GREY); });
    shape(ctx, [[-78, y - 22], [0, y + 34], [78, y - 22], [78, y + 62], [-78, y + 62]], c.tones.blue);
    box(ctx, -78, y + 46, 156, 26, 10, c.tones.blue);
    line(ctx, [[-72, y + 64], [-14, y + 24]], 3, '#3D7FC4');
    line(ctx, [[72, y + 64], [14, y + 24]], 3, '#3D7FC4');
    at(ctx, 72, y - 28, during(p, 1.7, 3.8, 0.2), () => { dot(ctx, 0, 0, 19, c.tones.green); tick(ctx, 0, 0, 10, 5, WHITE); });
  },
  webinar(ctx, t, c, family) {
    // A speaker on a screen, with people who watch.
    box(ctx, -94, -90, 188, 122, 9, BEZEL);
    ctx.save();
    ctx.beginPath(); ctx.roundRect(-87, -83, 174, 108, 4); ctx.clip();
    box(ctx, -87, -83, 174, 108, 0, '#CDEBFF');
    box(ctx, -76, -70, 80, 62, 4, WHITE);
    ['blue', 'orange', 'green', 'red'].forEach((n, i) => { const h = 12 + (i + 1) * 9 * (0.75 + 0.25 * wave(t, 2.4, i * 0.2)); box(ctx, -68 + i * 17, -14 - h, 12, h, 2, c.tones[n]); });
    at(ctx, 46, -2, 0.62, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'bob', mood: 'talk', right: [54, 22 + wave(t, 1.3) * 10] }));
    ctx.restore();
    if (t % 1.2 < 0.85) { box(ctx, -80, 4, 42, 16, 4, '#F2374A'); words(ctx, 'LIVE', -59, 16, 12, WHITE, family); }
    ['green', 'orange', 'blue', 'pink', 'yellow'].forEach((n, i) => { const y = 66 + wave(t, 2, i * 0.23) * 2.5; box(ctx, -88 + i * 37, y + 13, 30, 30, [14, 14, 0, 0], c.tones[n]); dot(ctx, -73 + i * 37, y, 13, i % 2 ? c.hair : INK); });
  },
  campaign(ctx, t, c) {
    // One message reaches many social media posts.
    const beat = 1 + 0.05 * Math.max(0, wave(t, 0.8));
    at(ctx, -52, 12, beat, () => turned(ctx, 0, 0, -0.2, () => { shape(ctx, [[-30, -14], [26, -40], [26, 40], [-30, 14]], c.tones.red); box(ctx, -44, -16, 20, 32, 6, c.front); line(ctx, [[-20, 16], [-14, 42]], 11, c.front); oval(ctx, 27, 0, 9, 40, '#B93B47'); }));
    [[-52, 'pink'], [6, 'blue'], [62, 'green']].forEach(([y, n], i) => {
      const p = round(t, 5, i, 0.5);
      const x = 16 + 42 * p;
      faded(ctx, p, () => { box(ctx, x - 34, y - 23, 72, 47, 8, PAPER); box(ctx, x - 28, y - 17, 27, 35, 5, c.tones[n]); box(ctx, x + 5, y - 13, 27, 5, 2, GREY); box(ctx, x + 5, y - 3, 19, 5, 2, GREY); heart(ctx, x + 11, y + 13, 15, '#F2374A'); });
    });
    for (let i = 0; i < 3; i++) { const p = (t / 1.4 + i / 3) % 1; faded(ctx, (1 - p) * 0.8, () => curve(ctx, -28, 6, 18 + p * 40, -0.6, 0.45, 4, c.tones.yellow)); }
  },
  dashboard(ctx, t, c, family) {
    // Numbers, bars and a line move on a screen.
    box(ctx, -96, -78, 192, 142, 10, BEZEL);
    box(ctx, -89, -71, 178, 128, 5, PAPER);
    ['blue', 'green', 'orange'].forEach((n, i) => { box(ctx, -82 + i * 57, -64, 50, 30, 5, c.tones[n]); if (chosen()?.list[i]) { fit(ctx, chosen().list[i], -57 + i * 57, -42, 20, 44, WHITE, family); return; } box(ctx, -75 + i * 57, -56, 20 + 12 * Math.abs(wave(t, 4, i * 0.3)), 6, 3, WHITE); box(ctx, -75 + i * 57, -45, 18, 4, 2, WHITE); });
    for (let i = 0; i < 5; i++) { const h = 24 + 20 * Math.abs(wave(t, 5, i * 0.17)); box(ctx, -80 + i * 16, 48 - h, 11, h, 2, c.tones.purple); }
    const pts = Array.from({ length: 7 }, (_, i) => [12 + i * 11.5, 36 - i * 7 + wave(t, 3, i * 0.24) * 6]);
    line(ctx, pts, 4.5, c.tones.red);
    dot(ctx, ...pts.at(-1), 5.5, c.tones.red);
    box(ctx, -12, 64, 24, 18, 0, STEEL);
    box(ctx, -40, 80, 80, 8, 4, STEEL);
  },
  kpi(ctx, t, c, family) {
    // The needle climbs to the green part.
    const p = smooth((t % 5) / 1.8) * smooth((5 - (t % 5)) / 0.6);
    [['red', 0], ['yellow', 1], ['green', 2]].forEach(([n, i]) => { ctx.lineCap = 'butt'; ctx.lineWidth = 28; ctx.strokeStyle = c.tones[n]; ctx.beginPath(); ctx.arc(0, 32, 74, Math.PI * (1 + i / 3) + 0.03, Math.PI * (1 + (i + 1) / 3) - 0.03); ctx.stroke(); });
    const own = chosen();
    const a = Math.PI * (own ? 1.02 + (0.96 * own.percent * p) / 100 : 1.12 + 0.72 * p) + wave(t, 0.5) * 0.02;
    line(ctx, [[0, 32], [Math.cos(a) * 62, 32 + Math.sin(a) * 62]], 8, c.front);
    dot(ctx, 0, 32, 14, c.front);
    if (own) { fit(ctx, `${Math.round(own.percent * p)}%`, 0, 86, 34, 120, c.front, family); return; }
    faded(ctx, smooth((p - 0.9) * 10), () => { dot(ctx, 0, 72, 17, c.tones.green); tick(ctx, 0, 72, 9, 5, WHITE); });
  },
  report(ctx, t, c) {
    // A page with a chart gets finished.
    const loop = t % 5;
    const p = clamp((loop - 0.3) / 2.6) * smooth((5 - loop) / 0.4);
    turned(ctx, 6, 0, 0.09, () => box(ctx, -58, -86, 124, 168, 7, c.tones.blue));
    sheet(ctx, -62, -86, 124, 168);
    box(ctx, -48, -72, 62, 10, 4, INK);
    ctx.lineCap = 'butt'; ctx.lineWidth = 15;
    [['blue', 0, 0.5], ['orange', 0.5, 0.8], ['green', 0.8, 1]].forEach(([n, a, b]) => { const to = Math.min(b, p); if (to > a) { ctx.strokeStyle = c.tones[n]; ctx.beginPath(); ctx.arc(-24, -24, 19, a * TAU - 1.57, to * TAU - 1.57); ctx.stroke(); } });
    for (let i = 0; i < 3; i++) box(ctx, 14, -40 + i * 14, 34 * clamp(p * 3 - i), 6, 3, GREY);
    for (let i = 0; i < 4; i++) { const h = [16, 26, 22, 40][i] * clamp(p * 4 - i); box(ctx, -46 + i * 25, 66 - h, 17, h, 2, c.tones[['blue', 'orange', 'purple', 'green'][i]]); }
    at(ctx, 58, 72, during(loop, 3, 4.8, 0.2), () => { dot(ctx, 0, 0, 20, c.tones.green); tick(ctx, 0, 0, 11, 5, WHITE); });
  },
  roadmap(ctx, t, c) {
    // A road passes milestones and reaches a flag.
    const p = clamp((t % 6) / 4.6);
    const road = (k) => [-78 + 150 * k, 62 - 112 * k + Math.sin(k * TAU * 1.25) * 24];
    const pts = Array.from({ length: 40 }, (_, i) => road(i / 39));
    line(ctx, pts, 22, STEEL);
    for (let i = 1; i < 38; i += 4) line(ctx, [pts[i], pts[i + 1]], 3, WHITE);
    [0.05, 0.36, 0.67].forEach((k, i) => { const [x, y] = road(k); const on = smooth((p - k) / 0.05); dot(ctx, x, y, 14 + 3 * on, on > 0.5 ? c.tones[['blue', 'orange', 'purple'][i]] : GREY); if (on > 0.5) tick(ctx, x, y, 8, 4, WHITE); });
    const [fx, fy] = road(1);
    line(ctx, [[fx, fy], [fx, fy - 50]], 5, c.front);
    shape(ctx, [[fx, fy - 50], [fx + 26 + wave(t, 0.9) * 3, fy - 40], [fx, fy - 28]], c.tones.red);
    const [x, y] = road(p * 0.95);
    dot(ctx, x, y - 16, 11, c.tones.yellow); shape(ctx, [[x - 8, y - 11], [x + 8, y - 11], [x, y + 3]], c.tones.yellow); dot(ctx, x, y - 16, 4, INK);
  },
  review(ctx, t, c) {
    // A customer gives five stars.
    const loop = t % 5;
    box(ctx, -92, -66, 184, 108, 16, PAPER);
    shape(ctx, [[-50, 38], [-18, 38], [-56, 70]], PAPER);
    at(ctx, -62, -34, 0.5, () => { dot(ctx, 0, 0, 34, c.skin); smiley(ctx, 0, 0, 1, t, c, (chosen()?.stars ?? 5) < 3 ? 'sad' : loop > 2.4 ? 'laugh' : 'smile'); });
    box(ctx, -36, -48, 74, 9, 4, INK);
    box(ctx, -36, -31, 108, 6, 3, GREY);
    const stars = chosen()?.stars ?? 5;
    for (let i = 0; i < 5; i++) { const p = i < stars ? during(loop, 0.5 + i * 0.32, 4.7, 0.2) : 0; star(ctx, -64 + i * 32, 10, 13, '#D5DBE5'); if (p) { ctx.save(); if (stars - i < 1) { ctx.beginPath(); ctx.rect(-80 + i * 32, -8, 16, 36); ctx.clip(); } star(ctx, -64 + i * 32, 10, 13 * p * (1 + 0.15 * during(loop, 2.3, 2.7, 0.15)), '#F5A800'); ctx.restore(); } }
  },
  certificate(ctx, t, c) {
    // A certificate gets its ribbon, and shines.
    const p = smooth(((t % 5) - 0.5) / 0.3) * smooth((5 - (t % 5)) / 0.3);
    box(ctx, -92, -66, 184, 124, 7, c.tones.yellow);
    box(ctx, -83, -57, 166, 106, 4, PAPER);
    box(ctx, -44, -44, 88, 11, 5, INK);
    box(ctx, -60, -22, 120, 6, 3, GREY); box(ctx, -48, -8, 96, 6, 3, GREY);
    line(ctx, Array.from({ length: 14 }, (_, i) => [-66 + i * 4, 28 + Math.sin(i * 1.3) * 4]), 2.6, c.tones.blue);
    at(ctx, 50, 32, 0.4 + 0.6 * p, () => faded(ctx, p, () => { for (const s of [-1, 1]) shape(ctx, [[s * 3, 8], [s * 18, 12], [s * 22, 54], [s * 10, 45], [s * 2, 50]], c.tones.red); star(ctx, 0, 0, 24, c.tones.red, t * 0.2); dot(ctx, 0, 0, 15, c.tones.yellow); tick(ctx, 0, 0, 8, 4, WHITE); }));
  },
  briefcase(ctx, t, c) {
    // Opens, and plans, money and ideas come out.
    const p = during(t % 5, 0.6, 4.6, 0.5);
    [['money', -44], ['idea', 0], ['chart', 44]].forEach(([k, x], i) => {
      const q = smooth(p * 1.6 - i * 0.25);
      const y = 10 - 66 * q + wave(t, 2, i * 0.3) * 4;
      faded(ctx, q, () => {
        if (k === 'money') { dot(ctx, x, y, 18, c.tones.yellow); words(ctx, '$', x, y + 9, 25, INK, 'sans-serif'); }
        else if (k === 'idea') { dot(ctx, x, y - 6, 17, '#FFE37A'); box(ctx, x - 8, y + 9, 16, 11, 3, STEEL); }
        else { box(ctx, x - 19, y - 18, 38, 36, 5, PAPER); [10, 17, 25].forEach((h, j) => box(ctx, x - 13 + j * 10, y + 13 - h, 7, h, 1, c.tones[['blue', 'orange', 'green'][j]])); }
      });
    });
    box(ctx, -26, 4, 52, 26, 9, INK); box(ctx, -17, 13, 34, 20, 4, c.sky);
    box(ctx, -82, 22, 164, 68, 11, '#8D5A34'); box(ctx, -82, 48, 164, 8, 0, '#6E4426'); box(ctx, -13, 44, 26, 17, 4, c.tones.yellow);
  },
  teamwork(ctx, t, c) {
    // Four pieces come together.
    const apart = 24 * (1 - smooth(((t % 5) - 0.6) / 0.9) * smooth((5 - (t % 5)) / 0.6));
    [[-1, -1, 'blue'], [1, -1, 'orange'], [1, 1, 'green'], [-1, 1, 'pink']].forEach(([a, b, n]) => {
      const [x, y] = [a * (31 + apart), b * (31 + apart)];
      box(ctx, x - 31, y - 31, 62, 62, 8, c.tones[n]);
    });
    [[-1, -1, 1, 0, 'blue'], [1, -1, 0, 1, 'orange'], [1, 1, -1, 0, 'green'], [-1, 1, 0, -1, 'pink']].forEach(([a, b, dx, dy, n]) => dot(ctx, a * (31 + apart) + dx * 35, b * (31 + apart) + dy * 35, 12, c.tones[n]));
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => smiley(ctx, a * (34 + apart), b * (34 + apart), 0.6, t + i, c, apart < 3 ? 'laugh' : 'smile'));
    if (apart < 2) for (const [x, y] of [[-84, -84], [84, -84], [84, 84], [-84, 84]]) star(ctx, x, y, 8 + wave(t, 0.7) * 2, c.tones.yellow);
  },
  badge(ctx, t, c) {
    // An employee card swings on its ribbon.
    ctx.save(); ctx.translate(0, -96); ctx.rotate(wave(t, 2.6) * 0.09);
    for (const s of [-1, 1]) line(ctx, [[s * 30, 0], [0, 46]], 10, c.tones.red);
    box(ctx, -9, 38, 18, 17, 4, STEEL);
    box(ctx, -52, 50, 104, 134, 10, PAPER); box(ctx, -52, 50, 104, 24, [10, 10, 0, 0], c.tones.blue);
    ctx.save(); ctx.beginPath(); ctx.roundRect(-29, 82, 58, 56, 6); ctx.clip(); box(ctx, -29, 82, 58, 56, 0, '#CDEBFF'); person(ctx, 0, 118, 0.52, t, c, 'green', 'parted'); ctx.restore();
    box(ctx, -32, 147, 64, 8, 4, INK); box(ctx, -22, 161, 44, 6, 3, GREY);
    ctx.restore();
  },
  countdown(ctx, t, c, family) {
    // 3, 2, 1, go. Launches and offers that end soon.
    const own = chosen();
    const from = own?.from ?? 3;
    const k = Math.floor(t % (from + 1));
    const colors = (left) => ['red', 'yellow', 'green'][Math.min(2, left - 1)];
    const p = t % 1;
    ring(ctx, 0, 0, 78, 13, c.line);
    curve(ctx, 0, 0, 78, -1.57, -1.57 + TAU * (k < from ? 1 - p : 1), 13, k < from ? c.tones[colors(from - k)] : c.tones.green);
    at(ctx, 0, 0, 1 + 0.25 * (1 - smooth(p / 0.25)), () => fit(ctx, k < from ? wordOf(String(from - k)) : own?.end || wordOf('GO!'), 0, k < from ? 32 : 19, k < from ? 92 : 54, 122, c.front, family));
    if (k === from) for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; faded(ctx, 1 - p, () => dot(ctx, Math.cos(a) * (62 - 20 + p * 60), Math.sin(a) * (42 + p * 60), 5, c.tones[['red', 'blue', 'yellow', 'green'][i % 4]])); }
  },
  coupon(ctx, t, c, family) {
    // A voucher is cut out.
    const p = clamp((t % 4.5) / 2.2);
    turned(ctx, 0, wave(t, 2.6) * 3, -0.07, () => {
      box(ctx, -92, -46, 184, 92, 9, c.tones.orange);
      for (const s of [-1, 1]) dot(ctx, 34, s * 46, 11, c.sky);
      for (let i = 0; i < 6; i++) box(ctx, 32.5, -29 + i * 11, 3, 6, 1, WHITE);
      words(ctx, '20%', -30, 8, 46, WHITE, family); words(ctx, 'OFF', -30, 33, 22, WHITE, family);
      heart(ctx, 63, 0, 36, WHITE);
      const x = -92 + 162 * p;
      line(ctx, [[-92, -59], [x, -59]], 3, c.front);
      const open = 0.25 + 0.25 * Math.abs(wave(t, 0.5));
      for (const s of [-1, 1]) { line(ctx, [[x + Math.cos(open) * 24, -59 + s * Math.sin(open) * 24], [x - Math.cos(open) * 14, -59 - s * Math.sin(open) * 14]], 5, STEEL); ring(ctx, x - Math.cos(open) * 21, -59 - s * Math.sin(open) * 21, 6, 4, c.tones.red); }
    });
  },
  checklist(ctx, t, c, family) {
    // Tasks are ticked one after another.
    const loop = t % 5;
    box(ctx, -64, -82, 128, 168, 11, c.brown); sheet(ctx, -54, -68, 108, 144); box(ctx, -26, -94, 52, 25, 7, STEEL);
    const own = chosen()?.list;
    for (let i = 0; i < (own?.length ?? 4); i++) { const p = during(loop, 0.4 + i * 0.7, 4.7, 0.2); const y = -42 + i * 31; box(ctx, -44, y - 10, 20, 20, 5, p > 0.5 ? c.tones.green : '#D5DBE5'); if (p > 0.5) tick(ctx, -34, y, 7, 4, WHITE); if (own) { ctx.font = `700 15px ${family}`; fit(ctx, own[i], -16 + Math.min(64, ctx.measureText(own[i]).width) / 2, y + 5, 15, 64, p > 0.5 ? '#6D7789' : INK, family); } else box(ctx, -15, y - 3.5, [54, 42, 58, 36][i], 7, 3, p > 0.5 ? GREY : INK); }
  },
  abtest(ctx, t, c, family) {
    // Two versions are compared, and one wins.
    const p = t % 5;
    const won = during(p, 2.6, 4.8, 0.3);
    const own = chosen()?.list;
    const win = own && own[0].share > own[1].share ? 0 : 1;
    [[own?.[0].name ?? 'A', -48, 'orange', own ? own[0].share / 100 : 0.42], [own?.[1].name ?? 'B', 48, 'blue', own ? own[1].share / 100 : 0.86]].forEach(([name, x, n, share], i) => {
      const k = i === win ? 1 + 0.07 * won : 1 - 0.06 * won;
      at(ctx, x, -8, k, () => faded(ctx, i === win ? 1 : 1 - 0.4 * won, () => { box(ctx, -38, -70, 76, 114, 9, BEZEL); box(ctx, -32, -63, 64, 100, 4, PAPER); box(ctx, -26, -56, 52, 38, 5, c.tones[n]); fit(ctx, wordOf(name), 0, -27, 30, 48, WHITE, family); box(ctx, -26, -10, 44, 5, 2, GREY); box(ctx, -26, 0, 32, 5, 2, GREY); box(ctx, i ? -26 : -10, 14, i ? 52 : 20, 14, 7, c.tones[n]); }));
      box(ctx, x - 38, 56, 76, 13, 6, c.line); box(ctx, x - 38, 56, 13 + 63 * share * smooth((p - 0.4) / 1.8) * smooth((5 - p) / 0.3), 13, 6, c.tones[n]);
    });
    at(ctx, win ? 80 : -80, -74, won, () => { dot(ctx, 0, 0, 18, c.tones.green); tick(ctx, 0, 0, 10, 5, WHITE); });
  },
  customers(ctx, t, c) {
    // A company in the middle of its customers.
    const nodes = [['girl', 'pigtails', 'pink'], ['man', 'short', 'green'], ['woman', 'bob', 'orange'], ['boy', 'curly', 'blue'], ['old', 'bun', 'purple']];
    nodes.forEach(([, hair, n], i) => {
      const a = -1.57 + (i * TAU) / 5; const [x, y] = [Math.cos(a) * 70, Math.sin(a) * 66];
      line(ctx, [[0, 0], [x, y]], 4, c.line);
      const p = (t / 1.8 + i * 0.2) % 1; heart(ctx, x * (1 - p), y * (1 - p), 15 * Math.sin(p * Math.PI), '#F2646A');
      dot(ctx, x, y, 27, c.tones[n]); ctx.save(); ctx.beginPath(); ctx.arc(x, y, 24, 0, TAU); ctx.clip(); dot(ctx, x, y, 24, PAPER); person(ctx, x, y + 14, 0.42, t + i, c, n, hair, 'laugh'); ctx.restore();
    });
    dot(ctx, 0, 0, 25 + wave(t, 1.4) * 1.5, c.tones.yellow); box(ctx, -12, -13, 24, 26, 2, INK); for (const x of [-7, 2]) for (const y of [-8, 1]) box(ctx, x, y, 5, 5, 1, WHITE);
  },
  brand(ctx, t, c, family) {
    // A logo, colors and letters fall into place.
    const cards = [[-46, -44, () => { shape(ctx, [[0, -24], [22, 14], [-22, 14]], c.tones.blue); dot(ctx, 0, 6, 13, c.tones.yellow); }], [46, -44, () => words(ctx, 'Aa', 0, 14, 42, INK, family)],
      [-46, 44, () => ['red', 'yellow', 'green', 'blue'].forEach((n, i) => dot(ctx, (i % 2 ? 14 : -14), i > 1 ? 14 : -14, 12, c.tones[n]))], [46, 44, () => { box(ctx, -28, -20, 56, 36, 5, c.tones.blue); box(ctx, -20, -10, 24, 5, 2, WHITE); box(ctx, -20, 1, 34, 5, 2, WHITE); }]];
    cards.forEach(([x, y, fn], i) => { const p = round(t, 6, i, 0.45); faded(ctx, p, () => at(ctx, x, y - 24 * (1 - p), 1, () => { box(ctx, -42, -40, 84, 80, 10, PAPER); fn(); })); });
  },
  compliance(ctx, t, c) {
    // Rules are checked under a shield.
    const loop = t % 5;
    sheet(ctx, -80, -78, 108, 146);
    for (let i = 0; i < 4; i++) { const p = during(loop, 0.4 + i * 0.5, 4.7, 0.2); const y = -56 + i * 30; faded(ctx, p, () => tick(ctx, -62, y, 9, 5, '#2FA04A')); box(ctx, -44, y - 3, [58, 46, 54, 40][i], 6, 3, GREY); }
    at(ctx, 42, 24, 0.94 + 0.08 * during(loop, 2.4, 3, 0.25), () => { shape(ctx, [[0, -54], [42, -38], [40, 8], [24, 38], [0, 54], [-24, 38], [-40, 8], [-42, -38]], WHITE); shape(ctx, [[0, -46], [35, -32], [33, 7], [20, 32], [0, 45], [-20, 32], [-33, 7], [-35, -32]], c.tones.blue); if (loop > 2.4) tick(ctx, 0, 0, 20, 9, WHITE); else gear(ctx, 0, 0, 19, 8, t, WHITE, c.tones.blue); });
  },
  contentcalendar(ctx, t, c) {
    // Posts take their place in the month.
    box(ctx, -88, -70, 176, 152, 10, PAPER); box(ctx, -88, -70, 176, 32, [10, 10, 0, 0], c.tones.red);
    for (const x of [-46, 46]) box(ctx, x - 5, -84, 10, 26, 5, STEEL);
    const posts = { 1: 'blue', 4: 'orange', 7: 'green', 10: 'pink', 13: 'purple' };
    for (let i = 0; i < 15; i++) {
      const [x, y] = [-68 + (i % 5) * 34, -16 + Math.floor(i / 5) * 35];
      box(ctx, x - 14, y - 14, 28, 28, 5, '#DDE4EE');
      const k = Object.keys(posts).indexOf(String(i));
      if (k < 0) continue;
      const p = round(t, 6, k, 0.5);
      at(ctx, x, y - 16 * (1 - p), p, () => { box(ctx, -14, -14, 28, 28, 5, c.tones[posts[i]]); if (k % 3 === 0) shape(ctx, [[-5, -7], [-5, 7], [8, 0]], WHITE); else if (k % 3 === 1) heart(ctx, 0, 0, 17, WHITE); else { box(ctx, -8, -6, 16, 4, 2, WHITE); box(ctx, -8, 2, 10, 4, 2, WHITE); } });
    }
  },
});

export const WORK_DEEDS = withBright({
  brainstorming(ctx, t, c, family, who) {
    // Notes with ideas fill a board.
    box(ctx, -96, -94, 192, 96, 7, STEEL); box(ctx, -89, -87, 178, 82, 3, WHITE);
    ['yellow', 'pink', 'blue', 'green'].forEach((n, i) => { const p = round(t, 6, i, 0.7); at(ctx, -64 + i * 43, -47 + (i % 2) * 6, p, () => turned(ctx, 0, 0, [-0.1, 0.07, -0.05, 0.1][i], () => { box(ctx, -18, -18, 36, 36, 2, c.tones[n]); if (i === 2) { dot(ctx, 0, -4, 8, WHITE); box(ctx, -4, 5, 8, 5, 1, WHITE); } else for (const y of [-8, 0, 8]) box(ctx, -11, y - 1.5, y ? 22 : 15, 3, 1, INK); })); });
    at(ctx, 0, 48, 0.6, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'curly', mood: t % 3 > 1.5 ? 'laugh' : 'talk', left: [-50, 62], right: [54, 6 + wave(t, 1.4) * 9] }, who));
    at(ctx, 72, 44 + wave(t, 2) * 3, 0.8, () => { dot(ctx, 0, 0, 17, '#FFD43B'); box(ctx, -7, 14, 14, 11, 3, STEEL); for (const a of [-2.6, -1.57, -0.5]) line(ctx, [[Math.cos(a) * 24, Math.sin(a) * 24], [Math.cos(a) * 32, Math.sin(a) * 32]], 4, '#FFD43B'); });
  },
  signingcontract(ctx, t, c, family, who) {
    // Signs at the bottom of a page.
    const p = clamp((t % 4.5) / 2.6);
    const x = -22 + 44 * p;
    const y = 80 + Math.sin(p * 26) * 4;
    human(ctx, t, c, { shirt: c.tones.gray, hair: 'parted', left: [-52, 74], right: [x + 24, y - 12] }, who);
    box(ctx, -94, 90, 188, 8, 4, c.brown); sheet(ctx, -42, 36, 84, 56);
    for (let i = 0; i < 3; i++) box(ctx, -33, 43 + i * 9, i === 2 ? 40 : 66, 4, 2, GREY);
    if (p > 0.03) faded(ctx, smooth((4.5 - (t % 4.5)) / 0.4), () => line(ctx, Array.from({ length: Math.ceil(p * 40) + 1 }, (_, i) => [-22 + (i / 40) * 44, 80 + Math.sin((i / 40) * 26) * 4]), 2.8, c.tones.blue));
    line(ctx, [[x, y], [x + 26, y - 30]], 6, INK); hand(ctx, c, x + 17, y - 14); hand(ctx, c, -44, 78);
  },
  unboxing(ctx, t, c, family, who) {
    // Opens a parcel, and something shines.
    const p = during(t % 5, 0.8, 4.6, 0.5);
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'bob', mood: p > 0.5 ? 'laugh' : 'smile', left: [-56, 50 - 14 * p], right: [56, 50 - 14 * p] }, who);
    faded(ctx, p, () => { shape(ctx, [[-34, 52], [34, 52], [58, 0], [-58, 0]], 'rgba(255,227,122,.45)'); at(ctx, 0, 48 - 26 * p, 1, () => { box(ctx, -15, -26, 30, 50, 6, BEZEL); box(ctx, -11, -21, 22, 38, 2, '#8FD0FF'); star(ctx, 0, -4, 8, WHITE); }); });
    box(ctx, -46, 50, 92, 46, 4, '#D09A5C'); box(ctx, -7, 50, 14, 46, 0, '#F0CF9A');
    for (const s of [-1, 1]) { shape(ctx, [[s * 46, 50], [s * (46 + 24 * p) - s * 46 * (1 - p), 50 - 13 * p], [s * (46 + 20 * p) - s * 46 * (1 - p), 58 - 13 * p], [s * 46, 57]], '#B97F42'); hand(ctx, c, s * 56, 50 - 14 * p); }
    faded(ctx, p, () => { for (const [x, y, k] of [[-74, -16, 0], [76, -28, 1], [-82, -66, 2], [80, -74, 3]]) star(ctx, x, y, 8 + wave(t, 1, k / 4) * 2.5, c.tones.yellow); });
  },
  goinglive(ctx, t, c, family, who) {
    // Talks to a phone in a ring light. Hearts rise.
    at(ctx, 44, 22, 0.8, () => human(ctx, t, c, { shirt: c.tones.pink, hair: 'long', mood: 'talk', left: [-46, 66], right: [52, 14 + wave(t, 0.9) * 10] }, who));
    line(ctx, [[-52, 14], [-52, 84]], 5, STEEL); for (const s of [-1, 1]) line(ctx, [[-52, 76], [-52 + s * 24, 94]], 5, STEEL);
    faded(ctx, 0.25, () => dot(ctx, -52, -28, 45, '#FFE9A3')); ring(ctx, -52, -28, 37, 9, '#FFF3C4');
    box(ctx, -66, -54, 28, 52, 5, BEZEL); dot(ctx, -52, -46, 3, GREY);
    if (t % 1.2 < 0.85) { box(ctx, -92, -96, 48, 20, 5, '#F2374A'); words(ctx, 'LIVE', -68, -81, 15, WHITE, family); }
    for (let i = 0; i < 4; i++) { const p = (t / 2.6 + i / 4) % 1; faded(ctx, Math.sin(p * Math.PI), () => heart(ctx, 88 + wave(p, 1, i * 0.3) * 6, 50 - p * 130, 19, c.tones[['red', 'pink', 'orange', 'purple'][i]])); }
  },
  welcoming(ctx, t, c, family, who) {
    // Opens a door and waves. New employees, new customers.
    box(ctx, -92, -88, 82, 178, 4, c.brown); box(ctx, -84, -80, 66, 170, 2, '#FFE9A3');
    shape(ctx, [[-84, -80], [-62, -66], [-62, 84], [-84, 90]], '#8D5A34'); dot(ctx, -67, 14, 4, '#FFD43B');
    at(ctx, 20, 26, 0.74, () => human(ctx, t, c, { shirt: c.tones.green, hair: 'bun', mood: 'laugh', raise: 1, left: [-64, 40] }, who));
    faded(ctx, 0.9, () => { box(ctx, -8, -96, 104, 28, 13, c.tones.blue); words(ctx, 'WELCOME', 44, -76, 18, WHITE, family); });
    line(ctx, [[-96, 92], [96, 92]], 5, c.line);
  },
  packing(ctx, t, c, family, who) {
    // Puts goods into a box for an order.
    const p = (t % 2.4) / 2.4;
    const down = smooth(p / 0.55);
    const y = 6 + 44 * down;
    const n = ['red', 'blue', 'yellow'][Math.floor(t / 2.4) % 3];
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'short', left: [-32, y + 4], right: [32, y + 4] }, who);
    if (p < 0.62) { box(ctx, -22, y - 14, 44, 34, 5, c.tones[n]); box(ctx, -22, y - 2, 44, 7, 0, WHITE); for (const s of [-1, 1]) hand(ctx, c, s * 28, y + 4); }
    box(ctx, -54, 48, 108, 48, 4, '#D09A5C'); for (const s of [-1, 1]) shape(ctx, [[s * 54, 48], [s * 78, 58], [s * 74, 66], [s * 54, 57]], '#B97F42');
    box(ctx, 10, 66, 34, 21, 2, PAPER); for (let i = 0; i < 6; i++) box(ctx, 15 + i * 4.4, 70, i % 2 ? 1.6 : 2.8, 13, 0, INK);
    heart(ctx, -30, 74, 23, '#B97F42');
  },
  supporting(ctx, t, c, family, who) {
    // Answers customers with a headset. A problem becomes a tick.
    const p = t % 5;
    human(ctx, t, c, { shirt: c.tones.green, hair: 'bob', mood: p < 2.6 ? 'talk' : 'laugh', left: [-46, 70], right: [46, 70], head: () => { curve(ctx, 0, -4, 41, Math.PI * 1.04, Math.PI * 1.96, 6, BEZEL); for (const s of [-1, 1]) box(ctx, s * 41 - 6, -8, 12, 23, 5, BEZEL); curve(ctx, -14, 12, 27, 1.6, 3, 4, BEZEL); dot(ctx, -12, 38, 5, BEZEL); } }, who);
    box(ctx, -52, 74, 104, 20, 5, STEEL); box(ctx, -46, 78, 92, 11, 2, PAPER);
    at(ctx, -72, -54, during(p, 0.2, 4.8, 0.25), () => { box(ctx, -24, -20, 48, 38, 11, c.tones.orange); shape(ctx, [[2, 14], [18, 14], [22, 30]], c.tones.orange); words(ctx, '?', 0, 11, 30, WHITE, family); });
    at(ctx, 72, -54, during(p, 2.2, 4.8, 0.25), () => { box(ctx, -24, -20, 48, 38, 11, '#40B35A'); shape(ctx, [[-2, 14], [-18, 14], [-22, 30]], '#40B35A'); tick(ctx, 0, 0, 12, 6, WHITE); });
  },
  cuttingribbon(ctx, t, c, family, who) {
    // Cuts a ribbon. Openings and launches.
    const p = t % 4.5;
    const cut = smooth((p - 1.4) / 0.5) * smooth((4.5 - p) / 0.4);
    const open = p < 1.5 ? 0.45 : 0.1;
    human(ctx, t, c, { shirt: c.tones.blue, hair: 'parted', mood: cut > 0.4 ? 'laugh' : 'smile', left: [-52, 66], right: [32, 54] }, who);
    for (const s of [-1, 1]) { ctx.lineCap = 'butt'; line(ctx, [[s * 96, 34], [s * (4 + 42 * cut), 38 + 40 * cut]], 14, '#F2374A'); box(ctx, s * 90 - 5, 14, 10, 80, 3, c.tones.yellow); dot(ctx, s * 90, 12, 8, c.tones.yellow); }
    turned(ctx, 6, 42, 0.3, () => { for (const s of [-1, 1]) line(ctx, [[-28, s * 28 * open], [16, -s * 16 * open]], 6, STEEL); }); hand(ctx, c, 30, 53, 11);
    faded(ctx, cut, () => { for (let i = 0; i < 14; i++) { const q = (p - 1.5) / 2.6; box(ctx, -88 + i * 13.5 + Math.sin(i * 7 + t * 2) * 5, -92 + ((i * 41) % 60) + q * 60, 7, 7, 1, c.tones[['yellow', 'pink', 'green', 'orange'][i % 4]]); } });
  },
  planning(ctx, t, c, family, who) {
    // Moves tasks from left to right.
    box(ctx, -98, -94, 196, 100, 7, PAPER);
    ['orange', 'blue', 'green'].forEach((n, i) => { box(ctx, -91 + i * 63, -87, 57, 86, 5, '#DDE4EE'); box(ctx, -86 + i * 63, -82, 47, 8, 3, c.tones[n]); });
    const k = t % 6;
    const x = -62 + 63 * (smooth((k - 0.8) / 0.9) + smooth((k - 2.8) / 0.9)) ;
    const y = -26 - 4 * (during(k, 0.8, 1.7, 0.2) + during(k, 2.8, 3.7, 0.2));
    box(ctx, -83, -66, 41, 20, 3, WHITE); box(ctx, 43, -66, 41, 20, 3, WHITE); tick(ctx, 63, -56, 6, 3.5, '#40B35A');
    faded(ctx, smooth(k / 0.3) * smooth((6 - k) / 0.3), () => { box(ctx, x - 21, y - 11, 42, 22, 3, '#FFD43B'); box(ctx, x - 14, y - 4, 26, 4, 2, INK); if (k > 3.8) tick(ctx, x + 10, y + 5, 6, 3.5, '#2B8A43'); });
    const h = [x + 8, y + 15];
    at(ctx, 0, 50, 0.6, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'long', ...(h[0] < 4 ? { left: [h[0] / 0.6, (h[1] - 50) / 0.6], right: [50, 62] } : { left: [-50, 62], right: [h[0] / 0.6, (h[1] - 50) / 0.6] }) }, who)); hand(ctx, c, ...h, 7.5);
  },
  posting(ctx, t, c, family, who) {
    // Shares a post, and likes and comments come in.
    const p = t % 5;
    const send = smooth((p - 0.7) / 0.5);
    at(ctx, 42, 30, 0.74, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'bun', mood: p > 1.6 ? 'laugh' : 'smile', left: [-26, 56], right: [22, 58] }, who));
    box(ctx, 24, 48, 28, 44, 5, BEZEL); dot(ctx, 32, 55, 3, GREY); for (const [x, y] of [[24, 73], [55, 74]]) hand(ctx, c, x, y, 7.5);
    faded(ctx, smooth((5 - p) / 0.3) * clamp(send * 2), () => at(ctx, 24 - 70 * send, 40 - 64 * send, 0.2 + 0.8 * send, () => { box(ctx, -46, -56, 92, 104, 8, PAPER); dot(ctx, -34, -44, 7, c.tones.blue); box(ctx, -22, -47, 42, 6, 3, INK); box(ctx, -38, -31, 76, 48, 4, '#8FD0FF'); shape(ctx, [[-38, 17], [-10, -14], [10, 17]], '#5CC46F'); dot(ctx, 20, -16, 8, '#FFD43B'); heart(ctx, -30, 32, 18, '#F2374A'); box(ctx, -14, 29, 48, 6, 3, GREY); }));
    ['red', 'blue', 'green'].forEach((n, i) => { const q = during(p, 1.6 + i * 0.5, 4.7, 0.2); at(ctx, [-90, -2, -84][i], [-66, -86, 26][i], q, () => { dot(ctx, 0, 0, 14, c.tones[n]); if (!i) heart(ctx, 0, 0, 17, WHITE); else if (i === 1) { shape(ctx, [[-3, 9], [-8, 0], [-3, -1], [0, -9], [4, -8], [3, -1], [9, -1], [7, 9]], WHITE); } else { box(ctx, -8, -6, 16, 10, 4, WHITE); shape(ctx, [[-4, 2], [2, 2], [-5, 9]], WHITE); } }); });
  },
  hiring(ctx, t, c, family, who) {
    // Holds up a sign for a job.
    const s = wave(t, 1.8) * 2.5;
    human(ctx, t, c, { shirt: c.tones.purple, hair: 'curly', mood: t % 4 > 2 ? 'laugh' : 'talk', left: [-62, 56 + s], right: [62, 56 + s] }, who);
    box(ctx, -78, 30 + s, 156, 62, 8, c.tones.yellow); box(ctx, -72, 36 + s, 144, 50, 5, PAPER);
    words(ctx, "WE'RE", 0, 57 + s, 18, INK, family); words(ctx, 'HIRING', 0, 80 + s, 27, '#D9303F', family);
    for (const k of [-1, 1]) hand(ctx, c, k * 78, 58 + s);
    for (const [x, y, k] of [[-76, -46, 0], [78, -58, 0.4]]) star(ctx, x, y, 10 + wave(t, 1.1, k) * 3, c.tones.orange);
  },
});
