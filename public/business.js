// Blocks for business content: numbers, charts, customer quotes, workflows,
// prices and more. This file reads them. render-business.js, render-workflow.js,
// render-marketing.js and render-promo.js draw them.
import { ICONS } from './icons.js';
import { plain } from './markup.js';

export const BUSINESS = ['stats', 'chart', 'timeline', 'compare', 'testimonial', 'cta',
  'process', 'cycle', 'lanes', 'kanban', 'checklist', 'funnel', 'features', 'pricing', 'offer', 'swot',
  'announce', 'event', 'product'];
// These have one value for each name. The first name is the main text.
const FIELDS = {
  cta: ['title', 'button', 'link', 'note'], testimonial: ['quote', 'name', 'role', 'stars'], offer: ['title', 'was', 'now', 'code', 'until', 'note'],
  announce: ['title', 'tag', 'text', 'date', 'time', 'place', 'note'], event: ['title', 'date', 'time', 'place', 'host', 'price', 'note'],
  product: ['name', 'photo', 'icon', 'width', 'height', 'text', 'now', 'price', 'was', 'badge'],
};
// Shown at once, so they have no steps.
export const AT_ONCE = ['cta', 'offer', 'announce', 'event', 'product'];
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

  // The value can be left out: "Order: We call you" or "Order". Numbers and
  // dashes in front are not needed.
  const loose = () => rows.map((row) => {
    const text = row.replace(/^(?:[-*+•]|\d{1,2}[.)])\s+/, '');
    const m = PAIR.exec(text);
    return m?.[1] ? { label: clean(m[1]), value: clean(m[2]) } : { label: clean(text.replace(/([^:\s][^:]*)[:：]$/, '$1')), value: '' };
  });
  // Names, each with a list below it.
  const lists = (example, head = (row) => ({ name: clean(row.replace(/([^:\s][^:]*)[:：]$/, '$1')) })) => {
    const sides = [];
    for (const row of rows) {
      const item = /^[-*+•](?:\s+(.*))?$/.exec(row);
      if (!item) sides.push({ ...head(row), items: [] });
      else if (!item[1]) continue; // still being written
      else if (sides.length) sides.at(-1).items.push(clean(item[1]));
      else warnings.push(`Write a name such as ${example} above the first list.`);
    }
    return sides;
  };

  if (type === 'process' || type === 'cycle' || type === 'features') {
    const items = loose();
    many(items.length, 6, type === 'features' ? 'features' : 'steps');
    if (type === 'cycle' && items.length && items.length < 3) warnings.push('A cycle needs at least 3 steps.');
    return done({ items }, !items.length);
  }
  if (type === 'checklist') {
    // "[ ] text" is not done yet.
    const items = rows.map((row) => {
      const [, mark, text] = /^(?:[-*+•]\s+)?(?:\[([ xX✓]?)\]\s*)?(.*)$/.exec(row);
      return { label: clean(text), done: mark === undefined || !!mark.trim() };
    }).filter((i) => i.label);
    many(items.length, 8, 'points');
    return done({ items }, !items.length);
  }
  if (type === 'lanes') {
    const items = pairs('Sales: Take the order');
    // ":user: Sales" and "Sales" are the same team. The first one is shown.
    for (const item of items) item.label = items.find((other) => plain(other.label).toLowerCase() === plain(item.label).toLowerCase()).label;
    many(new Set(items.map((i) => i.label)).size, 4, 'teams');
    many(items.length, 7, 'steps');
    return done({ items }, !items.length);
  }
  if (type === 'funnel') {
    const items = loose();
    many(items.length, 6, 'stages');
    return done({ items }, !items.length);
  }
  if (type === 'kanban' || type === 'swot') {
    const sides = lists(type === 'swot' ? 'Strengths:' : 'To do:');
    if (type === 'swot' && sides.length && sides.length !== 4) warnings.push('SWOT needs four names, such as Strengths:, Weaknesses:, Opportunities: and Threats:, each with a list below it.');
    if (type === 'kanban') many(sides.length, 4, 'columns');
    many(Math.max(0, ...sides.map((s) => s.items.length)), 5, 'points in one list');
    return done({ sides: sides.slice(0, 4) }, !sides.length);
  }
  if (type === 'pricing') {
    const sides = lists('Basic: $10', (row) => { const m = PAIR.exec(row); return m?.[1] ? { name: clean(m[1]), price: clean(m[2]) } : { name: clean(row.replace(/([^:\s][^:]*)[:：]$/, '$1')), price: '' }; });
    for (const s of sides) if (!s.price) warnings.push(`The plan "${plain(s.name)}" needs a price, such as ${plain(s.name)}: $10`);
    if (sides.length > 3) warnings.push('At most 3 plans fit in a scene. The others are left out.');
    many(Math.max(0, ...sides.map((s) => s.items.length)), 6, 'points in one plan');
    return done({ sides: sides.slice(0, 3) }, !sides.length);
  }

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
    const sides = lists('Before:');
    if (sides.length && sides.length !== 2) warnings.push('A comparison needs two names, such as Before: and After:, each with a list below it.');
    many(Math.max(0, ...sides.map((s) => s.items.length)), 5, 'points on one side');
    return done({ sides: sides.slice(0, 2) }, !sides.length);
  }

  // The others are in FIELDS. A line without a name is the main text.
  const names = FIELDS[type];
  const found = {};
  for (const row of rows) {
    const point = type === 'product' && /^[-*+•](?:\s+(.*))?$/.exec(row);
    if (point) { if (point[1]) (found.points ??= []).push(clean(point[1])); continue; }
    // "icon: laptop", "icon: :laptop:" and "photo: :laptop:" are all an icon.
    const icon = type === 'product' && (/^icon\s*[:：]\s*:?([a-z0-9-]+):?\s*$/i.exec(row) ?? /^photo\s*[:：]\s*:([a-z0-9-]+):\s*$/i.exec(row));
    if (icon) {
      if (Object.hasOwn(ICONS, icon[1].toLowerCase())) found.icon = icon[1].toLowerCase();
      else warnings.push(`No icon is called ":${icon[1]}:". See Icons in the format guide.`);
      continue;
    }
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
  if (type === 'product') {
    if (found.price) { found.now ??= found.price; delete found.price; }
    if (found.photo) {
      // "laptop 600x400" is the name and the size.
      const [, photo, w, h] = /^(.*?)(?:\s+(\d+)\s*[x×*]\s*(\d+))?$/i.exec(plain(found.photo).trim().toLowerCase());
      found.photo = photo;
      if (w) { found.width ??= w; found.height ??= h; }
    }
    for (const side of ['width', 'height']) {
      if (found[side] === undefined) continue;
      const n = /^\s*\d+(\.\d+)?\s*(px)?\s*$/i.test(found[side]) ? parseFloat(found[side]) : 0;
      if (n >= 100 && n <= 1900) found[side] = n;
      else { delete found[side]; warnings.push(`The ${side} of the photo goes from 100 to 1900, such as ${side}: 600`); }
    }
    many(found.points?.length ?? 0, 4, 'points');
  }
  if (rows.length && !found[names[0]] && !found.button && !found.now) warnings.push(`Write ${names[0]}: and the text.`);
  return done(found, !rows.length);
}

// The steps of a block, and what is read when no script says it.
export const businessSteps = (v) => (BUSINESS.includes(v.type) ? (v.items ?? v.sides ?? []).length : 0);
export function businessTexts(v) {
  if (v.sides) return v.sides.map((s) => [s.name, s.price, ...s.items].filter(Boolean).join('၊ '));
  if (v.type === 'testimonial') return [v.quote].filter(Boolean);
  if (v.type === 'cta') return [v.title, v.button, v.note].filter(Boolean);
  if (v.type === 'announce') return [v.title, v.text, v.date, v.time, v.place].filter(Boolean);
  if (v.type === 'event') return [v.title, v.date, v.time, v.place].filter(Boolean);
  if (v.type === 'product') return [v.name, v.text, v.now, ...(v.points ?? [])].filter(Boolean);
  if (v.type === 'offer') return [v.title, v.now, v.until, v.note].filter(Boolean);
  return v.items.map((i) => (i.value ? `${i.label}၊ ${i.value}` : i.label));
}
