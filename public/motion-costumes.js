// Lets every character do every action: "bear watching youtube", "police driving".
// The head and clothes come from the character's own drawing, so they are drawn once.
import { ANIMALS } from './motion-toddler.js';
import { MORE_ANIMALS } from './motion-animals.js';
import { CHARACTERS } from './motion-characters.js';
import { PEOPLE } from './motion-people.js';
import { JOBS } from './motion-jobs.js';
import { CREW } from './motion-devops.js';
import { PLAYERS } from './motion-football.js';
import { WHO } from './motion-bright.js';
import { caught, tints } from './motion-figure.js';
import { at, natural } from './motion-parts.js';

const ALL = { ...CHARACTERS, ...PEOPLE, ...JOBS, ...CREW, ...PLAYERS, ...ANIMALS, ...MORE_ANIMALS };
// These have a head of their own shape. It is cut out of the drawing:
// [middle x and y, half the width, top and bottom, scale, color of the hands].
const CUT = {
  cat: [0, -22, 60, -96, 21, 0.76, (c) => c.tones.gray], dog: [0, -32, 60, -80, 12, 0.8, (c) => c.tones.orange],
  robot: [0, -31, 62, -99, 5, 0.72, (c) => c.text], ghost: [0, -28, 54, -80, 22, 0.74, (c) => tints(c).white],
  owl: [0, -26, 56, -90, 13, 0.78, (c) => c.tones.purple], giraffe: [0, -46, 58, -99, -17, 1, (c) => c.tones.yellow],
  crocodile: [0, -18, 50, -66, 29, 0.78, (c) => c.tones.green], sheep: [0, -18, 58, -80, 22, 0.76, () => '#6B6078'],
};
const SHIRTS = ['blue', 'green', 'pink', 'purple', 'orange', 'red'];
const shirtFor = (kind) => SHIRTS[[...kind].reduce((n, x) => n + x.charCodeAt(0), 0) % SHIRTS.length];

export const DOERS = [...Object.keys(WHO), ...Object.keys(ALL).filter((name) => !Object.hasOwn(WHO, name))];

// A stand-in for the canvas. It draws nothing while a character is looked at, and
// then draws the parts of the costume on the real one.
let real = null;
const nothing = () => ({ width: 0, addColorStop() {} });
const relay = new Proxy({}, {
  get: (_, k) => { if (!real) return k === 'globalAlpha' ? 1 : nothing; const v = real[k]; return typeof v === 'function' ? v.bind(real) : v; },
  set: (_, k, v) => { if (real) real[k] = v; return true; },
});
const on = (ctx, draw) => { const before = real; real = ctx; try { return natural(draw); } finally { real = before; } };

// Who does an action, for `human` and `figure`: an entry of WHO, or a costume in
// `dress`. `c` is the theme, before motion-bright.js.
export function personFor(kind, t, c, family, act) {
  if (Object.hasOwn(WHO, kind)) return WHO[kind];
  const plain = { ...c, tone: undefined };
  if (Object.hasOwn(CUT, kind)) {
    const [x, y, wide, top, bottom, scale, skin] = CUT[kind];
    return { hair: 'none', shirt: shirtFor(kind), dress: { skin: skin(c), paint: (ctx, mood, talking) => natural(() => at(ctx, 0, 0, scale, () => {
      ctx.translate(-x, -y);
      ctx.beginPath();
      ctx.rect(-wide, top, wide * 2, bottom - top);
      ctx.clip();
      ALL[kind](ctx, t, plain, family, { mood, talking: !!talking });
    })) } };
  }
  const { o, c: k, animal } = caught(() => ALL[kind](relay, t, plain, family, act?.talking === undefined ? undefined : { talking: act.talking })) ?? {};
  if (!o) return WHO.man;
  if (animal) return { hair: 'none', shirt: shirtFor(kind), dress: { skin: o.limb ?? o.fur, paint: (ctx, mood, talking) => on(ctx, () => at(ctx, 0, 2, 0.8, () => { ctx.beginPath(); ctx.rect(-100, -110, 200, kind === 'pig' ? 155 : 200); ctx.clip(); animal(relay, k, mood, talking); })) } };
  const part = (name) => o[name] && ((ctx, x) => on(ctx, () => o[name](x)));
  return { hair: o.hair ?? 'short', dress: { shirt: o.shirt, hairColor: o.hairColor, skin: o.skin === tints(c).skin ? undefined : o.skin, head: part('head'), chest: part('chest'), 
    // From the side, a backpack would cover the shirt.
    behind: kind === 'tourist' ? (ctx, y) => y && part('behind')(ctx, y) : part('behind') } };
}
