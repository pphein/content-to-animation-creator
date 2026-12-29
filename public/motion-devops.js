// DevOps, SRE, platform and system engineering: people, what they do at work, and
// moving drawings of the ideas. Same rules as motion.js.
import { INK, WEAR, WHITE, human, withBright } from './motion-bright.js';
import { curve } from './motion-figure.js';
import { TAU, arrow, at, box, clamp, cross, dot, during, faded, gear, line, mixPoint, ring, shape, smooth, tick, wave, wordOf, words, chosen, fit } from './motion-parts.js';

const STEEL = '#8A95A8';
const SCREEN = '#1B2433';
const hand = (ctx, c, x, y, r = 10) => dot(ctx, x, y, r, c.skin);

// A server of one or more units, with lights. `bad` goes from 0 (green) to 1 (red).
function units(ctx, x, y, w, n, t, c, bad = 0) {
  for (let i = 0; i < n; i++) {
    const top = y + i * 24;
    box(ctx, x, top, w, 21, 4, STEEL);
    box(ctx, x + 3, top + 3, w - 6, 15, 2, SCREEN);
    dot(ctx, x + 11, top + 10.5, 3.6, c.tones.green);
    faded(ctx, bad, () => dot(ctx, x + 11, top + 10.5, 3.6, c.tones.red));
    for (let k = 0; k < Math.floor((w - 28) / 9); k++) box(ctx, x + 21 + k * 9, top + 7, 5, 7, 1, Math.floor(t * 5 + k * 1.7 + i) % 3 ? '#5C6B82' : '#A9D5FF');
  }
}
// A line of a chart that moves to the left. `spike` makes it jump.
function graph(ctx, x, y, w, h, t, color, spike = 0) {
  const points = Array.from({ length: 13 }, (_, i) => { const k = i + Math.floor(t * 2.5); return [x + (i / 12) * w, y + h - h * clamp(0.3 + 0.16 * Math.sin(k * 1.9) + 0.1 * Math.sin(k * 0.7) + (i > 7 && i < 12 ? spike * 0.5 : 0))]; });
  line(ctx, points, 2.8, color);
}

// ---- people ----

export const CREW = withBright({
  devopsengineer(ctx, t, c, family, act) {
    // A hoodie with the endless loop of DevOps.
    human(ctx, t, c, { act, shirt: c.tones.purple, hair: 'spiky', left: [-50, 72], right: [60, 24 + wave(t, 2.4) * 4], chest: () => {
      const spot = (a) => { const d = 1 + Math.sin(a) ** 2; return [(30 * Math.cos(a)) / d, 44 + (36 * Math.sin(a) * Math.cos(a)) / d]; };
      line(ctx, Array.from({ length: 41 }, (_, i) => spot((i / 40) * TAU)), 6, WHITE);
      dot(ctx, ...spot((t / 2.6) * TAU), 5.5, c.tones.yellow);
    } });
    gear(ctx, 68, 2 + wave(t, 2.4) * 4, 19, 8, t, STEEL, c.sky); hand(ctx, c, 60, 26 + wave(t, 2.4) * 4);
  },
  sreengineer(ctx, t, c, family, act) {
    // A headset, and a tablet where the heartbeat of the service is seen.
    human(ctx, t, c, { act, shirt: c.tones.green, hair: 'bob', left: [-34, 60], right: [40, 62], head: () => WEAR.headset(ctx) });
    box(ctx, -40, 42, 86, 52, 7, STEEL); box(ctx, -35, 47, 76, 42, 3, SCREEN);
    const beat = [[0, 0], [16, 0], [22, -12], [29, 13], [35, 0], [68, 0]].map(([x, y]) => [-31 + x, 68 + y]);
    line(ctx, beat, 3.4, '#5FE3A1');
    const p = (t % 1.6) / 1.6; dot(ctx, -31 + 68 * p, 68, 4.5, WHITE);
    hand(ctx, c, -38, 70); hand(ctx, c, 46, 70);
  },
  platformengineer(ctx, t, c, family, act) {
    // A helmet, and blocks that others can build on.
    human(ctx, t, c, { act, shirt: c.tones.blue, hair: 'short', left: [-52, 50], right: [52, 50], head: () => WEAR.helmet(ctx, c) });
    ['green', 'orange', 'pink'].forEach((n, i) => { const y = 66 - (i === 1 ? 22 : 0) + wave(t, 2.6, i * 0.2) * 1.5; const x = [-31, 0, 31][i]; box(ctx, x - 15, y, 30, 24, 4, c.tones[n]); dot(ctx, x, y + 12, 5, WHITE); });
    hand(ctx, c, -52, 62); hand(ctx, c, 52, 62);
  },
  sysadmin(ctx, t, c, family, act) {
    // A server on one side and a cable in the hand.
    units(ctx, 34, -12, 62, 4, t, c);
    at(ctx, -22, 8, 0.86, () => human(ctx, t, c, { act, shirt: c.tones.orange, hair: 'parted', left: [-54, 62], right: [56, 36 + wave(t, 2.2) * 4], chest: () => { box(ctx, -8, 8, 16, 26, 3, WHITE); box(ctx, -5, 13, 10, 8, 2, c.tones.blue); line(ctx, [[-10, 0], [0, 9], [10, 0]], 3, INK); } }));
    const y = 39 + wave(t, 2.2) * 3.4;
    line(ctx, Array.from({ length: 13 }, (_, i) => { const p = i / 12; return [26 - 116 * p, y + 50 * Math.sin(p * Math.PI * 0.62)]; }), 5, c.tones.blue);
    box(ctx, 26, y - 6, 15, 12, 3, WHITE); hand(ctx, c, 26, y, 9);
  },
});

