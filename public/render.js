// Draws one frame of a scene. Pure function of time, so preview and export match.
import { runs } from './markup.js';
import { SHAPES, drawBackground, resolveLook, shapeOf } from './look.js';
import { drawMotion, drawSpeaker } from './motion.js';
import { FEELINGS } from './cast.js';
import { layout, fit, drawIcon, drawText, chunk, measure, splitGraphemes, MONO, SANS } from './text.js';

// Phone apps cover the top, the bottom and part of the right edge of a Short,
// so everything in a portrait video stays inside these bounds.
const BOUNDS = {
  portrait: { X: 84, TOP: 230, CAPTION: { y: 1370, h: 190 }, BOTTOM: 1320 },
  landscape: { X: 120, TOP: 76, CAPTION: { y: 896, h: 140 }, BOTTOM: 866 },
};
// The bounds of the frame that is being drawn. drawFrame sets them every time.
let W, H, X, CW, TOP, CAPTION, BOTTOM, wide;
let codeSize; // of the whole video, or nothing
function setShape(look, e) {
  const shape = shapeOf(look);
  ({ w: W, h: H } = SHAPES[shape]);
  ({ X, TOP, CAPTION, BOTTOM } = BOUNDS[shape]);
  CW = W - X * 2;
  wide = shape === 'landscape';
  // A landscape video is low, so scenes without captions use their place.
  if (wide && e && (!e.scene.narration || e.scene.visual.type === 'talk')) BOTTOM = H - TOP;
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
export const captionChunks = (scene) => chunk(scene.narration, CAP);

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
  if (e?.opening) { e = opened(e); t += AHEAD; }
  const c = resolveLook({ ...look, ...e?.scene.look }); // a scene may have its own look
  setShape(look, e);
  codeSize = look?.codeSize;
  ctx.globalAlpha = 1;
  drawBackground(ctx, c, W, H);
  if (!e) return;

  const { heading, visual } = e.scene;
  const out = smooth((t - (e.dur - 0.28)) / 0.28);
  ctx.save();
  ctx.translate(0, -70 * out);
  layer(ctx, 1 - out, () => {
    let top = TOP;
    if (heading && visual.type !== 'title') {
      top += drawHeading(ctx, heading, t, c);
    }
    const box = { x: X, y: top, w: CW, h: BOTTOM - top };
    DRAW[visual.type](ctx, visual, box, t, e, c);
    drawCaption(ctx, e, t, c);
  });
  ctx.restore();
}

