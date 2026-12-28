// Blocks for business content: numbers, charts, timelines, comparisons, customer
// quotes and calls to action. This file reads them, render-business.js draws them.
import { plain } from './markup.js';

export const BUSINESS = ['stats', 'chart', 'timeline', 'compare', 'testimonial', 'cta'];
export const CHART_KINDS = { bar: 'Lines across, good for long names', column: 'Standing columns, good for months', line: 'A line over time', pie: 'Parts of a whole' };

const digits = (s) => s.replace(/[\u1040-\u1049]/g, (d) => d.charCodeAt(0) - 0x1040);
const UNITS = { k: 1e3, m: 1e6, b: 1e9, bn: 1e9, thousand: 1e3, million: 1e6, billion: 1e9, ထောင်: 1e3, သောင်း: 1e4, သိန်း: 1e5, သန်း: 1e6 };

// "1.2M", "$1,200", "-5%" or "၁၂ သိန်း" as a number, or NaN.
export function numberIn(text) {
  const m = /([-−]\s*)?[^\d\s-]{0,3}?(\d[\d,]*(?:\.\d+)?)\s*(thousand|million|billion|bn|[kmb](?![a-z])|ထောင်|သောင်း|သိန်း|သန်း)?/i.exec(digits(plain(text)));
  return m ? (m[1] ? -1 : 1) * parseFloat(m[2].replaceAll(',', '')) * (UNITS[m[3]?.toLowerCase()] ?? 1) : NaN;
}

// "Customers: 12,500" as [name, value]. The colons of a first icon do not count.
// Nor does the one in "7:15 PM: Questions".
const PAIR = /^((?::[a-z][a-z0-9-]*:\s*)?(?:\d{1,2}:\d\d(?=[^:：]*[:：]))?[^:：]*?)\s*[:：]\s*(.+)$/i;

export function businessVisual(type, lines, info, clean) {
  const warnings = [];
  const rows = lines.map((l) => l.trim()).filter(Boolean);
  const pairs = (example) => rows.flatMap((row) => {
    const m = PAIR.exec(row);
    if (m?.[1]) return [{ label: clean(m[1]), value: clean(m[2]) }];
    warnings.push(`"${row}" needs a name, a colon and a value, such as ${example}`);
    return [];
  });
  const many = (n, most, what) => { if (n > most) warnings.push(`More than ${most} ${what} will look small.`); };
  const done = (visual, empty) => {
    if (empty && !warnings.length) warnings.push(`This ${type} block is empty. See Business in the format guide.`);
    return [{ type, ...visual, warnings }];
  };

  if (type === 'stats') {
    const items = pairs('Customers: 12,500');
    many(items.length, 6, 'numbers');
    return done({ items }, !items.length);
  }
  if (type === 'timeline') {
    const items = pairs('January: Start');
    many(items.length, 6, 'dates');
    return done({ items }, !items.length);
  }
  if (type === 'chart') {
    const asked = info.trim().toLowerCase();
    const kind = Object.hasOwn(CHART_KINDS, asked) ? asked : 'bar';
    if (asked && kind !== asked) warnings.push(`Unknown chart "${asked}". Choose from: ${Object.keys(CHART_KINDS).join(', ')}.`);
    const items = pairs('January: 120').flatMap((item) => {
      const n = numberIn(item.value);
      if (Number.isFinite(n) && (kind !== 'pie' || n >= 0)) return [{ ...item, n }];
      warnings.push(`"${plain(item.value)}" is not a number that a ${kind} chart can show.`);
      return [];
    });
    many(items.length, kind === 'pie' ? 6 : 8, 'values');
    return done({ kind, items }, !items.length);
  }
  if (type === 'compare') {
    const sides = [];
    for (const row of rows) {
      const item = /^[-*+•](?:\s+(.*))?$/.exec(row);
      if (!item) sides.push({ name: clean(row.replace(/([^:\s][^:]*)[:：]$/, '$1')), items: [] });
      else if (!item[1]) continue; // still being written
      else if (sides.length) sides.at(-1).items.push(clean(item[1]));
      else warnings.push('Write a name such as Before: above the first list.');
    }
    if (sides.length && sides.length !== 2) warnings.push('A comparison needs two names, such as Before: and After:, each with a list below it.');
    many(Math.max(0, ...sides.map((s) => s.items.length)), 5, 'points on one side');
    return done({ sides: sides.slice(0, 2) }, !sides.length);
  }

  // The others have one value for each name. A line without a name is the main text.
  const names = type === 'cta' ? ['title', 'button', 'link', 'note'] : ['quote', 'name', 'role', 'stars'];
  const found = {};
  for (const row of rows) {
    const m = /^([a-z]+)\s*[:：]\s*(.+)$/i.exec(row);
    const name = m && names.includes(m[1].toLowerCase()) ? m[1].toLowerCase() : names[0];
    const value = clean(name === names[0] && m?.[1].toLowerCase() !== name ? row : m[2]);
    found[name] = found[name] ? `${found[name]} ${value}` : value;
  }
  if (type === 'testimonial' && found.stars) {
    const n = numberIn(found.stars);
    if (n >= 1 && n <= 5) found.stars = Math.round(n * 2) / 2;
    else { delete found.stars; warnings.push('Stars go from 1 to 5, such as stars: 5'); }
  }
  if (rows.length && !found[names[0]] && !found.button) warnings.push(`Write ${names[0]}: and the text.`);
  return done(found, !rows.length);
}

// The steps of a block, and what is read when no script says it.
export const businessSteps = (v) => ({ stats: v.items, chart: v.items, timeline: v.items, compare: v.sides }[v.type]?.length ?? 0);
export function businessTexts(v) {
  if (v.type === 'compare') return v.sides.map((s) => [s.name, ...s.items].join('၊ '));
  if (v.type === 'testimonial') return [v.quote].filter(Boolean);
  if (v.type === 'cta') return [v.title, v.button, v.note].filter(Boolean);
  return v.items.map((i) => `${i.label}၊ ${i.value}`);
}
