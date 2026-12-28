// More events for season.js. Each one is a recipe: `move` has the things that go by
// ([what, how many, options]), `ground` is at the bottom and `top` hangs at the top.
import { contrast } from './look.js';
import { star } from './motion-bright.js';
import { heart } from './motion-figure.js';
import { TAU, box, dot, faded, line, ring, shape, wave, words } from './motion-parts.js';
import { drawIcon } from './text.js';

export const SEASON_GROUPS = { sales: 'Sales and shopping days', world: 'World events', myanmar: 'Myanmar festivals and days', weather: 'Weather and others' };

const sale = (text, theme, name, use, more = {}) => ({ name, group: 'sales', theme, use, move: [['tag', 9, { text, time: 9, size: 1.15 }], ['confetti', 18, { time: 7, spin: 2, first: 40 }]], ...more });
// Colors of woven cloth, as a band at the bottom.
const woven = (name, use, theme, colors, more = {}) => ({ name, group: 'myanmar', theme, use, ground: ['weave', colors], move: [['confetti', 20, { time: 8, spin: 2, colors }], ['flower', 6, { time: 13, spin: 0.6, first: 40, colors }]], ...more });
const FLAG = ['#FECB00', '#34B233', '#EA2839'];
const AUTUMN = ['#F2703A', '#FFC145', '#D9480F', '#C98A2B'];
const RAINBOW = ['#F2404A', '#FF8A2A', '#FFD43B', '#3FBF6B', '#3B82F6', '#9B5DE5'];

