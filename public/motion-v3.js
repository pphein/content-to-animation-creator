// The third version of some drawings, in the style of anime: thin lines, large eyes with
// lights in them, hair in strands that moves in the wind, and shadows with a hard border.
// The name ends in "-v3": `bunny-v3`, `person-v3`.
import { WHITE, withBright } from './motion-bright.js';
import { TAU, during, faded, wave } from './motion-parts.js';
import { IRIS, PEN, blush, egg, eye, fill, pen, strands, stroke } from './anime.js';

// A part: its color, then `shade` inside it, then its line.
function cel(ctx, path, fill, shade, width = 2.2) {
  ctx.beginPath(); path(ctx); ctx.fillStyle = fill; ctx.fill();
  if (shade) { ctx.save(); ctx.beginPath(); path(ctx); ctx.clip(); shade(); ctx.restore(); }
  ctx.beginPath(); path(ctx); stroke(ctx, PEN, width);
}
const blink = (t, every) => 1 - during(t % every, every - 0.4, every - 0.2, 0.09);
// A light that opens and closes: ✦
const sparkle = (ctx, x, y, r, color) => { if (r > 0.3) fill(ctx, color, (p) => { p.moveTo(x, y - r); for (const [a, b] of [[r, 0], [0, r], [-r, 0], [0, -r]]) p.quadraticCurveTo(x, y, x + a, y + b); }); };

