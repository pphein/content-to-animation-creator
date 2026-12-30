// Colors, background patterns and visual styles. A look is
// { theme, background, pattern, place, style }; resolveLook turns it into a palette.
// `codeSize` is the font size of code in pixels, or null to choose it by the code.
import { PLACES, paintPlace } from './places.js';
import { MONO, SANS } from './text.js';
import { familyOf, styleFont } from './fonts.js';

const THEME_SEEDS = {
  blueprint: ['Blueprint', '#173A9E', '#FFD43B', '#FF9A6B'],
  night: ['Night', '#15181D', '#5FE3A1', '#FFA36F'],
  paper: ['Paper', '#EEF1F6', '#C4301C', '#1B5BCB'],
  black: ['Black', '#000000', '#3DD6FF', '#FF7AB2'],
  chalkboard: ['Chalkboard', '#2A3D36', '#F6D365', '#FF9F80'],
  forest: ['Forest', '#0E4430', '#F9C74F', '#FF9B71'],
  ocean: ['Ocean', '#07495A', '#7CF0D3', '#FFC06A'],
  plum: ['Plum', '#431B52', '#FFA9C6', '#FFD166'],
  crimson: ['Crimson', '#85172B', '#FFDB99', '#9FE3FF'],
  coffee: ['Coffee', '#3C2A21', '#FFB454', '#8FE0C0'],
  tangerine: ['Tangerine', '#FF8A3D', '#26124A', '#8A0F2E'],
  lemon: ['Lemon', '#FFDF3F', '#B3123F', '#1B46B8'],
  mint: ['Mint', '#CFF1DE', '#0B6B4B', '#B23A12'],
  sky: ['Sky', '#CFE4FF', '#1642C2', '#B8260F'],
  rose: ['Rose', '#FFDCE4', '#A80F45', '#1D55B5'],
  // For software topics, in colors that people know from each language or framework.
  go: ['Go', '#053B4C', '#5DDCF5', '#FDDD6B'],
  php: ['PHP', '#2B2F55', '#B3B9F0', '#FFC46B'],
  laravel: ['Laravel', '#FFF1EE', '#D2281A', '#1F4FB8'],
  javascript: ['JavaScript', '#22211C', '#F7DF1E', '#7FD1FF'],
  react: ['React', '#1B222C', '#61DAFB', '#FF9DB0'],
  typescript: ['TypeScript', '#1C4C86', '#D5E9FF', '#FFD75E'],
  vue: ['Vue', '#1F2D3A', '#4FD69C', '#FFC76B'],
  angular: ['Angular', '#2A0B3F', '#FF6FA8', '#8FD8FF'],
  nodejs: ['Node.js', '#1C2E1D', '#8FD460', '#FFC76B'],
  python: ['Python', '#1F3F5C', '#FFD94A', '#8ED0FF'],
  devops: ['DevOps', '#1A1F4B', '#8CF0B5', '#FFB26B'],
  docker: ['Docker', '#0A3A66', '#7FD0FF', '#FFD166'],
  kubernetes: ['Kubernetes', '#1E3F9E', '#FFFFFF', '#8FE3FF'],
  terraform: ['Terraform', '#2E1F54', '#C3A6FF', '#7CF0D8'],
  cloud: ['Cloud', '#E8F1FB', '#1D5FBF', '#B8480B'],
  linux: ['Linux', '#121212', '#FFCB3D', '#8FD460'],
  observability: ['Observability', '#0E1A24', '#FF9F5A', '#5FE3C0'],
  incident: ['Incident', '#3A0D16', '#FF9B9B', '#FFD94A'],
  platform: ['Platform', '#0F3B3E', '#7BE8D2', '#FFC46B'],
  english: ['English', '#12305E', '#FFD45E', '#FF9D8A'],
  vocabulary: ['Vocabulary', '#1B4A3B', '#FFE08A', '#8FE3FF'],
  speaking: ['Speaking', '#4F1D5B', '#FFC2E8', '#FFD166'],
  exam: ['Exam', '#F8F4E6', '#1E4FA3', '#B5381E'],
  kids: ['Kids', '#FFF1B8', '#C2255C', '#1B5FAF'],
  // For football. The colors are our own: these are not the brands of the competitions.
  epl: ['EPL', '#35093D', '#3DF5A0', '#FF6FA5'],
  uefa: ['UEFA nights', '#0A1550', '#8FE0FF', '#E3C2FF'],
  europa: ['Europa', '#1B1410', '#FF9A3D', '#FFE08A'],
  matchday: ['Matchday', '#14663A', '#FFE45C', '#FFB08A'],
  derby: ['Derby', '#9C1226', '#FFFFFF', '#9FD8FF'],
  skyblue: ['Sky blue', '#CBE8FA', '#143E7D', '#A3262A'],
  champions: ['Champions', '#14110A', '#FFD25A', '#FF9F7A'],
};
export const THEMES = Object.fromEntries(Object.entries(THEME_SEEDS).map(([id, [name, bg, accent, hot]]) => [id, { name, bg, accent, hot }]));