export const EVENTS = {
  '9.9': sale('9.9', 'tangerine', '9.9 sale', 'Tags with 9.9. 9 September'),
  '10.10': sale('10.10', 'plum', '10.10 sale', 'Tags with 10.10. 10 October'),
  '11.11': sale('11.11', 'crimson', "11.11 sale, Singles' Day", 'Tags with 11.11. 11 November'),
  '12.12': sale('12.12', 'blueprint', '12.12 sale', 'Tags with 12.12 and snow. 12 December', { move: [['tag', 9, { text: '12.12', time: 9, size: 1.15 }], ['flake', 24, { time: 11, first: 40 }]] }),
  blackfriday: { name: 'Black Friday', group: 'sales', theme: 'black', use: 'Black and gold tags and lightning. The Friday after the fourth Thursday of November', move: [['tag', 8, { text: 'SALE', time: 9, size: 1.15, colors: ['#FFD43B', '#FFFFFF', '#E03131'] }], ['tag', 5, { text: '%', time: 8, first: 30, colors: ['#E03131', '#FFD43B'] }], ['bolt', 7, { time: 6, first: 60, colors: ['#FFD43B'] }]] },
  cybermonday: { name: 'Cyber Monday', group: 'sales', theme: 'night', use: 'Zeros, ones and screens. The Monday after Black Friday', move: [['text', 26, { text: '01', time: 6, sway: 0, colors: ['#2F9E6E', '#5FE3A1'] }], ['icon', 6, { icons: ['shopping-cart', 'credit-card'], time: 12, up: true, first: 60 }]] },
  flashsale: { name: 'Flash sale', group: 'sales', theme: 'lemon', use: 'Lightning. A sale of a few hours', move: [['bolt', 13, { time: 5, size: 1.2 }], ['tag', 6, { text: '%', time: 8, first: 30 }]] },
  yearend: { name: 'Year-end sale', group: 'sales', theme: 'forest', use: 'Tags, gifts and lights. December', top: ['lights'], move: [['tag', 8, { text: '%', time: 9 }], ['icon', 7, { icons: ['gift'], time: 11, first: 30, size: 1.2 }]] },

  womensday: { name: "Women's Day", group: 'world', theme: 'plum', use: 'Mimosa and purple flowers. 8 March', move: [['flower', 10, { time: 12, spin: 0.6, colors: ['#B07CE8', '#FFFFFF', '#FF9CC8'] }], ['ball', 22, { time: 9, first: 40, colors: ['#FFD43B'] }]] },
  stpatrick: { name: "St. Patrick's Day", group: 'world', theme: 'forest', use: 'Clover leaves and gold coins. 17 March', move: [['clover', 14, { time: 11, spin: 0.6 }], ['coin', 8, { time: 8, first: 30 }]] },
  easter: { name: 'Easter', group: 'world', theme: 'mint', use: 'Painted eggs in the grass. A Sunday in March or April', ground: ['grass'], move: [['egg', 10, { time: 12, tilt: 0.3, size: 1.2 }], ['petal', 14, { time: 9, spin: 1.2, first: 30 }]] },
  earthday: { name: 'Earth Day, environment', group: 'world', theme: 'mint', use: 'Green leaves and trees. 22 April, and Environment Day on 5 June', ground: ['trees'], move: [['leaf', 18, { time: 11, spin: 0.8, sway: 80, colors: ['#3FBF6B', '#2B8A3E', '#94D82D'] }]] },
  labourday: { name: 'Labour Day', group: 'world', theme: 'blueprint', use: 'Tools and gears. 1 May', move: [['icon', 14, { icons: ['hammer', 'settings', 'briefcase', 'tractor'], time: 12, tilt: 0.3, size: 1.2 }], ['star', 10, { time: 9, first: 30, colors: ['#FFD43B'] }]] },
  fathersday: { name: "Father's Day", group: 'world', theme: 'sky', use: 'Ties and hearts. The third Sunday of June', move: [['tie', 10, { time: 11, tilt: 0.25, size: 1.2 }], ['heart', 12, { time: 11, up: true, first: 30, colors: ['#3B82F6', '#1C5FBF'] }]] },
  childrensday: { name: "Children's Day", group: 'world', theme: 'lemon', use: 'Balloons, stars and kites. 20 November, in Myanmar 13 February', move: [['balloon', 9, { time: 12, up: true, tilt: 0.08 }], ['kite', 5, { time: 15, up: true, tilt: 0.3, first: 30 }], ['star', 14, { time: 9, spin: 0.7, first: 50 }]] },
  friendship: { name: 'Friendship Day', group: 'world', theme: 'tangerine', use: 'Hearts and smiles in many colors. 30 July or the first Sunday of August', move: [['heart', 10, { time: 11, up: true }], ['smile', 8, { time: 12, up: true, tilt: 0.2, first: 30 }]] },
  teachersday: { name: "Teachers' Day", group: 'world', theme: 'chalkboard', use: 'Books, pencils and flowers. 5 October', move: [['icon', 12, { icons: ['book', 'pencil', 'school'], time: 13, tilt: 0.25, size: 1.2 }], ['flower', 8, { time: 12, spin: 0.6, first: 30 }]] },
  halloween: { name: 'Halloween', group: 'world', theme: 'plum', use: 'Pumpkins, bats and a big moon. 31 October', top: ['moon'], ground: ['pumpkins'], move: [['bat', 11, { time: 10, up: true, sway: 110, size: 1.15 }]] },
  thanksgiving: { name: 'Thanksgiving', group: 'world', theme: 'coffee', use: 'Autumn leaves, wheat and pumpkins. The fourth Thursday of November', ground: ['pumpkins'], move: [['leaf', 14, { colors: AUTUMN, time: 10, spin: 0.9, sway: 70 }], ['wheat', 7, { time: 12, tilt: 0.3, first: 30 }]] },
  ramadan: { name: 'Ramadan', group: 'world', theme: 'ocean', use: 'A new moon, stars and hanging lamps. The date changes every year', top: ['lamps', 'crescent'], move: [['star', 22, { time: 20, sway: 14, size: 0.7, colors: ['#FFD98A', '#FFFFFF'] }]] },
  eid: { name: 'Eid', group: 'world', theme: 'forest', use: 'A new moon, lamps and falling gold. The date changes every year', top: ['lamps', 'crescent'], move: [['star', 14, { time: 11, spin: 0.6, colors: ['#FFD43B', '#FFFFFF'] }], ['confetti', 18, { time: 8, spin: 2, first: 40, colors: ['#FFD43B', '#8CE0B0'] }]] },
  diwali: { name: 'Diwali', group: 'world', theme: 'plum', use: 'Rows of lamps, sparks and marigolds. October or November', ground: ['oil'], move: [['flower', 10, { time: 12, spin: 0.6, colors: ['#FF9F1C', '#FFC93C'] }], ['spark', 16, { time: 9, up: true, first: 30 }]] },
  holi: { name: 'Holi', group: 'world', theme: 'night', use: 'Clouds of colored powder. March', move: [['powder', 12, { time: 9, up: true, sway: 70, size: 1.2 }], ['ball', 24, { time: 6, up: true, first: 30 }]] },
  hanukkah: { name: 'Hanukkah', group: 'world', theme: 'blueprint', use: 'Candles and stars. November or December', ground: ['candles', 9], move: [['hexastar', 15, { time: 12, tilt: 0.2, colors: ['#FFD43B', '#FFFFFF', '#8EC5FF'] }]] },
  midautumn: { name: 'Mid-Autumn Festival', group: 'world', theme: 'crimson', use: 'A full moon, lanterns and leaves. September or October', top: ['moon'], move: [['lantern', 8, { time: 16, up: true, tilt: 0.08 }], ['leaf', 10, { colors: AUTUMN, time: 11, spin: 0.8, first: 30 }]] },
  health: { name: 'Health days', group: 'world', theme: 'sky', use: 'Hearts and plus signs. World Health Day on 7 April, blood donation, clinics', move: [['plus', 14, { time: 12, up: true, tilt: 0.1, colors: ['#3FBF6B', '#3B82F6'] }], ['heart', 10, { time: 11, up: true, first: 30, colors: ['#F2404A'] }]] },
  pride: { name: 'Pride', group: 'world', theme: 'night', use: 'Hearts and confetti in rainbow colors. June', ground: ['stripes', RAINBOW], move: [['heart', 14, { time: 11, up: true, colors: RAINBOW }], ['confetti', 18, { time: 8, spin: 2, first: 30, colors: RAINBOW }]] },
  sports: { name: 'Sports, World Cup, SEA Games', group: 'world', theme: 'forest', use: 'Footballs, flags and confetti', top: ['bunting', RAINBOW], ground: ['grass'], move: [['football', 8, { time: 8, spin: 1.6, size: 1.2 }], ['confetti', 22, { time: 7, spin: 2, first: 30 }]] },
  music: { name: 'Music, concert', group: 'world', theme: 'night', use: 'Notes and moving sound bars. World Music Day on 21 June', ground: ['bars'], move: [['note', 15, { time: 11, up: true, tilt: 0.25, size: 1.1 }]] },
  graduation: { name: 'Graduation', group: 'world', theme: 'blueprint', use: 'Caps, stars and confetti', move: [['cap', 9, { time: 9, tilt: 0.4, size: 1.2 }], ['confetti', 24, { time: 7, spin: 2, first: 30 }]] },
  wedding: { name: 'Wedding', group: 'world', theme: 'rose', use: 'Rings, hearts and white petals', move: [['rings', 7, { time: 13, up: true, tilt: 0.15 }], ['petal', 20, { time: 9, spin: 1.2, sway: 70, first: 30 }], ['heart', 7, { time: 12, up: true, first: 60 }]] },
  summer: { name: 'Summer', group: 'world', theme: 'sky', use: 'The sun, the sea and beach balls. Holidays, travel', top: ['sun'], ground: ['water'], move: [['beachball', 9, { time: 11, spin: 0.8 }], ['ball', 14, { time: 9, up: true, first: 30, colors: ['#3BA7F0'] }]] },
  autumn: { name: 'Autumn', group: 'world', theme: 'coffee', use: 'Falling leaves in red and gold', move: [['leaf', 24, { colors: AUTUMN, time: 11, spin: 0.9, sway: 90, size: 1.1 }]] },

  independence: { name: 'Independence Day', group: 'myanmar', theme: 'blueprint', use: 'Flags in yellow, green and red, and stars. 4 January', top: ['bunting', FLAG], move: [['star', 10, { time: 10, spin: 0.5, colors: ['#FFFFFF'] }], ['confetti', 24, { time: 8, spin: 2, first: 30, colors: FLAG }]] },
  pyatho: { name: 'Pyatho, pagoda festival', group: 'myanmar', theme: 'coffee', use: 'Pagodas in the morning mist. December or January', ground: ['pagoda'], move: [['ball', 22, { time: 20, sway: 60, size: 0.8, colors: ['#FFE3A8'] }], ['flower', 6, { time: 14, spin: 0.5, first: 30, colors: ['#FFFFFF', '#FFD43B'] }]] },
  htamane: { name: 'Htamane festival', group: 'myanmar', theme: 'coffee', use: 'Pots of sticky rice over a fire, with peanuts and sesame. Tabodwe, January or February', ground: ['pots'], move: [['seed', 26, { time: 9, spin: 1 }], ['steam', 7, { time: 9, up: true, sway: 50, first: 40 }]] },
  unionday: { name: 'Union Day', group: 'myanmar', theme: 'ocean', use: 'Flags in yellow, green and red, and hearts. 12 February', top: ['bunting', FLAG], ground: ['stripes', FLAG], move: [['heart', 9, { time: 12, up: true, colors: FLAG }], ['star', 9, { time: 10, spin: 0.5, first: 30, colors: ['#FFFFFF'] }]] },
  peasants: { name: "Peasants' Day", group: 'myanmar', theme: 'mint', use: 'Rice plants in the field. 2 March', ground: ['field'], move: [['wheat', 13, { time: 11, tilt: 0.35, size: 1.1 }], ['ball', 14, { time: 9, first: 30, size: 0.7, colors: ['#E0A100'] }]] },
  tabaung: { name: 'Tabaung, sand pagodas', group: 'myanmar', theme: 'tangerine', use: 'Pagodas and red flowers. Tabaung, February or March', ground: ['pagoda'], move: [['flower', 13, { time: 12, spin: 0.6, colors: ['#E8302A', '#C2255C'] }], ['petal', 12, { time: 9, spin: 1.2, first: 30, colors: ['#E8302A'] }]] },
  myanmarnewyear: { name: 'Myanmar New Year', group: 'myanmar', theme: 'lemon', use: 'Padauk flowers and pagodas. 17 April, after Thingyan', ground: ['pagoda'], move: [['flower', 18, { time: 12, spin: 0.7, colors: ['#FFB000', '#F08C00'] }], ['leaf', 8, { time: 11, spin: 0.7, first: 30, colors: ['#2B8A3E'] }]] },
  kason: { name: 'Kason, watering the Bodhi tree', group: 'myanmar', theme: 'forest', use: 'Bodhi leaves, water and a full moon. The full moon of Kason, April or May', top: ['moon'], move: [['bodhi', 13, { time: 12, tilt: 0.5, sway: 70, size: 1.15 }], ['raindrop', 16, { time: 4.5, sway: 6, first: 30 }]] },
  nayon: { name: 'Nayon', group: 'myanmar', theme: 'sky', use: 'Books and rain. The month of scripture exams, May or June', ground: ['pagoda'], move: [['raindrop', 20, { time: 3.5, sway: 4 }], ['icon', 9, { icons: ['book'], time: 13, tilt: 0.2, first: 30, size: 1.2 }]] },
  waso: { name: 'Waso, robe offering', group: 'myanmar', theme: 'coffee', use: 'Robes, lotus flowers and rain. The full moon of Waso, June or July', ground: ['lotuses'], move: [['robe', 7, { time: 13, tilt: 0.12, size: 1.1 }], ['raindrop', 18, { time: 4, sway: 4, first: 30 }], ['flower', 6, { time: 13, spin: 0.5, first: 60, colors: ['#FFFFFF', '#FFD43B'] }]] },
  martyrs: { name: "Martyrs' Day", group: 'myanmar', theme: 'black', use: 'Candles and a few slow roses, very calm. 19 July. For remembering, not for sales', ground: ['candles', 9], move: [['rose', 7, { time: 20, tilt: 0.3, sway: 30 }]] },
  wagaung: { name: 'Wagaung, alms giving', group: 'myanmar', theme: 'plum', use: 'Alms bowls and flowers. Wagaung, July or August', ground: ['pagoda'], move: [['bowl', 9, { time: 13, tilt: 0.12, size: 1.1 }], ['flower', 12, { time: 12, spin: 0.6, first: 30, colors: ['#FFFFFF', '#FF9CC8'] }]] },
  tawthalin: { name: 'Tawthalin, boat races', group: 'myanmar', theme: 'ocean', use: 'Long boats race on the river. Tawthalin, August or September', ground: ['boats'], top: ['bunting', ['#FFD43B', '#F2404A', '#FFFFFF']], move: [['raindrop', 12, { time: 5, sway: 6 }], ['confetti', 14, { time: 8, spin: 2, first: 30 }]] },
  tazaungdaing: { name: 'Tazaungdaing, hot air balloons', group: 'myanmar', theme: 'night', use: 'Fire balloons, stars and candles. The full moon of Tazaungmon, October or November', top: ['moon'], ground: ['candles', 14], move: [['firebaloon', 8, { time: 17, up: true, tilt: 0.06, size: 1.3 }], ['spark', 16, { time: 9, first: 30 }]] },
  kathina: { name: 'Kathina, robe offering', group: 'myanmar', theme: 'crimson', use: 'Robes, gifts and pagodas. From Thadingyut to Tazaungdaing', ground: ['pagoda'], move: [['robe', 8, { time: 13, tilt: 0.12, size: 1.1 }], ['icon', 6, { icons: ['gift'], time: 12, first: 30, colors: ['#FFD43B'] }], ['flower', 8, { time: 12, spin: 0.6, first: 50, colors: ['#FFFFFF', '#FFD43B'] }]] },
  nationalday: { name: 'National Day', group: 'myanmar', theme: 'forest', use: 'Flags, books and stars. In Tazaungmon, November or December', top: ['bunting', FLAG], move: [['icon', 9, { icons: ['book', 'pencil'], time: 13, tilt: 0.25 }], ['star', 14, { time: 10, spin: 0.5, first: 30, colors: ['#FFD43B', '#FFFFFF'] }]] },
  sarsodaw: { name: "Writers' Day (Sarsodaw)", group: 'myanmar', theme: 'paper', use: 'Pens, books and Burmese letters. Nadaw, November or December', move: [['text', 14, { text: 'ကခဂငစဆဇညတထဒဓ', time: 13, up: true, size: 0.9 }], ['icon', 10, { icons: ['feather', 'book', 'pencil'], time: 13, up: true, tilt: 0.25, first: 30 }]] },
  kayinnewyear: woven('Kayin New Year', 'A band in red, white and blue, with flowers. The first day of Pyatho, December or January', 'blueprint', ['#E03131', '#FFFFFF', '#4DABF7']),
  kachin: woven('Kachin State Day, Manaw', 'A band in red, black and silver, with drums. 10 January', 'crimson', ['#FF6B6B', '#FFFFFF', '#1B1524'], { move: [['drum', 7, { time: 12, tilt: 0.2, size: 1.1 }], ['confetti', 18, { time: 8, spin: 2, first: 30, colors: ['#FF6B6B', '#FFFFFF', '#FFD43B'] }]] }),
  kayah: woven('Kayah State Day', 'A band in red, yellow and green, with flowers. 15 January', 'coffee', ['#E8302A', '#FFD43B', '#3FBF6B']),
  chin: woven('Chin National Day', 'A band in red, green and gold, with flowers. 20 February', 'night', ['#F2404A', '#3FBF6B', '#FFD43B']),
  mon: woven('Mon National Day', 'A band in red and white, with gold flowers. Tabodwe, January or February', 'crimson', ['#FF8787', '#FFFFFF', '#FFD43B']),
  shan: woven('Shan New Year', 'A band in yellow, green and red, with flowers. The first day of Nadaw, November or December', 'forest', ['#FFD43B', '#69DB7C', '#FF6B6B']),
  rakhine: woven('Rakhine State Day', 'A band in blue, white and red, with waves of flowers. 15 December', 'ocean', ['#74C0FC', '#FFFFFF', '#FF6B6B']),
};