export const THIRD = withBright({
  bunnyv3(ctx, t, c) {
    // A soft bunny with a ribbon. Its ears swing and it jumps with joy.
    const FUR = '#FFF6F8'; const SHADE = '#DCC8EC'; const PINK = '#FFB6CC'; const BOW = '#FF6F91';
    const q = Math.max(0, (t % 3.6) - 2.6) / 1;
    const hop = 13 * Math.sin(q * Math.PI);
    const joy = q > 0 && q < 1;
    const sway = wave(t, 2.8) * 3 + hop * 0.5;
    faded(ctx, 0.2, () => fill(ctx, PEN, egg(0, 92, 40 - hop * 0.8, 5)));
    ctx.save();
    ctx.translate(0, 1 - hop);
    cel(ctx, (p) => { const pts = 9; for (let i = 0; i <= pts; i++) { const a = (i * TAU) / pts; const [x, y] = [35 + Math.cos(a) * 11, 62 + Math.sin(a) * 11]; if (i) p.quadraticCurveTo(35 + Math.cos(a - TAU / pts / 2) * 16, 62 + Math.sin(a - TAU / pts / 2) * 16, x, y); else p.moveTo(x, y); } }, FUR, () => fill(ctx, SHADE, egg(40, 70, 13, 10)));
    // One ear stands and the other one is bent.
    cel(ctx, (p) => { p.moveTo(-31, -46); p.bezierCurveTo(-50 - sway, -72, -42 - sway, -103, -29 - sway, -101); p.bezierCurveTo(-13 - sway, -98, -9, -74, -11, -54); }, FUR, () => { fill(ctx, SHADE, egg(-10, -66, 7, 34, 0.1)); fill(ctx, PINK, egg(-27 - sway * 0.6, -75, 7, 21, -0.08)); });
    cel(ctx, (p) => { p.moveTo(11, -54); p.bezierCurveTo(12, -82, 24, -98, 38, -92); p.bezierCurveTo(56, -86, 66 + sway, -66, 62 + sway, -46); p.bezierCurveTo(60 + sway, -38, 52 + sway, -40, 49 + sway, -48); p.bezierCurveTo(46, -60, 40, -66, 34, -46); }, FUR, () => { fill(ctx, PINK, (p) => { p.moveTo(20, -58); p.bezierCurveTo(22, -78, 30, -87, 37, -84); p.bezierCurveTo(44, -80, 42, -72, 36, -70); p.bezierCurveTo(30, -68, 28, -60, 27, -52); }); fill(ctx, SHADE, egg(59 + sway, -50, 9, 18)); });
    pen(ctx, (p) => { p.moveTo(40, -88); p.quadraticCurveTo(48, -78, 46, -64); }, 1.6);
    for (const s of [-1, 1]) cel(ctx, egg(s * 17, 83, 15, 8.5), FUR, () => fill(ctx, SHADE, egg(s * 17, 91, 16, 6)));
    cel(ctx, (p) => { p.moveTo(-18, 26); p.bezierCurveTo(-34, 44, -34, 82, -12, 84); p.lineTo(12, 84); p.bezierCurveTo(34, 82, 34, 44, 18, 26); p.closePath(); }, FUR, () => { fill(ctx, SHADE, (p) => { p.moveTo(14, 20); p.bezierCurveTo(24, 48, 18, 74, 2, 90); p.lineTo(44, 90); p.lineTo(44, 20); }); fill(ctx, SHADE, egg(0, 24, 26, 10)); });
    // The arms go up with joy.
    const up = Math.sin(q * Math.PI);
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 20, 42); ctx.rotate(-s * (2.1 * up - 0.12));
      cel(ctx, (p) => { p.moveTo(-7, -4); p.bezierCurveTo(-10, 8, -10, 25, 0, 25); p.bezierCurveTo(10, 25, 10, 8, 7, -4); }, FUR);
      ctx.restore();
    }
    // The head has soft tufts at the cheeks.
    cel(ctx, (p) => { p.moveTo(0, -60); p.bezierCurveTo(30, -60, 45, -42, 46, -16); p.quadraticCurveTo(50, -12, 53, -8); p.quadraticCurveTo(47, -6, 45, -3); p.quadraticCurveTo(48, 3, 49, 8); p.quadraticCurveTo(41, 8, 38, 11); p.bezierCurveTo(26, 25, 12, 28, 0, 28); p.bezierCurveTo(-12, 28, -26, 25, -38, 11); p.quadraticCurveTo(-41, 8, -49, 8); p.quadraticCurveTo(-48, 3, -45, -3); p.quadraticCurveTo(-47, -6, -53, -8); p.quadraticCurveTo(-50, -12, -46, -16); p.bezierCurveTo(-45, -42, -30, -60, 0, -60); }, FUR, () => { fill(ctx, SHADE, (p) => { p.moveTo(40, -46); p.bezierCurveTo(46, -10, 32, 16, -8, 24); p.lineTo(0, 40); p.lineTo(70, 40); p.lineTo(70, -46); }); });
    pen(ctx, (p) => { p.moveTo(-10, -58); p.quadraticCurveTo(-11, -49, -5, -44); p.quadraticCurveTo(-3, -49, -2, -53); p.quadraticCurveTo(-1, -45, 4, -40); p.quadraticCurveTo(6, -47, 6, -52); p.quadraticCurveTo(9, -48, 13, -46); p.quadraticCurveTo(14, -53, 11, -58); }, 1.8);
    for (const s of [-1, 1]) { eye(ctx, s * 20, -10, 12, 16, s, joy ? 0 : blink(t, 3.6), IRIS.pink, wave(t, 5) * 0.8); blush(ctx, s * 32, 9, 1); }
    fill(ctx, '#F0668A', (p) => { p.moveTo(-3.4, 5); p.quadraticCurveTo(0, 3.6, 3.4, 5); p.quadraticCurveTo(2, 8.4, 0, 8.6); p.quadraticCurveTo(-2, 8.4, -3.4, 5); });
    if (joy) cel(ctx, (p) => { p.moveTo(-7, 11); p.quadraticCurveTo(0, 13, 7, 11); p.quadraticCurveTo(5, 21, 0, 21); p.quadraticCurveTo(-5, 21, -7, 11); }, '#B8345A', () => fill(ctx, '#FF9BB0', egg(0, 21, 5, 4)), 1.8);
    else pen(ctx, (p) => { p.moveTo(-8, 11); p.quadraticCurveTo(-4, 16.5, 0, 11); p.quadraticCurveTo(4, 16.5, 8, 11); }, 2);
    // The ribbon.
    for (const s of [-1, 1]) {
      cel(ctx, (p) => { p.moveTo(s * 2, 35); p.quadraticCurveTo(s * 8, 48, s * (13 + sway * 0.3), 56); p.lineTo(s * (18 + sway * 0.3), 49); p.quadraticCurveTo(s * 12, 42, s * 5, 33); }, BOW, null, 1.8);
      cel(ctx, (p) => { p.moveTo(0, 33); p.bezierCurveTo(s * 10, 20, s * 22, 20, s * 22, 30); p.bezierCurveTo(s * 24, 43, s * 12, 44, 0, 34); }, BOW, () => fill(ctx, '#D9476F', egg(s * 6, 36, 9, 5, s * 0.4)), 1.8);
    }
    cel(ctx, egg(0, 34, 5, 5), '#FF8FAA', null, 1.8);
    ctx.restore();
    for (const [x, y, r, k] of [[-68, -34, 10, 0], [72, 4, 8, 0.35], [-62, 40, 6, 0.65]]) sparkle(ctx, x, y - hop * 0.4, r * Math.max(0, wave(t, 2, k)), c.tones.yellow);
  },

  personv3(ctx, t, c) {
    // Waves and smiles, with hair and a scarf in the wind.
    const SKIN = c.skin; const HAIR = '#4D62B0'; const DARK = '#35427F'; const GLOW = '#A9BDF5'; const COAT = '#F4F6FC'; const COLD = '#C3CDE6'; const SCARF = '#E8505B';
    const w = (k = 0, size = 1) => (wave(t, 3.1, k) * 2.4 + wave(t, 1.3, k) * 0.8) * size;
    const hi = during(t % 5, 0.5, 3.6, 0.35);
    const swing = Math.sin(t * 8) * 6 * hi;
    const open = blink(t, 4.3);
    const breath = wave(t, 3.4) * 0.8;
    const shade = (alpha, path) => faded(ctx, alpha, () => fill(ctx, '#8E2F55', path));
    // Hair behind the head, and the end of the scarf in the wind.
    cel(ctx, strands([[-30, -72], [-47 + w(), -34, -48, -58], [-55 + w(0.1), -8, -46, -20], [-42, -12, -48, -8], [-45 + w(0.2), 10, -40, 0], [-24, 2, -34, 6], [24, 2], [45 + w(0.2), 10, 34, 6], [42, -12, 40, 0], [55 + w(0.1), -8, 48, -8], [47 + w(), -34, 46, -20], [30, -72, 48, -58]]), DARK);
    cel(ctx, (p) => { p.moveTo(-14, 26); p.bezierCurveTo(-36, 24, -46, 38 + w(0.3, 2), -66, 28 + w(0.5, 3)); p.lineTo(-72, 46 + w(0.6, 3)); p.bezierCurveTo(-50, 56 + w(0.3, 2), -36, 42, -10, 42); }, '#B93549');
    // The body: a coat with a wide collar.
    cel(ctx, (p) => { p.moveTo(-14, 26); p.bezierCurveTo(-34, 32, -47, 36, -50, 58); p.lineTo(-54, 94); p.lineTo(52, 94); p.lineTo(48, 58); p.bezierCurveTo(46, 36, 34, 32, 14, 26); }, COAT, () => {
      fill(ctx, '#3A4470', (p) => { p.moveTo(-13, 24); p.lineTo(13, 24); p.lineTo(6, 94); p.lineTo(-6, 94); });
      fill(ctx, COLD, (p) => { p.moveTo(30, 30); p.bezierCurveTo(26, 52, 34, 74, 26, 96); p.lineTo(60, 96); p.lineTo(60, 30); });
      fill(ctx, COLD, (p) => { p.moveTo(-54, 96); p.lineTo(-38, 96); p.quadraticCurveTo(-34, 74, -36, 58); p.quadraticCurveTo(-44, 76, -54, 96); });
    });
    pen(ctx, (p) => { p.moveTo(-35, 58); p.quadraticCurveTo(-34, 78, -38, 94); p.moveTo(-8, 44); p.lineTo(-7, 94); p.moveTo(9, 44); p.lineTo(8, 94); }, 1.8);
    for (const y of [62, 80]) cel(ctx, egg(16, y + breath, 2.6, 2.6), '#E9B949', null, 1.4);
    cel(ctx, (p) => { p.moveTo(-9, 6); p.lineTo(-9, 28); p.quadraticCurveTo(0, 34, 9, 28); p.lineTo(9, 6); }, SKIN, () => shade(0.28, (p) => p.rect(-12, 4, 24, 15)));
    // The scarf around the neck.
    cel(ctx, (p) => { p.moveTo(-22, 22); p.bezierCurveTo(-10, 30, 10, 30, 22, 22); p.bezierCurveTo(31, 28, 30, 40, 22, 43); p.bezierCurveTo(8, 50, -8, 50, -22, 43); p.bezierCurveTo(-30, 40, -31, 28, -22, 22); }, SCARF, () => { fill(ctx, '#B93549', (p) => { p.moveTo(-30, 42); p.bezierCurveTo(-10, 46, 16, 44, 30, 28); p.lineTo(34, 56); p.lineTo(-34, 56); }); });
    pen(ctx, (p) => { p.moveTo(-19, 32); p.quadraticCurveTo(-6, 39, 8, 37); p.moveTo(12, 30); p.quadraticCurveTo(18, 31, 22, 29); }, 1.4);
    // The face.
    cel(ctx, (p) => { p.moveTo(-32, -38); p.bezierCurveTo(-34, -12, -26, 1, -6, 14); p.quadraticCurveTo(0, 17, 6, 14); p.bezierCurveTo(26, 1, 34, -12, 32, -38); p.bezierCurveTo(30, -74, -30, -74, -32, -38); }, SKIN, () => {
      // The shadow of the hair has the same border as its strands.
      shade(0.22, strands([[-36, -70], [-36, -4], [-29, -28, -31, -16], [-20, -17, -25, -26], [-13, -34, -14, -26], [-2, -18, -6, -28], [3, -36, 3, -28], [13, -18, 9, -28], [19, -34, 18, -26], [28, -14, 26, -24], [36, -4], [36, -70]]));
      shade(0.16, (p) => { p.moveTo(34, -24); p.quadraticCurveTo(26, 2, 0, 16); p.lineTo(34, 20); });
    });
    const joy = hi > 0.5 && t % 5 > 1.6 && t % 5 < 2.7;
    for (const s of [-1, 1]) {
      eye(ctx, s * 15.5, -12, 10.4, 13.5, s, joy ? 0 : open, IRIS.teal, wave(t, 6) * 0.7);
      blush(ctx, s * 22, 1.5, 0.75);
      pen(ctx, (p) => { p.moveTo(s * 9, -31 - hi); p.quadraticCurveTo(s * 16, -34.5 - hi, s * 23, -31 - hi); }, 1.8, DARK);
    }
    pen(ctx, (p) => { p.moveTo(0.6, -3); p.lineTo(-1, -0.8); }, 1.5, '#A0523D');
    if (hi > 0.4) cel(ctx, (p) => { p.moveTo(-6.5, 4); p.quadraticCurveTo(0, 6, 6.5, 4); p.quadraticCurveTo(4.6, 11.5, 0, 11.5); p.quadraticCurveTo(-4.6, 11.5, -6.5, 4); }, '#A32F4A', () => fill(ctx, '#FF93A3', egg(0, 12, 4.6, 3.4)), 1.6);
    else pen(ctx, (p) => { p.moveTo(-5, 5.5); p.quadraticCurveTo(0, 9.5, 5, 5.5); }, 1.8);
    // The hair in front: strands with tips that move a little.
    cel(ctx, strands([[0, -84], [-41, -48, -40, -82], [-43 + w(0.1), -4, -45, -24], [-32, -30, -35, -14], [-22 + w(0.2, 0.7), -21, -28, -26], [-14, -42, -15, -31], [-3 + w(0.3, 0.7), -23, -8, -32], [3, -44, 2, -33], [13 + w(0.4, 0.7), -23, 7, -31], [19, -41, 18, -31], [28 + w(0.5, 0.7), -20, 23, -28], [32, -34, 32, -26], [43 + w(0.1), -4, 35, -14], [41, -48, 45, -24], [0, -84, 40, -82]]), HAIR, () => {
      fill(ctx, DARK, (p) => { p.moveTo(46, -80); p.quadraticCurveTo(28, -62, 33, -30); p.lineTo(44, 0); p.lineTo(60, -40); });
      // A ring of light with the shape of the strands.
      fill(ctx, GLOW, strands([[-33, -57], [-27, -50, -31, -52], [-22, -58, -25, -54], [-15, -53, -19, -54], [-10, -62, -13, -57], [-2, -56, -6, -57], [3, -63, 1, -59], [10, -56, 6, -57], [15, -60, 13, -57], [22, -52, 18, -54], [24, -60, 24, -56], [-4, -71, 14, -70], [-33, -57, -24, -69]]));
    });
    pen(ctx, (p) => { p.moveTo(-14, -42); p.quadraticCurveTo(-13, -48, -9, -53); p.moveTo(3, -44); p.quadraticCurveTo(3, -49, 1, -54); p.moveTo(19, -41); p.quadraticCurveTo(19, -46, 16, -51); }, 1.4);
    cel(ctx, strands([[-7, -82], [-17 + w(0.2, 1.4), -97, -15, -90], [0, -86, -8, -95], [10 + w(0.3, 1.4), -98, 2, -96], [9, -82, 13, -90]]), HAIR, null, 2);
    // The arm that waves.
    const hand = [62 + swing, 60 - 66 * hi];
    if (hi > 0.02) {
      const [x, y] = hand;
      cel(ctx, (p) => { p.moveTo(34, 38); p.bezierCurveTo(50, 40, 56, 58, 52 + 2 * hi, 66); p.lineTo(x - 9, y + 16); p.lineTo(x + 9, y + 18); p.bezierCurveTo(x + 10, y + 50 * hi + 14, 72, 84, 56, 88); p.bezierCurveTo(44, 90, 34, 78, 32, 62); }, COAT, () => fill(ctx, COLD, (p) => { p.moveTo(x + 3, y + 10); p.quadraticCurveTo(68, 74, 40, 78); p.lineTo(60, 96); p.lineTo(90, 60); }));
      cel(ctx, (p) => { p.moveTo(x - 7, y + 15); p.quadraticCurveTo(x - 10, y + 6, x - 14, y - 1); p.quadraticCurveTo(x - 12, y - 5, x - 7, y); for (const [a, b] of [[-6, -14], [-1, -17], [4, -15.5], [8.5, -11]]) { p.lineTo(x + a - 1.9, y + b + 2); p.quadraticCurveTo(x + a, y + b - 1.6, x + a + 1.9, y + b + 2); p.lineTo(x + a * 0.8 + 2, y - 2); } p.quadraticCurveTo(x + 11, y + 8, x + 7, y + 16); p.closePath(); }, SKIN, () => shade(0.18, (p) => { p.moveTo(x + 4, y - 18); p.quadraticCurveTo(x + 4, y + 6, x - 4, y + 18); p.lineTo(x + 20, y + 18); p.lineTo(x + 20, y - 18); }), 1.8);
    }
    for (const [x, y, r, k] of [[-70, -50, 10, 0.1], [78, -48, 7, 0.45], [-80, 0, 6, 0.75]]) sparkle(ctx, x, y, r * Math.max(0, wave(t, 2.2, k)), c.tones.yellow);
  },
});