export const PATTERNS = {
  grid: 'Grid', dots: 'Dots', lines: 'Lines', diagonal: 'Diagonal', circuit: 'Circuit', binary: 'Binary', gradient: 'Gradient', plain: 'Plain', notebook: 'Notebook', pitch: 'Pitch', stars: 'Stars',
};

export { PLACES };

export const STYLES = {
  clean: { name: 'Clean', radius: 1, stroke: 1, heading: 'plain', family: SANS },
  bold: { name: 'Bold', radius: 0, stroke: 2.2, heading: 'block', family: SANS },
  soft: { name: 'Soft', radius: 2.2, stroke: 0, heading: 'bar', family: SANS },
  terminal: { name: 'Terminal', radius: 0.25, stroke: 1, heading: 'prompt', family: MONO },
  // `pen`: titles, lists and quotes are written while people watch.
  handwritten: { name: 'Handwritten', radius: 0.7, stroke: 1.6, heading: 'hand', pen: true, family: familyOf(styleFont('handwritten')) },
};

// Portrait for Shorts, Reels and TikTok, landscape for YouTube and presentations.
export const SHAPES = {
  portrait: { name: 'Portrait', ratio: '9:16', w: 1080, h: 1920 },
  landscape: { name: 'Landscape', ratio: '16:9', w: 1920, h: 1080 },
  square: { name: 'Square', ratio: '1:1', w: 1080, h: 1080 }, // posts and ads in the Facebook feed
  feed: { name: 'Feed', ratio: '4:5', w: 1080, h: 1350 },
};
export const shapeOf = (look) => (Object.hasOwn(SHAPES, look?.shape ?? '') ? look.shape : 'portrait');

export const DEFAULT_LOOK = { theme: 'blueprint', background: null, pattern: 'grid', place: 'none', style: 'clean', shape: 'portrait', codeSize: null, brand: '', brandPlace: 'top-left', brandStyle: 'solid', brandAlpha: null, transition: 'rise', font: 'auto', season: 'none', captions: 'normal', loop: false, series: null };
// "Day 3/30" for a series: { label, n, of }. `of` can be left out.
export const seriesText = (series) => (series?.n >= 1 ? `${series.label || 'Part'} ${series.n}${series.of ? `/${series.of}` : ''}` : '');
export const CAPTIONS = { normal: 'Normal', words: 'Word by word' };
// Where the logo and brand name are, and how they look. `alpha` is how strong a
// watermark is in percent, unless `look.brandAlpha` says something else.
export const BRAND_PLACES = {
  'top-left': 'Top left', 'top-center': 'Top center', 'top-right': 'Top right',
  'middle-center': 'Center',
  'bottom-left': 'Bottom left', 'bottom-center': 'Bottom center', 'bottom-right': 'Bottom right',
};
export const BRAND_STYLES = {
  solid: { name: 'Normal' },
  watermark: { name: 'Watermark', alpha: 45 },
  large: { name: 'Large watermark in the middle', alpha: 14, fills: true },
  repeated: { name: 'Repeated watermark', alpha: 12, fills: true },
};
export const BRAND_ALPHA = { min: 5, max: 80 };
export function brandOf(look) {
  const style = Object.hasOwn(BRAND_STYLES, look?.brandStyle ?? '') ? look.brandStyle : 'solid';
  const place = Object.hasOwn(BRAND_PLACES, look?.brandPlace ?? '') ? look.brandPlace : 'top-left';
  const { alpha, fills = false } = BRAND_STYLES[style];
  const { min, max } = BRAND_ALPHA;
  const [side, align] = place.split('-');
  return { style, place, side, align, fills, alpha: alpha ? Math.min(max, Math.max(min, Number(look?.brandAlpha) || alpha)) : 100 };
}

export const CODE_SIZE = { min: 24, max: 96 };