const PAINTS = ['red', 'yellow', 'green', 'blue', 'pink', 'purple'];
const oval = (ctx, x, y, w, h, color, a = 0) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, w, h, a, 0, TAU); ctx.fill(); };
const pumpkin = (ctx, face) => {
  for (const x of [-20, 20, 0]) oval(ctx, x, 0, 17, 25, x ? '#E8720C' : '#FF922B');
  line(ctx, [[0, -24], [5, -36]], 7, '#5C940D');
  if (!face) return;
  for (const x of [-13, 13]) shape(ctx, [[x - 7, -3], [x + 7, -3], [x, -13]], '#3B1A00');
  shape(ctx, [[-18, 5], [-7, 8], [0, 5], [7, 8], [18, 5], [9, 15], [-9, 15]], '#3B1A00');
};
const lotus = (ctx, pink) => { for (const a of [-1.15, 1.15, -0.6, 0.6, 0]) { ctx.save(); ctx.rotate(a); oval(ctx, 0, -20, 8.5, 21, a ? pink : '#FFFFFF'); ctx.restore(); } };
const flame = (ctx, x, y, s) => { oval(ctx, x, y - 9 * s, 6 * s, 12 * s, '#FF9F1C'); oval(ctx, x, y - 6 * s, 3 * s, 6.5 * s, '#FFF3BF'); };

