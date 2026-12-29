// Moving drawings about social media: feeds, trends and short videos.
// Same rules as motion.js.
import { counted } from './motion-values.js';
import { TAU, arrow, at, box, clamp, dot, during, faded, line, ring, shape, smooth, tick, wave, words, chosen, fit } from './motion-parts.js';
import { body, character, curve, face, heart, tints } from './motion-figure.js';

function flame(ctx, x, y, size, t, c) {
  const tip = wave(t, 0.5) * 5;
  const part = (s, color) => at(ctx, x, y, (size / 100) * s, () => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-52, 0, -44, -46, -22, -62);
    ctx.quadraticCurveTo(-20, -44, -10, -44);
    ctx.quadraticCurveTo(-16, -76, 8 + tip, -102);
    ctx.bezierCurveTo(8, -70, 40, -56, 36, -28);
    ctx.quadraticCurveTo(32, 0, 0, 0);
    ctx.fill();
  });
  part(1, c.tones.red);
  part(0.52, c.tones.yellow);
}

function phoneFrame(ctx, w, c, inside) {
  box(ctx, -w / 2, -98, w, 196, 18, c.text);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 7, -90, w - 14, 180, 12);
  ctx.clip();
  box(ctx, -w / 2, -98, w, 196, 0, c.panel);
  inside();
  ctx.restore();
}

// A round picture of a person.
function avatar(ctx, x, y, r, color, c) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.clip();
  dot(ctx, x, y, r, color);
  dot(ctx, x, y - r * 0.18, r * 0.36, c.bg);
  dot(ctx, x, y + r * 0.86, r * 0.62, c.bg);
  ctx.restore();
}

function hills(ctx, x, y, w, h, color, c) {
  dot(ctx, x + w * 0.74, y + h * 0.28, h * 0.13, c.hot);
  shape(ctx, [[x, y + h], [x + w * 0.35, y + h * 0.35], [x + w * 0.62, y + h * 0.75], [x + w * 0.78, y + h * 0.55], [x + w, y + h]], color);
}

const rising = (ctx, t, x, y, height, n, color, size = 20) => {
  for (let i = 0; i < n; i++) {
    const p = (t / 2.2 + i / n) % 1;
    faded(ctx, smooth(p / 0.2) * smooth((1 - p) / 0.35), () => heart(ctx, x + wave(p, 0.7, i * 0.3) * 8, y - p * height, size, color));
  }
};

