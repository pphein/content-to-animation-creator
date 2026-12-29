// Inline markup: **bold**, `code`, ==highlight==, {green:text} and :icon:
import { ICONS } from './icons.js';
import { silent } from './animal-sounds.js';

export const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'gray'];
const COLOR = `\\{(?:${COLORS.join('|')}):[^{}]+\\}`;
const SPLIT = new RegExp(`(\\*\\*.+?\\*\\*|\`[^\`]+\`|==(?=\\S)[^=]+(?<=\\S)==|${COLOR}|:[a-z0-9-]+:)`);
// Moving drawings can stand in text too, as ":dinosaur:". When an icon has the same
// name, ":cat-pic:" is the drawing. motion.js fills this in, and render.js sets the time.
export const pictures = { has: () => false, draw: () => {}, t: 0, c: null };
// An icon that makes a sound, such as "snake--sound", looks like the silent one.
export const isPicture = (icon) => { const name = silent(icon); return !Object.hasOwn(ICONS, name) && pictures.has(name.replace(/-pic$/, '')); };
const isIcon = (s) => /^:[a-z0-9-]+:$/.test(s) && (Object.hasOwn(ICONS, silent(s.slice(1, -1))) || isPicture(s.slice(1, -1)));

// Pieces of { text, style }. Style is '', 'bold', 'code', 'mark', 'icon' or a color.
export function runs(text) {
  const out = [];
  for (const s of text.split(SPLIT)) {
    if (!s) continue;
    if (/^\*\*.+\*\*$/.test(s)) out.push({ text: s.slice(2, -2), style: 'bold' });
    else if (/^`.+`$/.test(s)) out.push({ text: s.slice(1, -1), style: 'code' });
    else if (/^==.+==$/.test(s)) out.push({ text: s.slice(2, -2), style: 'mark' });
    else if (new RegExp(`^${COLOR}$`).test(s)) out.push({ text: s.slice(s.indexOf(':') + 1, -1), style: s.slice(1, s.indexOf(':')) });
    else if (isIcon(s)) out.push({ text: s.slice(1, -1), style: 'icon' });
    else if (out.at(-1)?.style === '') out.at(-1).text += s;
    else out.push({ text: s, style: '' });
  }
  return out;
}

// The markup that produces a run again.
export function markup({ text, style }) {
  switch (style) {
    case '': return text;
    case 'bold': return `**${text}**`;
    case 'code': return `\`${text}\``;
    case 'mark': return `==${text}==`;
    case 'icon': return `:${text}:`;
    default: return `{${style}:${text}}`;
  }
}

// What a voice says and what counts as text: no markup, no icons.
export const plain = (text) => {
  const parts = runs(text);
  if (!parts.some((r) => r.style)) return text;
  return parts.map((r) => (r.style === 'icon' ? ' ' : r.text)).join('').replace(/\s+/g, ' ').trim();
};

// Hides markup behind same-length filler, so ":" inside it is not a separator.
export const masked = (text) => runs(text).map((r) => (r.style ? '_'.repeat(markup(r).length) : r.text)).join('');

// Words written like an icon, standing alone, that are not one.
export const unknownIcons = (text) => [...new Set([...text.matchAll(/(?<![\w:]):([a-z][a-z0-9-]+):(?![\w:])/g)].map((m) => m[1]))]
  .filter((name) => !Object.hasOwn(ICONS, silent(name)) && !isPicture(name));