// ---- at work: "sre watching dashboard", "sysadmin fixing server" ----

export const CREW_DEEDS = withBright({
  pager(ctx, t, c, family, who) {
    // It is night. The phone rings, and the person wakes up.
    const loop = t % 5;
    const rings = during(loop, 0.8, 4.4, 0.2);
    const up = smooth((loop - 1.7) / 0.5) * smooth((5 - loop) / 0.3);
    box(ctx, -96, -96, 62, 52, 6, '#26365A'); dot(ctx, -58, -74, 12, '#FFE9A3'); dot(ctx, -52, -78, 10, '#26365A');
    for (const [x, y] of [[-84, -84], [-78, -58]]) dot(ctx, x, y, 2, WHITE);
    at(ctx, -14, 22 - 12 * up, 0.8, () => human(ctx, t, c, { shirt: c.tones.gray, hair: 'spiky', mood: up > 0.5 ? 'surprised' : 'sleep', left: [-54, 62], right: up > 0.5 ? [70, 26] : [54, 62] }, who));
    if (up < 0.4) for (let i = 0; i < 2; i++) { const p = (t / 2 + i / 2) % 1; faded(ctx, Math.sin(p * Math.PI), () => words(ctx, 'z', 26 + p * 14 + i * 7, -34 - p * 34, 20 + i * 6, c.front, family)); }
    box(ctx, -80, 58, 124, 38, [14, 14, 4, 4], c.tones.blue); box(ctx, -80, 58, 124, 10, [10, 10, 0, 0], WHITE);
    // The phone shakes.
    ctx.save(); ctx.translate(68, 48 - 8 * up); ctx.rotate(wave(t, 0.16) * 0.13 * rings);
    box(ctx, -17, -30, 34, 60, 6, INK); box(ctx, -13, -24, 26, 46, 2, rings > 0.5 ? c.tones.red : SCREEN); words(ctx, '!', 0, 9, 32, WHITE, family);
    ctx.restore();
    for (const s of [-1, 1]) faded(ctx, rings * (0.5 + 0.5 * wave(t, 0.5)), () => curve(ctx, 68, 42, 32, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5, 4, c.tones.red));
  },
  fixingserver(ctx, t, c, family, who) {
    // A wrench turns until the red light is green.
    const loop = t % 4.8;
    const good = smooth((loop - 2.8) / 0.3) * smooth((4.8 - loop) / 0.25);
    box(ctx, 22, -82, 76, 176, 7, INK);
    units(ctx, 27, -74, 66, 6, t, c, 1 - good);
    const turn = good > 0.5 ? 0 : wave(t, 0.9) * 0.4;
    at(ctx, -34, 14, 0.82, () => human(ctx, t, c, { shirt: c.tones.orange, hair: 'short', mood: good > 0.5 ? 'laugh' : 'think', left: [-54, 64], right: [62, 26] }, who));
    ctx.save(); ctx.translate(17, 36); ctx.rotate(1.1 + turn); line(ctx, [[0, 22], [0, -14]], 9, STEEL); curve(ctx, 0, -24, 10, -0.9, Math.PI + 0.9, 8, STEEL); ctx.restore(); hand(ctx, c, 15, 36, 9);
    faded(ctx, good, () => { dot(ctx, 60, -86, 13, c.tones.green); tick(ctx, 60, -86, 6.5, 4.5, WHITE); });
    faded(ctx, (1 - good) * (Math.floor(t * 9) % 2), () => { for (const a of [-0.9, -0.2, 0.5]) line(ctx, [[34 + Math.cos(a) * 8, 26 + Math.sin(a) * 8], [34 + Math.cos(a) * 17, 26 + Math.sin(a) * 17]], 3, c.tones.yellow); });
  },
  watchingdashboard(ctx, t, c, family, who) {
    // Three screens with charts. One jumps up and is seen at once.
    const loop = t % 6;
    const spike = during(loop, 2.2, 4.8, 0.5);
    for (const [x, y, w, h, i] of [[-96, -88, 60, 56, 0], [-32, -96, 64, 64, 1], [36, -88, 60, 56, 2]]) {
      box(ctx, x, y, w, h, 5, i === 1 && spike > 0.4 ? c.tones.red : STEEL); box(ctx, x + 4, y + 4, w - 8, h - 8, 2, SCREEN);
      if (i === 0) for (let k = 0; k < 5; k++) { const v = 10 + 24 * Math.abs(wave(t, 3 + k * 0.4, k * 0.21)); box(ctx, x + 9 + k * 9, y + h - 8 - v, 6, v, 1, '#5BB3FA'); }
      else if (i === 1) graph(ctx, x + 8, y + 10, w - 16, h - 20, t, spike > 0.4 ? '#F2646A' : '#5FD474', spike);
      else { curve(ctx, x + w / 2, y + h / 2, 15, 0, TAU, 6, '#42506A'); curve(ctx, x + w / 2, y + h / 2, 15, -Math.PI / 2, -Math.PI / 2 + TAU * (0.62 + 0.2 * spike), 6, '#FFD43B'); }
    }
    at(ctx, 0, 40, 0.68, () => human(ctx, t, c, { shirt: c.tones.green, hair: 'bob', mood: spike > 0.5 ? 'surprised' : 'smile', left: [-56, 58], right: [56, 58 - 78 * spike] }, who));
    box(ctx, -92, 86, 184, 10, 4, c.brown); box(ctx, -30, 78, 60, 9, 3, STEEL);
  },
  deploying(ctx, t, c, family, who) {
    // A big button is pressed, and the rocket leaves.
    const loop = t % 4.6;
    const press = during(loop, 0.7, 1.3, 0.15);
    const up = smooth((loop - 1.2) / 2);
    at(ctx, -36, 14, 0.82, () => human(ctx, t, c, { shirt: c.tones.purple, hair: 'curly', mood: up > 0.3 ? 'laugh' : 'smile', left: up > 0.4 ? [-58, -6] : [-54, 64], right: [54, 42 + 8 * press] }, who));
    box(ctx, -12, 72, 42, 24, 4, STEEL); box(ctx, -4, 60 + 7 * press, 26, 13, [7, 7, 0, 0], c.tones.red); hand(ctx, c, 9, 56 + 7 * press, 9);
    line(ctx, [[40, 94], [98, 94]], 6, STEEL);
    const y = 42 - 170 * up * up;
    faded(ctx, smooth((4.6 - loop) / 0.3) * clamp((y + 66) / 34), () => {
      if (up > 0.01) { shape(ctx, [[60, y + 40], [80, y + 40], [70, y + 62 + wave(t, 0.14) * 6]], c.tones.orange); for (const i of [0, 1, 2]) faded(ctx, 0.8 * during(loop, 1.2, 3, 0.3), () => dot(ctx, 52 + i * 18, 88 - (i % 2) * 6, 11, c.cloud)); }
      shape(ctx, [[56, y + 26], [46, y + 44], [58, y + 40]], c.tones.red); shape(ctx, [[84, y + 26], [94, y + 44], [82, y + 40]], c.tones.red);
      box(ctx, 56, y - 14, 28, 56, [14, 14, 5, 5], WHITE); shape(ctx, [[56, y - 6], [70, y - 32], [84, y - 6]], c.tones.red); dot(ctx, 70, y + 8, 7, c.tones.blue);
    });
  },
  pluggingcable(ctx, t, c, family, who) {
    // The cable goes into the switch and the lights come on.
    const loop = t % 4;
    const inside = smooth((loop - 0.5) / 0.7) * smooth((4 - loop) / 0.4);
    const x = 22 + 16 * inside;
    box(ctx, 46, -44, 52, 96, 6, STEEL); box(ctx, 51, -39, 42, 86, 3, SCREEN);
    for (let i = 0; i < 4; i++) { box(ctx, 55, -32 + i * 20, 15, 12, 2, '#5C6B82'); const on = i === 2 ? inside > 0.95 : true; dot(ctx, 84, -26 + i * 20, 4, on && Math.floor(t * 6 + i * 1.3) % 4 ? c.tones.green : '#42506A'); }
    at(ctx, -38, 14, 0.82, () => human(ctx, t, c, { shirt: c.tones.blue, hair: 'parted', mood: inside > 0.9 ? 'laugh' : 'smile', left: [-54, 64], right: [(x + 32) / 0.82, 0] }, who));
    line(ctx, Array.from({ length: 13 }, (_, i) => { const p = i / 12; return [x - 4 - 60 * p, 14 + 80 * Math.sin((p * Math.PI) / 2)]; }), 5, c.tones.yellow);
    box(ctx, x, 8, 18, 12, 3, WHITE); hand(ctx, c, x - 4, 14, 9);
  },
  buildingplatform(ctx, t, c, family, who) {
    // Block on block, until there is something that others can stand on.
    const loop = t % 6;
    const gone = smooth((6 - loop) / 0.3);
    const colors = ['blue', 'green', 'orange', 'pink', 'purple', 'yellow'];
    const spots = [[8, 74], [38, 74], [68, 74], [23, 52], [53, 52], [38, 30]];
    const n = Math.min(5, Math.floor(loop / 0.75));
    const p = clamp(loop / 0.75 - n);
    const [tx, ty] = spots[n];
    const busy = loop < 4.5;
    const q = [12 + (tx - 12) * smooth(p), -8 + (ty + 8) * smooth(p)];
    at(ctx, -42, 14, 0.82, () => human(ctx, t, c, { shirt: c.tones.blue, hair: 'short', mood: busy ? 'smile' : 'laugh', left: [-54, 64], right: busy ? [58, -8 + 18 * p] : [54, 64], head: () => WEAR.helmet(ctx, c) }, who));
    spots.forEach(([x, y], i) => { const on = i < n || !busy ? gone : 0; if (on) faded(ctx, on, () => { box(ctx, x, y, 28, 21, 4, c.tones[colors[i]]); dot(ctx, x + 14, y + 10.5, 4, WHITE); }); });
    if (busy) { box(ctx, ...q, 28, 21, 4, c.tones[colors[n]]); dot(ctx, q[0] + 14, q[1] + 10.5, 4, WHITE); }
    else faded(ctx, gone * smooth((loop - 4.6) / 0.3), () => { line(ctx, [[52, 30], [52, -14]], 4, STEEL); shape(ctx, [[54, -14], [84 + wave(t, 1) * 3, -4], [54, 6]], c.tones.red); });
    line(ctx, [[-96, 97], [98, 97]], 4, c.line);
  },
});

