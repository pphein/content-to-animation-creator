// Moving drawings for DevOps, SRE and system engineering. Same rules as motion.js.
import { TAU, arrow, at, box, clamp, cross, dot, during, faded, line, mixPoint, ring, shape, smooth, tick, wave, words, chosen, fit } from './motion-parts.js';

const hexagon = (x, y, r) => Array.from({ length: 6 }, (_, i) => [x + Math.cos((i * TAU) / 6 + Math.PI / 6) * r, y + Math.sin((i * TAU) / 6 + Math.PI / 6) * r]);

function rack(ctx, x, y, w, h, on, c) {
  box(ctx, x - w / 2, y - h / 2, w, h, 7, c.accent);
  box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 4, c.panel);
  faded(ctx, on, () => box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 4, c.accent));
  for (let i = 0; i < 3; i++) {
    const ly = y - h / 4 + (i * h) / 4;
    line(ctx, [[x - w / 4, ly], [x + w / 16, ly]], 4, on > 0.5 ? c.onAccent : c.dim);
    dot(ctx, x + w / 4, ly, 3.6, on > 0.5 ? c.onAccent : c.tones.green);
  }
}

function crate(ctx, x, y, color, c) {
  box(ctx, x - 33, y - 19, 66, 38, 4, color);
  for (let i = 0; i < 5; i++) line(ctx, [[x - 22 + i * 11, y - 10], [x - 22 + i * 11, y + 10]], 3.5, c.bg);
}

