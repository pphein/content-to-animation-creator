// Moving drawings for software engineering and security. Same rules as motion.js.
import { TAU, arrow, at, box, clamp, cross, dot, during, faded, line, magnifier, mixPoint, ring, shape, smooth, tick, wave, wordOf, words, chosen, fit } from './motion-parts.js';

function commit(ctx, x, y, p, color, c) {
  if (p <= 0) return;
  at(ctx, x, y, p, () => { dot(ctx, 0, 0, 14, color); dot(ctx, 0, 0, 8, c.bg); });
}

// The part of a line through `points` up to p, 0 to 1.
function grow(ctx, points, p, width, color) {
  if (p <= 0) return;
  const k = Math.min(points.length - 2, Math.floor(p * (points.length - 1)));
  line(ctx, [...points.slice(0, k + 1), mixPoint(points[k], points[k + 1], p * (points.length - 1) - k)], width, color);
}

const curve = (x0, y0, x1, y1) => Array.from({ length: 13 }, (_, i) => [x0 + ((x1 - x0) * i) / 12, y0 + (y1 - y0) * smooth(i / 12)]);

export const SOFTWARE = {
  branch(ctx, t, c, family) {
    // A feature branch leaves main and both get new commits.
    const loop = t % 5;
    faded(ctx, smooth((5 - loop) / 0.3), () => {
      grow(ctx, [[-88, 44], [90, 44]], clamp(loop / 2.8), 8, c.accent);
      grow(ctx, [...curve(-34, 44, 12, -36), [90, -36]], clamp((loop - 0.9) / 1.9), 8, c.tones.green);
      [[-76, 0.3], [-34, 0.9], [22, 1.8], [68, 2.6]].forEach(([x, s]) => commit(ctx, x, 44, smooth((loop - s) / 0.3), c.accent, c));
      [[16, 2.65], [64, 2.85]].forEach(([x, s]) => commit(ctx, x, -36, smooth((loop - s) / 0.3), c.tones.green, c));
      words(ctx, 'main', -48, 84, 25, c.accent, family);
      faded(ctx, smooth((loop - 2.5) / 0.3), () => words(ctx, 'feature', 36, -64, 25, c.tones.green, family));
    });
  },

  merge(ctx, t, c) {
    // The branch joins main again, and the merge is approved.
    const loop = t % 4.5;
    line(ctx, [[-90, 40], [92, 40]], 8, c.accent);
    line(ctx, [[-90, -40], [-20, -40]], 8, c.tones.green);
    line(ctx, curve(-20, -40, 42, 40), 8, c.line);
    faded(ctx, smooth((4.5 - loop) / 0.3), () => grow(ctx, curve(-20, -40, 42, 40), clamp((loop - 0.5) / 1), 8, c.tones.green));
    for (const x of [-68, -26]) { commit(ctx, x, 40, 1, c.accent, c); commit(ctx, x - 4, -40, 1, c.tones.green, c); }
    const done = smooth((loop - 1.4) / 0.35) * smooth((4.5 - loop) / 0.3);
    commit(ctx, 44, 40, 1, c.accent, c);
    if (done > 0) at(ctx, 44, 40, done * (1 + 0.15 * during(loop, 1.5, 2, 0.2)), () => { dot(ctx, 0, 0, 29, c.bg); dot(ctx, 0, 0, 25, c.tones.green); tick(ctx, 0, 0, 13, 6, c.bg); });
  },

  bug(ctx, t, c) {
    // A bug crawls about until the target finds it.
    const loop = t % 5;
    const found = during(loop, 2.8, 4.8, 0.3);
    ctx.save();
    ctx.translate(wave(t, 5) * 12 * (1 - found), wave(t, 2.5) * 5 * (1 - found));
    ctx.rotate(wave(t, 2.5) * 0.16 * (1 - found));
    const step = found > 0.5 ? 0 : 1;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const kick = wave(t, 0.34, i * 0.5 + (side > 0 ? 0.25 : 0)) * 6 * step;
        const y = -10 + i * 24;
        line(ctx, [[side * 26, y], [side * 48, y - 10 + i * 6 + kick], [side * 62, y + (i - 0.6) * 14 + kick]], 6.5, c.text);
      }
      line(ctx, [[side * 9, -52], [side * 18, -70], [side * 30, -74 + wave(t, 0.8) * 3]], 5, c.text);
    }
    dot(ctx, 0, -38, 22, c.text);
    for (const x of [-9, 9]) dot(ctx, x, -45, 5, c.bg);
    ctx.fillStyle = c.tones.red;
    ctx.beginPath();
    ctx.ellipse(0, 16, 37, 46, 0, 0, TAU);
    ctx.fill();
    line(ctx, [[0, -26], [0, 60]], 5, c.text);
    for (const [x, y] of [[-17, 0], [17, 0], [-19, 28], [19, 28]]) dot(ctx, x, y, 7, c.text);
    ctx.restore();
    faded(ctx, found, () => {
      const r = 92 + (1 - found) * 20;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) line(ctx, [[sx * r, sy * (r - 28)], [sx * r, sy * r], [sx * (r - 28), sy * r]], 8, c.accent);
    });
  },

  test(ctx, t, c, family) {
    // Tests run one by one. One fails, is fixed, and passes.
    const loop = t % 6;
    box(ctx, -88, -94, 176, 188, 14, c.text);
    box(ctx, -80, -86, 160, 172, 8, c.panel);
    const own = chosen()?.list;
    for (let i = 0; i < (own?.length ?? 4); i++) {
      const y = -62 + i * 41;
      const s = 0.4 + i * 0.6;
      const p = smooth((loop - s) / 0.25) * smooth((6 - loop) / 0.3);
      const bad = i === 2 && loop < 3.6;
      const ink = i === 2 && bad && p > 0.5 ? c.tones.red : c.dim;
      if (own) { ctx.font = `700 20px ${family}`; fit(ctx, own[i], -28 + Math.min(100, ctx.measureText(own[i]).width) / 2, y + 7, 20, 100, ink === c.dim ? c.text : ink, family); } else box(ctx, -28, y - 5, [90, 72, 84, 60][i], 10, 5, ink);
      ring(ctx, -54, y, 13, 4, c.line);
      if (p <= 0) continue;
      const pop = i === 2 ? 1 + 0.25 * during(loop, 3.5, 3.9, 0.15) : 1;
      at(ctx, -54, y, p * pop, () => {
        dot(ctx, 0, 0, 16, bad ? c.tones.red : c.tones.green);
        if (bad) cross(ctx, 0, 0, 6, 5, c.bg); else tick(ctx, 0, 0, 8, 5, c.bg);
      });
    }
  },

  package(ctx, t, c) {
    // Parts drop into a box, then it closes.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.3);
    const closed = smooth((loop - 2.4) / 0.6) * end;
    [[-24, c.hot], [22, c.tones.green], [0, c.tones.pink]].forEach(([x, color], i) => {
      const p = clamp((loop - 0.2 - i * 0.6) / 0.6);
      if (p > 0 && p < 1) faded(ctx, smooth(p / 0.2), () => box(ctx, x - 15, -98 + p * p * 84, 30, 30, 5, color));
    });
    for (const side of [-1, 1]) {
      // The flaps turn from open to closed.
      const a = (1 - closed) * 2.3;
      line(ctx, [[side * 66, -14], [side * 66 - side * Math.cos(a) * (60 - 20 * (1 - closed)), -14 - Math.sin(a) * 34]], 11, c.accent);
    }
    box(ctx, -72, -14, 144, 104, [2, 2, 10, 10], c.accent);
    box(ctx, -64, -6, 128, 88, [0, 0, 5, 5], c.panel);
    faded(ctx, closed, () => box(ctx, -13, -18, 26, 50, 3, c.hot));
    line(ctx, [[-46, 64], [-18, 64]], 6, c.dim);
    line(ctx, [[46, 66], [46, 48]], 6, c.dim);
    arrow(ctx, 46, 44, -Math.PI / 2, 12, 5, c.dim);
  },

  layers(ctx, t, c) {
    // Three layers of an application, used from top to bottom and back.
    const beat = (t % 4) / 0.8;
    const lit = [0, 1, 2, 1, 0][Math.min(4, Math.floor(beat))];
    for (let i = 2; i >= 0; i--) {
      const y = -44 + i * 44 + wave(t, 3, -i * 0.12) * 4;
      const plate = (dy, color, grow2 = 0) => shape(ctx, [[-90 - grow2, y + dy], [0, y - 42 - grow2 * 0.5 + dy], [90 + grow2, y + dy], [0, y + 42 + grow2 * 0.5 + dy]], color);
      plate(9, c.bg, 7);
      plate(8, c.line);
      plate(0, c.accent);
      if (i !== lit) at(ctx, 0, y, 0.87, () => shape(ctx, [[-90, 0], [0, -42], [90, 0], [0, 42]], c.panel));
      dot(ctx, 0, y, 8, i === lit ? c.onAccent : c.dim);
    }
  },

  microservices(ctx, t, c) {
    // One large application is split into small ones that send messages.
    const loop = t % 6;
    const apart = smooth((loop - 0.8) / 0.7) * smooth((6 - loop) / 0.5);
    const far = 38 + 22 * apart;
    const spots = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [x * far, y * far]);
    faded(ctx, apart, () => spots.forEach((s, i) => line(ctx, [s, spots[(i + 1) % 4]], 5, c.line)));
    spots.forEach(([x, y], i) => {
      box(ctx, x - 37, y - 37, 74, 74, 4 + 12 * apart, c.accent);
      box(ctx, x - 31, y - 31, 62, 62, 2 + 9 * apart, c.panel);
      const color = [c.hot, c.tones.green, c.tones.blue, c.tones.pink][i];
      if (i === 0) dot(ctx, x, y, 15, color);
      else if (i === 1) box(ctx, x - 14, y - 14, 28, 28, 4, color);
      else if (i === 2) shape(ctx, [[x, y - 17], [x + 17, y + 13], [x - 17, y + 13]], color);
      else shape(ctx, [[x, y - 18], [x + 18, y], [x, y + 18], [x - 18, y]], color);
    });
    faded(ctx, apart > 0.95 ? 1 : 0, () => spots.forEach((s, i) => {
      const p = (loop / 1.1 + i * 0.25) % 1;
      const [x, y] = mixPoint(s, spots[(i + 1) % 4], 0.33 + 0.34 * p);
      faded(ctx, Math.sin(p * Math.PI), () => dot(ctx, x, y, 7, c.text));
    }));
  },

  terminal(ctx, t, c, family) {
    // A command is typed, runs and succeeds.
    const loop = t % 5;
    const text = wordOf('npm start');
    const n = Math.min(text.length, Math.max(0, Math.floor(((loop - 0.3) * 9 * Math.max(9, text.length)) / 9)));
    box(ctx, -96, -76, 192, 152, 14, c.text);
    box(ctx, -89, -48, 178, 117, 8, c.panel);
    [c.tones.red, c.tones.yellow, c.tones.green].forEach((color, i) => { dot(ctx, -78 + i * 20, -62, 7.5, c.bg); dot(ctx, -78 + i * 20, -62, 6, color); });
    const left = (s, x, y, color) => { ctx.textAlign = 'left'; ctx.fillStyle = color; ctx.fillText(s, x, y); };
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 22px ${family}`;
    const long = ctx.measureText(text).width;
    if (long > 128) ctx.font = `600 ${(22 * 128) / long}px ${family}`;
    left('$', -78, -18, c.hot);
    left(text.slice(0, n), -58, -18, c.text);
    const w = ctx.measureText(text.slice(0, n)).width;
    if (loop < 1.6 && t % 0.7 < 0.45) box(ctx, -55 + w, -35, 11, 21, 1, c.accent);
    [[110, 1.7], [82, 2]].forEach(([wide, s], i) => faded(ctx, smooth((loop - s) / 0.15), () => box(ctx, -78, 0 + i * 17, wide, 7, 3, c.dim)));
    faded(ctx, smooth((loop - 2.6) / 0.2), () => { tick(ctx, -68, 48, 9, 5, c.tones.green); ctx.font = `600 22px ${family}`; left(wordOf('Ready'), -48, 56, c.tones.green); });
  },
};

export const SECURITY = {
  lock(ctx, t, c) {
    // The lock closes and turns green.
    const loop = t % 4;
    const shut = smooth((loop - 0.8) / 0.25) * smooth((4 - loop) / 0.3);
    const jolt = during(loop, 0.95, 1.2, 0.1) * 5;
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 15;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    const up = (1 - shut) * 13;
    ctx.moveTo(-37, 0);
    ctx.lineTo(-37, -42 - up);
    ctx.arc(0, -42 - up, 37, Math.PI, 0);
    ctx.lineTo(37, -8 - up);
    ctx.stroke();
    box(ctx, -64, -14 + jolt, 128, 104, 18, c.accent);
    box(ctx, -55, -5 + jolt, 110, 86, 11, c.panel);
    const color = shut > 0.5 ? c.tones.green : c.hot;
    dot(ctx, 0, 28 + jolt, 14, color);
    shape(ctx, [[-6, 32 + jolt], [6, 32 + jolt], [10, 60 + jolt], [-10, 60 + jolt]], color);
    const p = (loop - 1) / 0.7;
    if (p > 0 && p < 1) faded(ctx, 1 - p, () => { for (const side of [-1, 1]) for (const a of [-0.5, 0, 0.5]) line(ctx, [[side * (72 + p * 8), 36 + a * 60], [side * (82 + p * 12), 36 + a * 80]], 6, c.tones.green); });
  },

  key(ctx, t, c) {
    // The key goes into the keyhole and turns.
    const loop = t % 4;
    const into = smooth((loop - 0.3) / 0.6) * (1 - smooth((loop - 3.2) / 0.6));
    const turn = smooth((loop - 1.1) / 0.4) * (1 - smooth((loop - 2.7) / 0.4));
    const open = turn > 0.6;
    box(ctx, 28, -78, 66, 156, 12, c.text);
    box(ctx, 35, -71, 52, 142, 7, c.panel);
    ring(ctx, 60, 0, 19, 6, open ? c.tones.green : c.line);
    dot(ctx, 60, 0, 13, c.bg);
    dot(ctx, 60, -48, 8, open ? c.tones.green : c.tones.red);
    ctx.save();
    ctx.translate(-30 + into * 22, 0);
    ctx.scale(1, Math.cos(turn * Math.PI));
    line(ctx, [[-20, 0], [62, 0]], 12, c.accent);
    for (const [x, h] of [[34, 22], [52, 16]]) box(ctx, x - 5, 0, 10, h, 2, c.accent);
    dot(ctx, -34, 0, 30, c.accent);
    dot(ctx, -40, 0, 11, c.bg);
    ctx.restore();
  },

  shield(ctx, t, c) {
    // Attacks bounce off.
    const loop = (t % 1.3) / 1.3;
    const n = Math.floor(t / 1.3) % 4;
    const [sx, sy] = [[-1, -0.6], [1, -0.3], [-1, 0.35], [1, 0.5]][n];
    const hit = during(loop, 0.45, 0.8, 0.1);
    const body = (s, color) => at(ctx, 0, 0, s, () => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -84);
      ctx.quadraticCurveTo(30, -64, 60, -62);
      ctx.bezierCurveTo(64, 16, 44, 62, 0, 86);
      ctx.bezierCurveTo(-44, 62, -64, 16, -60, -62);
      ctx.quadraticCurveTo(-30, -64, 0, -84);
      ctx.fill();
    });
    faded(ctx, hit * 0.4, () => body(1.12, c.tones.green));
    body(1, c.accent);
    body(0.86, c.panel);
    tick(ctx, 0, 0, 30 + 3 * hit, 13, c.tones.green);
    const d = loop < 0.5 ? 98 - smooth(loop / 0.5) * 34 : 64 + ((loop - 0.5) / 0.5) * 34;
    const y = sy * 60 + (loop < 0.5 ? 0 : (loop - 0.5) * 60);
    faded(ctx, smooth(loop / 0.15) * smooth((1 - loop) / 0.3), () => dot(ctx, sx * d, y, 9, c.tones.red));
  },

  firewall(ctx, t, c) {
    // Good traffic goes through the wall, bad traffic is stopped.
    [[-58, 0, true], [0, 0.4, false], [58, 0.75, true]].forEach(([y, shift, good]) => {
      line(ctx, [[-94, y], [good ? 94 : -30, y]], 4, c.line);
      const p = (t / 2 + shift) % 1;
      const x = good ? -94 + p * 188 : p < 0.45 ? -94 + smooth(p / 0.45) * 56 : -38 - (p - 0.45) * 60;
      const drop = good || p < 0.45 ? 0 : (p - 0.45) * (p - 0.45) * 150;
      faded(ctx, during(p, 0, 1, 0.12), () => dot(ctx, x, y + drop, 10, good ? c.tones.green : c.tones.red));
    });
    // Rows of bricks, with a gate in the wall for each good line.
    const hit = during((t / 2 + 0.4) % 1, 0.4, 0.62, 0.07);
    for (let row = 0; row < 11; row++) {
      if (row === 2 || row === 8) continue;
      const y = -95 + row * 17.4;
      const color = hit > 0.3 && row > 3 && row < 7 ? c.tones.red : c.accent;
      for (const [x, w] of row % 2 ? [[-30, 13], [-14, 28], [17, 13]] : [[-30, 28.5], [1.5, 28.5]]) box(ctx, x, y, w, 14.5, 2.5, color);
    }
  },
};
