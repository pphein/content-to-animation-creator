// More pictures: animals, fish, fruits, vegetables, vehicles and shapes. Like the ones in
// motion-objects.js they keep their own colors, and each fits a box from -100 to 100.
import { INK } from './motion-bright.js';
import { curve } from './motion-figure.js';
import { LEAF, RED, SHINE, STEM, leaf, oval, path } from './motion-objects.js';
import { TAU, at, box, dot, line, ring, shape, wave } from './motion-parts.js';
import { styledDot } from './comic.js';

const WHITE = '#FFFFFF';
const eye = (ctx, x, y, r = 6.5) => { if (styledDot(ctx, x, y, r)) return; dot(ctx, x, y, r, INK); dot(ctx, x + r * 0.3, y - r * 0.35, r * 0.32, WHITE); };
const eyes = (ctx, x, y, r) => { for (const n of [-1, 1]) eye(ctx, n * x, y, r); };
const smile = (ctx, x, y, r = 10, width = 3.8) => curve(ctx, x, y, r, 0.4, Math.PI - 0.4, width, INK);
const both = (draw) => { for (const n of [-1, 1]) draw(n); };
const inside = (ctx, outline, draw) => { ctx.save(); ctx.beginPath(); outline(); ctx.clip(); draw(); ctx.restore(); };
const turned = (ctx, x, y, angle, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); draw(); ctx.restore(); };

