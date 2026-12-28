// How one scene changes to the next. `rise` is the usual one, which render.js
// draws as a part of each scene. The others mix the last moment of a scene with
// the first moments of the next one, so no scene gets longer.
export const TRANSITIONS = {
  rise: { name: 'Rise (usual)', time: 0 },
  none: { name: 'None', time: 0 },
  fade: { name: 'Fade', time: 0.5 },
  slide: { name: 'Slide left', time: 0.6 },
  up: { name: 'Slide up', time: 0.6 },
  cover: { name: 'Cover', time: 0.6 },
  wipe: { name: 'Wipe', time: 0.6 },
  circle: { name: 'Circle', time: 0.7 },
  blinds: { name: 'Blinds', time: 0.7 },
  zoom: { name: 'Zoom', time: 0.6 },
  flash: { name: 'Flash', time: 0.5 },
};

// The transition into a scene: its own, or the one of the video.
export function transitionOf(look, scene) {
  const name = scene?.transition ?? look?.transition;
  return Object.hasOwn(TRANSITIONS, name ?? '') ? name : 'rise';
}

const smooth = (p) => p * p * (3 - 2 * p);
const eased = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);

// `a` is the scene that goes and `b` the one that comes, as pictures of the
// whole screen. `p` goes from 0 to 1.
export function blend(ctx, name, a, b, p, W, H, c) {
  const q = eased(p);
  const inside = (shape, image) => {
    ctx.save();
    ctx.beginPath();
    shape();
    ctx.clip();
    ctx.drawImage(image, 0, 0);
    ctx.restore();
  };
  ctx.save();
  switch (name) {
    case 'slide':
      ctx.drawImage(a, Math.round(-W * q), 0);
      ctx.drawImage(b, Math.round(W * (1 - q)), 0);
      break;
    case 'up':
      ctx.drawImage(a, 0, Math.round(-H * q));
      ctx.drawImage(b, 0, Math.round(H * (1 - q)));
      break;
    case 'cover': {
      const x = Math.round(W * (1 - q));
      ctx.drawImage(a, Math.round(-W * 0.2 * q), 0);
      ctx.fillStyle = `rgba(0,0,0,${0.35 * q})`;
      ctx.fillRect(0, 0, x, H);
      ctx.drawImage(b, x, 0);
      break;
    }
    case 'wipe': {
      const x = (W + 24) * q - 24;
      ctx.drawImage(a, 0, 0);
      if (x > 0) inside(() => ctx.rect(0, 0, x, H), b);
      ctx.fillStyle = c.accent;
      ctx.fillRect(x, 0, 24, H);
      break;
    }
    case 'circle': {
      const r = (Math.hypot(W, H) / 2 + 24) * q;
      ctx.drawImage(a, 0, 0);
      inside(() => ctx.arc(W / 2, H / 2, r, 0, 7), b);
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, r, 0, 7);
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 16;
      ctx.stroke();
      break;
    }
    case 'blinds': {
      const n = W > H ? 10 : 6;
      const w = W / n;
      ctx.drawImage(a, 0, 0);
      inside(() => { for (let i = 0; i < n; i++) ctx.rect(i * w, 0, w * smooth(Math.min(1, Math.max(0, p * 1.6 - (i / n) * 0.6))) + 0.5 * p, H); }, b);
      break;
    }
    case 'zoom': {
      const grown = (image, k) => ctx.drawImage(image, (W - W * k) / 2, (H - H * k) / 2, W * k, H * k);
      ctx.fillStyle = c.bg; // around the scene that is still small
      ctx.fillRect(0, 0, W, H);
      grown(b, 0.8 + 0.2 * q);
      ctx.globalAlpha = 1 - smooth(p);
      grown(a, 1 + 0.5 * q);
      break;
    }
    case 'flash':
      ctx.drawImage(p < 0.4 ? a : b, 0, 0);
      ctx.globalAlpha = p < 0.4 ? smooth(p / 0.4) : 1 - smooth((p - 0.4) / 0.6);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      break;
    default: // fade
      ctx.drawImage(a, 0, 0);
      ctx.globalAlpha = smooth(p);
      ctx.drawImage(b, 0, 0);
  }
  ctx.restore();
}