// Every drawing is around 0,0 and about 80 wide. `color` is seen on the background.
const THINGS = {
  tag: ({ ctx, c }, color, { text }) => {
    const w = 34 + text.length * 15;
    shape(ctx, [[-w / 2 - 20, 0], [-w / 2, -28], [w / 2, -28], [w / 2, 28], [-w / 2, 28]], color);
    dot(ctx, -w / 2 - 4, 0, 5.5, c.bg);
    words(ctx, text, 4, 12, text.length > 1 ? 32 : 40, contrast(color, '#FFFFFF') > 3 ? '#FFFFFF' : '#1B1524', c.family);
  },
  text: ({ ctx, c }, color, { text }, i) => { const all = [...text]; words(ctx, all[i % all.length], 0, 18, 52, color, c.family); },
  icon: ({ ctx }, color, { icons }, i) => drawIcon(ctx, icons[i % icons.length], -32, -32, 64, color),
  confetti: ({ ctx, t }, color, o, i) => { ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(t * 3 + i)))); box(ctx, -11, -7, 22, 14, 2, color); },
  star: ({ ctx }, color) => star(ctx, 0, 0, 20, color, 0),
  hexastar: ({ ctx }, color) => { for (const a of [0, Math.PI]) { const p = [0, 1, 2, 0].map((k) => [Math.sin(a + (k * TAU) / 3) * 24, -Math.cos(a + (k * TAU) / 3) * 24]); line(ctx, p, 5, color); } },
  heart: ({ ctx }, color) => heart(ctx, 0, 0, 56, color),
  ball: ({ ctx }, color) => dot(ctx, 0, 0, 10, color),
  flake: ({ ctx, seen }) => dot(ctx, 0, 0, 8, seen('#FFFFFF', '#8FB2DC')),
  bolt: ({ ctx }, color) => shape(ctx, [[8, -40], [-22, 6], [-3, 6], [-9, 40], [22, -8], [3, -8]], color),
  flower: ({ ctx, blossom }, color) => blossom(color),
  petal: ({ ctx }, color) => oval(ctx, 0, 0, 14, 7, color),
  leaf: ({ ctx, c }, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -24, 28, 0); ctx.quadraticCurveTo(0, 24, -26, 0); ctx.fill(); line(ctx, [[-36, 0], [16, 0]], 3, c.bg); },
  bodhi: ({ ctx, seen, c }) => { ctx.fillStyle = seen('#8FD694', '#2B8A3E'); ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(26, -42, 50, -6, 10, 20); ctx.quadraticCurveTo(2, 28, 0, 50); ctx.quadraticCurveTo(-2, 28, -10, 20); ctx.bezierCurveTo(-50, -6, -26, -42, 0, -22); ctx.fill(); line(ctx, [[0, -38], [0, 22]], 3, c.bg); },
  clover: ({ ctx, seen }) => { const g = seen('#69DB7C', '#2B8A3E'); line(ctx, [[0, 0], [6, 36]], 5, g); for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate((k * TAU) / 3); ctx.translate(0, -17); heart(ctx, 0, 0, 34, g); ctx.restore(); } },
  coin: ({ ctx, t, c, seen }, color, o, i) => { ctx.scale(Math.max(0.16, Math.abs(Math.cos(t * 2.2 + i))), 1); dot(ctx, 0, 0, 20, seen('#FFD43B', '#D99A00')); ring(ctx, 0, 0, 13, 3, c.bg); },
  egg: ({ ctx }, color, o, i) => { oval(ctx, 0, 0, 23, 30, color); if (i % 2) for (const y of [-8, 8]) line(ctx, [[-17, y], [-8, y - 6], [0, y], [8, y - 6], [17, y]], 4, '#FFFFFF'); else for (const [x, y] of [[-9, -10], [9, -4], [-6, 9], [8, 14]]) dot(ctx, x, y, 4, '#FFFFFF'); },
  tie: ({ ctx, c }, color) => { shape(ctx, [[-10, -40], [10, -40], [6, -24], [-6, -24]], color); shape(ctx, [[-6, -22], [6, -22], [15, 26], [0, 42], [-15, 26]], color); for (const y of [-4, 14]) line(ctx, [[-9, y + 6], [9, y - 4]], 4, c.bg); },
  balloon: ({ ctx, t, c }, color, o, i) => { line(ctx, [[0, 44], [wave(t, 1.8, i / 4) * 6, 78], [0, 108]], 3, c.dim); oval(ctx, 0, 0, 34, 42, color); shape(ctx, [[0, 38], [-7, 50], [7, 50]], color); faded(ctx, 0.5, () => oval(ctx, -12, -15, 6, 10, '#FFFFFF', 0.5)); },
  kite: ({ ctx, t, c }, color, o, i) => { shape(ctx, [[0, -44], [30, -6], [0, 42], [-30, -6]], color); line(ctx, [[0, -44], [0, 42]], 3, c.bg); line(ctx, [[-30, -6], [30, -6]], 3, c.bg); line(ctx, [0, 1, 2, 3, 4].map((k) => [wave(t, 1.4, i / 5 + k / 3) * 9, 42 + k * 16]), 4, color); },
  smile: ({ ctx }, color) => { dot(ctx, 0, 0, 28, color); for (const x of [-9, 9]) dot(ctx, x, -7, 4, '#1B1524'); line(ctx, [[-13, 6], [-7, 13], [0, 15], [7, 13], [13, 6]], 4, '#1B1524'); },
  bat: ({ ctx, t, seen }, color, o, i) => { const f = 9 * wave(t, 0.45, i / 5); const b = seen('#140A1E', '#C9A7E8'); shape(ctx, [[0, 14], [-14, 6], [-24, 12 + f / 2], [-34, 4 + f / 2], [-52, 8 + f], [-38, -16 - f], [-14, -8], [-8, -20], [0, -12], [8, -20], [14, -8], [38, -16 - f], [52, 8 + f], [34, 4 + f / 2], [24, 12 + f / 2], [14, 6]], b); for (const x of [-4, 4]) dot(ctx, x, -5, 2.4, '#FFD43B'); },
  wheat: ({ ctx, seen }) => { const g = seen('#FFD166', '#C98A00'); line(ctx, [[0, 44], [0, -30]], 4, g); oval(ctx, 0, -36, 6, 11, g); for (const y of [-22, -6, 10]) for (const s of [-1, 1]) oval(ctx, s * 10, y, 5.5, 11, g, s * 0.6); },
  powder: ({ ctx }, color) => { for (const [x, y, r] of [[0, 0, 44], [-32, 14, 28], [32, 10, 30], [6, -28, 27]]) faded(ctx, 0.45, () => dot(ctx, x, y, r, color)); },
  spark: ({ ctx, t }, color, o, i) => { faded(ctx, 0.55 + 0.45 * wave(t, 1.1, i / 7), () => shape(ctx, [[0, -20], [4, -4], [20, 0], [4, 4], [0, 20], [-4, 4], [-20, 0], [-4, -4]], '#FFD43B')); },
  lantern: ({ ctx, seen }) => { const gold = '#FFD43B'; oval(ctx, 0, 0, 34, 27, seen('#E8302A', '#FF7A59')); oval(ctx, 0, 0, 13, 27, '#FF922B'); for (const y of [-30, 23]) box(ctx, -14, y, 28, 7, 2, gold); for (const x of [-6, 0, 6]) line(ctx, [[x, 32], [x, 52]], 3, gold); },
  plus: ({ ctx }, color) => { box(ctx, -8, -25, 16, 50, 4, color); box(ctx, -25, -8, 50, 16, 4, color); },
  football: ({ ctx }) => { dot(ctx, 0, 0, 29, '#FFFFFF'); const five = (r, a = 0) => [0, 1, 2, 3, 4].map((k) => [Math.sin(a + (k * TAU) / 5) * r, -Math.cos(a + (k * TAU) / 5) * r]); shape(ctx, five(11), '#1B1524'); for (const [x, y] of five(1)) { line(ctx, [[x * 11, y * 11], [x * 21, y * 21]], 3, '#1B1524'); dot(ctx, x * 24, y * 24, 4.5, '#1B1524'); } ring(ctx, 0, 0, 28, 3, '#1B1524'); },
  beachball: ({ ctx }) => { ['#F2404A', '#FFFFFF', '#FFD43B', '#FFFFFF', '#3B82F6', '#FFFFFF'].forEach((v, k) => { ctx.fillStyle = v; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 30, (k * TAU) / 6, ((k + 1) * TAU) / 6); ctx.fill(); }); dot(ctx, 0, 0, 6, '#FFFFFF'); },
  note: ({ ctx }, color, o, i) => { if (i % 2) { oval(ctx, -8, 24, 12, 9, color, -0.3); line(ctx, [[3, 22], [3, -26], [20, -14]], 6, color); } else { for (const x of [-20, 18]) { oval(ctx, x, 24, 11, 8.5, color, -0.3); line(ctx, [[x + 9, 22], [x + 9, -24]], 5, color); } line(ctx, [[-11, -22], [27, -22]], 11, color); } },
  cap: ({ ctx, seen }) => { const k = seen('#1B1524', '#FFFFFF'); const gold = '#FFD43B'; shape(ctx, [[-22, 2], [22, 2], [22, 22], [0, 30], [-22, 22]], k); shape(ctx, [[0, -22], [48, -3], [0, 16], [-48, -3]], k); line(ctx, [[0, -3], [36, 4], [36, 26]], 4, gold); dot(ctx, 36, 28, 6, gold); },
  rings: ({ ctx, seen }) => { const gold = seen('#FFD43B', '#D99A00'); ring(ctx, -13, 4, 22, 6, gold); ring(ctx, 13, 4, 22, 6, gold); shape(ctx, [[13, -18], [3, -30], [8, -37], [18, -37], [23, -30]], seen('#FFFFFF', '#4DABF7')); },
  seed: ({ ctx, seen }, color, o, i) => (i % 3 ? oval(ctx, 0, 0, 7, 4, seen('#FFF3D6', '#8D6B3F')) : (dot(ctx, -8, 0, 11, '#D9974A'), dot(ctx, 9, 0, 11, '#D9974A'))),
  steam: ({ ctx, t, c }, color, o, i) => faded(ctx, 0.5, () => line(ctx, [0, 1, 2, 3, 4, 5].map((k) => [wave(t, 2.6, i / 4 + k / 5) * 12, k * 18 - 45]), 9, c.text)),
  raindrop: ({ ctx, seen }) => { const b = seen('#7CD4FF', '#2F8FD8'); dot(ctx, 0, 6, 10, b); shape(ctx, [[-9, 2], [9, 2], [0, -20]], b); },
  robe: ({ ctx }) => { box(ctx, -36, -20, 72, 42, 7, '#B8500E'); box(ctx, -36, -20, 72, 13, 6, '#E8720C'); for (const y of [2, 12]) line(ctx, [[-32, y], [32, y]], 3, '#8A3A08'); box(ctx, -6, -22, 12, 46, 2, '#FFD43B'); },
  bowl: ({ ctx, seen }) => { const b = seen('#2B2130', '#B98A5A'); ctx.fillStyle = b; ctx.beginPath(); ctx.arc(0, -4, 32, 0, Math.PI); ctx.fill(); oval(ctx, 0, -4, 32, 9, '#C77B4A'); oval(ctx, 0, -7, 24, 8, '#FFF8E7'); },
  rose: ({ ctx }) => { line(ctx, [[0, 10], [4, 66]], 5, '#3E8E5A'); oval(ctx, 14, 40, 13, 6, '#3E8E5A', -0.5); dot(ctx, 0, 0, 21, '#B3202E'); dot(ctx, -5, -4, 14, '#D6394A'); dot(ctx, 3, -2, 8, '#8E1622'); },
  firebaloon: ({ ctx, t }, color, o, i) => { faded(ctx, 0.22, () => dot(ctx, 0, 0, 62, '#FFB454')); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, -10, 36, Math.PI, 0); ctx.quadraticCurveTo(34, 18, 13, 38); ctx.lineTo(-13, 38); ctx.quadraticCurveTo(-34, 18, -36, -10); ctx.fill(); faded(ctx, 0.45, () => { oval(ctx, 0, -6, 14, 39, '#FFF3BF'); }); line(ctx, [[-32, -4], [32, -4]], 5, '#FFFFFF'); line(ctx, [[-13, 40], [13, 40]], 4, '#5A3A1E'); flame(ctx, 0, 58, 1 + 0.15 * wave(t, 0.5, i / 3)); },
  drum: ({ ctx }) => { shape(ctx, [[-22, -30], [22, -30], [30, 30], [-30, 30]], '#8D3B1E'); oval(ctx, 0, -30, 22, 7, '#FFF3D6'); for (const k of [-1, 0, 1]) line(ctx, [[k * 18, -23], [(k + 0.5) * 20, 28]], 3, '#FFD43B'); oval(ctx, 0, 30, 30, 6, '#5A2410'); },
};

