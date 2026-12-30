// Moving drawings for ```motion blocks. Each one is drawn in a box from -100 to
// 100 and depends only on the time since it appeared, so preview and export match.
import { CHARACTERS, EMOTIONS, TOGETHER } from './motion-characters.js';
import { CREATOR } from './motion-creator.js';
import { CS } from './motion-cs.js';
import { DEV } from './motion-dev.js';
import { CREW, CREW_DEEDS, INFRA } from './motion-devops.js';
import { CLUB_NAMES } from './football-clubs.js';
import { BADGES, FOOTBALL, FOOTBALL_DEEDS, PLAYERS, TROPHIES } from './motion-football.js';
import { LESSON, LESSON_DEEDS } from './motion-english.js';
import { bubble, character, tints } from './motion-figure.js';
import { OWN, rateOf } from './lesson.js';
import { SECOND } from './motion-v2.js';
import { THIRD } from './motion-v3.js';
import { cartoon } from './cartoon.js';
import { anime } from './anime.js';
import { comic } from './comic.js';
import { comicPerson } from './comic-people.js';

// The designs of every drawing: "-v2", "-v3" and "-v4" after its name.
const DESIGNS = { v2: (ctx, t, draw) => cartoon(ctx, draw), v3: anime, v4: comic };
import { repaint, toneIn } from './look.js';
import { STATUS } from './motion-values.js';
import { WORDS } from './motion-words.js';
import { useDrawings } from './motion-things.js';
import { OBJECTS, floating } from './motion-objects.js';
import { FORMS, FRUITS, INSECTS, SEA, VEGETABLES, VEHICLES, WILD } from './motion-pictures.js';
import { SIGN_GROUPS, isSign } from './motion-signs.js';
import { pictures } from './markup.js';
import { OPS } from './motion-ops.js';
import { SECURITY, SOFTWARE } from './motion-software.js';
import { SOCIAL } from './motion-social.js';
import { STORY } from './motion-story.js';
import { ANIMALS, PLAY } from './motion-toddler.js';
import { ACTIONS } from './motion-actions.js';
import { MORE_ANIMALS } from './motion-animals.js';
import { INK } from './motion-bright.js';
import { DOERS, personFor } from './motion-costumes.js';
import { DEEDS_MORE } from './motion-deeds.js';
import { DEVICE_NAMES, EQUIPMENT, SCREEN_DEEDS, USING } from './motion-devices.js';
import { ENTERPRISE, WORK_DEEDS } from './motion-enterprise.js';
import { FIELDS } from './motion-fields.js';
import { JOBS } from './motion-jobs.js';
import { PEOPLE } from './motion-people.js';
import { TAU, at, box, clamp, dot, faded, gear, fit, chosen, line, painting, smooth, wave, withValues, withWords, wordOf, words } from './motion-parts.js';

// `lit` is the band that is being read, or -1.
function cylinder(ctx, w, top, band, lit, glow, c) {
  const ry = w * 0.16;
  const bands = 3;
  const half = w / 2;
  for (let i = bands - 1; i >= 0; i--) {
    const y = top + i * band;
    const side = () => {
      ctx.beginPath();
      ctx.ellipse(0, y, half, ry, 0, Math.PI, 0, true);
      ctx.lineTo(half, y + band - 7);
      ctx.ellipse(0, y + band - 7, half, ry, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
    };
    ctx.fillStyle = c.panel;
    side();
    if (i === lit) faded(ctx, glow, () => { ctx.fillStyle = c.accent; side(); });
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 4;
    ctx.stroke();
    dot(ctx, -half + 17, y + band * 0.5 + ry * 0.62, 4.5, i === lit && glow > 0.5 ? c.onAccent : c.tones.green);
  }
  ctx.beginPath();
  ctx.ellipse(0, top, half, ry, 0, 0, TAU);
  ctx.fillStyle = c.accent;
  ctx.fill();
}

// A cloud 164 wide, centered on 0, 0.
function cloudShape(ctx, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(-82, -8, 164, 50, 25);
  for (const [x, y, r] of [[-38, -8, 32], [14, -20, 44], [52, 4, 28]]) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, TAU);
  }
  ctx.fill();
}

const NODES = [[-74, -46], [0, -80], [74, -46], [74, 46], [0, 80], [-74, 46], [0, 0]];
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6]];
const ROUTE = [0, 6, 2, 3, 4, 6, 1]; // the packet starts again from 0, which is next to 1

const SUM = [['7', '7'], ['+', '7 +'], ['5', '7 + 5'], ['=', '12']];
const KEYS = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];

