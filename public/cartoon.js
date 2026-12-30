// Draws any drawing in the 2D design of the ones with "-v2" (see motion-v2.js): a white edge
// like a sticker, an ink outline around every part, and shading. The drawing itself is not
// changed: while it draws, each fill and line of the canvas gets the rest around it.
import { contrast } from './look.js';
import { INK, WHITE } from './motion-bright.js';
import { smooth } from './motion-parts.js';

const EDGE = 12; // in units of a drawing, which is 200 wide. Small pieces have less
const LINE = 4;
const dark = new Map();
const isDark = (color) => {
  if (typeof color !== 'string') return true;
  if (!dark.has(color)) dark.set(color, !/^#[0-9a-f]{6}$/i.test(color) || contrast(color, INK) < 1.7);
  return dark.get(color);
};
const PATHS = {
  moveTo: (x, y) => [x, y, x, y], lineTo: (x, y) => [x, y, x, y], rect: (x, y, w, h) => [x, y, x + w, y + h], roundRect: (x, y, w, h) => [x, y, x + w, y + h],
  arc: (x, y, r) => [x - r, y - r, x + r, y + r], ellipse: (x, y, a, b) => [x - Math.max(a, b), y - Math.max(a, b), x + Math.max(a, b), y + Math.max(a, b)],
  quadraticCurveTo: (a, b, x, y) => [(a + x) / 2, (b + y) / 2, x, y], bezierCurveTo: (a, b, d, e, x, y) => [Math.min((a + x) / 2, (d + x) / 2), Math.min((b + y) / 2, (e + y) / 2), Math.max((a + x) / 2, (d + x) / 2), Math.max((b + y) / 2, (e + y) / 2)],
};

let busy = false;
export function cartoon(ctx, draw) {
  const start = ctx.getTransform?.();
  if (busy || !start || !Number.isFinite(start.a) || typeof ctx.createRadialGradient !== 'function') { draw(); return; }
  const base = Math.hypot(start.a, start.b);
  const seen = ctx.globalAlpha || 1;
  const real = { fill: ctx.fill, stroke: ctx.stroke, beginPath: ctx.beginPath };
  for (const name of Object.keys(PATHS)) real[name] = ctx[name];
  let area = null;
  const grow = ([a, b, d, e]) => { area = area ? [Math.min(area[0], a, d), Math.min(area[1], b, e), Math.max(area[2], a, d), Math.max(area[3], b, e)] : [Math.min(a, d), Math.min(b, e), Math.max(a, d), Math.max(b, e)]; };
  // How many units of the drawing one unit is here.
  const scale = () => { const m = ctx.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / base || 1; };
  // A part that is half gone, such as a ray of light, has no outline. It comes and goes slowly.
  const solid = () => smooth((ctx.globalAlpha / seen - 0.45) / 0.45);
  const around = (color, width) => {
    ctx.save();
    ctx.globalAlpha *= solid();
    Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineJoin: 'round', lineCap: ctx.lineCap });
    ctx.setLineDash([]);
    real.stroke.call(ctx);
    ctx.restore();
  };
  const use = (fill, stroke) => {
    ctx.beginPath = () => { area = null; real.beginPath.call(ctx); };
    for (const [name, box] of Object.entries(PATHS)) ctx[name] = (...a) => { grow(box(...a)); real[name].apply(ctx, a); };
    ctx.fill = (...a) => { if (a.length && typeof a[0] === 'object') real.fill.apply(ctx, a); else fill(a); };
    ctx.stroke = (...a) => { if (a.length) real.stroke.apply(ctx, a); else stroke(); };
  };
  const size = (k) => (area ? Math.min(area[2] - area[0], area[3] - area[1]) * k : 0);
  busy = true;
  try {
    use(() => { if (solid()) { const k = scale(); const edge = Math.min(EDGE, size(k) * 0.8); if (edge > 5) around(WHITE, edge / k); } },
      () => { if (solid()) { const k = scale(); const edge = Math.min(EDGE, ctx.lineWidth * k * 1.5); if (edge > 6) around(WHITE, ctx.lineWidth + edge / k); } });
    // The edge has no text and no pictures.
    const text = ctx.fillText; const image = ctx.drawImage;
    ctx.fillText = () => {}; ctx.drawImage = () => {};
    try { draw(); } finally { ctx.fillText = text; ctx.drawImage = image; delete ctx.fillText; delete ctx.drawImage; }
    use((a) => {
      const k = scale();
      const wide = size(k);
      const outlined = wide > 9 && solid() && !isDark(ctx.fillStyle);
      if (outlined) around(INK, ((wide > 24 ? LINE : LINE * 0.7) * 2) / k * 0.8);
      real.fill.apply(ctx, a);
      if (outlined && wide > 22) {
        // Darker at the lower right, away from the light.
        const [x, y, X, Y] = area;
        const [w, h] = [X - x, Y - y];
        const r = Math.max(w, h);
        const g = ctx.createRadialGradient(x + w * 0.38, y + h * 0.34, 0, x + w * 0.38, y + h * 0.34, r);
        g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(0.3, 'rgba(255,255,255,0)'); g.addColorStop(0.56, 'rgba(43,34,51,0)'); g.addColorStop(0.57, 'rgba(43,34,51,.13)'); g.addColorStop(1, 'rgba(43,34,51,.16)');
        ctx.save(); ctx.fillStyle = g; real.fill.apply(ctx, a); ctx.restore();
      }
    }, () => {
      const k = scale();
      if (ctx.lineWidth * k > 5 && solid() && !isDark(ctx.strokeStyle)) around(INK, ctx.lineWidth + (LINE * 1.5) / k);
      real.stroke.call(ctx);
    });
    draw();
  } finally {
    busy = false;
    for (const name of Object.keys(real)) delete ctx[name];
  }
}