const pagoda = (ctx, x, y, s, color) => {
  const side = [[0, -200], [4, -160], [10, -152], [8, -128], [18, -108], [24, -84], [42, -56], [46, -44], [60, -42], [60, -28], [78, -26], [78, -12], [96, -10], [96, 0]];
  shape(ctx, [...side, ...side.slice(1).reverse().map(([a, b]) => [-a, b])].map(([a, b]) => [x + a * s, y + b * s]), color);
};

const GROUND = {
  water: (T) => T.water(T.seen('#7CD4FF', '#2F8FD8'), T.foot),
  oil: (T) => T.oil(),
  grass: ({ ctx, W, H, t, k, seen }) => { const g = seen('#4FBF67', '#2B8A3E'); for (let x = 0; x < W; x += 22) { const h = (34 + 24 * Math.abs(Math.sin(x * 1.7))) * k; shape(ctx, [[x, H], [x + 26, H], [x + 13 + wave(t, 3, x / 400) * 7, H - h]], g); } },
  trees: ({ ctx, W, H, k }) => { for (let i = 0; i * 120 * k < W + 60; i++) { const [x, h] = [i * 120 * k + 20, (95 + 40 * Math.abs(Math.sin(i * 2.3))) * k]; box(ctx, x - 5 * k, H - h * 0.5, 10 * k, h * 0.5, 0, '#8D5A34'); dot(ctx, x, H - h * 0.7, 32 * k, i % 2 ? '#2B8A3E' : '#51A866'); } },
  field: ({ ctx, W, H, t, k }) => { for (let x = 6; x < W; x += 34 * k) { const h = (74 + 28 * Math.abs(Math.sin(x * 0.7))) * k; const lean = wave(t, 3.4, x / 700) * 12 * k + 8 * k; line(ctx, [[x, H], [x + lean, H - h]], 5 * k, '#5C940D'); oval(ctx, x + lean * 1.2, H - h - 4 * k, 7 * k, 19 * k, '#E0A100', 0.25); } },
  pumpkins: ({ ctx, W, H, k, turned }) => { const n = W > H ? 9 : 5; for (let i = 0; i < n; i++) turned(((i + 0.5) * W) / n, H - 38 * k, 0, k * (1 + 0.35 * (i % 2)), () => pumpkin(ctx, i % 2 === 0)); },
  pagoda: ({ ctx, W, H, k, seen, c }) => { const gold = seen('#E9B44C', '#A86400'); const n = W > H ? 9 : 4; faded(ctx, 0.75, () => { for (let i = 0; i <= n; i++) pagoda(ctx, (i * W) / n, H, k * (i % 2 ? 0.55 : 0.85), i % 2 ? c.dim : gold); }); },
  pots: ({ ctx, W, H, t, k }) => { const n = W > H ? 6 : 3; for (let i = 0; i < n; i++) { const x = ((i + 0.5) * W) / n; for (const d of [-26, 0, 26]) flame(ctx, x + d * k, H, k * (1.5 + 0.3 * wave(t, 0.6, (i + d) / 5))); ctx.fillStyle = '#4A4A55'; ctx.beginPath(); ctx.arc(x, H - 66 * k, 54 * k, 0, Math.PI); ctx.fill(); oval(ctx, x, H - 66 * k, 58 * k, 12 * k, '#6E6E7C'); oval(ctx, x, H - 69 * k, 46 * k, 9 * k, '#D9A860'); const a = wave(t, 1.8, i / 3) * 16 * k; line(ctx, [[x, H - 68 * k], [x + 24 * k + a, H - 146 * k]], 9 * k, '#B9834A'); } },
  lotuses: (T) => { const { ctx, W, H, t, k, turned } = T; T.water(T.seen('#7CD4FF', '#2F8FD8'), T.foot * 0.7); const n = W > H ? 9 : 5; for (let i = 0; i < n; i++) turned(((i + 0.5) * W) / n, H - (38 + 5 * wave(t, 3, i / 4)) * k, wave(t, 4, i / 3) * 0.05, k * 1.3, () => lotus(ctx, '#F783AC')); },
  boats: (T) => {
    const { ctx, W, H, t, k, turned } = T;
    T.water(T.seen('#7CD4FF', '#2F8FD8'), T.foot);
    for (let i = 0; i < 2; i++) {
      const x = ((t / (11 + i * 2) + i * 0.45 + 0.35) % 1) * (W + 520 * k) - 260 * k;
      turned(x, H - (i ? 28 : 76) * k, wave(t, 1.8, i / 2) * 0.012, k, () => {
        ctx.fillStyle = i ? '#E8302A' : '#FFD43B';
        ctx.beginPath(); ctx.moveTo(-210, -26); ctx.quadraticCurveTo(-160, 4, 0, 4); ctx.quadraticCurveTo(160, 4, 220, -34); ctx.quadraticCurveTo(170, 26, 0, 24); ctx.quadraticCurveTo(-160, 24, -210, -26); ctx.fill();
        for (let j = 0; j < 7; j++) { const lean = wave(t, 1.1, i / 2); const px = -120 + j * 40; line(ctx, [[px, 4], [px + 6 * lean, -18]], 13, i ? '#FFFFFF' : '#2F9E6E'); dot(ctx, px + 9 * lean, -33, 9, '#C98D62'); line(ctx, [[px + 4 * lean, -12], [px + 16 - 16 * lean, 34]], 4, '#5A3A1E'); }
      });
    }
  },
  candles: ({ ctx, W, H, t, k, seen }, n) => { const all = W > H ? Math.round(n * 1.7) : n; for (let i = 0; i < all; i++) { const x = ((i + 0.5) * W) / all; const h = (30 + 18 * Math.abs(Math.sin(i * 2.1))) * k; faded(ctx, 0.18, () => dot(ctx, x, H - h - 12 * k, (34 + 3 * wave(t, 1.1, i / 5)) * k, '#FFB454')); box(ctx, x - 8 * k, H - h, 16 * k, h, 3, seen('#FFF3D6', '#C77B4A')); flame(ctx, x, H - h, k * (1 + 0.1 * wave(t, 0.7, i / 3))); } },
  stripes: ({ ctx, W, H, k }, colors) => { const h = (46 * k) / colors.length; colors.forEach((v, i) => box(ctx, 0, H - 46 * k + i * h, W, h + 1, 0, v)); },
  bars: ({ ctx, W, H, t, k, c }) => { const n = W > H ? 60 : 32; const w = W / n; for (let i = 0; i < n; i++) { const h = (26 + 62 * Math.abs(wave(t, 0.9 + (i % 5) * 0.17, i / 7) * wave(t, 2.3, i / 11))) * k; box(ctx, i * w + 4, H - h, w - 8, h, 4, c.tones[PAINTS[i % 6]]); } },
  weave: ({ ctx, W, H, k }, colors) => {
    const [a, b, d] = colors;
    const h = 64 * k;
    box(ctx, 0, H - h, W, h, 0, a);
    for (const y of [H - h, H - 9 * k]) box(ctx, 0, y, W, 9 * k, 0, d);
    const w = 52 * k;
    const mid = H - h / 2;
    const gem = (x, r, v) => shape(ctx, [[x, mid - r], [x + r, mid], [x, mid + r], [x - r, mid]], v);
    for (let x = w / 2; x < W + w; x += w) { gem(x, 20 * k, b); gem(x, 11 * k, d); gem(x + w / 2, 6 * k, b); }
  },
};

