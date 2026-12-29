// Draws one frame of a scene. Pure function of time, so preview and export match.
import { isPicture, pictures, runs } from './markup.js';
import { inkOn } from './business-parts.js';
import { brandOf, seriesText, toneIn, SHAPES, drawBackground, resolveLook, shapeOf } from './look.js';
import { playTime } from './lesson.js';
import { drawMotion, drawSpeaker } from './motion.js';
import { businessSteps } from './business.js';
import { familyOf, styleFont } from './fonts.js';
import { bitmapOf } from './pictures.js';
import { drawSeason, seasonOf } from './season.js';
import { TRANSITIONS, blend, transitionOf } from './transitions.js';
import { drawFull, drawPicture } from './render-picture.js';
import { DRAW_BUSINESS } from './render-business.js';
import { FEELINGS } from './cast.js';
import { layout, fit, drawIcon, drawSpoken, drawText, drawWritten, writingTime, chunk, measure, splitGraphemes, baseFont, setFont, MONO } from './text.js';

// Phone apps cover the top, the bottom and part of the right edge of a Short,
// so everything in a portrait video stays inside these bounds.
const BOUNDS = {
  portrait: { X: 84, TOP: 230, CAPTION: { y: 1370, h: 190 }, BOTTOM: 1320 },
  landscape: { X: 120, TOP: 76, CAPTION: { y: 896, h: 140 }, BOTTOM: 866 },
  square: { X: 72, TOP: 116, CAPTION: { y: 800, h: 180 }, BOTTOM: 772 },
  feed: { X: 72, TOP: 136, CAPTION: { y: 1060, h: 180 }, BOTTOM: 1032 },
};
// The bounds of the frame that is being drawn. drawFrame sets them every time.
let W, H, X, CW, TOP, CAPTION, BOTTOM, wide;
let codeSize; // of the whole video, or nothing
let spoken; // whether words light up while they are read
function setShape(look, e) {
  const shape = shapeOf(look);
  ({ w: W, h: H } = SHAPES[shape]);
  ({ X, TOP, CAPTION, BOTTOM } = BOUNDS[shape]);
  CW = W - X * 2;
  wide = shape === 'landscape';
  // The other videos are lower, so scenes without captions use their place.
  if (shape !== 'portrait' && e && (!e.scene.narration || e.scene.visual.type === 'talk')) BOTTOM = H - TOP;
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const since = (t, at, len = 0.45) => ease((t - at) / len);

// The script is divided in the same places for every shape, so a recorded voice
// stays in step when the shape changes. Landscape has fewer lines in each part.
const TALK = { size: 74, weight: 600, maxWidth: 912, maxLines: 5 };
const CAP = { size: 46, weight: 600, maxWidth: 852, maxLines: 2 };
export const talkChunks = (scene) => chunk(scene.narration, TALK);
// In a group, the text of one block does not share a caption with the next.
export const captionChunks = ({ narration, visual }) => (
  visual.type === 'group' ? [...visual.parts.map((v) => v.say), visual.rest].filter(Boolean) : [narration]).flatMap((text) => chunk(text, CAP));

// How many steps a picture has, and how many it has as a part of a group, where
// its appearance is a step too.
export function stepsOf(v) {
  switch (v.type) {
    case 'bullets': case 'motion': return v.items.length;
    case 'dialogue': return v.said.length;
    case 'code': return v.groups.length;
    case 'flow': case 'sequence': return v.edges.length;
    case 'table': return v.rows.length;
    case 'array': return v.states.length - 1;
    case 'picture': return Math.max(0, v.items.length - 1);
    case 'group': return v.parts.reduce((sum, part) => sum + partSteps(part), 0);
    default: return businessSteps(v);
  }
}
// These are there from the start, before their first step: the first state of an array,
// the first picture, and the question of a wheel or an empty place.
export const startsShown = (v) => ['array', 'picture', 'spin', 'blank'].includes(v.type);
export const partSteps = (v) => (startsShown(v) ? stepsOf(v) + 1 : Math.max(1, stepsOf(v)));
// The pauses of a scene as [step, seconds]. A step that does not exist is after the last one.
export function waitsOf(v) {
  if (v.type !== 'group') return Object.entries(v.waits ?? {}).map(([k, s]) => [+k, s]);
  const all = new Map();
  const starts = partStarts(v);
  v.parts.forEach((part, i) => waitsOf(part).forEach(([k, s]) => all.set(starts[i] + k, (all.get(starts[i] + k) ?? 0) + s)));
  return [...all].sort((a, b) => a[0] - b[0]);
}
// The first step of each part.
export const partStarts = (v) => v.parts.map((_, i) => v.parts.slice(0, i).reduce((sum, part) => sum + partSteps(part), 0));

// The first scene of a video starts as if its first second had passed: what fades
// in at the start is there from the first frame. Everything later keeps its time.
const AHEAD = 1;
function opened(e) {
  const later = (s) => (s <= 0.3 ? s : s + AHEAD);
  return { ...e, ahead: AHEAD, dur: e.dur + AHEAD, cues: e.cues.map(later), captions: e.captions.map((k) => ({ ...k, at: k.at + AHEAD })), captionsEnd: e.captionsEnd + AHEAD };
}

// A picture of the whole scene without its caption, for the thumbnail.
export function drawCover(ctx, e, look) {
  drawFrame(ctx, { ...e, opening: false, cover: true, captions: [] }, e.dur - 0.5, look);
}

export function drawFrame(ctx, e, t, look) {
  ctx.globalAlpha = 1;
  const into = e?.before && transitionOf(look, e.scene);
  const time = into ? TRANSITIONS[into].time : 0;
  const { style, side } = brandOf(look);
  // The brand does not move with the scenes, unless it is behind them.
  const still = style !== 'solid' || side !== 'middle';
  const mix = (name, one, at, two, then, p) => {
    const c = resolveLook({ ...look, ...two.scene.look });
    const { w, h } = SHAPES[shapeOf(look)];
    const [a, b] = [[one, at], [two, then]].map(([scene, when], i) => {
      if (sheets[i]?.width !== w || sheets[i].height !== h) sheets[i] = new OffscreenCanvas(w, h);
      drawMoment(sheets[i].getContext('2d', { alpha: false }), scene, when, look, !still);
      return sheets[i];
    });
    blend(ctx, name, a, b, p, W, H, c);
    if (still) drawBrand(ctx, look, c, isFull(two) || isFull(one));
  };
  if (loops(look, e) && t > e.dur - LOOP) {
    // The last frame is the first one of the video, so it starts again without a jump.
    const name = transitionOf(look, e.loop.scene);
    mix(TRANSITIONS[name].time ? name : 'fade', e, t, e.loop, 0, clamp((t - e.dur + LOOP) / (LOOP - 1 / 30)));
    return;
  }
  if (!(t < time)) { drawMoment(ctx, e, t, look, true); return; }
  mix(into, e.before, e.before.dur, e, t, Math.max(0, t) / time);
}
const LOOP = 0.6; // seconds
const loops = (look, e) => look?.loop && e?.loop && !e.cover;
const sheets = []; // the two scenes of a transition
const isFull = (e) => e?.scene.visual.type === 'picture' && e.scene.visual.mode === 'full';

// One scene at one moment. `branded`: with the logo and name.
function drawMoment(ctx, e, t, look, branded) {
  // Only the usual transition moves a scene away at its end, and so does the last scene.
  const leaves = !loops(look, e) && (!e?.after || transitionOf(look, e.after.scene) === 'rise');
  const now = (e?.start ?? 0) + t; // the time in the video
  if (e?.opening) { e = opened(e); t += AHEAD; }
  const font = e?.scene.font ?? look?.font;
  const c = resolveLook({ ...look, ...e?.scene.look, font }); // a scene may have its own look
  setFont(familyOf(font) ?? familyOf(styleFont(e?.scene.look?.style ?? look?.style)));
  Object.assign(pictures, { t: Math.max(0, t), c });
  setShape(look, e);
  codeSize = look?.codeSize;
  spoken = look?.captions === 'words';
  ctx.globalAlpha = 1;
  drawBackground(ctx, c, W, H);
  const out = e && leaves ? smooth((t - (e.dur - 0.28)) / 0.28) : 0;
  const full = isFull(e);
  const { style, side } = brandOf(look);
  const onTop = style === 'solid' && side === 'top' && !!(look?.brand || look?.logo);
  if (full) layer(ctx, 1 - out, () => drawFull(ctx, e.scene.visual, t, e, c, W, H, !!e.scene.heading || onTop));
  drawSeason(ctx, seasonOf(look, e?.scene), now, W, H, c);
  if (branded && style === 'solid') drawBrand(ctx, look, c, full);
  if (e) drawScene(ctx, e, t, c, out);
  if (branded && style !== 'solid') drawBrand(ctx, look, c, full);
  setFont(null);
}

// Draws one block, in its own font if it has one.
function drawVisual(ctx, v, box, t, e, c) {
  const family = familyOf(v.font);
  if (!family) { DRAW[v.type](ctx, v, box, t, e, c); return; }
  const before = setFont(family);
  DRAW[v.type](ctx, v, box, t, e, { ...c, family });
  setFont(before);
}

function drawScene(ctx, e, t, c, out) {
  const { heading, visual } = e.scene;
  ctx.save();
  ctx.translate(0, -70 * out);
  layer(ctx, 1 - out, () => {
    let top = TOP;
    if (heading && visual.type !== 'title') {
      top += drawHeading(ctx, heading, t, c);
    }
    const box = { x: X, y: top, w: CW, h: BOTTOM - top };
    drawVisual(ctx, visual, box, t, e, c);
    drawCaption(ctx, e, t, c);
  });
  ctx.restore();
}

// The logo and the name of a company or a page. They stay during changes. The
// normal style is in the free space above or below the scene, or behind the
// scene in the center, so that texts stay readable. A watermark is
// drawn over the scene, so it is also seen on pictures.
function drawBrand(ctx, look, c, full) {
  const { style, side, align, fills, alpha } = brandOf(look);
  const low = side === 'bottom';
  // The number in a series is at the top, on the other side of the brand.
  const text = seriesText(look?.series);
  let taken = 0;
  if (text) {
    const { family } = resolveLook(look);
    const l = layout(text, { size: wide ? 28 : 34, weight: 700, maxWidth: CW * 0.5, family });
    const line = { ...l, lines: l.lines.slice(0, 1) };
    const [w, h] = [l.lines[0].width + 40, (wide ? 28 : 34) * 1.62];
    const x = side === 'top' && !fills && align === 'right' ? X : X + CW - w;
    const y = (wide ? 38 : TOP - 50) - h / 2;
    ctx.fillStyle = c.accent;
    round(ctx, x, y, w, h, (h / 2) * Math.min(1, c.radius));
    ctx.fill();
    drawText(ctx, line, x + 20, y + (h - l.lineHeight) / 2, { color: c.onAccent });
    if (side === 'top' && !fills) taken = (w + 24) * (align === 'center' ? 2 : 1);
  }
  const mark = brandMark(look, c, wide ? (low ? 34 : 48) : 76, wide ? (low ? 26 : 30) : 38, style === 'solid' ? c.dim : c.text, Math.min(CW * 0.8, CW - taken));
  if (!mark) return;
  layer(ctx, alpha / 100, () => {
    if (style !== 'solid') Object.assign(ctx, { shadowColor: c.bg, shadowBlur: 3, shadowOffsetX: 2, shadowOffsetY: 2 }); // a sharp edge, seen on a photo of any color
    if (!fills) {
      const middle = side === 'middle' ? H / 2 : low ? (wide ? 1057 : CAPTION.y + CAPTION.h + 52) : wide ? 38 : TOP - 50;
      const x = X + (CW - mark.w) * { left: 0, center: 0.5, right: 1 }[align];
      if (side !== 'top' && full && style === 'solid') { // the picture is not shaded there
        ctx.fillStyle = c.panel;
        round(ctx, x - 16, middle - mark.h / 2 - 6, mark.w + 32, mark.h + 12, 12 * c.radius);
        ctx.fill();
      }
      mark.draw(ctx, x, middle);
      return;
    }
    ctx.translate(W / 2, H / 2);
    if (style === 'large') {
      const k = Math.min((W * 0.72) / mark.w, (H * 0.34) / mark.h);
      ctx.scale(k, k);
      mark.draw(ctx, -mark.w / 2, 0);
      return;
    }
    ctx.rotate(-0.4);
    const [dx, dy] = [mark.w + 150, 230];
    const far = Math.hypot(W, H) / 2;
    const rows = Math.ceil(far / dy);
    const columns = Math.ceil(far / dx) + 1;
    for (let r = -rows; r <= rows; r++) {
      for (let q = -columns; q <= columns; q++) mark.draw(ctx, (q + (r % 2 ? 0.5 : 0)) * dx - mark.w / 2, r * dy);
    }
  });
}

// The logo with the name beside it, or null. `tall` is the height of the logo.
function brandMark(look, c, tall, size, color, room) {
  const logo = look?.logo && bitmapOf(look.logo.clip);
  const name = look?.brand;
  const { family } = resolveLook(look); // the same in every scene
  if (!logo && !name) return null;
  const k = logo ? Math.min(tall / logo.height, (name ? 220 : 380) / logo.width) : 0;
  const [w, h] = logo ? [logo.width * k, logo.height * k] : [0, 0];
  const left = logo && name ? w + 18 : w;
  const l = name && fit(name, { max: size, min: 20, weight: 700, maxWidth: room - left, maxLines: 1, family });
  const line = l && { ...l, lines: l.lines.slice(0, 1) };
  return {
    w: left + (line ? line.lines[0].width : 0),
    h: Math.max(h, line ? l.lineHeight : 0),
    draw(to, x, middle) {
      to.imageSmoothingQuality = 'high';
      if (logo) to.drawImage(logo, x, middle - h / 2, w, h);
      if (line) drawText(to, line, x + left, middle - l.lineHeight / 2, { color, bold: c.accent, c });
    },
  };
}

// A line drawn by hand, from the left. `p` goes from 0 to 1.
function handLine(ctx, x, y, w, p, color) {
  if (p <= 0) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let q = 0; q <= w * p; q += 6) {
    const at = y + Math.sin(q * 0.021) * 4 + Math.sin(q * 0.057 + 1) * 2.4 - (q / w) * 8;
    if (q) ctx.lineTo(x + q, at); else ctx.moveTo(x, at);
  }
  ctx.stroke();
}