// ---- animals ----
export const WILD = {
  wolf(ctx, t) {
    const e = wave(t, 2) * 3;
    both((n) => { shape(ctx, [[n * 20, -44], [n * 52, -92 + e * n], [n * 62, -20]], '#6F7F95'); shape(ctx, [[n * 34, -46], [n * 50, -74 + e * n], [n * 54, -30]], '#F2B8B5'); });
    shape(ctx, [[-60, -34], [60, -34], [74, 20], [44, 42], [0, 82], [-44, 42], [-74, 20]], '#8696AC');
    both((n) => shape(ctx, [[n * 72, 20], [n * 26, 6], [0, 30], [0, 80], [n * 44, 42]], '#E9EEF5'));
    both((n) => { oval(ctx, n * 27, -6, 10, 8, '#FFD43B', n * 0.3); dot(ctx, n * 26, -6, 4.6, INK); }); oval(ctx, 0, 40, 12, 9, INK); smile(ctx, 0, 50, 13);
  },
  deer(ctx, t) {
    const e = wave(t, 1.8) * 0.12;
    both((n) => { line(ctx, [[n * 16, -44], [n * 34, -92]], 7, STEM); line(ctx, [[n * 25, -68], [n * 52, -82]], 6, STEM); line(ctx, [[n * 21, -58], [n * 46, -58]], 6, STEM); turned(ctx, n * 40, -22, n * (0.3 + e), () => { oval(ctx, n * 20, 0, 24, 11, '#B9773F'); oval(ctx, n * 20, 0, 15, 6, '#F6D9B8'); }); });
    oval(ctx, 0, 4, 42, 52, '#C98A4F'); oval(ctx, 0, 40, 28, 28, '#F6E3CB'); for (const [x, y] of [[-12, -32], [10, -36], [0, -22]]) dot(ctx, x, y, 4, '#F6E3CB');
    eyes(ctx, 21, -2, 7.5); oval(ctx, 0, 32, 10, 7, INK); smile(ctx, 0, 40, 10);
  },
  camel(ctx, t) {
    const n = wave(t, 2.4) * 3;
    for (const x of [-52, -30, 14, 34]) box(ctx, x, 20, 11, 66, 5, '#B98243');
    path(ctx, '#D9A25C', () => { ctx.moveTo(-66, 36); ctx.bezierCurveTo(-72, -20, -50, -22, -40, -24); ctx.bezierCurveTo(-28, -84, -6, -60, -2, -24); ctx.bezierCurveTo(6, -76, 32, -60, 34, -14); ctx.bezierCurveTo(62, 0, 48, -60, 56 + n, -66); ctx.lineTo(76 + n, -58); ctx.bezierCurveTo(76, 10, 62, 40, 40, 42); });
    oval(ctx, 74 + n, -66, 22, 14, '#D9A25C', 0.15); shape(ctx, [[56 + n, -74], [58 + n, -92], [68 + n, -76]], '#B98243'); eye(ctx, 72 + n, -71, 4.5); curve(ctx, 86 + n, -64, 7, 0.8, 2.6, 3, INK); line(ctx, [[-66, 10], [-80, 30 + n * 2]], 6, '#B98243');
  },
  kangaroo(ctx, t) {
    const j = Math.abs(wave(t, 1.4)) * 10;
    at(ctx, 0, 6 - j, 1, () => {
      line(ctx, [[-30, 58], [-66, 72], [-90, 56]], 14, '#B06F3A'); oval(ctx, -8, 34, 40, 46, '#C98247'); oval(ctx, 6, 42, 24, 30, '#F3D6B0');
      line(ctx, [[-16, 66], [6, 84], [40, 84]], 14, '#B06F3A'); path(ctx, '#C98247', () => { ctx.moveTo(-36, 12); ctx.quadraticCurveTo(-8, -20, 6, -40); ctx.lineTo(34, -30); ctx.quadraticCurveTo(24, 10, 28, 30); });
      curve(ctx, 6, 40, 20, 0.1, Math.PI - 0.1, 4, '#B06F3A'); dot(ctx, 6, 34, 12, '#D99A62'); both((n) => { oval(ctx, 6 + n * 8, 22, 4, 9, '#D99A62', n * 0.3); dot(ctx, 6 + n * 4, 33, 2, INK); });
      for (const x of [14, 32]) oval(ctx, x, -76, 7, 20, '#B06F3A', (x - 23) * 0.02); oval(ctx, 32, -46, 27, 19, '#C98247', 0.15); eye(ctx, 32, -52, 5); dot(ctx, 56, -44, 5, INK); line(ctx, [[22, 0], [42, 10]], 9, '#B06F3A');
    });
  },
  koala(ctx, t) {
    const b = wave(t, 2.6) * 2;
    both((n) => { dot(ctx, n * 58, -34 + b, 32, '#93A1B5'); dot(ctx, n * 58, -32 + b, 19, '#F3C6CF'); }); oval(ctx, 0, 6, 60, 56, '#A9B6C8'); oval(ctx, 0, 14, 14, 24, '#3C3547'); eyes(ctx, 32, 0, 7.5); smile(ctx, 0, 36, 13); both((n) => oval(ctx, n * 40, 22, 9, 6, '#F3C6CF'));
  },
  hippo(ctx, t) {
    const e = wave(t, 1.6) * 3;
    both((n) => { oval(ctx, n * 38, -60 + e * n, 13, 15, '#8A7FA8'); oval(ctx, n * 38, -58 + e * n, 7, 8, '#F2B8C6'); }); oval(ctx, 0, -14, 50, 48, '#A094BF'); oval(ctx, 0, 38, 74, 42, '#B4A9CF');
    eyes(ctx, 24, -22, 7.5); both((n) => { oval(ctx, n * 26, 20, 7, 9, '#6E6390'); box(ctx, n * 24 - 6, 50, 12, 15, 3, WHITE); }); curve(ctx, 0, 12, 48, 0.75, Math.PI - 0.75, 4.5, '#6E6390');
  },
  rhino(ctx, t) {
    const e = wave(t, 1.9) * 3;
    both((n) => oval(ctx, n * 46, -52 + e * n, 14, 24, '#7E8B9C', n * 0.4)); oval(ctx, 0, -10, 52, 50, '#98A5B6'); oval(ctx, 0, 40, 46, 38, '#AAB6C5');
    shape(ctx, [[-17, 24], [17, 24], [0, -52]], '#F4EAD5'); shape(ctx, [[-10, -30], [10, -30], [0, -62]], '#E3D5B8'); eyes(ctx, 32, -10, 7); both((n) => oval(ctx, n * 22, 44, 5, 7, '#5F6B7B')); smile(ctx, 0, 52, 14);
  },
  hedgehog(ctx, t) {
    const s = wave(t, 1.6) * 2;
    for (let i = 0; i < 13; i++) { const a = Math.PI * 0.86 + i * 0.112 * Math.PI; shape(ctx, [[14 + Math.cos(a - 0.16) * 60, 26 + Math.sin(a - 0.16) * 60], [14 + Math.cos(a) * (88 + s), 26 + Math.sin(a) * (88 + s)], [14 + Math.cos(a + 0.16) * 60, 26 + Math.sin(a + 0.16) * 60]], '#6E4A32'); }
    path(ctx, '#8A5E40', () => ctx.arc(14, 32, 66, Math.PI * 0.92, TAU * 1.03)); path(ctx, '#F0CDA2', () => { ctx.moveTo(-92, 40); ctx.quadraticCurveTo(-46, -18, -16, 6); ctx.quadraticCurveTo(-8, 40, 74, 44); ctx.quadraticCurveTo(70, 68, -30, 66); ctx.quadraticCurveTo(-70, 64, -92, 40); });
    dot(ctx, -91, 38, 8, INK); eye(ctx, -50, 22, 6); curve(ctx, -64, 44, 10, 0.3, 1.8, 3.4, INK); for (const x of [-26, 40]) oval(ctx, x, 70, 13, 7, '#D9A877'); oval(ctx, -20, 2, 11, 12, '#E0B083');
  },
  bat(ctx, t) {
    const f = wave(t, 0.7) * 14;
    both((n) => path(ctx, '#5B4A86', () => { ctx.moveTo(n * 18, -8); ctx.quadraticCurveTo(n * 50, -58 - f, n * 96, -34 - f); ctx.quadraticCurveTo(n * 88, 4, n * 86, 26 - f * 0.4); ctx.quadraticCurveTo(n * 68, 8, n * 56, 32); ctx.quadraticCurveTo(n * 40, 12, n * 18, 34); }));
    both((n) => { shape(ctx, [[n * 6, -40], [n * 26, -72], [n * 32, -28]], '#77659F'); shape(ctx, [[n * 14, -42], [n * 24, -60], [n * 27, -34]], '#F2B8C6'); }); oval(ctx, 0, 14, 28, 38, '#77659F'); dot(ctx, 0, -20, 32, '#77659F');
    both((n) => { dot(ctx, n * 12, -24, 8.5, WHITE); dot(ctx, n * 11, -23, 4.6, INK); shape(ctx, [[n * 5, -7], [n * 11, -7], [n * 8, 3]], WHITE); }); curve(ctx, 0, -14, 12, 0.5, Math.PI - 0.5, 3.4, INK);
  },
  buffalo(ctx, t) {
    const e = wave(t, 1.8) * 0.12;
    both((n) => { curve(ctx, n * 32, -54, 40, n > 0 ? -0.9 : Math.PI - 1.2, n > 0 ? 1.2 : Math.PI + 0.9, 15, '#D8CDB8'); turned(ctx, n * 42, -12, n * (0.35 + e), () => oval(ctx, n * 20, 0, 24, 11, '#4C5160')); });
    oval(ctx, 0, -4, 46, 48, '#5E6475'); oval(ctx, 0, 46, 38, 30, '#7A8193'); eyes(ctx, 26, -8, 7); both((n) => oval(ctx, n * 15, 42, 6, 8, '#3A3F4C')); smile(ctx, 0, 54, 14); path(ctx, '#4C5160', () => { ctx.moveTo(-24, -48); ctx.quadraticCurveTo(0, -66, 24, -48); ctx.quadraticCurveTo(0, -18, -24, -48); });
  },
  donkey(ctx, t) {
    const e = wave(t, 2.2) * 0.1;
    both((n) => turned(ctx, n * 26, -42, n * (0.28 + e), () => { oval(ctx, 0, -24, 14, 34, '#8792A3'); oval(ctx, 0, -22, 7, 24, '#F2C9C4'); })); box(ctx, -38, -56, 76, 120, [36, 36, 30, 30], '#9CA7B7'); oval(ctx, 0, 54, 40, 30, '#EDF0F4');
    for (const x of [-10, 0, 10]) line(ctx, [[x * 0.5, -56], [x * 1.3, -36]], 9, '#4C5160'); eyes(ctx, 22, -6, 7.5); both((n) => oval(ctx, n * 14, 48, 5, 7, '#5F6B7B')); smile(ctx, 0, 60, 14);
  },
  raccoon(ctx, t) {
    const e = wave(t, 1.8) * 3;
    both((n) => { dot(ctx, n * 46, -46 + e * n, 21, '#6F7888'); dot(ctx, n * 46, -44 + e * n, 11, '#E9EEF5'); }); oval(ctx, 0, 6, 66, 56, '#9BA6B6'); both((n) => { oval(ctx, n * 30, 2, 27, 18, '#3C4252', n * 0.35); oval(ctx, n * 30, -20, 22, 6, '#E9EEF5', n * 0.25); }); oval(ctx, 0, 34, 28, 22, '#E9EEF5');
    both((n) => { dot(ctx, n * 27, 0, 8.5, WHITE); dot(ctx, n * 26, 1, 5, INK); }); oval(ctx, 0, 24, 10, 7, INK); smile(ctx, 0, 34, 10);
  },
  hamster(ctx, t) {
    const c = 1 + Math.abs(wave(t, 0.9)) * 0.08;
    both((n) => { dot(ctx, n * 42, -52, 18, '#D98F45'); dot(ctx, n * 42, -50, 10, '#F7C6C2'); }); oval(ctx, 0, 6, 66, 62, '#EDAA5F'); both((n) => oval(ctx, n * 34, 28, 32 * c, 28 * c, '#FFF3E2')); oval(ctx, 0, 30, 24, 28, '#FFF3E2'); eyes(ctx, 26, -10, 8.5); oval(ctx, 0, 10, 7, 5, '#E2777B'); smile(ctx, 0, 14, 9); box(ctx, -7, 24, 14, 10, 3, WHITE); both((n) => oval(ctx, n * 46, 16, 8, 5, '#F7B2AE'));
  },
  lizard(ctx, t) {
    const w = wave(t, 1.6) * 8;
    ctx.lineCap = 'round'; for (const [x, y, d] of [[-26, -4, -1], [-26, -4, 1], [24, 8, -1], [24, 8, 1]]) line(ctx, [[x, y], [x + 8, y + d * 32], [x - 8, y + d * 44]], 9, '#3E9A56');
    for (let i = 0; i < 12; i++) dot(ctx, 34 + i * 5.2, 8 + Math.sin(i * 0.42) * 14 + (w * i) / 11, 15 - i * 1.1, '#52B96B'); oval(ctx, 0, 2, 44, 21, '#52B96B', 0.12); oval(ctx, -58, -8, 32, 23, '#52B96B', 0.1); for (const [x, y] of [[-20, -6], [0, 4], [18, -2], [32, 10]]) dot(ctx, x, y, 5.5, '#FFD43B');
    both((n) => { dot(ctx, -62, -8 + n * 17, 9, WHITE); dot(ctx, -64, -8 + n * 17, 5, INK); });
  },
  parrot(ctx, t) {
    const f = wave(t, 1.2) * 0.1;
    line(ctx, [[-70, 70], [70, 70]], 11, STEM); for (const [x, c] of [[-14, '#2F7FD6'], [-2, '#FFD43B'], [10, RED]]) line(ctx, [[x + 4, 40], [x - 14, 92]], 11, c); oval(ctx, 4, 12, 36, 52, RED, 0.15); turned(ctx, 20, -10, 0.2 + f, () => { oval(ctx, 0, 24, 18, 40, '#2F7FD6'); oval(ctx, -2, 14, 14, 24, '#FFD43B'); });
    dot(ctx, -8, -50, 32, RED); oval(ctx, -20, -48, 17, 15, '#FFF6EC'); eye(ctx, -18, -52, 6); path(ctx, '#3C3547', () => { ctx.moveTo(-34, -62); ctx.quadraticCurveTo(-66, -54, -50, -22); ctx.quadraticCurveTo(-46, -38, -32, -38); }); for (const x of [-6, 12]) line(ctx, [[x, 62], [x, 74]], 8, '#6E6390');
  },
  peacock(ctx, t) {
    const s = 1 + wave(t, 2.4) * 0.03;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * 0.12); const [x, y] = [Math.cos(a) * 78 * s, 26 + Math.sin(a) * 100 * s]; line(ctx, [[0, 36], [x, y]], 13, '#2E9E6B'); oval(ctx, x, y, 15, 19, '#40C08A', a + Math.PI / 2); dot(ctx, x, y, 9, '#FFD43B'); dot(ctx, x, y, 5.5, '#2447B8'); }
    path(ctx, '#2F6FE0', () => { ctx.moveTo(-11, -34); ctx.quadraticCurveTo(-14, 6, -30, 40); ctx.quadraticCurveTo(0, 86, 30, 40); ctx.quadraticCurveTo(14, 6, 11, -34); }); dot(ctx, 0, -38, 20, '#2F6FE0'); for (const x of [-9, 0, 9]) { line(ctx, [[0, -54], [x, -72]], 3, '#2447B8'); dot(ctx, x, -74, 4, '#40C08A'); } eyes(ctx, 8, -42, 4.5); shape(ctx, [[-5, -34], [5, -34], [0, -22]], '#F5A800'); for (const x of [-9, 9]) line(ctx, [[x, 62], [x, 84]], 5, '#F5A800');
  },
  flamingo(ctx, t) {
    const n = wave(t, 2.6) * 3;
    line(ctx, [[4, 30], [4, 90], [-10, 90]], 5, '#E0607E'); line(ctx, [[18, 30], [34, 54], [10, 62]], 5, '#E0607E'); oval(ctx, 16, 14, 46, 29, '#FF8FB1', -0.12); oval(ctx, 28, 12, 30, 17, '#F2668F', 0.1);
    ctx.lineCap = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#FF8FB1'; ctx.beginPath(); ctx.moveTo(-22, 12); ctx.bezierCurveTo(-66, -4, 6 + n, -36, -26 + n, -68); ctx.stroke(); dot(ctx, -30 + n, -70, 16, '#FF8FB1'); path(ctx, '#FFE3EA', () => { ctx.moveTo(-42 + n, -78); ctx.quadraticCurveTo(-66 + n, -74, -62 + n, -50); ctx.lineTo(-42 + n, -62); }); shape(ctx, [[-64 + n, -62], [-62 + n, -46], [-52 + n, -56]], INK); eye(ctx, -32 + n, -74, 4.4);
  },
  swan(ctx, t) {
    const b = wave(t, 2.4) * 3;
    at(ctx, 0, b, 1, () => { path(ctx, '#F7FAFF', () => { ctx.moveTo(-50, 22); ctx.bezierCurveTo(-10, -6, 40, 10, 88, -22); ctx.quadraticCurveTo(80, 66, 6, 64); ctx.quadraticCurveTo(-54, 62, -50, 22); }); path(ctx, '#DCE6F5', () => { ctx.moveTo(-10, 26); ctx.quadraticCurveTo(40, 22, 74, -2); ctx.quadraticCurveTo(58, 50, 4, 46); });
      ctx.lineCap = 'round'; ctx.lineWidth = 17; ctx.strokeStyle = '#F7FAFF'; ctx.beginPath(); ctx.moveTo(-40, 34); ctx.bezierCurveTo(-76, -10, 0, -34, -38, -66); ctx.stroke(); oval(ctx, -46, -66, 19, 15, '#F7FAFF'); shape(ctx, [[-60, -72], [-88, -58], [-58, -56]], '#F5A800'); eye(ctx, -48, -70, 4.4); });
    for (const y of [68, 82]) line(ctx, [[-76 + y / 4, y], [-30, y + wave(t, 1.6) * 3], [20, y], [76 - y / 4, y + wave(t, 1.6) * 3]], 6, '#5BB3FA');
  },
  eagle(ctx, t) {
    const f = wave(t, 1.6) * 12;
    both((n) => path(ctx, '#7A5232', () => { ctx.moveTo(n * 14, -10); ctx.quadraticCurveTo(n * 50, -60 - f, n * 98, -44 - f); ctx.lineTo(n * 88, -20 - f * 0.8); ctx.lineTo(n * 92, -8 - f * 0.7); ctx.lineTo(n * 74, 8 - f * 0.4); ctx.lineTo(n * 72, 22); ctx.quadraticCurveTo(n * 40, 34, n * 14, 32); }));
    shape(ctx, [[-16, 40], [16, 40], [26, 84], [0, 76], [-26, 84]], '#F7FAFF'); oval(ctx, 0, 16, 27, 40, '#8D6239'); dot(ctx, 0, -34, 26, '#F7FAFF'); both((n) => { line(ctx, [[n * 16, -46], [n * 6, -41]], 4.5, INK); eye(ctx, n * 10, -36, 4.8); }); path(ctx, '#F5A800', () => { ctx.moveTo(-9, -28); ctx.quadraticCurveTo(0, -36, 9, -28); ctx.quadraticCurveTo(6, -14, 0, -6); ctx.quadraticCurveTo(-6, -14, -9, -28); });
  },
};
export const INSECTS = {
  spider(ctx, t) {
    const y = wave(t, 2.6) * 8;
    line(ctx, [[0, -100], [0, -20 + y]], 3, '#C9D3E0'); both((n) => { for (let i = 0; i < 4; i++) { const k = wave(t, 1, i * 0.25) * 4; line(ctx, [[n * 26, 12 + y + i * 7], [n * 62, -20 + y + i * 20 + k], [n * 78, 14 + y + i * 21]], 6, '#4A3F63'); } });
    dot(ctx, 0, 20 + y, 40, '#6B5A94'); dot(ctx, 0, 48 + y, 6, '#8E7CBB'); both((n) => { dot(ctx, n * 14, 8 + y, 12, WHITE); dot(ctx, n * 13, 10 + y, 6, INK); }); smile(ctx, 0, 24 + y, 13);
  },
  scorpion(ctx, t) {
    const [c, k] = ['#C2612C', wave(t, 1.6) * 6];
    both((n) => { for (const x of [-10, 8, 26]) line(ctx, [[x, 30], [x + 4, 30 + n * 26], [x - 6, 30 + n * 40]], 6, '#9A4418'); line(ctx, [[-34, 30 + n * 12], [-62, 30 + n * 32]], 9, c); curve(ctx, -74, 30 + n * 34, 13, 3.6, 8.4, 10, c); });
    [[46, 24], [66, 8], [72, -16], [64, -40], [44, -54 + k]].forEach(([x, y], i) => dot(ctx, x, y, 14 - i, i % 2 ? '#D9783F' : c)); shape(ctx, [[38, -64 + k], [46, -46 + k], [14, -46 + k * 1.6]], '#5B2A12'); oval(ctx, 6, 30, 46, 23, c); for (const x of [-6, 12, 28]) line(ctx, [[x, 14], [x, 46]], 4, '#9A4418'); both((n) => eye(ctx, -28, 30 + n * 8, 4.4));
  },
  caterpillar(ctx, t) {
    for (let i = 5; i >= 1; i--) { const y = 26 + wave(t, 1.4, i * 0.18) * 9; for (const x of [-7, 7]) line(ctx, [[-52 + i * 26 + x, y + 18], [-52 + i * 26 + x, y + 32]], 6, INK); dot(ctx, -52 + i * 26, y, 23, i % 2 ? '#7CCB5C' : '#4FAF4A'); }
    const y = 4 + wave(t, 1.4) * 5; both((n) => { line(ctx, [[-54 + n * 10, y - 26], [-54 + n * 20, y - 52]], 5, INK); dot(ctx, -54 + n * 20, y - 54, 7, RED); }); dot(ctx, -54, y, 34, '#A5DE6E'); both((n) => eye(ctx, -58 + n * 12, y - 5, 5.5)); smile(ctx, -58, y + 5, 11); dot(ctx, -34, y + 8, 6, '#F7B2AE');
  },
  dragonfly(ctx, t) {
    const f = wave(t, 0.14) * 0.09;
    both((n) => { turned(ctx, 0, -26, n * (0.12 + f), () => oval(ctx, n * 50, 0, 46, 12, '#BFE6FFDD')); turned(ctx, 0, -10, n * (0.42 - f), () => oval(ctx, n * 44, 4, 40, 11, '#A5D8F7DD')); }); for (let i = 0; i < 6; i++) dot(ctx, 0, 8 + i * 15, 9 - i * 0.7, i % 2 ? '#1F8F7A' : '#2FB89C'); oval(ctx, 0, -16, 15, 26, '#2FB89C'); dot(ctx, 0, -52, 19, '#2FB89C'); both((n) => { dot(ctx, n * 15, -58, 12, RED); dot(ctx, n * 17, -61, 3.5, SHINE); }); smile(ctx, 0, -48, 7, 3);
  },
  grasshopper(ctx, t) {
    const j = Math.max(0, wave(t, 1.8)) * 14;
    at(ctx, 0, 8 - j, 1, () => { line(ctx, [[30, 22], [58, -34], [80, 54], [94, 54]], 9, '#3E8E3C'); for (const x of [-34, -8]) line(ctx, [[x, 26], [x - 10, 44], [x - 4, 56]], 6, '#3E8E3C'); path(ctx, '#74C652', () => { ctx.moveTo(-44, -18); ctx.quadraticCurveTo(40, -22, 92, 22); ctx.quadraticCurveTo(20, 48, -44, 30); }); path(ctx, '#4FAF4A', () => { ctx.moveTo(-26, -14); ctx.quadraticCurveTo(40, -24, 88, 18); ctx.quadraticCurveTo(20, 20, -26, 4); }); oval(ctx, -54, -2, 23, 27, '#8AD564', -0.2); for (const x of [0, 14]) line(ctx, [[-62 + x, -26], [-80 + x * 2, -66]], 4, '#3E8E3C'); eye(ctx, -58, -8, 7); curve(ctx, -64, 6, 9, 0.4, 2, 3.4, INK); });
  },
};