const TECH = {
  person(ctx, t, c, family, act) {
    if (comicPerson(ctx, t, c, { ...act })) return;
    // Waves on arrival, then again every five seconds.
    const k = (t % 5) - 0.4;
    character(ctx, t, c, { ...act, raise: smooth(k / 0.4) * smooth((2.6 - k) / 0.4) });
  },
  woman(ctx, t, c, family, act) {
    if (comicPerson(ctx, t, c, { shirt: c.tones.purple, ...act, soft: true })) return;
    const k = (t % 5) - 0.4;
    character(ctx, t, c, { shirt: c.tones.purple, hair: 'bob', ...act, raise: smooth(k / 0.4) * smooth((2.6 - k) / 0.4) });
  },

  people(ctx, t, c) {
    const talk = t % 3.6;
    at(ctx, -57, 28, 0.62, () => character(ctx, t + 1.1, c, { shirt: c.tones.blue }));
    at(ctx, 57, 28, 0.62, () => character(ctx, t + 2.2, c, { shirt: c.tones.green }));
    at(ctx, 0, 24, 0.76, () => character(ctx, t, c, { shirt: c.accent }));
    bubble(ctx, -50, -62, talk - 0.2, 1, c);
    bubble(ctx, 50, -62, talk - 2, -1, c);
  },

  computer(ctx, t, c) {
    box(ctx, -92, -84, 184, 122, 12, c.text);
    box(ctx, -83, -75, 166, 104, 6, c.panel);
    box(ctx, -14, 38, 28, 18, 0, c.line);
    box(ctx, -38, 53, 76, 8, 4, c.line);
    // Lines of code are typed, stay for a moment, then start again.
    const rows = [[0, 62, c.accent], [14, 88, c.code.str], [14, 54, c.code.fn], [0, 36, c.accent]];
    const loop = t % 6;
    let typed = loop * 72;
    let cursor = null;
    faded(ctx, smooth((6 - loop) / 0.3), () => {
      rows.forEach(([indent, w, color], i) => {
        const now = Math.min(w, Math.max(0, typed));
        const y = -62 + i * 22;
        if (now > 0) box(ctx, -71 + indent, y, now, 10, 5, color);
        if (typed > 0 || !i) cursor = [-67 + indent + now, y - 3];
        typed -= w;
      });
      if (typed < 0 || t % 0.8 < 0.45) box(ctx, ...cursor, 6, 16, 1, c.hot);
    });
    // Keyboard: one key at a time goes down while text is typed.
    box(ctx, -80, 68, 160, 30, 7, c.text);
    const hit = typed < 0 ? (Math.floor(t * 8) * 7) % 20 : -1;
    for (let i = 0; i < 20; i++) {
      box(ctx, -73 + (i % 10) * 14.8, 73 + Math.floor(i / 10) * 11, 12, 8.5, 2, i === hit ? c.hot : c.panel);
    }
  },

  system(ctx, t, c) {
    // Parts around a turning gear, with data going in and out.
    const parts = [[-74, -70], [74, -70], [74, 70], [-74, 70]];
    const beat = (t % 4.8) / 1.2;
    const turn = Math.floor(beat);
    const p = beat - turn;
    parts.forEach(([x, y], i) => {
      line(ctx, [[0, 0], [x, y]], 5, c.line);
      const on = i === turn ? smooth(p / 0.2) * smooth((1 - p) / 0.2) : 0;
      at(ctx, x, y, 1 + 0.1 * on, () => {
        box(ctx, -24, -22, 48, 44, 9, c.accent);
        box(ctx, -20, -18, 40, 36, 6, c.panel);
        faded(ctx, on, () => box(ctx, -20, -18, 40, 36, 6, c.accent));
        for (const k of [0, 1, 2]) box(ctx, -12, -10 + k * 8, k === 1 ? 16 : 24, 4, 2, on > 0.5 ? c.onAccent : c.dim);
      });
    });
    const travel = smooth(p < 0.5 ? p * 2 : 2 - p * 2);
    const [x, y] = parts[turn];
    dot(ctx, x * (0.38 + 0.3 * travel), y * (0.38 + 0.3 * travel), 7, c.hot);
    gear(ctx, 0, 0, 47, 10, t * 0.9, c.text, c.bg);
    gear(ctx, 0, 0, 13, 6, -t * 1.8, c.accent, c.bg);
  },

  calculator(ctx, t, c, family) {
    const own = chosen();
    const { keys, step } = own?.sums[Math.floor(t / own.each) % own.sums.length] ?? { keys: SUM, step: 0.7 };
    const beat = (t % (own?.each ?? 5)) / step - 0.42 / step;
    const n = Math.min(keys.length - 1, Math.floor(beat));
    const press = n >= 0 && beat - n < 1 ? smooth((1 - (beat - n)) / 0.6) : 0;
    box(ctx, -66, -98, 132, 196, 16, c.text);
    box(ctx, -54, -86, 108, 42, 7, c.panel);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'right';
    ctx.font = `600 26px ${family}`;
    ctx.fillStyle = n === keys.length - 1 ? c.accent : c.text;
    const shown = n < 0 ? '0' : keys[n][1];
    const wide = ctx.measureText(shown).width;
    if (wide > 94) ctx.font = `600 ${Math.max(11, (26 * 94) / wide)}px ${family}`;
    ctx.save(); ctx.beginPath(); ctx.rect(-52, -86, 104, 42); ctx.clip();
    ctx.fillText(shown, 46, -56);
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.font = `600 17px ${family}`;
    KEYS.forEach((key, i) => {
      const down = n >= 0 && keys[n][0] === key ? press : 0;
      const x = -40.5 + (i % 4) * 27;
      const y = -21 + Math.floor(i / 4) * 32;
      at(ctx, x, y, 1 - 0.12 * down, () => {
        const strong = down > 0.2 || key === '=';
        box(ctx, -12, -13, 24, 26, 5, down > 0.2 ? c.hot : key === '=' ? c.accent : c.panel);
        ctx.fillStyle = down > 0.2 ? c.bg : strong ? c.onAccent : c.text;
        ctx.fillText(key, 0, 6);
      });
    });
  },

  server(ctx, t, c) {
    for (let i = 0; i < 3; i++) {
      const y = -92 + i * 58;
      box(ctx, -84, y, 168, 50, 9, c.accent);
      box(ctx, -79, y + 5, 158, 40, 6, c.panel);
      // A fan, bars that show the load, and lights.
      ctx.save();
      ctx.translate(-56, y + 25);
      dot(ctx, 0, 0, 15, c.line);
      ctx.rotate(t * (5 + i));
      for (let k = 0; k < 3; k++) {
        ctx.rotate(TAU / 3);
        ctx.fillStyle = c.panel;
        ctx.beginPath();
        ctx.ellipse(0, -7.5, 3.6, 6.5, 0.4, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      for (let k = 0; k < 6; k++) {
        const h = 9 + 17 * Math.abs(wave(t, 1.7 + k * 0.23, i * 0.31 + k * 0.17));
        box(ctx, -30 + k * 11, y + 38 - h, 7, h, 2, c.accent);
      }
      dot(ctx, 48, y + 25, 6, c.tones.green);
      faded(ctx, Math.floor(t * 6 + i * 1.7) % 3 ? 1 : 0.2, () => dot(ctx, 65, y + 25, 6, c.hot));
    }
    box(ctx, -66, 82, 22, 10, 3, c.line);
    box(ctx, 44, 82, 22, 10, 3, c.line);
  },

  database(ctx, t, c) {
    // A record drops in, then the band that stores it lights up.
    const loop = t % 1.8;
    const lit = Math.floor(t / 1.8) % 3;
    const fall = clamp(loop / 0.7);
    faded(ctx, smooth(fall / 0.2) * smooth((1 - fall) / 0.15), () => box(ctx, -20, -98 + fall * fall * 44, 40, 14, 4, c.hot));
    cylinder(ctx, 138, -38, 38, lit, smooth((loop - 0.65) / 0.2) * smooth((1.7 - loop) / 0.4), c);
  },

  databases(ctx, t, c) {
    // The left one copies its records to the right one.
    const loop = t % 2;
    const lit = Math.floor(t / 2) % 3;
    const glow = (from) => smooth((loop - from) / 0.2) * smooth((from + 0.8 - loop) / 0.3);
    line(ctx, [[-52, -40], [-52, -72], [52, -72], [52, -40]], 5, c.line);
    at(ctx, -52, 0, 1, () => cylinder(ctx, 84, -26, 34, lit, glow(0), c));
    at(ctx, 52, 0, 1, () => cylinder(ctx, 84, -26, 34, lit, glow(1.2), c));
    for (let i = 0; i < 3; i++) {
      const p = (loop - 0.35 - i * 0.14) / 0.7;
      if (p <= 0 || p >= 1) continue;
      const d = smooth(p) * 168;
      const [x, y] = d < 32 ? [-52, -40 - d] : d < 136 ? [-52 + d - 32, -72] : [52, -72 + d - 136];
      dot(ctx, x, y, 7.5, c.hot);
    }
  },

  network(ctx, t, c) {
    // A packet hops from device to device, and each one lights up as it arrives.
    for (const [a, b] of LINKS) line(ctx, [NODES[a], NODES[b]], 4, c.line);
    const beat = t / 0.8;
    const hop = Math.floor(beat);
    const p = beat - hop;
    const from = ROUTE[hop % ROUTE.length];
    const to = ROUTE[(hop + 1) % ROUTE.length];
    const go = smooth(p / 0.8);
    const spot = (f) => NODES[from].map((v, i) => v + (NODES[to][i] - v) * f);
    line(ctx, [NODES[from], spot(go)], 6, c.accent);
    NODES.forEach(([x, y], i) => {
      const on = i === from ? 1 - smooth(p / 0.7) : i === to ? smooth((p - 0.7) / 0.2) : 0;
      const r = i === 6 ? 24 : 17;
      if (on > 0) faded(ctx, on * 0.35, () => dot(ctx, x, y, r + 8, c.accent));
      dot(ctx, x, y, r, c.accent);
      dot(ctx, x, y, r - 4, c.panel);
      faded(ctx, on, () => dot(ctx, x, y, r - 4, c.accent));
      dot(ctx, x, y, i === 6 ? 8 : 5, on > 0.5 ? c.onAccent : c.tones.green);
    });
    if (p < 0.85) dot(ctx, ...spot(go), 8, c.hot);
  },

  cloud(ctx, t, c) {
    // Files go up on the left and come down on the right.
    const drift = wave(t, 4) * 3;
    for (const [x, dir, shift, color] of [[-34, -1, 0, c.hot], [34, 1, 0.5, c.tones.green]]) {
      line(ctx, [[x, 30], [x, 92]], 4, c.line);
      for (const k of [0, 0.5]) {
        const p = (t / 1.8 + shift + k) % 1;
        const y = dir < 0 ? 86 - p * 62 : 24 + p * 62;
        faded(ctx, smooth(p / 0.15) * smooth((1 - p) / 0.15), () => {
          box(ctx, x - 11, y - 13, 22, 26, 4, color);
          line(ctx, [[x - 5, y + dir * 2.5], [x, y + dir * 7], [x + 5, y + dir * 2.5]], 3, c.bg);
          line(ctx, [[x, y - dir * 7], [x, y + dir * 6]], 3, c.bg);
        });
      }
    }
    at(ctx, drift, -32, 1.08 + 0.015 * wave(t, 1.8), () => cloudShape(ctx, c.accent));
    // Lights show that the cloud is made of working machines.
    for (let i = 0; i < 3; i++) {
      faded(ctx, 0.3 + 0.7 * Math.max(0, wave(t, 1.5, -i * 0.2)), () => dot(ctx, drift - 22 + i * 22, -20, 6, c.onAccent));
    }
  },

  phone(ctx, t, c) {
    // A message arrives, the phone shakes, a finger taps, and a reply is sent.
    const loop = t % 5;
    const ring = loop > 0.5 && loop < 1 ? wave(loop, 0.1) * 0.035 : 0;
    const end = smooth((5 - loop) / 0.3);
    ctx.save();
    ctx.rotate(ring);
    box(ctx, -54, -98, 108, 196, 18, c.text);
    box(ctx, -47, -90, 94, 180, 12, c.panel);
    box(ctx, -14, -85, 28, 6, 3, c.text);
    const message = (start, x, y, w, color, ink, side) => {
      const p = smooth((loop - start) / 0.3);
      faded(ctx, p * end, () => {
        box(ctx, x + side * 14 * (1 - p), y, w, 32, 10, color);
        box(ctx, x + side * 14 * (1 - p) + 9, y + 9, w - 18, 4.5, 2, ink);
        box(ctx, x + side * 14 * (1 - p) + 9, y + 18, (w - 18) * 0.6, 4.5, 2, ink);
      });
    };
    message(0.5, -40, -66, 62, c.accent, c.onAccent, -1);
    message(2.5, -22, -26, 62, c.tones.green, c.bg, 1);
    message(3.4, -40, 14, 54, c.accent, c.onAccent, -1);
    // Text box and send button.
    const tap = loop - 2.1;
    const press = smooth(tap / 0.15) * smooth((0.45 - tap) / 0.2);
    box(ctx, -40, 62, 54, 18, 9, c.line);
    dot(ctx, 30, 71, 11 - 2 * press, c.hot);
    line(ctx, [[26, 73], [30, 67], [34, 73]], 3, c.bg);
    if (tap > 0 && tap < 0.7) {
      faded(ctx, 1 - tap / 0.7, () => {
        ctx.strokeStyle = c.hot;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(30, 71, 11 + tap * 22, 0, TAU);
        ctx.stroke();
      });
    }
    ctx.restore();
  },

  api(ctx, t, c, family) {
    // A request goes in, the API works, and a response comes out.
    const loop = t % 3.4;
    const calls = chosen()?.calls;
    const now = calls?.[Math.floor(t / 3.4) % calls.length];
    const work = smooth((loop - 0.9) / 0.2) * smooth((1.9 - loop) / 0.25);
    const label = (text, x, y, size, color) => words(ctx, text, x, y, size, color, family);
    for (const [x, tip, d] of [[-46, 4, 1], [46, 92, -1]]) {
      line(ctx, [[x, 4], [x, 92]], 5, c.line);
      line(ctx, [[x - 9, tip + 10 * d], [x, tip], [x + 9, tip + 10 * d]], 5, c.line);
    }
    const pill = (text, x, p, from, to, color) => {
      if (p <= 0 || p >= 1) return;
      const y = from + (to - from) * smooth(p);
      faded(ctx, smooth(p / 0.15) * smooth((1 - p) / 0.12), () => {
        box(ctx, x - 32, y - 14, 64, 28, 14, color);
        fit(ctx, text, x, y + 6, 17, 54, c.bg, family);
      });
    };
    pill(now?.method ?? 'GET', -46, loop / 1, 82, 0, c.hot);
    const result = c.tones[{ 1: 'blue', 3: 'yellow', 4: 'orange', 5: 'red' }[String(now?.status)[0]] ?? 'green'];
    pill(String(now?.status ?? 200), 46, (loop - 1.8) / 1.1, 0, 82, result);
    box(ctx, -92, -92, 184, 92, 14, c.accent);
    box(ctx, -86, -86, 172, 80, 9, c.panel);
    faded(ctx, work, () => box(ctx, -86, -86, 172, 80, 9, c.accent));
    const ink = work > 0.5 ? c.onAccent : c.accent;
    if (now) {
      const front = work > 0.5 ? c.onAccent : c.text;
      fit(ctx, wordOf('API'), 0, -58, 27, 104, front, family);
      fit(ctx, `${now.method} ${now.path}`.trim(), 0, -36, 17, 104, front, family);
      faded(ctx, smooth((loop - 1.9) / 0.2) * smooth((3.4 - loop) / 0.2), () => fit(ctx, `${now.status} ${STATUS[now.status] ?? ''}`.trim(), 0, -15, 16, 112, result, family));
    } else label('API', 0, -32, 40, work > 0.5 ? c.onAccent : c.text);
    label('{', -62 - 5 * work, -30, 48, ink);
    label('}', 62 + 5 * work, -30, 48, ink);
  },
};

// Someone who says a line in a dialogue. `act` is { mood, talking, deed }. With a
// deed, such as typing, they do it in the same clothes. `mood` is then only set for
// a feeling that was written.
const SHIRTS = ['blue', 'purple', 'green', 'red', 'pink', 'gray'];
const HAIR = { man: ['short', 'parted', 'curly', 'spiky'], woman: ['bob', 'long', 'bun', 'pigtails'] };
export function drawSpeaker(ctx, { kind, twin, design }, x, y, size, t, c, family, act) {
  const paint = () => {
    const color = c.tones[SHIRTS[(twin + (kind === 'woman' ? 1 : 0)) % SHIRTS.length]];
    if (act.deed && HAIR[kind] && comicPerson(ctx, Math.max(0, t), c, { ...act, shirt: color, soft: kind === 'woman', twin, family })) return;
    if (act.deed) {
      const person = HAIR[kind] ? { hair: HAIR[kind][twin % 4] } : personFor(kind, Math.max(0, t), c, family, act);
      const shirt = HAIR[kind] || twin ? SHIRTS[(twin + (kind === 'woman' ? 1 : 0)) % SHIRTS.length] : person.shirt;
      const who = { ...person, shirt, mood: act.mood, talking: act.talking, ...(HAIR[kind] && { byHand: { soft: kind === 'woman', shirt: color, twin } }) };
      DRAWINGS[act.deed](ctx, Math.max(0, t), dressed(c, kind, person, SOLO.includes(act.deed) ? who : null), family, who);
    } else if (HAIR[kind] && comicPerson(ctx, t, c, { ...act, shirt: color, soft: kind === 'woman', twin })) return;
    else if (HAIR[kind]) character(ctx, t, c, { act, shirt: color, hair: HAIR[kind][twin % 4] });
    // A second boy or cat gets another color.
    else DRAWINGS[kind](ctx, t, c, family, twin ? { ...act, shirt: color } : act);
  };
  at(ctx, x, y, size / 200, () => (design ? DESIGNS[design](ctx, t, paint) : paint()));
}

const some = (names) => Object.fromEntries(names.split(' ').map((name) => [name, OBJECTS[name]]));
const PICTURES = {
  'Wild and farm animals, birds': { ...some('goat zebra snake bird dinosaur dragon'), ...floating(WILD) },
  'Insects and small animals': { ...some('bee ant ladybug snail'), ...floating(INSECTS) },
  'Fish and sea animals': { ...some('whale shark octopus crab'), ...floating(SEA) },
  'Fruits': { ...some('orange apple banana lemon grapes mango watermelon strawberry pineapple'), ...floating(FRUITS) },
  'Vegetables': { ...some('tomato carrot mushroom'), ...floating(VEGETABLES) },
  'Vehicles': VEHICLES,
  'Shapes': FORMS,
  ...SIGN_GROUPS,
  'Food and things at home': some('egg cup umbrella pencil hat chair water milk bread burger cactus sofa lamp'),
};
const GROUPS = {
  'People and technology': TECH, 'Computer science': CS, 'Software engineering': SOFTWARE, 'Programming and frameworks': DEV, 'Security': SECURITY,
  'DevOps, SRE and systems': { ...OPS, ...INFRA }, 'English teaching': LESSON, 'Content creation': CREATOR,
  'Social media trends': SOCIAL, 'Storytelling': STORY, 'Characters': { ...CHARACTERS, ...PEOPLE }, 'People at work': { ...JOBS, ...CREW, ...PLAYERS }, 'Actions': { ...ACTIONS, ...DEEDS_MORE, ...EQUIPMENT, ...WORK_DEEDS, ...CREW_DEEDS, ...LESSON_DEEDS, ...FOOTBALL_DEEDS }, 'Business and marketing': ENTERPRISE, 'Actions with devices': USING, 'Feelings': EMOTIONS, 'Characters together': TOGETHER,
  'Animals for toddlers': { ...ANIMALS, ...MORE_ANIMALS }, 'Toddlers play and learn': PLAY,
  ...PICTURES,
  ...FIELDS,
  'Football matches': FOOTBALL, 'Football trophies': TROPHIES, 'Football clubs': BADGES,
  '2D pictures (v2)': SECOND, 'Anime pictures (v3)': THIRD,
};
const DRAWINGS = Object.assign({}, ...Object.values(GROUPS));
export const MOTIONS = Object.keys(DRAWINGS);
useDrawings(Object.fromEntries(Object.entries(DRAWINGS).filter(([name]) => !Object.hasOwn(LESSON, name) && !Object.hasOwn(LESSON_DEEDS, name))));
// ":dog-v2:" is the dog in the 2D design, and ":dog-v3:" in the anime one. A few have a picture of their own for it.
const pictureFor = (icon) => {
  const name = icon.replace(/-/g, '');
  if (MOTIONS.includes(name)) return [name];
  const design = /.-(v[234])$/.exec(icon)?.[1];
  if (!design) return null;
  const usual = motionFor(icon.slice(0, -3)); // also ":rocket-v2:", another word for one
  return usual ? [usual, { design }] : null;
};
pictures.has = (name) => !!pictureFor(name);
pictures.draw = (ctx, icon, x, y, size) => {
  const [name, more] = pictureFor(icon) ?? [];
  if (name && pictures.c) drawMotion(ctx, name, x, y, size, pictures.t, pictures.c, pictures.c.family, more);
};
// The groups that are pictures of things, for the list in the format guide.
export const PICTURE_GROUPS = ['Animals for toddlers', ...Object.keys(PICTURES)];
export const MOTION_GROUPS = Object.fromEntries(Object.entries(GROUPS).map(([group, drawings]) => [group, Object.keys(drawings)]));

const OTHER_NAMES = {
  rabbitv2: 'bunnyv2', manv2: 'personv2', userv2: 'personv2', rabbitv3: 'bunnyv3', manv3: 'personv3', userv3: 'personv3',
  ...CLUB_NAMES,
  footballplayer: 'footballer', soccerplayer: 'footballer', players: 'footballer', striker: 'footballer', midfielder: 'footballer', defender: 'footballer', winger: 'footballer', keeper: 'goalkeeper', goalie: 'goalkeeper', linesman: 'referee',
  footballcoach: 'footballmanager', soccercoach: 'footballmanager', supporter: 'footballfan', footballfans: 'footballfan', soccerfan: 'footballfan', pundit: 'commentator',
  shooting: 'shootingball', kickingball: 'shootingball', dribble: 'dribbling', dribblingball: 'dribbling', passing: 'passingball', heading: 'headingball', header: 'headingball', bicyclekick: 'overheadkick', savingball: 'savinggoal', savingpenalty: 'savinggoal', goalkeeping: 'savinggoal',
  penalty: 'takingpenalty', penaltykick: 'takingpenalty', freekick: 'takingfreekick', slidingtackle: 'tackling', tackle: 'tackling', throwin: 'throwingin', juggling: 'jugglingball', scoring: 'celebratinggoal', scoringgoal: 'celebratinggoal', liftingcup: 'liftingtrophy', holdingtrophy: 'liftingtrophy',
  livescore: 'scoreboard', matchscore: 'scoreboard', tactics: 'formation', footballpitch: 'formation', arena: 'stadium', footballstadium: 'stadium', footballball: 'soccerball', jersey: 'footballshirt', soccershirt: 'footballshirt', footballkit: 'footballshirt', soccerboots: 'footballboots', cleats: 'footballboots',
  bookingcard: 'yellowcard', sentoff: 'redcard', cornerkick: 'cornerflag', var: 'varcheck', videoreferee: 'varcheck', substitute: 'substitution', substitutions: 'substitution', injurytime: 'matchclock', ballpossession: 'possession', standings: 'leaguetable', bracket: 'knockout', knockoutstage: 'knockout', shootout: 'penaltyshootout',
  teambadge: 'club', clubbadge: 'club', footballclub: 'club', leaguechampions: 'leaguetrophy', championscup: 'europeancup', europacup: 'europatrophy', conferencecup: 'conferencetrophy', nationalcup: 'domesticcup', topscorer: 'goldenboot', manofthematch: 'bestplayer', playerofthematch: 'bestplayer', mvp: 'bestplayer',
  octopuses: 'octopus', bike: 'bicycle', eggplants: 'eggplant', aubergine: 'eggplant', brinjal: 'eggplant', chilli: 'chili', chillies: 'chili', capsicum: 'bellpepper', greenbean: 'greenbeans', pea: 'peas', maize: 'corn', beet: 'beetroot', waterbuffalo: 'buffalo', racoon: 'raccoon', hippopotamus: 'hippo', rhinoceros: 'rhino', gecko: 'lizard', prawn: 'shrimp', prawns: 'shrimp', ray: 'stingray', nemo: 'clownfish', tuktuk: 'threewheeler', saikkar: 'trishaw', bullockcart: 'oxcart', horsecart: 'oxcart', cab: 'taxi', fireengine: 'firetruck', racingcar: 'racecar', digger: 'excavator', cementtruck: 'cementmixer', concretemixer: 'cementmixer', subway: 'metro', chopper: 'helicopter', spacerocket: 'spaceship', spaceshuttle: 'spaceship', cruise: 'ship', cruiseship: 'ship', rhombus: 'diamond', halfcircle: 'semicircle', crescentmoon: 'crescent', halfmoon: 'crescent', plussign: 'cross', trapezium: 'trapezoid',
  dino: 'dinosaur', trex: 'dinosaur', apples: 'apple', oranges: 'orange', bananas: 'banana', mangoes: 'mango', grape: 'grapes', eggs: 'egg', birds: 'bird', goats: 'goat', zebras: 'zebra', snakes: 'snake', bees: 'bee', ants: 'ant', ladybird: 'ladybug', whales: 'whale', sharks: 'shark', crabs: 'crab', dragons: 'dragon', hamburger: 'burger', toast: 'bread', couch: 'sofa', mug: 'cup', glassofwater: 'water',
  goroutine: 'goroutines', golang: 'goroutines', channels: 'channel', nodejs: 'eventloop', javascript: 'eventloop', callstack: 'eventloop', promises: 'promise', async: 'promise', asyncawait: 'promise',
  component: 'components', componenttree: 'components', react: 'components', reactjs: 'components', vdom: 'virtualdom', dom: 'virtualdom', reactivity: 'reactive', signals: 'reactive', signal: 'reactive', vue: 'reactive', vuejs: 'reactive',
  twowaybinding: 'binding', databinding: 'binding', types: 'typecheck', typescript: 'typecheck', typechecking: 'typecheck', controller: 'mvc', laravel: 'mvc', goravel: 'mvc', middlewares: 'middleware',
  dependencyinjection: 'inject', di: 'inject', angular: 'inject', php: 'rendering', ssr: 'rendering', serverrendering: 'rendering', eloquent: 'orm', python: 'indent', indentation: 'indent',
  responsivedesign: 'responsive', webapp: 'responsive', website: 'responsive', webpage: 'responsive', wireframes: 'wireframe', prototype: 'wireframe', uidesign: 'wireframe', sdlc: 'lifecycle', agile: 'lifecycle', softwarelifecycle: 'lifecycle',
  reviewcode: 'codereview', codereviews: 'codereview', dailylife: 'workday', devlife: 'workday',
  mail: 'email', newsletter: 'email', emails: 'email', emailmarketing: 'email', inbox: 'email', onlineevent: 'webinar', workshop: 'webinar', seminar: 'webinar', campaigns: 'campaign', socialmediamarketing: 'campaign', digitalmarketing: 'campaign',
  dashboards: 'dashboard', statistics: 'dashboard', kpis: 'kpi', performance: 'kpi', okr: 'kpi', gauge: 'kpi', reports: 'report', annualreport: 'report', businessreport: 'report', milestone: 'roadmap', milestones: 'roadmap', reviews: 'review', rating: 'review', ratings: 'review', testimonial: 'review', customerreview: 'review',
  certificates: 'certificate', certification: 'certificate', iso: 'certificate', portfolio: 'briefcase', collaboration: 'teamwork', puzzle: 'teamwork', cooperation: 'teamwork', employee: 'badge', employees: 'badge', staff: 'badge', idcard: 'badge', onboarding: 'badge', comingsoon: 'countdown', voucher: 'coupon', coupons: 'coupon', flashsale: 'coupon',
  tasks: 'checklist', todo: 'checklist', todolist: 'checklist', requirements: 'checklist', splittest: 'abtest', abtesting: 'abtest', experiment: 'abtest', customer: 'customers', clients: 'customers', client: 'customers', crm: 'customers', community: 'customers', branding: 'brand', logo: 'brand', brandkit: 'brand', policy: 'compliance', regulation: 'compliance', audit: 'compliance', gdpr: 'compliance', contentplan: 'contentcalendar', postschedule: 'contentcalendar',
  brainstorm: 'brainstorming', signcontract: 'signingcontract', signingdocument: 'signingcontract', signingpapers: 'signingcontract', unbox: 'unboxing', openingbox: 'unboxing', golivenow: 'goinglive', livestreaming: 'goinglive', welcome: 'welcoming', packingorder: 'packing', packingorders: 'packing', helpingcustomer: 'supporting', helpingcustomers: 'supporting', answeringcustomer: 'supporting', support: 'supporting', customersupport: 'supporting', grandopening: 'cuttingribbon', opening: 'cuttingribbon', planningwork: 'planning', kanban: 'planning', posts: 'posting', sharingpost: 'posting', postingonline: 'posting', recruitment: 'hiring', recruiting: 'hiring', recruit: 'hiring', jobs: 'hiring', vacancy: 'hiring', wearehiring: 'hiring',
  user: 'person', man: 'person', persons: 'people', users: 'people', team: 'people', group: 'people',
  computers: 'computer', computor: 'computer', pc: 'computer', laptop: 'computer', desktop: 'computer',
  systems: 'system', calculators: 'calculator', servers: 'server', db: 'database', dbs: 'databases',
  networks: 'network', internet: 'network', lan: 'network', clouds: 'cloud', phones: 'phone', mobile: 'phone', smartphone: 'phone',
  apis: 'api', endpoint: 'api',
  ideas: 'idea', bulb: 'idea', lightbulb: 'idea', document: 'script', blog: 'script', schedule: 'calendar', plan: 'calendar',
  cameras: 'camera', filming: 'camera', recording: 'camera', mic: 'microphone', podcast: 'microphone', voice: 'microphone', headphone: 'headphones', audio: 'headphones',
  videos: 'video', player: 'video', edit: 'editing', editor: 'editing', timeline: 'editing', photos: 'photo', image: 'photo', images: 'photo', picture: 'photo', thumbnail: 'photo',
  song: 'music', likes: 'like', love: 'like', subscriber: 'subscribe', subscribers: 'subscribe', follow: 'subscribe', notification: 'bell', notifications: 'bell',
  comment: 'comments', feedback: 'comments', shares: 'share', sharing: 'share', viral: 'share', charts: 'chart', analytics: 'chart', growth: 'chart', views: 'chart',
  queues: 'queue', fifo: 'queue', messagequeue: 'queue', kafka: 'queue', broker: 'queue', stacks: 'stack', lifo: 'stack', linkedlist: 'list',
  trees: 'tree', binarytree: 'tree', bst: 'tree', graphs: 'graph', shortestpath: 'graph', dijkstra: 'graph', sort: 'sorting', bubblesort: 'sorting',
  algorithm: 'sorting', algorithms: 'sorting', binarysearch: 'search', find: 'search', hashing: 'hash', hashmap: 'hash', hashtable: 'hash', dictionary: 'hash',
  sync: 'loop', refresh: 'loop', iterate: 'loop', retry: 'loop', brain: 'thinking', mind: 'thinking',
  loops: 'loop', iteration: 'loop', recursive: 'recursion', bits: 'binary', bytes: 'binary', processor: 'cpu', chip: 'cpu', ram: 'memory',
  thread: 'threads', concurrency: 'threads', parallel: 'threads', process: 'threads', compile: 'compiler', build: 'compiler',
  git: 'branch', gitbranch: 'branch', branches: 'branch', gitmerge: 'merge', pullrequest: 'merge', pr: 'merge', bugs: 'bug', error: 'bug', debug: 'bug', debugging: 'bug',
  tests: 'test', testing: 'test', unittest: 'test', packages: 'package', library: 'package', dependency: 'package', module: 'package', architecture: 'layers', layer: 'layers',
  microservice: 'microservices', services: 'microservices', monolith: 'microservices', shell: 'terminal', bash: 'terminal', cli: 'terminal', command: 'terminal', linux: 'terminal',
  locks: 'lock', encryption: 'lock', security: 'lock', mutex: 'lock', https: 'lock', keys: 'key', password: 'key', login: 'key', authentication: 'key', auth: 'key',
  protection: 'shield', antivirus: 'shield',
  cicd: 'pipeline', ci: 'pipeline', cd: 'pipeline', containers: 'container', docker: 'container', kubernetes: 'cluster', k8s: 'cluster', pods: 'cluster', pod: 'cluster', selfhealing: 'cluster',
  deployment: 'deploy', release: 'deploy', rocket: 'deploy', launch: 'deploy', revert: 'rollback', rollbacks: 'rollback', monitor: 'monitoring', metrics: 'monitoring', observability: 'monitoring', sre: 'monitoring',
  alerts: 'alert', incident: 'alert', oncall: 'alert', outage: 'alert', loadbalancer: 'balancer', loadbalancing: 'balancer', scale: 'scaling', autoscaling: 'scaling', scalability: 'scaling',
  log: 'logs', logging: 'logs', caching: 'cache', redis: 'cache', storage: 'disk', harddisk: 'disk', ssd: 'disk', time: 'clock', timer: 'clock', timeout: 'clock', latency: 'clock', cron: 'clock',
  settings: 'config', configuration: 'config',
  argocd: 'gitops', flux: 'gitops', infrastructureascode: 'iac', terraform: 'iac', opentofu: 'iac', ansible: 'automation', automate: 'automation', automated: 'automation', toil: 'automation',
  canaryrelease: 'canary', canarydeployment: 'canary', canarydeploy: 'canary', bluegreendeployment: 'bluegreen', bluegreendeploy: 'bluegreen', zerodowntime: 'bluegreen',
  sla: 'slo', sli: 'slo', slos: 'slo', servicelevelobjective: 'slo', errorbudgets: 'errorbudget', trace: 'tracing', traces: 'tracing', distributedtracing: 'tracing', opentelemetry: 'tracing',
  highavailability: 'failover', replica: 'failover', replication: 'failover', disasterrecovery: 'failover', platform: 'selfservice', portal: 'selfservice', developerportal: 'selfservice', goldenpath: 'selfservice', platformengineering: 'selfservice',
  domain: 'dns', domainname: 'dns', nameserver: 'dns', vm: 'virtualmachines', vms: 'virtualmachines', virtualmachine: 'virtualmachines', virtualization: 'virtualmachines', hypervisor: 'virtualmachines',
  backup: 'backups', restore: 'backups', secrets: 'vault', secretsmanager: 'vault', secretmanager: 'vault', chaosengineering: 'chaos', booting: 'boot', systemd: 'boot',
  grammar: 'sentence', sentences: 'sentence', wordorder: 'sentence', tense: 'tenses', verbtense: 'tenses', pasttense: 'tenses', presenttense: 'tenses', futuretense: 'tenses', mouth: 'pronunciation', phonics: 'pronunciation', ipa: 'pronunciation', sounds: 'pronunciation',
  flashcards: 'flashcard', newwords: 'vocabulary', vocab: 'vocabulary', preposition: 'prepositions', translate: 'translation', translator: 'translation', spell: 'spelling', wordstress: 'stress', syllable: 'stress', syllables: 'stress', intonation: 'stress',
  corrections: 'correction', mistake: 'correction', mistakes: 'correction', proofreading: 'correction', opposite: 'opposites', antonym: 'opposites', antonyms: 'opposites', plurals: 'plural', cefr: 'levels', englishlevel: 'levels', englishlevels: 'levels', dailypractice: 'streak', habit: 'streak',
  askingquestion: 'raisinghand', showingcards: 'showingcard', showingflashcard: 'showingcard', showingflashcards: 'showingcard', repeatingword: 'repeating', repeatingwords: 'repeating', speakingenglish: 'repeating', practicingspeaking: 'repeating',
  sitereliabilityengineer: 'sreengineer', cloudengineer: 'devopsengineer', systemengineer: 'sysadmin', systemsengineer: 'sysadmin', systemadmin: 'sysadmin', systemadministrator: 'sysadmin', linuxadmin: 'sysadmin', networkengineer: 'sysadmin',
  answeringpager: 'pager', answeringalert: 'pager', answeringalerts: 'pager', wakingup: 'pager', beingoncall: 'pager', repairingserver: 'fixingserver', fixingservers: 'fixingserver', watchingdashboards: 'watchingdashboard', watchingmetrics: 'watchingdashboard', watchingmonitoring: 'watchingdashboard',
  deployingapp: 'deploying', deployingcode: 'deploying', releasing: 'deploying', releasingapp: 'deploying', pluggingcables: 'pluggingcable', connectingcable: 'pluggingcable', connectingserver: 'pluggingcable', buildingplatforms: 'buildingplatform',
  trend: 'trending', trends: 'trending', hashtags: 'hashtag', tag: 'hashtag', newsfeed: 'feed', socialmedia: 'feed',
  reel: 'reels', shorts: 'reels', shortvideo: 'reels', tiktok: 'reels', story: 'stories', livestream: 'live', golive: 'live', streaming: 'live',
  creator: 'influencer', blogger: 'influencer', vlogger: 'influencer', selfie: 'influencer', dancing: 'dance', challenge: 'dance', memes: 'meme', vote: 'poll', voting: 'poll', survey: 'poll',
  reaction: 'reactions', emoji: 'reactions', emojis: 'reactions', follower: 'followers', audience: 'followers', retweet: 'repost', recommendation: 'recommend', foryou: 'recommend', fyp: 'recommend',
  books: 'book', storytelling: 'book', onceuponatime: 'typewriter', attention: 'hook', scenes: 'storyboard', plot: 'storyarc', climax: 'storyarc',
  clapperboard: 'clapper', action: 'clapper', movie: 'clapper', film: 'clapper', theater: 'stage', theatre: 'stage', curtain: 'stage', fire: 'campfire', adventure: 'journey', quest: 'journey', goal: 'journey',
  plottwist: 'twist', chest: 'treasure', reward: 'treasure', fairytale: 'castle', kingdom: 'castle', moon: 'night', theend: 'ending', end: 'ending',
  child: 'boy', kid: 'boy', mom: 'mother', mum: 'mother', dad: 'father', grandmother: 'grandma', grandfather: 'grandpa', pupil: 'student', graduate: 'student',
  manager: 'boss', businessman: 'boss', programmer: 'developer', coder: 'developer', engineer: 'developer',  policeman: 'police', superhero: 'hero',
  attacker: 'hacker', thief: 'hacker', badguy: 'villain', prince: 'king', bot: 'robot', ai: 'robot', chatbot: 'robot', kitten: 'cat', puppy: 'dog',
  joy: 'happy', smile: 'happy', anger: 'angry', shocked: 'surprised', surprise: 'surprised', wow: 'surprised', laugh: 'laughing', funny: 'laughing', cry: 'crying', tears: 'crying',
  think: 'thinking', question: 'confused', scary: 'scared', afraid: 'scared', fear: 'scared', sleep: 'sleeping', tired: 'sleeping', inlove: 'romance',
  talk: 'conversation', talking: 'conversation', chat: 'conversation', dialogue: 'conversation', dialog: 'conversation', fight: 'argument', conflict: 'argument', debate: 'argument',
  friend: 'friends', friendship: 'friends', parents: 'family', class: 'classroom', teaching: 'classroom', lesson: 'classroom', meetings: 'meeting', discussion: 'meeting',
  interviews: 'interview', agreement: 'handshake', deal: 'handshake', partnership: 'handshake', fans: 'crowd', whisper: 'secret', gossip: 'secret', couple: 'romance',
  rabbit: 'bunny', hare: 'bunny', teddy: 'bear', teddybear: 'bear', duckling: 'duck', elephants: 'elephant', monkeys: 'monkey', piglet: 'pig', calf: 'cow', animals: 'elephant',
  sunshine: 'sun', sunny: 'sun', rainy: 'rain', raining: 'rain', flowers: 'flower', garden: 'flower', stars: 'star', twinkle: 'star', fishes: 'fish', sea: 'fish',
  toy: 'ball', toys: 'blocks', abc: 'blocks', alphabet: 'blocks', letters: 'blocks', cars: 'car', sailboat: 'boat', balloon: 'balloons',
  count: 'counting', numbers: 'counting', '123': 'counting', shape: 'shapes', color: 'colors', colour: 'colors', colours: 'colors', drawing: 'colors', crayons: 'colors',
  brushteeth: 'brushing', brushingteeth: 'brushing', toothbrush: 'brushing', washhands: 'handwash', washinghands: 'handwash', handwashing: 'handwash', bathtime: 'bath',
  eat: 'eating', food: 'eating', dinner: 'eating', hideandseek: 'peekaboo', clap: 'clapping', claphands: 'clapping', hugs: 'hug', cuddle: 'hug', cake: 'birthday', party: 'birthday',
  type: 'typing', usingcomputer: 'typingcomputer', usingtablet: 'typingtablet', videocall: 'videocalllaptop', videocalling: 'videocalllaptop', zoom: 'videocalllaptop', onlinemeeting: 'videocalllaptop', onlineclass: 'studyinglaptop', onlinelearning: 'studyinglaptop', elearning: 'studyinglaptop', talkingphone: 'calling', takingselfie: 'photographing', takingphotocamera: 'usingcamera', takingphotoscamera: 'usingcamera', takingpicturecamera: 'usingcamera', recordingaudio: 'recordingpodcast', recordingvoice: 'recordingpodcast', podcasting: 'recordingpodcast', makingvideo: 'recordingvideo', shootingvideo: 'recordingvideo', vlogging: 'recordingvideo', radio: 'listeningradio', readingnewspaper: 'newspaper', readingnews: 'newspaper', writingwhiteboard: 'whiteboard', writingboard: 'whiteboard', drawingwhiteboard: 'whiteboard', playingpiano: 'piano', playingkeyboard: 'piano', typingkeyboard: 'typingcomputer', pianist: 'piano', playingdrums: 'drums', drumming: 'drums', playingviolin: 'violin', playingflute: 'flute', playingvolleyball: 'volleyball', horseriding: 'ridinghorse', ridingbicycle: 'cycling', drone: 'flyingdrone', writingnotebook: 'writing', writingbook: 'writing', watchingmatch: 'watchingfootball', usingphone: 'texting', usephone: 'texting', playingphone: 'texting', messaging: 'texting', scrolling: 'facebook',
  point: 'pointing', pointingup: 'pointing', pointingfinger: 'pointing', call: 'calling', phonecall: 'calling', talkingonphone: 'calling', fb: 'facebook', watchingfacebook: 'facebook', usingfacebook: 'facebook', socialnetwork: 'facebook', yt: 'youtube', watchingyoutube: 'youtube', watchingvideo: 'youtube', watchingvideos: 'youtube',
  tv: 'television', watchingtv: 'television', watching: 'television', watchingtelevision: 'television', watchingmovie: 'television', game: 'gaming', games: 'gaming', playinggame: 'gaming', playinggames: 'gaming', videogame: 'gaming',
  read: 'reading', readingbook: 'reading', write: 'writing', studying: 'writing', study: 'writing', homework: 'writing', exam: 'writing', cook: 'cooking', kitchen: 'cooking', drink: 'drinking', tea: 'drinking', coffee: 'drinking', drinkingtea: 'drinking', drinkingcoffee: 'drinking',
  shop: 'shopping', market: 'shopping', buying: 'shopping', cleaning: 'sweeping', sweep: 'sweeping', walk: 'walking', run: 'running', jogging: 'running', ridingbike: 'cycling', drive: 'driving', drivingcar: 'driving',
  swim: 'swimming', jump: 'jumping', skipping: 'jumping', jumprope: 'jumping', workout: 'exercise', exercising: 'exercise', gym: 'exercise', soccer: 'football', playingfootball: 'football', playingball: 'football', play: 'playing', swing: 'playing', playground: 'playing',
  playingguitar: 'guitar', sing: 'singing', karaoke: 'singing',
  fireman: 'firefighter', worker: 'builder', carpenter: 'builder', construction: 'builder', spaceman: 'astronaut', painter: 'artist', seller: 'shopkeeper', vendor: 'shopkeeper', novice: 'monk', magician: 'wizard', angel: 'fairy', ufo: 'alien',
  tigers: 'tiger', mice: 'mouse', rat: 'mouse', lamb: 'sheep', pony: 'horse', hen: 'chicken', rooster: 'chicken', chick: 'chicken', tortoise: 'turtle', croc: 'crocodile', alligator: 'crocodile',
  loan: 'bank', banks: 'bank', banking: 'bank', atm: 'bank', stock: 'stocks', stockmarket: 'stocks', trading: 'stocks', investment: 'stocks', investing: 'stocks', invest: 'stocks', crypto: 'stocks',
  saving: 'savings', piggybank: 'savings', savemoney: 'savings', contracts: 'contract', signature: 'contract', signing: 'contract', sign: 'contract', agreements: 'contract', invoices: 'invoice', receipt: 'invoice', bill: 'invoice', tax: 'invoice', taxes: 'invoice',
  marketing: 'funnel', sales: 'funnel', salesfunnel: 'funnel', leads: 'funnel', targets: 'target', aim: 'target', focus: 'target', objective: 'target',
  health: 'heartbeat', pulse: 'heartbeat', ecg: 'heartbeat', medicines: 'medicine', pill: 'medicine', pills: 'medicine', drug: 'medicine', drugs: 'medicine', pharmacy: 'medicine', vaccine: 'syringe', vaccination: 'syringe', injection: 'syringe', needle: 'syringe',
  hospitals: 'hospital', clinic: 'hospital', emergency: 'ambulance', gene: 'dna', genes: 'dna', genetics: 'dna', biology: 'dna', breathing: 'lungs', breathe: 'lungs', lung: 'lungs', breath: 'lungs', germ: 'virus', germs: 'virus', covid: 'virus', bacteria: 'virus', viruses: 'virus', infection: 'virus', teeth: 'tooth', dental: 'tooth',
  atoms: 'atom', physics: 'atom', nuclear: 'atom', magnets: 'magnet', magnetism: 'magnet', planet: 'planets', solarsystem: 'planets', space: 'planets', orbit: 'planets', eruption: 'volcano', lava: 'volcano', cells: 'microscope', lab: 'microscope', laboratory: 'microscope', research: 'microscope',
  world: 'earth', globe: 'earth', global: 'earth', astronomy: 'telescope', electricity: 'circuit', electric: 'circuit', circuits: 'circuit', falling: 'gravity',
  factories: 'factory', manufacturing: 'factory', cranes: 'crane', buildingsite: 'crane', roboticarm: 'robotarm', assemblyline: 'conveyor', production: 'conveyor', conveyorbelt: 'conveyor', charging: 'battery', charge: 'battery', batteries: 'battery', solarpanel: 'solar', solarpower: 'solar', solarenergy: 'solar', renewable: 'solar', windturbine: 'turbine', windmill: 'turbine', windpower: 'turbine', wind: 'turbine',
  fix: 'repair', fixing: 'repair', maintenance: 'repair', wrench: 'repair', tractors: 'tractor', agriculture: 'tractor', rice: 'harvest', wheat: 'harvest', crops: 'harvest', paddy: 'harvest', plant: 'watering', plants: 'watering', wateringplants: 'watering', fastfood: 'pizza', noodle: 'noodles', ramen: 'noodles', mohinga: 'noodles', soup: 'noodles', dessert: 'icecream',
  airplane: 'plane', aeroplane: 'plane', flight: 'plane', flying: 'plane', airport: 'plane', planes: 'plane', buses: 'bus', publictransport: 'bus', motorcycles: 'motorcycle', trucks: 'truck', lorry: 'truck', transport: 'truck', logistics: 'truck', shipping: 'truck', trafficlight: 'traffic', trafficlights: 'traffic', maps: 'map', gps: 'map', location: 'map', route: 'map', directions: 'map', luggage: 'suitcase', baggage: 'suitcase',
  shoppingcart: 'cart', ecommerce: 'cart', onlineshop: 'cart', onlineshopping: 'cart', checkout: 'cart', parcels: 'parcel', box: 'parcel', order: 'parcel', stores: 'store', business: 'store', smallbusiness: 'store', warehouse: 'forklift', inventory: 'forklift', sale: 'discount', pricetag: 'discount', price: 'discount', promotion: 'discount', gifts: 'gift', present: 'gift', presents: 'gift',
  home: 'house', houses: 'house', realestate: 'house', rent: 'house', cities: 'city', town: 'city', building: 'city', buildings: 'city', skyline: 'city', washingmachine: 'washer', laundry: 'washer', washingclothes: 'washer', lift: 'elevator', elevators: 'elevator',
  recycling: 'recycle', environment: 'recycle', eco: 'recycle', thunder: 'storm', lightning: 'storm', thunderstorm: 'storm', weather: 'storm', winter: 'snow', snowman: 'snow', snowing: 'snow', forests: 'forest', woods: 'forest', jungle: 'forest', waves: 'ocean', beach: 'ocean', sunset: 'sunrise', morning: 'sunrise', dawn: 'sunrise',
  court: 'gavel', verdict: 'gavel', auction: 'gavel', law: 'justice', legal: 'justice', scales: 'justice', fairness: 'justice', election: 'ballot', elections: 'ballot', ballotbox: 'ballot', tvnews: 'news', breakingnews: 'news', journalism: 'news', flags: 'flag', country: 'flag', nation: 'flag', announcement: 'megaphone', announce: 'megaphone', loudspeaker: 'megaphone', advertising: 'megaphone', ads: 'megaphone',
  winner: 'trophy', win: 'trophy', winning: 'trophy', champion: 'trophy', award: 'trophy', prize: 'trophy', medals: 'medal', firework: 'fireworks', newyear: 'fireworks', strategy: 'chess',
  temple: 'pagoda', shwedagon: 'pagoda', stupa: 'pagoda', lanterns: 'lantern', thadingyut: 'lantern', tazaungdaing: 'lantern', thingyan: 'waterfestival', songkran: 'waterfestival', festival: 'waterfestival', lotusflower: 'lotus',
  judges: 'judge', attorney: 'lawyer', advocate: 'lawyer', captain: 'pilot', journalist: 'reporter', newsreader: 'reporter', anchor: 'reporter', waitress: 'waiter', army: 'soldier', military: 'soldier', chauffeur: 'driver', taxidriver: 'driver', delivery: 'courier', deliveryman: 'courier', rider: 'courier', postman: 'courier', sportsman: 'athlete', trainer: 'coach', dressmaker: 'tailor', hairdresser: 'barber', hairstylist: 'barber', cameraman: 'photographer', investigator: 'detective', spy: 'detective',
  technician: 'electrician', plumbers: 'plumber', fisher: 'fisherman', bookkeeper: 'accountant', banker: 'accountant', callcenter: 'operator', customerservice: 'operator', helpdesk: 'operator', receptionist: 'operator', sick: 'patient', traveler: 'tourist', traveller: 'tourist', backpacker: 'tourist', boxers: 'boxer', dancers: 'dancer', wedding: 'bride',
  presentation: 'presenting', speech: 'presenting', givingspeech: 'presenting', paint: 'painting', paintingwall: 'painting', plantingtree: 'planting', plantingtrees: 'planting', plantingrice: 'planting', dig: 'digging', catchingfish: 'fishing', meditate: 'meditating', meditation: 'meditating', pray: 'praying', prayer: 'praying', worship: 'praying',
  takingphoto: 'photographing', takingphotos: 'photographing', takingpicture: 'photographing', takingpictures: 'photographing', pay: 'paying', payment: 'paying', payments: 'paying', qrcode: 'paying', mobilepayment: 'paying', travel: 'traveling', travelling: 'traveling', trip: 'traveling', vacation: 'traveling', climb: 'climbing', mountain: 'climbing',
  playingbasketball: 'basketball', playingtennis: 'tennis', badminton: 'tennis', playingbadminton: 'tennis', stretching: 'yoga', doingyoga: 'yoga', skateboard: 'skating', skateboarding: 'skating', sew: 'sewing', sewingclothes: 'sewing', iron: 'ironing', ironingclothes: 'ironing', carry: 'carrying', carryingboxes: 'carrying', moving: 'carrying', wait: 'waiting', celebrate: 'celebrating', celebration: 'celebrating', cheering: 'celebrating', success: 'celebrating',
  listen: 'listening', listeningtomusic: 'listening', listeningmusic: 'listening', donate: 'donating', donation: 'donating', charity: 'donating', giving: 'donating', weigh: 'weighing', weight: 'weighing', measuringweight: 'weighing', diet: 'weighing', hammer: 'hammering', woodwork: 'hammering', ridingmotorbike: 'motorbike', ridingmotorcycle: 'motorbike',
  income: 'money', revenue: 'money', coins: 'money',
};
const PICTURED = new Set(Object.values(PICTURES).flatMap(Object.keys).filter((name) => !isSign(name)));
const known = (word) => {
  const name = word.toLowerCase().replace(/[\s/-]/g, '');
  if (MOTIONS.includes(name)) return name;
  if (Object.hasOwn(OTHER_NAMES, name)) return OTHER_NAMES[name];
  // "cherries" and "peaches"
  return [name.replace(/ies$/, 'y'), name.replace(/es$/, ''), name.replace(/s$/, '')].find((n) => n !== name && PICTURED.has(n));
};

// "dog-v2: Rex", "girl-v2 typing: Su" and "girl typing-v2: Su" ask for the 2D design,
// -v3 for the anime one and -v4 for the comic one. Gives [the text without it, 'v2' to 'v4' or nothing]. "bunny-v2" is a drawing by itself.
export function designOf(text) {
  const m = /^(:?[^:(（"“]*?[^\s:(（"“-])[\s-]+(v[234])(?![a-z0-9])/i.exec(text);
  if (!m || known(/^:?([^:(（"“]*)/.exec(text)[1])) return [text];
  return [m[1] + text.slice(m[0].length), m[2].toLowerCase()];
}

// Who can do what, as in "girl typing" or "grandpa watching youtube".
export { DOERS };
// Feelings and a dance are done alone, by the one in c.solo.
const SOLO = ['dance', 'sleeping', 'happy', 'sad', 'angry', 'surprised', 'laughing', 'crying', 'thinking', 'confused', 'scared'];
export const DEEDS = [...MOTION_GROUPS.Actions, ...MOTION_GROUPS['Actions with devices'], 'brushing', 'handwash', 'eating', 'peekaboo', 'clapping', ...SOLO];

// Other words for the parts of an action, with common spelling mistakes.
const SAME_WORDS = {
  computor: 'computer', compute: 'computer', pc: 'computer', desktop: 'computer', laptops: 'laptop', labtop: 'laptop', macbook: 'laptop', notebook: 'laptop',
  mobile: 'phone', smartphone: 'phone', cellphone: 'phone', handphone: 'phone', iphone: 'phone', android: 'phone', telephone: 'phone', ipad: 'tablet', tab: 'tablet', television: 'tv',
  guitor: 'guitar', gitar: 'guitar', guiter: 'guitar', drum: 'drums', soccer: 'football', futsal: 'football', badminton: 'tennis', games: 'game', videogame: 'game', videogames: 'game',
  watch: 'watching', wathcing: 'watching', watchin: 'watching', looking: 'watching', seeing: 'watching', streaming: 'watching', type: 'typing', use: 'using', work: 'typing', working: 'typing', coding: 'typing', programming: 'typing', chatting: 'typing', texting: 'typing', writing: 'typing',
  read: 'reading', browsing: 'reading', scrolling: 'reading', gaming: 'game', study: 'studying', learning: 'studying', learn: 'studying', play: 'playing', plays: 'playing', drive: 'driving', ride: 'riding', drink: 'drinking', eat: 'eating', cook: 'cooking', listen: 'listening', zoom: 'videocall',
};
const SMALL_WORDS = new Set(['is', 'a', 'an', 'the', 'on', 'her', 'his', 'their', 'my', 'with', 'in', 'at', 'to', 'by', 'from', 'using']);
const ON_TV = { football: 'watchingfootball', match: 'watchingfootball', sport: 'watchingfootball', sports: 'watchingfootball', youtube: 'youtube', video: 'youtube', videos: 'youtube', facebook: 'facebook' };
// Any object fits these: "drinking water", "driving bus".
const ANY_OBJECT = { drinking: 'drinking', eating: 'eating', cooking: 'cooking', driving: 'driving' };

// The action in a phrase such as "watching youtube on laptop", or undefined.
function deedFor(phrase) {
  const exact = known(phrase);
  if (DEEDS.includes(exact)) return exact;
  const said = phrase.toLowerCase().split(/[\s-]+/).filter(Boolean);
  const short = said.filter((w, i) => !SMALL_WORDS.has(w) || (w === 'using' && !i));
  const close = known(short.join(''));
  if (DEEDS.includes(close)) return close;
  const [verb, ...rest] = short.join(' ').replace(/\bvideo ?(call|calling|chat|meeting)\b/, 'videocall').split(' ').map((w) => (Object.hasOwn(SAME_WORDS, w) ? SAME_WORDS[w] : w));
  if (!rest.length) return undefined;
  const right = known([verb, ...rest].join(''));
  if (DEEDS.includes(right)) return right;
  const device = rest.findLast((w) => DEVICE_NAMES.includes(w));
  const activity = verb === 'using' ? (rest.includes('videocall') ? 'videocall' : 'typing') : verb === 'game' || (verb === 'playing' && (rest.includes('game') || rest[0] === device)) ? 'gaming' : verb;
  if (device && SCREEN_DEEDS.includes(activity)) return activity !== 'typing' ? activity + device : { laptop: 'typing', phone: 'texting' }[device] ?? activity + device;
  if (activity === 'gaming') return 'gaming';
  if (verb === 'watching') {
    const what = rest.find((w) => Object.hasOwn(ON_TV, w));
    return what ? ON_TV[what] : rest.includes('tv') ? 'television' : undefined;
  }
  if (Object.hasOwn(ANY_OBJECT, verb)) return ANY_OBJECT[verb];
  return verb === 'playing' && rest.length === 1 && DEEDS.includes(rest[0]) ? rest[0] : undefined;
}

// Who is at the start of these words, and in how many of them: "platform
// engineer Aung" is a platformengineer in 2 words.
const RELATIVES = {
  uncle: 'father', aunt: 'mother', aunty: 'mother', auntie: 'mother', brother: 'boy', sister: 'girl', son: 'boy', daughter: 'girl', nephew: 'boy', niece: 'girl', husband: 'man', wife: 'woman', lady: 'woman', ladies: 'woman', guy: 'man', sir: 'man', gentleman: 'man',
  friend: 'man', customer: 'woman', client: 'man', employee: 'man', staff: 'woman', teenager: 'student', teen: 'student', toddler: 'baby', infant: 'baby', men: 'man', women: 'woman', children: 'boy', kids: 'boy', user: 'man', person: 'man',
};
const KINDS = /^(little|small|big|cute|young|old|funny|smart|busy|my|the|a|an)$/;
export function doerAt(said) {
  for (let length = Math.min(3, said.length); length; length--) {
    const name = said.slice(0, length).join('').toLowerCase();
    // Alone, "sre" is the drawing of monitoring.
    const one = [name, name.replace(/s$/, '')].find((n) => DOERS.includes(n) || Object.hasOwn(RELATIVES, n));
    const who = one ? RELATIVES[one] ?? one : { person: 'man', people: undefined, monitoring: name === 'sre' ? 'sreengineer' : undefined }[known(name)] ?? known(name);
    if (DOERS.includes(who)) return { who, length };
  }
  return {};
}

// The drawing for a word such as "Users" or "Git branch", or undefined. For
// "Mom using phone" it is "mother texting".
export const motionFor = (word) => {
  const name = known(word);
  if (name) return name;
  const said = word.trim().toLowerCase().split(/\s+/);
  while (said.length > 1 && KINDS.test(said[0])) said.shift();
  if (said.length > 1 && SOLO.includes(known(said[0]))) { // "happy girl"
    const { who, length } = doerAt(said.slice(1));
    if (who && length === said.length - 1) return `${who} ${known(said[0])}`;
  }
  const { who, length } = doerAt(said);
  if (!who) return deedFor(word);
  const deed = deedFor(said.slice(length).join(' '));
  return deed ? `${who} ${deed}` : undefined;
};
// "Su using phone" or "unicorn typing": the action, and who is not known.
export function anyoneFor(word) {
  const said = word.trim().split(/\s+/);
  for (let i = 1; i < Math.min(4, said.length); i++) {
    const deed = /ing$/i.test(said[i]) && !doerAt(said.map((w) => w.toLowerCase())).who && deedFor(said.slice(i).join(' '));
    if (deed) return { deed, who: said.slice(0, i).join(' ') };
  }
  return null;
}
export const isPerson = (name) => { const [a, b] = name.split(' '); return !!b || a === 'person' || a === 'woman' || DOERS.includes(a) || DEEDS.includes(a); };

// Everything that `draw` paints takes the color `tone`, but not the colors in `keep`.
function inColor(ctx, tone, keep, draw) {
  const props = ['fillStyle', 'strokeStyle'];
  const real = props.map((p) => Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ctx) ?? {}, p));
  if (!real.every((d) => d?.set)) { draw(); return; }
  props.forEach((p, i) => Object.defineProperty(ctx, p, {
    configurable: true, get: () => real[i].get.call(ctx),
    set: (v) => real[i].set.call(ctx, typeof v !== 'string' || keep.has(v) || painting.off ? v : repaint(v, tone)),
  }));
  try { draw(); } finally { for (const p of props) delete ctx[p]; }
}

// The theme with the skin or fur of the one who does an action.
const dressed = (c, kind, person, solo) => (person?.dress?.skin || solo ? { ...c, ...(person?.dress?.skin && { fur: person.dress.skin, key: `${c.key} ${kind}` }), ...(solo && { solo }) } : c);

// Draws `name` in a square of `size` around (x, y), `t` seconds after it appeared.
// `more` is what someone wrote for it, from lesson.js: { own, words, values, tone, speed, seconds }.
export function drawMotion(ctx, name, x, y, size, t, c, family, more) {
  if (more?.design) at(ctx, x, y, size / 200, () => DESIGNS[more.design](ctx, t, () => drawPlain(ctx, name, 0, 0, 200, t, c, family, more)));
  else drawPlain(ctx, name, x, y, size, t, c, family, more);
}
function drawPlain(ctx, name, x, y, size, t, c, family, more) {
  const [who, deed] = name.split(' ');
  const tone = more?.tone && toneIn(c, more.tone);
  const look = tone ? { ...c, accent: tone, hot: tone, onAccent: c.bg, tone, key: `${c.key} ${more.tone}` } : c;
  const drawing = deed ?? who;
  // "(happy, curly hair, glasses)" of someone.
  const { mood, hair, glasses, wear } = more ?? {};
  const style = mood || hair || glasses || wear ? { ...(mood && { mood, talking: mood === 'talk' }), ...(hair && { hair }), ...(glasses && { glasses }), ...(wear && { wear }) } : null;
  const alone = !deed && SOLO.includes(who);
  const person = deed ? personFor(who, Math.max(0, t) * rateOf(more), look, family) : null;
  // The man and the woman of the comic design do every action drawn by hand.
  const byHand = who === 'man' || who === 'woman' ? { soft: who === 'woman', shirt: who === 'woman' ? c.tones.purple : undefined, hair, wear } : undefined;
  const styled = person || style ? { ...person, ...style, ...(byHand && { byHand }) } : undefined;
  const act = more?.own ? { ...styled, own: more.own } : styled;
  const worn = dressed(look, person && who, person, SOLO.includes(drawing) || alone ? styled : null);
  const draw = () => at(ctx, x, y, size / 200, () => (deed && byHand && comicPerson(ctx, Math.max(0, t) * rateOf(more), look, { ...style, ...byHand, deed, family })) || DRAWINGS[drawing](ctx, Math.max(0, t) * rateOf(more), worn, family, act));
  const paint = tone && !Object.hasOwn(OWN, drawing) ? () => inColor(ctx, tone, new Set([c.bg, c.panel, c.text, c.line, c.dim, tone, INK, tints(worn).skin, tints(c).hair, tints(c).grey]), draw) : draw;
  const usual = more?.words && WORDS[drawing];
  const say = usual ? () => withWords(new Map(usual.map((word, i) => [word, more.words[i] || word])), paint) : paint;
  if (more?.values) withValues(more.values, say); else say();
}