// Draws the scene heading in the chosen style and returns the height it used.
function drawHeading(ctx, text, t, c) {
  const p = since(t, 0);
  const pad = c.heading === 'block' ? 28 : 0;
  const mark = c.heading === 'prompt' ? 62 : 0;
  const l = fit(text, { max: c.pen ? 82 : 66, min: 40, weight: 700, maxWidth: CW - pad * 2 - mark, maxLines: 3, family: c.family });
  if (c.pen) {
    const time = writingTime(l) * 0.7;
    drawWritten(ctx, l, X, TOP, { color: c.text, bold: c.accent, chip: c.panel, c }, t / time);
    handLine(ctx, X, TOP + l.height + 14, Math.min(CW, l.width + 30), smooth((t - time) / 0.35), c.accent);
    return l.height + 74;
  }
  layer(ctx, p, () => {
    const y = TOP + 26 * (1 - p);
    if (pad) {
      ctx.fillStyle = c.accent;
      ctx.fillRect(X, y - 12, (l.width + pad * 2) * p, l.height + 24);
      drawText(ctx, l, X + pad, y, { color: c.onAccent });
      return;
    }
    if (mark) {
      ctx.font = `600 ${l.size}px ${c.family}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = c.accent;
      ctx.fillText('>', X, y + l.lineHeight / 2 + l.size * 0.34);
      cursor(ctx, l, X + mark, y, t, c);
    }
    if (c.heading === 'bar') {
      ctx.fillStyle = c.accent;
      round(ctx, X, y + l.height + 12, 120 * p, 12, 6);
      ctx.fill();
    }
    drawText(ctx, l, X + mark, y, { color: c.text, bold: c.accent, chip: c.panel, c });
  });
  return l.height + (c.heading === 'bar' ? 74 : 50);
}

// A blinking block after the last word.
function cursor(ctx, l, x, y, t, c) {
  if (t % 1 > 0.55) return;
  const w = l.size * 0.5;
  const at = Math.min(x + l.lines.at(-1).width + 14, W - w - 20);
  ctx.fillStyle = c.accent;
  ctx.fillRect(at, y + (l.lines.length - 0.5) * l.lineHeight - l.size * 0.5, w, l.size);
}

function layer(ctx, alpha, fn) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  fn();
  ctx.restore();
}

function drawCaption(ctx, e, t, c) {
  const cap = e.captions.findLast((k) => t >= k.at);
  if (!cap || t > e.captionsEnd) return;
  const l = fit(cap.text, { ...CAP, max: CAP.size, min: 30, maxWidth: CW - 60 });
  const w = l.width + 60;
  const h = l.height + 28;
  const y = CAPTION.y + (CAPTION.h - h) / 2;
  layer(ctx, since(t, cap.at, 0.18), () => {
    ctx.fillStyle = c.panel;
    round(ctx, (W - w) / 2, y, w, h, 18 * c.radius);
    ctx.fill();
    const o = { color: c.text, bold: c.accent, c, align: 'center', maxWidth: CW - 60 };
    if (spoken && cap.pace) drawSpoken(ctx, l, X + 30, y + 14, o, cap.pace, t - cap.at);
    else drawText(ctx, l, X + 30, y + 14, o);
  });
}

function round(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function outline(ctx, color, c) {
  if (!c.stroke) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * c.stroke;
  ctx.stroke();
}

// Index of the latest step that has started, or -1.
const active = (e, t) => e.cues.findLastIndex((q) => t >= q);

const leadingIcon = (s) => { const [first, more] = runs(s); return more && first.style === 'icon' ? first.text : null; };

// Code sizes: the largest, the smallest, and the largest that scrolls.
const CODE = { max: 60, min: 42, scroll: 48 };

// Code without steps scrolls evenly between these times of its scene.
const codeSpan = (e) => {
  const ahead = e.ahead ?? 0; // the first scene is drawn ahead of its time
  const dur = e.dur - ahead;
  const from = Math.min(1.8, dur * 0.25);
  return [ahead + from, ahead + dur - Math.min(1.5, dur * 0.25)];
};

// How far code that is too tall has scrolled up at `t`. `span` gives the place
// of a step, or is null without steps.
function codeScroll(e, t, span, full, view) {
  const most = full - view;
  if (!span) {
    if (e.cover) return 0;
    const [from, to] = codeSpan(e);
    return most * clamp((t - from) / (to - from));
  }
  const goal = (s, at) => {
    if (s < 0) return 0;
    const [top, height] = span(s);
    if (height <= view) return clamp(top + height / 2 - view / 2, 0, most);
    // A step taller than the screen scrolls by itself.
    const start = e.cues[s] + 1;
    const end = Math.min(e.cues[s + 1] ?? Infinity, e.dur - 0.5) - 0.5; // a step still to come has no time
    return lerp(top, top + height - view, clamp((at - start) / Math.max(0.1, end - start)));
  };
  const s = active(e, t);
  if (s < 0) return 0;
  return lerp(goal(s - 1, e.cues[s]), goal(s, t), smooth((t - e.cues[s]) / 0.6));
}

// A moment of a code scene when line `n`, counted from 0, is on the screen.
export function codeTime(e, n) {
  const { lines, groups } = e.scene.visual;
  if (!groups.length) {
    const [from, to] = codeSpan(e);
    return lerp(from, to, clamp(n / Math.max(1, lines.length - 1)));
  }
  const away = groups.map(([a, b]) => Math.max(a - n - 1, n + 1 - b, 0));
  const s = away.indexOf(Math.min(...away));
  return Math.min(e.cues[s] + 0.7, (e.cues[s + 1] ?? e.dur) - 0.05);
}

// The room a part of a group gets: 6 is the whole screen.
function room(v) {
  if (v.type === 'motion' || v.type === 'array' || v.type === 'picture') return 3;
  if (v.type === 'dialogue') return wide ? 3 : 4;
  if (v.type === 'flow' || v.type === 'sequence') return !wide && v.edges.length > 2 ? 4 : 3;
  if (v.type in DRAW_BUSINESS) return (v.items?.length > 3 || v.sides?.length > 3 || ['pricing', 'cycle', 'announce', 'event', 'product', 'poll', 'quiz', 'comment', 'chat', 'follow', 'recap', 'ask', 'slider', 'challenge', 'blank', 'spin', 'tier', 'word', 'mistake', 'match', 'league', 'lineup', 'fixtures'].includes(v.type)) && !wide ? 4 : 3;
  if (wide) return 3; // a narrow column is hard to read
  if (v.type === 'code') return v.lines.length > 4 ? 3 : 2;
  if (v.type === 'bullets') return v.items.length > 3 ? 3 : 2;
  if (v.type === 'table') return v.rows.length > 2 ? 3 : 2;
  return v.type === 'quote' && v.text.length > 80 ? 3 : 2;
}

const DRAW = {
  ...DRAW_BUSINESS,
  picture: drawPicture,
  // Several pictures in one scene, below each other, or side by side in
  // landscape. They appear in turn. When there is no more room, the first ones
  // move out of the way.
  group(ctx, v, box, t, e, c) {
    const GAP = 44;
    const across = wide;
    const view = across ? CW : box.h;
    const rooms = v.parts.map(room);
    const all = rooms.reduce((a, b) => a + b, 0);
    const unit = all <= 7 ? (view - GAP * (rooms.length - 1)) / all : (view - GAP) / 6;
    const slots = [];
    for (const n of rooms) slots.push({ at: slots.length ? slots.at(-1).at + slots.at(-1).size + GAP : 0, size: n * unit });
    const first = partStarts(v);
    const start = first.map((k) => e.cues[k]);
    const now = start.findLastIndex((s) => t >= s);
    if (now < 0) return;
    // Everything so far is centered, or ends at the edge when it is too long.
    const goal = (k) => { const end = slots[k].at + slots[k].size; return end <= view ? (end - view) / 2 : end - view; };
    const move = lerp(goal(Math.max(0, now - 1)), goal(now), smooth((t - start[now]) / 0.6));
    const pans = slots.at(-1).at + slots.at(-1).size > view + 1;

    const whole = { X, CW, wide };
    ctx.save();
    if (pans) {
      ctx.beginPath();
      if (across) ctx.rect(X - 12, 0, CW + 24, H);
      else ctx.rect(0, box.y - 12, W, box.h + 24);
      ctx.clip();
    }
    ctx.translate(across ? -move : 0, across ? 0 : -move);
    v.parts.slice(0, now + 1).forEach((part, i) => {
      const { at, size } = slots[i];
      const seen = Math.min(at + size, move + view) - Math.max(at, move);
      if (seen <= 0) return;
      const area = across ? { x: whole.X + at, y: box.y, w: size, h: box.h } : { x: whole.X, y: box.y + at, w: whole.CW, h: size };
      X = area.x;
      CW = area.w;
      wide = part.type !== 'flow' && area.w > area.h * 1.4;
      // The part has its own clock, which starts when it appears.
      const next = Number.isFinite(start[i + 1]) ? start[i + 1] : e.dur;
      const until = pans || next - start[i] > 3 ? next : e.dur;
      const cues = e.cues.slice(first[i], first[i] + partSteps(part)).map((q) => q - start[i]);
      const own = { ...e, scene: { ...e.scene, visual: part }, cues: startsShown(part) ? cues.slice(1) : cues.slice(0, stepsOf(part)), dur: until - start[i], part: true, ahead: start[i] <= 0.3 ? e.ahead : 0 };
      layer(ctx, clamp((seen / size) * 1.4), () => drawVisual(ctx, part, area, t - start[i], own, c));
    });
    ctx.restore();
    ({ X, CW, wide } = whole);
  },

  title(ctx, v, box, t, e, c) {
    const l = fit(e.scene.heading, { max: 124, min: 60, weight: 700, maxWidth: CW, maxHeight: box.h * 0.8, family: c.family });
    const y = box.y + (box.h - l.height) / 2;
    if (c.pen) {
      const time = Math.min(writingTime(l) + 0.4, e.dur * 0.6); // the first scene starts with a part of it
      drawWritten(ctx, l, X, y, { color: c.text, bold: c.accent, chip: c.panel, c }, t / time);
      handLine(ctx, X, y + l.height + 36, Math.min(CW, l.lines.at(-1).width + 40), smooth((t - time) / 0.4), c.accent);
      return;
    }
    l.lines.forEach((line, i) => {
      const p = since(t, 0.05 + i * 0.12, 0.6);
      layer(ctx, p, () => drawText(ctx, { ...l, lines: [line] }, X, y + i * l.lineHeight + 60 * (1 - p), { color: c.text, bold: c.accent, chip: c.panel, c }));
    });
    if (c.heading === 'prompt') {
      if (t > 0.5) cursor(ctx, l, X, y, t, c);
      return;
    }
    const block = c.heading === 'block';
    ctx.fillStyle = c.accent;
    round(ctx, X, y + l.height + 40, (block ? CW : 260) * since(t, 0.35, 0.7), block ? 40 : 14, c.heading === 'bar' ? 7 : 0);
    ctx.fill();
  },

  talk(ctx, v, box, t, e, c) {
    const chunks = talkChunks(e.scene);
    if (!chunks.length) return;
    const i = active(e, t) + 1;
    const at = i ? e.cues[i - 1] : 0;
    const l = fit(chunks[Math.min(i, chunks.length - 1)], { max: TALK.size, min: 44, weight: TALK.weight, maxWidth: CW, maxHeight: box.h });
    const p = since(t, at, 0.4);
    const o = { color: c.text, bold: c.accent, chip: c.panel, c };
    const y = box.y + (box.h - l.height) / 2 + 40 * (1 - p);
    const pace = spoken && !e.cover && e.pace?.[Math.min(i, chunks.length - 1)];
    if (c.pen && !pace) {
      const time = Math.min(writingTime(l), ((e.cues[i] ?? e.dur - 0.4) - at) * 0.8);
      drawWritten(ctx, l, X, box.y + (box.h - l.height) / 2, o, (t - at) / Math.max(0.2, time));
      return;
    }
    // The voice starts a moment after the scene.
    layer(ctx, p, () => (pace ? drawSpoken(ctx, l, X, y, o, pace, t - (i ? at : 0.25 + (e.ahead ?? 0))) : drawText(ctx, l, X, y, o)));
  },

  quote(ctx, v, box, t, e, c) {
    const l = fit(v.text, { max: 84, min: 42, weight: 600, maxWidth: CW - 60, maxHeight: box.h - 40 });
    const y = box.y + (box.h - l.height) / 2;
    if (c.pen) {
      const o = { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: CW };
      const time = Math.min(writingTime(l) + 0.3, e.dur * 0.6);
      drawWritten(ctx, l, X, y, o, (t - 0.1) / time);
      const w = Math.min(CW, l.width * 0.7);
      handLine(ctx, X + (CW - w) / 2, y + l.height + 34, w, smooth((t - 0.1 - time) / 0.4), c.accent);
      return;
    }
    ctx.fillStyle = c.accent;
    ctx.fillRect(X, y, 12, l.height * since(t, 0, 0.6));
    l.lines.forEach((line, i) => {
      const p = since(t, 0.15 + i * 0.1);
      layer(ctx, p, () => drawText(ctx, { ...l, lines: [line] }, X + 60 + 30 * (1 - p), y + i * l.lineHeight, { color: c.text, bold: c.accent, chip: c.panel, c }));
    });
  },

  bullets(ctx, v, box, t, e, c) {
    // "- :check: text" uses the icon as the bullet.
    const icons = v.items.map((s) => (v.ordered ? null : leadingIcon(s)));
    const indent = 84;
    let size = 60;
    let ls, gap, total;
    do {
      ls = v.items.map((s) => layout(leadingIcon(s) && !v.ordered ? s.slice(s.indexOf(':', 1) + 1).trim() : s, { size, weight: 600, maxWidth: CW - indent }));
      gap = size * 0.75;
      total = ls.reduce((a, l) => a + l.height, 0) + gap * (ls.length - 1);
      size -= 2;
    } while (total > box.h && size >= 30);
    let y = box.y + (box.h - total) / 2;
    const now = active(e, t);
    ls.forEach((l, i) => {
      const p = since(t, e.cues[i]);
      const faded = now > i ? 1 - 0.45 * since(t, e.cues[i + 1]) : 1;
      layer(ctx, p * faded, () => {
        const mid = y + l.lineHeight / 2;
        const x = X - 40 * (1 - p);
        if (v.ordered) {
          ctx.font = `700 ${l.size}px ${baseFont()}`;
          ctx.fillStyle = c.accent;
          ctx.textAlign = 'left';
          ctx.fillText(String(v.from + i), x, mid + l.size * 0.34);
        } else if (icons[i]) {
          drawIcon(ctx, icons[i], x - 4, mid - l.size * 0.55, l.size * 1.1, c.accent);
        } else if (c.pen) {
          handLine(ctx, x, mid + 6, 40, p, c.accent);
        } else {
          ctx.fillStyle = c.accent;
          ctx.fillRect(x, mid - 13, 26, 26);
        }
        const o = { color: c.text, bold: c.accent, chip: c.panel, c };
        const time = Math.min(writingTime(l), ((e.cues[i + 1] ?? e.dur) - e.cues[i]) * 0.8);
        drawWritten(ctx, l, x + indent, y, o, c.pen ? (t - e.cues[i]) / Math.max(0.2, time) : 1);
      });
      y += l.height + gap;
    });
  },

  code(ctx, v, box, t, e, c) {
    const pad = 24;
    const tall = /[\u1000-\u109f]/.test(v.lines.join('')) ? 1.75 : 1.5;
    const view = box.h - pad * 2;
    const digits = '0'.repeat(String(v.lines.length).length);
    const at = (size) => {
      const font = `400 ${size}px ${MONO}`;
      const gutter = measure(digits, font) + 28;
      const rows = v.lines.flatMap((line, n) => wrapCode(highlight(line, v.lang), font, CW - pad * 2 - gutter).map((parts, k) => ({ n, parts, first: k === 0 })));
      return { size, gutter, rows, lh: size * tall };
    };
    // As large as the lines allow, then smaller if all of it fits on the screen
    // that way. Longer code stays large and scrolls.
    // A size that the user chose, for this block or for the video, is kept as it is.
    const chosen = v.size ?? codeSize;
    let l = at(chosen || CODE.max);
    if (!chosen) {
      while (l.rows.length > v.lines.length && l.size > CODE.min) l = at(l.size - 2);
      const large = l;
      while (l.rows.length * l.lh > view && l.size > CODE.min) l = at(l.size - 2);
      if (l.rows.length * l.lh > view) l = large.size > CODE.scroll ? at(CODE.scroll) : large;
    }
    const { size, gutter, rows, lh } = l;

    const full = rows.length * lh;
    const h = Math.min(full, view) + pad * 2;
    const y = box.y + (box.h - h) / 2;
    const intro = since(t, 0.05);
    const step = active(e, t);
    const lit = (n, s) => s < 0 || (n + 1 >= v.groups[s][0] && n + 1 <= v.groups[s][1]);
    // The rows of a step: [top, height], from the top of the code.
    const span = (s) => {
      const a = rows.findIndex((r) => lit(r.n, s));
      const b = rows.findLastIndex((r) => lit(r.n, s));
      return [a * lh, (b - a + 1) * lh];
    };
    const scroll = full > view ? codeScroll(e, t, v.groups.length ? span : null, full, view) : 0;
    const top = y + pad - scroll;
    layer(ctx, intro, () => {
      ctx.fillStyle = c.panel;
      round(ctx, X, y, CW, h, 24 * c.radius);
      ctx.fill();
      if (full > view) ctx.clip();
      rows.forEach((r, i) => {
        const tone = v.good?.includes(r.n + 1) ? c.tones.green : v.bad?.includes(r.n + 1) ? c.tones.red : null;
        if (!tone) return;
        layer(ctx, 0.2, () => { ctx.fillStyle = tone; ctx.fillRect(X, top + i * lh, CW, lh + 0.5); });
      });
      if (step >= 0) {
        // The highlight slides from the previous focus to the new one.
        const p = since(t, e.cues[step]);
        const to = span(step);
        const from = step ? span(step - 1) : to;
        ctx.save();
        ctx.globalAlpha *= 0.17 * (step ? 1 : p);
        ctx.fillStyle = c.accent;
        ctx.fillRect(X, top + lerp(from[0], to[0], p), CW, lerp(from[1], to[1], p));
        ctx.restore();
        ctx.fillStyle = c.accent;
        ctx.fillRect(X, top + lerp(from[0], to[0], p), 8, lerp(from[1], to[1], p) * (step ? 1 : p));
      }
      ctx.font = `400 ${size}px ${MONO}`;
      ctx.textBaseline = 'alphabetic';
      rows.forEach((r, i) => {
        const p = since(t, 0.2 + Math.min(i * 0.07, 1.2), 0.35);
        const f = step < 0 ? 1 : lerp(lit(r.n, step - 1) ? 1 : 0.38, lit(r.n, step) ? 1 : 0.38, since(t, e.cues[step]));
        // Lines fade at the edges that the code scrolls through.
        const seen = i * lh - scroll;
        const edge = full > view ? clamp(Math.min(seen + lh, view - seen) / lh) : 1;
        layer(ctx, p * f * edge, () => {
          const base = top + i * lh + lh / 2 + size * 0.34;
          const mark = v.good?.includes(r.n + 1) ? 'check' : v.bad?.includes(r.n + 1) ? 'x' : null;
          if (r.first && mark) {
            drawIcon(ctx, mark, X + pad + gutter - 28 - size, base - size * 0.84, size, mark === 'x' ? c.tones.red : c.tones.green);
          } else if (r.first) {
            ctx.textAlign = 'right';
            ctx.fillStyle = c.code.com;
            ctx.fillText(String(r.n + 1), X + pad + gutter - 28, base);
          }
          ctx.textAlign = 'left';
          let x = X + pad + gutter + 24 * (1 - p);
          for (const [kind, s] of r.parts) {
            ctx.fillStyle = c.code[kind] ?? c.text;
            ctx.fillText(s, x, base);
            x += ctx.measureText(s).width;
          }
        });
      });
    });
  },

  table(ctx, v, box, t, e, c) {
    const cols = Math.max(v.head.length, ...v.rows.map((r) => r.length));
    const cw = CW / cols;
    const pad = 22;
    let size = 46;
    let rows, hs, total;
    do {
      rows = [v.head, ...v.rows].map((r, i) => Array.from({ length: cols }, (_, k) => layout(r[k] ?? '', { size, weight: i ? 400 : 700, maxWidth: cw - pad * 2 })));
      hs = rows.map((r) => Math.max(...r.map((l) => l.height), size) + pad * 1.6);
      total = hs.reduce((a, b) => a + b, 0);
      size -= 2;
    } while (total > box.h && size >= 22);
    let y = box.y + (box.h - total) / 2;
    const now = active(e, t);
    rows.forEach((r, i) => {
      const p = i ? since(t, e.cues[i - 1]) : since(t, 0.05);
      layer(ctx, p, () => {
        const dy = 24 * (1 - p);
        if (!i || i - 1 === now) {
          ctx.save();
          if (i) ctx.globalAlpha *= 0.17;
          ctx.fillStyle = c.accent;
          ctx.fillRect(X, y + dy, CW, hs[i]);
          ctx.restore();
        }
        ctx.fillStyle = c.line;
        ctx.fillRect(X, y + dy + hs[i] - 3, CW, 3);
        r.forEach((l, k) => drawText(ctx, l, X + k * cw + pad, y + dy + (hs[i] - l.height) / 2, {
          color: i ? c.text : c.onAccent, bold: i ? c.accent : c.onAccent, chip: i ? c.panel : null, c: i ? c : null,
        }));
      });
      y += hs[i];
    });
  },

  array(ctx, v, box, t, e, c) {
    const s = active(e, t) + 1;
    const cur = v.states[s];
    const prev = v.states[s - 1];
    const p = prev ? smooth((t - e.cues[s - 1]) / 0.6) : 1;
    const most = Math.max(...v.states.map((k) => k.cells.length));
    const gap = most > 7 ? 10 : 16;
    const cell = Math.min(150, (CW - gap * (most - 1)) / most);
    const xs = (st) => {
      const w = st.cells.length * cell + (st.cells.length - 1) * gap;
      return st.cells.map((_, i) => X + (CW - w) / 2 + i * (cell + gap));
    };
    const note = cur.note ? fit(cur.note, { max: 54, min: 34, weight: 600, maxWidth: CW, maxHeight: Math.min(340, Math.max(70, box.h - cell - 130)) }) : null;
    const y = box.y + (box.h - cell - Math.min(380, Math.max(0, box.h - cell))) / 2; // a group gives it less room
    const to = xs(cur);
    const from = prev ? xs(prev) : [];
    const longest = Math.max(...v.states.flatMap((k) => k.cells.map((q) => measure(q.value, `600 100px ${MONO}`))));
    const size = Math.min(cell * 0.46, ((cell - 16) / longest) * 100);

    prev?.cells.forEach((k, i) => {
      if (cur.cells.some((q) => q.key === k.key)) return;
      layer(ctx, 1 - p, () => {
        ctx.fillStyle = k.on ? c.accent : c.panel;
        round(ctx, from[i], y - 120 * p, cell, cell, 16 * c.radius);
        ctx.fill();
        ctx.font = `600 ${size}px ${MONO}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = k.on ? c.onAccent : c.text;
        ctx.fillText(k.value, from[i] + cell / 2, y - 120 * p + cell / 2 + size * 0.35);
      });
    });
    cur.cells.forEach((k, i) => {
      const was = prev ? prev.cells.findIndex((q) => q.key === k.key) : -1;
      const moved = was >= 0 && Math.abs(from[was] - to[i]) > 1;
      const x = was >= 0 ? lerp(from[was], to[i], p) : to[i];
      const arc = moved && was !== i ? Math.sin(p * Math.PI) * cell * 0.75 * (was < i ? -1 : 1) : 0;
      const born = prev ? (was >= 0 ? 1 : p) : since(t, 0.1 + i * 0.06);
      const heat = lerp(was >= 0 && prev.cells[was].on ? 1 : 0, k.on ? 1 : 0, prev ? p : born);
      layer(ctx, born, () => {
        ctx.fillStyle = c.panel;
        round(ctx, x, y + arc, cell, cell, 16 * c.radius);
        ctx.fill();
        outline(ctx, c.line, c);
        layer(ctx, heat, () => {
          ctx.fillStyle = c.accent;
          round(ctx, x - 1.5, y + arc - 1.5, cell + 3, cell + 3, 17 * c.radius);
          ctx.fill();
        });
        ctx.font = `600 ${size}px ${MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = heat > 0.5 ? c.onAccent : c.text;
        ctx.fillText(k.value, x + cell / 2, y + arc + cell / 2 + size * 0.35);
      });
    });
    layer(ctx, since(t, 0.3), () => {
      ctx.font = `400 ${Math.min(32, cell * 0.3)}px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = c.dim;
      to.forEach((x, i) => ctx.fillText(String(i), x + cell / 2, y + cell + 52));
    });
    if (note) {
      layer(ctx, prev ? since(t, e.cues[s - 1] + 0.15) : since(t, 0.4), () =>
        drawText(ctx, note, X, y + cell + 130, { color: c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: CW }));
    }
  },

  motion(ctx, v, box, t, e, c) {
    const n = v.items.length;
    if (!n) return;
    const links = v.links ?? [];
    const joined = links.length > 0; // arrows need room between the drawings
    const flat = wide || (joined && CW > box.h * 1.1);
    const cols = flat ? (n > 4 ? 3 : n) : n > 2 ? 2 : 1;
    const rows = Math.ceil(n / cols);
    // An arrow between two drawings of a row that are not neighbours runs above the row.
    const jumps = ({ from, to }) => Math.floor(from / cols) === Math.floor(to / cols) && Math.abs(from - to) > 1;
    const over = links.some(jumps) ? 90 : 0;
    const gap = joined ? 130 : 36;
    const down = joined ? 100 + over : 36;
    const cw = (CW - gap * (cols - 1)) / cols;
    const ch = Math.min(820, (box.h - over - down * (rows - 1)) / rows);
    const labels = v.items.map((m) => m.label && fit(m.label, { max: n > 2 ? 46 : 58, min: 26, weight: 600, maxWidth: cw, maxHeight: ch * 0.32 }));
    const space = Math.max(0, ...labels.map((l) => (l ? l.height + 22 : 0)));
    const size = Math.min(cw - 20, ch - space, 640);
    const cell = size + space;
    const top = box.y + (box.h + over - cell * rows - down * (rows - 1)) / 2;
    const now = active(e, t);
    const places = v.items.map((_, i) => {
      const row = Math.floor(i / cols);
      const inRow = row === rows - 1 ? n - cols * row : cols; // a last row with fewer is centered
      // With arrows every second row runs back, so the next drawing is always near.
      const x = joined ? X + (row % 2 ? cols - 1 - (i % cols) : i % cols) * (cw + gap)
        : X + (CW - inRow * cw - (inRow - 1) * gap) / 2 + (i % cols) * (cw + gap);
      return { x, y: top + row * (cell + down) };
    });
    // Where the line between two drawings leaves the first one.
    const edge = (i, k) => {
      const mid = (q) => [places[q].x + cw / 2, places[q].y + size / 2];
      const [x, y] = mid(i);
      const [dx, dy] = mid(k).map((q, a) => q - [x, y][a]);
      const w = size / 2 + 14;
      const h = dy > 0 && labels[i] ? size / 2 + 22 + labels[i].height + 10 : size / 2 + 14;
      const f = Math.min(dx ? w / Math.abs(dx) : Infinity, dy ? h / Math.abs(dy) : Infinity, 0.45);
      return [x + dx * f, y + dy * f];
    };
    links.forEach(({ from, to, dashed, both, color: own }, i) => {
      const at = e.cues[Math.max(from, to)];
      const p = smooth((t - at) / 0.5);
      if (p <= 0) return;
      let pts = [edge(from, to), edge(to, from)];
      if (jumps(links[i])) {
        const back = to < from ? 1 : 0; // an answer has its own lane
        const lane = places[from].y - 40 - back * 34;
        const [a, b] = [from, to].map((q) => places[q].x + cw / 2 + (back ? 26 : -26));
        pts = [[a, places[from].y - 10], [a, lane], [b, lane], [b, places[to].y - 10]];
      // An answer runs beside the question.
      } else if (links.some((l, k) => k !== i && l.from === to && l.to === from)) {
        const long = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) || 1;
        const [sx, sy] = [-(pts[1][1] - pts[0][1]) / long * 26, (pts[1][0] - pts[0][0]) / long * 26];
        pts.forEach((q) => { q[0] += sx; q[1] += sy; });
      }
      const color = own ? toneIn(c, own) : Math.max(from, to) === now ? c.accent : c.line;
      drawPath(ctx, pts, p, color, dashed);
      if (both) drawPath(ctx, [...pts].reverse(), p, color, dashed);
      // The dot shows the direction, and goes back when there are two.
      const run = t - at - 0.6;
      pulse(ctx, both && Math.floor(run / 1.3) % 2 ? [...pts].reverse() : pts, run, c.hot);
    });
    v.items.forEach((m, i) => {
      const { x, y } = places[i];
      const born = e.cues[i] + (links.some((l) => Math.max(l.from, l.to) === i) ? 0.3 : 0); // the arrow comes first
      const p = since(t, born, 0.5);
      layer(ctx, p, () => {
        drawMotion(ctx, m.name, x + cw / 2, y + size / 2 + 40 * (1 - p), size * lerp(0.8, 1, p), playTime(m, t - born, e.dur - born), c, c.family, m);
        if (labels[i]) drawText(ctx, labels[i], x, y + size + 22, { color: i === now && n > 1 ? c.accent : c.text, bold: c.accent, chip: c.panel, c, align: 'center', maxWidth: cw });
      });
    });
  },

  dialogue(ctx, v, box, t, e, c) {
    const n = v.cast.length;
    if (!n) return;
    const slot = CW / n;
    const size = Math.min(500, slot * 1.1, box.h * (wide ? 0.46 : 0.55));
    const names = v.cast.map((s) => fit(s.name, { max: 44, min: 24, weight: 700, maxWidth: slot - 20, maxLines: 1 }));
    const foot = Math.max(...names.map((l) => l.height)) + 24;
    const pad = 36;
    const tail = 46;
    const room = box.h - size - foot - tail - pad * 2 - 20;
    const bubbles = v.said.map((s) => fit(s.text, { max: 66, min: 32, weight: 600, maxWidth: CW - pad * 2, maxHeight: room }));
    const tallest = Math.max(0, ...bubbles.map((l) => l.height)) + pad * 2;
    // The bubble, the people and their names are centered together.
    const headY = box.y + (box.h - tallest - tail - size - foot) / 2 + tallest + tail;
    const now = active(e, t);
    const line = v.said[now];
    // A line lasts until the next one starts, minus the pause between them.
    const next = e.cues[now + 1];
    const end = Number.isFinite(next) ? next - 0.3 : e.dur - 0.5;
    v.cast.forEach((s, i) => {
      const mine = line?.who === i && !e.coming; // a faint line to come does not move its speaker
      const last = v.said.slice(0, now + 1).findLast((l) => l.who === i);
      const act = { mood: FEELINGS[last?.feeling ?? 'calm'], talking: mine && t < end };
      const p = since(t, 0.1 + i * 0.12);
      const grow = mine ? since(t, e.cues[now], 0.3) : 0;
      const x = X + slot * (i + 0.5);
      layer(ctx, p, () => {
        const big = size * (1 + 0.06 * grow);
        const y = headY + size - big / 2 + 40 * (1 - p);
        // One action turns into the next one when its line starts.
        const deeds = (v.deeds ?? []).filter((d) => d.who === i).map((d) => ({ ...d, at: d.step < 0 ? -1 : e.cues[d.step] })).filter((d) => d.at <= t);
        const doing = deeds.at(-1);
        const change = doing ? since(t, doing.at, 0.35) : 1;
        const draw = (d) => drawSpeaker(ctx, s, x, y, big, d?.deed ? t - Math.max(0, d.at) : t + i * 0.9, c, c.family,
          d?.deed ? { ...act, deed: d.deed, mood: last && last.feeling !== 'calm' ? act.mood : undefined } : act);
        if (change < 1) layer(ctx, 1 - change, () => draw(deeds.at(-2)));
        layer(ctx, change, () => draw(doing));
        drawText(ctx, names[i], x - slot / 2, headY + size + 20, { color: mine ? c.accent : c.text, align: 'center', maxWidth: slot });
      });
    });
    if (!line) return;
    const l = bubbles[now];
    const p = since(t, e.cues[now], 0.28);
    const x = X + slot * (line.who + 0.5);
    const w = Math.max(150, l.width + pad * 2);
    const h = l.height + pad * 2;
    const left = clamp(x - w / 2, X, X + CW - w);
    const top = headY - tail - h;
    const r = Math.min(40 * Math.max(0.3, c.radius), h / 2, 48);
    const tip = clamp(x, left + r + 26, left + w - r - 26);
    layer(ctx, p, () => {
      const s = lerp(0.7, 1, p); // grows out of the speaker
      ctx.translate(x * (1 - s), headY * (1 - s));
      ctx.scale(s, s);
      ctx.fillStyle = c.panel;
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(left + r, top);
      ctx.arcTo(left + w, top, left + w, top + h, r);
      ctx.arcTo(left + w, top + h, left, top + h, r);
      ctx.lineTo(tip + 26, top + h);
      ctx.lineTo(x, headY - 4);
      ctx.lineTo(tip - 26, top + h);
      ctx.arcTo(left, top + h, left, top, r);
      ctx.arcTo(left, top, left + w, top, r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawText(ctx, l, left, top + pad, { color: c.text, bold: c.accent, chip: c.bg, c, align: 'center', maxWidth: w });
    });
  },

  flow(ctx, v, box, t, e, c) {
    const g = flowLayout(v, box);
    const now = active(e, t);
    // A box appears with the first arrow that touches it.
    const born = new Map();
    v.edges.forEach((edge, i) => {
      if (!born.has(edge.from)) born.set(edge.from, i ? e.cues[i] : 0.1);
      if (!born.has(edge.to)) born.set(edge.to, e.cues[i] + 0.35);
    });
    v.edges.forEach((edge, i) => {
      const p = smooth((t - e.cues[i] - 0.1) / 0.5);
      if (p <= 0) return;
      const pts = g.paths[i];
      drawPath(ctx, pts, p, edge.color ? toneIn(c, edge.color) : i === now ? c.accent : c.line, edge.dashed, edge.color && i === now ? 9 : 6);
      if (i === now) pulse(ctx, pts, t - e.cues[i] - 0.7, c.hot);
    });
    v.nodes.forEach((n) => {
      const at = born.get(n.id) ?? 0.1;
      const p = since(t, at);
      const b = g.boxes.get(n.id);
      const on = now >= 0 && (v.edges[now].from === n.id || v.edges[now].to === n.id);
      layer(ctx, p, () => nodeBox(ctx, n.label, b, lerp(0.85, 1, p), on, c, n.color));
    });
    v.edges.forEach((edge, i) => {
      if (!edge.label) return;
      layer(ctx, since(t, e.cues[i] + 0.3), () => {
        const s = g.labels[i];
        const l = fit(edge.label, { max: 36, min: wide ? 20 : 26, weight: 600, maxWidth: s.w, maxLines: 2 });
        const x = clamp(s.x - l.width / 2, X, X + CW - l.width);
        // `side` puts it above (-1) or below (1) a level arrow.
        const y = s.y - l.height / 2 + (s.side ?? 0) * (l.height / 2 + 12);
        ctx.fillStyle = c.bg;
        round(ctx, x - 14, y - 2, l.width + 28, l.height + 4, 12 * c.radius);
        ctx.fill();
        drawText(ctx, l, x, y, { color: edge.color ? toneIn(c, edge.color) : i === now ? c.accent : c.dim, c });
      });
    });
  },

  sequence(ctx, v, box, t, e, c) {
    const k = v.nodes.length;
    const col = CW / k;
    const xs = new Map(v.nodes.map((n, i) => [n.id, X + col * (i + 0.5)]));
    const head = wide ? 84 : 110;
    const pitch = Math.min(175, (box.h - head - 50) / v.edges.length);
    const h = head + 50 + pitch * v.edges.length;
    const y = box.y + (box.h - h) / 2;
    const now = active(e, t);
    v.nodes.forEach((n, i) => {
      const p = since(t, 0.05 + i * 0.1);
      const x = xs.get(n.id);
      layer(ctx, p, () => {
        ctx.strokeStyle = c.line;
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 12]);
        ctx.beginPath();
        ctx.moveTo(x, y + head);
        ctx.lineTo(x, y + head + (h - head) * p);
        ctx.stroke();
        ctx.setLineDash([]);
        const on = now >= 0 && (v.edges[now].from === n.id || v.edges[now].to === n.id);
        nodeBox(ctx, n.label, { x: x - Math.min(340, col - 20) / 2, y, w: Math.min(340, col - 20), h: head }, 1, on, c, n.color);
      });
    });
    v.edges.forEach((m, i) => {
      if (t < e.cues[i]) return;
      const a = xs.get(m.from);
      const b = xs.get(m.to);
      const ly = y + head + 50 + pitch * (i + 0.62);
      const color = m.color ? toneIn(c, m.color) : i === now ? c.accent : c.dim;
      const dir = Math.sign(b - a);
      const side = a + 90 > X + CW ? -1 : 1;
      const pts = dir ? [[a + dir * 6, ly], [b - dir * 6, ly]]
        : [[a, ly - 18], [a + side * 80, ly - 18], [a + side * 80, ly + 18], [a + side * 6, ly + 18]];
      drawPath(ctx, pts, smooth((t - e.cues[i]) / 0.5), color, m.dashed, m.color && i === now ? 9 : 6);
      if (i === now) pulse(ctx, pts, t - e.cues[i] - 0.6, c.hot);
      if (!m.label) return;
      const room = Math.max(Math.abs(b - a) - 40, 360);
      const l = fit(m.label, { max: 40, min: 24, weight: 600, maxWidth: room, maxHeight: Math.max(pitch * 0.62, 40) });
      const x = clamp((a + b) / 2 - l.width / 2, X, X + CW - l.width);
      layer(ctx, since(t, e.cues[i] + 0.1), () => {
        const top = ly - (dir ? 10 : 28) - l.height;
        ctx.fillStyle = c.bg;
        ctx.fillRect(x - 10, top, l.width + 20, l.height);
        drawText(ctx, l, x, top, { color, chip: c.panel, c });
      });
    });
  },
};

