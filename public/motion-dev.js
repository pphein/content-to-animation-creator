// Moving drawings for programming languages, frameworks and the work of a developer.
// Same rules as motion.js.
import { TAU, arrow, at, box, clamp, dot, during, faded, line, mixPoint, ring, smooth, tick, cross, wave, wordOf, words, chosen, fit } from './motion-parts.js';

// A box with a border, filled while `on` goes from 0 to 1.
function tile(ctx, x, y, w, h, on, c, color = c.accent) {
  box(ctx, x - w / 2, y - h / 2, w, h, 8, color);
  box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5, c.panel);
  faded(ctx, on, () => box(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 5, color));
}
const label = (ctx, text, x, y, size, on, c, family) => words(ctx, text, x, y + size * 0.35, size, on > 0.5 ? c.onAccent : c.text, family);
// A window of a browser with three dots at the top.
function browser(ctx, x, y, w, h, c) {
  box(ctx, x, y, w, h, 9, c.text);
  box(ctx, x + 4, y + 16, w - 8, h - 20, 5, c.panel);
  [c.tones.red, c.tones.yellow, c.tones.green].forEach((color, i) => dot(ctx, x + 11 + i * 9, y + 8.5, 3, color));
}

const JOBS_OF_GO = [1.5, 2.3, 1.1, 1.9]; // seconds
const NODES_OF_APP = [[0, -68, 'App'], [-50, 0, 'Nav'], [42, 0, 'List'], [8, 68, 'Item'], [74, 68, 'Item']];
const PARENT = [-1, 0, 0, 2, 2];
const STAGES = ['Plan', 'Design', 'Code', 'Test', 'Ship', 'Learn'];