// ---- fish and the sea ----
// Swims to the left. `marks` are drawn on the body only.
function fish(ctx, t, { body, fin, belly, rx = 62, ry = 40, marks, top = 1, tail = 1 }) {
  const w = wave(t, 0.9) * 7;
  shape(ctx, [[rx * 0.7, 2], [rx + 34, -32 * tail + w], [rx + 20, 2 + w * 0.4], [rx + 34, 36 * tail + w]], fin);
  if (top) path(ctx, fin, () => { ctx.moveTo(-rx * 0.4, -ry * 0.7); ctx.quadraticCurveTo(0, -ry - 26 * top, rx * 0.6, -ry * 0.5); }); shape(ctx, [[-4, ry * 0.8], [24, ry + 20], [30, ry * 0.7]], fin);
  const outline = () => ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
  path(ctx, body, outline); inside(ctx, outline, () => { if (belly) oval(ctx, -4, ry * 0.8, rx, ry * 0.7, belly); marks?.(); });
  oval(ctx, 8, ry * 0.2, 16, 9, fin, 0.5 + w * 0.03); dot(ctx, -rx * 0.58, -ry * 0.2, 9.5, WHITE); dot(ctx, -rx * 0.61, -ry * 0.18, 5.4, INK); curve(ctx, -rx * 0.86, ry * 0.14, 9, 0.1, 1.3, 3.6, INK);
}
export const SEA = {
  goldfish: (ctx, t) => fish(ctx, t, { body: '#FF9A2E', fin: '#FFC04D', belly: '#FFD98A', rx: 56, ry: 42, tail: 1.3, marks: () => { for (const [x, y] of [[4, -16], [20, -6], [22, -24], [36, -12]]) curve(ctx, x, y, 8, -1.2, 1.2, 3, '#E07A12'); } }),
  clownfish: (ctx, t) => fish(ctx, t, { body: '#FF7A2E', fin: '#F2611A', marks: () => { for (const x of [-24, 14, 48]) { box(ctx, x - 9, -50, 18, 100, 0, INK); box(ctx, x - 6, -50, 12, 100, 0, WHITE); } } }),
  angelfish(ctx, t) { path(ctx, '#F5A800', () => { ctx.moveTo(-10, -30); ctx.quadraticCurveTo(20, -96, 60, -88); ctx.quadraticCurveTo(28, -40, 36, 0); ctx.quadraticCurveTo(28, 40, 60, 88); ctx.quadraticCurveTo(20, 96, -10, 30); }); fish(ctx, t, { body: '#FFD43B', fin: '#F5A800', rx: 52, ry: 44, top: 0, marks: () => { for (const x of [-18, 12, 38]) box(ctx, x - 6, -50, 12, 100, 0, '#2447B8'); } }); },
  pufferfish(ctx, t) {
    const r = 56 + wave(t, 2.6) * 7; for (let i = 0; i < 18; i++) { const a = (i * TAU) / 18; shape(ctx, [[Math.cos(a - 0.1) * r, Math.sin(a - 0.1) * r], [Math.cos(a) * (r + 18), Math.sin(a) * (r + 18)], [Math.cos(a + 0.1) * r, Math.sin(a + 0.1) * r]], '#D9A441'); }
    shape(ctx, [[r - 6, 0], [r + 34, -20 + wave(t, 0.8) * 6], [r + 34, 20 + wave(t, 0.8) * 6]], '#D9A441'); dot(ctx, 0, 0, r, '#F2C75C'); inside(ctx, () => ctx.arc(0, 0, r, 0, TAU), () => oval(ctx, 0, r * 0.8, r, r * 0.66, '#FFF6E0')); for (const [x, y] of [[0, -36], [24, -26], [34, -4]]) dot(ctx, x, y, 6, '#B07A20'); for (const x of [-34, 2]) { dot(ctx, x, -10, 12, WHITE); dot(ctx, x - 2, -9, 6.5, INK); } oval(ctx, -18, 14, 9, 6, '#E2777B'); oval(ctx, 34, 14, 14, 8, '#D9A441', 0.4);
  },
  tuna: (ctx, t) => fish(ctx, t, { body: '#3F6FB5', fin: '#2B4F87', belly: '#E3ECF7', rx: 70, ry: 30, top: 0.8 }),
  catfish(ctx, t) { const w = wave(t, 1.6) * 5; fish(ctx, t, { body: '#7B8494', fin: '#5C6473', belly: '#DDE2EA', rx: 68, ry: 30, top: 0.7 }); for (const [y, d] of [[10, -22], [14, 8], [18, 32]]) { ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.strokeStyle = '#5C6473'; ctx.beginPath(); ctx.moveTo(-60, y - 4); ctx.quadraticCurveTo(-78, y + d * 0.4, -96, y + d + w); ctx.stroke(); } },
  swordfish(ctx, t) { at(ctx, 14, 0, 0.82, () => { shape(ctx, [[-56, -8], [-56, 8], [-134, 0]], '#8FA3BF'); fish(ctx, t, { body: '#4B6FA8', fin: '#34517F', belly: '#E3ECF7', rx: 66, ry: 26, top: 1.6, tail: 1.2 }); }); },
  dolphin(ctx, t) {
    const j = wave(t, 2) * 0.08;
    turned(ctx, 0, 8, j, () => { shape(ctx, [[2, -34], [30, -74], [40, -22]], '#3E86C8'); shape(ctx, [[70, 30], [98, 14], [86, 38], [92, 64]], '#3E86C8'); path(ctx, '#5AA6E8', () => { ctx.moveTo(-94, 8); ctx.quadraticCurveTo(-70, -2, -64, -14); ctx.bezierCurveTo(-30, -62, 50, -34, 80, 34); ctx.bezierCurveTo(30, 14, 0, 44, -44, 30); ctx.quadraticCurveTo(-68, 22, -94, 16); });
      path(ctx, '#E6F2FC', () => { ctx.moveTo(-90, 14); ctx.quadraticCurveTo(-30, 14, 26, 18); ctx.quadraticCurveTo(-10, 42, -46, 29); }); shape(ctx, [[-20, 22], [4, 58], [16, 20]], '#3E86C8'); eye(ctx, -52, -6, 5.5); curve(ctx, -64, 2, 14, 0.5, 1.7, 3.2, INK); });
  },
  seahorse(ctx, t) {
    const y = wave(t, 2.2) * 5;
    at(ctx, 0, y, 1, () => { ctx.lineCap = 'round'; ctx.strokeStyle = '#F5A03A'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(14, 26); ctx.bezierCurveTo(16, 66, -22, 56, -14, 78); ctx.bezierCurveTo(-8, 94, 14, 90, 10, 76); ctx.stroke(); for (const [x, yy] of [[34, -56], [40, -36], [40, -16], [42, 4]]) shape(ctx, [[x - 14, yy - 9], [x + 10, yy], [x - 14, yy + 9]], '#E07A12'); oval(ctx, 16, 6, 27, 38, '#F5A03A', -0.1); oval(ctx, 6, 10, 14, 27, '#FFD98A', -0.1); oval(ctx, 12, -30, 16, 26, '#F5A03A', 0.2); dot(ctx, 6, -58, 25, '#F5A03A'); box(ctx, -52, -60, 44, 16, 8, '#F5A03A'); shape(ctx, [[-6, -78], [2, -98], [10, -82], [20, -96], [24, -74]], '#E07A12'); eye(ctx, 0, -62, 6); });
  },
  jellyfish(ctx, t) {
    const p = wave(t, 1.8) * 5;
    for (let i = 0; i < 5; i++) { const x = -40 + i * 20; ctx.lineWidth = i % 2 ? 9 : 6; ctx.lineCap = 'round'; ctx.strokeStyle = i % 2 ? '#F2A0D0' : '#D679BE'; ctx.beginPath(); ctx.moveTo(x, 4); ctx.bezierCurveTo(x + p * 2, 30, x - p * 2, 54, x + p, 86 - Math.abs(i - 2) * 8); ctx.stroke(); }
    path(ctx, '#E88CCB', () => { ctx.moveTo(-60 - p, 10); ctx.bezierCurveTo(-64, -100 + p, 64, -100 + p, 60 + p, 10); for (const x of [45, 15, -15, -45]) ctx.quadraticCurveTo(x, 24, x - 15, 10); }); oval(ctx, -28, -40, 9, 16, SHINE, 0.6); eyes(ctx, 17, -18, 6.5); smile(ctx, 0, -10, 9);
  },
  starfish(ctx, t) { turned(ctx, 0, 6, wave(t, 3) * 0.1, () => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * TAU) / 5; line(ctx, [[0, 0], [Math.cos(a) * 66, Math.sin(a) * 66]], 36, '#FF8552'); } dot(ctx, 0, 0, 38, '#FF8552'); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * TAU) / 5; for (const r of [44, 62]) dot(ctx, Math.cos(a) * r, Math.sin(a) * r, 5, '#FFC4A3'); } eyes(ctx, 13, -6, 6); smile(ctx, 0, 3, 10); }); },
  shrimp(ctx, t) {
    const w = wave(t, 1.2) * 4;
    for (let i = 0; i < 4; i++) line(ctx, [[-22 + i * 18, 18], [-30 + i * 18 + w, 46]], 5, '#E0603A'); for (let i = 7; i >= 0; i--) { const a = -2.5 + i * 0.42; dot(ctx, 4 + Math.cos(a) * 48, 12 + Math.sin(a) * 42, 25 - i * 1.9, i % 2 ? '#FF9A78' : '#FF7F58'); }
    shape(ctx, [[26, 52], [-8, 70 + w], [2, 46], [-14, 38 + w]], '#E0603A'); path(ctx, '#FF7F58', () => { ctx.moveTo(-14, -48); ctx.lineTo(-84, -14); ctx.quadraticCurveTo(-60, 20, -18, 8); }); for (const d of [0, 14]) curve(ctx, -46, -76 + d, 58, 1.4 + d / 60, 2.7, 3, '#E0603A'); eye(ctx, -50, -18, 6);
  },
  lobster(ctx, t) {
    const [c, d, k] = ['#E5484D', '#B62F36', wave(t, 1.4) * 5];
    both((n) => { for (const y of [6, 22, 38]) line(ctx, [[n * 20, y - 6], [n * 50, y], [n * 58, y + 14]], 6, d); line(ctx, [[n * 20, -20], [n * 50, -30], [n * 54, -50]], 10, c); oval(ctx, n * 58, -66 + k * n, 19, 27, c, n * 0.2); shape(ctx, [[n * 58, -62 + k * n], [n * 50, -98 + k * n], [n * 66, -98 + k * n]], d); line(ctx, [[n * 7, -46], [n * 24, -86]], 3.6, d); });
    for (const [i, w] of [26, 24, 21, 18].entries()) box(ctx, -w, 14 + i * 14, w * 2, 16, 8, i % 2 ? d : c); both((n) => oval(ctx, n * 16, 80, 16, 10, c, n * 0.6)); oval(ctx, 0, 80, 9, 13, d); oval(ctx, 0, -16, 28, 36, c); both((n) => { dot(ctx, n * 12, -40, 8, WHITE); dot(ctx, n * 12, -41, 4.4, INK); }); smile(ctx, 0, -26, 9);
  },
  squid(ctx, t) {
    for (let i = 0; i < 6; i++) { const x = -30 + i * 12; const w = wave(t, 1.6, i * 0.2) * 7; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = '#E0607E'; ctx.beginPath(); ctx.moveTo(x, 30); ctx.bezierCurveTo(x, 50, x * 1.4 + w, 64, x * 1.3 - w, 90); ctx.stroke(); }
    shape(ctx, [[0, -98], [58, -44], [-58, -44]], '#F2849D'); path(ctx, '#FF9DB3', () => { ctx.moveTo(0, -96); ctx.bezierCurveTo(48, -50, 38, 0, 34, 40); ctx.lineTo(-34, 40); ctx.bezierCurveTo(-38, 0, -48, -50, 0, -96); }); both((n) => { dot(ctx, n * 15, 10, 11, WHITE); dot(ctx, n * 15, 11, 6, INK); }); smile(ctx, 0, 24, 8); for (const [x, y] of [[-10, -40], [12, -28], [4, -58]]) dot(ctx, x, y, 5, '#E0607E');
  },
  stingray(ctx, t) { const w = wave(t, 1.8) * 9; line(ctx, [[0, 40], [w, 70], [-w, 96]], 6, '#4F6C8F'); path(ctx, '#6E8FB8', () => { ctx.moveTo(0, -56); ctx.quadraticCurveTo(50, -50, 96, 2 + w); ctx.quadraticCurveTo(48, 20, 0, 54); ctx.quadraticCurveTo(-48, 20, -96, 2 + w); ctx.quadraticCurveTo(-50, -50, 0, -56); }); for (const [x, y] of [[-40, -6], [40, -6], [-20, 18], [22, 18], [0, 2]]) dot(ctx, x, y, 6, '#A9C4E3'); eyes(ctx, 16, -30, 6); smile(ctx, 0, -22, 9); },
  seal(ctx, t) {
    const n = wave(t, 2) * 4;
    path(ctx, '#7A8CA3', () => { ctx.moveTo(-40, -30); ctx.bezierCurveTo(-52, 30, -40, 70, 0, 74); ctx.lineTo(70, 70); ctx.lineTo(96, 40 + n); ctx.lineTo(82, 72); ctx.lineTo(98, 86); ctx.lineTo(0, 88); ctx.bezierCurveTo(40, 40, 6, 10, 14, -36); }); oval(ctx, -20, 42, 16, 34, '#C3CEDB', -0.1); dot(ctx, -12, -40, 34, '#8C9EB5'); both((d) => { oval(ctx, -12 + d * 11, -24, 14, 11, '#DCE4ED'); eye(ctx, -12 + d * 16, -44, 6.5); for (const y of [-26, -20]) line(ctx, [[-12 + d * 16, y], [-12 + d * 36, y + 3]], 2.4, '#5C6473'); }); oval(ctx, -12, -32, 8, 6, INK); turned(ctx, 18, 50, 0.7 + n * 0.03, () => oval(ctx, 10, 6, 28, 11, '#6A7B92')); dot(ctx, -12, -88 + n, 14, RED); curve(ctx, -12, -88 + n, 8, -1.2, 1.2, 4, WHITE);
  },
  seashell(ctx) { path(ctx, '#FFB3A0', () => { ctx.moveTo(-14, 72); ctx.lineTo(-84, -8); for (let i = 0; i < 6; i++) { const a = Math.PI * (1.08 + i * 0.168); ctx.quadraticCurveTo(Math.cos(a) * 104, -4 + Math.sin(a) * 88, Math.cos(a + 0.264) * 86, -4 + Math.sin(a + 0.264) * 68); } ctx.lineTo(14, 72); }); for (const a of [-0.95, -0.55, -0.18, 0.18, 0.55, 0.95]) line(ctx, [[a * 10, 62], [Math.sin(a) * 78, -Math.cos(a) * 62 + 8]], 5, '#E98670'); box(ctx, -26, 60, 52, 20, 8, '#E98670'); },
};