// ---- ideas ----

const tile = (ctx, x, y, w, h, on, c, color = c.accent) => {
  box(ctx, x - w / 2, y - h / 2, w, h, 8, color);
  box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5, c.panel);
  faded(ctx, on, () => box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5, color));
};
const name = (ctx, text, x, y, size, on, c, family, ink = c.onAccent) => words(ctx, text, x, y + size * 0.35, size, on > 0.5 ? ink : c.text, family);
// A small server for the drawings in theme colors.
function host(ctx, x, y, w, h, c, color, on = 0) {
  tile(ctx, x, y, w, h, on, c, color);
  for (let i = 0; i < 2; i++) { const ly = y - h / 6 + (i * h) / 3; line(ctx, [[x - w / 4, ly], [x + w / 12, ly]], 4, on > 0.5 ? c.bg : c.dim); dot(ctx, x + w / 4, ly, 3.6, on > 0.5 ? c.bg : color); }
}
const hexagon = (x, y, r) => Array.from({ length: 6 }, (_, i) => [x + Math.cos((i * TAU) / 6 + Math.PI / 6) * r, y + Math.sin((i * TAU) / 6 + Math.PI / 6) * r]);

export const INFRA = {
  gitops(ctx, t, c, family) {
    // What is in Git is what runs. A change is found and applied by itself.
    const loop = t % 4.5;
    const v = Math.floor(t / 4.5) % 8 + (chosen()?.version ?? 1);
    const push = during(loop, 0.2, 0.9, 0.15);
    const p = smooth((loop - 1.1) / 0.8);
    const set = smooth((loop - 2.3) / 0.3);
    tile(ctx, -58, -20, 72, 78, push, c);
    name(ctx, 'Git', -58, -36, 21, push, c, family);
    name(ctx, `v${v + 1}`, -58, -6, 20, push, c, family);
    shape(ctx, hexagon(54, -20, 46), set > 0.5 ? c.tones.green : c.accent); shape(ctx, hexagon(54, -20, 40), c.panel);
    words(ctx, set > 0.5 ? `v${v + 1}` : `v${v}`, 54, -12, 23, c.text, family);
    if (loop > 1 && loop < 2.1) dot(ctx, ...mixPoint([-20, -20], [8, -20], p), 9, c.hot);
    // Always comparing the two.
    ctx.strokeStyle = c.line; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 62, 22, 0, TAU); ctx.stroke();
    const a = t * 2.6; ctx.strokeStyle = c.accent; ctx.beginPath(); ctx.arc(0, 62, 22, a, a + 1.6); ctx.stroke(); arrow(ctx, Math.cos(a + 1.65) * 22, 62 + Math.sin(a + 1.65) * 22, a + 1.65 + Math.PI / 2, 10, 5, c.accent);
    words(ctx, 'sync', 52, 68, 18, c.dim, family);
    faded(ctx, set * smooth((4.5 - loop) / 0.2), () => tick(ctx, -52, 62, 13, 7, c.tones.green));
  },

  iac(ctx, t, c) {
    // Lines of a file become a cloud, servers and a database.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.25);
    box(ctx, -96, -72, 82, 144, 9, c.text); box(ctx, -91, -67, 72, 134, 5, c.panel);
    [0, 1, 2].forEach((i) => {
      const y = -50 + i * 42;
      const on = clamp((loop - 0.2 - i * 0.9) / 0.6);
      const made = smooth((loop - 0.9 - i * 0.9) / 0.35) * end;
      const color = [c.accent, c.tones.green, c.hot][i];
      [44, 32].forEach((w, k) => { box(ctx, -84 + k * 9, y + k * 14, w, 7, 3, c.line); box(ctx, -84 + k * 9, y + k * 14, w * clamp(on * 2 - k) * end, 7, 3, color); });
      if (on > 0 && loop < 0.2 + i * 0.9 + 1) line(ctx, [[-8, y + 8], mixPoint([-8, y + 8], [18, y + 8], on)], 5, color);
      const [x, cy] = [58, y + 8];
      box(ctx, 24, cy - 16, 68, 32, 7, c.line); box(ctx, 27, cy - 13, 62, 26, 5, c.panel);
      faded(ctx, made, () => at(ctx, x, cy, made, () => {
        if (i === 0) { box(ctx, -20, -3, 40, 12, 6, color); dot(ctx, -8, -4, 8, color); dot(ctx, 6, -6, 10, color); }
        else if (i === 1) for (const s of [-1, 1]) { box(ctx, s * 13 - 10, -10, 20, 20, 4, color); dot(ctx, s * 13, 0, 3, c.bg); }
        else { box(ctx, -14, -7, 28, 15, [0, 0, 8, 8], color); ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, -7, 14, 5, 0, 0, TAU); ctx.fill(); line(ctx, [[-13, 0], [13, 0]], 2.5, c.bg); }
      }));
    });
  },

  canary(ctx, t, c, family) {
    // First only a little traffic goes to the new version, then more and more.
    const shares = chosen()?.shares ?? [10, 50, 100];
    const whole = shares.length * 1.6 + 2.2;
    const loop = t % whole;
    const share = shares[Math.min(shares.length - 1, Math.floor(loop / 1.6))];
    const back = loop > whole - 0.4;
    dot(ctx, -76, 0, 17, c.accent); words(ctx, 'users', -74, 40, 16, c.dim, family);
    for (const s of [-1, 1]) line(ctx, [[-56, 0], [22, s * 46]], 5, c.line);
    for (let i = 0; i < 10; i++) {
      const p = (t / 1.6 + i / 10) % 1;
      const toNew = !back && ((i * 3) % 10) * 10 < share;
      dot(ctx, ...mixPoint([-56, 0], [22, toNew ? 46 : -46], p), 5.5, toNew ? c.hot : c.accent);
    }
    const lit = share / 100;
    host(ctx, 58, -46, 70, 50, c, c.accent, back ? 1 : 1 - lit);
    host(ctx, 58, 46, 70, 50, c, c.hot, back ? 0 : lit);
    words(ctx, `v1  ${back ? 100 : 100 - share}%`, 58, -78, 18, c.text, family);
    words(ctx, `v2  ${back ? 0 : share}%`, 58, 92, 18, c.text, family);
  },

  bluegreen(ctx, t, c, family) {
    // Two full copies. One switch moves all users to the other one.
    const loop = t % 6;
    const p = smooth((loop - 1.6) / 0.35) - smooth((loop - 4.6) / 0.35);
    const y = -46 + 92 * p;
    dot(ctx, -80, 0, 15, c.text);
    line(ctx, [[-62, 0], [-24, 0]], 6, c.line);
    line(ctx, [[-24, 0], [14, y]], 9, p > 0.5 ? c.tones.green : c.tones.blue);
    dot(ctx, -24, 0, 9, c.text);
    for (const s of [-1, 1]) dot(ctx, 18, s * 46, 6, c.line);
    if (p < 0.02 || p > 0.98) for (const i of [0, 1]) { const q = (t / 1.1 + i / 2) % 1; dot(ctx, ...(q < 0.5 ? mixPoint([-62, 0], [-24, 0], q * 2) : mixPoint([-24, 0], [14, y], q * 2 - 1)), 6, c.hot); }
    host(ctx, 60, -46, 68, 58, c, c.tones.blue, 1 - p);
    host(ctx, 60, 46, 68, 58, c, c.tones.green, p);
    words(ctx, 'blue', 60, -82, 17, c.dim, family); words(ctx, 'green', 60, 94, 17, c.dim, family);
  },

  slo(ctx, t, c, family) {
    // The measured line should stay over the goal.
    const loop = t % 5;
    const n = clamp(loop / 3.6) * 16;
    line(ctx, [[-84, -72], [-84, 62], [88, 62]], 6, c.text);
    ctx.save(); ctx.setLineDash([10, 8]); line(ctx, [[-78, 4], [86, 4]], 4, c.tones.green); ctx.restore();
    words(ctx, 'goal 99.9%', -39, 25, 14, c.tones.green, family);
    const value = (i) => (i > 8 && i < 11.5 ? 26 : -34 + 9 * Math.sin(i * 1.7));
    const points = []; for (let i = 0; i <= n; i += 0.5) points.push([-78 + i * 10, value(i)]);
    faded(ctx, smooth((5 - loop) / 0.3), () => {
      if (points.length > 1) line(ctx, points, 6, c.accent);
      const low = points.filter(([, y]) => y > 4); if (low.length > 1) line(ctx, low, 7, c.tones.red);
      dot(ctx, ...points.at(-1), 8, points.at(-1)[1] > 4 ? c.tones.red : c.hot);
    });
    words(ctx, 'time', 72, 86, 16, c.dim, family);
  },

  errorbudget(ctx, t, c, family) {
    // Each error takes a part of the budget. When little is left, releases stop.
    const loop = t % 6.5;
    const hits = [0.8, 1.9, 3];
    const left = 100 - hits.reduce((s, at) => s + (chosen() ? (100 - chosen().left) / 3 : 28) * smooth((loop - at - 0.35) / 0.3), 0) * smooth((6.5 - loop) / 0.4);
    const low = left < 30;
    box(ctx, -44, -70, 88, 134, 13, c.text); box(ctx, -16, -82, 32, 14, 5, c.text); box(ctx, -37, -63, 74, 120, 8, c.panel);
    const h = 114 * (left / 100);
    box(ctx, -34, 54 - h, 68, h, 6, low ? c.tones.red : left < 60 ? c.tones.orange : c.tones.green);
    words(ctx, `${Math.round(left)}%`, 0, 6, 25, left > 45 ? c.bg : c.text, family);
    hits.forEach((at, i) => { const p = clamp((loop - at) / 0.4); if (p > 0 && p < 1) { const x = i % 2 ? 92 - 46 * p : -92 + 46 * p; dot(ctx, x, -20 + i * 14, 12, c.tones.red); cross(ctx, x, -20 + i * 14, 4.5, 4, c.bg); } });
    words(ctx, low ? 'stop releases' : 'release', 0, 90, 18, low ? c.tones.red : c.tones.green, family);
  },

  tracing(ctx, t, c, family) {
    // One request, and how long each service took. The slow one is easy to see.
    const loop = t % 5;
    const spans = [['web', 0, 156, 0], ['api', 12, 132, 1], ['auth', 20, 26, 2], ['db', 52, 86, 2]];
    const now = clamp((loop - 0.2) / 2.4) * 156;
    faded(ctx, smooth((5 - loop) / 0.25), () => {
      spans.forEach(([label, x, w, deep], i) => {
        const y = -66 + i * 38;
        box(ctx, -78, y, 156, 28, 6, c.panel);
        const seen = clamp((now - x) / w) * w;
        const slow = i === 3 ? smooth((loop - 2.8) / 0.3) : 0;
        if (seen > 0) { const wide = Math.max(8, seen); box(ctx, -78 + x, y, wide, 28, 6, i === 3 && slow > 0.5 ? c.tones.red : [c.accent, c.tones.blue, c.tones.green, c.tones.green][i]); }
        if (seen > 24 || (i === 2 && seen > 22)) words(ctx, label, -78 + x + (i === 2 ? 13 : 20), y + 19, i === 2 ? 11 : 16, c.bg, family);
        if (deep && seen > 0) line(ctx, [[-78 + x - 5, y - 8], [-78 + x - 5, y + 14]], 3, c.line);
      });
      if (now < 156) line(ctx, [[-78 + now, -78], [-78 + now, 82]], 3, c.hot);
      faded(ctx, smooth((loop - 2.9) / 0.3), () => words(ctx, 'slow', 30, 96, 18, c.tones.red, family));
    });
  },

  failover(ctx, t, c, family) {
    // The first server stops. The second one takes over.
    const loop = t % 6;
    const dead = smooth((loop - 1.7) / 0.2) * smooth((6 - loop) / 0.3);
    const over = smooth((loop - 2.5) / 0.4) * smooth((6 - loop) / 0.3);
    dot(ctx, 0, -78, 15, c.text);
    line(ctx, [[0, -60], [-52, -4]], 5, dead > 0.5 ? c.tones.red : c.line);
    line(ctx, [[0, -60], [52, -4]], 5, over > 0.5 ? c.tones.green : c.line);
    const x = over > 0.5 ? 52 : -52;
    if (dead < 0.5 || over > 0.5) for (const i of [0, 1]) dot(ctx, ...mixPoint([0, -60], [x, -4], (t / 0.9 + i / 2) % 1), 6.5, c.hot);
    host(ctx, -54, 26, 76, 58, c, dead > 0.5 ? c.tones.red : c.accent, dead > 0.5 ? 0 : 1);
    host(ctx, 54, 26, 76, 58, c, c.tones.green, over);
    faded(ctx, dead, () => cross(ctx, -54, 26, 17, 9, c.tones.red));
    words(ctx, 'primary', -54, 80, 17, c.text, family); words(ctx, over > 0.5 ? 'new primary' : 'standby', 50, 80, 17, c.text, family);
  },

  selfservice(ctx, t, c, family) {
    // A developer clicks in a portal, and the platform makes everything.
    const loop = t % 5;
    const press = during(loop, 0.8, 1.15, 0.12);
    const end = smooth((5 - loop) / 0.25);
    box(ctx, -92, -88, 184, 76, 9, c.text); box(ctx, -87, -72, 174, 55, 5, c.panel);
    for (const i of [0, 1, 2]) dot(ctx, -80 + i * 10, -80, 3, [c.tones.red, c.tones.yellow, c.tones.green][i]);
    at(ctx, 34, -44, 1 - 0.08 * press, () => { box(ctx, -40, -15, 80, 30, 15, press > 0.4 ? c.hot : c.accent); words(ctx, 'Create', 0, 7, 19, press > 0.4 ? c.bg : c.onAccent, family); });
    box(ctx, -76, -60, 60, 9, 4, c.dim); box(ctx, -76, -43, 44, 9, 4, c.line); box(ctx, -76, -30, 52, 6, 3, c.line);
    const [mx, my] = mixPoint([82, 6], [48, -34], smooth(loop / 0.7)); shape(ctx, [[mx, my], [mx + 4, my + 22], [mx + 9, my + 15], [mx + 18, my + 15]], c.text);
    ['Repo', 'CI', 'App', 'Logs'].forEach((label, i) => {
      const p = smooth((loop - 1.4 - i * 0.35) / 0.3) * end;
      const x = -69 + i * 46;
      line(ctx, [[0, -10], [0, 14], [x, 14], [x, 34]], 4, c.line);
      if (p > 0) faded(ctx, p, () => { line(ctx, [[0, 14], [x, 14], [x, 34]], 4, c.tones.green); at(ctx, x, 54, 0.6 + 0.4 * p, () => { tile(ctx, 0, 0, 43, 40, 0, c, c.tones.green); words(ctx, label, 0, 5.5, 14, c.text, family); }); });
    });
  },

  automation(ctx, t, c) {
    // The same work again and again: now a robot arm does it.
    const p = (t % 2.4) / 2.4;
    line(ctx, [[-94, 66], [94, 66]], 9, c.line);
    for (let i = 0; i < 9; i++) { const x = -94 + ((i * 24 + t * 40) % 212); if (x < 92) line(ctx, [[x, 62], [x - 7, 70]], 3, c.bg); }
    const down = during(p, 0.3, 0.62, 0.14);
    for (const i of [-1, 0, 1, 2]) { const x = -80 + (i + smooth((p - 0.66) / 0.34)) * 70; if (x > -96 && x < 98) { const done = i > 0; box(ctx, x - 17, 28, 34, 33, 5, i >= 1 && (i > 1 || p > 0.45) ? c.tones.green : c.accent); if (done && (i > 1 || p > 0.45)) tick(ctx, x, 44, 8, 5, c.bg); } }
    const hx = -10;
    const y = -20 + 34 * down;
    box(ctx, 46, -92, 44, 20, 6, c.text); dot(ctx, 60, -66, 11, c.text);
    line(ctx, [[60, -66], [26, -52 + 14 * down], [hx, y - 8]], 12, c.accent); dot(ctx, 26, -52 + 14 * down, 9, c.text);
    for (const s of [-1, 1]) line(ctx, [[hx, y - 8], [hx + s * 11, y], [hx + s * 8, y + 11]], 6, c.text);
    if (down > 0.8) for (const a of [-2.4, -0.7]) line(ctx, [[hx + Math.cos(a) * 24, 22 + Math.sin(a) * 14], [hx + Math.cos(a) * 34, 22 + Math.sin(a) * 22]], 4, c.hot);
  },

  dns(ctx, t, c, family) {
    // A name goes in and a number comes out.
    const loop = t % 4.4;
    const go = smooth((loop - 0.5) / 0.7);
    const back = smooth((loop - 1.9) / 0.7);
    box(ctx, -94, -82, 108, 34, 17, c.accent); box(ctx, -90, -78, 100, 26, 13, c.panel); words(ctx, 'shop.com', -40, -58, 19, c.text, family);
    tile(ctx, 56, 8, 74, 72, during(loop, 1.1, 2, 0.15), c); name(ctx, 'DNS', 56, 8, 24, during(loop, 1.1, 2, 0.15), c, family);
    line(ctx, [[-40, -44], [-40, -8], [14, -8]], 5, c.line); line(ctx, [[14, 26], [-40, 26], [-40, 46]], 5, c.line);
    const walk = (points, p) => { const k = Math.min(points.length - 2, Math.floor(p * (points.length - 1))); return mixPoint(points[k], points[k + 1], p * (points.length - 1) - k); };
    if (go > 0 && go < 1) dot(ctx, ...walk([[-40, -44], [-40, -8], [14, -8]], go), 8, c.hot);
    if (back > 0 && back < 1) dot(ctx, ...walk([[14, 26], [-40, 26], [-40, 46]], back), 8, c.tones.green);
    const got = smooth((loop - 2.6) / 0.25) * smooth((4.4 - loop) / 0.2);
    box(ctx, -94, 50, 128, 34, 7, c.line); box(ctx, -90, 54, 120, 26, 5, c.panel);
    faded(ctx, got, () => words(ctx, '203.0.113.10', -30, 73, 17.5, c.tones.green, family));
  },

  virtualmachines(ctx, t, c, family) {
    // One strong computer is divided into several smaller ones.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.25);
    box(ctx, -92, 54, 184, 36, 7, c.accent); words(ctx, 'hardware', 0, 79, 20, c.onAccent, family);
    box(ctx, -92, 20, 184, 28, 6, c.line); words(ctx, 'hypervisor', 0, 40, 17, c.bg, family);
    ['Linux', 'Win', 'Linux'].forEach((os, i) => {
      const p = smooth((loop - 0.4 - i * 0.6) / 0.4) * end;
      const x = -62 + i * 62;
      faded(ctx, p, () => {
        const y = -36 - (1 - p) * 26;
        box(ctx, x - 29, y - 48, 58, 98, 7, [c.tones.green, c.tones.blue, c.hot][i]); box(ctx, x - 25, y - 44, 50, 90, 4, c.panel);
        words(ctx, 'VM', x, y - 18, 20, c.text, family); words(ctx, os, x, y + 4, 14, c.dim, family);
        for (let k = 0; k < 4; k++) { const h = 6 + 16 * Math.abs(wave(t, 1.5 + k * 0.3, k * 0.2 + i * 0.13)); box(ctx, x - 18 + k * 10, y + 40 - h, 6, h, 2, c.accent); }
      });
    });
  },

  backups(ctx, t, c, family) {
    // Three copies, on two kinds of storage, one of them in another place.
    const loop = t % 5;
    const drum = (x, y, k, color, on) => at(ctx, x, y, k, () => { faded(ctx, on, () => { box(ctx, -26, -22, 52, 46, [0, 0, 14, 14], color); ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, -22, 26, 9, 0, 0, TAU); ctx.fill(); for (const s of [-6, 8]) curve(ctx, 0, s - 14, 26, 0.35, Math.PI - 0.35, 3, c.bg); }); });
    drum(-58, 0, 1.15, c.accent, 1); words(ctx, '1', -58, 54, 22, c.text, family);
    [[36, -56, c.tones.green, '2'], [36, 50, c.tones.blue, '3']].forEach(([x, y, color, n], i) => {
      line(ctx, [[-24, 0], [4, y * 0.85]], 5, c.line);
      const p = clamp((loop - 0.5 - i * 1.2) / 0.9);
      if (p > 0 && p < 1) box(ctx, ...mixPoint([-32, -8], [-6, y * 0.85 - 8], smooth(p)), 18, 16, 3, c.hot);
      const on = smooth((p - 0.9) / 0.1) * smooth((5 - loop) / 0.25);
      if (i) { box(ctx, 2, 28, 88, 50, 25, c.line); dot(ctx, 34, 28, 22, c.line); dot(ctx, 60, 30, 16, c.line); }
      drum(x + (i ? 8 : 0), y + (i ? 2 : 0), 0.72, color, 0.25 + 0.75 * on);
      words(ctx, n, 84, y + (i ? -26 : 7), 22, c.text, family);
      faded(ctx, on, () => tick(ctx, x + (i ? 8 : 0), y + 4, 8, 5, c.bg));
    });
  },

  vault(ctx, t, c) {
    // The door closes and the secret is safe inside.
    const loop = t % 5;
    const shut = smooth((loop - 1.2) / 0.6) * smooth((5 - loop) / 0.4);
    box(ctx, -78, -76, 156, 148, 14, c.text); box(ctx, -66, -64, 132, 124, 8, c.panel);
    for (const s of [-1, 1]) box(ctx, s * 52 - 12, 72, 24, 14, 3, c.text);
    const k = smooth(loop / 0.8);
    faded(ctx, k, () => at(ctx, 0, -10 - 40 * (1 - k), 1, () => { ring(ctx, -16, 0, 13, 7, c.hot); line(ctx, [[-2, 0], [32, 0], [32, 12]], 7, c.hot); line(ctx, [[20, 0], [20, 9]], 6, c.hot); }));
    if (shut > 0.02) {
      const w = 132 * shut;
      box(ctx, -66, -64, w, 124, 8, c.accent);
      if (shut > 0.6) faded(ctx, (shut - 0.6) / 0.4, () => { const a = smooth((loop - 1.9) / 0.9) * 4; ring(ctx, 0, -2, 30, 8, c.onAccent); for (let i = 0; i < 3; i++) { const r = a + (i * TAU) / 6; line(ctx, [[-Math.cos(r) * 40, -2 - Math.sin(r) * 40], [Math.cos(r) * 40, -2 + Math.sin(r) * 40]], 6, c.onAccent); } });
    }
    faded(ctx, smooth((loop - 2.9) / 0.25) * smooth((5 - loop) / 0.4), () => { dot(ctx, 62, -66, 18, c.tones.green); tick(ctx, 62, -66, 9, 6, c.bg); });
  },

  chaos(ctx, t, c) {
    // One server is stopped on purpose, to see that the others go on.
    const loop = t % 6;
    const victim = Math.floor(t / 6) % 3;
    const hit = smooth((loop - 1.2) / 0.15);
    const heal = smooth((loop - 3.8) / 0.4);
    for (let i = 0; i < 3; i++) {
      const x = -62 + i * 62;
      const down = i === victim && hit > 0.5 && heal < 0.5;
      const shake = i === victim ? wave(t, 0.1) * 4 * during(loop, 1.1, 1.7, 0.1) : 0;
      host(ctx, x + shake, 34, 52, 74, c, down ? c.tones.red : c.tones.green, down ? 0 : 1);
      if (down) cross(ctx, x, 34, 13, 8, c.tones.red);
      line(ctx, [[0, 92], [x, 92], [x, 74]], 4, down ? c.tones.red : c.line);
      if (!down) dot(ctx, ...mixPoint([0, 92], [x, 92], Math.min(1, (t % 1) * 1.6)), 5, c.hot);
    }
    const x = -62 + victim * 62;
    const p = clamp((loop - 0.4) / 0.8);
    if (loop > 0.4 && hit < 0.5) shape(ctx, [[x + 8, -96 + 70 * p], [x - 14, -58 + 62 * p], [x, -60 + 62 * p], [x - 8, -26 + 62 * p], [x + 16, -68 + 62 * p], [x + 2, -66 + 62 * p]].map(([a, b]) => [a, Math.min(b, 0)]), c.tones.yellow);
    faded(ctx, smooth((loop - 1.9) / 0.3) * smooth((6 - loop) / 0.3), () => { box(ctx, -56, -84, 112, 40, 20, c.tones.green); tick(ctx, -30, -64, 10, 6, c.bg); for (const i of [0, 1, 2]) box(ctx, -10 + i * 18, -70, 12, 12, 3, c.bg); });
  },

  boot(ctx, t, c, family) {
    // A Linux server starts, service by service.
    const loop = t % 6;
    box(ctx, -96, -76, 192, 152, 10, c.text); box(ctx, -90, -60, 180, 130, 5, c.panel);
    for (const i of [0, 1, 2]) dot(ctx, -84 + i * 10, -68, 3, [c.tones.red, c.tones.yellow, c.tones.green][i]);
    faded(ctx, smooth((6 - loop) / 0.25), () => {
      ['kernel', 'network', 'sshd', 'nginx'].forEach((service, i) => {
        const p = loop - 0.3 - i * 0.8;
        if (p <= 0) return;
        const y = -44 + i * 24;
        ctx.font = `700 17px ${family}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = c.text; ctx.fillText(wordOf(service), -30, y + 6);
        if (p > 0.6) { box(ctx, -80, y - 11, 40, 22, 5, c.tones.green); words(ctx, 'OK', -60, y + 6, 16, c.bg, family); }
        else { ctx.strokeStyle = c.hot; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-60, y, 8, t * 8, t * 8 + 4); ctx.stroke(); }
      });
      if (loop > 3.6) { ctx.font = `700 17px ${family}`; ctx.textAlign = 'left'; ctx.fillStyle = c.accent; ctx.fillText(wordOf('server login:'), -80, 62); if (t % 0.8 < 0.45) box(ctx, 34, 48, 9, 17, 1, c.hot); }
    });
  },
};
