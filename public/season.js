// Festivals and sales: small things that move behind a whole scene, such as snow
// or lanterns. They depend only on the time in the video, so they go on without a
// jump when the scene changes. In the middle they are faint, so texts stay readable.
import { contrast } from './look.js';
import { star } from './motion-bright.js';
import { drop, heart } from './motion-figure.js';
import { EVENTS, drawEvent } from './season-events.js';
import { TAU, at, box, clamp, dot, faded, line, ring, shape, smooth, wave, words } from './motion-parts.js';

// `theme` is the color theme that suits it, for "Use its colors".
// Its keys are what people write after @season.
export const SEASONS = {
  none: { name: 'None' },
  sale: { name: 'Any sale', group: 'sales', theme: 'black' },
  party: { name: 'Party, anniversary, birthday', group: 'world', theme: 'blueprint' },
  newyear: { name: 'New Year (fireworks)', group: 'world', theme: 'night' },
  lunar: { name: 'Chinese New Year', group: 'world', theme: 'crimson' },
  valentine: { name: "Valentine's Day", group: 'world', theme: 'rose' },
  flowers: { name: "Mother's Day, spring, flowers", group: 'world', theme: 'mint' },
  school: { name: 'Back to school', group: 'world', theme: 'chalkboard' },
  christmas: { name: 'Christmas', group: 'world', theme: 'forest' },
  thingyan: { name: 'Thingyan (water festival)', group: 'myanmar', theme: 'ocean' },
  thadingyut: { name: 'Thadingyut (lights)', group: 'myanmar', theme: 'plum' },
  rainy: { name: 'Rainy season', group: 'weather', theme: 'sky' },
  snow: { name: 'Snow', group: 'weather', theme: 'night' },
  ...EVENTS,
};
const OTHER_NAMES = {
  waterfestival: 'thingyan', songkran: 'thingyan', lights: 'thadingyut', tazaungmon: 'tazaungdaing', tazaungtaing: 'tazaungdaing', hotairballoon: 'tazaungdaing', xmas: 'christmas', fireworks: 'newyear', countdown: 'newyear', chinesenewyear: 'lunar', lunarnewyear: 'lunar', tet: 'lunar',
  valentines: 'valentine', valentinesday: 'valentine', love: 'valentine', hearts: 'valentine', mothersday: 'flowers', spring: 'flowers', flower: 'flowers', backtoschool: 'school',
  promotion: 'sale', birthday: 'party', anniversary: 'party', confetti: 'party', rain: 'rainy', monsoon: 'rainy', winter: 'snow', off: 'none',
  '99': '9.9', '1010': '10.10', '1111': '11.11', '1212': '12.12', singlesday: '11.11', yearendsale: 'yearend', womenday: 'womensday', environment: 'earthday', environmentday: 'earthday', laborday: 'labourday', mayday: 'labourday', workersday: 'labourday', fatherday: 'fathersday',
  childrenday: 'childrensday', friendshipday: 'friendship', teacherday: 'teachersday', deepavali: 'diwali', eidulfitr: 'eid', mooncake: 'midautumn', worldcup: 'sports', seagames: 'sports', football: 'sports', olympics: 'sports', healthday: 'health', concert: 'music', stpatricks: 'stpatrick', stpatricksday: 'stpatrick', autumnleaves: 'autumn', fall: 'autumn', beach: 'summer',
  independenceday: 'independence', farmersday: 'peasants', peasantsday: 'peasants', tabodwe: 'htamane', htamanae: 'htamane', bodhi: 'kason', vesak: 'kason', buddhaday: 'kason', martyrsday: 'martyrs', boatrace: 'tawthalin', kahtein: 'kathina', kahtain: 'kathina', nadaw: 'sarsodaw', writersday: 'sarsodaw',
  karennewyear: 'kayinnewyear', kayin: 'kayinnewyear', manaw: 'kachin', kachinday: 'kachin', kayahday: 'kayah', chinday: 'chin', chinnationalday: 'chin', monnationalday: 'mon', shannewyear: 'shan', rakhineday: 'rakhine', tagu: 'thingyan',
};
// Capital letters, "-" and "_" do not matter: Black-Friday is blackfriday.
export const seasonNamed = (word) => {
  const name = String(word).toLowerCase().replace(/[-_'’]/g, '');
  return Object.hasOwn(SEASONS, name) ? name : Object.hasOwn(OTHER_NAMES, name) ? OTHER_NAMES[name] : undefined;
};

// The season of a scene: its own, or the one of the video.
export const seasonOf = (look, scene) => seasonNamed(scene?.season ?? look?.season ?? 'none') ?? 'none';

// A number from 0 to 1 that is always the same for i and k.
const chance = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 74.7) * 43758.5453; return v - Math.floor(v); };