const TOP = {
  lights: (T) => T.lights(),
  bunting: ({ ctx, W, t, k, c }, colors) => {
    const n = W > 1500 ? 24 : 13;
    const y = (x) => 8 + 30 * k * Math.abs(Math.sin((x / W) * Math.PI * 3));
    line(ctx, Array.from({ length: n + 1 }, (_, i) => [(i * W) / n, y((i * W) / n)]), 4, c.dim);
    for (let i = 0; i < n; i++) { const [l, r] = [(i * W) / n + 5, ((i + 1) * W) / n - 5]; shape(ctx, [[l, y(l)], [r, y(r)], [(l + r) / 2 + wave(t, 2.2, i / 5) * 6, (y(l) + y(r)) / 2 + 46 * k]], colors[i % colors.length]); }
  },
  // On the right, as headings are on the left.
  moon: ({ ctx, W, k, seen }) => { const m = seen('#FFE8A3', '#E0B040'); const [x, y] = [W - 120 * k, 112 * k]; faded(ctx, 0.2, () => dot(ctx, x, y, 98 * k, m)); dot(ctx, x, y, 74 * k, m); faded(ctx, 0.12, () => { dot(ctx, x - 22 * k, y - 16 * k, 15 * k, '#7A5A10'); dot(ctx, x + 24 * k, y + 20 * k, 20 * k, '#7A5A10'); }); },
  crescent: ({ ctx, W, k, seen }) => { const [x, y, r] = [W - 110 * k, 108 * k, 60 * k]; ctx.fillStyle = seen('#FFD98A', '#C98A00'); ctx.beginPath(); ctx.arc(x, y, r, 0.62, -0.62 + TAU); ctx.quadraticCurveTo(x - r * 0.62, y, x + r * Math.cos(0.62), y + r * Math.sin(0.62)); ctx.fill(); star(ctx, x + r * 0.62, y, 15 * k, seen('#FFD98A', '#C98A00'), 0); },
  lamps: ({ ctx, W, t, k, turned, seen }) => { const gold = seen('#FFD98A', '#B97A00'); [[W - 230 * k, 0.8], [W - 330 * k, 0.55], [W - 410 * k, 0.75]].forEach(([x, s], i) => turned(x, 0, wave(t, 3.6, i / 3) * 0.06, s * k, () => { line(ctx, [[0, 0], [0, 50]], 4, gold); shape(ctx, [[0, 40], [22, 66], [-22, 66]], gold); shape(ctx, [[-22, 70], [22, 70], [30, 104], [16, 136], [-16, 136], [-30, 104]], gold); faded(ctx, 0.75 + 0.2 * wave(t, 1.2, i / 3), () => oval(ctx, 0, 102, 14, 22, '#FFF8DC')); line(ctx, [[-20, 142], [20, 142]], 7, gold); })); },
  sun: ({ ctx, W, t, k }) => { const [x, y] = [W - 110 * k, 108 * k]; for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + t * 0.15; line(ctx, [[x + Math.cos(a) * 70 * k, y + Math.sin(a) * 70 * k], [x + Math.cos(a) * 92 * k, y + Math.sin(a) * 92 * k]], 9 * k, '#F59F00'); } dot(ctx, x, y, 54 * k, '#FFC93C'); },
};

