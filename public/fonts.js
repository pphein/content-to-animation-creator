// The fonts people can choose. Each one pairs a font for English with one for
// Burmese. The usual two are in style.css. The others are loaded when a video
// uses them, and are drawn only after that.
import { MONO, SANS, clearTextCache } from './text.js';

const rest = '"Plex Sans", "Noto IPA", "Noto My", sans-serif'; // for signs a font does not have
// The files are { weight: weight of the file }. Nunito is light and uses heavier files, so
// that bold looks as bold as in the other fonts.
export const FONTS = {
  sans: { name: 'Sans', family: SANS, files: [] },
  serif: { name: 'Serif', family: `"Noto Serif V", "Noto Serif My", ${rest}`, files: [['Noto Serif V', 'noto-serif-latin', { 400: 400, 600: 600, 700: 700 }], ['Noto Serif My', 'noto-serif-myanmar-myanmar', { 400: 400, 600: 600, 700: 700 }]] },
  rounded: { name: 'Rounded', family: `"Nunito V", "Padauk My", ${rest}`, files: [['Nunito V', 'nunito-latin', { 400: 400, 600: 700, 700: 800 }], ['Padauk My', 'padauk-myanmar', { 400: 400, 700: 700 }]] },
  narrow: { name: 'Narrow', family: `"Oswald V", ${rest}`, files: [['Oswald V', 'oswald-latin', { 400: 400, 600: 600, 700: 700 }]] },
  handwriting: { name: 'Handwriting', family: `"Caveat V", "Padauk My", ${rest}`, files: [['Caveat V', 'caveat-latin', { 400: 400, 600: 600, 700: 700 }], ['Padauk My', 'padauk-myanmar', { 400: 400, 700: 700 }]] },
  mono: { name: 'Code', family: MONO, files: [] },
};
const BURMESE = 'U+1000-109F, U+A9E0-A9FE, U+AA60-AA7F, U+200C-200D, U+25CC';

export const familyOf = (name) => (Object.hasOwn(FONTS, name ?? '') ? FONTS[name].family : null);

// The font that comes with a style, when no other font is chosen.
export const styleFont = (style) => (style === 'handwritten' ? 'handwriting' : null);

// The names of all fonts in a video: its own, of scenes, and of blocks.
export const fontsIn = (look, scenes) => [...new Set([look?.font, styleFont(look?.style), ...scenes.flatMap((s) => [s.font, styleFont(s.look?.style), s.visual.font, ...(s.visual.parts ?? []).map((p) => p.font)])])].filter(familyOf);

const loading = new Map(); // file: Promise
let ready = 0;

// Resolves with true when a font was loaded that was not there before.
export async function loadFonts(names) {
  const before = ready;
  await Promise.all(names.flatMap((name) => FONTS[name].files).flatMap(([family, file, weights]) => Object.entries(weights).map(([weight, from]) => {
    const key = `${file}-${from} ${weight}`;
    if (!loading.has(key)) {
      const face = new FontFace(family, `url(${new URL(`./fonts/${file}-${from}-normal.woff2`, import.meta.url)})`, { weight, ...(file.includes('myanmar') && { unicodeRange: BURMESE }) });
      loading.set(key, face.load().then(() => { document.fonts.add(face); ready++; clearTextCache(); }, () => {
        loading.delete(key); // tried again the next time
        throw new Error('A font could not be loaded. Check your connection and try again.');
      }));
    }
    return loading.get(key);
  })));
  return ready > before;
}
