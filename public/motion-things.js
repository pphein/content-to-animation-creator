// Finds the picture for a word in the lessons, such as an orange on a flashcard.
// A name can be: a picture of the user, a drawing from motion-objects.js, a moving drawing
// from motion.js, or an icon. Each is drawn in a box from -100 to 100.
import { ICONS } from './icons.js';
import { SAME, THINGS } from './motion-objects.js';
import { signFor } from './motion-signs.js';
import { pictureNamed, pictureNames } from './pictures.js';


// `var` and a function, because motion.js can need them before this file is ready.
var moving;
const places = new Map();
// Every moving drawing, given by motion.js. It imports the lessons, so they cannot import it.
export function useDrawings(drawings) { moving = drawings; }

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
    const sign = signFor(said);
    const found = sign ? ['moving', sign] : name(THINGS) ? ['thing', name(THINGS)] : name(moving) ? ['moving', name(moving)] : has(ICONS, dashed) ? ['icon', dashed] : name(ICONS) ? ['icon', name(ICONS)] : null;
    if (places.size > 500) places.clear();
    places.set(said, found);
  }
  return places.get(said);
}
export const DRAWN_THINGS = Object.keys(THINGS);

// How many letters to add, remove, change or swap to get from one word to the other.
function apart(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let k = 1; k <= b.length; k++) rows[0][k] = k;
  for (let i = 1; i <= a.length; i++) for (let k = 1; k <= b.length; k++) {
    rows[i][k] = Math.min(rows[i - 1][k] + 1, rows[i][k - 1] + 1, rows[i - 1][k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1));
    if (i > 1 && k > 1 && a[i - 1] === b[k - 2] && a[i - 2] === b[k - 1]) rows[i][k] = Math.min(rows[i][k], rows[i - 2][k - 2] + 1);
  }
  return rows[a.length][b.length];
}
// The word with a picture that a misspelled one is close to: "diansaur" gives "dinosaur".
// Short words are left alone, because "horse" and "house" are both right.
export function meantThing(word) {
  const said = word.trim().toLowerCase();
  if (!/^[a-z]{6,}$/.test(said) || pictureFor(said)) return '';
  const close = [...Object.keys(THINGS), ...Object.keys(moving ?? {})].filter((x) => x[0] === said[0]).map((x) => [apart(said, x), x]).filter(([n]) => n <= (said.length > 7 ? 2 : 1));
  return close.sort(([a], [b]) => a - b)[0]?.[1] ?? '';
}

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
