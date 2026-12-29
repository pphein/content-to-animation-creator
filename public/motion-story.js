// Moving drawings about storytelling: how a story starts, turns and ends.
// Same rules as motion.js.
import { TAU, at, box, clamp, dot, during, faded, line, mixPoint, ring, shape, smooth, wave, wordOf, words, chosen, fit } from './motion-parts.js';
import { body, character, curve, face, heart, stride, tints } from './motion-figure.js';

function star(ctx, x, y, r, color, turn = 0) {
  shape(ctx, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + turn + (i * TAU) / 10; const d = i % 2 ? r * 0.45 : r; return [x + Math.cos(a) * d, y + Math.sin(a) * d]; }), color);
}

// Small lights that come and go.
function twinkle(ctx, t, spots, color) {
  spots.forEach(([x, y, r], i) => faded(ctx, 0.25 + 0.75 * Math.max(0, wave(t, 1.8, i * 0.23)), () => shape(ctx, [[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], color)));
}

function flag(ctx, x, y, t, c) {
  line(ctx, [[x, y], [x, y - 38]], 5, c.text);
  const w = wave(t, 0.9) * 3;
  shape(ctx, [[x + 2, y - 38], [x + 28, y - 31 + w], [x + 2, y - 20]], c.hot);
}

export const STORY = {
  book(ctx, t, c) {
    // A page turns and small pictures rise out of the book.
    const p = clamp(((t % 3) - 0.6) / 1.2);
    for (const s of [-1, 1]) {
      shape(ctx, [[0, 30], [s * 92, 14], [s * 92, 84], [0, 98]], c.hot);
      shape(ctx, [[0, 24], [s * 84, 8], [s * 84, 76], [0, 90]], c.text);
      for (let i = 0; i < 4; i++) line(ctx, [[s * 14, 38 + i * 12], [s * (i === 3 ? 50 : 70), 38 + i * 12 - (i === 3 ? 7 : 10)]], 3.6, c.bg);
    }
    if (p > 0 && p < 1) {
      const a = Math.cos(smooth(p) * Math.PI);
      const lift = Math.sin(smooth(p) * Math.PI) * 34;
      shape(ctx, [[0, 24], [a * 84, 8 - lift], [a * 84, 76 - lift], [0, 90]], c.accent);
    }
    line(ctx, [[0, 25], [0, 93]], 3, c.bg);
    [0, 1, 2].forEach((i) => {
      const q = (t / 3.6 + i / 3) % 1;
      const x = [-44, 44, 0][i] + wave(q, 0.9, i * 0.3) * 8;
      const y = 8 - q * 96;
      faded(ctx, Math.sin(q * Math.PI), () => {
        if (i === 0) star(ctx, x, y, 17, c.tones.yellow, q * 2);
        else if (i === 1) heart(ctx, x, y, 32, c.tones.pink);
        else { ctx.fillStyle = c.tones.blue; ctx.beginPath(); ctx.arc(x, y, 16, 0.6, 5.2); ctx.quadraticCurveTo(x - 5, y - 1, x + 13, y + 9); ctx.fill(); }
      });
    });
  },

  typewriter(ctx, t, c) {
    // Types the first line of a story.
    const text = wordOf('Once upon a time');
    const loop = t % 5;
    const n = Math.min(text.length, Math.floor(Math.max(0, loop - 0.4) * 6 * Math.max(1, text.length / 16)));
    const typing = n > 0 && n < text.length;
    const shift = 26 - (n / text.length) * 52;
    faded(ctx, smooth((5 - loop) / 0.3), () => {
      box(ctx, -66 + shift * 0.35, -94, 132, 108, 5, c.text);
      ctx.font = '600 13px monospace';
      const long = ctx.measureText(text).width;
      if (long > 126) ctx.font = `600 ${(13 * 126) / long}px monospace`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = c.bg;
      ctx.fillText(text.slice(0, n), -62 + shift * 0.35, -28);
      for (const [i, w] of [66, 40].entries()) box(ctx, -62 + shift * 0.35, -82 + i * 16, w, 6, 3, c.dim);
    });
    box(ctx, -84 + shift * 0.35, -8, 168, 15, 7, c.dim);
    shape(ctx, [[-74, 6], [74, 6], [92, 92], [-92, 92]], c.accent);
    const hit = typing ? (n * 7) % 17 : -1;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      const k = r * 6 + i;
      dot(ctx, (i - 2.5) * (23 + r * 2), 28 + r * 18 + (k === hit ? 3 : 0), 7.5, k === hit ? c.hot : c.panel);
    }
    box(ctx, -36, 78, 72, 8, 4, c.panel);
  },

  hook(ctx, t, c, family) {
    // A hook catches the attention of someone who scrolls by.
    const loop = t % 4.6;
    const pull = smooth((loop - 1.8) / 0.9) * smooth((4.6 - loop) / 0.4);
    const down = smooth(loop / 1.2) * smooth((4.6 - loop) / 0.4);
    ctx.save();
    ctx.translate(-26, 0);
    const y = -100 + 74 * down - 14 * pull + wave(t, 1.6) * 2;
    line(ctx, [[-22, -100], [-22, y]], 4, c.text);
    ring(ctx, -22, y + 6, 6, 4.5, c.text);
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, y + 13);
    ctx.lineTo(-22, y + 46);
    ctx.arc(-2, y + 46, 20, Math.PI, 0.1, true);
    ctx.stroke();
    line(ctx, [[18, y + 48], [17, y + 32], [7, y + 42]], 7, c.text);
    at(ctx, -50, y + 40, 1 + 0.08 * wave(t, 0.8), () => words(ctx, '?', 0, 12, 46, c.hot, family));
    ctx.restore();
    at(ctx, 36, 48 - 8 * pull, 0.66, () => character(ctx, t, c, { mood: pull > 0.4 ? 'surprised' : 'flat', left: pull > 0.4 ? [-48, -20] : [-22, 46], right: pull > 0.4 ? [48, -20] : [24, 50] }));
    faded(ctx, 1 - pull, () => box(ctx, 24, 56, 26, 36, 4, c.text));
    faded(ctx, pull, () => { for (const a of [-0.9, -0.3, 0.3]) line(ctx, [[36 + Math.cos(a) * 42, 10 + Math.sin(a) * 42], [36 + Math.cos(a) * 54, 10 + Math.sin(a) * 54]], 5, c.hot); });
  },

  storyboard(ctx, t, c) {
    // Six frames are sketched one after another.
    const loop = t % 6.5;
    const end = smooth((6.5 - loop) / 0.35);
    for (let i = 0; i < 6; i++) {
      const x = -64 + (i % 3) * 64;
      const y = -46 + Math.floor(i / 3) * 88;
      const p = smooth((loop - 0.2 - i * 0.7) / 0.5) * end;
      const now = loop > 0.2 + i * 0.7 && loop < 0.9 + i * 0.7;
      box(ctx, x - 29, y - 34, 58, 48, 6, now ? c.hot : c.text);
      box(ctx, x - 25, y - 30, 50, 40, 3, c.panel);
      box(ctx, x - 27, y + 20, 54 * p, 5, 2, c.dim);
      box(ctx, x - 27, y + 29, 34 * p, 5, 2, c.dim);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x - 25, y - 30, 50, 40, 3);
      ctx.clip();
      if (p > 0) at(ctx, x, y - 10, 0.55 + 0.45 * p, () => faded(ctx, p, () => {
        if (i === 0) { dot(ctx, 12, -9, 6, c.tones.yellow); shape(ctx, [[-24, 19], [-8, -6], [6, 10], [12, 3], [24, 19]], c.accent); }
        else if (i === 1) at(ctx, 0, 5, 0.32, () => character(ctx, t, c));
        else if (i === 2) for (const s of [-1, 1]) at(ctx, s * 12, 7, 0.24, () => character(ctx, t, c, { shirt: s > 0 ? c.tones.pink : c.tones.blue }));
        else if (i === 3) shape(ctx, [[4, -18], [-10, 3], [-1, 3], [-5, 18], [10, -4], [1, -4]], c.hot);
        else if (i === 4) at(ctx, 0, 1, 0.44, () => { dot(ctx, 0, 0, 35, c.tones.orange); face(ctx, t, c, 'surprised'); });
        else heart(ctx, 0, 0, 34, c.tones.red);
      }));
      ctx.restore();
    }
  },

  storyarc(ctx, t, c) {
    // The story rises to its peak, then comes to rest.
    const loop = t % 5.5;
    const end = smooth((5.5 - loop) / 0.35);
    const curveAt = (x) => { const u = (x + 88) / 176; return 62 - 116 * smooth((u - 0.12) / 0.5) * (1 - 0.84 * smooth((u - 0.64) / 0.28)); };
    line(ctx, [[-92, 84], [92, 84]], 6, c.line);
    const path = (to, width, color) => { const pts = []; for (let x = -88; x <= to; x += 4) pts.push([x, curveAt(x)]); if (pts.length > 1) line(ctx, pts, width, color); };
    path(88, 6, c.line);
    const x = -88 + 176 * smooth((loop - 0.2) / 4);
    faded(ctx, end, () => path(x, 9, c.accent));
    [[-68, c.tones.green], [-22, c.tones.blue], [23, c.hot], [74, c.tones.purple]].forEach(([mx, color], i) => {
      const on = x >= mx ? end : 0;
      line(ctx, [[mx, 78], [mx, 90]], 6, on ? color : c.line);
      if (i === 2) return;
      dot(ctx, mx, curveAt(mx), 7 + 3 * on, on ? color : c.line);
    });
    const peak = smooth((x - 16) / 14) * end;
    star(ctx, 23, curveAt(23) - 24, 10 + 12 * peak, peak ? c.tones.yellow : c.line, 0.1 * wave(t, 1.4));
    at(ctx, x, curveAt(x) - 15, 0.4, () => {
      dot(ctx, 0, 0, 40, c.bg);
      dot(ctx, 0, 0, 35, c.tones.orange);
      face(ctx, t, c, x < -30 ? 'smile' : x < 10 ? 'scared' : x < 45 ? 'surprised' : 'laugh');
    });
  },

  clapper(ctx, t, c, family) {
    // The clapperboard closes and the take number goes up.
    const loop = t % 2.6;
    const open = 0.2 * smooth((loop - 1.4) / 0.7) + (loop < 0.35 ? 0.2 * (1 - smooth(loop / 0.13)) : 0);
    const stripes = (y, dir) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-88, y, 176, 26);
      ctx.clip();
      box(ctx, -88, y, 176, 26, 0, c.text);
      for (let i = -1; i < 5; i++) shape(ctx, [[-88 + i * 44, y + 26], [-66 + i * 44, y + 26], [-66 + i * 44 + dir * 18, y], [-88 + i * 44 + dir * 18, y]], c.bg);
      ctx.restore();
    };
    ctx.save();
    ctx.translate(-86, -32);
    ctx.rotate(-open);
    ctx.translate(86, 32);
    stripes(-58, -1);
    ctx.restore();
    stripes(-30, 1);
    box(ctx, -88, -4, 176, 92, [0, 0, 12, 12], c.accent);
    box(ctx, -80, 2, 160, 78, [0, 0, 7, 7], c.panel);
    words(ctx, 'SCENE', -40, 28, 18, c.dim, family);
    words(ctx, 'TAKE', 40, 28, 18, c.dim, family);
    line(ctx, [[0, 10], [0, 72]], 3, c.line);
    const own = chosen();
    fit(ctx, String(own?.scene ?? 1), -40, 68, 38, 68, c.text, family);
    fit(ctx, String(own?.take ?? 1 + (Math.floor(t / 2.6) % 9)), 40, 68, 38, 68, c.hot, family);
    faded(ctx, during(loop, 0.1, 0.5, 0.12), () => { for (const a of [-0.5, 0, 0.5]) line(ctx, [[88 + Math.cos(a) * 1, -44 + Math.sin(a) * 26], [88 + Math.cos(a) * 11, -44 + Math.sin(a) * 40]], 5, c.hot); });
  },

  stage(ctx, t, c) {
    // The curtain opens and someone bows in the light.
    const loop = t % 6;
    const open = smooth((loop - 0.4) / 1.3) * smooth((6 - loop) / 0.7);
    box(ctx, -94, -72, 188, 148, 0, c.panel);
    faded(ctx, 0.3 * open, () => shape(ctx, [[-10, -80], [10, -80], [52, 76], [-52, 76]], c.tones.yellow));
    const bow = during(loop, 2.6, 3.8, 0.4);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-94, -72, 188, 148);
    ctx.clip();
    at(ctx, 0, 26 + bow * 16, 0.68, () => character(ctx, t, c, { mood: loop > 3.8 ? 'laugh' : 'smile', left: [-64, 6 + bow * 30], right: [64, 6 + bow * 30] }));
    for (const s of [-1, 1]) {
      const w = 96 - 62 * open;
      for (let i = 0; i < 4; i++) {
        const x = s * (94 - (i * w) / 4);
        const x2 = s * (94 - ((i + 1) * w) / 4);
        shape(ctx, [[x, -72], [x2, -72], [x2 + s * open * i * 2 + wave(t, 2, i * 0.2) * 1.5, 76], [x, 76]], i % 2 ? c.hot : c.tones.red);
      }
    }
    ctx.restore();
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? c.hot : c.tones.red; ctx.beginPath(); ctx.arc(-79 + i * 31.6, -72, 15.8, 0, Math.PI); ctx.fill(); }
    box(ctx, -98, -88, 196, 18, 5, c.accent);
    box(ctx, -98, 76, 196, 17, 4, c.accent);
    for (let i = 0; i < 7; i++) faded(ctx, 0.45 + 0.55 * Math.max(0, wave(t, 1.2, i * 0.14)), () => dot(ctx, -78 + i * 26, 84, 4, c.onAccent));
  },

  campfire(ctx, t, c) {
    // One tells a story, the other listens by the fire.
    twinkle(ctx, t, [[-84, -84, 7], [-20, -90, 6], [48, -80, 8], [86, -92, 5]], c.text);
    at(ctx, -58, 30, 0.64, () => character(ctx, t, c, { shirt: c.tones.blue, mood: 'talk', hair: 'parted', right: [48, 2 + wave(t, 1.2) * 12], left: [-44, 62] }));
    at(ctx, 58, 30, 0.64, () => character(ctx, t + 1, c, { shirt: c.tones.pink, hair: 'pigtails', mood: t % 5 > 3 ? 'surprised' : 'smile' }));
    for (const s of [-1, 1]) line(ctx, [[-s * 27, 92], [s * 25, 80]], 11, tints(c).hair);
    const f = (scale, color, shift) => {
      const h = (56 + 9 * wave(t, 0.47, shift) + 5 * wave(t, 0.29)) * scale;
      const w = 22 * scale;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 84);
      ctx.bezierCurveTo(-w * 1.6, 84, -w * 1.1, 84 - h * 0.5, wave(t, 0.7, shift) * 6, 84 - h);
      ctx.bezierCurveTo(w * 1.1, 84 - h * 0.5, w * 1.6, 84, 0, 84);
      ctx.fill();
    };
    f(1.15, c.tones.red, 0);
    f(0.8, c.tones.orange, 0.3);
    f(0.45, c.tones.yellow, 0.6);
    for (let i = 0; i < 4; i++) {
      const p = (t / 1.6 + i / 4) % 1;
      faded(ctx, smooth((1 - p) / 0.4), () => dot(ctx, wave(p, 0.8, i * 0.3) * 13, 24 - p * 84, 3, c.hot));
    }
  },

  journey(ctx, t, c) {
    // A hero walks up the mountain to a flag.
    const loop = t % 6;
    const p = clamp((loop - 0.3) / 4);
    const end = smooth(loop / 0.25) * smooth((6 - loop) / 0.35);
    dot(ctx, -58, -64, 17, c.tones.yellow);
    shape(ctx, [[-98, 92], [-34, 18], [6, 70], [40, 92]], c.line);
    shape(ctx, [[-98, 92], [56, -44], [98, -8], [98, 92]], c.accent);
    shape(ctx, [[31, -22], [56, -44], [81, -23], [66, -14], [54, -24], [44, -12]], c.text);
    flag(ctx, 58, -42, t, c);
    const done = p === 1;
    const [x, y] = mixPoint([-82, 78], [36, -26], p);
    const s = stride(done ? 0 : t * 8, done ? 0.15 : 0.75);
    faded(ctx, end, () => body(ctx, x, y - 21, 0.44, t, c, { ...s, arms: done ? [[2.6, 2.8], [-2.6, -2.8]] : s.arms, shirt: c.hot, lean: done ? 0 : 0.25, mood: done ? 'laugh' : 'smile' }));
    for (let i = 0; i < 5; i++) if (p > (i + 1) / 6) faded(ctx, end, () => { const [a, b] = mixPoint([-82, 78], [36, -26], (i + 0.4) / 6); dot(ctx, a + 3, b + 9, 3, c.onAccent); });
  },

  twist(ctx, t, c, family) {
    // A kind mask is lifted and another face is behind it.
    const loop = t % 4.6;
    const off = smooth((loop - 1.4) / 0.6) * smooth((4.6 - loop) / 0.4);
    faded(ctx, off, () => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + t * 0.3; if (Math.cos(a) > -0.35 || Math.sin(a) > -0.1) line(ctx, [[Math.cos(a) * 74, -14 + Math.sin(a) * 74], [Math.cos(a) * 90, -14 + Math.sin(a) * 90]], 6, c.hot); } });
    at(ctx, 0, 28, 0.98, () => character(ctx, t, c, { shirt: tints(c).cloth, hair: 'spiky', skin: off > 0.05 ? c.tones.green : undefined, mood: off > 0.4 ? 'angry' : 'smile', left: [-60, 50], right: [38 + 30 * off, -8 - 28 * off] }));
    ctx.save();
    ctx.translate(48 * off, -14 - 40 * off);
    ctx.rotate(0.45 * off);
    dot(ctx, 0, 0, 36, c.text);
    face(ctx, t, c, 'smile');
    for (const s of [-1, 1]) dot(ctx, s * 22, 11, 5, c.tones.pink);
    ctx.restore();
    faded(ctx, off, () => words(ctx, '?!', -72, -62, 44, c.hot, family));
  },

  mystery(ctx, t, c) {
    // A door opens slowly. Light and two eyes are behind it.
    const loop = t % 5.5;
    const open = smooth((loop - 0.6) / 1.8) * smooth((5.5 - loop) / 0.6);
    const w = 78 * (1 - 0.68 * open);
    faded(ctx, open * 0.45, () => shape(ctx, [[-39 + w, 84], [39, 84], [82, 98], [-14 + w * 0.4, 98]], c.tones.yellow));
    box(ctx, -52, -94, 104, 180, 8, c.text);
    box(ctx, -41, -83, 82, 169, 3, c.bg);
    faded(ctx, open, () => {
      const lid = t % 1.9 > 1.75 ? 0.1 : 1;
      const x = 17 + wave(t, 3) * 3;
      for (const s of [-1, 1]) {
        ctx.fillStyle = c.tones.yellow;
        ctx.beginPath();
        ctx.ellipse(x + s * 9, -16, 6.5, 9 * lid, 0, 0, TAU);
        ctx.fill();
        if (lid === 1) dot(ctx, x + s * 9 + wave(t, 3) * 2, -15, 3, c.bg);
      }
    });
    const skew = 10 * open;
    shape(ctx, [[-41, -83], [-41 + w, -83 + skew], [-41 + w, 85 + skew], [-41, 85]], c.accent);
    for (const [a, b] of [[-70, -8], [6, 70]]) shape(ctx, [[-41 + w * 0.17, a + skew * 0.2], [-41 + w * 0.8, a + skew * 0.8], [-41 + w * 0.8, b + skew * 0.8], [-41 + w * 0.17, b + skew * 0.2]], c.panel);
    dot(ctx, -41 + w * 0.89, 2 + skew * 0.9, 5, c.hot);
    for (let i = 0; i < 4; i++) {
      const p = (t / 3.4 + i / 4) % 1;
      faded(ctx, Math.sin(p * Math.PI) * 0.5, () => { ctx.fillStyle = c.line; ctx.beginPath(); ctx.ellipse(-84 + p * 168, 90 - (i % 2) * 7, 24, 6, 0, 0, TAU); ctx.fill(); });
    }
  },

  treasure(ctx, t, c) {
    // The chest opens and gold shines out.
    const loop = t % 5;
    const open = smooth((loop - 0.7) / 0.5) * smooth((5 - loop) / 0.4);
    const rattle = loop < 0.7 ? wave(t, 0.13) * 2.4 : 0;
    faded(ctx, open, () => {
      for (let i = 0; i < 7; i++) { const a = -Math.PI + 0.35 + (i * (Math.PI - 0.7)) / 6; const r = 84 + 6 * wave(t, 1, i * 0.4); line(ctx, [[Math.cos(a) * 60, 6 + Math.sin(a) * 60], [Math.cos(a) * r, 6 + Math.sin(a) * r]], 6, c.tones.yellow); }
      for (let i = 0; i < 9; i++) dot(ctx, -52 + i * 13, 12 - (i % 2) * 9 - (i > 2 && i < 6 ? 6 : 0), 11, i % 2 ? c.tones.yellow : c.hot);
    });
    [[-26, 0], [22, 0.35], [0, 0.7]].forEach(([x, d], i) => {
      const p = ((loop - 1 - d) % 1.5) / 1.2;
      if (loop > 1 + d && loop < 4.4 && p < 1) faded(ctx, open, () => {
        const y = -4 - 240 * p * (1 - p);
        if (i === 2) shape(ctx, [[x, y - 13], [x + 12, y - 2], [x, y + 13], [x - 12, y - 2]], c.tones.blue);
        else dot(ctx, x * (1 + p), y, 9, c.tones.yellow);
      });
    });
    const wood = c.accent;
    ctx.save();
    ctx.translate(rattle, 0);
    ctx.save();
    ctx.translate(0, 14 - 32 * open);
    ctx.scale(1, 1 - 0.62 * open);
    box(ctx, -74, -44, 148, 44, [34, 34, 0, 0], wood);
    for (const x of [-52, 40]) box(ctx, x, -44, 12, 44, 0, c.text);
    ctx.restore();
    box(ctx, -74, 16, 148, 70, [0, 0, 8, 8], wood);
    for (const x of [-52, 40]) box(ctx, x, 16, 12, 70, 0, c.text);
    box(ctx, -76, 14, 152, 9, 2, c.text);
    box(ctx, -15, 12, 30, 32, 6, c.hot);
    dot(ctx, 0, 25, 4.5, c.bg);
    line(ctx, [[0, 27], [0, 35]], 4, c.bg);
    ctx.restore();
  },

  castle(ctx, t, c) {
    // A fairy tale castle: flags wave and windows light up.
    twinkle(ctx, t, [[-86, -70, 8], [-34, -88, 6], [88, -58, 8], [40, -84, 6]], c.tones.yellow);
    const tower = (x, top, w, color) => {
      box(ctx, x - w / 2, top, w, 84 - top, 0, color);
      for (let i = 0; i < 3; i++) box(ctx, x - w / 2 - 3 + i * ((w + 6) / 2.5), top - 9, (w + 6) / 5, 12, 0, color);
      box(ctx, x - w / 2 - 3, top, w + 6, 7, 0, color);
    };
    box(ctx, -62, 22, 124, 62, 0, c.text);
    for (let i = 0; i < 6; i++) box(ctx, -60 + i * 21.5, 14, 12, 10, 0, c.text);
    for (const s of [-1, 1]) {
      tower(s * 66, -4, 40, c.accent);
      shape(ctx, [[s * 66 - 26, -12], [s * 66, -56], [s * 66 + 26, -12]], c.hot);
    }
    tower(0, -28, 46, c.accent);
    line(ctx, [[0, -36], [0, -84]], 4.5, c.text);
    const w = wave(t, 0.9) * 3;
    shape(ctx, [[2, -84], [30, -76 + w], [2, -66]], c.tones.pink);
    const lights = [[-66, 22], [66, 22], [0, -6], [-66, 52], [66, 52]];
    lights.forEach(([x, y], i) => {
      box(ctx, x - 6, y - 9, 12, 18, [6, 6, 0, 0], c.panel);
      faded(ctx, smooth((t - 0.5 - i * 0.5) / 0.3) * (0.8 + 0.2 * wave(t, 1.1, i * 0.3)), () => box(ctx, x - 6, y - 9, 12, 18, [6, 6, 0, 0], c.tones.yellow));
    });
    box(ctx, -17, 42, 34, 42, [17, 17, 0, 0], c.bg);
    line(ctx, [[0, 44], [0, 84]], 3, c.line);
    line(ctx, [[-15, 62], [15, 62]], 3, c.line);
    line(ctx, [[-96, 88], [96, 88]], 9, c.tones.green);
  },

  night(ctx, t, c) {
    // The moon sleeps and a star falls. For bedtime stories.
    twinkle(ctx, t, [[-80, -72, 9], [-60, 4, 7], [72, -80, 8], [84, -4, 9], [-86, 44, 6], [48, 44, 6]], c.text);
    const y = -14 + wave(t, 4) * 4;
    ctx.fillStyle = c.tones.yellow;
    ctx.beginPath();
    ctx.arc(-2, y, 54, 0.75, TAU - 1.05);
    ctx.quadraticCurveTo(-16, y - 2, 37.5, y + 36.8);
    ctx.fill();
    curve(ctx, -27, y - 8, 6, 0.3, Math.PI - 0.3, 4, c.bg);
    curve(ctx, -22, y + 14, 7, 0.2, Math.PI - 0.6, 4, c.bg);
    const p = ((t % 3.2) - 0.8) / 0.8;
    if (p > 0 && p < 1) faded(ctx, Math.sin(p * Math.PI), () => {
      const [x, z] = [92 - p * 84, -88 + p * 62];
      line(ctx, [[x + 34, z - 25], [x, z]], 4, c.hot);
      star(ctx, x, z, 11, c.hot, p * 3);
    });
    shape(ctx, [[-98, 94], [-98, 74], [-50, 58], [0, 74], [44, 60], [98, 78], [98, 94]], c.line);
    box(ctx, 14, 52, 30, 26, 2, c.accent);
    shape(ctx, [[8, 54], [29, 36], [50, 54]], c.hot);
    faded(ctx, 0.7 + 0.3 * wave(t, 2.3), () => box(ctx, 24, 60, 10, 10, 1, c.tones.yellow));
  },

  ending(ctx, t, c, family) {
    // "The End" is written, a line closes it, and stars appear.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.4);
    const open = smooth(loop / 0.5) * end;
    box(ctx, -92 * open - 4, -52, 184 * open + 8, 104, 12, c.accent);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-92 * open, -48, 184 * open * smooth((loop - 0.5) / 1.3), 96);
    ctx.clip();
    words(ctx, 'The End', 0, 14, 44, c.onAccent, family);
    ctx.restore();
    const p = smooth((loop - 1.7) / 0.5) * end;
    if (p > 0) line(ctx, [[-56 * p, 32], [56 * p, 32]], 5, c.onAccent);
    [[-70, -74, 13], [0, -82, 19], [70, -74, 13], [-52, 76, 10], [0, 80, 13], [52, 76, 10]].forEach(([x, y, r], i) => {
      const q = smooth((loop - 2 - i * 0.14) / 0.3) * end;
      if (q > 0) star(ctx, x, y + wave(t, 2, i * 0.2) * 2, r * q, i % 2 ? c.hot : c.tones.yellow, (1 - q) * 2 + wave(t, 3) * 0.12);
    });
  },
};
