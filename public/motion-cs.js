// Moving drawings for computer science. Same rules as motion.js.
import { TAU, arrow, at, box, cell, clamp, dot, during, faded, gear, line, magnifier, mixPoint, ring, smooth, wave, words, chosen, fit, cross } from './motion-parts.js';

// Every state of a bubble sort, worked out once: the order after each swap.
// `START` has the place of each bar in its list of values.
function sorted(values) {
  const START = values.map((_, i) => i);
  const SWAPS = [];
  const a = [...START];
  for (let n = a.length; n > 1; n--) for (let i = 0; i + 1 < n; i++) {
    if (values[a[i]] > values[a[i + 1]]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; SWAPS.push([...a]); }
  }
  return { START, SWAPS };
}
const USUAL = (() => { const v = [5, 2, 6, 1, 4, 3]; const { START, SWAPS } = sorted(v); return { START: v, SWAPS: SWAPS.map((a) => a.map((i) => v[START[i]])) }; })();

const TREE = [[0, -72, 8], [-48, -4, 4], [48, -4, 12], [-74, 64, 2], [-24, 64, 6], [24, 64, 10], [74, 64, 14]];
const GRAPH = [[-78, 4, 'A'], [-22, -66, 'B'], [-20, 66, 'C'], [38, 0, 'D'], [78, -66, 'E'], [80, 62, 'F']];
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [1, 4]];