// ---- fruits and vegetables ----
const fruit = (ctx, color, rx = 56, ry = 56, y = 14) => { oval(ctx, 0, y, rx, ry, color); oval(ctx, -rx * 0.5, y - ry * 0.4, rx * 0.14, ry * 0.26, SHINE, 0.5); };
const stalk = (ctx, y = -40, side = 30) => { line(ctx, [[0, y], [5, y - 34]], 8, STEM); if (side) leaf(ctx, side, y - 26); };
const half = (ctx, skin, flesh, rx, ry, edge = 9) => { oval(ctx, 0, 6, rx, ry, skin); oval(ctx, 0, 6, rx - edge, ry - edge, flesh); };
const seeds = (ctx, n, r, rx, ry, color, y = 6) => { for (let i = 0; i < n; i++) { const a = (i * TAU) / n; oval(ctx, Math.cos(a) * r, y + Math.sin(a) * r, rx, ry, color, a); } };
export const FRUITS = {
  pear(ctx) { stalk(ctx, -58, 28); path(ctx, '#B5D548', () => { ctx.moveTo(0, -66); ctx.bezierCurveTo(38, -66, 24, -20, 48, 6); ctx.bezierCurveTo(82, 56, 40, 90, 0, 88); ctx.bezierCurveTo(-40, 90, -82, 56, -48, 6); ctx.bezierCurveTo(-24, -20, -38, -66, 0, -66); }); oval(ctx, -34, 26, 8, 20, SHINE, 0.3); },
  peach(ctx) { stalk(ctx, -42, 34); fruit(ctx, '#FFAB7A', 64, 60); oval(ctx, 26, 22, 34, 44, '#FF8F73', 0.2); curve(ctx, 40, 6, 46, 2.3, 3.9, 5, '#E8715A'); },
  cherry(ctx, t) { const w = wave(t, 2.4) * 4; line(ctx, [[-32 + w, 24], [-14, -30], [10, -80]], 6, '#5A8F3C'); line(ctx, [[36 + w, 34], [28, -24], [10, -80]], 6, '#5A8F3C'); leaf(ctx, 36, -74, 1.2, 0.3); for (const [x, y] of [[-34, 44], [38, 52]]) { dot(ctx, x + w, y, 33, '#D42A45'); oval(ctx, x - 12 + w, y - 12, 6, 10, SHINE, 0.6); } },
  kiwi(ctx) { half(ctx, '#8A6239', '#8CCB3F', 74, 68, 10); oval(ctx, 0, 6, 52, 46, '#A6DB58'); seeds(ctx, 14, 32, 6, 3, INK); oval(ctx, 0, 6, 18, 15, '#F4F8DC'); },
  coconut(ctx) { dot(ctx, 0, 8, 72, '#7A4E2D'); for (const a of [-0.8, -0.3, 0.3, 0.8]) curve(ctx, a * 40, 8, 58, 1.9 + a, 2.9 + a, 3, '#5F3A1F'); oval(ctx, 0, -14, 58, 36, '#F9F6EE'); oval(ctx, 0, -10, 44, 25, '#DDEBF2'); line(ctx, [[14, -10], [40, -84]], 7, RED); line(ctx, [[40, -84], [60, -80]], 7, RED); },
  papaya(ctx) { turned(ctx, 0, 0, 0.35, () => { oval(ctx, 0, 0, 52, 82, '#6FAE45'); oval(ctx, 0, 0, 44, 74, '#FFB04D'); oval(ctx, 0, 6, 36, 62, '#FF8A3D'); oval(ctx, 0, 8, 17, 42, '#D9652A'); for (const [x, y] of [[0, -22], [-7, -8], [7, -4], [-5, 10], [6, 16], [-4, 28], [4, 38]]) dot(ctx, x, y, 5.5, INK); }); },
  durian(ctx) { for (let r = 0; r < 26; r++) { const a = (r * TAU) / 26; shape(ctx, [[Math.cos(a - 0.12) * 60, 14 + Math.sin(a - 0.12) * 66], [Math.cos(a) * 76, 14 + Math.sin(a) * 82], [Math.cos(a + 0.12) * 60, 14 + Math.sin(a + 0.12) * 66]], '#7F9A34'); } oval(ctx, 0, 14, 64, 70, '#9DB642'); for (let y = -36; y <= 64; y += 20) for (let x = -44; x <= 44; x += 22) { const k = x + (((y + 36) / 20) % 2) * 11; if ((k / 56) ** 2 + ((y - 14) / 62) ** 2 < 1) shape(ctx, [[k - 8, y + 7], [k, y - 8], [k + 8, y + 7]], '#7F9A34'); } line(ctx, [[0, -52], [2, -84]], 13, STEM); },
  dragonfruit(ctx) { for (const [x, y, a] of [[-46, -14, -0.9], [46, -14, 0.9], [-54, 26, -1.1], [54, 26, 1.1], [-22, -52, -0.35], [22, -52, 0.35], [0, -62, 0]]) turned(ctx, x, y, a, () => shape(ctx, [[-12, 14], [0, -28], [12, 14]], '#7CCB5C')); oval(ctx, 0, 16, 60, 68, '#EE4C93'); oval(ctx, 0, 18, 48, 56, '#FFF7FB'); for (let i = 0; i < 26; i++) { const [a, r] = [i * 2.4, Math.sqrt(i / 26) * 44]; dot(ctx, Math.cos(a) * r, 18 + Math.sin(a) * r * 1.14, 3, INK); } },
  avocado(ctx) { const o = (s, c) => path(ctx, c, () => { ctx.moveTo(0, -78 * s); ctx.bezierCurveTo(40 * s, -78 * s, 36 * s, -20 * s, 56 * s, 14 * s); ctx.bezierCurveTo(80 * s, 70 * s, 34 * s, 92 * s, 0, 90 * s); ctx.bezierCurveTo(-34 * s, 92 * s, -80 * s, 70 * s, -56 * s, 14 * s); ctx.bezierCurveTo(-36 * s, -20 * s, -40 * s, -78 * s, 0, -78 * s); }); o(1, '#3F7A35'); o(0.9, '#A9CF5E'); o(0.76, '#EDF0A6'); dot(ctx, 0, 30, 27, '#8D5A34'); oval(ctx, -9, 20, 6, 9, SHINE, 0.6); },
  guava(ctx) { half(ctx, '#8BC34A', '#FBE6D4', 66, 66, 8); dot(ctx, 0, 6, 48, '#F88D8D'); seeds(ctx, 10, 28, 5, 3.4, '#FFF3E2'); seeds(ctx, 5, 13, 5, 3.4, '#FFF3E2'); stalk(ctx, -58, 26); },
  lime(ctx) { half(ctx, '#5FA83A', '#EAF7C8', 68, 68, 8); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; path(ctx, '#A8D94E', () => { ctx.moveTo(Math.cos(a) * 9, 6 + Math.sin(a) * 9); ctx.arc(0, 6, 53, a - 0.32, a + 0.32); }); } },
  blueberry(ctx) { leaf(ctx, 52, -44, 1.3); for (const [x, y, r] of [[-34, 30, 40], [36, 36, 37], [2, -20, 40]]) { dot(ctx, x, y, r, '#4A62C9'); oval(ctx, x - r * 0.4, y - r * 0.4, 6, 10, SHINE, 0.6); for (let i = 0; i < 5; i++) { const a = (i * TAU) / 5; shape(ctx, [[x + 6, y - 4], [x + 6 + Math.cos(a) * 14, y - 4 + Math.sin(a) * 12], [x + 6 + Math.cos(a + 0.6) * 8, y - 4 + Math.sin(a + 0.6) * 7]], '#2B3C8F'); } } },
  raspberry(ctx) { for (const [i, n] of [4, 5, 4, 3, 2].entries()) for (let k = 0; k < n; k++) { const [x, y] = [(k - (n - 1) / 2) * 25, -22 + i * 23]; dot(ctx, x, y, 16, '#E0355F'); dot(ctx, x - 4, y - 5, 4, '#FF8FA8'); } for (const a of [-1, -0.5, 0, 0.5, 1]) oval(ctx, a * 28, -44 + Math.abs(a) * 5, 16, 7, LEAF, a + (a < 0 ? 0.2 : a ? -0.2 : 0)); line(ctx, [[0, -46], [3, -76]], 7, STEM); },
  pomegranate(ctx) { shape(ctx, [[-16, -44], [-22, -76], [-8, -62], [0, -80], [8, -62], [22, -76], [16, -44]], '#B62F36'); dot(ctx, 0, 18, 66, '#D13B45'); path(ctx, '#FBE3C8', () => ctx.ellipse(10, 22, 44, 46, 0, 0, TAU)); for (const [x, y] of [[-10, 0], [12, -8], [34, 2], [-14, 22], [6, 14], [26, 20], [42, 26], [-4, 42], [16, 38], [32, 46], [12, 58]]) oval(ctx, x, y, 8.5, 7, '#C2183A', 0.4); },
  lychee(ctx) { leaf(ctx, -36, -66, 1.2, 0.4); line(ctx, [[-8, -30], [0, -78]], 7, STEM); dot(ctx, -22, 22, 50, '#D94A57'); for (let i = 0; i < 16; i++) { const [a, r] = [i * 2.4, Math.sqrt(i / 16) * 44]; dot(ctx, -22 + Math.cos(a) * r, 22 + Math.sin(a) * r, 5, '#B8323F'); } dot(ctx, 44, 36, 42, '#D94A57'); dot(ctx, 44, 30, 36, '#F9F4F2'); oval(ctx, 32, 20, 6, 11, '#FFFFFF', 0.6); },
  mangosteen(ctx) { dot(ctx, 0, 16, 68, '#6A2348'); for (const x of [-34, -12, 12, 34]) oval(ctx, x, -40, 19, 13, '#7FB24A', x * 0.012); path(ctx, '#F6D8E0', () => ctx.ellipse(0, 28, 50, 38, 0, 0, TAU)); for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; oval(ctx, Math.cos(a) * 22, 28 + Math.sin(a) * 17, 17, 12, WHITE, a); } line(ctx, [[0, -46], [0, -66]], 10, STEM); },
  rambutan(ctx, t) { for (let i = 0; i < 30; i++) { const a = (i * TAU) / 30; const w = wave(t, 2, i * 0.1) * 0.05; line(ctx, [[Math.cos(a) * 50, 10 + Math.sin(a) * 50], [Math.cos(a + 0.12 + w) * 76, 10 + Math.sin(a + 0.12 + w) * 76]], 5, i % 2 ? '#F2A03A' : '#E5484D'); } dot(ctx, 0, 10, 56, '#D9363E'); for (let i = 0; i < 14; i++) { const [a, r] = [i * 2.4, Math.sqrt(i / 14) * 46]; line(ctx, [[Math.cos(a) * r, 10 + Math.sin(a) * r], [Math.cos(a) * r + 7, 2 + Math.sin(a) * r]], 4, '#FFB26B'); } line(ctx, [[0, -46], [2, -86]], 8, STEM); },
  jackfruit(ctx) { line(ctx, [[0, -60], [0, -90]], 13, STEM); leaf(ctx, 30, -74, 1.2); oval(ctx, 0, 14, 60, 76, '#A7A83A'); inside(ctx, () => ctx.ellipse(0, 14, 58, 74, 0, 0, TAU), () => { for (let y = -60; y < 92; y += 15) for (let x = -56; x < 60; x += 16) dot(ctx, x + (Math.round((y + 60) / 15) % 2) * 8, y, 5.5, '#C9C653'); }); oval(ctx, 20, 36, 26, 32, '#FBE9B0', -0.2); for (const [x, y] of [[12, 22], [28, 28], [14, 44], [30, 52]]) oval(ctx, x, y, 10, 12, '#FFC233', 0.3); },
  plum(ctx) { stalk(ctx, -44, 30); fruit(ctx, '#8E3FA0', 58, 62); curve(ctx, 36, 6, 48, 2.3, 3.9, 5, '#6A2A7A'); },
};
export const VEGETABLES = {
  potato(ctx) { path(ctx, '#CFA267', () => { ctx.moveTo(-70, 10); ctx.bezierCurveTo(-74, -60, 10, -64, 48, -40); ctx.bezierCurveTo(96, -10, 80, 60, 26, 62); ctx.bezierCurveTo(-20, 70, -66, 70, -70, 10); }); for (const [x, y] of [[-34, -8], [10, -22], [40, 14], [-8, 30], [-44, 28]]) oval(ctx, x, y, 7, 4, '#A67C45', 0.3); oval(ctx, -30, -30, 18, 7, SHINE, -0.4); },
  onion(ctx) { for (const x of [-14, 0, 14]) line(ctx, [[0, -40], [x, -84]], 8, '#8FBF4D'); path(ctx, '#B5548F', () => { ctx.moveTo(0, -60); ctx.bezierCurveTo(10, -30, 72, -30, 70, 18); ctx.bezierCurveTo(68, 62, 24, 74, 0, 74); ctx.bezierCurveTo(-24, 74, -68, 62, -70, 18); ctx.bezierCurveTo(-72, -30, -10, -30, 0, -60); }); both((n) => { curve(ctx, n * -10, 16, 52, n > 0 ? -0.9 : Math.PI - 0.8, n > 0 ? 0.8 : Math.PI + 0.9, 4.5, '#E2A3CB'); }); line(ctx, [[0, -36], [0, 66]], 4.5, '#E2A3CB'); for (const x of [-10, 0, 10]) line(ctx, [[x * 0.6, 74], [x, 90]], 4, '#E8D9B8'); },
  garlic(ctx) { path(ctx, '#F7F2EA', () => { ctx.moveTo(-9, -84); ctx.quadraticCurveTo(-8, -40, -44, -10); ctx.bezierCurveTo(-90, 40, -44, 80, 0, 76); ctx.bezierCurveTo(44, 80, 90, 40, 44, -10); ctx.quadraticCurveTo(8, -40, 9, -84); }); for (const x of [-26, 0, 26]) { ctx.lineWidth = 4; ctx.strokeStyle = '#D9BFD3'; ctx.beginPath(); ctx.moveTo(x * 0.2, -40); ctx.quadraticCurveTo(x * 2, 20, x * 0.7, 72); ctx.stroke(); } box(ctx, -20, 72, 40, 9, 4, '#D8C7A6'); },
  corn(ctx) { oval(ctx, 0, -12, 36, 74, '#FFD43B'); inside(ctx, () => ctx.ellipse(0, -12, 34, 72, 0, 0, TAU), () => { for (let y = -80; y < 70; y += 14) for (let x = -30; x < 36; x += 15) box(ctx, x - 6, y, 12, 11, 5, '#F5B400'); }); both((n) => path(ctx, n > 0 ? LEAF : '#5CC46F', () => { ctx.moveTo(0, 92); ctx.bezierCurveTo(n * 70, 80, n * 60, 10, n * 48, -30); ctx.quadraticCurveTo(n * 24, 30, 0, 92); })); },
  cabbage(ctx) { dot(ctx, 0, 10, 74, '#7CC36A'); for (const [x, y, rx, ry, c] of [[-34, 20, 44, 52, '#9AD683'], [36, 18, 42, 54, '#8CCF76'], [0, 28, 52, 48, '#B9E6A2']]) oval(ctx, x, y, rx, ry, c); for (const [x, y] of [[0, -8], [-28, 6], [28, 6], [-24, 34], [24, 34]]) line(ctx, [[0, 72], [x, y]], 4.5, '#EAF8DD'); },
  broccoli(ctx) { path(ctx, '#A5CF6B', () => { ctx.moveTo(-20, 0); ctx.lineTo(-24, 84); ctx.lineTo(24, 84); ctx.lineTo(20, 0); }); both((n) => line(ctx, [[0, 40], [n * 38, 10]], 16, '#A5CF6B')); for (const [x, y, r] of [[-48, -4, 30], [48, -4, 30], [-28, -36, 32], [28, -36, 32], [0, -8, 34], [0, -54, 28]]) dot(ctx, x, y, r, '#3F9A4A'); for (const [x, y] of [[-50, -12], [-26, -46], [4, -62], [30, -44], [50, -10], [-4, -18], [16, 0]]) dot(ctx, x, y, 8, '#5DB85F'); },
  cauliflower(ctx) { both((n) => path(ctx, '#6DB85A', () => { ctx.moveTo(0, 84); ctx.bezierCurveTo(n * 80, 80, n * 100, 10, n * 72, -20); ctx.quadraticCurveTo(n * 60, 40, 0, 40); })); for (const [x, y, r] of [[-40, 0, 28], [40, 0, 28], [-24, -32, 30], [24, -32, 30], [0, 4, 34], [0, -50, 24]]) dot(ctx, x, y, r, '#F7F1DF'); for (const [x, y] of [[-38, -8], [-20, -38], [18, -40], [40, -6], [0, -4], [-12, 18], [16, 16]]) dot(ctx, x, y, 7, '#E3D8B8'); },
  eggplant(ctx) { turned(ctx, 0, 0, 0.5, () => { path(ctx, '#6B3FA0', () => { ctx.moveTo(-24, -46); ctx.bezierCurveTo(-30, 0, -54, 20, -46, 56); ctx.bezierCurveTo(-38, 96, 38, 96, 46, 56); ctx.bezierCurveTo(54, 20, 30, 0, 24, -46); }); oval(ctx, -24, 36, 7, 24, SHINE, 0.1); for (const a of [-1, -0.35, 0.35, 1]) shape(ctx, [[a * 14 - 10, -50], [a * 14 + 10, -50], [a * 30, -14]], LEAF); oval(ctx, 0, -50, 26, 11, LEAF); line(ctx, [[0, -54], [6, -84]], 11, LEAF); }); },
  cucumber(ctx) { turned(ctx, 0, 0, -0.7, () => { box(ctx, -92, -28, 184, 56, 28, '#3F9A4A'); for (const y of [-12, 6]) line(ctx, [[-70, y], [66, y]], 4, '#7CCB5C'); for (const [x, y] of [[-50, 16], [-20, -4], [14, 16], [44, -4]]) dot(ctx, x, y, 3.4, '#2B7536'); }); dot(ctx, 46, 44, 40, '#3F9A4A'); dot(ctx, 46, 44, 33, '#D7F0B4'); for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; oval(ctx, 46 + Math.cos(a) * 16, 44 + Math.sin(a) * 16, 6, 3.4, '#8DBF5A', a); } },
  pumpkin(ctx) { line(ctx, [[0, -40], [8, -76]], 15, '#5A8F3C'); for (const [x, rx, c] of [[-46, 40, '#E8792A'], [46, 40, '#E8792A'], [-24, 38, '#F58F35'], [24, 38, '#F58F35'], [0, 30, '#FFA64D']]) oval(ctx, x, 20, rx, 56, c); curve(ctx, 34, -62, 15, 2.6, 5.8, 5, LEAF); },
  chili(ctx) { path(ctx, '#E02F2F', () => { ctx.moveTo(-40, -52); ctx.bezierCurveTo(10, -70, 20, -20, 34, 20); ctx.quadraticCurveTo(48, 60, 84, 74); ctx.bezierCurveTo(20, 96, -30, 40, -46, -34); }); oval(ctx, -8, -20, 6, 24, SHINE, -0.4); oval(ctx, -30, -54, 25, 12, LEAF, 0.1); line(ctx, [[-32, -58], [-52, -86]], 10, LEAF); },
  bellpepper(ctx) { for (const [x, c] of [[-32, '#E5A800'], [32, '#E5A800'], [0, '#FFC61A']]) oval(ctx, x, 18, 36, 62, c); oval(ctx, -44, -4, 7, 18, SHINE, 0.2); oval(ctx, 0, -40, 30, 10, LEAF); line(ctx, [[0, -42], [10, -78]], 13, LEAF); },
  peas(ctx) { turned(ctx, 0, 0, -0.35, () => { path(ctx, '#3F9A4A', () => { ctx.moveTo(-94, 0); ctx.quadraticCurveTo(0, -66, 94, 0); ctx.quadraticCurveTo(0, 66, -94, 0); }); path(ctx, '#2B7536', () => { ctx.moveTo(-78, 0); ctx.quadraticCurveTo(0, -40, 78, 0); ctx.quadraticCurveTo(0, 40, -78, 0); }); for (const [x, r] of [[-48, 15], [-24, 18], [2, 19], [28, 18], [51, 14]]) { dot(ctx, x, 0, r, '#8AD564'); dot(ctx, x - 5, -6, 4, '#D3F3BC'); } line(ctx, [[-92, 0], [-104, -12]], 7, '#3F9A4A'); }); },
  greenbeans(ctx) { for (const [y, a, c] of [[-28, -0.35, '#4FAF4A'], [4, -0.2, '#74C652'], [36, -0.42, '#3F9A4A']]) turned(ctx, 0, y, a, () => { path(ctx, c, () => { ctx.moveTo(-84, -4); ctx.quadraticCurveTo(0, -22, 84, 8); ctx.quadraticCurveTo(0, 18, -84, 10); }); for (const x of [-44, -16, 12, 40]) oval(ctx, x, -1 + Math.abs(x) * 0.03, 9, 5, '#FFFFFF44'); line(ctx, [[-84, 2], [-96, -8]], 5, '#2B7536'); }); },
  lettuce(ctx) { for (const [r, c, n] of [[80, '#5DB04A', 9], [60, '#7CCB5C', 8], [40, '#A5DE7E', 7]]) for (let i = 0; i < n; i++) { const a = (i * TAU) / n + r; dot(ctx, Math.cos(a) * r * 0.66, 8 + Math.sin(a) * r * 0.62, r * 0.36, c); } dot(ctx, 0, 8, 26, '#D3F3BC'); for (let i = 0; i < 5; i++) { const a = (i * TAU) / 5; line(ctx, [[0, 8], [Math.cos(a) * 46, 8 + Math.sin(a) * 42]], 4, '#EAF8DD'); } },
  radish(ctx) { for (const [x, a] of [[-24, -0.5], [24, 0.5], [0, 0]]) { line(ctx, [[0, -20], [x, -58]], 6, '#8AD564'); oval(ctx, x * 1.2, -68, 14, 26, LEAF, a); } path(ctx, '#E0406F', () => { ctx.moveTo(0, -26); ctx.bezierCurveTo(68, -30, 60, 44, 10, 56); ctx.quadraticCurveTo(2, 70, 4, 94); ctx.quadraticCurveTo(-8, 70, -10, 56); ctx.bezierCurveTo(-60, 44, -68, -30, 0, -26); }); shape(ctx, [[-14, 54], [14, 54], [4, 94]], '#FBE8EE'); oval(ctx, -26, 0, 7, 14, SHINE, 0.4); },
  ginger(ctx) { for (const [x, y, rx, ry, a] of [[0, 14, 56, 27, -0.1], [-46, -16, 21, 34, -0.5], [6, -30, 20, 36, 0.15], [56, -8, 20, 36, 0.7], [30, 46, 20, 28, -0.6]]) oval(ctx, x, y, rx, ry, '#DDB072', a); for (const [x, y, a] of [[-52, -22, -0.5], [6, -38, 0.1], [62, -16, 0.7], [-18, 12, 1.5], [18, 14, 1.4]]) turned(ctx, x, y, a, () => line(ctx, [[-12, 0], [12, 0]], 3.4, '#B3823F')); oval(ctx, 68, -36, 12, 8, '#FFE9B8', 0.7); },
  okra(ctx) { for (const [x, a, c] of [[-26, -0.25, '#4FAF4A'], [26, 0.25, '#6CC05A']]) turned(ctx, x, 0, a, () => { path(ctx, c, () => { ctx.moveTo(-20, -42); ctx.quadraticCurveTo(-22, 30, 0, 90); ctx.quadraticCurveTo(22, 30, 20, -42); }); line(ctx, [[-7, -36], [-3, 54]], 3.4, '#2F8038'); line(ctx, [[8, -36], [3, 54]], 3.4, '#2F8038'); box(ctx, -23, -56, 46, 17, 8, '#2F8038'); line(ctx, [[0, -56], [0, -80]], 9, '#2F8038'); }); },
  beetroot(ctx) { for (const [x, a] of [[-26, -0.45], [26, 0.45], [0, 0]]) { oval(ctx, x * 1.2, -62, 15, 28, LEAF, a); line(ctx, [[0, -14], [x * 1.3, -76]], 5, '#C2386F'); } path(ctx, '#8E2050', () => { ctx.moveTo(0, -24); ctx.bezierCurveTo(78, -30, 70, 52, 8, 62); ctx.lineTo(0, 96); ctx.lineTo(-8, 62); ctx.bezierCurveTo(-70, 52, -78, -30, 0, -24); }); for (const r of [30, 17]) curve(ctx, 0, 18, r, 0.3, 2.8, 4, '#C2527F'); oval(ctx, -32, 2, 7, 14, SHINE, 0.4); },
};