// Draws the scene heading in the chosen style and returns the height it used.
function drawHeading(ctx, text, t, c) {
  const p = since(t, 0);
  const pad = c.heading === 'block' ? 28 : 0;
  const mark = c.heading === 'prompt' ? 62 : 0;
  const l = fit(text, { max: 66, min: 40, weight: 700, maxWidth: CW - pad * 2 - mark, maxLines: 3, family: c.family });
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
  const l = layout(cap.text, { ...CAP, maxWidth: CW - 60 });
  const w = l.width + 60;
  const h = l.height + 28;
  const y = CAPTION.y + (CAPTION.h - h) / 2;
  layer(ctx, since(t, cap.at, 0.18), () => {
    ctx.fillStyle = c.panel;
    round(ctx, (W - w) / 2, y, w, h, 18 * c.radius);
    ctx.fill();
    drawText(ctx, l, X + 30, y + 14, { color: c.text, bold: c.accent, c, align: 'center', maxWidth: CW - 60 });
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

const DRAW = {
  title(ctx, v, box, t, e, c) {
    const l = fit(e.scene.heading, { max: 124, min: 60, weight: 700, maxWidth: CW, maxHeight: box.h * 0.8, family: c.family });
    const y = box.y + (box.h - l.height) / 2;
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
    const l = layout(chunks[Math.min(i, chunks.length - 1)], { ...TALK, maxWidth: CW });
    const p = since(t, at, 0.4);
    layer(ctx, p, () => drawText(ctx, l, X, box.y + (box.h - l.height) / 2 + 40 * (1 - p), { color: c.text, bold: c.accent, chip: c.panel, c }));
  },

  quote(ctx, v, box, t, e, c) {
    const l = fit(v.text, { max: 84, min: 42, weight: 600, maxWidth: CW - 60, maxHeight: box.h - 40 });
    const y = box.y + (box.h - l.height) / 2;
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
          ctx.font = `700 ${l.size}px ${SANS}`;
          ctx.fillStyle = c.accent;
          ctx.textAlign = 'left';
          ctx.fillText(String(v.from + i), x, mid + l.size * 0.34);
        } else if (icons[i]) {
          drawIcon(ctx, icons[i], x - 4, mid - l.size * 0.55, l.size * 1.1, c.accent);
        } else {
          ctx.fillStyle = c.accent;
          ctx.fillRect(x, mid - 13, 26, 26);
        }
        drawText(ctx, l, x + indent, y, { color: c.text, bold: c.accent, chip: c.panel, c });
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
    const note = cur.note ? fit(cur.note, { max: 54, min: 34, weight: 600, maxWidth: CW, maxHeight: 340 }) : null;
    const y = box.y + (box.h - cell - 380) / 2;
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
    const cols = wide ? (n > 4 ? 3 : n) : n > 2 ? 2 : 1;
    const rows = Math.ceil(n / cols);
    const gap = 36;
    const cw = (CW - gap * (cols - 1)) / cols;
    const ch = Math.min(820, (box.h - gap * (rows - 1)) / rows);
    const labels = v.items.map((m) => m.label && fit(m.label, { max: n > 2 ? 46 : 58, min: 26, weight: 600, maxWidth: cw, maxHeight: ch * 0.32 }));
    const space = Math.max(0, ...labels.map((l) => (l ? l.height + 22 : 0)));
    const size = Math.min(cw - 20, ch - space, 640);
    const cell = size + space;
    const top = box.y + (box.h - cell * rows - gap * (rows - 1)) / 2;
    const now = active(e, t);
    v.items.forEach((m, i) => {
      const row = Math.floor(i / cols);
      const inRow = row === rows - 1 ? n - cols * row : cols; // a last row with fewer is centered
      const x = X + (CW - inRow * cw - (inRow - 1) * gap) / 2 + (i % cols) * (cw + gap);
      const y = top + row * (cell + gap);
      const p = since(t, e.cues[i], 0.5);
      layer(ctx, p, () => {
        drawMotion(ctx, m.name, x + cw / 2, y + size / 2 + 40 * (1 - p), size * lerp(0.8, 1, p), t - e.cues[i], c, c.family);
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
        drawSpeaker(ctx, s, x, headY + size - big / 2 + 40 * (1 - p), big, t + i * 0.9, c, c.family, act);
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
      drawPath(ctx, pts, p, i === now ? c.accent : c.line, edge.dashed);
      if (i === now) pulse(ctx, pts, t - e.cues[i] - 0.7, c.hot);
    });
    v.nodes.forEach((n) => {
      const at = born.get(n.id) ?? 0.1;
      const p = since(t, at);
      const b = g.boxes.get(n.id);
      const on = now >= 0 && (v.edges[now].from === n.id || v.edges[now].to === n.id);
      layer(ctx, p, () => nodeBox(ctx, n.label, b, lerp(0.85, 1, p), on, c));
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
        drawText(ctx, l, x, y, { color: i === now ? c.accent : c.dim, c });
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
        nodeBox(ctx, n.label, { x: x - Math.min(340, col - 20) / 2, y, w: Math.min(340, col - 20), h: head }, 1, on, c);
      });
    });
    v.edges.forEach((m, i) => {
      if (t < e.cues[i]) return;
      const a = xs.get(m.from);
      const b = xs.get(m.to);
      const ly = y + head + 50 + pitch * (i + 0.62);
      const color = i === now ? c.accent : c.dim;
      const dir = Math.sign(b - a);
      const side = a + 90 > X + CW ? -1 : 1;
      const pts = dir ? [[a + dir * 6, ly], [b - dir * 6, ly]]
        : [[a, ly - 18], [a + side * 80, ly - 18], [a + side * 80, ly + 18], [a + side * 6, ly + 18]];
      drawPath(ctx, pts, smooth((t - e.cues[i]) / 0.5), color, m.dashed);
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

function nodeBox(ctx, label, b, scale, on, c) {
  ctx.save();
  ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = on ? c.accent : c.panel;
  round(ctx, -b.w / 2, -b.h / 2, b.w, b.h, 18 * c.radius);
  ctx.fill();
  outline(ctx, on ? c.accent : c.line, c);
  // The boxes of a long landscape flow are narrow. Smaller text keeps words whole.
  const longest = wide ? Math.max(...label.split(/\s+/).map((s) => measure(s, `600 100px ${SANS}`))) : 0;
  const max = longest ? clamp(Math.floor(((b.w - 34) / longest) * 100), 22, 44) : 44;
  const l = fit(label, { max, min: 22, weight: 600, maxWidth: b.w - 28, maxHeight: b.h - 8 });
  const color = on ? c.onAccent : c.text;
  drawText(ctx, l, -b.w / 2 + 14, -l.height / 2, { color, bold: on ? color : c.accent, c: on ? null : c, align: 'center', maxWidth: b.w - 28 });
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

function drawPath(ctx, pts, p, color, dashed) {
  if (p <= 0) return;
  const { i, at } = along(pts, p);
  const angle = Math.atan2(at[1] - pts[i][1], at[0] - pts[i][0]);
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = 6;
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
  const key = `${box.y}|${box.h}|${wide}`;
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

function highlight(line, lang) {
  const hash = /^(py|python|sh|bash|shell|zsh|ya?ml|rb|ruby|toml|dockerfile|r|elixir|make|makefile)$/.test(lang);
  const comment = lang === 'sql' ? '--.*' : hash ? '#.*' : '\\/\\/.*|\\/\\*.*?(?:\\*\\/|$)';
  const re = new RegExp(`(${comment})|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|(\\b\\d[\\w.]*\\b)|([A-Za-z_$][\\w$]*)(?=(\\s*\\()?)`, 'g');
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(re)) {
    if (m.index > last) parts.push(['', line.slice(last, m.index)]);
    const word = m[4];
    const key = word && (KEYWORDS.has(word) || (lang === 'sql' && KEYWORDS.has(word.toUpperCase())));
    parts.push([m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'num' : key ? 'kw' : m[5] ? 'fn' : '', m[0]]);
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push(['', line.slice(last)]);
  return parts;
}

const wrapCache = new Map();
function wrapCode(parts, font, width) {
  const key = `${font}|${width}|${JSON.stringify(parts)}`;
  if (wrapCache.has(key)) return wrapCache.get(key);
  const out = [[]];
  // The rest of a long line starts a little further in than the line itself.
  const lead = `${/^\s*/.exec(parts.map(([, s]) => s).join(''))[0]}  `;
  const indent = measure(lead, font) < width / 2 ? lead : '';
  const inner = measure(indent, font);
  let x = 0;
  const wrap = () => { out.push(indent ? [['', indent]] : []); x = inner; };
  for (const [kind, s] of parts) {
    const w = measure(s, font);
    if (x + w <= width) { out.at(-1).push([kind, s]); x += w; continue; }
    // Between words if possible. Only a word longer than a whole row is cut.
    for (const word of s.match(/\s+|\S+/g) ?? []) {
      const ww = measure(word, font);
      if (x + ww <= width) { out.at(-1).push([kind, word]); x += ww; continue; }
      if (!word.trim()) { wrap(); continue; }
      if (inner + ww <= width) { wrap(); out.at(-1).push([kind, word]); x += ww; continue; }
      let part = '';
      for (const g of splitGraphemes(word)) {
        const gw = measure(g, font);
        if (x + gw > width) {
          if (part) out.at(-1).push([kind, part]);
          wrap();
          part = '';
        }
        part += g;
        x += gw;
      }
      if (part) out.at(-1).push([kind, part]);
    }
  }
  if (wrapCache.size > 4000) wrapCache.clear();
  wrapCache.set(key, out);
  return out;
}