export const CS = {
  queue(ctx, t, c, family) {
    // First in, first out: the front leaves and a new one joins at the back.
    const own = chosen()?.list;
    const k = Math.floor(t / 1.5);
    const p = smooth((t % 1.5 - 0.6) / 0.7);
    for (const y of [-34, 34]) line(ctx, [[-88, y], [88, y]], 6, c.line);
    for (let i = 0; i < 5; i++) {
      const alpha = i === 0 ? 1 - p : i === 4 ? p : 1;
      faded(ctx, alpha, () => cell(ctx, -66 + (i - p) * 44, 0, 38, own ? own[(k + i) % own.length] : (k + i) % 9 + 1, i === 0, c, family));
    }
    line(ctx, [[52, 66], [-46, 66]], 6, c.hot);
    arrow(ctx, -50, 66, Math.PI, 16, 6, c.hot);
  },

  stack(ctx, t, c, family) {
    // Last in, first out.
    const own = chosen()?.list;
    const size = own?.length ?? 4;
    const loop = t % 6;
    line(ctx, [[-54, -62], [-54, 90], [54, 90], [54, -62]], 7, c.text);
    for (let i = 0; i < size; i++) {
      const p = smooth((loop - 0.2 - i * 0.6) / 0.4) * (1 - smooth((loop - 3.2 - (3 - i) * 0.6) / 0.4));
      const next = smooth((loop - 0.8 - i * 0.6) / 0.4) * (1 - smooth((loop - 3.2 - (2 - i) * 0.6) / 0.4));
      const top = i === size - 1 || next < 0.5;
      faded(ctx, p, () => {
        const y = 67 - i * 37 - (1 - p) * 60;
        box(ctx, -45, y - 16, 90, 32, 7, c.accent);
        if (!top) box(ctx, -41, y - 12, 82, 24, 5, c.panel);
        fit(ctx, own?.[i] ?? String(i + 1), 0, y + 8, 22, 78, top ? c.onAccent : c.text, family);
      });
    }
  },

  list(ctx, t, c, family) {
    // A linked list is followed from one node to the next.
    const beat = (t % 3.6) / 0.9;
    const now = Math.floor(beat);
    const nodes = [[-46, -64, 'A'], [0, 0, 'B'], [46, 64, 'C']];
    nodes.forEach(([x, y, name], i) => {
      const on = i === now;
      box(ctx, x - 42, y - 21, 84, 42, 8, c.accent);
      box(ctx, x - 37, y - 16, 45, 32, 4, on ? c.accent : c.panel);
      box(ctx, x + 12, y - 16, 25, 32, 4, c.panel);
      words(ctx, name, x - 14, y + 9, 25, on ? c.onAccent : c.text, family);
      if (i === 2) return line(ctx, [[x + 17, y + 9], [x + 32, y - 9]], 4, c.dim);
      dot(ctx, x + 24, y, 5, c.hot);
      line(ctx, [[x + 24, y], [x + 24, y + 38]], 5, c.hot);
      arrow(ctx, x + 24, y + 40, Math.PI / 2, 12, 5, c.hot);
      if (on) {
        const p = smooth((beat - now - 0.4) / 0.6);
        faded(ctx, during(beat - now, 0.4, 1, 0.1), () => dot(ctx, x + 24, y + 40 * p, 9, c.tones.green));
      }
    });
  },

  tree(ctx, t, c, family) {
    // A search goes from the root down to a leaf.
    const loop = t % 3;
    const leaf = [4, 5, 3, 6][Math.floor(t / 3) % 4];
    const parent = (i) => (i - 1) >> 1;
    const path = [0, parent(leaf), leaf];
    const heat = (i) => (path.includes(i) ? smooth((loop - 0.2 - path.indexOf(i) * 0.6) / 0.3) * smooth((3 - loop) / 0.3) : 0);
    for (let i = 1; i < 7; i++) {
      const ends = [TREE[parent(i)].slice(0, 2), TREE[i].slice(0, 2)];
      line(ctx, ends, 5, c.line);
      const h = heat(i);
      if (h > 0) line(ctx, [ends[0], mixPoint(...ends, h)], 6, c.accent);
    }
    TREE.forEach(([x, y, value], i) => {
      const h = heat(i);
      dot(ctx, x, y, 23, c.accent);
      dot(ctx, x, y, 18.5, c.panel);
      faded(ctx, h, () => dot(ctx, x, y, 23, i === leaf ? c.tones.green : c.accent));
      words(ctx, String(value), x, y + 8, 21, h > 0.5 ? (i === leaf ? c.bg : c.onAccent) : c.text, family);
    });
  },

  graph(ctx, t, c, family) {
    // The shortest path from A to F is found.
    const loop = t % 4.5;
    const end = smooth((4.5 - loop) / 0.3);
    const route = [0, 2, 3, 5];
    for (const [a, b] of EDGES) line(ctx, [GRAPH[a].slice(0, 2), GRAPH[b].slice(0, 2)], 5, c.line);
    faded(ctx, end, () => route.slice(1).forEach((to, i) => {
      const p = smooth((loop - 0.4 - i * 0.7) / 0.6);
      const from = GRAPH[route[i]].slice(0, 2);
      if (p > 0) line(ctx, [from, mixPoint(from, GRAPH[to].slice(0, 2), p)], 9, c.tones.green);
    }));
    GRAPH.forEach(([x, y, name], i) => {
      const k = route.indexOf(i);
      const on = k < 0 ? 0 : smooth((loop - 0.2 - k * 0.7) / 0.3) * end;
      dot(ctx, x, y, 21, c.accent);
      dot(ctx, x, y, 16.5, c.panel);
      faded(ctx, on, () => dot(ctx, x, y, 21, c.tones.green));
      words(ctx, name, x, y + 7.5, 21, on > 0.5 ? c.bg : c.text, family);
    });
  },

  sorting(ctx, t, c, family) {
    // Neighbours swap until every bar is in order.
    const beat = 0.55;
    const own = chosen()?.list;
    const { START, SWAPS } = own ? sorted(own) : USUAL;
    const [step, high] = own ? [184 / own.length, 150 / Math.max(...own, 1)] : [32, 0];
    const total = SWAPS.length * beat + 2;
    const loop = t % total;
    const k = Math.floor(loop / beat - 0.5);
    const p = smooth((loop / beat - 0.5 - k) / 0.7);
    const before = k <= 0 || !SWAPS.length ? START : SWAPS[Math.min(k, SWAPS.length) - 1];
    const after = k < 0 || !SWAPS.length ? START : SWAPS[Math.min(k, SWAPS.length - 1)];
    const done = k >= SWAPS.length;
    before.forEach((v, i) => {
      const to = after.indexOf(v);
      const x = own ? -92 + step / 2 + (i + (to - i) * p) * step : -80 + (i + (to - i) * p) * 32;
      const h = own ? 14 + own[v] * high : 24 + v * 24;
      if (own) fit(ctx, String(own[v]), x, 78 - h, 17, step - 3, c.text, family);
      box(ctx, x - (own ? step * 0.38 : 12), 84 - h, own ? step * 0.76 : 24, h, [6, 6, 0, 0], done ? c.tones.green : to !== i ? c.hot : c.accent);
    });
    line(ctx, [[-96, 88], [96, 88]], 6, c.text);
  },

  search(ctx, t, c, family) {
    // Binary search: half of the values are dropped at every step.
    const own = chosen();
    const values = own?.list ?? [2, 5, 8, 11, 14, 17, 20];
    const steps = own?.steps ?? [[0, 6, 3], [4, 6, 5], [4, 4, 4]];
    const end = steps.length - 1;
    const loop = t % (end * 1.3 + 2.4);
    const s = Math.min(end, Math.floor(loop / 1.3));
    const p = smooth((loop - s * 1.3) / 0.45);
    const [lo, hi, mid] = steps[s];
    const from = s ? steps[s - 1][2] : mid;
    const gap = Math.min(30, 189 / values.length);
    const x = (i) => (i - (values.length - 1) / 2) * gap;
    const [found, find] = [s === end && loop > end * 1.3 + 0.5, own?.find ?? 14];
    if (found && values[mid] !== find) cross(ctx, 66, -68, 11, 7, c.tones.red);
    words(ctx, `${find} ?`, 0, -58, 32, c.hot, family);
    values.forEach((v, i) => {
      const inside = i >= lo && i <= hi;
      const was = !s || (i >= steps[s - 1][0] && i <= steps[s - 1][1]);
      const hit = found && i === mid && v === find;
      faded(ctx, inside ? 1 : was ? 1 - 0.75 * p : 0.25, () => {
        box(ctx, x(i) - gap / 2 + 1, -34, gap - 2, 44, 5, hit ? c.tones.green : c.accent);
        if (!hit) box(ctx, x(i) - gap / 2 + 4, -31, gap - 8, 38, 3, c.panel);
        fit(ctx, String(v), x(i), -6, 15, gap - 7, hit ? c.bg : c.text, family);
      });
    });
    magnifier(ctx, x(from) + (x(mid) - x(from)) * p, 46 + wave(t, 1.3) * 2, 22, c.text);
  },

  hash(ctx, t, c, family) {
    // The hash function decides which bucket a key goes to.
    const loop = t % 1.8;
    const own = chosen();
    const n = Math.floor(t / 1.8) % (own?.list.length ?? 3);
    const bucket = (own?.places ?? [2, 0, 3])[n];
    if (own) faded(ctx, during(loop, 0.05, 1.75, 0.12), () => fit(ctx, own.list[n], -56, -54, 21, 78, c.hot, family));
    const y = (i) => -66 + i * 44;
    line(ctx, [[-90, 0], [-40, 0]], 5, c.line);
    for (let i = 0; i < 4; i++) {
      line(ctx, [[-14, 0], [44, y(i)]], 4, c.line);
      const got = i === bucket ? smooth((loop - 1.1) / 0.15) * smooth((1.8 - loop) / 0.25) : 0;
      box(ctx, 42, y(i) - 18, 54, 36, 7, c.accent);
      box(ctx, 47, y(i) - 13, 44, 26, 4, c.panel);
      faded(ctx, got, () => box(ctx, 42, y(i) - 18, 54, 36, 7, c.accent));
      words(ctx, String(i), 69, y(i) + 7, 20, got > 0.5 ? c.onAccent : c.dim, family);
    }
    const into = clamp(loop / 0.5);
    const out = clamp((loop - 0.7) / 0.45);
    if (into < 1) faded(ctx, smooth(into / 0.3), () => dot(ctx, -92 + smooth(into) * 50, 0, 10, c.hot));
    if (out > 0 && out < 1) dot(ctx, -14 + smooth(out) * 58, y(bucket) * smooth(out), 10, c.hot);
    at(ctx, -22, 0, 1 + 0.08 * during(loop, 0.4, 0.8, 0.15), () => {
      box(ctx, -28, -32, 56, 64, 12, c.text);
      words(ctx, '#', 0, 15, 44, c.bg, family);
    });
  },

  loop(ctx, t, c, family) {
    // The arrow goes round and the counter goes up.
    const n = Math.floor(t / 1.2);
    const a = (t / 1.2) * TAU - Math.PI / 2;
    ring(ctx, 0, 0, 72, 12, c.panel);
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 72, a - 4.4, a);
    ctx.stroke();
    arrow(ctx, Math.cos(a + 0.14) * 72, Math.sin(a + 0.14) * 72, a + Math.PI / 2 + 0.12, 28, 12, c.accent);
    const own = chosen();
    fit(ctx, own ? `${own.name} = ${own.list[n % own.list.length]}` : `i = ${n % 10}`, 0, 12, 34, 112, c.text, family);
  },

  recursion(ctx, t, c) {
    // The same frame inside itself, again and again.
    const beat = t / 1.4;
    const n = Math.floor(beat);
    const p = beat - n;
    for (let k = 0; k < 8; k++) {
      const s = Math.pow(0.66, k - p);
      const size = 146 * s;
      const color = (k + n) % 2 ? c.accent : c.hot;
      faded(ctx, k ? 1 : clamp(1 - p * 2.2), () => {
        box(ctx, -size / 2, -size / 2, size, size, 12 * s, color);
        const inner = size * 0.88;
        box(ctx, -inner / 2, -inner / 2, inner, inner, 9 * s, c.panel);
      });
    }
    dot(ctx, 0, 0, 3, c.text);
  },

  binary(ctx, t, c, family) {
    // Bits flip one after another while a line reads them.
    const own = chosen();
    if (own) {
      // The bits of a number, up to 8 in a row, and the number below.
      const rows = own.bits.length > 8 ? [own.bits.slice(0, -8), own.bits.slice(-8)] : [own.bits];
      const w = Math.min(38, 190 / Math.max(...rows.map((r) => r.length)));
      const lit = Math.floor(t * 4) % (own.bits.length + 3);
      let k = 0;
      rows.forEach((row, y) => [...row].forEach((bit, x) => {
        const [px, py, on] = [((x - (row.length - 1) / 2) + (rows.length > 1 && !y ? (8 - row.length) / 2 : 0)) * w, (rows.length > 1 ? -58 : -34) + y * 46, k++ === lit];
        box(ctx, px - w / 2 + 1.5, py - 20, w - 3, 40, 6, on ? c.accent : c.panel);
        words(ctx, bit, px, py + 9, Math.min(26, w * 0.85), on ? c.onAccent : bit === '1' ? c.text : c.dim, family);
      }));
      fit(ctx, `= ${own.number}`, 0, 66, 42, 180, c.hot, family);
      return;
    }
    const scan = Math.floor(t * 4) % 5;
    for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) {
      const id = x * 7 + y * 13;
      const bit = (Math.floor(t * 0.9 + id * 0.37) * 5 + id) % 3 ? 1 : 0;
      const on = x === scan;
      box(ctx, -96 + x * 39, -80 + y * 41, 35, 37, 6, on ? c.accent : c.panel);
      words(ctx, String(bit), -78.5 + x * 39, -52 + y * 41, 27, on ? c.onAccent : bit ? c.text : c.dim, family);
    }
  },

  cpu(ctx, t, c, family) {
    // Signals run through the pins and the core works.
    for (let side = 0; side < 4; side++) {
      ctx.save();
      ctx.rotate((side * TAU) / 4);
      for (let i = 0; i < 4; i++) {
        const x = -39 + i * 26;
        line(ctx, [[x, -60], [x, -92]], 7, c.line);
        const p = (t / 1.2 + i * 0.31 + side * 0.17) % 1;
        const y = (i + side) % 2 ? -62 - p * 30 : -92 + p * 30;
        faded(ctx, Math.sin(p * Math.PI), () => dot(ctx, x, y, 6, c.hot));
      }
      ctx.restore();
    }
    const work = 0.5 + 0.5 * wave(t, 1.2);
    box(ctx, -64, -64, 128, 128, 14, c.accent);
    box(ctx, -56, -56, 112, 112, 9, c.panel);
    faded(ctx, 0.15 + 0.35 * work, () => box(ctx, -43, -43, 86, 86, 9, c.accent));
    words(ctx, 'CPU', 0, 13, 35, c.text, family);
  },

  memory(ctx, t, c) {
    // Data is written to one chip after another.
    const now = Math.floor(t / 0.7) % 5;
    const p = (t % 0.7) / 0.7;
    box(ctx, -96, -26, 192, 76, 8, c.accent);
    box(ctx, -90, -20, 180, 64, 5, c.panel);
    for (let i = 0; i < 5; i++) {
      const x = -72 + i * 36;
      box(ctx, x - 14, -10, 28, 42, 4, c.line);
      faded(ctx, i === now ? smooth((p - 0.45) / 0.2) : i === (now + 4) % 5 ? 1 - p : 0, () => box(ctx, x - 14, -10, 28, 42, 4, c.tones.green));
    }
    for (let i = 0; i < 12; i++) if (i !== 5) box(ctx, -88 + i * 15, 52, 10, 18, 2, c.accent);
    const x = -72 + now * 36;
    faded(ctx, smooth(p / 0.15) * smooth((0.62 - p) / 0.12), () => box(ctx, x - 9, -84 + smooth(p / 0.6) * 58, 18, 18, 4, c.hot));
  },

  threads(ctx, t, c) {
    // Three workers run at the same time, each at its own speed.
    [[2.1, c.accent], [1.5, c.tones.green], [2.8, c.tones.pink]].forEach(([speed, color], i) => {
      const y = -58 + i * 58;
      const p = (t % speed) / speed;
      box(ctx, -96, y - 20, 192, 40, 20, c.panel);
      line(ctx, [[-76, y], [76, y]], 5, c.line);
      line(ctx, [[-76, y], [-76 + 152 * p, y]], 8, color);
      at(ctx, -76 + 152 * p, y, 1, () => gear(ctx, 0, 0, 19, 8, t * (6 / speed), color, c.panel));
    });
  },

  compiler(ctx, t, c, family) {
    // Source code goes in and machine code comes out.
    const loop = t % 2.4;
    const sheet = (x) => { box(ctx, x - 30, -52, 60, 104, 8, c.text); box(ctx, x - 25, -47, 50, 94, 4, c.panel); };
    sheet(-66);
    sheet(66);
    [[30, c.accent], [38, c.code.str], [24, c.code.fn], [36, c.code.str], [20, c.accent]].forEach(([w, color], i) => {
      faded(ctx, i === Math.floor(t / 2.4) % 5 ? 0.3 + 0.7 * smooth((loop - 1.9) / 0.4) : 1, () => box(ctx, -85, -37 + i * 17, w, 7, 3, color));
    });
    ['0110', '1001', '1100', '0101', '1010'].forEach((s, i) => {
      const fresh = i === Math.floor(t / 2.4) % 5;
      faded(ctx, fresh ? smooth((loop - 1.6) / 0.3) : 1, () => words(ctx, s, 66, -28 + i * 17, 15, fresh ? c.tones.green : c.text, family));
    });
    const p = loop / 1.7;
    if (p < 1) faded(ctx, during(p, 0, 1, 0.12), () => box(ctx, -58 + smooth(p) * 112, -4, 22, 8, 4, c.hot));
    gear(ctx, 0, 0, 33, 9, t * 1.8, c.accent, c.bg);
  },
};
