// Draws a chat in the style of an app of chat-styles.js. Its colors are those of the
// app, not of the video. Same rules as render-business.js.
import { put, since } from './business-parts.js';
import { CHAT_STYLES, clockText } from './chat-styles.js';
import { contrast, resolveLook } from './look.js';
import { at, box, clamp, dot, faded, line, ring, smooth, tick, wave } from './motion-parts.js';
import { messagePhoto } from './render-picture.js';
import { drawIcon, fit, layout } from './text.js';

const PEOPLE = ['#D9480F', '#1971C2', '#2B8A3E', '#9C36B5', '#C2255C'];
const NAMES = ['orange', 'blue', 'green', 'purple', 'pink']; // the same order
const PHONE = 'M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2';
let phone;
const pop = (t, from) => { const p = clamp((t - from) / 0.34); return p <= 0 ? 0 : 1 + 0.4 * (1 - p) ** 2 * Math.cos(p * 5); };

function face(ctx, x, y, r, color, look, icon = 'user') {
  if (look.ring) { ring(ctx, x, y, r * 0.98, r * 0.13, '#D6336C'); r *= 0.84; }
  dot(ctx, x, y, r, color);
  drawIcon(ctx, icon, x - r * 0.6, y - r * 0.62, r * 1.2, '#FFFFFF');
}