export function drawEvent({ move, ground, top }, T) {
  const { ctx, t, c, seen, turned, chance } = T;
  const k = T.foot / 84; // smaller in landscape
  const tools = { ...T, k };
  if (top) faded(ctx, 0.85, () => { for (const name of top.filter((v) => typeof v === 'string')) TOP[name](tools, top[1]); });
  for (const [name, n, o = {}] of move) {
    const paints = (o.colors ?? PAINTS.map((v) => c.tones[v])).filter((v) => contrast(v, c.bg) >= 1.5);
    if (!paints.length) paints.push(seen(c.accent));
    T.move(n, (x, y, s, i) => {
      const angle = o.spin ? t * o.spin * (i % 2 ? 1 : -1) + i : o.tilt ? wave(t, 3.6, chance(i, 6)) * o.tilt : 0;
      const color = paints[i % paints.length];
      const blossom = (v) => T.petals(v, contrast(v, '#FFD43B') < 1.6 ? '#E8590C' : '#FFD43B');
      turned(x, y, angle, s * (name === 'flower' ? 1.4 : 1) * (o.size ?? 1), () => THINGS[name]({ ...tools, blossom }, color, o, i));
    }, o);
  }
  if (ground) faded(ctx, 0.9, () => GROUND[ground[0]](tools, ground[1]));
}
