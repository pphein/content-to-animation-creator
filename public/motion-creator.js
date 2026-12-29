// Moving drawings about making content: planning, filming, editing, publishing.
// Same rules as motion.js: a box from -100 to 100, and time is the only input.
import { counted } from './motion-values.js';
import { TAU, arrow, at, box, clamp, dot, during, faded, line, ring, shape, smooth, wave, words, chosen, fit } from './motion-parts.js';

const play = (ctx, x, y, r, color) => shape(ctx, [[x - r * 0.6, y - r], [x + r, y], [x - r * 0.6, y + r]], color);

function heart(ctx, x, y, size, color) {
  at(ctx, x, y, size / 100, () => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.bezierCurveTo(-70, 0, -52, -48, -24, -44);
    ctx.bezierCurveTo(-10, -43, -2, -32, 0, -24);
    ctx.bezierCurveTo(2, -32, 10, -43, 24, -44);
    ctx.bezierCurveTo(52, -48, 70, 0, 0, 44);
    ctx.fill();
  });
}

function note(ctx, x, y, size, color) {
  at(ctx, x, y, size / 40, () => {
    line(ctx, [[-8, 14], [-8, -16], [14, -21], [14, 9]], 5, color);
    dot(ctx, -14, 15, 7.5, color);
    dot(ctx, 8, 10, 7.5, color);
  });
}

function pointer(ctx, x, y, scale, c) {
  at(ctx, x, y, scale, () => {
    const points = [[0, 0], [0, 38], [10, 29], [17, 45], [25, 41], [18, 26], [31, 25]];
    line(ctx, [...points, points[0]], 7, c.bg);
    shape(ctx, points, c.text);
  });
}

function mountains(ctx, x, y, w, h, c) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  dot(ctx, x + w * 0.74, y + h * 0.28, h * 0.13, c.hot);
  shape(ctx, [[x + w * 0.35, y + h], [x + w * 0.7, y + h * 0.48], [x + w * 1.1, y + h]], c.tones.green);
  shape(ctx, [[x - w * 0.1, y + h], [x + w * 0.32, y + h * 0.3], [x + w * 0.74, y + h]], c.accent);
  ctx.restore();
}

