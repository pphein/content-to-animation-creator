// The second version of some drawings: whole 2D cartoon pictures with an outline, shading and
// a white edge like a sticker. The name ends in "-v2": `bunny-v2`, `person-v2`.
import { CHEEK, INK, WHITE, withBright } from './motion-bright.js';
import { TAU, dot, during, faded, line, wave } from './motion-parts.js';

// Draws the parts of a picture two times: first their white edge, then the parts.
// part(path, fill, shade): `shade` draws inside the part. limb(points, width, fill): a round
// curve through three points. top(draw): what has no edge, such as eyes.
function sticker(ctx, draw) {
  const pen = (color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
  const bend = ([a, b, d]) => { ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...b, ...d); };
  draw({
    part(path) { ctx.beginPath(); path(ctx); pen(WHITE, 13); },
    limb(points, width) { bend(points); pen(WHITE, width + 13); },
    top() {},
  });
  draw({
    part(path, fill, shade) {
      ctx.beginPath(); path(ctx); ctx.fillStyle = fill; ctx.fill();
      if (shade) { ctx.save(); ctx.beginPath(); path(ctx); ctx.clip(); shade(); ctx.restore(); }
      ctx.beginPath(); path(ctx); pen(INK, 4);
    },
    limb(points, width, fill) { bend(points); pen(INK, width + 4); bend(points); pen(fill, width - 4); },
    top(fn) { fn(); },
  });
}
const egg = (x, y, rx, ry, turn = 0) => (p) => p.ellipse(x, y, rx, ry, turn, 0, TAU);
// Darker or lighter, inside a part.
const shadow = (ctx, x, y, rx, ry, alpha = 0.13, color = INK) => faded(ctx, alpha, () => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); });
const shine = (ctx, x, y, rx, ry, alpha = 0.35) => shadow(ctx, x, y, rx, ry, alpha, WHITE);
// The part of a round shape that is away from the light.
const round = (ctx, x, y, rx, ry, alpha = 0.13) => faded(ctx, alpha, () => {
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.rect(x - rx * 3, y - ry * 3, rx * 6, ry * 6);
  ctx.ellipse(x - rx * 0.16, y - ry * 0.16, rx, ry, 0, 0, TAU, true);
  ctx.fill();
});
function eye(ctx, x, y, r, open, color) {
  if (open < 0.3) { ctx.beginPath(); ctx.arc(x, y - r * 0.2, r * 0.8, 0.3, Math.PI - 0.3); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.stroke(); return; }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, open);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.82, r, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, r * 0.36, r * 0.52, r * 0.46, 0, 0, TAU); ctx.fill();
  dot(ctx, -r * 0.24, -r * 0.36, r * 0.32, WHITE);
  dot(ctx, r * 0.3, r * 0.3, r * 0.15, WHITE);
  ctx.restore();
}
const blink = (t, every) => 1 - during(t % every, every - 0.35, every - 0.15, 0.09);
const smile = (ctx, x, y, w) => {
  const trace = () => { ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + w * 0.4, x + w, y); ctx.bezierCurveTo(x + w * 0.9, y + w * 1.4, x - w * 0.9, y + w * 1.4, x - w, y); ctx.closePath(); };
  ctx.save();
  trace(); ctx.fillStyle = '#8E2742'; ctx.fill(); ctx.clip();
  dot(ctx, x, y + w * 1.35, w * 0.6, '#FF8093');
  ctx.restore();
  trace(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
};
const ground = (ctx, y, w) => shadow(ctx, 0, y, w, 6, 0.22);