// A box with its own color gets a frame while it is its turn.
function nodeBox(ctx, label, b, scale, on, c, own) {
  const fill = own && toneIn(c, own);
  ctx.save();
  ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
  ctx.scale(scale, scale);
  if (own && on) {
    ctx.fillStyle = c.text;
    round(ctx, -b.w / 2 - 8, -b.h / 2 - 8, b.w + 16, b.h + 16, 18 * c.radius + (c.radius ? 8 : 0));
    ctx.fill();
  }
  ctx.fillStyle = fill ?? (on ? c.accent : c.panel);
  round(ctx, -b.w / 2, -b.h / 2, b.w, b.h, 18 * c.radius);
  ctx.fill();
  outline(ctx, fill ?? (on ? c.accent : c.line), c);
  // ":dinosaur: Rex" has a large picture beside its name.
  const [, art, name] = /^:([a-z0-9-]+):\s*(.*)$/.exec(label) ?? [];
  const side = art && isPicture(art) ? Math.min(b.h - 14, b.w * 0.4) : 0;
  if (side) label = name;
  const room = b.w - 28 - (side && name ? side + 8 : 0);
  // The boxes of a long landscape flow are narrow. Smaller text keeps words whole.
  const longest = wide ? Math.max(...label.split(/\s+/).map((s) => measure(s, `600 100px ${baseFont()}`))) : 0;
  const max = longest ? clamp(Math.floor(((room - 6) / longest) * 100), 22, 44) : 44;
  const l = fit(label, { max, min: 22, weight: 600, maxWidth: room, maxHeight: b.h - 8 });
  const color = fill ? inkOn(fill) : on ? c.onAccent : c.text;
  const left = side && name ? -(side + 8 + l.width) / 2 : -b.w / 2 + 14;
  if (side) drawIcon(ctx, art, name ? left : -side / 2, -side / 2, side, color);
  if (side && !name) { ctx.restore(); return; }
  drawText(ctx, l, side ? left + side + 8 : left, -l.height / 2, { color, bold: on || fill ? color : c.accent, c: on || fill ? null : c, align: 'center', maxWidth: side ? l.width : b.w - 28 });
  ctx.restore();
}