export const OPS = {
  pipeline(ctx, t, c, family) {
    // Build, test and deploy run one after another.
    const loop = t % 5.5;
    const end = smooth((5.5 - loop) / 0.3);
    line(ctx, [[-68, -12], [68, -12]], 9, c.line);
    const far = clamp((loop - 1.1) / 0.4) + clamp((loop - 2.5) / 0.4);
    faded(ctx, end, () => { if (far > 0) line(ctx, [[-68, -12], [-68 + far * 68, -12]], 9, c.tones.green); });
    ['Build', 'Test', 'Deploy'].forEach((name, i) => {
      const x = -68 + i * 68;
      const start = 0.2 + i * 1.4;
      const run = during(loop, start, start + 0.95, 0.1);
      const done = smooth((loop - start - 0.9) / 0.2) * end;
      dot(ctx, x, -12, 28, c.accent);
      dot(ctx, x, -12, 22, c.panel);
      faded(ctx, run, () => {
        ctx.strokeStyle = c.hot;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(x, -12, 13, t * 7, t * 7 + 4);
        ctx.stroke();
      });
      if (done > 0) at(ctx, x, -12, done, () => { dot(ctx, 0, 0, 28, c.tones.green); tick(ctx, 0, 0, 13, 7, c.bg); });
      words(ctx, name, x, 46, 17, c.text, family);
    });
  },

  devops(ctx, t, c, family) {
    // Work goes round and round between development and operations.
    const spot = (a) => { const d = 1 + Math.sin(a) ** 2; return [(94 * Math.cos(a)) / d, (118 * Math.sin(a) * Math.cos(a)) / d]; };
    const part = (from, to) => Array.from({ length: 41 }, (_, i) => spot(from + ((to - from) * i) / 40));
    line(ctx, part(Math.PI / 2, (Math.PI * 3) / 2), 17, c.accent);
    line(ctx, part(-Math.PI / 2, Math.PI / 2), 17, c.tones.green);
    const a = (t / 4) * TAU;
    for (let i = 5; i >= 0; i--) faded(ctx, 1 - i * 0.16, () => dot(ctx, ...spot(a - i * 0.07), 11 - i, c.text));
    words(ctx, 'DEV', -54, 7, 19, c.text, family);
    words(ctx, 'OPS', 54, 7, 19, c.text, family);
  },

  container(ctx, t, c) {
    // A crane puts one container on the others.
    const loop = t % 5;
    const down = smooth((loop - 0.3) / 1.2);
    const free = smooth((loop - 1.7) / 0.8);
    const end = smooth((5 - loop) / 0.4);
    line(ctx, [[-90, 90], [-90, -90], [74, -90]], 8, c.text);
    line(ctx, [[-90, -58], [-58, -90]], 6, c.text);
    line(ctx, [[-96, 90], [96, 90]], 8, c.text);
    crate(ctx, -20, 66, c.tones.blue, c);
    crate(ctx, 50, 66, c.accent, c);
    const y = -56 + down * 82;
    const hook = free > 0 ? 7 - free * 72 : y - 19;
    line(ctx, [[15, -90], [15, hook - 8]], 4, c.dim);
    faded(ctx, 1 - free, () => line(ctx, [[-10, y - 19], [15, hook - 8], [40, y - 19]], 4, c.dim));
    dot(ctx, 15, hook - 8, 6, c.text);
    faded(ctx, end * smooth(loop / 0.3), () => crate(ctx, 15, y, c.tones.green, c));
  },

  cluster(ctx, t, c) {
    // One part fails, and the cluster starts it again.
    const loop = t % 5;
    const n = Math.floor(t / 5) % 6;
    const spots = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i * TAU) / 6) * 62, Math.sin((i * TAU) / 6) * 62])];
    spots.forEach(([x, y], i) => {
      const sick = i === n + 1;
      const down = sick ? during(loop, 1, 2.6, 0.2) : 0;
      const fresh = sick ? during(loop, 2.6, 4.2, 0.3) : 0;
      const size = 1 - 0.2 * down + 0.1 * during(loop, 2.6, 3, 0.15) * (sick ? 1 : 0);
      at(ctx, x, y, size, () => {
        shape(ctx, hexagon(0, 0, 33), down > 0.5 ? c.tones.red : fresh > 0.3 ? c.tones.green : c.accent);
        shape(ctx, hexagon(0, 0, 26), c.panel);
        if (down > 0.5 && loop > 1.7) {
          ctx.strokeStyle = c.hot;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, 11, t * 7, t * 7 + 4.2);
          ctx.stroke();
        } else if (down > 0.5) cross(ctx, 0, 0, 9, 6, c.tones.red);
        else if (i === 0) { for (let k = 0; k < 3; k++) line(ctx, [[-12, -9 + k * 9], [12, -9 + k * 9]], 4, c.text); }
        else dot(ctx, 0, 0, 9 + wave(t, 1.6, i * 0.17), fresh > 0.3 ? c.tones.green : c.accent);
      });
    });
  },

  deploy(ctx, t, c) {
    // A rocket starts and flies past the stars.
    const loop = t % 5;
    const fly = smooth((loop - 0.8) / 1);
    const gone = clamp((loop - 3.9) / 0.6);
    for (let i = 0; i < 9; i++) {
      const y = ((i * 47 + t * (20 + 150 * fly)) % 190) - 95;
      const x = ((i * 71) % 180) - 90;
      faded(ctx, 0.35 + 0.5 * fly, () => line(ctx, [[x, y], [x, y - 12 * fly]], 4, c.dim));
    }
    const shake = (1 - fly) * smooth(loop / 0.4) * wave(t, 0.09) * 1.8;
    faded(ctx, smooth(loop / 0.25) * (1 - gone), () => at(ctx, shake, 6 - 10 * fly - gone * gone * 110 + wave(t, 1.3) * 3 * fly, 1, () => {
      const flame = 24 + 22 * fly + wave(t, 0.13) * 6;
      shape(ctx, [[-17, 44], [17, 44], [0, 46 + flame]], c.hot);
      shape(ctx, [[-8, 44], [8, 44], [0, 45 + flame * 0.55]], c.text);
      for (const s of [-1, 1]) shape(ctx, [[s * 20, 6], [s * 46, 40], [s * 42, 52], [s * 18, 42]], c.accent);
      ctx.fillStyle = c.text;
      ctx.beginPath();
      ctx.moveTo(0, -84);
      ctx.bezierCurveTo(36, -48, 32, 10, 20, 46);
      ctx.lineTo(-20, 46);
      ctx.bezierCurveTo(-32, 10, -36, -48, 0, -84);
      ctx.fill();
      dot(ctx, 0, -22, 15, c.accent);
      dot(ctx, 0, -22, 9.5, c.panel);
    }));
  },

  rollback(ctx, t, c, family) {
    // Version 2 breaks, so version 1 comes back.
    const loop = t % 5;
    const bad = loop > 0.8 && loop < 2.3;
    const old = loop >= 2.3 && loop < 4.7;
    const turn = smooth((loop - 1.4) / 0.9);
    const color = bad ? c.tones.red : old ? c.tones.green : c.accent;
    const shake = during(loop, 0.8, 1.3, 0.1) * wave(t, 0.1) * 4;
    const a = -Math.PI / 2 + 0.5 - turn * TAU;
    ctx.strokeStyle = c.line;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 78, a, a + 5.2);
    ctx.stroke();
    arrow(ctx, Math.cos(a - 0.12) * 78, Math.sin(a - 0.12) * 78, a - Math.PI / 2 - 0.1, 26, 11, c.line);
    at(ctx, shake, 0, 1 + 0.1 * during(loop, 2.3, 2.7, 0.15), () => {
      box(ctx, -44, -36, 88, 72, 12, color);
      box(ctx, -37, -29, 74, 58, 7, c.panel);
      words(ctx, old ? 'v1' : 'v2', 0, 13, 38, color, family);
    });
  },

  monitoring(ctx, t, c) {
    // A live graph with a peak from time to time.
    box(ctx, -96, -80, 192, 138, 14, c.text);
    box(ctx, -88, -72, 176, 122, 8, c.panel);
    for (const y of [-40, -8, 24]) line(ctx, [[-80, y], [80, y]], 2.5, c.line);
    const value = (s) => { const k = ((s % 2.2) + 2.2) % 2.2; return 14 - 5 * Math.sin(s * 5) - 52 * Math.exp(-((k - 1.1) ** 2) / 0.012) + 20 * Math.exp(-((k - 1.3) ** 2) / 0.008); };
    const points = Array.from({ length: 81 }, (_, i) => [-80 + i * 1.9, value(t - (80 - i) * 0.03)]);
    line(ctx, points, 6, c.tones.green);
    const [x, y] = points[80];
    faded(ctx, 0.35, () => dot(ctx, x, y, 11 + 3 * wave(t, 0.8), c.hot));
    dot(ctx, x, y, 7, c.hot);
    box(ctx, -13, 58, 26, 18, 0, c.line);
    line(ctx, [[-38, 82], [38, 82]], 10, c.line);
  },

  alert(ctx, t, c) {
    // A warning light turns.
    const spin = (t / 1.4) * TAU;
    for (const side of [0, Math.PI]) {
      const width = Math.cos(spin + side);
      if (width > 0.05) faded(ctx, width * 0.75, () => { for (const s of [-1, 1]) shape(ctx, [[s * 34, -14], [s * 98, -14 - 40 * width], [s * 98, 26 * width], [s * 34, 6]], c.hot); });
    }
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i - 1) * 0.5;
      faded(ctx, 0.3 + 0.7 * Math.max(0, Math.cos(spin)), () => line(ctx, [[Math.cos(a) * 72, -8 + Math.sin(a) * 72], [Math.cos(a) * 88, -8 + Math.sin(a) * 88]], 8, c.tones.red));
    }
    ctx.fillStyle = c.tones.red;
    ctx.beginPath();
    ctx.arc(0, -10, 46, Math.PI, 0);
    ctx.lineTo(46, 46);
    ctx.lineTo(-46, 46);
    ctx.fill();
    const x = Math.sin(spin) * 24;
    faded(ctx, 0.45 + 0.4 * Math.cos(spin), () => box(ctx, x - 9, -34, 18, 72, 9, c.text));
    box(ctx, -66, 46, 132, 34, 9, c.text);
  },

  balancer(ctx, t, c) {
    // Requests are shared out between three servers.
    const beat = t / 0.9;
    const n = Math.floor(beat);
    const p = beat - n;
    const xs = [-66, 0, 66];
    line(ctx, [[0, -96], [0, -56]], 5, c.line);
    for (const x of xs) line(ctx, [[0, -40], [x, 40]], 5, c.line);
    const send = (k, q) => {
      if (q < 0 || q > 1) return;
      const [x, y] = q < 0.3 ? [0, -96 + (q / 0.3) * 50] : mixPoint([0, -40], [xs[((k % 3) + 3) % 3], 34], smooth((q - 0.3) / 0.7));
      dot(ctx, x, y, 9, c.hot);
    };
    send(n, p);
    shape(ctx, [[0, -76], [38, -42], [0, -8], [-38, -42]], c.accent);
    shape(ctx, [[0, -66], [27, -42], [0, -18], [-27, -42]], c.panel);
    for (const s of [-1, 0, 1]) line(ctx, [[0, -48], [s * 11, -34]], 4, c.text);
    xs.forEach((x, i) => rack(ctx, x, 62, 54, 62, i === (n + 2) % 3 ? 1 - p : i === n % 3 ? smooth((p - 0.85) / 0.15) : 0, c));
  },

  scaling(ctx, t, c) {
    // More load, more servers. Less load, fewer servers.
    const load = 0.5 - 0.5 * Math.cos((t / 6) * TAU);
    box(ctx, -92, -92, 184, 30, 15, c.text);
    box(ctx, -86, -86, 172, 18, 9, c.panel);
    box(ctx, -86, -86, 18 + 154 * load, 18, 9, load > 0.75 ? c.tones.red : load > 0.4 ? c.tones.yellow : c.tones.green);
    for (let i = 0; i < 6; i++) {
      const x = -62 + (i % 3) * 62;
      const y = -14 + Math.floor(i / 3) * 70;
      ctx.setLineDash([7, 7]);
      ctx.strokeStyle = c.line;
      ctx.lineWidth = 3;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.roundRect(x - 25, y - 29, 50, 58, 7);
      ctx.stroke();
      ctx.setLineDash([]);
      const own = chosen();
      const p = own ? smooth(own.from + (own.to - own.from) * load - i) : i ? smooth((load - i * 0.15) / 0.1) : 1;
      if (p > 0) faded(ctx, p, () => at(ctx, x, y, 0.6 + 0.4 * p, () => rack(ctx, 0, 0, 54, 62, 0, c)));
    }
  },

  logs(ctx, t, c) {
    // New lines come in from below. Now and then one is an error.
    box(ctx, -92, -92, 184, 184, 14, c.text);
    box(ctx, -84, -84, 168, 168, 8, c.panel);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-84, -84, 168, 168, 8);
    ctx.clip();
    const beat = t / 0.6;
    const n = Math.floor(beat);
    const p = smooth((beat - n) / 0.5);
    for (let i = 0; i < 8; i++) {
      const id = n + i;
      const y = -64 + (i - p) * 24;
      const kind = id % 7 === 5 ? c.tones.red : id % 4 === 2 ? c.tones.yellow : c.tones.green;
      if (kind === c.tones.red) faded(ctx, 0.22, () => box(ctx, -84, y - 12, 168, 24, 0, kind));
      box(ctx, -72, y - 6, 28, 12, 4, kind);
      box(ctx, -34, y - 4, 50 + ((id * 37) % 52), 8, 4, kind === c.tones.red ? c.text : c.dim);
    }
    ctx.restore();
  },

  cache(ctx, t, c, family) {
    // The first request goes to the database. The next ones are answered at once.
    const loop = t % 5;
    line(ctx, [[-88, 0], [80, 0]], 5, c.line);
    const slow = loop < 2.8;
    const q = slow ? loop / 2.6 : ((loop - 2.8) % 1.1) / 0.8;
    const far = slow ? 150 : 72;
    if (q < 1) {
      const back = q > 0.5;
      const x = -90 + far * (1 - Math.abs(2 * smooth(q) - 1));
      faded(ctx, during(q, 0, 1, 0.08), () => dot(ctx, x, 0, 10, back ? c.tones.green : c.hot));
    }
    const hit = slow ? 0 : during(q, 0.35, 0.75, 0.12);
    // Database
    for (let i = 2; i >= 0; i--) {
      box(ctx, 50, -34 + i * 23, 46, 20, 6, c.accent);
      box(ctx, 54, -30 + i * 23, 38, 12, 3, c.panel);
    }
    at(ctx, -14, 0, 1 + 0.08 * hit, () => {
      box(ctx, -34, -42, 68, 84, 14, c.accent);
      box(ctx, -27, -35, 54, 70, 8, c.panel);
      faded(ctx, hit, () => box(ctx, -27, -35, 54, 70, 8, c.accent));
      shape(ctx, [[6, -28], [-17, 6], [-2, 6], [-6, 28], [17, -7], [2, -7]], hit > 0.5 ? c.onAccent : loop > 1.7 ? c.tones.green : c.dim);
    });
    words(ctx, slow ? 'MISS' : 'HIT', -14, -60, 26, slow ? c.hot : c.tones.green, family);
  },

  disk(ctx, t, c) {
    // The disk spins while the arm reads.
    box(ctx, -76, -96, 152, 192, 16, c.text);
    box(ctx, -69, -89, 138, 178, 10, c.panel);
    ctx.save();
    ctx.translate(-4, -22);
    dot(ctx, 0, 0, 60, c.accent);
    for (const r of [49, 37]) ring(ctx, 0, 0, r, 2.5, c.panel);
    ctx.rotate(t * 5);
    ctx.fillStyle = c.panel;
    for (const a of [0, Math.PI]) faded(ctx, 0.3, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 58, a, a + 0.5); ctx.fill(); });
    dot(ctx, 0, 0, 17, c.panel);
    dot(ctx, 9, 0, 3, c.accent);
    ctx.restore();
    ctx.save();
    ctx.translate(46, 62);
    ctx.rotate(-0.42 + 0.17 * wave(t, 1.9) + 0.06 * wave(t, 0.6));
    line(ctx, [[0, 0], [0, -76]], 8, c.hot);
    shape(ctx, [[-6, -72], [6, -72], [0, -90]], c.hot);
    dot(ctx, 0, 0, 14, c.hot);
    dot(ctx, 0, 0, 5, c.panel);
    ctx.restore();
    dot(ctx, -50, 70, 7, Math.floor(t * 7) % 3 ? c.tones.green : c.line);
  },

  clock(ctx, t, c) {
    // The hands turn quickly.
    dot(ctx, 0, 0, 90, c.accent);
    dot(ctx, 0, 0, 80, c.panel);
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12;
      line(ctx, [[Math.sin(a) * (i % 3 ? 68 : 60), -Math.cos(a) * (i % 3 ? 68 : 60)], [Math.sin(a) * 71, -Math.cos(a) * 71]], i % 3 ? 4 : 7, i % 3 ? c.dim : c.text);
    }
    const own = chosen();
    if (own) {
      const [m, h] = [(own.minute / 60) * TAU, ((own.hour % 12) / 12 + own.minute / 720) * TAU];
      const set = smooth(t / 0.9); // the hands turn to the time
      line(ctx, [[0, 0], [Math.sin(h * set) * 38, -Math.cos(h * set) * 38]], 10, c.text);
      line(ctx, [[0, 0], [Math.sin(m * set) * 56, -Math.cos(m * set) * 56]], 7, c.text);
      const s = (Math.floor(t) + smooth((t % 1) / 0.2)) * (TAU / 60);
      line(ctx, [[0, 0], [Math.sin(s) * 60, -Math.cos(s) * 60]], 3, c.hot);
      dot(ctx, 0, 0, 9, c.hot);
      return;
    }
    const a = (t / 3) * TAU;
    line(ctx, [[0, 0], [Math.sin(1 + a / 12) * 36, -Math.cos(1 + a / 12) * 36]], 10, c.text);
    line(ctx, [[0, 0], [Math.sin(a) * 56, -Math.cos(a) * 56]], 7, c.hot);
    dot(ctx, 0, 0, 9, c.hot);
  },

  config(ctx, t, c) {
    // Sliders move and a switch is turned on.
    box(ctx, -92, -88, 184, 176, 16, c.text);
    box(ctx, -84, -80, 168, 160, 10, c.panel);
    [[4.2, 0.1], [3.1, 0.6]].forEach(([period, shift], i) => {
      const y = -46 + i * 46;
      const x = -62 + 124 * (0.5 + 0.42 * wave(t, period, shift));
      line(ctx, [[-62, y], [62, y]], 8, c.line);
      line(ctx, [[-62, y], [x, y]], 8, c.accent);
      dot(ctx, x, y, 14, c.accent);
      dot(ctx, x, y, 7, c.panel);
    });
    const on = during(t % 4, 1, 3.6, 0.3);
    box(ctx, -66, 32, 62, 32, 16, c.line);
    faded(ctx, on, () => box(ctx, -66, 32, 62, 32, 16, c.tones.green));
    dot(ctx, -50 + 30 * on, 48, 11.5, c.text);
    line(ctx, [[14, 48], [60, 48]], 8, c.dim);
  },
};