export const CREATOR = {
  idea(ctx, t, c) {
    // The bulb flickers on, then shines.
    const loop = t % 4.5;
    const on = loop < 0.5 ? 0 : loop < 0.62 ? 0.8 : loop < 0.75 ? 0.1 : smooth((loop - 0.75) / 0.2) * smooth((4.5 - loop) / 0.3);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i * Math.PI) / 6;
      const far = 76 + 4 * wave(t, 0.9, i * 0.5) + 12 * on;
      faded(ctx, on, () => line(ctx, [[Math.cos(a) * 66, -14 + Math.sin(a) * 66], [Math.cos(a) * far, -14 + Math.sin(a) * far]], 7, c.hot));
    }
    const glass = (color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, -14, 50, Math.PI * 0.76, Math.PI * 0.24);
      ctx.lineTo(21, 52);
      ctx.lineTo(-21, 52);
      ctx.fill();
    };
    glass(c.accent);
    at(ctx, 0, -14, 0.88, () => at(ctx, 0, 14, 1, () => glass(c.panel)));
    faded(ctx, on, () => glass(c.accent));
    line(ctx, [[-9, 50], [-15, 4], [-5, 14], [0, 2], [5, 14], [15, 4], [9, 50]], 4.5, on > 0.5 ? c.onAccent : c.dim);
    for (const [y, w] of [[56, 42], [69, 42], [82, 24]]) box(ctx, -w / 2, y, w, 10, 5, c.text);
  },

  script(ctx, t, c) {
    // A pencil writes line after line.
    const loop = t % 6;
    const rows = [[70, c.accent], [100, c.dim], [92, c.dim], [100, c.dim], [58, c.dim]];
    box(ctx, -70, -94, 140, 188, 12, c.text);
    box(ctx, -63, -87, 126, 174, 7, c.panel);
    let left = Math.max(0, loop - 0.3) * 105;
    let tip = [-50, -62];
    faded(ctx, smooth((6 - loop) / 0.3), () => rows.forEach(([w, color], i) => {
      const y = -62 + i * 30;
      const now = Math.min(w, Math.max(0, left));
      if (now > 0) { box(ctx, -50, y - 5, now, i ? 8 : 12, 4, color); tip = [-50 + now, y + 2]; }
      left -= w;
    }));
    const busy = left < 0 && loop > 0.3;
    ctx.save();
    ctx.translate(tip[0], tip[1] + (busy ? wave(t, 0.16) * 3 : 0));
    ctx.rotate(0.65);
    shape(ctx, [[0, 0], [-8, -17], [8, -17]], c.text);
    box(ctx, -8, -66, 16, 49, 0, c.hot);
    box(ctx, -8, -78, 16, 13, [5, 5, 0, 0], c.text);
    ctx.restore();
  },

  calendar(ctx, t, c, family) {
    // Days are ticked off one after another.
    const loop = t % 6;
    box(ctx, -84, -78, 168, 166, 14, c.text);
    box(ctx, -77, -40, 154, 121, 8, c.panel);
    box(ctx, -77, -71, 154, 27, [8, 8, 0, 0], c.accent);
    const own = chosen();
    if (own?.month) fit(ctx, own.month, 0, -51, 20, 62, c.onAccent, family);
    for (const x of [-42, 42]) line(ctx, [[x, -92], [x, -66]], 10, c.dim);
    for (let i = 0; i < 12; i++) {
      const x = -54 + (i % 4) * 36;
      const y = -20 + Math.floor(i / 4) * 40;
      const done = i >= (own?.days ?? 12) ? 0 : smooth((loop - 0.4 - i * 0.36) / 0.2) * smooth((6 - loop) / 0.3);
      box(ctx, x - 13, y - 13, 26, 26, 6, c.line);
      if (done > 0) at(ctx, x, y, 0.6 + 0.4 * done, () => faded(ctx, done, () => {
        box(ctx, -15, -15, 30, 30, 7, c.tones.green);
        line(ctx, [[-7, 0], [-2, 6], [8, -6]], 4.5, c.bg);
      }));
    }
  },

  camera(ctx, t, c) {
    // The reels turn and the red light blinks while it films.
    for (const [x, r] of [[-46, 27], [14, 33]]) {
      const y = -28 - r;
      dot(ctx, x, y, r, c.text);
      for (let k = 0; k < 4; k++) {
        const a = t * 2.4 + (k * TAU) / 4;
        dot(ctx, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.23, c.panel);
      }
      dot(ctx, x, y, r * 0.16, c.accent);
    }
    box(ctx, -84, -30, 128, 84, 14, c.accent);
    box(ctx, -76, -22, 112, 68, 9, c.panel);
    shape(ctx, [[48, 2], [92, -22], [92, 46], [48, 22]], c.accent);
    const live = t % 1.2 < 0.75;
    faded(ctx, live ? 1 : 0.25, () => dot(ctx, -56, -2, 9, c.tones.red));
    for (let i = 0; i < 5; i++) {
      const h = 10 + 26 * Math.abs(wave(t, 1.1 + i * 0.21, i * 0.23));
      box(ctx, -34 + i * 13, 14 - h / 2, 8, h, 3, c.accent);
    }
    for (const x of [-46, -20, 6]) line(ctx, [[-20, 58], [x * 1.3 + 6, 95]], 8, c.text);
  },

  microphone(ctx, t, c) {
    // Sound waves spread while someone speaks.
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
      const p = (t / 1.5 + i / 3) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => {
        ctx.strokeStyle = c.hot;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const mid = side > 0 ? 0 : Math.PI;
        ctx.arc(side * 14, -36, 40 + p * 40, mid - 0.55, mid + 0.55);
        ctx.stroke();
      });
    }
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -8, 45, 0.1, Math.PI - 0.1);
    ctx.stroke();
    line(ctx, [[0, 38], [0, 82]], 8, c.text);
    line(ctx, [[-32, 86], [32, 86]], 11, c.text);
    box(ctx, -30, -94, 60, 118, 30, c.accent);
    box(ctx, -24, -88, 48, 106, 24, c.panel);
    // The level inside the microphone follows the voice.
    const level = 26 + 60 * Math.abs(wave(t, 1.3) * 0.6 + wave(t, 0.47) * 0.4);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-24, -88, 48, 106, 24);
    ctx.clip();
    box(ctx, -24, 18 - level, 48, level, 0, c.accent);
    ctx.restore();
    for (let i = 0; i < 3; i++) line(ctx, [[-10, -58 + i * 18], [10, -58 + i * 18]], 4, 18 - level < -58 + i * 18 ? c.onAccent : c.dim);
  },

  headphones(ctx, t, c) {
    const beat = Math.pow(Math.abs(wave(t, 1.2)), 3);
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -4, 72, Math.PI, 0);
    ctx.lineTo(72, 24);
    ctx.moveTo(-72, -4);
    ctx.lineTo(-72, 24);
    ctx.stroke();
    for (const side of [-1, 1]) {
      at(ctx, side * 68, 38, 1 + 0.07 * beat, () => {
        box(ctx, -20, -36, 40, 76, 16, c.accent);
        box(ctx, side > 0 ? -24 : 8, -28, 16, 60, 7, c.hot);
      });
    }
    for (let i = 0; i < 5; i++) {
      const h = 14 + 48 * Math.abs(wave(t, 1.2 + i * 0.17, i * 0.29));
      box(ctx, -31 + i * 13.5, 26 - h / 2, 8, h, 4, c.accent);
    }
  },

  video(ctx, t, c) {
    // Play is pressed, the picture moves and the bar fills up.
    const loop = t % 6;
    const run = clamp((loop - 0.9) / 4.6);
    const playing = during(loop, 0.8, 5.7);
    box(ctx, -96, -70, 192, 140, 16, c.text);
    box(ctx, -88, -62, 176, 124, 10, c.panel);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-88, -62, 176, 94, [10, 10, 0, 0]);
    ctx.clip();
    faded(ctx, 0.35 + 0.65 * playing, () => mountains(ctx, -108 - run * 40, -62, 280, 94, c));
    ctx.restore();
    const press = during(loop, 0.55, 0.85, 0.12);
    faded(ctx, 1 - playing, () => at(ctx, 0, -14, 1 - 0.15 * press, () => {
      dot(ctx, 0, 0, 31, c.bg);
      dot(ctx, 0, 0, 27, c.hot);
      play(ctx, 0, 0, 13, c.bg);
    }));
    line(ctx, [[-72, 47], [72, 47]], 7, c.line);
    if (run > 0) line(ctx, [[-72, 47], [-72 + 144 * run, 47]], 7, c.accent);
    dot(ctx, -72 + 144 * run, 47, 8, c.accent);
  },

  editing(ctx, t, c) {
    // The playhead crosses the timeline and a clip is cut in two.
    const loop = t % 5;
    const cut = smooth((loop - 2.2) / 0.35) * smooth((5 - loop) / 0.35);
    box(ctx, -96, -92, 192, 184, 14, c.text);
    box(ctx, -89, -85, 178, 170, 8, c.panel);
    mountains(ctx, -52, -78, 104, 62, c);
    const gap = cut * 6;
    box(ctx, -80, 0, cut ? 74 - gap : 156, 24, 5, c.accent);
    if (cut) box(ctx, -6 + gap, 0, 82 - gap, 24, 5, cut > 0.5 ? c.tones.blue : c.accent);
    box(ctx, -80, 29, 50, 18, 5, c.tones.purple);
    box(ctx, -24, 29, 86, 18, 5, c.tones.pink);
    for (let i = 0; i < 26; i++) {
      const h = 4 + 15 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.7));
      box(ctx, -80 + i * 6.1, 65 - h / 2, 3.6, h, 1.5, c.tones.green);
    }
    const head = loop < 2 ? -80 + smooth(loop / 2) * 74 : -6 + smooth((loop - 2.7) / 1.9) * 80;
    line(ctx, [[head, -4], [head, 78]], 3.5, c.hot);
    shape(ctx, [[head - 8, -12], [head + 8, -12], [head, 1]], c.hot);
    // Scissors close at the cut.
    faded(ctx, during(loop, 1.7, 2.7), () => {
      const open = 0.5 * (1 - smooth((loop - 2) / 0.2));
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(-6, -22);
        ctx.rotate(side * (0.2 + open));
        line(ctx, [[0, 16], [0, -20]], 5, c.text);
        ring(ctx, side * 4, -27, 8, 5, c.text);
        ctx.restore();
      }
    });
  },

  photo(ctx, t, c) {
    // The shutter closes, the flash fires and a photo slides out.
    const loop = t % 4.5;
    const flash = smooth((loop - 0.8) / 0.06) * smooth((1.25 - loop) / 0.35);
    const out = smooth((loop - 1.2) / 0.9);
    faded(ctx, smooth((4.5 - loop) / 0.3), () => {
      if (out <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-60, 40, 120, 60);
      ctx.clip();
      const y = -16 + out * 58;
      box(ctx, -44, y - 2, 88, 58, 4, c.text);
      box(ctx, -38, y + 3, 76, 44, 2, c.panel);
      faded(ctx, smooth((loop - 1.7) / 1.2), () => mountains(ctx, -38, y + 3, 76, 44, c));
      ctx.restore();
    });
    box(ctx, -40, -84, 60, 28, 8, c.text);
    box(ctx, -90, -66, 180, 108, 18, c.accent);
    box(ctx, 50, -80, 24, 14 - 6 * during(loop, 0.7, 0.95, 0.08), 4, c.hot);
    dot(ctx, 0, -12, 42, c.text);
    dot(ctx, 0, -12, 35, c.panel);
    const close = during(loop, 0.7, 1, 0.1);
    ring(ctx, 0, -12, 22 - 6 * close, 6 + 12 * close, c.line);
    dot(ctx, 0, -12, 11 * (1 - close) + 2, c.hot);
    dot(ctx, -11, -25, 5, c.text);
    box(ctx, 56, -52, 24, 16, 4, c.panel);
    faded(ctx, flash, () => {
      box(ctx, 56, -52, 24, 16, 4, c.text);
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8 + 0.2;
        line(ctx, [[68 + Math.cos(a) * 20, -44 + Math.sin(a) * 20], [68 + Math.cos(a) * 31, -44 + Math.sin(a) * 31]], 5, c.text);
      }
    });
  },

  music(ctx, t, c) {
    // A record spins and notes float away.
    ctx.save();
    ctx.translate(-14, 20);
    dot(ctx, 0, 0, 72, c.text);
    dot(ctx, 0, 0, 67, c.panel);
    for (const r of [56, 46, 36]) ring(ctx, 0, 0, r, 2, c.line);
    ctx.rotate(t * 2.6);
    for (const a of [0, Math.PI]) {
      ctx.strokeStyle = c.dim;
      ctx.lineWidth = 6;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(0, 0, 51, a, a + 0.5);
      ctx.stroke();
    }
    dot(ctx, 0, 0, 26, c.accent);
    dot(ctx, 14, 0, 4, c.onAccent);
    dot(ctx, 0, 0, 5, c.panel);
    ctx.restore();
    const nod = wave(t, 1.6) * 1.5;
    line(ctx, [[80, -34], [72, 34], [36 + nod, 56]], 7, c.text);
    dot(ctx, 80, -34, 11, c.text);
    for (let i = 0; i < 3; i++) {
      const p = (t / 2.7 + i / 3) % 1;
      faded(ctx, smooth(p / 0.2) * smooth((1 - p) / 0.3), () => note(ctx, -34 + i * 36 + wave(p, 0.8, i * 0.3) * 9, -34 - p * 46, 26, [c.hot, c.tones.green, c.tones.pink][i]));
    }
  },

  like(ctx, t, c, family) {
    // The heart beats, small hearts rise and the count goes up.
    for (let i = 0; i < 5; i++) {
      const p = (t / 2.5 + i / 5) % 1;
      const x = [-58, 40, -20, 66, 12][i] + wave(p, 0.7, i * 0.2) * 8;
      faded(ctx, smooth(p / 0.2) * smooth((1 - p) / 0.35), () => heart(ctx, x, 10 - p * 96, 22, [c.hot, c.tones.pink][i % 2]));
    }
    const k = t % 1;
    const beat = Math.max(0, Math.sin(k * TAU * 1.6)) * Math.exp(-k * 3.5);
    heart(ctx, 0, 4, 112 * (1 + 0.16 * beat), c.tones.red);
    // Counts for as long as the scene lasts.
    const own = chosen();
    fit(ctx, own ? counted(own.count, t) : String(100 + Math.floor(t) * 7), 0, 91, 34, 180, c.text, family);
  },

  subscribe(ctx, t, c, family) {
    // The pointer clicks the button and it changes.
    const loop = t % 4.6;
    const done = loop > 1.35 && loop < 4.4;
    const press = during(loop, 1.2, 1.45, 0.1);
    const burst = (loop - 1.35) / 0.7;
    if (burst > 0 && burst < 1) {
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12;
        const r = 0.75 + 0.3 * smooth(burst);
        faded(ctx, 1 - burst, () => dot(ctx, Math.cos(a) * 96 * r, -8 + Math.sin(a) * 62 * r, 5, [c.hot, c.tones.green, c.tones.pink][i % 3]));
      }
    }
    at(ctx, 0, -8, 1 - 0.07 * press, () => {
      box(ctx, -94, -31, 188, 62, 31, done ? c.text : c.accent);
      if (done) box(ctx, -88, -25, 176, 50, 25, c.panel);
      words(ctx, done ? 'Subscribed' : 'Subscribe', done ? 16 : 0, done ? 9 : 10, done ? 24 : 30, done ? c.text : c.onAccent, family);
      if (done) line(ctx, [[-77, 1], [-70, 8], [-60, -6]], 6, c.tones.green);
    });
    const come = smooth((loop - 0.3) / 0.8) * (1 - smooth((loop - 2.4) / 0.8));
    pointer(ctx, 74 - 22 * come, 52 - 36 * come, 1.1 - 0.12 * press, c);
  },

  bell(ctx, t, c, family) {
    // The bell rings and the number of notifications grows.
    const loop = t % 2.4;
    const swing = Math.sin(loop * 17) * Math.exp(-loop * 2.2) * 0.36;
    ctx.save();
    ctx.translate(0, -78);
    ctx.rotate(swing);
    dot(ctx, -swing * 60, 142, 15, c.text);
    dot(ctx, 0, 0, 10, c.accent);
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.moveTo(-70, 132);
    ctx.quadraticCurveTo(-50, 112, -50, 66);
    ctx.bezierCurveTo(-50, -14, 50, -14, 50, 66);
    ctx.quadraticCurveTo(50, 112, 70, 132);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const pop = during(loop, 0, 0.35, 0.14);
    for (const side of [-1, 1]) faded(ctx, Math.exp(-loop * 1.8), () => {
      ctx.strokeStyle = c.hot;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (const r of [74, 90]) {
        ctx.beginPath();
        ctx.arc(0, -20, r, side > 0 ? -0.35 : Math.PI - 0.35, side > 0 ? 0.35 : Math.PI + 0.35);
        ctx.stroke();
      }
    });
    at(ctx, 40, -58, 1 + 0.2 * pop, () => {
      dot(ctx, 0, 0, 25, c.bg);
      dot(ctx, 0, 0, 21, c.tones.red);
      fit(ctx, chosen() ? counted(chosen().count, t) : String(1 + (Math.floor(t / 2.4) % 9)), 0, 9, 26, 34, c.bg, family);
    });
  },

  comments(ctx, t, c) {
    // Comments arrive one below the other.
    const loop = t % 5.5;
    const end = smooth((5.5 - loop) / 0.3);
    [[-62, 128, c.accent], [0, 104, c.tones.green], [62, 120, c.tones.pink]].forEach(([y, w, color], i) => {
      const p = smooth((loop - 0.2 - i * 1.1) / 0.35);
      faded(ctx, p * end, () => at(ctx, 0, y + 22 * (1 - p), 1, () => {
        dot(ctx, -76, 0, 20, color);
        dot(ctx, -76, -5, 7, c.bg);
        ctx.fillStyle = c.bg;
        ctx.beginPath();
        ctx.arc(-76, 14, 11, Math.PI, 0);
        ctx.fill();
        shape(ctx, [[-44, -8], [-54, 0], [-44, 8]], c.panel);
        box(ctx, -46, -25, w + 12, 50, 12, c.panel);
        const typed = smooth((loop - 0.5 - i * 1.1) / 0.7);
        if (typed > 0) {
          box(ctx, -34, -13, (w - 14) * typed, 8, 4, c.text);
          box(ctx, -34, 5, (w - 50) * typed, 8, 4, c.dim);
        }
      }));
    });
  },

  share(ctx, t, c) {
    // One post reaches more and more people.
    const loop = t % 4;
    const ends = [[70, -62], [82, 0], [70, 62]];
    ends.forEach(([x, y], i) => {
      const p = smooth((loop - 0.3 - i * 0.3) / 0.7);
      const end = smooth((4 - loop) / 0.3);
      line(ctx, [[-58, 0], [x, y]], 6, c.line);
      faded(ctx, end, () => { if (p > 0) line(ctx, [[-58, 0], [-58 + (x + 58) * p, y * p]], 6, c.accent); });
      const got = smooth((p - 0.8) / 0.2) * end;
      dot(ctx, x, y, 18 + 3 * got, c.accent);
      dot(ctx, x, y, 14, c.panel);
      faded(ctx, got, () => { dot(ctx, x, y, 21, c.accent); heart(ctx, x, y + 1, 21, c.onAccent); });
      if (p > 0 && p < 1) dot(ctx, -58 + (x + 58) * p, y * p, 8, c.hot);
    });
    at(ctx, -58, 0, 1 + 0.06 * during(loop, 0.1, 0.5, 0.2), () => {
      dot(ctx, 0, 0, 36, c.accent);
      play(ctx, 1, 0, 15, c.onAccent);
    });
  },

  chart(ctx, t, c, family) {
    // Views grow: bars rise and a line follows them.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.35);
    line(ctx, [[-88, -84], [-88, 84], [92, 84]], 7, c.text);
    const bars = chosen()?.bars;
    if (bars) {
      // Someone's own numbers, with their names below.
      const [step, most, low] = [176 / bars.length, Math.max(...bars.map((b) => b.value)) || 1, bars.some((b) => b.name) ? 62 : 80];
      bars.forEach((b, i) => {
        const p = smooth((loop - 0.2 - i * 0.22) / 0.5) * end;
        const [x, h] = [-84 + (i + 0.5) * step, (b.value / most) * (low + 58)];
        if (p > 0) box(ctx, x - step * 0.36, low - h * p, step * 0.72, h * p, [5, 5, 0, 0], b.value === most ? c.tones.green : c.accent);
        faded(ctx, p, () => fit(ctx, b.text, x, low - h * p - 6, 18, step - 3, c.text, family));
        if (b.name) fit(ctx, b.name, x, 78, 15, step - 3, c.dim, family);
      });
      return;
    }
    const heights = [34, 52, 46, 84, 122];
    const tops = heights.map((h, i) => [-62 + i * 34, 62 - h]);
    heights.forEach((h, i) => {
      const p = smooth((loop - 0.2 - i * 0.22) / 0.5) * end;
      if (p > 0) box(ctx, -73 + i * 34, 80 - h * p, 23, h * p, [5, 5, 0, 0], i === 4 ? c.tones.green : c.accent);
    });
    const go = smooth((loop - 1.6) / 1.2) * 4;
    if (go > 0) faded(ctx, end, () => {
      const k = Math.min(3, Math.floor(go));
      const tip = tops[k].map((v, i) => v + (tops[k + 1][i] - v) * (go - k));
      const points = [...tops.slice(0, k + 1), tip];
      line(ctx, points, 6, c.hot);
      const a = Math.atan2(tops[k + 1][1] - tops[k][1], tops[k + 1][0] - tops[k][0]);
      arrow(ctx, tip[0] + Math.cos(a) * 8, tip[1] + Math.sin(a) * 8, a, 15, 6, c.hot);
    });
  },

  money(ctx, t, c, family) {
    // Coins drop onto a growing pile.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.35);
    const coin = (x, y, color) => {
      box(ctx, x - 30, y - 8, 60, 16, 8, c.bg);
      box(ctx, x - 28, y - 6.5, 56, 13, 6.5, color);
      for (const k of [-14, 0, 14]) box(ctx, x + k - 1.5, y - 3.5, 3, 7, 1, c.onAccent);
    };
    const piles = [[-62, 2], [0, 4], [62, 6]];
    let n = 0;
    piles.forEach(([x, size]) => {
      for (let k = 0; k < size; k++) {
        const p = clamp((loop - 0.2 - n * 0.24) / 0.35);
        n += 1;
        if (p > 0) faded(ctx, smooth(p / 0.3) * end, () => coin(x, 78 - k * 14 - (1 - p * p) * 50, c.accent));
      }
    });
    line(ctx, [[-94, 91], [94, 91]], 6, c.text);
    // A big coin turns above the piles.
    const turn = Math.cos((t / 2.4) * TAU);
    ctx.save();
    ctx.translate(-34, -40 + wave(t, 2.4) * 3);
    ctx.scale(Math.max(0.12, Math.abs(turn)), 1);
    dot(ctx, 0, 0, 46, c.accent);
    ring(ctx, 0, 0, 37, 4, c.onAccent);
    words(ctx, '$', 0, 17, 48, c.onAccent, family);
    ctx.restore();
  },
};