export const SOCIAL = {
  trending(ctx, t, c, family) {
    // The third topic climbs to first place.
    const loop = t % 5;
    const climb = smooth((loop - 0.8) / 1.4) * smooth((5 - loop) / 0.35);
    const colors = [c.accent, c.tones.blue, c.hot];
    [0, 1, 2].forEach((i) => words(ctx, String(i + 1), -80, -46 + i * 56, 34, i ? c.dim : c.text, family));
    [0, 1, 2].forEach((i) => {
      const y = -58 + 56 * (i === 2 ? 2 - climb * 2 : i + climb);
      at(ctx, 14, y, i === 2 ? 1 + 0.06 * during(loop, 0.8, 2.4) : 1, () => {
        box(ctx, -72, -22, 152, 44, 11, colors[i]);
        box(ctx, -67, -17, 142, 34, 7, c.panel);
        words(ctx, '#', -48, 11, 32, colors[i], family);
        const topic = chosen()?.list[[1, 2, 0][i]];
        if (topic) fit(ctx, topic, i === 2 ? 3 : 20, 8, 22, i === 2 ? 64 : 98, c.text, family); else box(ctx, -28, -5, [62, 74, 54][i], 10, 5, c.text);
        if (i === 2) flame(ctx, 56, 16, 36, t, c);
      });
    });
  },

  hashtag(ctx, t, c, family) {
    // The sign is drawn, then topics pop up around it.
    const loop = t % 5;
    const end = smooth((5 - loop) / 0.3);
    const strokes = [[[-12, -62], [-28, 62]], [[28, -62], [12, 62]], [[-54, -24], [58, -24]], [[-58, 24], [54, 24]]];
    faded(ctx, end, () => strokes.forEach(([a, b], i) => {
      const p = smooth((loop - 0.1 - i * 0.22) / 0.3);
      if (p > 0) line(ctx, [a, a.map((v, k) => v + (b[k] - v) * p)], 17, c.accent);
    }));
    [[-68, -66, 44, c.hot], [70, -64, 50, c.tones.green], [-66, 72, 52, c.tones.pink], [70, 70, 42, c.tones.blue]].forEach(([x, y, w, color], i) => {
      const p = smooth((loop - 1.2 - i * 0.35) / 0.25) * end;
      if (p > 0) at(ctx, x, y + wave(t, 2, i * 0.25) * 3, p, () => {
        box(ctx, -w / 2, -12, w, 24, 12, color);
        words(ctx, '#', -w / 2 + 12, 6, 17, c.bg, family);
        box(ctx, -w / 2 + 21, -3, w - 30, 6, 3, c.bg);
      });
    });
  },

  feed(ctx, t, c) {
    // Posts scroll by, one gets a like.
    const beat = t / 2.4;
    const n = Math.floor(beat);
    const move = n + smooth((beat - n - 0.62) / 0.38);
    phoneFrame(ctx, 122, c, () => {
      for (let k = n - 1; k < n + 4; k++) {
        const y = -62 + (k - move) * 98;
        const color = [c.accent, c.tones.green, c.tones.pink, c.tones.blue][(k + 4) % 4];
        avatar(ctx, -40, y + 4, 9, color, c);
        box(ctx, -26, y - 1, 44, 6, 3, c.text);
        box(ctx, -26, y + 8, 28, 4, 2, c.dim);
        box(ctx, -49, y + 18, 98, 50, 5, c.line);
        hills(ctx, -49, y + 18, 98, 50, color, c);
        const liked = k < n || (k === n && beat - n > 0.3);
        heart(ctx, -41, y + 78, 16 + (k === n ? 8 * during(beat - n, 0.26, 0.46, 0.08) : 0), liked ? c.tones.red : c.dim);
        box(ctx, -28, y + 75, 36, 5, 2, c.dim);
      }
      box(ctx, -60, -92, 120, 22, 0, c.text);
      dot(ctx, -42, -80, 4.5, c.accent);
      box(ctx, -32, -83, 30, 6, 3, c.panel);
    });
  },

  reels(ctx, t, c) {
    // Short videos are swiped up.
    const beat = t / 2.8;
    const n = Math.floor(beat);
    const go = smooth((beat - n - 0.78) / 0.22);
    phoneFrame(ctx, 116, c, () => {
      for (const k of [0, 1]) {
        const y = (k - go) * 180;
        const kind = (n + k) % 3;
        const color = [c.accent, c.tones.pink, c.tones.green][kind];
        box(ctx, -51, -90 + y, 102, 180, 0, c.bg);
        at(ctx, -5, 8 + y, 0.74, () => {
          if (kind === 0) character(ctx, t, c, { mood: 'talk', shirt: color, raise: 1 });
          else if (kind === 1) character(ctx, t, c, { mood: 'laugh', shirt: color, hair: 'long', left: [-62, -30 + wave(t, 0.8) * 16], right: [62, -30 - wave(t, 0.8) * 16] });
          else character(ctx, t, c, { shirt: color, hair: 'curly', mood: 'surprised' });
        });
        box(ctx, -44, 66 + y, 52, 6, 3, c.text);
        box(ctx, -44, 76 + y, 34, 5, 2, c.dim);
      }
      const beatHeart = 1 + 0.2 * during(beat - n, 0.3, 0.5, 0.1);
      heart(ctx, 37, 6, 21 * beatHeart, beat - n > 0.35 && go < 0.5 ? c.tones.red : c.text);
      box(ctx, 28, 24, 18, 14, 6, c.text);
      shape(ctx, [[31, 34], [38, 36], [31, 43]], c.text);
      arrow(ctx, 46, 58, 0, 9, 4, c.text);
      line(ctx, [[29, 66], [33, 58], [44, 58]], 4, c.text);
      box(ctx, -51, 86, 102 * clamp((beat - n) / 0.78) * (1 - go), 4, 0, c.hot);
    });
    faded(ctx, during(beat - n, 0.7, 1, 0.1), () => { dot(ctx, 30, 78 - 80 * go, 11, c.text); ring(ctx, 30, 78 - 80 * go, 16, 3, c.text); });
  },

  stories(ctx, t, c) {
    // The ring fills part by part while stories play.
    const parts = 4;
    const beat = (t % 6) / 1.5;
    const now = Math.floor(beat);
    for (let i = 0; i < parts; i++) {
      const from = -Math.PI / 2 + (i * TAU) / parts + 0.13;
      const long = TAU / parts - 0.26;
      curve(ctx, 0, -8, 80, from, from + long, 11, c.line);
      const p = clamp(beat - i);
      if (p > 0) curve(ctx, 0, -8, 80, from, from + long * p, 11, [c.hot, c.tones.pink, c.tones.purple, c.accent][i]);
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -8, 65, 0, TAU);
    ctx.clip();
    dot(ctx, 0, -8, 65, c.panel);
    at(ctx, 0, 26, 0.88 + 0.06 * during(beat - now, 0, 0.3, 0.12), () => character(ctx, t, c, {
      shirt: [c.hot, c.tones.pink, c.tones.purple, c.accent][now], hair: 'bob', mood: ['smile', 'laugh', 'surprised', 'talk'][now],
    }));
    ctx.restore();
    dot(ctx, 58, 56, 21, c.bg);
    dot(ctx, 58, 56, 17, c.tones.blue);
    line(ctx, [[50, 56], [66, 56]], 5, c.bg);
    line(ctx, [[58, 48], [58, 64]], 5, c.bg);
  },

  live(ctx, t, c, family) {
    // The LIVE sign blinks, hearts rise and people join.
    box(ctx, -96, -78, 192, 156, 16, c.text);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-89, -71, 178, 142, 10);
    ctx.clip();
    box(ctx, -89, -71, 178, 142, 0, c.panel);
    at(ctx, -12, 22, 0.88, () => character(ctx, t, c, { mood: 'talk', hair: 'parted', right: [62 + wave(t, 1.3) * 5, 10] }));
    ctx.restore();
    const on = t % 1.2 < 0.8;
    box(ctx, -82, -65, 62, 25, 7, c.tones.red);
    faded(ctx, on ? 1 : 0.25, () => dot(ctx, -71, -52.5, 5, c.bg));
    words(ctx, 'LIVE', -44, -46, 18, c.bg, family);
    box(ctx, 24, -65, 58, 25, 7, c.text);
    avatar(ctx, 38, -52.5, 8, c.accent, c);
    const own = chosen();
    fit(ctx, own ? counted(own.count, t) : String(128 + Math.floor(t * 3)), 63, -46.5, 17, 33, c.bg, family);
    rising(ctx, t, 66, 62, 90, 4, c.tones.red);
  },

  influencer(ctx, t, c) {
    // Films with a phone in front of a ring light.
    ring(ctx, 0, -24, 66, 15, c.accent);
    faded(ctx, 0.35 + 0.15 * wave(t, 2), () => ring(ctx, 0, -24, 79, 7, c.accent));
    line(ctx, [[-28, 40], [-46, 96]], 7, c.line);
    line(ctx, [[28, 40], [46, 96]], 7, c.line);
    at(ctx, 0, 20, 0.84, () => character(ctx, t, c, { shirt: c.tones.pink, hair: 'long', mood: t % 3 < 1.8 ? 'talk' : 'smile', right: [66, -8 + wave(t, 2) * 2], left: [-58, 28 + wave(t, 1.1) * 12] }));
    box(ctx, 44, -28 + wave(t, 2) * 1.7, 26, 45, 5, c.text);
    dot(ctx, 51, -21 + wave(t, 2) * 1.7, 3.4, c.bg);
    faded(ctx, t % 1 < 0.6 ? 1 : 0.2, () => dot(ctx, 62, -21 + wave(t, 2) * 1.7, 3.4, c.tones.red));
    rising(ctx, t, 84, 10, 90, 3, c.tones.red, 22);
    rising(ctx, t + 0.8, -84, 20, 90, 3, c.hot, 18);
  },

  duet(ctx, t, c) {
    // Two people on one screen do the same moves.
    box(ctx, -96, -84, 192, 168, 14, c.text);
    [[-89, 'short', c.accent], [3, 'pigtails', c.tones.pink]].forEach(([x, hair, shirt], i) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, -77, 86, 154, 8);
      ctx.clip();
      box(ctx, x, -77, 86, 154, 0, i ? c.bg : c.panel);
      const m = wave(t, 1.2);
      at(ctx, x + 43 + m * 4, 30, 0.68, () => character(ctx, t + i, c, { hair, shirt, mood: 'laugh', left: [-58, 14 - m * 44], right: [58, 14 + m * 44] }));
      ctx.restore();
    });
    for (let i = 0; i < 4; i++) {
      const p = (t / 2.4 + i / 4) % 1;
      faded(ctx, Math.sin(p * Math.PI), () => at(ctx, -66 + i * 44 + wave(p, 0.8, i * 0.25) * 6, -34 - p * 30, 0.5, () => {
        const color = i % 2 ? c.hot : c.tones.green;
        line(ctx, [[-8, 14], [-8, -16], [14, -21], [14, 9]], 6, color);
        dot(ctx, -14, 15, 8, color);
        dot(ctx, 8, 10, 8, color);
      }));
    }
  },

  dance(ctx, t, c) {
    // A dance challenge on a floor of lights.
    const m = wave(t, 1);
    const n = wave(t, 0.5);
    for (const s of [-1, 1]) faded(ctx, 0.16 + 0.14 * Math.max(0, m * s), () => shape(ctx, [[s * 74, -96], [s * 88, -96], [s * 34, 84], [-s * 52, 84]], s > 0 ? c.tones.pink : c.accent));
    for (let i = 0; i < 6; i++) box(ctx, -94 + i * 32, 83, 28, 10, 3, Math.floor(t * 4) % 6 === i || Math.floor(t * 4 + 3) % 6 === i ? c.hot : c.line);
    body(ctx, m * 9, 30 + Math.abs(n) * 4, 1.12, t, c, {
      shirt: c.tones.pink, hair: 'bun', mood: 'laugh', lean: -m * 0.16,
      legs: [[0.3 + m * 0.35, 0.1 - m * 0.25], [-0.3 + m * 0.35, -0.1 - m * 0.25]],
      arms: [[1.7 + m * 0.7, 2.6 + m * 0.6], [-1.7 + m * 0.7, -2.6 + m * 0.6]],
    });
  },

  meme(ctx, t, c, family) {
    // The picture appears first, then the joke.
    const loop = t % 4.5;
    const end = smooth((4.5 - loop) / 0.3);
    box(ctx, -90, -92, 180, 184, 10, c.text);
    box(ctx, -83, -85, 166, 170, 5, c.panel);
    const funny = loop > 1.7;
    const y = funny ? -Math.abs(wave(t, 0.4)) * 4 : 0;
    at(ctx, 0, 2 + y, 1.12, () => {
      dot(ctx, 0, 0, 37, c.tones.yellow);
      face(ctx, t, c, funny ? 'laugh' : 'flat');
      const p = smooth((loop - 1.7) / 0.4) * end;
      if (p > 0) at(ctx, 0, -40 * (1 - p), 1, () => faded(ctx, p, () => { // the glasses drop into place
        for (const s of [-1, 1]) box(ctx, s * 15 - 13, -8, 26, 16, [3, 3, 8, 8], c.bg);
        line(ctx, [[-34, -6], [34, -6]], 4, c.bg);
      }));
    });
    faded(ctx, smooth((loop - 0.4) / 0.2) * end, () => words(ctx, 'NO TESTS', 0, -52, 31, c.text, family));
    faded(ctx, smooth((loop - 1.7) / 0.2) * end, () => words(ctx, 'IT WORKS', 0, 74, 31, c.hot, family));
  },

  poll(ctx, t, c, family) {
    // Votes come in and one answer wins.
    const loop = t % 5;
    const p = smooth((loop - 0.7) / 1.8) * smooth((5 - loop) / 0.35);
    box(ctx, -60, -84, 120, 13, 6, c.text);
    box(ctx, -38, -63, 76, 9, 4, c.dim);
    const own = chosen()?.list;
    const votes = own ?? [{ name: 'A', share: 72 }, { name: 'B', share: 28 }];
    const won = votes[1].share > votes[0].share ? 1 : 0;
    [[votes[0], c.accent], [votes[1], c.tones.pink]].forEach(([{ name, share }, color], i) => {
      const y = -36 + i * 60;
      box(ctx, -94, y, 188, 48, 12, color);
      box(ctx, -89, y + 5, 178, 38, 8, c.panel);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-89, y + 5, 178, 38, 8);
      ctx.clip();
      faded(ctx, 0.4, () => box(ctx, -89, y + 5, 178 * (share / 100) * p, 38, 0, color));
      ctx.restore();
      if (own) { ctx.font = `700 26px ${family}`; const w = Math.min(92, ctx.measureText(name).width); fit(ctx, name, -82 + w / 2, y + 34, 26, 92, c.text, family); } else words(ctx, name, -70, y + 34, 28, c.text, family);
      words(ctx, `${Math.round(share * p)}%`, 54, y + 34, 26, c.text, family);
    });
    faded(ctx, during(loop, 2.6, 4.7), () => { const [x, y] = own ? [88, -36 + won * 60] : [-34, -12]; if (votes[0].share !== votes[1].share) { dot(ctx, x, y, 13, c.tones.green); tick(ctx, x, y, 7, 4, c.bg); } });
  },

  reactions(ctx, t, c) {
    // Reactions jump up one after another.
    const kinds = ['like', 'laugh', 'surprised', 'cry', 'angry'];
    const jump = (i) => { const p = ((t - i * 0.32) % 2.6) / 0.6; return t > i * 0.32 && p < 1 ? Math.sin(p * Math.PI) : 0; };
    box(ctx, -98, 10, 196, 54, 27, c.text);
    box(ctx, -93, 15, 186, 44, 22, c.panel);
    kinds.forEach((kind, i) => {
      const j = jump(i);
      at(ctx, -74 + i * 37, 37 - j * 34, 0.44 + 0.26 * j, () => {
        dot(ctx, 0, 0, 36, kind === 'like' ? c.tones.red : kind === 'angry' ? c.tones.orange : c.tones.yellow);
        if (kind === 'like') heart(ctx, 0, 3, 46, c.bg);
        else face(ctx, t, c, kind);
      });
    });
    for (let i = 0; i < 4; i++) {
      const p = (t / 2.6 + i / 4) % 1;
      const kind = kinds[(i * 2) % 3];
      faded(ctx, Math.sin(p * Math.PI) * 0.9, () => at(ctx, -62 + i * 42 + wave(p, 0.8, i * 0.2) * 7, -26 - p * 58, 0.3, () => {
        if (kind === 'like') return heart(ctx, 0, 0, 80, c.tones.red);
        dot(ctx, 0, 0, 36, c.tones.yellow);
        face(ctx, t, c, kind);
      }));
    }
  },

  followers(ctx, t, c, family) {
    // New people fly in and the number grows.
    const colors = [c.tones.green, c.tones.pink, c.tones.blue, c.hot, c.tones.purple];
    for (let i = 0; i < 6; i++) {
      const beat = t / 2.4 + i / 6;
      const p = beat % 1;
      const a = ((Math.floor(beat) * 6 + i) * 2.4) % TAU;
      const r = 98 - 62 * smooth(p);
      faded(ctx, smooth(p / 0.2) * smooth((1 - p) / 0.15), () => avatar(ctx, Math.cos(a) * r, -20 + Math.sin(a) * r * 0.74, 15, colors[(Math.floor(beat) + i) % 5], c));
    }
    const pop = 0.05 * Math.max(0, wave(t, 0.4));
    at(ctx, 0, -20, 1 + pop, () => {
      dot(ctx, 0, 0, 43, c.bg);
      avatar(ctx, 0, 0, 38, c.accent, c);
    });
    box(ctx, -58, 48, 116, 40, 20, c.accent);
    const own = chosen();
    fit(ctx, own ? `${own.count.from ? '' : '+'}${counted(own.count, t, 3)}` : `+${Math.floor(t * 2.5) + 1}`, 0, 78, 30, 100, c.onAccent, family);
  },

  repost(ctx, t, c) {
    // Arrows circle around a post, and copies leave it.
    const turn = t * 1.4;
    for (const [k, color] of [[0, c.accent], [Math.PI, c.tones.green]]) {
      const from = turn + k;
      curve(ctx, 0, 0, 72, from, from + 2.3, 11, color);
      const a = from + 2.45;
      arrow(ctx, Math.cos(a) * 72, Math.sin(a) * 72, a + Math.PI / 2, 22, 11, color);
    }
    const p = 1 + 0.06 * wave(t, 1.4);
    at(ctx, 0, 0, p, () => {
      box(ctx, -36, -36, 72, 72, 10, c.text);
      box(ctx, -31, -31, 62, 42, 6, c.panel);
      hills(ctx, -31, -31, 62, 42, c.accent, c);
      box(ctx, -28, 17, 42, 5, 2, c.bg);
      box(ctx, -28, 26, 28, 5, 2, c.bg);
    });
  },

  recommend(ctx, t, c) {
    // An algorithm checks posts and passes on the ones that fit.
    const beat = t / 1.7;
    const n = Math.floor(beat);
    const p = beat - n;
    const card = (x, y, k, s = 1) => at(ctx, x, y, s, () => {
      const color = [c.tones.pink, c.tones.blue, c.tones.green][k % 3];
      box(ctx, -19, -23, 38, 46, 6, color);
      box(ctx, -14, -18, 28, 22, 3, c.bg);
      if (k % 3 === 0) heart(ctx, 0, -6, 17, color);
      else if (k % 3 === 1) shape(ctx, [[-5, -14], [7, -7], [-5, 0]], color);
      else dot(ctx, 0, -7, 6, color);
      box(ctx, -14, 9, 24, 5, 2, c.bg);
    });
    const good = n % 3 === 0;
    line(ctx, [[-98, 4], [98, 4]], 5, c.line);
    faded(ctx, smooth(p / 0.12), () => card(-120 + 78 * smooth(p / 0.45), -24, n + 1));
    const q = smooth((p - 0.1) / 0.7);
    faded(ctx, 1 - smooth((p - 0.75) / 0.2), () => card(good ? 16 + q * 58 : 8, good ? -24 : -24 + q * 104, n, 1 - 0.25 * (good ? 0 : q)));
    faded(ctx, during(p, 0.35, 0.98, 0.15), () => {
      const [x, y] = good ? [76, -66] : [46, 54];
      dot(ctx, x, y, 14, good ? c.tones.green : c.tones.red);
      if (good) tick(ctx, x, y, 7, 4.5, c.bg);
      else for (const s of [-1, 1]) line(ctx, [[x - 5, y - 5 * s], [x + 5, y + 5 * s]], 4.5, c.bg);
    });
    // The reader stands behind the gate.
    const scan = 1 - 2 * Math.abs(p - 0.5);
    box(ctx, -34, -80, 68, 28, 8, c.accent);
    for (const x of [-34, 26]) box(ctx, x, -60, 8, 66, 2, c.accent);
    for (let i = 0; i < 3; i++) faded(ctx, Math.floor(t * 5) % 3 === i ? 1 : 0.35, () => dot(ctx, -14 + i * 14, -66, 4.5, c.onAccent));
    line(ctx, [[-24, -48 + scan * 48], [24, -48 + scan * 48]], 3.5, c.hot);
    at(ctx, 72, 60, 0.4, () => character(ctx, t, c, { shirt: c.accent, mood: good && p > 0.3 ? 'laugh' : 'smile' }));
  },
};