function along(pts, p) {
  const lens = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let d = lens.reduce((a, b) => a + b, 0) * clamp(p);
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] ? Math.min(1, d / lens[i]) : 1;
      return { i, at: [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)] };
    }
    d -= lens[i];
  }
}

function drawPath(ctx, pts, p, color, dashed, width = 6) {
  if (p <= 0) return;
  const { i, at } = along(pts, p);
  const angle = Math.atan2(at[1] - pts[i][1], at[0] - pts[i][0]);
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  if (dashed) ctx.setLineDash([18, 12]);
  ctx.beginPath();
  ctx.moveTo(...pts[0]);
  for (let k = 1; k <= i; k++) ctx.lineTo(...pts[k]);
  ctx.lineTo(at[0] - Math.cos(angle) * 16, at[1] - Math.sin(angle) * 16);
  ctx.stroke();
  ctx.translate(...at);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-28, -16);
  ctx.lineTo(-28, 16);
  ctx.fill();
  ctx.restore();
}

// A dot travels the current arrow to show the direction of data.
function pulse(ctx, pts, t, color) {
  if (t < 0) return;
  const p = (t % 1.3) / 1.3;
  layer(ctx, Math.sin(p * Math.PI), () => {
    const { at } = along(pts, smooth(p));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(at[0], at[1], 14, 0, Math.PI * 2);
    ctx.fill();
  });
}

