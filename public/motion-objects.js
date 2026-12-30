// Pictures of animals, food and things around us, such as a dinosaur or an orange.
// They keep their own colors on every theme. Each fits a box from -100 to 100.
// This file does not import the other drawings, so it can be loaded first.
import { styledDot } from './comic.js';
import { INK } from './motion-bright.js';
import { curve } from './motion-figure.js';
import { TAU, at, box, dot, line, shape, wave } from './motion-parts.js';

export const oval = (ctx, x, y, rx, ry, color, turn = 0) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, turn, 0, TAU); ctx.fill(); };
export const path = (ctx, color, draw) => { ctx.fillStyle = color; ctx.beginPath(); draw(); ctx.closePath(); ctx.fill(); };
export const [LEAF, STEM, RED, SHINE] = ['#40B35A', '#8D5A34', '#E5484D', '#FFFFFF88'];
export const leaf = (ctx, x, y, s = 1, turn = -0.4) => oval(ctx, x, y, 24 * s, 11 * s, LEAF, turn);

export const THINGS = {
  orange(ctx) { dot(ctx, 0, 12, 70, '#FF9A2E'); line(ctx, [[0, -54], [4, -76]], 9, STEM); leaf(ctx, 30, -70); oval(ctx, -32, -14, 12, 20, SHINE, 0.6); for (const [x, y] of [[20, 0], [36, 30], [2, 46], [-22, 40], [10, 22]]) dot(ctx, x, y, 3, '#E07A12'); },
  apple(ctx) { line(ctx, [[0, -40], [8, -82]], 9, STEM); leaf(ctx, 36, -72); for (const s of [-1, 1]) oval(ctx, s * 26, 14, 46, 62, RED); oval(ctx, -38, -10, 9, 18, SHINE, 0.4); },
  banana(ctx) { path(ctx, '#FFD43B', () => { ctx.moveTo(-74, -44); ctx.bezierCurveTo(-60, 90, 50, 100, 84, 6); ctx.bezierCurveTo(40, 44, -24, 30, -50, -52); }); line(ctx, [[-62, -48], [-68, -70]], 13, STEM); dot(ctx, 82, 6, 7, STEM); curve(ctx, 0, -30, 84, 0.7, 2.2, 4, '#E0AE12'); },
  lemon(ctx) { oval(ctx, 0, 0, 72, 52, '#FFE14D', -0.3); oval(ctx, 70, -22, 14, 10, '#FFE14D', -0.3); oval(ctx, -70, 22, 14, 10, '#FFE14D', -0.3); leaf(ctx, 60, -52); oval(ctx, -26, -14, 18, 9, SHINE, -0.3); },
  grapes(ctx) { line(ctx, [[0, -44], [6, -84]], 8, STEM); leaf(ctx, 32, -68, 1.1); [[-48, -30], [-16, -34], [16, -34], [48, -30], [-32, -2], [0, -4], [32, -2], [-16, 28], [16, 28], [0, 56]].forEach(([x, y]) => { dot(ctx, x, y, 21, '#8B5CF6'); dot(ctx, x - 6, y - 7, 5, SHINE); }); },
  mango(ctx) { oval(ctx, 0, 10, 56, 72, '#FFB627', 0.5); oval(ctx, 24, -14, 26, 38, '#FF8A3D', 0.5); line(ctx, [[34, -52], [42, -76]], 9, STEM); leaf(ctx, 64, -64); oval(ctx, -24, 14, 9, 22, SHINE, 0.5); },
  watermelon(ctx) { const half = (r, color) => path(ctx, color, () => ctx.arc(0, -34, r, 0, Math.PI)); half(92, '#2E9E4F'); half(80, '#D9F2C4'); half(71, '#F2545B'); for (const [x, y] of [[-40, -14], [0, -14], [40, -14], [-20, 10], [20, 10]]) oval(ctx, x, y, 4, 7, INK); },
  strawberry(ctx) { path(ctx, RED, () => { ctx.moveTo(0, 90); ctx.bezierCurveTo(-50, 60, -92, -44, -30, -46); ctx.quadraticCurveTo(0, -54, 30, -46); ctx.bezierCurveTo(92, -44, 50, 60, 0, 90); }); for (const a of [-0.9, -0.3, 0.3, 0.9]) oval(ctx, a * 40, -52, 24, 10, LEAF, a); line(ctx, [[0, -54], [4, -80]], 8, STEM); for (const [x, y] of [[-34, -18], [0, -22], [34, -18], [-20, 12], [20, 12], [0, 42]]) oval(ctx, x, y, 3.5, 6, '#FFE08A'); },
  pineapple(ctx) { for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) line(ctx, [[a * 20, -34], [a * 56, -88 + Math.abs(a) * 24]], 14, LEAF); oval(ctx, 0, 28, 48, 64, '#FFC233'); for (const k of [-1, 0, 1]) { line(ctx, [[-32 + k * 22, 62], [22 + k * 20, -12]], 4, '#D98E12'); line(ctx, [[32 + k * 22, 62], [-22 + k * 20, -12]], 4, '#D98E12'); } },
  tomato(ctx) { oval(ctx, 0, 14, 74, 62, RED); for (const a of [-1.2, -0.6, 0, 0.6, 1.2]) line(ctx, [[0, -42], [Math.sin(a) * 34, -44 + Math.cos(a) * 22]], 9, LEAF); line(ctx, [[0, -44], [2, -68]], 9, LEAF); oval(ctx, -38, -6, 10, 17, SHINE, 0.5); },
  carrot(ctx) { for (const a of [-1, 0, 1]) line(ctx, [[0, -40], [a * 28, -88 + Math.abs(a) * 10]], 13, LEAF); path(ctx, '#FF8A3D', () => { ctx.moveTo(-34, -36); ctx.quadraticCurveTo(0, -56, 34, -36); ctx.quadraticCurveTo(28, 30, 0, 92); ctx.quadraticCurveTo(-28, 30, -34, -36); }); for (const [x, y] of [[-24, -12], [2, 12], [-14, 36]]) line(ctx, [[x, y], [x + 18, y]], 5, '#DB651A'); },
  egg(ctx) { path(ctx, '#F7D9B5', () => { ctx.moveTo(0, -78); ctx.bezierCurveTo(46, -78, 84, 78, 0, 78); ctx.bezierCurveTo(-84, 78, -46, -78, 0, -78); }); oval(ctx, -20, -10, 9, 22, SHINE, 0.3); },
  cup(ctx) { ctx.lineWidth = 13; ctx.strokeStyle = '#2F7FD6'; ctx.beginPath(); ctx.arc(52, 8, 26, -1.5, 1.6); ctx.stroke(); box(ctx, -62, -44, 116, 116, [8, 8, 34, 34], '#3D97E8'); oval(ctx, -4, -44, 58, 13, '#7A4A28'); for (const x of [-26, 14]) curve(ctx, x, -72, 13, -1.4, 1.2, 6, '#9FB3C8'); },
  umbrella(ctx) { line(ctx, [[0, -60], [0, 66]], 8, STEM); curve(ctx, 15, 66, 15, 0, Math.PI, 8, STEM); path(ctx, '#8B6BEF', () => ctx.arc(0, 0, 84, Math.PI, 0)); path(ctx, '#B79CFF', () => { ctx.ellipse(0, 0, 32, 84, 0, Math.PI, 0); }); line(ctx, [[0, -84], [0, -94]], 7, STEM); },
  pencil(ctx) { ctx.save(); ctx.rotate(0.7); box(ctx, -17, -62, 34, 114, 0, '#FFC233'); box(ctx, -5, -62, 10, 114, 0, '#F5A800'); box(ctx, -17, -88, 34, 20, [8, 8, 0, 0], '#F2646A'); box(ctx, -17, -70, 34, 10, 0, '#9FB3C8'); shape(ctx, [[-17, 52], [17, 52], [0, 90]], '#F7D9B5'); shape(ctx, [[-7, 75], [7, 75], [0, 90]], INK); ctx.restore(); },
  hat(ctx) { oval(ctx, 0, 44, 92, 20, '#D9A441'); path(ctx, '#EDBE5C', () => { ctx.moveTo(-50, 42); ctx.bezierCurveTo(-52, -70, 52, -70, 50, 42); }); box(ctx, -50, 18, 100, 20, 3, RED); },
  bird(ctx, t) { const f = wave(t, 0.8) * 14; shape(ctx, [[-44, 14], [-92, -8], [-84, 34]], '#2F7FD6'); oval(ctx, -4, 16, 54, 42, '#5BB3FA'); dot(ctx, 42, -26, 31, '#5BB3FA'); shape(ctx, [[68, -34], [94, -22], [68, -14]], '#F5A800'); dot(ctx, 50, -32, 5, INK); path(ctx, '#2F7FD6', () => { ctx.moveTo(18, 4); ctx.quadraticCurveTo(-24, -50 - f, -58, -30 - f); ctx.quadraticCurveTo(-44, 26, 18, 4); }); for (const x of [-12, 10]) line(ctx, [[x, 56], [x, 78]], 6, '#F5A800'); },
  dinosaur(ctx, t) {
    const [skin, dark, nod, tail] = ['#4DB86A', '#349450', wave(t, 2.4) * 4, wave(t, 1.8) * 6];
    for (const x of [-20, 30]) box(ctx, x - 9, 34, 20, 48, [4, 4, 7, 7], dark); // the far legs
    for (const [x, y] of [[-34, -8], [-12, -20], [12, -20], [32, -8]]) shape(ctx, [[x - 13, y + 8], [x, y - 16], [x + 13, y + 8]], '#FFB627');
    path(ctx, skin, () => { ctx.moveTo(-34, -4); ctx.quadraticCurveTo(-66, 26, -98, 6 + tail); ctx.quadraticCurveTo(-72, 62, -22, 50); }); // tail
    path(ctx, skin, () => { ctx.moveTo(14, 6); ctx.bezierCurveTo(44, -4, 36, -44, 44 + nod, -72); ctx.lineTo(70 + nod, -58); ctx.bezierCurveTo(64, -20, 76, 20, 44, 44); }); // neck
    oval(ctx, 2, 22, 52, 36, skin);
    oval(ctx, 4, 38, 34, 16, '#BFE8B0');
    for (const x of [-38, 14]) box(ctx, x, 36, 23, 50, [6, 6, 8, 8], skin);
    oval(ctx, 64 + nod, -68, 30, 19, skin);
    dot(ctx, 60 + nod, -74, 6, '#FFFFFF'); dot(ctx, 62 + nod, -74, 3.4, INK);
    dot(ctx, 86 + nod, -72, 2.2, dark);
    curve(ctx, 74 + nod, -66, 12, 0.3, 1.7, 3.5, INK);
    for (const [x, y] of [[-20, 8], [0, 2], [18, 12]]) dot(ctx, x, y, 5, dark);
  },
  chair(ctx) { line(ctx, [[-44, 8], [-50, 88]], 13, STEM); line(ctx, [[44, 8], [50, 88]], 13, STEM); for (const x of [-40, 40]) line(ctx, [[x, 0], [x, -84]], 13, '#B97A48'); for (const y of [-74, -42]) box(ctx, -42, y, 84, 18, 5, '#C68A5B'); box(ctx, -58, -4, 116, 24, 8, '#C68A5B'); },
  goat(ctx, t) {
    const chew = Math.abs(wave(t, 0.8)) * 3;
    for (const n of [-1, 1]) { curve(ctx, n * 34, -52, 26, n > 0 ? Math.PI * 1.05 : Math.PI * 1.35, n > 0 ? Math.PI * 1.65 : Math.PI * 1.95, 12, '#A08060'); oval(ctx, n * 56, -14, 24, 10, '#E3D5C0', n * 0.35); }
    oval(ctx, 0, 0, 42, 52, '#F6EEDF'); oval(ctx, 0, 30 + chew, 26, 22, '#E9C9B4');
    shape(ctx, [[-10, 48 + chew], [10, 48 + chew], [0, 84 + chew]], '#CDBDA4');
    for (const n of [-1, 1]) { if (!styledDot(ctx, n * 18, -8, 6)) dot(ctx, n * 18, -8, 6, INK); oval(ctx, n * 8, 24 + chew, 2.6, 3.6, INK); }
    curve(ctx, 0, 30 + chew, 9, 0.4, Math.PI - 0.4, 3.4, INK);
  },
  zebra(ctx, t) {
    const ear = wave(t, 2) * 3;
    for (const n of [-1, 1]) { oval(ctx, n * 34, -62 + n * ear, 11, 24, '#F7F7FA', n * 0.4); oval(ctx, n * 34, -60 + n * ear, 5, 15, INK, n * 0.4); }
    box(ctx, -40, -58, 80, 130, [38, 38, 34, 34], '#F7F7FA');
    for (const y of [-34, -12, 10]) for (const n of [-1, 1]) shape(ctx, [[n * 41, y - 7], [n * 41, y + 7], [n * 16, y + 2]], INK);
    shape(ctx, [[-10, -60], [10, -60], [0, -26]], INK); for (const x of [-10, 0, 10]) line(ctx, [[x, -58], [x * 1.4, -80]], 9, INK);
    oval(ctx, 0, 54, 38, 27, '#6B6474');
    for (const n of [-1, 1]) { if (!styledDot(ctx, n * 20, -2, 6.5)) { dot(ctx, n * 20, -2, 6.5, INK); dot(ctx, n * 20 + 2, -4, 2, '#FFFFFF'); } oval(ctx, n * 13, 48, 3.6, 5, INK); }
    curve(ctx, 0, 56, 13, 0.4, Math.PI - 0.4, 3.6, INK);
  },
  snake(ctx, t) {
    const w = wave(t, 2) * 5;
    ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.strokeStyle = '#40B35A'; ctx.beginPath(); ctx.moveTo(84, 74); ctx.bezierCurveTo(30, 100, -100, 92, -70, 48); ctx.bezierCurveTo(-46, 14, 66, 60, 56, 10); ctx.bezierCurveTo(48, -26, -20, 0, -22 + w, -46); ctx.stroke();
    for (const [x, y] of [[44, 78], [2, 80], [-42, 76], [-30, 36], [18, 32], [42, -2], [8, -12]]) dot(ctx, x, y, 7, '#FFD43B');
    if (t % 1.6 < 0.7) { line(ctx, [[-50 + w, -52], [-74 + w, -50]], 4, RED); line(ctx, [[-86 + w, -58], [-74 + w, -50], [-86 + w, -43]], 4, RED); }
    oval(ctx, -26 + w, -58, 32, 23, '#40B35A'); for (const x of [-38, -18]) { dot(ctx, x + w, -66, 7, '#FFFFFF'); dot(ctx, x - 1 + w, -66, 3.8, INK); }
  },
  bee(ctx, t) {
    const f = Math.abs(wave(t, 0.16)) * 8;
    for (const n of [-1, 1]) oval(ctx, 6 + n * 22, -48 + f, 20, 34, '#CFE8FFDD', n * 0.5);
    shape(ctx, [[74, 6], [98, 14], [74, 24]], INK);
    ctx.save(); ctx.beginPath(); ctx.ellipse(12, 16, 68, 44, 0, 0, TAU); ctx.clip(); box(ctx, -60, -40, 150, 110, 0, '#FFD43B'); for (const x of [2, 34, 62]) box(ctx, x, -40, 15, 110, 0, INK); ctx.restore();
    for (const n of [-1, 1]) { line(ctx, [[-40, -14], [-48 + n * 12, -46]], 4.5, INK); dot(ctx, -48 + n * 12, -48, 6, INK); }
    dot(ctx, -40, 12, 34, '#FFD43B'); for (const x of [-54, -34]) dot(ctx, x, 6, 5, INK); curve(ctx, -44, 14, 9, 0.4, Math.PI - 0.4, 3.6, INK);
  },
  ant(ctx, t) {
    const c = '#B5533C';
    for (const [i, x] of [-22, 2, 24].entries()) { const k = wave(t, 0.5, i * 0.33) * 7; line(ctx, [[x, 16], [x - 12 + k, 44], [x - 18 + k, 72]], 6, '#8A3B29'); }
    oval(ctx, 56, 4, 38, 29, c); oval(ctx, 4, 14, 26, 18, c);
    for (const n of [0, 1]) line(ctx, [[-52, -26], [-62 + n * 22, -52], [-80 + n * 26, -66 + wave(t, 1, n * 0.3) * 4]], 5, '#8A3B29');
    dot(ctx, -46, 0, 33, c); for (const x of [-60, -40]) { dot(ctx, x, -6, 7, '#FFFFFF'); dot(ctx, x - 1, -6, 3.6, INK); } curve(ctx, -50, 6, 9, 0.4, Math.PI - 0.4, 3.6, INK);
  },
  ladybug(ctx, t) {
    const o = Math.max(0, wave(t, 3)) * 0.16;
    for (const y of [0, 26, 50]) line(ctx, [[-76, y + 8], [-50, y], [50, y], [76, y + 8]], 7, INK);
    for (const n of [-1, 1]) line(ctx, [[n * 10, -62], [n * 26, -88]], 5, INK);
    dot(ctx, 0, -44, 30, INK); oval(ctx, 0, 20, 40, 52, INK);
    for (const n of [-1, 1]) { ctx.save(); ctx.translate(0, -30); ctx.rotate(-n * o); path(ctx, RED, () => ctx.ellipse(0, 52, 60, 58, 0, n > 0 ? -Math.PI / 2 : Math.PI / 2, n > 0 ? Math.PI / 2 : Math.PI * 1.5)); for (const [x, y] of [[26, 24], [38, 56], [20, 82]]) dot(ctx, n * x, y, 9, INK); ctx.restore(); }
    line(ctx, [[0, -30], [0, 78]], 4, INK); for (const n of [-1, 1]) { dot(ctx, n * 12, -50, 7, '#FFFFFF'); dot(ctx, n * 12, -50, 3.4, INK); }
  },
  whale(ctx, t) {
    const [f, p] = [wave(t, 2) * 5, (t % 2.4) / 2.4];
    for (const n of [-1, 1]) curve(ctx, -22 + n * 13, -40 - p * 12, 13, n > 0 ? Math.PI : Math.PI * 1.1, n > 0 ? Math.PI * 1.9 : TAU, 6, '#8FD0FF');
    shape(ctx, [[62, 4], [94, -46 + f], [76, -28 + f], [58, -48 + f]], '#2F7FD6');
    path(ctx, '#3D97E8', () => { ctx.moveTo(-90, 24); ctx.bezierCurveTo(-88, -50, 20, -48, 44, 6); ctx.quadraticCurveTo(58, 18, 74, -26 + f); ctx.quadraticCurveTo(96, 72, 10, 76); ctx.quadraticCurveTo(-88, 80, -90, 24); });
    path(ctx, '#DCEEFF', () => { ctx.moveTo(-89, 30); ctx.quadraticCurveTo(-30, 52, 36, 72); ctx.quadraticCurveTo(-84, 90, -89, 30); });
    dot(ctx, -56, 10, 6, INK); dot(ctx, -54, 8, 2, '#FFFFFF'); oval(ctx, -8, 44, 20, 9, '#2F7FD6', 0.5 + f * 0.03);
  },
  shark(ctx, t) {
    const f = wave(t, 1.2) * 8;
    shape(ctx, [[-4, -28], [26, -80], [40, -20]], '#7A8CA3'); shape(ctx, [[62, 6], [98, -44 + f], [84, 6], [98, 46 + f]], '#7A8CA3');
    path(ctx, '#93A5BC', () => { ctx.moveTo(-94, 2); ctx.bezierCurveTo(-50, -58, 40, -38, 78, 6); ctx.bezierCurveTo(40, 48, -40, 60, -94, 2); });
    path(ctx, '#F2F6FA', () => { ctx.moveTo(-90, 6); ctx.bezierCurveTo(-40, 26, 30, 26, 66, 14); ctx.bezierCurveTo(30, 48, -40, 54, -90, 6); });
    shape(ctx, [[4, 28], [30, 74], [38, 24]], '#7A8CA3'); dot(ctx, -52, -8, 6, INK); for (const x of [-8, 2, 12]) curve(ctx, x + 12, 0, 14, 2.5, 3.8, 3.4, '#6B7C93');
    path(ctx, INK, () => { ctx.moveTo(-74, 14); ctx.quadraticCurveTo(-50, 40, -28, 24); }); for (const x of [-64, -54, -44]) shape(ctx, [[x, 17 + (x + 74) * 0.18], [x + 8, 19 + (x + 74) * 0.18], [x + 4, 27 + (x + 74) * 0.12]], '#FFFFFF');
  },
  octopus(ctx, t) {
    const c = '#B27CF0';
    for (let i = 0; i < 6; i++) { const x = -50 + i * 20; const w = wave(t, 1.8, i * 0.17) * 9; ctx.strokeStyle = c; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x * 0.8, 20); ctx.bezierCurveTo(x, 50, x * 1.5 + w, 50, x * 1.4 + w, 84); ctx.stroke(); }
    path(ctx, c, () => { ctx.moveTo(-54, 34); ctx.bezierCurveTo(-78, -100, 78, -100, 54, 34); }); oval(ctx, -26, -46, 10, 16, SHINE, 0.5);
    for (const x of [-20, 20]) { dot(ctx, x, -12, 14, '#FFFFFF'); dot(ctx, x + 2, -11, 7, INK); } curve(ctx, 0, 8, 12, 0.4, Math.PI - 0.4, 4, INK);
  },
  crab(ctx, t) {
    const [c, k] = ['#F0653A', wave(t, 1.2) * 6];
    for (const n of [-1, 1]) {
      for (const y of [30, 44, 58]) line(ctx, [[n * 44, y - 8], [n * 74, y], [n * 82, y + 18]], 8, '#C94A24');
      line(ctx, [[n * 50, 6], [n * 74, -22 + n * k]], 12, c); dot(ctx, n * 74, -42 + n * k, 24, c);
      line(ctx, [[n * 20, -8], [n * 20, -36]], 7, c); dot(ctx, n * 20, -42, 11, '#FFFFFF'); dot(ctx, n * 20, -41, 5.5, INK);
      line(ctx, [[n * 74, -44 + n * k], [n * 80, -64 + n * k]], 4, '#A83A18');
    }
    oval(ctx, 0, 26, 60, 40, c); curve(ctx, 0, 24, 18, 0.4, Math.PI - 0.4, 4.5, INK); for (const n of [-1, 1]) oval(ctx, n * 36, 28, 9, 6, '#FF9C7A');
  },
  snail(ctx, t) {
    const x = wave(t, 3) * 5;
    path(ctx, '#EBC08A', () => { ctx.moveTo(-88 + x, 78); ctx.lineTo(90, 78); ctx.quadraticCurveTo(60, 50, 0, 54); ctx.quadraticCurveTo(-38, 56, -44 + x, 10); ctx.quadraticCurveTo(-66 + x, -18, -88 + x, 10); ctx.closePath(); });
    for (const n of [0, 1]) { line(ctx, [[-76 + n * 20 + x, 4], [-86 + n * 32 + x, -34]], 6, '#EBC08A'); dot(ctx, -86 + n * 32 + x, -38, 7, INK); }
    dot(ctx, 22, 14, 52, '#C2703D'); curve(ctx, 22, 14, 36, 0.4, 5.6, 8, '#F0A868'); curve(ctx, 20, 14, 19, 1, 6, 8, '#F0A868'); dot(ctx, 20, 14, 5, '#F0A868'); curve(ctx, -70 + x, 26, 9, 0.4, 2.2, 4, INK);
  },
  dragon(ctx, t) {
    const [c, f] = ['#E5484D', wave(t, 1.4)];
    for (const n of [-1, 1]) shape(ctx, [[n * 26, 10], [n * 94, -44 - f * 12], [n * 84, 2 - f * 6], [n * 72, 14 - f * 4], [n * 56, 30], [n * 30, 40]], '#FFB627');
    line(ctx, [[20, 80], [66, 86], [82, 58 + f * 5]], 14, c); shape(ctx, [[70, 60 + f * 5], [96, 58 + f * 5], [84, 36 + f * 5]], '#FFB627');
    oval(ctx, 0, 48, 36, 42, c); oval(ctx, 0, 54, 21, 30, '#FFE0B0'); for (const n of [-1, 1]) { oval(ctx, n * 22, 88, 15, 8, '#C2353A'); shape(ctx, [[n * 14, -56], [n * 32, -92], [n * 36, -46]], '#FFE0B0'); }
    oval(ctx, 0, -28, 46, 36, c); oval(ctx, 0, -12, 30, 18, '#F2777B'); for (const n of [-1, 1]) { dot(ctx, n * 19, -36, 9, '#FFFFFF'); dot(ctx, n * 18, -35, 5, INK); oval(ctx, n * 9, -16, 3, 4, INK); } curve(ctx, 0, -12, 11, 0.4, Math.PI - 0.4, 3.6, INK);
  },
  water(ctx, t) {
    const w = wave(t, 1.8) * 4;
    shape(ctx, [[-50, -74], [50, -74], [38, 84], [-38, 84]], '#DDEFFC'); path(ctx, '#4FB0F5', () => { ctx.moveTo(-43, -26 + w); ctx.quadraticCurveTo(-20, -40 - w, 0, -26); ctx.quadraticCurveTo(22, -12 + w, 43, -26 - w); ctx.lineTo(34, 76); ctx.lineTo(-34, 76); });
    for (const [i, x] of [-16, 8, 20].entries()) { const p = (t / 2.2 + i / 3) % 1; dot(ctx, x, 66 - p * 80, 4 + i, '#BFE6FF'); } line(ctx, [[-30, -56], [-24, 40]], 6, SHINE);
  },
  milk(ctx) { shape(ctx, [[-42, -36], [-24, -74], [24, -74], [42, -36]], '#CFE3F7'); box(ctx, -26, -90, 52, 18, 3, '#3D97E8'); box(ctx, -42, -36, 84, 122, 6, '#F7FBFF'); box(ctx, -42, 6, 84, 44, 0, '#3D97E8'); path(ctx, '#FFFFFF', () => { ctx.arc(0, 32, 13, -0.35, Math.PI + 0.35); ctx.lineTo(0, 10); }); },
  bread(ctx) { box(ctx, -78, -28, 156, 92, 20, '#C98345'); for (const x of [-46, 0, 46]) dot(ctx, x, -24, 34, '#C98345'); box(ctx, -68, -18, 136, 72, 14, '#E8B06A'); for (const x of [-42, 0, 42]) { dot(ctx, x, -20, 26, '#E8B06A'); line(ctx, [[x - 10, -34], [x + 12, -10]], 7, '#C98345'); } },
  burger(ctx) { box(ctx, -72, 42, 144, 32, [8, 8, 24, 24], '#E09A45'); box(ctx, -78, 18, 156, 26, 12, '#7A4225'); shape(ctx, [[-76, 4], [76, 4], [44, 28], [14, 6], [-24, 28]], '#FFD43B'); for (let i = 0; i < 7; i++) oval(ctx, -66 + i * 22, 4, 15, 9, '#5CC46F'); path(ctx, '#EFAE58', () => { ctx.moveTo(-76, -4); ctx.bezierCurveTo(-76, -92, 76, -92, 76, -4); }); for (const [x, y] of [[-38, -36], [-12, -54], [16, -38], [42, -34], [-22, -20]]) oval(ctx, x, y, 5, 3, '#FFF1DC', 0.4); },
  mushroom(ctx) { box(ctx, -26, 0, 52, 82, [8, 8, 24, 24], '#F6E7D0'); path(ctx, RED, () => { ctx.moveTo(-84, 14); ctx.bezierCurveTo(-84, -110, 84, -110, 84, 14); ctx.quadraticCurveTo(0, 34, -84, 14); }); for (const [x, y, r] of [[-42, -20, 14], [6, -48, 16], [46, -14, 13], [0, -4, 9]]) dot(ctx, x, y, r, '#FFFFFF'); for (const x of [-10, 10]) dot(ctx, x, 42, 4, INK); curve(ctx, 0, 48, 7, 0.4, Math.PI - 0.4, 3.2, INK); },
  cactus(ctx) { shape(ctx, [[-40, 48], [40, 48], [30, 90], [-30, 90]], '#D9763F'); box(ctx, -46, 40, 92, 16, 4, '#EE8D55'); for (const [x, y] of [[-1, 6], [1, -10]]) line(ctx, [[0, y + 14], [x * 50, y + 14], [x * 50, y - 26]], 22, '#2E9E4F'); box(ctx, -23, -78, 46, 120, 23, LEAF); for (const x of [-9, 9]) line(ctx, [[x, -58], [x, 30]], 3, '#2E9E4F'); dot(ctx, 0, -80, 11, '#FF7EB0'); dot(ctx, 0, -80, 4.5, '#FFD43B'); },
  sofa(ctx) { for (const x of [-62, 62]) line(ctx, [[x, 56], [x, 76]], 11, STEM); box(ctx, -74, -48, 148, 82, 20, '#E0607E'); line(ctx, [[0, -40], [0, 16]], 4, '#B9405E'); box(ctx, -70, 10, 140, 34, 10, '#F2849D'); for (const x of [-92, 60]) box(ctx, x, -12, 32, 72, 14, '#C94C6B'); box(ctx, -64, 40, 128, 20, 6, '#C94C6B'); },
  lamp(ctx, t) { ctx.save(); ctx.globalAlpha *= 0.28 + 0.08 * wave(t, 2.4); shape(ctx, [[-52, -14], [52, -14], [90, 84], [-90, 84]], '#FFE066'); ctx.restore(); line(ctx, [[0, -20], [0, 78]], 9, STEM); box(ctx, -36, 74, 72, 14, 7, STEM); shape(ctx, [[-32, -84], [32, -84], [58, -12], [-58, -12]], '#FFC233'); line(ctx, [[36, -12], [36, 14]], 3.4, STEM); dot(ctx, 36, 17, 5, RED); },
};

// What stands in for a word: "grape" shows the grapes.
export const SAME = { dino: 'dinosaur', grape: 'grapes', rabbit: 'bunny', bike: 'bicycle', aubergine: 'eggplant', spaceshuttle: 'spaceship', tuktuk: 'threewheeler', rectangles: 'rectangle', umbrellas: 'umbrella', pen: 'pencil', airplane: 'plane', mug: 'cup', glass: 'cup', melon: 'watermelon', child: 'boy', kid: 'boy', baby: 'peekaboo', box: 'package', person: 'man' };

// In a motion block they move up and down a little.
export const floating = (drawings) => Object.fromEntries(Object.entries(drawings).map(([name, draw]) => [name, (ctx, t) => at(ctx, 0, wave(t, 2.8) * 4, 0.94, () => draw(ctx, t))]));
export const OBJECTS = floating(THINGS);