// ---- color ----

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hex = (v) => `#${v.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
export const mix = (a, b, p) => { const y = rgb(b); return hex(rgb(a).map((n, i) => n + (y[i] - n) * p)); };
const luminance = (c) => {
  const [r, g, b] = rgb(c).map((n) => { n /= 255; return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const INK = '#0E1526';
const WHITE = '#FFFFFF';
const BLACK = '#000000';
const best = (bg, options) => options.reduce((a, b) => (contrast(b, bg) > contrast(a, bg) ? b : a));

// Moves a color towards white or black until it is readable on every surface.
function readable(color, surfaces, min) {
  // surfaces[0] is the background; one of white or black always reaches 4.5.
  const end = best(surfaces[0], [WHITE, BLACK]);
  for (let p = 0; p <= 1; p += 0.05) {
    const c = mix(color, end, p);
    if (surfaces.every((s) => contrast(c, s) >= min)) return c;
  }
  return end;
}

// A color by its name, or any #rrggbb, readable on the background of the look `c`.
export const toneIn = (c, color) => c.tones[color] ?? readable(color, [c.bg, c.panel], 4.5);

// The chosen color in place of another one. It stays about as light or as dark, so
// shades and text still differ. White, black and grays without any color stay.
const repainted = new Map();
export function repaint(color, tone) {
  if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color)) return color;
  const key = color + tone;
  if (repainted.has(key)) return repainted.get(key);
  const from = color.length === 4 ? `#${[...color.slice(1)].map((x) => x + x).join('')}` : color;
  const v = rgb(from);
  let to = color;
  if (Math.max(...v) - Math.min(...v) > 14) {
    const goal = luminance(from) * 0.7 + luminance(tone) * 0.3;
    const end = goal > luminance(tone) ? WHITE : BLACK;
    let [a, b] = [0, 1];
    for (let i = 0; i < 8; i++) { const p = (a + b) / 2; if ((luminance(mix(tone, end, p)) < goal) === (end === WHITE)) a = p; else b = p; }
    to = mix(tone, end, a);
  }
  if (repainted.size > 3000) repainted.clear();
  repainted.set(key, to);
  return to;
}

// For dark and for light backgrounds.
const TONES = {
  red: ['#FF8F8F', '#C01F1F'], orange: ['#FFB067', '#A84A00'], yellow: ['#FFE066', '#7D5C00'], green: ['#7FE3A0', '#137A3C'],
  blue: ['#8CC4FF', '#1A56C4'], purple: ['#CDB2FF', '#6A35C2'], pink: ['#FFA8D2', '#B51E70'], gray: ['#B9C2D0', '#556072'],
};

const cache = new Map();
export function resolveLook(look) {
  const { theme, background, pattern, place, style, font } = { ...DEFAULT_LOOK, ...look };
  const key = [theme, background, pattern, place, style, font].join('|');
  if (cache.has(key)) return cache.get(key);
  const seed = THEMES[theme] ?? THEMES.blueprint;
  const bg = /^#[0-9a-f]{6}$/i.test(background ?? '') ? background : seed.bg;
  const dark = best(bg, [WHITE, BLACK]) === WHITE;
  // Panels move away from the text color, so text on them gains contrast.
  const panel = dark ? (luminance(bg) < 0.02 ? mix(bg, WHITE, 0.1) : mix(bg, BLACK, 0.38)) : mix(bg, WHITE, 0.78);
  const on = [bg, panel];
  const text = readable(dark ? WHITE : INK, on, 4.5);
  const accent = readable(seed.accent, on, 4.5);
  const tone = (d, l) => readable(dark ? d : l, on, 4.5);
  const result = {
    key, bg, panel, text, accent, pattern: PATTERNS[pattern] ? pattern : 'grid', place: Object.hasOwn(PLACES, place) ? place : 'none',
    line: readable(mix(bg, text, 0.45), on, 2),
    dim: readable(mix(bg, text, 0.72), on, 4.5),
    hot: readable(seed.hot, on, 3),
    onAccent: best(accent, [WHITE, BLACK]) === WHITE ? WHITE : readable(INK, [accent], 4.5),
    faint: (a) => `rgba(${rgb(text).join(',')},${a})`,
    shade: dark ? mix(bg, BLACK, 0.45) : mix(bg, seed.accent, 0.22),
    glow: dark ? mix(bg, WHITE, 0.1) : mix(bg, WHITE, 0.5),
    code: { kw: accent, str: tone('#9BE8B4', '#1C7A45'), num: tone('#FFB08A', '#A14A00'), com: tone('#97A6C4', '#5B6880'), fn: tone('#A9D5FF', '#1B5BCB') },
    // Named colors, shifted until they are readable on this background.
    tones: Object.fromEntries(Object.entries(TONES).map(([name, [d, l]]) => [name, tone(d, l)])),
    ...(STYLES[style] ?? STYLES.clean),
    ...(familyOf(font) && { family: familyOf(font) }), // otherwise the one of the style
  };
  if (cache.size > 200) cache.clear();
  cache.set(key, result);
  return result;
}

// ---- background ----

let painted = []; // the last two: a transition shows two scenes at once

export function drawBackground(ctx, c, W, H) {
  const key = `${c.key}|${W}x${H}`; // square and portrait have the same width
  let found = painted.find((p) => p.key === key);
  if (!found) {
    const canvas = new OffscreenCanvas(W, H);
    paint(canvas.getContext('2d', { alpha: false }), c, W, H);
    found = { key, canvas };
    painted = [found, ...painted].slice(0, 2);
  }
  ctx.drawImage(found.canvas, 0, 0);
}