export const SECOND = withBright({
  bunnyv2(ctx, t) {
    // Hops now and then, wiggles an ear and holds a carrot.
    const FUR = '#F3E3D3'; const DEEP = '#E2C6AE'; const PINK = '#FFB3C4';
    const q = Math.max(0, (t % 3.2) - 2.4) / 0.8;
    const hop = 11 * Math.sin(q * Math.PI);
    const breath = wave(t, 2.4) * 0.8;
    const ear = during(t % 3.2, 0.7, 1.4, 0.2) * 0.35;
    ground(ctx, 91, 46 - hop);
    ctx.save();
    ctx.translate(0, 3 - hop);
    sticker(ctx, ({ part, limb, top }) => {
      const long = (x, turn) => {
        const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
        const [cx, cy] = [x + sin * 31, -51 - cos * 21];
        part(egg(cx, cy, 11.5, 27, turn), FUR, () => { ctx.fillStyle = PINK; ctx.beginPath(); ctx.ellipse(cx, cy + 3, 5.5, 19, turn, 0, TAU); ctx.fill(); });
      };
      part(egg(39, 57, 11, 10), WHITE); // the tail
      long(-19, -0.16);
      long(19, 0.18 + ear);
      for (const s of [-1, 1]) part(egg(s * 21, 80, 18, 9), FUR, () => shadow(ctx, s * 21, 87, 20, 6));
      part(egg(0, 50, 34, 34 + breath), FUR, () => { round(ctx, 0, 50, 34, 34); shine(ctx, 0, 57, 20, 23, 0.75); });
      // The scarf is below the head.
      limb([[-24, 25], [0, 36], [24, 25]], 15, '#4AA3E8');
      limb([[13, 31], [19, 40], [17, 50]], 12, '#4AA3E8');
      part((p) => { p.moveTo(-44, -14); p.bezierCurveTo(-44, -50, -20, -56, 0, -56); p.bezierCurveTo(20, -56, 44, -50, 44, -14); p.bezierCurveTo(44, 14, 24, 25, 0, 25); p.bezierCurveTo(-24, 25, -44, 14, -44, -14); }, FUR, () => { round(ctx, 0, -15, 46, 42); shine(ctx, -18, -42, 13, 6, 0.6); });
      top(() => {
        for (const s of [-1, 1]) { faded(ctx, 0.7, () => dot(ctx, s * 30, 3, 7, CHEEK)); eye(ctx, s * 18, -12, 10.5, blink(t, 3.7), '#7A4A2E'); }
        ctx.fillStyle = '#F2748F'; ctx.beginPath(); ctx.ellipse(0, -1, 5, 3.6, 0, 0, TAU); ctx.fill();
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(s * 1, 9, s * 8, 7); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke(); }
        ctx.beginPath(); ctx.roundRect(-4, 8, 8, 7, 2); ctx.fillStyle = WHITE; ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
        for (const s of [-1, 1]) for (const y of [-1, 5]) line(ctx, [[s * 36, 2 + y], [s * 50, 1 + y * 1.6]], 2, DEEP);
      });
      // The carrot, and a paw on each side of it.
      const lift = wave(t, 1.8) * 2;
      for (const [x, y] of [[-12, 28], [0, 22], [11, 28]]) limb([[1, 44 + lift], [x * 0.6, 36 + lift], [x, y + lift]], 9, '#4DB860');
      part((p) => { p.moveTo(-11, 44 + lift); p.quadraticCurveTo(0, 36 + lift, 12, 44 + lift); p.quadraticCurveTo(12, 64 + lift, 1, 78 + lift); p.quadraticCurveTo(-11, 64 + lift, -11, 44 + lift); }, '#FF8B2C', () => { shadow(ctx, 11, 58 + lift, 6, 22, 0.16); for (const [x, y] of [[-8, 52], [3, 58], [-5, 65]]) line(ctx, [[x, y + lift], [x + 6, y + lift]], 2.4, '#D9650F'); });
      for (const s of [-1, 1]) { limb([[s * 27, 42], [s * 27, 56], [s * 13, 56 + lift]], 15, FUR); }
    });
    ctx.restore();
  },
  personv2(ctx, t, c) {
    // Stands in a hoodie and waves.
    const SKIN = c.skin; const HAIR = c.hair; const SHIRT = '#3B82E6'; const JEANS = '#3A4668';
    const hi = during(t % 4, 0.4, 3, 0.35);
    const swing = Math.sin(t * 9) * 7 * hi;
    const breath = wave(t, 3) * 0.8;
    ground(ctx, 92, 40);
    sticker(ctx, ({ part, limb, top }) => {
      for (const s of [-1, 1]) {
        part((p) => { p.moveTo(s * 5, 50); p.lineTo(s * 25, 50); p.lineTo(s * 23, 84); p.lineTo(s * 7, 84); p.closePath(); }, JEANS, () => shadow(ctx, s * 7, 70, 5, 26, 0.3));
        part((p) => { p.moveTo(s * 5, 91); p.lineTo(s * 5, 82); p.quadraticCurveTo(s * 17, 76, s * 26, 82); p.quadraticCurveTo(s * 32, 85, s * 31, 91); p.closePath(); }, '#F25C54', () => { ctx.fillStyle = WHITE; ctx.fillRect(-40, 88, 80, 6); });
      }
      // The arm behind the body is relaxed, with the hand near the pocket.
      limb([[-24, 16], [-43, 32], [-36, 51]], 17, SHIRT);
      part(egg(-35, 57, 7.5, 7.5), SKIN);
      part((p) => { p.moveTo(-15, 4); p.quadraticCurveTo(-33, 6, -32, 24); p.lineTo(-29, 60 + breath); p.quadraticCurveTo(0, 66 + breath, 29, 60 + breath); p.lineTo(32, 24); p.quadraticCurveTo(33, 6, 15, 4); p.closePath(); }, SHIRT, () => { shadow(ctx, 34, 40, 16, 40, 0.18); shine(ctx, -24, 22, 6, 14, 0.18); shadow(ctx, 0, 62, 40, 5, 0.18); });
      top(() => { // the pocket and the strings of the hoodie
        ctx.beginPath(); ctx.moveTo(-14, 40); ctx.lineTo(14, 40); ctx.lineTo(20, 55); ctx.lineTo(-20, 55); ctx.closePath(); faded(ctx, 0.16, () => { ctx.fillStyle = INK; ctx.fill(); });
        for (const s of [-1, 1]) line(ctx, [[s * 7, 13], [s * 8, 28]], 3, WHITE);
      });
      limb([[-15, 7], [0, 17], [15, 7]], 11, '#2C68C4'); // the hood
      // The hand that waves goes from the side up.
      const elbow = [47 - 2 * hi, 34 - 14 * hi];
      const hand = [38 + 14 * hi + swing, 53 - 73 * hi];
      limb([[24, 16], elbow, hand], 17, SHIRT);
      const palm = [hand[0] + 1 * hi, hand[1] + 6 - 14 * hi];
      if (hi > 0.5) for (const [x, y] of [[-6, -11], [0, -14], [6, -11]]) limb([[palm[0], palm[1]], [palm[0] + x * 0.6, palm[1] + y * 0.6], [palm[0] + x, palm[1] + y]], 7, SKIN);
      part(egg(palm[0], palm[1], 8, 8), SKIN);
      if (hi > 0.5) top(() => dot(ctx, palm[0], palm[1] - 3, 6, SKIN));
      // Head: ears, face, then hair.
      for (const s of [-1, 1]) part(egg(s * 34, -34, 7, 9), SKIN, () => shadow(ctx, s * 34, -33, 4, 5, 0.18));
      part((p) => { p.moveTo(-34, -46); p.bezierCurveTo(-34, -78, 34, -78, 34, -46); p.bezierCurveTo(36, -12, 18, 5, 0, 5); p.bezierCurveTo(-18, 5, -36, -12, -34, -46); }, SKIN, () => { round(ctx, 0, -34, 38, 40, 0.1); shadow(ctx, 0, -56, 40, 10, 0.12); });
      part((p) => { p.moveTo(-36, -38); p.bezierCurveTo(-46, -76, -22, -92, 4, -88); p.bezierCurveTo(12, -96, 24, -90, 22, -84); p.bezierCurveTo(42, -78, 42, -56, 36, -38); p.quadraticCurveTo(32, -46, 30, -56); p.quadraticCurveTo(14, -52, 4, -64); p.quadraticCurveTo(-8, -50, -28, -54); p.quadraticCurveTo(-32, -46, -36, -38); }, HAIR, () => { shine(ctx, -12, -78, 15, 4, 0.22); });
      top(() => {
        for (const s of [-1, 1]) { faded(ctx, 0.45, () => dot(ctx, s * 23, -18, 6, CHEEK)); eye(ctx, s * 14, -30, 8.5, blink(t + 1, 4.1), '#6B4630'); line(ctx, [[s * 8, -45 - hi * 2], [s * 14, -47 - hi * 2], [s * 20, -44 - hi * 2]], 3.5, HAIR); }
        line(ctx, [[-1, -20], [2, -18]], 3, '#B5673F');
        smile(ctx, 0, -12, 9);
      });
    });
  },
});