const flowCache = new WeakMap();

// Layered layout: from top to bottom, or from left to right in landscape. Loops
// and long jumps run along a lane on the right, or below.
function flowLayout(v, box) {
  const key = `${box.y}|${box.h}|${X}|${CW}|${wide}`;
  const hit = flowCache.get(v);
  if (hit?.key === key) return hit;

  const next = new Map(v.nodes.map((n) => [n.id, []]));
  v.edges.forEach((e, i) => next.get(e.from).push([e.to, i]));
  const back = new Set();
  const state = new Map();
  const order = [];
  const visit = (id) => {
    state.set(id, 1);
    for (const [to, i] of next.get(id)) {
      if (state.get(to) === 1) back.add(i);
      else if (!state.has(to)) visit(to);
    }
    state.set(id, 2);
    order.unshift(id);
  };
  v.nodes.forEach((n) => state.has(n.id) || visit(n.id));

  const rank = new Map(order.map((id) => [id, 0]));
  for (const id of order) {
    for (const [to, i] of next.get(id)) if (!back.has(i)) rank.set(to, Math.max(rank.get(to), rank.get(id) + 1));
  }
  const rows = [];
  v.nodes.forEach((n) => (rows[rank.get(n.id)] ??= []).push(n.id));

  const pairs = new Set(v.edges.map((e) => `${e.from}\n${e.to}`));
  const adjacent = (e) => Math.abs(rank.get(e.to) - rank.get(e.from)) === 1;
  const lanes = v.edges.map((e, i) => i).filter((i) => !adjacent(v.edges[i]));
  if (wide) {
    const result = { key, ...flowAcross(v, box, { rows, rank, pairs, adjacent, lanes }) };
    flowCache.set(v, result);
    return result;
  }
  const area = lanes.length ? CW - 90 - (lanes.length - 1) * 30 : CW;

  const nh = Math.min(140, (box.h / rows.length) * 0.5);
  const pitch = rows.length > 1 ? Math.min(370, (box.h - nh) / (rows.length - 1)) : 0;
  const height = pitch * (rows.length - 1) + nh;
  const y0 = box.y + (box.h - height) / 2;
  const boxes = new Map();
  rows.forEach((row, r) => {
    const gap = 30;
    const w = Math.min(460, (area - gap * (row.length - 1)) / row.length);
    const span = w * row.length + gap * (row.length - 1);
    row.forEach((id, k) => boxes.set(id, { x: X + (area - span) / 2 + k * (w + gap), y: y0 + r * pitch, w, h: nh }));
  });

  const labels = [];
  const paths = v.edges.map((e, i) => {
    const a = boxes.get(e.from);
    const b = boxes.get(e.to);
    if (adjacent(e)) {
      const down = b.y > a.y;
      const twin = pairs.has(`${e.to}\n${e.from}`);
      const off = twin ? (down ? -70 : 70) : 0;
      const p = [[a.x + a.w / 2 + off, down ? a.y + nh + 4 : a.y - 4], [b.x + b.w / 2 + off, down ? b.y - 6 : b.y + nh + 6]];
      const x = (p[0][0] + p[1][0]) / 2;
      labels[i] = twin
        ? { x: x + (down ? -150 : 150), y: (p[0][1] + p[1][1]) / 2, w: 230 }
        : { x, y: (p[0][1] + p[1][1]) / 2 - 6, w: rows[Math.max(rank.get(e.from), rank.get(e.to))].length > 1 ? 260 : 460 };
      return p;
    }
    const lane = X + area + 60 + lanes.indexOf(i) * 30;
    const ya = a.y + nh * 0.5;
    const yb = b.y + nh * (rank.get(e.to) < rank.get(e.from) ? 0.7 : 0.3);
    const mid = Math.min(rank.get(e.from), rank.get(e.to)) + Math.floor(Math.abs(rank.get(e.from) - rank.get(e.to)) / 2);
    labels[i] = { x: lane - 30, y: y0 + mid * pitch + nh + (pitch - nh) / 2, w: 220 };
    if (a === b) return [[a.x + a.w + 4, a.y + nh * 0.3], [lane, a.y + nh * 0.3], [lane, a.y + nh * 0.7], [a.x + a.w + 6, a.y + nh * 0.7]];
    return [[a.x + a.w + 4, ya], [lane, ya], [lane, yb], [b.x + b.w + 6, yb]];
  });
  const result = { key, boxes, paths, labels };
  flowCache.set(v, result);
  return result;
}