export const DEV = {
  goroutines(ctx, t, c, family) {
    // main starts four jobs. They run at the same time and end when they are done.
    const loop = t % 4.4;
    tile(ctx, -66, 0, 56, 40, smooth(loop / 0.2) * smooth((0.7 - loop) / 0.3), c);
    label(ctx, 'main', -66, 0, 17, 0, c, family);
    JOBS_OF_GO.forEach((time, i) => {
      const y = -66 + i * 44;
      const go = smooth((loop - 0.25 - i * 0.08) / 0.3);
      if (go > 0) line(ctx, [[-36, 0], mixPoint([-36, 0], [-12, y], go)], 4, c.line);
      const p = clamp((loop - 0.6) / time);
      faded(ctx, go, () => {
        box(ctx, -8, y - 13, 78, 26, 13, c.line);
        box(ctx, -5, y - 10, 72, 20, 10, c.panel);
        if (p > 0) box(ctx, -5, y - 10, Math.max(20, 72 * p), 20, 10, p < 1 ? c.accent : c.tones.green);
      });
      faded(ctx, smooth((p - 0.98) / 0.02), () => tick(ctx, 86, y, 9, 5, c.tones.green));
    });
  },

  channel(ctx, t, c, family) {
    // Values go through a pipe from one goroutine to the other.
    const beat = t / 1.6;
    const p = beat % 1;
    const own = chosen()?.list;
    const n = own ? own[Math.floor(beat) % own.length] : Math.floor(beat) % 9 + 1;
    tile(ctx, -72, 0, 48, 64, during(p, 0, 0.25, 0.1), c);
    tile(ctx, 72, 0, 48, 64, during(p, 0.78, 1, 0.1), c, c.tones.green);
    box(ctx, -46, -23, 92, 46, 9, c.line);
    box(ctx, -46, -17, 92, 34, 5, c.panel);
    const x = -60 + 120 * smooth((p - 0.12) / 0.7);
    faded(ctx, during(p, 0.08, 0.86, 0.08), () => { dot(ctx, x, 0, 15, c.hot); fit(ctx, String(n), x, 6.5, 19, 26, c.bg, family); });
    words(ctx, 'ch <-', -62, 62, 20, c.text, family);
    words(ctx, '<-ch', 68, 62, 20, c.text, family);
    words(ctx, 'channel', 0, -40, 18, c.dim, family);
  },

  eventloop(ctx, t, c, family) {
    // The loop takes the next job from the queue when the stack is empty.
    const beat = t / 2;
    const p = beat % 1;
    const n = Math.floor(beat);
    const colors = [c.accent, c.tones.green, c.hot];
    line(ctx, [[-88, -78], [-88, 18], [-34, 18], [-34, -78]], 6, c.text);
    words(ctx, 'stack', -61, -84, 16, c.dim, family);
    ring(ctx, 40, -28, 38, 7, c.line);
    const a = t * 2.4;
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(40, -28, 38, a, a + 1.7);
    ctx.stroke();
    arrow(ctx, 40 + Math.cos(a + 1.75) * 38, -28 + Math.sin(a + 1.75) * 38, a + 1.75 + Math.PI / 2 + 0.15, 14, 7, c.accent);
    words(ctx, 'loop', 40, -22, 19, c.text, family);
    box(ctx, -90, 50, 180, 40, 8, c.line);
    box(ctx, -86, 54, 172, 32, 5, c.panel);
    words(ctx, 'queue', 62, 44, 16, c.dim, family);
    const move = smooth((p - 0.1) / 0.35);
    for (let i = 1; i < 4; i++) box(ctx, -80 + (i - move) * 44, 59, 38, 22, 5, colors[(n + i) % 3]);
    faded(ctx, smooth((p - 0.55) / 0.15), () => box(ctx, 52, 59, 26, 22, 5, colors[(n + 4) % 3]));
    // The first one goes up to the stack, runs and is gone.
    const [x, y] = mixPoint([-80, 59], [-80, -10], move);
    faded(ctx, smooth((0.95 - p) / 0.12), () => {
      box(ctx, x, y, 38, 22, 5, colors[n % 3]);
      if (p > 0.45) line(ctx, [[-74, y + 11], [-74 + 26 * clamp((p - 0.45) / 0.38), y + 11]], 4, c.bg);
    });
  },

  promise(ctx, t, c, family) {
    // pending, then fulfilled. Every third one is rejected.
    const loop = t % 3;
    const bad = Math.floor(t / 3) % 3 === 2;
    const done = smooth((loop - 1.5) / 0.3);
    const color = bad ? c.tones.red : c.tones.green;
    line(ctx, [[0, -18], [-52, 40]], 5, c.line);
    line(ctx, [[0, -18], [52, 40]], 5, c.line);
    ring(ctx, 0, -48, 34, 8, c.line);
    if (done < 1) faded(ctx, 1 - done, () => {
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, -48, 34, t * 5, t * 5 + 1.8);
      ctx.stroke();
      for (const i of [0, 1, 2]) dot(ctx, -13 + i * 13, -48 - 5 * Math.max(0, wave(t, 0.9, -i * 0.15)), 4.5, c.text);
    });
    faded(ctx, done, () => { ring(ctx, 0, -48, 34, 8, color); (bad ? cross : tick)(ctx, 0, -48, bad ? 11 : 15, 8, color); });
    for (const [x, name, mine, tone] of [[-54, 'then', !bad, c.tones.green], [54, 'catch', bad, c.tones.red]]) {
      const on = mine ? smooth((loop - 1.85) / 0.25) * smooth((3 - loop) / 0.2) : 0;
      if (mine && loop > 1.6) { const q = smooth((loop - 1.6) / 0.35); faded(ctx, 1 - smooth((q - 0.9) / 0.1), () => dot(ctx, ...mixPoint([0, -18], [x * 0.95, 42], q), 8, tone)); }
      tile(ctx, x, 62, 86, 42, on, c, tone);
      words(ctx, name, x, 69, 21, on > 0.5 ? c.bg : c.text, family);
    }
  },

  components(ctx, t, c, family) {
    // The state of one component changes, so it and what is inside it are drawn again.
    const loop = t % 3.4;
    const glow = (i) => { const start = { 2: 0.5, 3: 1, 4: 1.15 }[i]; return start ? during(loop, start, 2.6, 0.2) : 0; };
    NODES_OF_APP.forEach(([x, y], i) => { if (i) { const [a, b] = NODES_OF_APP[PARENT[i]]; line(ctx, [[a, b + 18], [x, y - 18]], 5, glow(i) > 0.5 && i > 2 ? c.accent : c.line); } });
    NODES_OF_APP.forEach(([x, y, name], i) => {
      const on = glow(i);
      at(ctx, x, y, 1 + 0.1 * during(loop, i === 2 ? 0.5 : 1, i === 2 ? 0.9 : 1.5, 0.15) * (on > 0 ? 1 : 0), () => { tile(ctx, 0, 0, 62, 38, on, c); label(ctx, name, 0, 0, 18, on, c, family); });
    });
    faded(ctx, during(loop, 0.15, 1.1, 0.15), () => { box(ctx, 56, -50, 40, 24, 12, c.hot); words(ctx, 'state', 76, -34, 13.5, c.bg, family); });
  },

  virtualdom(ctx, t, c, family) {
    // The new tree is compared with the old one. Only the difference goes to the page.
    const loop = t % 4;
    const tree = (x, changed) => {
      const spots = [[0, -58], [-24, -14], [24, -14], [-24, 30], [24, 30]];
      for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 4]]) line(ctx, [[x + spots[a][0], spots[a][1]], [x + spots[b][0], spots[b][1]]], 4, c.line);
      spots.forEach(([dx, y], i) => {
        dot(ctx, x + dx, y, 13, c.accent);
        dot(ctx, x + dx, y, 9, c.panel);
        if (i === 4) faded(ctx, changed, () => dot(ctx, x + dx, y, 14, c.hot));
      });
    };
    tree(-52, smooth((loop - 0.4) / 0.25) * smooth((4 - loop) / 0.2));
    tree(52, smooth((loop - 2.7) / 0.25) * smooth((4 - loop) / 0.2));
    // The comparing line goes down over both trees.
    faded(ctx, during(loop, 0.8, 2, 0.15), () => { const y = -78 + 122 * clamp((loop - 0.8) / 1.15); line(ctx, [[-92, y], [92, y]], 4, c.tones.green); });
    const p = smooth((loop - 2.05) / 0.6);
    faded(ctx, during(loop, 2, 2.75, 0.1), () => dot(ctx, -28 + 104 * p, 30 - Math.sin(p * Math.PI) * 24, 9, c.hot));
    words(ctx, 'virtual', -52, 74, 19, c.text, family);
    words(ctx, 'page', 52, 74, 19, c.text, family);
  },

  reactive(ctx, t, c, family) {
    // One value changes and everything that uses it follows by itself.
    const beat = t / 1.8;
    const n = Math.floor(beat) % 5 + 1;
    const p = beat % 1;
    const value = p < 0.45 ? n : n + 1;
    const pulse = during(p, 0.02, 0.35, 0.08);
    at(ctx, -56, 0, 1 + 0.08 * pulse, () => { tile(ctx, 0, 0, 66, 60, pulse, c); label(ctx, String(p < 0.1 ? n : n + 1), 0, 0, 34, pulse, c, family); });
    words(ctx, 'state', -56, 54, 17, c.dim, family);
    for (const y of [-58, 0, 58]) {
      line(ctx, [[-20, 0], [26, y]], 4, c.line);
      faded(ctx, during(p, 0.18, 0.5, 0.06), () => dot(ctx, ...mixPoint([-20, 0], [26, y], smooth((p - 0.18) / 0.3)), 7, c.hot));
    }
    const on = during(p, 0.45, 0.8, 0.1);
    tile(ctx, 60, -58, 66, 38, on, c, c.tones.green);
    words(ctx, String(value), 60, -50, 23, on > 0.5 ? c.bg : c.text, family);
    tile(ctx, 60, 0, 66, 38, on, c, c.tones.green);
    box(ctx, 35, -5, 50, 10, 5, c.line);
    box(ctx, 35, -5, 50 * (value / 6), 10, 5, on > 0.5 ? c.bg : c.accent);
    tile(ctx, 60, 58, 66, 38, on, c, c.tones.green);
    for (let i = 0; i < value; i++) dot(ctx, 60 + (i - (value - 1) / 2) * 9.5, 58, 3.8, on > 0.5 ? c.bg : c.accent);
  },

  binding(ctx, t, c, family) {
    // What is typed is in the model at once, and the other way round.
    const loop = t % 5;
    const typing = loop < 2.6;
    const name = wordOf('Aung');
    const word = typing ? name.slice(0, Math.floor(clamp(loop / 1.6) * name.length)) : loop < 3.3 ? 'Aung' : 'Su Su';
    const model = loop > 3.05 ? 'Su Su' : word;
    words(ctx, 'input', -58, -70, 17, c.dim, family);
    words(ctx, 'model', 58, -70, 17, c.dim, family);
    tile(ctx, -56, -36, 84, 46, 0, c, typing ? c.accent : c.line);
    words(ctx, word || ' ', -56, -29, 21, c.text, family);
    if (typing && t % 0.7 < 0.4) line(ctx, [[-90, -48], [-90, -24]], 3, c.hot);
    tile(ctx, 56, -36, 84, 46, typing ? 0 : during(loop, 2.8, 3.4, 0.15), c);
    words(ctx, model || ' ', 56, -29, 21, !typing && loop > 2.9 && loop < 3.3 ? c.onAccent : c.text, family);
    const way = (y, dir, on) => {
      line(ctx, [[-52, y], [52, y]], 6, on ? c.accent : c.line);
      arrow(ctx, 54 * dir, y, dir > 0 ? 0 : Math.PI, 15, 6, on ? c.accent : c.line);
      if (on) dot(ctx, dir * (-46 + 92 * ((t * 1.3) % 1)), y, 8, c.hot);
    };
    way(22, 1, typing && loop < 1.9);
    way(58, -1, loop > 2.9 && loop < 3.8);
  },

  typecheck(ctx, t, c, family) {
    // Only the value with the right shape goes in. The other one is stopped early.
    const loop = t % 4.8;
    const bad = loop > 2.4;
    const p = loop % 2.4;
    const fall = smooth((p - 0.2) / 0.7);
    const back = bad ? smooth((p - 1.3) / 0.5) : 0;
    const x = -34 + (bad ? -30 * back : 0);
    const y = -66 + (bad ? 40 : 88) * fall - 22 * back;
    // The open box takes a square, the other one a circle.
    for (const [cx, name, round] of [[-34, 'string', false], [46, 'number', true]]) {
      line(ctx, [[cx - 32, 4], [cx - 32, 50], [cx + 32, 50], [cx + 32, 4]], 7, c.text);
      words(ctx, name, cx, 78, 20, c.dim, family);
      if (round) { ring(ctx, cx, 24, 14, 4, c.line); } else { ctx.strokeStyle = c.line; ctx.lineWidth = 4; ctx.strokeRect(cx - 14, 10, 28, 28); }
    }
    faded(ctx, during(p, 0.05, 2.35, 0.15), () => {
      if (bad) { dot(ctx, x, y, 20, c.hot); words(ctx, '42', x, y + 7, 19, c.bg, family); } else { box(ctx, x - 21, y - 19, 42, 38, 6, c.accent); words(ctx, '"Su"', x, y + 6, 17, c.onAccent, family); }
    });
    faded(ctx, during(p, 1.05, 2.3, 0.15), () => { dot(ctx, 58, -58, 23, bad ? c.tones.red : c.tones.green); (bad ? cross : tick)(ctx, 58, -58, bad ? 8 : 11, 6, c.bg); });
  },

  mvc(ctx, t, c, family) {
    // A request goes to the controller, which asks the model and gives the data to a view.
    const loop = t % 5;
    const spots = { C: [0, -56], M: [-58, 34], V: [58, 34] };
    const legs = [[[0, -98], spots.C], [spots.C, spots.M], [spots.M, spots.C], [spots.C, spots.V]];
    line(ctx, [spots.C, spots.M], 5, c.line);
    line(ctx, [spots.C, spots.V], 5, c.line);
    const step = Math.floor((loop - 0.2) / 0.95);
    const p = ((loop - 0.2) / 0.95) % 1;
    const heat = { C: during(loop, 1, 1.5, 0.15) + during(loop, 3, 3.5, 0.15), M: during(loop, 1.95, 2.5, 0.15), V: during(loop, 3.9, 4.9, 0.15) };
    if (legs[step]) dot(ctx, ...mixPoint(...legs[step], smooth(p / 0.85)), 9, c.hot);
    for (const [k, name] of [['C', 'Controller'], ['M', 'Model'], ['V', 'View']]) {
      const [x, y] = spots[k];
      const w = k === 'C' ? 106 : 80;
      tile(ctx, x, y, w, 44, heat[k], c);
      label(ctx, name, x, y, 18, heat[k], c, family);
    }
    // The model has the data, the view is a page.
    for (const i of [0, 1, 2]) box(ctx, -80, 64 + i * 10, 44, 6, 3, i === 1 && heat.M > 0.5 ? c.accent : c.line);
    box(ctx, 34, 62, 48, 30, 4, c.line);
    faded(ctx, heat.V, () => { box(ctx, 38, 66, 40, 6, 2, c.accent); box(ctx, 38, 76, 26, 4, 2, c.tones.green); box(ctx, 38, 83, 34, 4, 2, c.tones.green); });
  },

  middleware(ctx, t, c, family) {
    // The request passes one check after another. Without permission it goes back.
    const loop = t % 6;
    const bad = loop > 3.4;
    const p = bad ? (loop - 3.4) / 2.6 : loop / 3.4;
    const gates = [[-34, 'log'], [6, 'auth'], [46, 'csrf']];
    const x = bad ? (p < 0.5 ? -92 + 80 * smooth(p / 0.45) : -12 - 80 * smooth((p - 0.55) / 0.4)) : -92 + 176 * smooth(p / 0.85);
    line(ctx, [[-94, 0], [94, 0]], 5, c.line);
    gates.forEach(([gx, name], i) => {
      const stopped = bad && i === 1 && p > 0.42;
      const passed = x > gx + 6;
      box(ctx, gx - 7, -52, 14, 104, 7, stopped ? c.tones.red : passed ? c.tones.green : c.accent);
      words(ctx, name, gx, 76, 17, c.text, family);
      if (stopped) faded(ctx, during(p, 0.42, 0.95, 0.06), () => { dot(ctx, gx, -74, 15, c.tones.red); cross(ctx, gx, -74, 5.5, 5, c.bg); });
      else if (passed) tick(ctx, gx, -70, 9, 5, c.tones.green);
    });
    faded(ctx, during(p, 0, 1, 0.06), () => { box(ctx, x - 15, -12, 30, 24, 5, c.hot); line(ctx, [[x - 11, -8], [x, 2], [x + 11, -8]], 3, c.bg); });
  },

  inject(ctx, t, c, family) {
    // The class does not make its service. It gets one from outside, and a test gives another.
    const loop = t % 6;
    const fake = loop > 3;
    const p = loop % 3;
    const y = -64 + 58 * smooth((p - 0.3) / 0.6) - 58 * smooth((p - 2.4) / 0.4);
    const on = during(p, 1, 2.45, 0.15);
    box(ctx, -72, -8, 144, 92, 10, c.accent);
    box(ctx, -67, -3, 134, 82, 7, c.panel);
    box(ctx, -42, -10, 84, 30, 0, c.bg); // the place for the service
    line(ctx, [[-42, -8], [-42, 22], [42, 22], [42, -8]], 5, c.accent);
    words(ctx, 'Component', 0, 58, 20, c.text, family);
    faded(ctx, on, () => { dot(ctx, -54, 66, 5, c.tones.green); dot(ctx, 54, 66, 5, c.tones.green); });
    faded(ctx, during(p, 0.05, 2.9, 0.2), () => {
      box(ctx, -37, y - 10, 74, 28, 5, fake ? c.hot : c.tones.green);
      for (const x of [-20, 0, 20]) box(ctx, x - 4, y - 18, 8, 9, 2, fake ? c.hot : c.tones.green);
      words(ctx, fake ? 'Fake' : 'Service', 0, y + 10, 17, c.bg, family);
    });
  },

  rendering(ctx, t, c, family) {
    // Code runs on the server and a finished page comes out.
    const loop = t % 4;
    const run = during(loop, 0.5, 1.7, 0.15);
    box(ctx, -96, -46, 74, 92, 9, c.accent);
    box(ctx, -91, -41, 64, 82, 6, c.panel);
    words(ctx, '<?', -59, -16, 23, c.accent, family);
    [44, 30, 38].forEach((w, i) => { box(ctx, -81, -2 + i * 13, w, 6, 3, c.line); box(ctx, -81, -2 + i * 13, w * clamp((loop - 0.5 - i * 0.35) / 0.35), 6, 3, c.hot); });
    faded(ctx, 0.35 + 0.65 * run, () => dot(ctx, -31, -36, 4, c.tones.green));
    line(ctx, [[-14, 0], [6, 0]], 6, c.line);
    arrow(ctx, 10, 0, 0, 13, 6, loop > 1.6 && loop < 2.2 ? c.hot : c.line);
    browser(ctx, 18, -58, 78, 116, c);
    const part = (from, fn) => faded(ctx, smooth((loop - from) / 0.25) * smooth((4 - loop) / 0.2), fn);
    part(1.9, () => box(ctx, 28, -34, 58, 13, 4, c.accent));
    part(2.15, () => box(ctx, 28, -15, 26, 26, 4, c.tones.green));
    part(2.3, () => { for (const i of [0, 1, 2]) box(ctx, 59, -14 + i * 9, 27, 5, 2, c.dim); });
    part(2.5, () => { for (const i of [0, 1, 2]) box(ctx, 28, 21 + i * 10, 58 - i * 11, 5, 2, c.dim); });
  },

  orm(ctx, t, c, family) {
    // A row of a table becomes an object that the code can use.
    const loop = t % 4;
    const row = Math.floor(t / 4) % 3;
    const p = smooth((loop - 0.7) / 0.7);
    const names = ['Su', 'Aung', 'Mya'];
    box(ctx, -96, -58, 84, 116, 7, c.accent);
    words(ctx, 'users', -54, -40, 16, c.onAccent, family);
    names.forEach((name, i) => {
      const y = -30 + i * 28;
      box(ctx, -92, y, 76, 25, 3, c.panel);
      if (i === row) faded(ctx, during(loop, 0.2, 3.8, 0.2), () => box(ctx, -92, y, 76, 25, 3, c.hot));
      const lit = i === row && loop > 0.3 && loop < 3.7;
      words(ctx, String(i + 1), -79, y + 18, 16, lit ? c.bg : c.dim, family);
      words(ctx, name, -46, y + 18, 16, lit ? c.bg : c.text, family);
    });
    faded(ctx, during(loop, 0.65, 1.45, 0.1), () => box(ctx, ...mixPoint([-92, -30 + row * 28], [18, -12], p), 76, 25, 5, c.hot));
    faded(ctx, smooth((loop - 1.35) / 0.25) * smooth((4 - loop) / 0.2), () => {
      box(ctx, 10, -46, 86, 92, 14, c.tones.green);
      box(ctx, 15, -41, 76, 82, 10, c.panel);
      words(ctx, 'User', 53, -18, 20, c.tones.green, family);
      words(ctx, `id: ${row + 1}`, 53, 8, 16, c.text, family);
      words(ctx, names[row], 53, 30, 17, c.text, family);
    });
  },

  indent(ctx, t, c) {
    // Lines move in, and each step shows which lines belong together.
    const loop = t % 4.6;
    const rows = [[0, 92, c.accent], [1, 78, c.tones.blue], [2, 70, c.tones.green], [2, 54, c.tones.green], [1, 62, c.tones.blue], [0, 74, c.accent]];
    box(ctx, -92, -88, 184, 176, 12, c.text);
    box(ctx, -86, -82, 172, 164, 8, c.panel);
    const move = (i) => smooth((loop - 0.5 - i * 0.22) / 0.35) * smooth((4.6 - loop) / 0.35);
    [[1, 1, 4, c.tones.blue], [2, 2, 3, c.tones.green]].forEach(([deep, from, to, color]) => faded(ctx, during(loop, 1.7 + deep * 0.3, 4.2, 0.25), () => line(ctx, [[-84 + deep * 24, -66 + from * 25], [-84 + deep * 24, -54 + to * 25]], 4, color)));
    rows.forEach(([deep, w, color], i) => box(ctx, -74 + deep * 24 * move(i), -66 + i * 25, w, 13, 6, color));
  },

  responsive(ctx, t, c) {
    // One page that fits a computer, a tablet and a phone.
    const beat = (t % 6) / 2;
    const n = Math.floor(beat);
    const sizes = [[176, 116], [112, 142], [72, 146]];
    const p = smooth((beat - n - 0.72) / 0.28);
    const [w, h] = mixPoint(sizes[n], sizes[(n + 1) % 3], p);
    const cols = mixPoint([[3], [2], [1]][n], [[3], [2], [1]][(n + 1) % 3], p)[0];
    box(ctx, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 12, c.text);
    box(ctx, -w / 2, -h / 2, w, h, 6, c.panel);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 6);
    ctx.clip();
    box(ctx, -w / 2, -h / 2, w, 16, 0, c.accent);
    dot(ctx, -w / 2 + 10, -h / 2 + 8, 4, c.onAccent);
    // Three cards that move below each other when there is less room.
    const wide = (w - 14) / Math.min(3, cols) - 6;
    for (let i = 0; i < 3; i++) {
      const spot = (count) => [i % count, Math.floor(i / count)];
      const [from, to] = [spot(3 - n), spot(3 - ((n + 1) % 3))];
      const [col, row] = mixPoint(from, to, p);
      box(ctx, -w / 2 + 10 + col * (wide + 6), -h / 2 + 26 + row * 40, wide, 34, 5, [c.tones.green, c.hot, c.tones.blue][i]);
    }
    ctx.restore();
    for (let i = 0; i < 3; i++) dot(ctx, -14 + i * 14, 94, 4, i === (p > 0.5 ? (n + 1) % 3 : n) ? c.accent : c.line);
  },

  wireframe(ctx, t, c) {
    // First the outline of a screen, then the finished design.
    const loop = t % 5;
    browser(ctx, -88, -78, 176, 156, c);
    const parts = [[-76, -52, 152, 24, c.accent], [-76, -20, 68, 60, c.tones.green], [2, -20, 74, 12, c.text], [2, -2, 74, 12, c.dim], [2, 22, 46, 18, c.hot], [-76, 48, 152, 20, c.tones.blue]];
    parts.forEach(([x, y, w, h, color], i) => {
      const draw = smooth((loop - 0.2 - i * 0.22) / 0.3);
      const fill = smooth((loop - 2.2 - i * 0.18) / 0.3) * smooth((5 - loop) / 0.25);
      faded(ctx, draw * smooth((5 - loop) / 0.25), () => {
        ctx.save();
        ctx.setLineDash([7, 5]);
        ctx.strokeStyle = c.dim;
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w * draw, h);
        ctx.restore();
      });
      faded(ctx, fill, () => box(ctx, x - 1, y - 1, w + 2, h + 2, 5, color));
    });
    const i = Math.min(5, Math.max(0, Math.floor((loop - 0.2) / 0.22)));
    faded(ctx, during(loop, 0.1, 1.9, 0.15), () => { const [x, y, w, h] = parts[i]; line(ctx, [[x + w, y + h], [x + w + 14, y + h + 18]], 7, c.hot); });
  },

  lifecycle(ctx, t, c, family) {
    // Software is never finished: plan, design, code, test, ship, learn, and again.
    const beat = t / 0.9;
    const now = Math.floor(beat) % 6;
    const p = beat % 1;
    const spot = (i, r = 68) => { const a = -Math.PI / 2 + (i * TAU) / 6; return [Math.cos(a) * r, Math.sin(a) * r]; };
    ring(ctx, 0, 0, 68, 6, c.line);
    STAGES.forEach((name, i) => {
      const on = i === now ? smooth((1 - p) / 0.2) : i === (now + 1) % 6 ? smooth((p - 0.8) / 0.2) : 0;
      const [x, y] = spot(i);
      at(ctx, x, y, 1 + 0.12 * on, () => { box(ctx, -31, -16, 62, 32, 16, c.accent); box(ctx, -28, -13, 56, 26, 13, c.panel); faded(ctx, on, () => box(ctx, -31, -16, 62, 32, 16, c.accent)); label(ctx, name, 0, 0, 15.5, on, c, family); });
    });
    const a = -Math.PI / 2 + ((beat % 6) * TAU) / 6;
    dot(ctx, Math.cos(a) * 34, Math.sin(a) * 34, 7, c.hot);
    ring(ctx, 0, 0, 20, 5, c.line);
    ctx.strokeStyle = c.hot;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 20, -Math.PI / 2, a);
    ctx.stroke();
  },

  codereview(ctx, t, c) {
    // Lines were changed. A comment, a fix, and then it is approved.
    const loop = t % 5.4;
    box(ctx, -92, -86, 134, 172, 10, c.text);
    box(ctx, -87, -81, 124, 162, 6, c.panel);
    const fixed = smooth((loop - 2.4) / 0.3) * smooth((5.4 - loop) / 0.2);
    [[84, 0], [62, -1], [90, 1], [70, 0], [54, 1], [78, 0]].forEach(([w, sign], i) => {
      const y = -66 + i * 25;
      const color = sign < 0 ? c.tones.red : c.tones.green;
      if (sign) faded(ctx, 0.25, () => box(ctx, -87, y - 6, 124, 22, 0, color));
      box(ctx, -66, y, i === 4 ? w + 22 * fixed : w, 10, 5, sign ? color : c.line);
      if (sign) { line(ctx, [[-81, y + 5], [-73, y + 5]], 3, color); if (sign > 0) line(ctx, [[-77, y + 1], [-77, y + 9]], 3, color); }
    });
    const say = smooth((loop - 0.7) / 0.25) * smooth((3 - loop) / 0.25);
    faded(ctx, say, () => {
      box(ctx, 14, 14, 82, 46, 10, c.hot);
      line(ctx, [[26, 36], [10, 40]], 7, c.hot);
      for (const i of [0, 1, 2]) dot(ctx, 40 + i * 15, 37 - 4 * Math.max(0, wave(t, 0.9, -i * 0.15)), 5, c.bg);
    });
    const ok = smooth((loop - 3.2) / 0.3) * smooth((5.4 - loop) / 0.2);
    faded(ctx, ok, () => at(ctx, 56, 40, 0.5 + 0.5 * ok, () => { dot(ctx, 0, 0, 36, c.tones.green); tick(ctx, 0, 0, 20, 9, c.bg); }));
  },

  workday(ctx, t, c) {
    // The sun goes over the desk and the moon comes, while the code grows.
    const p = (t % 8) / 8;
    const sun = p < 0.62;
    const q = sun ? p / 0.62 : (p - 0.62) / 0.38;
    const a = Math.PI * (1 + q);
    const [x, y] = [Math.cos(a) * 78, 6 + Math.sin(a) * 82];
    faded(ctx, during(q, 0, 1, 0.12), () => {
      dot(ctx, x, y, 17, sun ? c.tones.yellow : c.text);
      if (sun) for (let i = 0; i < 8; i++) { const r = (i * TAU) / 8 + t * 0.5; line(ctx, [[x + Math.cos(r) * 22, y + Math.sin(r) * 22], [x + Math.cos(r) * 27, y + Math.sin(r) * 27]], 4, c.tones.yellow); }
      else dot(ctx, x + 8, y - 5, 14, c.bg);
    });
    // A laptop and a cup on a desk.
    box(ctx, -58, -26, 92, 66, 8, c.text);
    box(ctx, -52, -20, 80, 54, 4, c.panel);
    [46, 62, 38, 54].forEach((w, i) => { const done = clamp(p * 5 - i); if (done > 0) box(ctx, -45 + (i % 2) * 8, -12 + i * 11, w * done, 6, 3, [c.accent, c.code.str, c.code.fn, c.accent][i]); });
    box(ctx, -70, 40, 116, 10, 5, c.dim);
    box(ctx, -96, 50, 192, 12, 5, c.accent);
    for (const s of [-78, 70]) box(ctx, s, 62, 9, 30, 3, c.accent);
    ring(ctx, 80, 33, 8, 5, c.tones.red);
    box(ctx, 54, 20, 26, 30, 5, c.tones.red);
    for (const i of [0, 1]) faded(ctx, 0.7, () => line(ctx, [0, 1, 2, 3].map((k) => [62 + i * 10 + wave(t, 1.8, k * 0.25 + i * 0.4) * 3, 12 - k * 7]), 3, c.dim));
  },
};