function paint(ctx, c, W, H) {
  if (c.place !== 'none') { paintPlace(ctx, c, W, H); return; }
  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = ctx.fillStyle = c.faint(0.06);
  ctx.lineWidth = 2;
  // Repeatable randomness: preview and export must be identical.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.beginPath();
  switch (c.pattern) {
    case 'grid':
      for (let x = 60; x < W; x += 120) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 60; y < H; y += 120) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      break;
    case 'dots':
      ctx.fillStyle = c.faint(0.13);
      for (let x = 30; x < W; x += 60) for (let y = 30; y < H; y += 60) { ctx.moveTo(x + 4, y); ctx.arc(x, y, 4, 0, 7); }
      ctx.fill();
      return;
    case 'lines':
      for (let y = 90; y < H; y += 90) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      break;
    case 'notebook': {
      ctx.strokeStyle = c.faint(0.11);
      for (let y = 90; y < H; y += 90) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      const x = W > H ? 84 : W === H ? 46 : 54; // the texts start after it
      ctx.beginPath();
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = c.hot;
      ctx.lineWidth = 3;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
      ctx.globalAlpha = 1;
      return;
    }
    case 'diagonal':
      ctx.lineWidth = 26;
      ctx.strokeStyle = c.faint(0.035);
      for (let x = -H; x < W; x += 110) { ctx.moveTo(x, H + 20); ctx.lineTo(x + H + 40, -20); }
      break;
    case 'circuit':
      ctx.lineWidth = 4;
      ctx.strokeStyle = c.faint(0.08);
      for (let i = 0; i < 34; i++) {
        let x = Math.round(random() * 18) * 60;
        let y = Math.round(random() * 32) * 60;
        ctx.moveTo(x + 9, y);
        ctx.arc(x, y, 9, 0, 7);
        const side = random() < 0.5 ? -1 : 1;
        const down = random() < 0.5 ? -1 : 1;
        ctx.moveTo(x, y + 9 * down);
        ctx.lineTo(x, y += (1 + Math.floor(random() * 3)) * 60 * down);
        ctx.lineTo(x += 60 * side, y += 60 * down);
        ctx.lineTo(x += (1 + Math.floor(random() * 4)) * 60 * side, y);
      }
      break;
    case 'pitch': {
      // A football pitch from above, mown in stripes.
      ctx.fillStyle = c.faint(0.045);
      const wide = W > H;
      const long = wide ? W : H;
      for (let i = 0; i < 6; i++) if (wide) ctx.fillRect((i * W) / 6, 0, W / 12, H); else ctx.fillRect(0, (i * H) / 6, W, H / 12);
      ctx.strokeStyle = c.faint(0.12);
      ctx.lineWidth = 5;
      ctx.rect(24, 24, W - 48, H - 48);
      if (wide) { ctx.moveTo(W / 2, 24); ctx.lineTo(W / 2, H - 24); } else { ctx.moveTo(24, H / 2); ctx.lineTo(W - 24, H / 2); }
      const r = long * 0.09;
      ctx.moveTo(W / 2 + r, H / 2);
      ctx.arc(W / 2, H / 2, r, 0, 7);
      for (const s of [0, 1]) {
        const [w, h] = wide ? [W * 0.11, H * 0.52] : [W * 0.52, H * 0.11];
        if (wide) ctx.rect(s ? W - 24 - w : 24, (H - h) / 2, w, h); else ctx.rect((W - w) / 2, s ? H - 24 - h : 24, w, h);
      }
      break;
    }
    case 'stars':
      ctx.fillStyle = c.faint(0.1);
      for (let i = 0; i < 46; i++) {
        const [x, y, r] = [random() * W, random() * H, 8 + random() * 22];
        const a = random() * 6;
        for (let j = 0; j <= 10; j++) { const d = j % 2 ? r * 0.42 : r; const q = a + (j * Math.PI) / 5; ctx[j ? 'lineTo' : 'moveTo'](x + Math.cos(q) * d, y + Math.sin(q) * d); }
      }
      ctx.fill();
      return;
    case 'binary':
      ctx.font = `400 34px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = c.faint(0.07);
      for (let x = 30; x < W; x += 60) for (let y = 50; y < H; y += 66) if (random() < 0.6) ctx.fillText(random() < 0.5 ? '0' : '1', x, y);
      return;
    case 'gradient': {
      const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
      g.addColorStop(0, c.glow);
      g.addColorStop(0.45, c.bg);
      g.addColorStop(1, c.shade);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      return;
    }
    default:
  }
  ctx.stroke();
}