function flowAcross(v, box, { rows, rank, pairs, adjacent, lanes }) {
  const area = lanes.length ? box.h - 90 - (lanes.length - 1) * 34 : box.h;
  const n = rows.length;
  const pitch = Math.min(620, CW / (n - 0.44)); // a box takes 56% of it, an arrow the rest
  const nw = Math.min(360, pitch * 0.56);
  const x0 = X + (CW - pitch * (n - 1) - nw) / 2;
  const boxes = new Map();
  rows.forEach((row, r) => {
    const gap = 40;
    const h = Math.min(140, (area - gap * (row.length - 1)) / row.length);
    const step = Math.min(h + 150, (area - h) / Math.max(1, row.length - 1));
    row.forEach((id, k) => boxes.set(id, { x: x0 + r * pitch, y: box.y + (area - step * (row.length - 1) - h) / 2 + k * step, w: nw, h }));
  });
  const bottom = Math.max(...[...boxes.values()].map((b) => b.y + b.h));
  const labels = [];
  const paths = v.edges.map((e, i) => {
    const a = boxes.get(e.from);
    const b = boxes.get(e.to);
    if (adjacent(e)) {
      const right = b.x > a.x;
      const twin = pairs.has(`${e.to}\n${e.from}`);
      const off = twin ? (right ? -1 : 1) * Math.min(26, a.h / 4, b.h / 4) : 0;
      const p = [[right ? a.x + nw + 4 : a.x - 4, a.y + a.h / 2 + off], [right ? b.x - 6 : b.x + nw + 6, b.y + b.h / 2 + off]];
      const level = Math.abs(p[0][1] - p[1][1]) < 8;
      labels[i] = { x: (p[0][0] + p[1][0]) / 2, y: (p[0][1] + p[1][1]) / 2, w: pitch - nw - 24, side: twin ? (right ? -1 : 1) : level ? -1 : 0 };
      return p;
    }
    const k = lanes.indexOf(i);
    const lane = Math.min(box.y + box.h - 20, bottom + 56 + k * 34);
    const xa = a.x + nw * 0.5;
    const xb = b.x + nw * (rank.get(e.to) < rank.get(e.from) ? 0.7 : 0.3);
    if (a === b) {
      labels[i] = { x: xa, y: lane, w: pitch - 30 };
      return [[a.x + nw * 0.3, a.y + a.h + 4], [a.x + nw * 0.3, lane], [a.x + nw * 0.7, lane], [a.x + nw * 0.7, a.y + a.h + 6]];
    }
    labels[i] = { x: (xa + xb) / 2, y: lane, w: Math.max(200, Math.abs(xa - xb) - 80) };
    return [[xa, a.y + a.h + 4], [xa, lane], [xb, lane], [xb, b.y + b.h + 6]];
  });
  return { boxes, paths, labels };
}