export function drawChat(ctx, v, area, t, e, video) {
  if (!v.items.length) return;
  const look = CHAT_STYLES[v.app];
  const p = look[v.dark ? 'dark' : 'light'];
  // The palettes make colored words readable on each fill.
  const on = (fill, ink) => {
    const own = resolveLook({ background: fill, style: 'soft' });
    // On some fills only black would be readable enough. The words stay like the others there.
    const tones = contrast(own.text, ink) > 3 ? Object.fromEntries(Object.keys(own.tones).map((name) => [name, ink])) : own.tones;
    return { ...own, tones, family: video.family, text: ink, accent: ink, panel: fill };
  };
  const inks = { mine: on(...p.mine), other: on(...p.other), bar: on(p.bar, p.title), bg: on(p.bg, p.dim) };
  const w = Math.min(area.w, 1000);
  const x = area.x + (area.w - w) / 2;
  const k = Math.min(1, Math.max(0.55, area.h / 900));
  const pad = 24 * k;
  const others = [...new Set(v.items.filter((i) => !i.mine).map((i) => i.who))];
  const color = (who) => PEOPLE[Math.max(0, others.indexOf(who)) % PEOPLE.length];
  const group = others.length > 1;
  const status = v.status ?? (group ? `${others.length + 1} members` : look.status);
  const title = v.title ?? others[0] ?? 'Me';
  const head = (look.middle ? 158 : 118) * k;
  const foot = 92 * k;
  const small = 25 * k;
  const side = look.faces ? 62 * k : 0; // room for the faces
  const widest = w * 0.78 - side;
  const stamp = v.time && !look.ticks && layout(clockText(v.time), { size: small, weight: 600, maxWidth: w });

  let sum = pad + (stamp ? stamp.height + 10 * k : 0);
  const bubbles = v.items.map((item, i) => {
    const first = v.items[i - 1]?.who !== item.who;
    const last = v.items[i + 1]?.who !== item.who;
    const shot = item.photo !== undefined && messagePhoto(item, widest * 0.86, Math.min(430 * k, area.h * 0.4));
    const most = shot ? Math.max(shot.w + 16 * k, widest * 0.52) : widest; // words are not wider than their photo
    const l = item.label && fit(item.label, { max: 44 * k, min: 21, weight: 500, maxWidth: most - 56 * k, maxHeight: area.h * 0.45 });
    const name = group && !item.mine && first && layout(item.who, { size: small * 1.05, weight: 700, maxWidth: widest - 56 * k });
    // The time is in the bubble, next to the last line or below it.
    const time = look.ticks && v.time && layout(clockText(v.time, Math.floor(i / 2)), { size: small * 0.92, weight: 500, maxWidth: w });
    const ticks = look.ticks && item.mine ? 40 * k : 0;
    const meta = (time ? time.width : 0) + (ticks && time ? 8 * k : 0) + ticks;
    const rim = shot && (look.ticks || l || name) ? 8 * k : 0; // the bubble around the photo
    const end = l ? l.lines.at(-1).width + (meta ? meta + 22 * k : 0) : 0;
    const below = meta && end > most - 56 * k;
    const words = l || name ? Math.max(l ? l.width : 0, l && below ? meta : end, name ? name.width : 0, 40 * k) + 56 * k : 0;
    const bw = Math.max(words, shot ? shot.w + rim * 2 : 0);
    if (shot) shot.w = bw - rim * 2;
    const bh = (l ? l.height + 26 * k + (below ? 30 * k : 0) : 0) + (name ? name.height + (l && !shot ? 0 : 10 * k) : 0) + (shot ? shot.h + rim * 2 : 0);
    sum += i ? (first ? 20 : 7) * k : 0;
    const b = { ...item, l, name, shot, rim, time, ticks, first, last, w: bw, bubble: bh, y: sum, h: bh + (item.love ? 26 * k : 0) };
    sum += b.h;
    return b;
  });
  const seen = look.seen && bubbles.at(-1).mine && layout(look.seen, { size: small, weight: 500, maxWidth: w });
  if (seen) sum += seen.height + 6 * k;
  const h = Math.min(area.h, Math.max(head + sum + pad + foot, w * 0.95));
  const y = area.y + (area.h - h) / 2;
  const view = h - head - foot;
  // Someone else types for a moment before the message is there.
  const typing = (i) => (bubbles[i].mine ? e.cues[i] : Math.max(e.cues[i] - 0.9, i ? e.cues[i - 1] + 0.4 : 0));
  const bottom = (i) => (i === bubbles.length - 1 ? sum : bubbles[i].y + bubbles[i].h);
  const goal = (i) => (i < 0 ? 0 : Math.max(0, bottom(i) + pad - view));
  const now = bubbles.findLastIndex((_, i) => t >= typing(i));
  const up = now < 0 ? 0 : goal(now - 1) + (goal(now) - goal(now - 1)) * smooth((t - typing(now)) / 0.35);

  faded(ctx, since(t, 0), () => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 44 * k);
    ctx.clip();
    ctx.fillStyle = p.bg;
    ctx.fillRect(x, y, w, h);
    if (look.paper) {
      const icons = ['heart', 'camera', 'send', 'photo', 'microphone', 'users'];
      const step = 130 * k;
      faded(ctx, 0.07, () => { for (let r = 0; r * step < view; r++) for (let j = 0; j * step < w; j++) drawIcon(ctx, icons[(r * 2 + j) % icons.length], x + j * step + (r % 2 ? 70 : 20) * k, y + head + r * step + 24 * k, 52 * k, inks.bar.text === '#FFFFFF' && !v.dark ? '#000000' : p.dim); });
    }

    // The messages.
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y + head, w, view);
    ctx.clip();
    if (stamp) put(ctx, stamp, x, y + head + pad - up, w, inks.bg, 'center', p.dim);
    bubbles.slice(0, now + 1).forEach((b, i) => {
      const top = y + head + b.y - up;
      const s = pop(t, e.cues[i]);
      const r = look.round * k;
      const [fill, ink] = b.mine ? p.mine : p.other;
      const c = b.mine ? inks.mine : inks.other;
      if (look.faces && !b.mine && (b.last || i === now)) face(ctx, x + pad + 24 * k, top + (s ? b.bubble : 62 * k) - 26 * k, 25 * k, color(b.who), look);
      if (!s) { // three dots
        const [bw, bh] = [118 * k, 62 * k];
        box(ctx, x + pad + side, top, bw, bh, Math.min(r, 31 * k), fill);
        for (let j = 0; j < 3; j++) dot(ctx, x + pad + side + bw / 2 + (j - 1) * 25 * k, top + bh / 2 - 7 * k * Math.max(0, wave(t, 0.9, -j / 6)), 7.5 * k, p.dim);
        return;
      }
      const left = b.mine ? x + w - pad - b.w : x + pad + side;
      const alone = Math.min(9 * k, r); // the corner next to the person
      const tail = look.tail && b.last;
      const corners = b.mine ? [r, b.first ? r : alone, b.last ? r : alone, r] : [b.first ? r : alone, r, r, b.last ? r : alone];
      if (tail) corners[b.mine ? 2 : 3] = 0;
      faded(ctx, clamp((t - e.cues[i]) / 0.12), () => at(ctx, b.mine ? left + b.w : left, top + b.bubble, Math.min(1.04, s), () => {
        const bx = b.mine ? -b.w : 0;
        const by = -b.bubble;
        let paint = fill;
        if (b.mine && p.fade) { // from one color to the other, down the screen
          paint = ctx.createLinearGradient(0, y + head - top - b.bubble, 0, y + h - foot - top - b.bubble);
          paint.addColorStop(0, p.fade);
          paint.addColorStop(1, fill);
        }
        box(ctx, bx, by, b.w, b.bubble, corners, paint);
        if (tail) {
          const d = b.mine ? 1 : -1;
          ctx.beginPath();
          ctx.moveTo(-d * 2, -24 * k);
          ctx.quadraticCurveTo(d * 2 * k, -4 * k, d * 13 * k, 0);
          ctx.lineTo(-d * 20 * k, 0);
          ctx.closePath();
          ctx.fill();
        }
        if (b.name) put(ctx, b.name, bx + 28 * k, by + 8 * k, b.w, c, 'left', c.tones[NAMES[others.indexOf(b.who) % NAMES.length]]);
        let from = by + (b.name ? b.name.height + (b.l && !b.shot ? 0 : 10 * k) : 0);
        if (b.shot) {
          const round = Math.max(4, r - b.rim);
          b.shot.draw(ctx, bx + b.rim, from + b.rim, b.rim ? (b.name ? round : [...corners.slice(0, 2), round, round].map((q) => Math.max(4, q - b.rim))) : corners, v.dark ? '#3A3D45' : '#DDE1E8', v.dark ? '#C9CDD6' : '#6B7280');
          from += b.shot.h + b.rim * 2;
        }
        if (b.l) put(ctx, b.l, bx + 28 * k, from + (b.shot ? 5 : 13) * k, b.l.width, c, 'left', ink);
        let end = bx + b.w - 20 * k;
        let low = by + b.bubble - 22 * k;
        let dim = b.mine && v.dark ? ink : p.dim;
        const over = b.shot && !b.l && (b.time || b.ticks); // the time is on the photo
        if (over) {
          end -= 6 * k;
          low -= 12 * k;
          dim = '#FFFFFF';
          const wide = (b.time ? b.time.width : 0) + b.ticks + 24 * k;
          box(ctx, end + 10 * k - wide, low - 18 * k, wide, 36 * k, 18 * k, 'rgba(0, 0, 0, .55)');
        }
        if (b.ticks) {
          const read = t > e.cues[i] + 0.9; // sent first, then seen
          for (const j of read ? [0, 1] : [0]) tick(ctx, end - (12 + j * 11) * k, low, 9 * k, 3.6 * k, read ? (over ? '#7FD4FF' : p.tick) : dim);
          end -= b.ticks + 4 * k;
        }
        if (b.time) put(ctx, b.time, end - b.time.width, low - b.time.height / 2, b.time.width, c, 'left', dim);
      }));
      const liked = b.love && pop(t, e.cues[i] + 0.7);
      if (liked) at(ctx, b.mine || look.ticks ? left + 36 * k : left + b.w - 34 * k, top + b.bubble + 4 * k, liked, () => {
        dot(ctx, 0, 0, 29 * k, p.bg);
        dot(ctx, 0, 0, 25 * k, v.dark ? '#3A3B40' : '#FFFFFF');
        ring(ctx, 0, 0, 25 * k, 2 * k, p.other[0]);
        const red = b.love === 'heart';
        drawIcon(ctx, b.love, -16 * k, -15 * k, 32 * k, red ? '#F03E5E' : v.dark ? '#FFD43B' : '#B36B00');
      });
      if (seen && i === bubbles.length - 1) faded(ctx, since(t, e.cues[i] + 0.8, 0.3), () => put(ctx, seen, x + w - pad - seen.width - 6 * k, top + b.h + 6 * k, seen.width, inks.bg, 'left', p.dim));
    });
    ctx.restore();

    // The bar with the name.
    ctx.fillStyle = p.bar;
    ctx.fillRect(x, y, w, head);
    const mid = look.middle ? y + head * 0.36 : y + head / 2;
    line(ctx, [[x + pad + 22 * k, mid - 18 * k], [x + pad + 4 * k, mid], [x + pad + 22 * k, mid + 18 * k]], 6 * k, p.barInk);
    const icon = 46 * k;
    const right = x + w - pad - icon;
    drawIcon(ctx, 'video', right, mid - icon / 2, icon, p.barInk);
    const word = (text, size, weight, room) => fit(text, { max: Math.max(15, size * k), min: 15, weight, maxWidth: room, maxLines: 1 });
    if (look.middle) {
      face(ctx, x + w / 2, mid - 2 * k, 38 * k, '#7C8495', look, group ? 'users' : 'user');
      const l = word(title, 31, 600, w * 0.6);
      put(ctx, l, x + w * 0.2, y + head - l.height - 6 * k, w * 0.6, inks.bar, 'center', p.title);
    } else {
      phone ??= new Path2D(PHONE);
      ctx.save();
      ctx.translate(right - icon * 1.75, mid - icon / 2);
      ctx.scale(icon / 24, icon / 24);
      ctx.strokeStyle = p.barInk;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.stroke(phone);
      ctx.restore();
      const cx = x + pad + 80 * k;
      face(ctx, cx, mid, 38 * k, color(others[0]), look, group ? 'users' : 'user');
      const from = cx + 58 * k;
      const room = right - icon * 2 - from;
      const typed = now >= 0 && !pop(t, e.cues[now]); // the other person is writing
      const [a, b] = [word(title, 36, 700, room), word(typed ? 'typing…' : status, 25, 500, room)];
      const high = a.lineHeight * 0.86;
      const top = mid - (high + b.height) / 2;
      put(ctx, a, from, top, room, inks.bar, 'left', p.title);
      put(ctx, b, from, top + high, room, inks.bar, 'left', p.title === p.barInk ? p.barInk : p.dim);
      if (/^(active|online)/i.test(status)) { dot(ctx, cx + 27 * k, mid + 27 * k, 13 * k, p.bar); dot(ctx, cx + 27 * k, mid + 27 * k, 9.5 * k, '#31C452'); }
    }
    line(ctx, [[x, y + head], [x + w, y + head]], 2, v.dark ? '#FFFFFF1F' : '#0000001A');

    // The place to write.
    const low = y + h - foot;
    ctx.fillStyle = look.paper ? p.bg : p.bar === p.barInk || p.barInk === '#FFFFFF' ? p.other[0] : p.bar;
    ctx.fillRect(x, low, w, foot);
    const tone = p.barInk === '#FFFFFF' ? p.bar : p.barInk;
    drawIcon(ctx, look.middle ? 'plus' : 'camera', x + pad, low + (foot - 44 * k) / 2, 44 * k, look.paper ? p.dim : tone);
    box(ctx, x + pad + 64 * k, low + 15 * k, w - pad * 2 - 136 * k, foot - 30 * k, 31 * k, look.paper ? p.other[0] : p.bg === p.bar || look.middle || look.seen ? p.other[0] : p.bg);
    const hint = word(v.app === 'sms' ? 'Text message' : v.app === 'imessage' ? 'iMessage' : 'Message', 27, 400, w * 0.5);
    put(ctx, hint, x + pad + 92 * k, low + (foot - hint.height) / 2, hint.width, inks.other, 'left', p.dim);
    drawIcon(ctx, 'send', x + w - pad - 48 * k, low + (foot - 44 * k) / 2, 44 * k, tone);
    ctx.restore();
    ctx.strokeStyle = video.faint(0.16);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 44 * k);
    ctx.stroke();
  });
}