// ---- vehicles ----
// A turning wheel, and small bumps on the road.
const wheel = (ctx, t, x, y, r = 18) => { dot(ctx, x, y, r, '#2E3442'); dot(ctx, x, y, r * 0.52, '#C9D3E0'); for (let i = 0; i < 4; i++) { const a = t * 5 + (i * TAU) / 4; line(ctx, [[x, y], [x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42]], r * 0.12, '#7A8494'); } };
const thin = (ctx, t, x, y, r) => { ring(ctx, x, y, r, 6, '#3A4150'); for (let i = 0; i < 6; i++) { const a = t * 3 + (i * TAU) / 6; line(ctx, [[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], 1.8, '#9AA5B5'); } dot(ctx, x, y, 5, '#3A4150'); };
const bump = (ctx, t, draw) => at(ctx, 0, Math.abs(wave(t, 0.7)) * -3, 1, draw);
const GLASS = '#BFE6FF';
const window = (ctx, x, y, w, h, r = 5) => { box(ctx, x, y, w, h, r, GLASS); line(ctx, [[x + w * 0.3, y + h * 0.72], [x + w * 0.62, y + h * 0.24]], 3, '#FFFFFFBB'); };
// A car that drives to the right.
function car(ctx, t, color, { dark = '#00000022', extra, y = 0 } = {}) {
  bump(ctx, t, () => at(ctx, 0, y, 1, () => {
    path(ctx, color, () => { ctx.moveTo(-50, 8); ctx.quadraticCurveTo(-40, -38, -22, -38); ctx.lineTo(18, -38); ctx.quadraticCurveTo(34, -38, 54, 8); }); box(ctx, -90, 2, 180, 44, [20, 26, 12, 12], color); shape(ctx, [[-40, 4], [-28, -28], [-4, -28], [-4, 4]], GLASS); shape(ctx, [[4, 4], [4, -28], [18, -28], [40, 4]], GLASS); box(ctx, -90, 32, 180, 14, [0, 0, 12, 12], dark); oval(ctx, 85, 16, 6, 8, '#FFE066'); box(ctx, -90, 12, 8, 12, 3, RED); box(ctx, -18, 14, 14, 5, 2, dark); extra?.();
  }));
  for (const x of [-48, 50]) wheel(ctx, t, x, 48 + y, 20);
}
const lights = (ctx, t, x, y) => { const on = t % 0.8 < 0.4; box(ctx, x - 18, y, 18, 13, [6, 0, 0, 0], on ? '#FF5A5F' : '#A8323A'); box(ctx, x, y, 18, 13, [0, 6, 0, 0], on ? '#2F5FC4' : '#6FA8FF'); };
export const VEHICLES = {
  taxi: (ctx, t) => car(ctx, t, '#FFC61A', { extra: () => { box(ctx, -18, -54, 34, 17, 5, WHITE); box(ctx, -10, -49, 18, 6, 3, INK); for (let i = 0; i < 9; i++) box(ctx, -62 + i * 14, 24, 7, 7, 0, i % 2 ? WHITE : INK); } }),
  policecar: (ctx, t) => car(ctx, t, '#F2F5FA', { extra: () => { box(ctx, -90, 10, 180, 15, 0, '#2B4FA8'); lights(ctx, t, -2, -51); oval(ctx, 85, 16, 6, 8, '#FFE066'); shape(ctx, [[0, 9], [4, 15], [10, 16], [5, 20], [7, 27], [0, 23], [-7, 27], [-5, 20], [-10, 16], [-4, 15]], '#FFD43B'); } }),
  racecar(ctx, t) { bump(ctx, t, () => { box(ctx, -94, -26, 10, 42, 3, '#2E3442'); box(ctx, -98, -32, 40, 10, 4, RED); path(ctx, RED, () => { ctx.moveTo(-84, 34); ctx.lineTo(-78, 4); ctx.quadraticCurveTo(-20, -18, 12, -4); ctx.quadraticCurveTo(60, 6, 98, 28); ctx.lineTo(96, 38); }); dot(ctx, -6, -18, 16, '#FFD43B'); box(ctx, -4, -24, 18, 10, 4, '#2E3442'); dot(ctx, -36, 14, 13, WHITE); line(ctx, [[-37, 7], [-37, 21]], 4, INK); line(ctx, [[20, 20], [84, 30]], 5, WHITE); }); for (const x of [-56, 54]) wheel(ctx, t * 2, x, 36, 23); },
  jeep(ctx, t) { bump(ctx, t, () => { line(ctx, [[-70, 0], [-70, -46], [20, -46], [32, 0]], 8, '#3F5A38'); box(ctx, -76, -56, 100, 14, 6, '#5B7A4E'); shape(ctx, [[-8, -2], [-8, -40], [16, -40], [26, -2]], GLASS); box(ctx, -86, -4, 172, 46, [8, 14, 8, 8], '#7A9A66'); box(ctx, 78, 6, 9, 14, 3, '#FFE066'); dot(ctx, -88, 8, 17, '#2E3442'); dot(ctx, -88, 8, 7, '#7A9A66'); line(ctx, [[-30, 4], [-30, 34]], 3, '#5B7A4E'); box(ctx, -24, 12, 12, 5, 2, '#3F5A38'); }); for (const x of [-48, 48]) wheel(ctx, t, x, 46, 23); },
  van(ctx, t) { bump(ctx, t, () => { path(ctx, '#3FB7A5', () => { ctx.moveTo(-88, 44); ctx.lineTo(-88, -38); ctx.quadraticCurveTo(-88, -52, -74, -52); ctx.lineTo(40, -52); ctx.quadraticCurveTo(62, -48, 76, -4); ctx.quadraticCurveTo(92, 2, 92, 18); ctx.lineTo(92, 44); }); box(ctx, -88, 12, 180, 10, 0, WHITE); for (const x of [-74, -36]) window(ctx, x, -38, 32, 30); shape(ctx, [[8, -8], [8, -38], [38, -38], [58, -8]], GLASS); oval(ctx, 87, 14, 5, 8, '#FFE066'); line(ctx, [[2, -40], [2, 40]], 3, '#2E8F80'); }); for (const x of [-50, 52]) wheel(ctx, t, x, 46, 19); },
  schoolbus(ctx, t) { bump(ctx, t, () => { box(ctx, -94, -52, 152, 96, [14, 12, 6, 6], '#FFC61A'); box(ctx, 50, -8, 44, 52, [4, 16, 6, 0], '#FFC61A'); for (const x of [-84, -52, -20]) window(ctx, x, -40, 26, 28); window(ctx, 14, -40, 36, 36); for (const y of [4, 20]) line(ctx, [[-90, y], [88, y]], 5, INK); oval(ctx, 91, 12, 5, 8, '#FFF1B8'); const s = 6 + wave(t, 2) * 3; box(ctx, -34, 2, 20 + s, 20, 6, RED); }); for (const x of [-54, 54]) wheel(ctx, t, x, 46, 20); },
  firetruck(ctx, t) { bump(ctx, t, () => { box(ctx, -94, -14, 124, 56, 6, '#E03A3E'); box(ctx, 30, -44, 62, 86, [8, 18, 8, 4], '#E03A3E'); window(ctx, 48, -32, 36, 32); lights(ctx, t, 58, -57); turned(ctx, -88, -22, -0.1, () => { for (const y of [0, -15]) line(ctx, [[0, y], [120, y]], 5, '#E3E9F2'); for (let x = 10; x < 120; x += 18) line(ctx, [[x, 0], [x, -15]], 4, '#E3E9F2'); }); box(ctx, -94, 14, 186, 9, 0, WHITE); for (const x of [-80, -48, -16]) box(ctx, x, -8, 26, 18, 3, '#B62A2E'); oval(ctx, 88, 10, 5, 8, '#FFE066'); }); for (const x of [-58, 54]) wheel(ctx, t, x, 44, 21); },
  garbagetruck(ctx, t) { bump(ctx, t, () => { path(ctx, '#4FAF4A', () => { ctx.moveTo(-94, 40); ctx.lineTo(-94, -20); ctx.quadraticCurveTo(-88, -56, -60, -56); ctx.lineTo(26, -56); ctx.lineTo(26, 40); }); for (const x of [-60, -30, 0]) line(ctx, [[x, -46], [x, 30]], 5, '#3A8A38'); box(ctx, 30, -34, 62, 76, [8, 18, 8, 4], '#F2F5FA'); window(ctx, 48, -22, 36, 28); oval(ctx, 88, 18, 5, 8, '#FFE066'); dot(ctx, -34, -8, 19, WHITE); for (let i = 0; i < 3; i++) { const a = (i * TAU) / 3; curve(ctx, -34, -8, 10, a, a + 1.4, 4.5, '#4FAF4A'); } }); for (const x of [-58, 54]) wheel(ctx, t, x, 44, 21); },
  excavator(ctx, t) { const d = wave(t, 3) * 0.12; box(ctx, -76, 52, 104, 30, 15, '#2E3442'); for (const x of [-58, -24, 10]) dot(ctx, x, 67, 9, '#8A94A6'); box(ctx, -74, 6, 96, 44, 8, '#FFB31A'); box(ctx, -34, -46, 50, 56, 8, '#FFB31A'); window(ctx, -24, -36, 32, 34); turned(ctx, 14, 18, d, () => { line(ctx, [[0, 0], [30, -72]], 16, '#F09A00'); line(ctx, [[30, -72], [70, -26]], 13, '#FFB31A'); path(ctx, '#5C6473', () => { ctx.moveTo(56, -28); ctx.lineTo(86, -30); ctx.quadraticCurveTo(92, 6, 58, 8); ctx.lineTo(50, -4); }); dot(ctx, 30, -72, 7, '#2E3442'); }); },
  cementmixer(ctx, t) { bump(ctx, t, () => { box(ctx, -92, 22, 184, 18, 5, '#5C6473'); box(ctx, 40, -34, 52, 66, [8, 18, 6, 6], '#FF8A3D'); window(ctx, 54, -24, 32, 28); path(ctx, '#E9EEF5', () => { ctx.moveTo(-94, -26); ctx.lineTo(-40, -52); ctx.quadraticCurveTo(30, -54, 36, -10); ctx.quadraticCurveTo(24, 24, -30, 22); ctx.lineTo(-92, -4); }); inside(ctx, () => { ctx.moveTo(-94, -26); ctx.lineTo(-40, -52); ctx.quadraticCurveTo(30, -54, 36, -10); ctx.quadraticCurveTo(24, 24, -30, 22); ctx.lineTo(-92, -4); }, () => { for (let i = -1; i < 5; i++) { const x = -90 + ((i * 34 + t * 24) % 170); line(ctx, [[x, 40], [x + 34, -60]], 11, '#FF8A3D'); } }); }); for (const x of [-64, -22, 58]) wheel(ctx, t, x, 46, 18); },
  bicycle(ctx, t) { for (const x of [-52, 52]) thin(ctx, t, x, 34, 36); line(ctx, [[-52, 34], [-22, -20], [32, -20], [0, 34], [-52, 34]], 7, RED); line(ctx, [[0, 34], [-26, -34]], 7, RED); line(ctx, [[52, 34], [30, -44], [48, -52]], 7, RED); box(ctx, -44, -44, 34, 10, 5, INK); dot(ctx, 0, 34, 10, '#3A4150'); const a = t * 3; line(ctx, [[-Math.cos(a) * 16, 34 - Math.sin(a) * 16], [Math.cos(a) * 16, 34 + Math.sin(a) * 16]], 5, '#3A4150'); },
  scooter(ctx, t) { bump(ctx, t, () => { path(ctx, '#3FB7D9', () => { ctx.moveTo(-82, 34); ctx.quadraticCurveTo(-88, -8, -44, -10); ctx.lineTo(-8, -8); ctx.quadraticCurveTo(-4, 26, 22, 26); ctx.quadraticCurveTo(40, 22, 40, -32); ctx.lineTo(56, -36); ctx.quadraticCurveTo(76, 40, 30, 46); ctx.lineTo(-60, 46); }); box(ctx, -78, -24, 62, 16, 8, '#8D5A34'); line(ctx, [[48, -34], [40, -62], [22, -66]], 7, '#3A4150'); dot(ctx, 56, -36, 10, '#FFE066'); path(ctx, '#3FB7D9', () => ctx.arc(66, 48, 27, Math.PI, 0)); box(ctx, -88, 6, 8, 11, 3, RED); }); for (const x of [-52, 66]) wheel(ctx, t, x, 52, 20); },
  trishaw(ctx, t) { thin(ctx, t, -58, 34, 36); thin(ctx, t, 34, 34, 36); line(ctx, [[-58, 34], [-34, -22], [18, -22], [-12, 34], [-58, 34]], 6, '#2B8A57'); line(ctx, [[34, 34], [16, -46], [32, -50]], 6, '#2B8A57'); box(ctx, -52, -40, 28, 9, 4, INK); box(ctx, 36, 6, 54, 24, 6, '#C9423F'); box(ctx, 36, -30, 13, 44, 5, '#C9423F'); box(ctx, 48, -4, 36, 12, 5, '#FFD43B'); line(ctx, [[84, 28], [94, 46]], 6, '#2B8A57'); thin(ctx, t, 72, 50, 20); },
  threewheeler(ctx, t) { bump(ctx, t, () => { path(ctx, '#2F9E6B', () => { ctx.moveTo(-84, 40); ctx.lineTo(-84, 2); ctx.lineTo(48, 2); ctx.quadraticCurveTo(78, 6, 84, 40); }); for (const [x, y] of [[-76, -48], [-20, -48], [40, -48]]) line(ctx, [[x, 4], [x, y]], 6, '#3A4150'); path(ctx, '#FFD43B', () => { ctx.moveTo(-92, -42); ctx.quadraticCurveTo(-80, -70, -10, -70); ctx.quadraticCurveTo(48, -70, 60, -42); }); shape(ctx, [[42, 2], [42, -42], [54, -42], [66, 4]], GLASS); box(ctx, -70, -18, 40, 20, 6, '#C9423F'); box(ctx, -8, -12, 32, 14, 5, '#C9423F'); dot(ctx, 76, 20, 8, '#FFE066'); box(ctx, -84, 18, 150, 7, 0, '#FFD43B'); }); for (const x of [-52, 58]) wheel(ctx, t, x, 46, 19); },
  oxcart(ctx, t) { const n = wave(t, 1.2) * 3; for (const [i, x] of [36, 52, 72, 86].entries()) line(ctx, [[x, 34], [x + (i % 2 ? n : -n), 70]], 8, '#C9B79B'); oval(ctx, 60, 20, 34, 22, '#EADBC3'); dot(ctx, 88, 2 + n, 15, '#EADBC3'); curve(ctx, 86, -16 + n, 12, 0.2, 2.4, 5, '#7A5232'); eye(ctx, 91, 0 + n, 3.6); line(ctx, [[-60, 20], [70, 4]], 7, STEM); path(ctx, '#D9A85C', () => { ctx.moveTo(-90, 6); ctx.bezierCurveTo(-90, -62, 10, -62, 10, 6); }); for (const x of [-64, -40, -16]) curve(ctx, x + 60, 6, 62, Math.PI, Math.PI + 0.9, 3, '#B07F38'); box(ctx, -94, 4, 110, 18, 4, '#9A6235'); ring(ctx, -40, 42, 36, 8, '#7A4A28'); for (let i = 0; i < 6; i++) { const a = t * 1.2 + (i * TAU) / 6; line(ctx, [[-40, 42], [-40 + Math.cos(a) * 34, 42 + Math.sin(a) * 34]], 5, '#7A4A28'); } dot(ctx, -40, 42, 9, '#5F3A1F'); },
  helicopter(ctx, t) { const y = wave(t, 2.2) * 5; at(ctx, 0, y, 1, () => { line(ctx, [[-20, 6], [-88, -12]], 13, '#2F7FD6'); shape(ctx, [[-80, -12], [-98, -40], [-92, -4]], '#1F5FA8'); const r = Math.abs(Math.cos(t * 18)); line(ctx, [[14, -34], [14, -56]], 7, '#3A4150'); line(ctx, [[14 - 82 * r, -58], [14 + 82 * r, -58]], 7, '#5C6473'); oval(ctx, 22, 8, 58, 42, '#3D97E8'); path(ctx, GLASS, () => { ctx.moveTo(28, -26); ctx.quadraticCurveTo(76, -20, 78, 12); ctx.lineTo(28, 12); }); line(ctx, [[0, 46], [-4, 64]], 5, '#3A4150'); line(ctx, [[42, 46], [46, 64]], 5, '#3A4150'); line(ctx, [[-28, 66], [70, 66], [80, 58]], 6, '#3A4150'); turned(ctx, -92, -18, t * 14, () => line(ctx, [[-14, 0], [14, 0]], 4, '#5C6473')); box(ctx, -14, -8, 26, 22, 5, GLASS); }); },
  spaceship(ctx, t) { const f = 18 + Math.abs(wave(t, 0.3)) * 14; at(ctx, 0, wave(t, 2) * 4 - 8, 0.94, () => { shape(ctx, [[-18, 56], [18, 56], [0, 70 + f]], '#FFB31A'); shape(ctx, [[-10, 56], [10, 56], [0, 58 + f * 0.7]], '#FF5A3C'); both((n) => path(ctx, '#C9343A', () => { ctx.moveTo(n * 26, 6); ctx.quadraticCurveTo(n * 62, 28, n * 56, 70); ctx.lineTo(n * 22, 50); })); path(ctx, '#F2F5FA', () => { ctx.moveTo(0, -96); ctx.bezierCurveTo(48, -56, 38, 16, 26, 56); ctx.lineTo(-26, 56); ctx.bezierCurveTo(-38, 16, -48, -56, 0, -96); }); path(ctx, RED, () => { ctx.moveTo(0, -96); ctx.quadraticCurveTo(24, -76, 30, -48); ctx.lineTo(-30, -48); ctx.quadraticCurveTo(-24, -76, 0, -96); }); dot(ctx, 0, -16, 19, '#7A8494'); dot(ctx, 0, -16, 13, '#5BB3FA'); box(ctx, -28, 34, 56, 9, 3, '#C9D3E0'); }); },
  hotairballoon(ctx, t) { const y = wave(t, 3) * 6; at(ctx, 0, y, 0.96, () => { both((n) => line(ctx, [[n * 28, 26], [n * 15, 62]], 3.4, STEM)); const o = () => { ctx.moveTo(-22, 34); ctx.bezierCurveTo(-110, -40, -60, -98, 0, -98); ctx.bezierCurveTo(60, -98, 110, -40, 22, 34); }; path(ctx, RED, o); inside(ctx, o, () => { oval(ctx, 0, -40, 50, 82, '#FFD43B'); oval(ctx, 0, -40, 27, 82, '#3D97E8'); }); box(ctx, -24, 28, 48, 8, 4, '#C9343A'); box(ctx, -18, 60, 36, 30, [3, 3, 9, 9], '#B07F38'); for (const yy of [70, 80]) line(ctx, [[-14, yy], [14, yy]], 2.6, '#8D5A34'); }); },
  ship(ctx, t) { const r = wave(t, 2.6) * 0.03; turned(ctx, 0, 0, r, () => { for (const [i, x] of [-22, 14].entries()) { box(ctx, x, -66, 22, 34, 3, RED); box(ctx, x, -58, 22, 7, 0, WHITE); dot(ctx, x + 6 - ((t * 12 + i * 9) % 26), -78 - ((t * 8 + i * 6) % 16), 9, '#DCE4ED99'); } box(ctx, -50, -36, 100, 24, 5, '#F2F5FA'); box(ctx, -66, -14, 136, 26, 5, '#F2F5FA'); for (const x of [-36, -12, 12, 34]) box(ctx, x - 6, -29, 12, 10, 3, '#5BB3FA'); for (const x of [-50, -26, -2, 22, 46]) dot(ctx, x, 0, 6, '#5BB3FA'); path(ctx, '#2B4FA8', () => { ctx.moveTo(-90, 10); ctx.lineTo(96, 10); ctx.quadraticCurveTo(84, 56, 62, 60); ctx.lineTo(-66, 60); }); line(ctx, [[-78, 26], [84, 26]], 5, WHITE); }); for (const y of [66, 80]) line(ctx, [-90, -45, 0, 45, 90].map((x, i) => [x * (y > 70 ? 0.8 : 1), y + (i % 2 ? 5 : -3) * wave(t, 1.6)]), 7, '#5BB3FA'); },
  submarine(ctx, t) { const y = wave(t, 2.8) * 5; at(ctx, 0, y, 1, () => { line(ctx, [[-4, -36], [-4, -72], [20, -72]], 9, '#C98A00'); box(ctx, 14, -80, 13, 17, 4, '#5BB3FA'); box(ctx, -32, -50, 56, 32, [12, 12, 0, 0], '#F0A800'); const r = Math.abs(Math.cos(t * 8)); line(ctx, [[-90, 14 - 26 * r], [-90, 14 + 26 * r]], 9, '#5C6473'); oval(ctx, 0, 14, 84, 40, '#FFC61A'); for (const x of [-36, 6, 46]) { dot(ctx, x, 8, 15, '#C98A00'); dot(ctx, x, 8, 10.5, GLASS); } box(ctx, -60, 34, 120, 6, 3, '#F0A800'); }); for (let i = 0; i < 3; i++) { const p = (t / 2 + i / 3) % 1; ring(ctx, 72 + i * 8, -10 - p * 70, 5 + i * 2, 3, '#8FD0FF'); } },
  metro(ctx, t) { box(ctx, -96, 60, 192, 7, 3, '#5C6473'); for (let i = 0; i < 6; i++) box(ctx, -92 + ((i * 34 - t * 40) % 204 + 204) % 204 - 4, 67, 14, 8, 2, '#8D5A34'); bump(ctx, t, () => { box(ctx, -94, -46, 126, 96, [12, 4, 6, 6], '#E9EEF5'); path(ctx, '#E9EEF5', () => { ctx.moveTo(30, -46); ctx.quadraticCurveTo(84, -44, 96, 20); ctx.lineTo(96, 50); ctx.lineTo(30, 50); }); box(ctx, -94, 14, 190, 13, 0, '#2F7FD6'); for (const x of [-84, -14]) window(ctx, x, -32, 32, 32); box(ctx, -46, -34, 26, 80, 4, '#B9C6D8'); window(ctx, -43, -30, 20, 30, 3); shape(ctx, [[36, 0], [36, -32], [54, -30], [76, 0]], GLASS); dot(ctx, 88, 36, 5, '#FFE066'); }); for (const x of [-66, -36, 34, 64]) dot(ctx, x, 54, 8, '#2E3442'); },
};

// ---- shapes ----
const corners = (n, r, turn = -Math.PI / 2, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + Math.cos(turn + (i * TAU) / n) * r, y + Math.sin(turn + (i * TAU) / n) * r]);
const edged = (ctx, points, fill, edge) => { shape(ctx, points, fill); ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = edge; ctx.beginPath(); points.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.stroke(); };
const swing = (draw) => (ctx, t) => turned(ctx, 0, 0, wave(t, 3) * 0.07, () => draw(ctx, t));
const polygon = (n, fill, edge, r = 80, turn) => swing((ctx) => edged(ctx, corners(n, r, turn), fill, edge));
export const FORMS = {
  circle: swing((ctx) => { dot(ctx, 0, 0, 76, '#F2545B'); ring(ctx, 0, 0, 76, 7, '#C9343A'); }),
  square: swing((ctx) => edged(ctx, [[-66, -66], [66, -66], [66, 66], [-66, 66]], '#3D97E8', '#2468B0')),
  triangle: swing((ctx) => edged(ctx, [[0, -76], [82, 66], [-82, 66]], '#FFC61A', '#D99A00')),
  rectangle: swing((ctx) => edged(ctx, [[-86, -48], [86, -48], [86, 48], [-86, 48]], '#4FAF4A', '#33802F')),
  oval: swing((ctx) => { oval(ctx, 0, 0, 86, 56, '#9B6BEF'); ctx.lineWidth = 7; ctx.strokeStyle = '#6E42C1'; ctx.beginPath(); ctx.ellipse(0, 0, 86, 56, 0, 0, TAU); ctx.stroke(); }),
  diamond: swing((ctx) => edged(ctx, [[0, -86], [62, 0], [0, 86], [-62, 0]], '#2FB8C9', '#1B8492')),
  pentagon: polygon(5, '#FF8A3D', '#CC5F17'), hexagon: polygon(6, '#F28FB8', '#C75488'), octagon: polygon(8, '#E5484D', '#AD2A30', 80, Math.PI / 8),
  trapezoid: swing((ctx) => edged(ctx, [[-46, -52], [46, -52], [86, 52], [-86, 52]], '#7CCB5C', '#4C9A33')),
  parallelogram: swing((ctx) => edged(ctx, [[-46, -48], [90, -48], [46, 48], [-90, 48]], '#5B7FE8', '#3654B0')),
  semicircle: swing((ctx) => { path(ctx, '#FFB31A', () => ctx.arc(0, 40, 84, Math.PI, 0)); ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = '#D08400'; ctx.stroke(); }),
  heart(ctx, t) { const b = 1 + Math.max(0, wave(t, 1)) * 0.07; at(ctx, 0, 4, b, () => { path(ctx, '#F0436A', () => { ctx.moveTo(0, 78); ctx.bezierCurveTo(-124, -8, -66, -96, 0, -38); ctx.bezierCurveTo(66, -96, 124, -8, 0, 78); }); oval(ctx, -44, -28, 11, 17, SHINE, 0.6); }); },
  crescent: swing((ctx) => path(ctx, '#FFD43B', () => { ctx.arc(0, 0, 80, -1.1, 1.1, true); ctx.arc(30, 0, 72, 1.65, -1.65, false); })),
  cross: swing((ctx) => edged(ctx, [[-26, -76], [26, -76], [26, -26], [76, -26], [76, 26], [26, 26], [26, 76], [-26, 76], [-26, 26], [-76, 26], [-76, -26], [-26, -26]], '#2FB89C', '#1B8570')),
  arrow(ctx, t) { at(ctx, wave(t, 1.4) * 8, 0, 1, () => edged(ctx, [[-80, -24], [10, -24], [10, -62], [80, 0], [10, 62], [10, 24], [-80, 24]], '#FF7A2E', '#C24F0E')); },
  cube(ctx) { shape(ctx, [[0, -84], [74, -44], [0, -4], [-74, -44]], '#8CC4FF'); shape(ctx, [[-74, -44], [0, -4], [0, 84], [-74, 42]], '#3D97E8'); shape(ctx, [[74, -44], [0, -4], [0, 84], [74, 42]], '#2468B0'); },
  sphere(ctx) { dot(ctx, 0, 0, 78, '#C9343A'); dot(ctx, -8, -8, 66, '#E5484D'); dot(ctx, -18, -20, 44, '#F2777B'); dot(ctx, -28, -32, 17, '#FFD5D6'); },
  cone(ctx) { path(ctx, '#FF9A2E', () => { ctx.moveTo(0, -86); ctx.lineTo(66, 54); ctx.ellipse(0, 54, 66, 24, 0, 0, Math.PI); }); path(ctx, '#E07A12', () => { ctx.moveTo(0, -86); ctx.lineTo(66, 54); ctx.quadraticCurveTo(50, 78, 8, 78); }); },
  cylinder(ctx) { path(ctx, '#4FAF4A', () => { ctx.moveTo(-58, -56); ctx.lineTo(-58, 56); ctx.ellipse(0, 56, 58, 22, 0, Math.PI, 0, true); ctx.lineTo(58, -56); }); path(ctx, '#3A8A38', () => { ctx.moveTo(16, -40); ctx.lineTo(16, 77); ctx.quadraticCurveTo(58, 72, 58, 56); ctx.lineTo(58, -56); }); oval(ctx, 0, -56, 58, 22, '#A5DE8E'); },
  pyramid(ctx) { shape(ctx, [[0, -80], [28, 74], [-88, 46]], '#FFD43B'); shape(ctx, [[0, -80], [28, 74], [88, 34]], '#D99A00'); },
};