export function drawSeason(ctx, name, t, W, H, c) {
  if (name === 'none' || !Object.hasOwn(SEASONS, name)) return;
  // The first color that can be seen on this background.
  const seen = (...colors) => colors.find((v) => contrast(v, c.bg) >= 1.5) ?? c.accent;
  const calm = (x, y) => 0.26 + 0.6 * Math.max(smooth((Math.abs(x / W - 0.5) * 2 - 0.86) / 0.14), smooth((0.08 - y / H) / 0.05), smooth((y / H - 0.84) / 0.08));
  // `n` things go down (or up) again and again, each time in another place.
  const move = (n, draw, { time = 9, up = false, sway = 40, first = 0 } = {}) => {
    for (let i = first; i < first + n; i++) {
      const run = t / (time * (0.75 + 0.6 * chance(i, 1))) + chance(i, 2) + 5;
      const round = Math.floor(run);
      const p = run - round;
      const x = (((i - first + chance(i, round + 9)) / n) * 1.04 - 0.02) * W + wave(t, 3 + 3 * chance(i, 3), chance(i, 4)) * sway;
      const y = up ? H + 90 - p * (H + 180) : -90 + p * (H + 180);
      faded(ctx, calm(x, y), () => draw(x, y, 0.65 + 0.7 * chance(i, 5), i, p));
    }
  };
  const turned = (x, y, a, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); fn(); ctx.restore(); };
  const petals = (petal, middle) => {
    ctx.fillStyle = petal;
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(Math.cos((k * TAU) / 5) * 13, Math.sin((k * TAU) / 5) * 13, 12, 8.5, (k * TAU) / 5, 0, TAU); ctx.fill(); }
    dot(ctx, 0, 0, 6, middle);
  };
  const flower = (x, y, a, s, petal, middle) => turned(x, y, a, s, () => petals(petal, middle));
  const foot = W > H ? 40 : H < 1500 ? 50 : 84; // how high things on the ground are
  const water = (color, high) => {
    for (const [k, a] of [[0, 0.35], [1, 0.55]]) faded(ctx, a, () => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W + 30; x += 30) ctx.lineTo(x, H - high * (1 - k * 0.35) + Math.sin(x / 95 + t * (k ? 2.1 : -1.6) + k * 2) * 11);
      ctx.lineTo(W, H);
      ctx.fill();
    });
  };
  const snow = (n) => { const white = seen('#FFFFFF', '#8FB2DC', '#4F79B0'); move(n, (x, y, s) => dot(ctx, x, y, 8 * s, white), { time: 11, sway: 46 }); };
  // Oil lamps in a row.
  const oil = () => {
    const n = W > H ? 16 : 9;
    faded(ctx, 0.85, () => {
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) * W) / n;
        const y = H - foot * 0.35;
        const s = foot / 84;
        faded(ctx, 0.25, () => dot(ctx, x, y - 24 * s, (34 + 4 * wave(t, 0.9, chance(i))) * s, seen('#FFB454', '#E8590C')));
        at(ctx, x, y - 14 * s, s, () => drop(ctx, 0, -8, 9 + wave(t, 0.6, chance(i, 2)), seen('#FFD43B', '#F08C00')));
        shape(ctx, [[x - 24 * s, y - 8 * s], [x + 24 * s, y - 8 * s], [x + 14 * s, y + 9 * s], [x - 14 * s, y + 9 * s]], seen('#C77B4A', '#8D5A34'));
      }
    });
  };
  // A string of lights at the top.
  const lights = () => {
    const n = W > H ? 21 : 12;
    const spot = (i) => [((i + 0.5) * W) / n, 14 + 26 * Math.abs(Math.sin(((i + 0.5) / n) * Math.PI * 3))];
    faded(ctx, 0.9, () => {
      line(ctx, [[0, 14], ...Array.from({ length: n }, (_, i) => spot(i)), [W, 14]], 4, c.dim);
      for (let i = 0; i < n; i++) {
        const [x, y] = spot(i);
        const on = 0.45 + 0.55 * smooth(0.5 + wave(t, 1.6, i / 3));
        const color = c.tones[['red', 'yellow', 'green', 'blue'][i % 4]];
        faded(ctx, on * 0.3, () => dot(ctx, x, y + 16, 26, color));
        faded(ctx, on, () => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y + 16, 9, 13, 0, 0, TAU); ctx.fill(); });
      }
    });
  };
  const burst = (k, slots) => {
    // One firework: it goes up, opens and fades.
    const time = 3.2;
    const run = t / time + k / slots;
    const round = Math.floor(run);
    const q = (run - round) * time;
    const x = W * (0.1 + 0.8 * chance(k, round));
    const y = H * (0.07 + (W > H ? 0.3 : 0.2) * chance(k, round + 50) + (k % 2 && W < H ? 0.62 : 0));
    const color = c.tones[['yellow', 'pink', 'blue', 'green', 'orange', 'purple'][(k + round) % 6]];
    if (q < 0.7) { const p = q / 0.7; faded(ctx, 0.5, () => line(ctx, [[x, y + 240 * (1 - p) + 34], [x, y + 240 * (1 - p)]], 6, color)); return; }
    const p = clamp((q - 0.7) / 1.9);
    const r = 170 * (1 - (1 - p) ** 3);
    faded(ctx, (1 - p) * 0.75, () => {
      for (let j = 0; j < 16; j++) {
        const a = (j * TAU) / 16;
        const [dx, dy] = [Math.cos(a), Math.sin(a)];
        const fall = 46 * p * p;
        line(ctx, [[x + dx * r * 0.72, y + dy * r * 0.72 + fall * 0.7], [x + dx * r, y + dy * r + fall]], 6 * (1 - p * 0.5), color);
        if (j % 2) dot(ctx, x + dx * r * 0.5, y + dy * r * 0.5 + fall * 0.5, 5 * (1 - p), color);
      }
    });
  };

  ctx.save();
  switch (name) {
    case 'thingyan': {
      const blue = seen('#7CD4FF', '#2F8FD8');
      const gold = seen('#FFD43B', '#E39A00');
      move(20, (x, y, s) => drop(ctx, x, y, 12 * s, blue), { time: 4.5, sway: 8 });
      move(11, (x, y, s, i) => flower(x, y, t * (i % 2 ? 0.8 : -0.8) + i, s * 1.2, gold, '#E8590C'), { time: 11, first: 40 }); // padauk
      water(blue, foot);
      break;
    }
    case 'thadingyut': {
      const paper = seen('#FFB454', '#E8590C');
      move(9, (x, y, s, i) => turned(x, y, wave(t, 5, chance(i, 6)) * 0.08, s * 1.25, () => {
        faded(ctx, 0.3 + 0.08 * wave(t, 1.3, chance(i, 7)), () => dot(ctx, 0, 0, 62, paper));
        shape(ctx, [[-22, 34], [22, 34], [32, -22], [18, -38], [-18, -38], [-32, -22]], paper);
        faded(ctx, 0.75, () => { ctx.fillStyle = '#FFF3BF'; ctx.beginPath(); ctx.ellipse(0, 16, 13, 17 + 2 * wave(t, 0.7, chance(i, 8)), 0, 0, TAU); ctx.fill(); });
      }), { time: 17, up: true, sway: 30 });
      oil();
      break;
    }
    case 'christmas': {
      snow(34);
      const white = seen('#FFFFFF', '#A9C3E3');
      faded(ctx, 0.8, () => { ctx.fillStyle = white; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 30; x += 30) ctx.lineTo(x, H - foot * 0.5 - Math.sin(x / 170 + 1) * foot * 0.24); ctx.lineTo(W, H); ctx.fill(); });
      lights();
      break;
    }
    case 'newyear': {
      const slots = W > H ? 4 : 5;
      for (let k = 0; k < slots; k++) burst(k, slots);
      for (let i = 0; i < 26; i++) { const [x, y] = [chance(i, 1) * W, chance(i, 2) * H]; faded(ctx, calm(x, y) * smooth(0.5 + wave(t, 2 + chance(i, 3) * 2, chance(i, 4))), () => star(ctx, x, y, 8 + 6 * chance(i, 5), c.tones.yellow, 0)); }
      break;
    }
    case 'lunar': {
      const red = seen('#E8302A', '#FF7A59');
      const gold = seen('#FFD43B', '#D99A00');
      move(15, (x, y, s, i) => turned(x, y, 0, s, () => { // coins
        ctx.scale(Math.max(0.16, Math.abs(Math.cos(t * 2.2 + i))), 1);
        dot(ctx, 0, 0, 20, gold);
        box(ctx, -6, -6, 12, 12, 1, c.bg);
      }), { time: 8 });
      const sides = W > H ? [[W - 70, 1], [W - 190, 0.76], [W - 290, 0.56]] : [[62, 0.92], [W - 62, 0.92]];
      faded(ctx, 0.85, () => sides.forEach(([x, s], i) => turned(x, 0, wave(t, 3.6, i * 0.3) * 0.07, s, () => {
        line(ctx, [[0, 0], [0, 40]], 4, gold);
        ctx.fillStyle = red; ctx.beginPath(); ctx.ellipse(0, 82, 50, 38, 0, 0, TAU); ctx.fill();
        for (const w of [50, 24]) { ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 82, w, 38, 0, 0, TAU); ctx.stroke(); }
        box(ctx, -20, 38, 40, 9, 3, gold);
        box(ctx, -20, 117, 40, 9, 3, gold);
        for (const k of [-8, 0, 8]) line(ctx, [[k, 128], [k * 1.4 + wave(t, 1.8) * 3, 160]], 4, gold);
      })));
      break;
    }
    case 'valentine': {
      const colors = [seen('#FF6B8B', '#E03160'), seen('#FF9CC8', '#D6336C'), seen('#F2646A', '#C9184A')];
      move(18, (x, y, s, i) => turned(x, y, wave(t, 3.4, chance(i, 6)) * 0.22, 1, () => heart(ctx, 0, 0, 58 * s * (1 + 0.06 * wave(t, 1.1, chance(i, 7))), colors[i % 3])), { time: 11, up: true });
      break;
    }
    case 'flowers': {
      const [pink, white] = [seen('#FF9CC8', '#E64980'), seen('#FFFFFF', '#B07CE8')];
      move(12, (x, y, s, i) => flower(x, y, t * (i % 2 ? 0.7 : -0.6) + i, s * 1.45, i % 3 ? pink : white, seen('#FFD43B', '#F08C00')), { time: 13 });
      move(14, (x, y, s, i) => turned(x, y, t * 1.3 + i, s, () => { ctx.fillStyle = pink; ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, TAU); ctx.fill(); }), { time: 9, sway: 70, first: 30 });
      break;
    }
    case 'school': {
      const inks = ['yellow', 'blue', 'green', 'pink', 'orange'].map((k) => c.tones[k]);
      move(13, (x, y, s, i) => turned(x, y, wave(t, 4, chance(i, 6)) * 0.3, s, () => words(ctx, 'ABC123+=?ကခဂ'[i % 12], 0, 20, 60, inks[i % 5], c.family)), { time: 14, up: true });
      for (let i = 0; i < 3; i++) { // paper planes
        const run = t / (9 + i * 2) + chance(i, 1) + i / 3;
        const p = run % 1;
        const x = -120 + p * (W + 240);
        const y = H * [0.1, 0.9, 0.83][i] - Math.sin(p * Math.PI) * 60 + wave(t, 2.6, i / 3) * 14;
        faded(ctx, 0.8, () => turned(x, y, -0.2 + 0.4 * p, 1, () => { shape(ctx, [[-52, -26], [54, 0], [-30, 8]], seen('#FFFFFF', '#5C7CFA')); shape(ctx, [[-30, 8], [54, 0], [-22, 32]], seen('#C9D6E6', '#3B5BDB')); }));
      }
      break;
    }
    case 'sale': {
      const colors = ['red', 'yellow', 'green', 'pink', 'blue'].map((k) => c.tones[k]);
      move(14, (x, y, s, i) => turned(x, y, wave(t, 3, chance(i, 6)) * 0.4 + (i % 2 ? 0.25 : -0.25), s, () => {
        const color = colors[i % 5];
        shape(ctx, [[-44, 0], [-20, -28], [44, -28], [44, 28], [-20, 28]], color);
        dot(ctx, -24, 0, 6, c.bg);
        words(ctx, '%', 14, 14, 40, contrast(color, '#FFFFFF') > 3 ? '#FFFFFF' : '#1B1524', c.family);
      }), { time: 9 });
      break;
    }
    case 'party': {
      const colors = ['red', 'yellow', 'green', 'blue', 'pink', 'purple'].map((k) => c.tones[k]);
      move(34, (x, y, s, i) => turned(x, y, t * (2 + chance(i, 6) * 2) + i, s, () => { ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(t * 3 + i)))); box(ctx, -11, -7, 22, 14, 2, colors[i % 6]); }), { time: 7, sway: 50 });
      move(7, (x, y, s, i) => turned(x, y, wave(t, 3.2, chance(i, 6)) * 0.08, s * 1.15, () => {
        const color = colors[(i * 5) % 6];
        line(ctx, [[0, 44], [wave(t, 1.8, i / 4) * 6, 78], [0, 110]], 3, c.dim);
        ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, 34, 42, 0, 0, TAU); ctx.fill();
        shape(ctx, [[0, 38], [-7, 50], [7, 50]], color);
        faded(ctx, 0.5, () => { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(-12, -15, 6, 10, 0.5, 0, TAU); ctx.fill(); });
      }), { time: 13, up: true, first: 60 });
      break;
    }
    case 'rainy': {
      const blue = seen('#9BD0FF', '#2F7FD0');
      move(38, (x, y, s) => line(ctx, [[x + 9 * s, y - 32 * s], [x, y]], 4.5 * s, blue), { time: 1.7, sway: 0 });
      for (let i = 0; i < 9; i++) { // rings on the ground
        const run = t / 1.4 + chance(i, 1);
        const p = run % 1;
        const x = chance(i, Math.floor(run) + 20) * W;
        faded(ctx, 0.7 * (1 - p), () => { ctx.save(); ctx.translate(x, H - foot * 0.5); ctx.scale(1, 0.3); ring(ctx, 0, 0, 10 + 56 * p, 5, blue); ctx.restore(); });
      }
      break;
    }
    case 'snow':
      snow(42);
      break;
    default:
      drawEvent(EVENTS[name], { ctx, t, W, H, c, foot, seen, chance, move, turned, petals, water, oil, lights });
  }
  ctx.restore();
}