const KEYWORDS = new Set(('abstract as async await break case catch class const continue def default del do elif else enum except export extends '
  + 'false final finally fn for from func function go if impl implements import in interface is lambda let match mut new nil None not null or and '
  + 'package pass private protected pub public raise return self static struct super switch this throw True False true try type undefined use var void '
  + 'while with yield int string bool float double char boolean echo then fi done '
  + 'SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX ON JOIN LEFT RIGHT INNER OUTER GROUP BY ORDER LIMIT PRIMARY KEY AND OR NOT NULL AS '
  + 'BEGIN COMMIT ROLLBACK').split(' '));

// Words that are special only in some languages. Elsewhere they are often names.
const MORE_KEYWORDS = Object.entries({
  'go|golang': 'chan defer range select map make error byte', 'php|blade': 'namespace fn match readonly isset empty array foreach endif endforeach',
  'dockerfile|docker': 'FROM RUN COPY ADD WORKDIR EXPOSE CMD ENTRYPOINT ENV ARG USER LABEL VOLUME HEALTHCHECK AS',
  'hcl|tf|terraform': 'resource provider variable output module data locals terraform backend', 'nginx': 'http server location upstream listen server_name proxy_pass root events',
  'sh|bash|shell|zsh': 'sudo set export cd exit docker kubectl helm git terraform systemctl journalctl ssh curl grep',
  'js|jsx|javascript|vue|ts|tsx|typescript': 'of typeof instanceof delete', 'ts|tsx|typescript': 'number readonly keyof enum declare unknown any never satisfies',
}).map(([names, list]) => [new RegExp(`^(${names})$`), new Set(list.split(' '))]);
const MARKUP = /^(html|xml|svg|vue|blade|svelte|jsx|tsx)$/;

