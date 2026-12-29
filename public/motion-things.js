// Pictures of everyday things for the lessons, such as an orange on a flashcard.
// A name can be: a picture of the user, a drawing from here, a moving drawing
// from motion.js, or an icon. Each is drawn in a box from -100 to 100.
import { ICONS } from './icons.js';
import { INK } from './motion-bright.js';
import { curve } from './motion-figure.js';
import { TAU, box, dot, line, shape, wave } from './motion-parts.js';
import { pictureNamed, pictureNames } from './pictures.js';

const oval = (ctx, x, y, rx, ry, color, turn = 0) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, turn, 0, TAU); ctx.fill(); };
const path = (ctx, color, draw) => { ctx.fillStyle = color; ctx.beginPath(); draw(); ctx.closePath(); ctx.fill(); };
const [LEAF, STEM, RED, SHINE] = ['#40B35A', '#8D5A34', '#E5484D', '#FFFFFF88'];
const leaf = (ctx, x, y, s = 1, turn = -0.4) => oval(ctx, x, y, 24 * s, 11 * s, LEAF, turn);

const THINGS = {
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
  chair(ctx) { line(ctx, [[-44, 8], [-50, 88]], 13, STEM); line(ctx, [[44, 8], [50, 88]], 13, STEM); for (const x of [-40, 40]) line(ctx, [[x, 0], [x, -84]], 13, '#B97A48'); for (const y of [-74, -42]) box(ctx, -42, y, 84, 18, 5, '#C68A5B'); box(ctx, -58, -4, 116, 24, 8, '#C68A5B'); },
};
const SAME = { grape: 'grapes', rabbit: 'bunny', bicycle: 'cycling', bike: 'cycling', umbrellas: 'umbrella', pen: 'pencil', airplane: 'plane', mug: 'cup', glass: 'cup', melon: 'watermelon', child: 'boy', kid: 'boy', baby: 'peekaboo', box: 'package', person: 'man' };

let moving = {};
const places = new Map();
// Every moving drawing, given by motion.js. It imports the lessons, so they cannot import it.
export const useDrawings = (drawings) => { moving = drawings; places.clear(); };

const has = (from, name) => Object.hasOwn(from, name);
// Where the picture of a word is: ['own' | 'thing' | 'moving' | 'icon', its name], or null.
export function pictureFor(word) {
  const said = word.trim().toLowerCase().replace(/^(an?|the|my) /, '');
  const dashed = said.replace(/\s+/g, '-');
  const own = pictureNames().find((name) => name.toLowerCase() === dashed);
  if (own) return ['own', own];
  if (!places.has(said)) {
    const near = said.replace(/[\s-]/g, '');
    const all = [near, SAME[near], near.replace(/ies$/, 'y'), near.replace(/es$/, ''), near.replace(/s$/, '')].filter(Boolean);
    const name = (from) => all.find((n) => has(from, n));
    const found = name(THINGS) ? ['thing', name(THINGS)] : name(moving) ? ['moving', name(moving)] : has(ICONS, dashed) ? ['icon', dashed] : name(ICONS) ? ['icon', name(ICONS)] : null;
    if (places.size > 500) places.clear();
    places.set(said, found);
  }
  return places.get(said);
}
export const DRAWN_THINGS = Object.keys(THINGS);

const outlines = new Map();
// Draws the picture of a word. Returns false when there is none.
export function drawThing(ctx, word, t, c, family) {
  const [from, name] = pictureFor(word) ?? [];
  if (!from) return false;
  if (from === 'thing') THINGS[name](ctx, t);
  else if (from === 'moving') moving[name](ctx, t, c, family);
  else if (from === 'icon') {
    if (!outlines.has(name)) outlines.set(name, new Path2D(ICONS[name]));
    ctx.save(); ctx.scale(7.4, 7.4); ctx.translate(-12, -12);
    ctx.strokeStyle = c.accent; ctx.lineWidth = 1.8; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(outlines.get(name)); ctx.restore();
  } else {
    const image = pictureNamed(name);
    if (!image) return false; // still loading
    const s = 190 / Math.max(image.width, image.height);
    ctx.save(); ctx.beginPath(); ctx.roundRect((-image.width * s) / 2, (-image.height * s) / 2, image.width * s, image.height * s, 14); ctx.clip();
    ctx.drawImage(image, (-image.width * s) / 2, (-image.height * s) / 2, image.width * s, image.height * s); ctx.restore();
  }
  return true;
}