const about = (text) => Object.fromEntries(text.trim().split('\n').map((line) => { const [name, use] = line.split(': '); return [name.trim(), use]; }));
// What each one is for, in the format guide and for the AI.
export const PICTURE_USE = about(`
wolf: A gray wolf moves its ears. Animals, forest
deer: A deer with antlers. Animals, forest
camel: A camel with two humps. Animals, desert
kangaroo: A kangaroo jumps with its baby. Animals, Australia
koala: A koala. Animals, Australia
hippo: A hippo. Animals, river
rhino: A rhino with its horn. Animals
hedgehog: A hedgehog with its spines. Animals, forest
bat: A bat flaps its wings. Animals, night
buffalo: A water buffalo. Animals, farm, rice fields
donkey: A donkey with long ears. Animals, farm
raccoon: A raccoon with its dark mask. Animals, night
hamster: A hamster eats. Animals, pets
lizard: A lizard moves its tail. Animals
parrot: A colorful parrot on a branch. Birds, pets
peacock: A peacock shows its tail. Birds, beauty, Myanmar
flamingo: A pink flamingo on one leg. Birds
swan: A swan on the water. Birds, lake
eagle: An eagle flies. Birds, power, vision
spider: A spider hangs on its thread. Insects and small animals, web
scorpion: A scorpion moves its tail. Danger, small animals
caterpillar: A caterpillar crawls. Insects, growing, change
dragonfly: A dragonfly beats its wings. Insects, pond
grasshopper: A grasshopper jumps. Insects, garden
goldfish: A goldfish swims. Fish, pets
clownfish: An orange fish with white stripes. Fish, coral
angelfish: A yellow fish with blue stripes. Fish, aquarium
pufferfish: A pufferfish grows round. Fish, danger
tuna: A tuna swims. Fish, food
catfish: A catfish with whiskers. Fish, river, food
swordfish: A fish with a long sword. Fish, speed
dolphin: A dolphin swims. Sea, clever animals
seahorse: A seahorse floats. Sea
jellyfish: A jellyfish moves up and down. Sea
starfish: A smiling starfish. Sea, beach
shrimp: A shrimp. Sea, food
lobster: A lobster moves its claws. Sea, food
squid: A squid waves its arms. Sea, food
stingray: A ray glides. Sea
seal: A seal plays with a ball. Sea, show
seashell: A shell from the beach. Sea, holiday
pear: A green pear. Fruit
peach: A soft peach. Fruit
cherry: Two cherries. Fruit
kiwi: Half a kiwi. Fruit
coconut: A coconut with a straw. Fruit, drinks, beach
papaya: Half a papaya. Fruit
durian: A durian with thorns. Fruit
dragonfruit: Half a dragon fruit. Fruit
avocado: Half an avocado. Fruit, health
guava: Half a guava. Fruit
lime: Half a lime. Fruit, sour
blueberry: Three blueberries. Fruit
raspberry: A raspberry. Fruit
pomegranate: An open pomegranate. Fruit
lychee: Lychees, one of them peeled. Fruit
mangosteen: An open mangosteen. Fruit
rambutan: A hairy rambutan. Fruit
jackfruit: An open jackfruit. Fruit
plum: A purple plum. Fruit
potato: A potato. Vegetables
onion: A red onion. Vegetables, cooking
garlic: A garlic. Vegetables, cooking
corn: An ear of corn. Vegetables, farm
cabbage: A cabbage. Vegetables
broccoli: A broccoli. Vegetables, health
cauliflower: A cauliflower. Vegetables
eggplant: An eggplant. Vegetables
cucumber: A cucumber and a slice. Vegetables, salad
pumpkin: A pumpkin. Vegetables, Halloween
chili: A red chili. Vegetables, hot food
bellpepper: A yellow pepper. Vegetables
peas: Peas in their pod. Vegetables, teamwork
greenbeans: Three green beans. Vegetables
lettuce: A lettuce. Vegetables, salad
radish: A radish with leaves. Vegetables
ginger: A ginger root. Vegetables, cooking, health
okra: Two pieces of okra. Vegetables
beetroot: A beetroot. Vegetables
taxi: A yellow taxi drives. Vehicles, city
policecar: A police car with its lights on. Vehicles, help
racecar: A fast race car. Vehicles, speed
jeep: A green jeep. Vehicles, trips
van: A van drives. Vehicles, family, delivery
schoolbus: A yellow school bus. Vehicles, school
firetruck: A fire engine with a ladder. Vehicles, help
garbagetruck: A garbage truck. Vehicles, clean city
excavator: An excavator digs. Vehicles, building
cementmixer: A cement truck turns its drum. Vehicles, building
bicycle: A bicycle without a rider. Vehicles, health
scooter: A scooter. Vehicles, city
trishaw: A trishaw with a side seat. Vehicles, Myanmar
threewheeler: A three wheeler taxi. Vehicles, Myanmar, city
oxcart: An ox pulls a cart. Vehicles, village, Bagan
helicopter: A helicopter in the air. Vehicles, rescue
spaceship: A space rocket with fire. Vehicles, space, start
hotairballoon: A hot air balloon. Vehicles, Bagan, travel
ship: A big ship on the sea. Vehicles, travel
submarine: A submarine under water. Vehicles, sea
metro: A train in the city. Vehicles, city
circle: A red circle. Shapes
square: A blue square with four equal sides. Shapes
triangle: A yellow triangle with three sides. Shapes
rectangle: A green rectangle. Shapes
oval: A purple oval. Shapes
diamond: A diamond that stands on its point. Shapes
pentagon: Five sides. Shapes
hexagon: Six sides. Shapes
octagon: Eight sides, like a stop sign. Shapes
trapezoid: Four sides, two of them parallel. Shapes
parallelogram: A leaning rectangle. Shapes
semicircle: Half a circle. Shapes
heart: A heart beats. Shapes, love
crescent: A moon shape. Shapes, night
cross: A plus shape. Shapes, math
arrow: An arrow points to the right. Shapes, direction
cube: A cube. Solid shapes
sphere: A round ball. Solid shapes
cone: A cone. Solid shapes
cylinder: A cylinder. Solid shapes
pyramid: A pyramid. Solid shapes`);
// Titles for names that are written as one word.
export const PICTURE_TITLES = { dragonfruit: 'Dragon fruit', bellpepper: 'Bell pepper', greenbeans: 'Green beans', policecar: 'Police car', racecar: 'Race car', schoolbus: 'School bus', firetruck: 'Fire truck', garbagetruck: 'Garbage truck', cementmixer: 'Cement mixer', threewheeler: 'Three wheeler', oxcart: 'Ox cart', hotairballoon: 'Hot air balloon' };