export function highlight(line, lang) {
  // The key of a YAML line, as in "- runs-on: ubuntu", and an INI line such as "[Unit]".
  const key = /^(ya?ml)$/.test(lang) ? line.match(/^(\s*(?:- )*)([\w./-]+)(?=:(\s|$))/) : /^(ini|conf|toml)$/.test(lang) ? line.match(/^(\s*)(\[[^\]]+\]|[\w.-]+(?=\s*=))/) : null;
  if (key) return [...(key[1] ? [['', key[1]]] : []), ['kw', key[2]], ...(line.length > key[0].length ? tokens(line.slice(key[0].length), lang) : [])];
  return tokens(line, lang);
}
function tokens(line, lang) {
  const hash = /^(py|python|sh|bash|shell|zsh|ya?ml|rb|ruby|toml|dockerfile|docker|r|elixir|make|makefile|hcl|tf|terraform|nginx|ini|conf|promql)$/.test(lang);
  const comment = lang === 'sql' ? '--.*' : hash ? '#.*' : '\\/\\/.*|\\/\\*.*?(?:\\*\\/|$)';
  const own = MORE_KEYWORDS.filter(([names]) => names.test(lang)).map(([, set]) => set);
  // "<button", "</button" and ">" of a tag, but not "a < b" or Array<string>.
  const tags = MARKUP.test(lang);
  const re = new RegExp(`(${tags ? `<!--.*?(?:-->|$)|\\{\\{--.*?(?:--\\}\\}|$)|${comment}` : comment})|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|(\\b\\d[\\w.]*\\b)|([A-Za-z_$][\\w$]*)(?=(\\s*\\()?)${tags ? '|((?<![\\w)])<[A-Za-z][\\w.-]*|<\\/[A-Za-z][\\w.-]*|<\\/?>|\\/>)' : ''}`, 'g');
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(re)) {
    if (m.index > last) parts.push(['', line.slice(last, m.index)]);
    const word = m[4];
    const key = word && (KEYWORDS.has(word) || (lang === 'sql' && KEYWORDS.has(word.toUpperCase())) || own.some((set) => set.has(word)));
    parts.push([m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'num' : key || m[6] ? 'kw' : m[5] ? 'fn' : '', m[0]]);
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push(['', line.slice(last)]);
  return parts;
}

// Divides one line of code, as [kind, text] parts, into rows of at most `width`.
// It breaks at spaces. A longer piece breaks after its brackets and commas, and
// only a name or word longer than a whole row is cut. So a row does not start
// with a comma or a closing bracket.
export function wrapParts(parts, width, size) {
  const line = parts.map(([, s]) => s).join('');
  // The rest of a long line starts a little further in than the line itself.
  const lead = `${/^\s*/.exec(line)[0]}  `;
  const indent = size(lead) < width / 2 ? lead : '';
  const inner = size(indent);
  const rows = [[]];
  let x = 0;
  let empty = true; // nothing but spaces in this row
  const put = (kind, s) => {
    const last = rows.at(-1).at(-1);
    if (last?.[0] === kind) last[1] += s;
    else rows.at(-1).push([kind, s]);
    x += size(s);
    if (s.trim()) empty = false;
  };
  const wrap = () => { rows.push(indent ? [['', indent]] : []); x = inner; empty = true; };
  const wide = (bits) => bits.reduce((sum, [, s]) => sum + size(s), 0);
  // Puts `bits` in this row or the next one, or says that no row is wide enough.
  const fits = (bits) => {
    const w = wide(bits);
    if (x + w > width) {
      if (empty || inner + w > width) return false;
      wrap();
    }
    bits.forEach(([kind, s]) => put(kind, s));
    return true;
  };

  // Words without spaces, which can have several colors: "add(a," is one.
  const words = [];
  let open = false;
  for (const [kind, s] of parts) {
    for (const bit of s.match(/\s+|\S+/g) ?? []) {
      const space = !bit.trim();
      if (space || !open) words.push([]);
      words.at(-1).push([kind, bit]);
      open = !space;
    }
  }
  for (const word of words) {
    if (!word[0][1].trim()) {
      if (x + size(word[0][1]) <= width) put(...word[0]);
      else if (!empty) wrap();
      continue;
    }
    if (fits(word)) continue;
    // Pieces that end with their brackets and commas: "add(", "first,", "second);".
    const pieces = [[]];
    let ended = false;
    for (const [kind, s] of word) {
      for (const bit of s.match(/[,;()[\]{}]+|[^,;()[\]{}]+/g)) {
        const mark = /^[,;()[\]{}]/.test(bit);
        if (ended && !mark) pieces.push([]);
        pieces.at(-1).push([kind, bit]);
        ended = mark;
      }
    }
    for (const piece of pieces) {
      if (fits(piece)) continue;
      const letters = piece.flatMap(([kind, s]) => splitGraphemes(s).map((g) => [kind, g]));
      letters.forEach(([kind, g], n) => {
        // The last letter goes along with all the marks after it.
        const mark = ([, m]) => /[,;()[\]{}]/.test(m);
        const rest = letters.slice(n + 1);
        const tail = !mark([kind, g]) && rest.length && rest.every(mark) ? wide(rest) : 0;
        if (x + size(g) + tail > width && !empty) wrap();
        put(kind, g);
      });
    }
  }
  return rows;
}

const wrapCache = new Map();
function wrapCode(parts, font, width) {
  const key = `${font}|${width}|${JSON.stringify(parts)}`;
  if (wrapCache.has(key)) return wrapCache.get(key);
  const out = wrapParts(parts, width, (text) => measure(text, font));
  if (wrapCache.size > 4000) wrapCache.clear();
  wrapCache.set(key, out);
  return out;
}
