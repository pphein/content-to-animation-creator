// Shared by the drawings of business blocks.
import { contrast } from './look.js';
import { plain, runs } from './markup.js';
import { INK, WHITE } from './motion-bright.js';
import { box, clamp } from './motion-parts.js';
import { baseFont, drawText, fit, measure } from './text.js';

export const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const since = (t, at, len = 0.5) => ease((t - at) / len);
export const latest = (e, t) => e.cues.findLastIndex((q) => t >= q);
export const COLORS = ['blue', 'green', 'orange', 'pink', 'purple', 'yellow', 'red', 'gray'];

// ":users: Customers" as ['users', 'Customers'].
export function parted(text) {
  const [first, more] = runs(text);
  return more && first.style === 'icon' ? [first.text, text.slice(text.indexOf(':', 1) + 1).trim()] : [null, text];
}
export const put = (ctx, l, x, y, w, c, align = 'left', color = c.text) => drawText(ctx, l, x, y, { color, bold: c.accent, chip: c.panel, c, align, maxWidth: w });
export const card = (ctx, x, y, w, h, c) => box(ctx, x, y, w, h, 26 * c.radius, c.panel);
// A line around a card.
export function edge(ctx, x, y, w, h, c, color, width = 6) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 26 * c.radius);
  ctx.stroke();
}
// The largest size at which no word has to be cut in two. Burmese has no spaces
// between words and is divided well by itself.
export function wordSize(texts, weight, maxWidth) {
  const words = texts.flatMap((text) => plain(text ?? '').split(/[\s-]+/)).filter((w) => w && !/[\u1000-\u109f]/.test(w));
  return Math.floor((Math.min(...words.map((w) => maxWidth / Math.max(1, measure(w, `${weight} 100px ${baseFont()}`)))) * 98));
}
// The size that fits all of these texts, so that no card looks more important.
export const sameSize = (texts, o) => {
  const all = texts.filter(Boolean);
  const max = Math.max(o.min, Math.min(o.max, wordSize(all, o.weight, o.maxWidth)));
  return Math.min(max, ...all.map((text) => fit(text, { ...o, max }).size));
};
// Text that can be read on a fill.
export const inkOn = (fill) => (contrast(fill, INK) >= contrast(fill, WHITE) ? INK : WHITE);
