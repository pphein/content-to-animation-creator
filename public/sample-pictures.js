// Pictures for the examples in the format guide, drawn here. In a video, a picture
// that nobody added is a gray card.
import { drawMotion } from './motion.js';
import { resolveLook } from './look.js';
import { box, dot } from './motion-parts.js';

// name: [drawing, sky, ground]
export const PHOTOS = {
  shop: ['store', '#bfe3ff', '#f3d9a4'], before: ['house', '#c9ccd3', '#a5a196'], after: ['house', '#9ad8ff', '#8fd694'],
  bag: ['shopping', '#ffd9e2', '#f7b6c6'], shoes: ['running', '#d8ecff', '#a9cdf2'], watch: ['clock', '#fff0c2', '#f4d37a'], hat: ['hat', '#dff5e1', '#a8dbae'],
  beach: ['ocean', '#aee3ff', '#ffe2a8'], forest: ['forest', '#d5f2d0', '#8cc983'], city: ['city', '#ffd8b5', '#c49bd0'], sunrise: ['sunrise', '#ffc9a3', '#ff9f80'],
  coffee: ['cup', '#efe0d0', '#c9a98a'], burger: ['burger', '#ffeac2', '#f2c46d'], cake: ['birthday', '#ffe0ef', '#f3b0d0'],
  su: ['girl', '#ffe3c2', '#ffc58a'], aung: ['boy', '#cfe6ff', '#8fbdf0'], mya: ['teacher', '#e6dcff', '#b9a2ee'], ko: ['chef', '#d6f3df', '#93d3a8'],
  photo1: ['sunrise', '#ffc9a3', '#ff9f80'], photo2: ['cup', '#efe0d0', '#c9a98a'], photo3: ['ocean', '#aee3ff', '#ffe2a8'],
};
export const SCREENS = { 'app-screen': [480, 1000], 'web-screen': [1200, 750] };
const made = new Map();

function page(g, w, h) { // a page of an app or a website
  const wide = w > h;
  box(g, 0, 0, w, h, 0, '#f5f7fb');
  box(g, 0, 0, w, h * (wide ? 0.14 : 0.13), 0, '#2f6fd6');
  box(g, w * 0.06, h * 0.07, w * 0.3, h * 0.03, 8, '#ffffff');
  const cols = wide ? 3 : 2;
  const cell = (w * 0.88 - (cols - 1) * w * 0.04) / cols;
  const tall = h * (wide ? 0.3 : 0.17);
  ['#ffcf70', '#7fd6a4', '#f59ab5', '#8fbdf0'].slice(0, wide ? 3 : 4).forEach((color, i) => {
    const [x, y] = [w * 0.06 + (i % cols) * (cell + w * 0.04), h * 0.2 + Math.floor(i / cols) * (tall + h * 0.03)];
    box(g, x, y, cell, tall, 18, '#ffffff');
    box(g, x + 14, y + 14, cell - 28, tall * 0.5, 12, color);
    box(g, x + 14, y + tall * 0.72, cell * 0.6, tall * 0.1, 6, '#c3cbd9');
  });
  const from = h * (wide ? 0.58 : 0.64);
  for (let i = 0; i < 3; i++) { const y = from + i * h * 0.11; dot(g, w * 0.1, y + h * 0.03, h * 0.025, '#8fbdf0'); box(g, w * 0.17, y + h * 0.015, w * (0.7 - i * 0.1), h * 0.03, 8, '#cfd6e2'); }
}

export function samplePicture(name) {
  if (made.has(name)) return made.get(name);
  const screen = SCREENS[name];
  if (!screen && !Object.hasOwn(PHOTOS, name)) return undefined;
  const [w, h] = screen ?? [900, 720];
  const canvas = new OffscreenCanvas(w, h);
  const g = canvas.getContext('2d');
  if (screen) page(g, w, h);
  else {
    const [drawing, sky, ground] = PHOTOS[name];
    const c = resolveLook({ theme: 'paper' });
    box(g, 0, 0, w, h, 0, sky);
    box(g, 0, h * 0.72, w, h * 0.28, 0, ground);
    drawMotion(g, drawing, w / 2, h * 0.52, h * 0.82, 2.4, c, c.family);
  }
  made.set(name, canvas);
  return canvas;
}
