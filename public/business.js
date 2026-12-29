// Blocks for business content: numbers, charts, customer quotes, workflows,
// prices and more. This file reads them. render-business.js, render-workflow.js,
// render-marketing.js, render-promo.js, render-trend.js, render-instagram.js and
// render-start.js draw them.
import { FOOTBALL_BLOCKS, footballTexts, footballVisual } from './football.js';
import { CHAT_STYLES, chatStyle, clockIn } from './chat-styles.js';
import { ICONS } from './icons.js';
import { plain } from './markup.js';

export const BUSINESS = ['stats', 'chart', 'timeline', 'compare', 'testimonial', 'cta',
  'process', 'cycle', 'lanes', 'kanban', 'checklist', 'funnel', 'features', 'pricing', 'offer', 'swot',
  'announce', 'event', 'product', 'hook', 'poll', 'quiz', 'comment', 'top', 'chat', 'follow', 'recap', 'ask', 'slider', 'challenge', 'blank', 'spin', 'tier', 'word', 'phrases', 'mistake', ...FOOTBALL_BLOCKS];
// Blocks for teaching a language. Their English is read by an English voice, and
// they are read also when the scene has a script.
export const TEACHING = ['word', 'phrases', 'mistake'];
// Seconds for the learner to say a phrase.
export const REPEAT = { min: 1, max: 10 };
// The small pictures under a follow button.
export const FOLLOW_ICONS = { like: 'heart', comment: 'comments', share: 'share', send: 'send', save: 'bookmark' };
// Seconds to think in a quiz.
export const QUIZ_TIME = { usual: 3, min: 1, max: 15 };
// Seconds before the wheel turns, and how long it turns.
export const SPIN_WAIT = { min: 0.5, max: 15 };
export const SPIN_TIME = 3;
// These have one value for each name. The first name is the main text.
const FIELDS = {
  cta: ['title', 'button', 'link', 'note'], testimonial: ['quote', 'name', 'role', 'stars'], offer: ['title', 'was', 'now', 'code', 'until', 'note'],
  announce: ['title', 'tag', 'text', 'date', 'time', 'place', 'note'], event: ['title', 'date', 'time', 'place', 'host', 'price', 'note'],
  follow: ['title', 'name', 'button', 'note', 'icons'], slider: ['question', 'icon', 'value', 'note'],
  product: ['name', 'photo', 'icon', 'width', 'height', 'text', 'now', 'price', 'was', 'badge'],
};
// Shown at once, so they have no steps.
export const AT_ONCE = ['cta', 'offer', 'announce', 'event', 'product', 'follow', 'slider'];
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
  if (FOOTBALL_BLOCKS.includes(type)) return footballVisual(type, rows, clean);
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

  if (type === 'hook') {
    // "or:" starts another opening for the same video. See useOpening.
    const versions = [[]];
    for (const row of rows) {
      if (/^or\s*[:：]$/i.test(row)) { versions.push([]); continue; }
      const label = clean(row.replace(/^[-*+•]\s+/, ''));
      if (label) versions.at(-1).push({ label });
    }
    const full = versions.filter((items) => items.length);
    if (full.some((items) => items.length > 3)) warnings.push('A hook works best with 1 to 3 short lines.');
    many(full.length, 5, 'openings');
    return done({ items: full[0] ?? [], ...(full.length > 1 && { versions: full }) }, !full.length);
  }
  if (type === 'top') {
    // "5. Name" to "1. Name" in any order, or no numbers with the best one last.
    const place = (row) => { const m = /^([\d\u1040-\u1049]{1,2})\s*[.)။]\s+/.exec(row); return m ? +digits(m[1]) : NaN; };
    const places = rows.map(place);
    const numbered = places.every((n, i) => n >= 1 && n <= rows.length && places.indexOf(n) === i);
    const items = loose().map((item, i) => ({ ...item, label: item.label.replace(/^[\u1040-\u1049]{1,2}\s*[.)။]\s+/, ''), n: places[i] })).filter((i) => i.label);
    if (numbered) items.sort((a, b) => b.n - a.n);
    if (items.length === 1) warnings.push('A top list needs at least 2 lines.');
    many(items.length, 7, 'places');
    return done({ items: items.map(({ label, value }) => ({ label, value })) }, !items.length);
  }
  if (type === 'chat') {
    // "Me: text" is on the right. A line without a name goes on with the same person.
    const items = [];
    const more = {};
    let title;
    const dress = (text) => {
      const { app, dark, unknown } = chatStyle(text);
      if (app) more.app = app;
      if (dark) more.dark = true;
      if (unknown.length) warnings.push(`Unknown chat style "${unknown.join(' ')}". Choose from: ${Object.keys(CHAT_STYLES).join(', ')}, and dark.`);
    };
    dress(info);
    for (const row of rows) {
      const m = /^(?!photo\s*[:：])([^:：]{1,30}?)\s*[:：]\s*(.*)$/i.exec(row); // "photo: bag" has no name in front
      if (m && /^title$/i.test(m[1])) { title = clean(m[2]) || undefined; continue; }
      const set = m && /^(style|status|time)$/i.exec(m[1])?.[1].toLowerCase();
      if (set) {
        const value = plain(clean(m[2]));
        if (!value) continue;
        if (set === 'style') dress(value);
        else if (set === 'status') more.status = value;
        else if (!(more.time = clockIn(digits(value)) ?? undefined)) warnings.push('Write the time of a chat such as time: 9:41 or time: 9:41 PM');
        continue;
      }
      const who = m ? plain(m[1]) : items.at(-1)?.who;
      // "Thank you | :heart:" is a message that someone liked.
      const liked = /^(.*\S)\s*\|\s*:([a-z][a-z0-9-]*):$/.exec(m ? m[2] : row);
      const love = liked && Object.hasOwn(ICONS, liked[2]) ? liked[2] : undefined;
      const label = clean(love ? liked[1] : m ? m[2] : row);
      if (!label) continue; // still being written
      // "photo: bag", "photo: bag | Look!" or, without a photo yet, "photo: :gift:".
      const sent = /^photo\s*[:：]\s*(?::([a-z][a-z0-9-]*):|([a-z0-9][a-z0-9-]*))?\s*(?:\|\s*(.*))?$/i.exec(label);
      if (who === undefined) { warnings.push('Start each message with a name, such as Customer: Hello'); continue; }
      items.push({ label: sent ? sent[3] ?? '' : label, who, ...(sent && { photo: sent[2]?.toLowerCase() ?? '', ...(Object.hasOwn(ICONS, sent[1] ?? '') && { icon: sent[1] }) }), mine: /^(me|i|ကျွန်တော်|ကျွန်မ|ငါ)$/i.test(who), ...(love && { love }) });
    }
    many(items.length, 10, 'messages');
    if (more.dark && !more.app) more.app = 'messenger';
    if (!more.app && (more.time || more.status || items.some((i) => i.love))) warnings.push('time:, status: and | :heart: need an app, such as ```chat messenger');
    return done({ title, items, ...more }, !items.length);
  }
  if (type === 'challenge') {
    const found = { items: [] };
    for (const row of rows) {
      const rule = /^(?:[-*+•]|\d{1,2}[.)])(?:\s+(.*))?$/.exec(row);
      if (rule) { if (rule[1]) found.items.push({ label: clean(rule[1]) }); continue; }
      const m = /^(title|tag|note)\s*[:：]\s*(.*)$/i.exec(row);
      const name = m ? m[1].toLowerCase() : 'title';
      const value = clean(m ? m[2] : row);
      if (value) found[name] = found[name] ? `${found[name]} ${value}` : value;
    }
    if (found.tag) found.tag = `#${plain(found.tag).replace(/[#\s]+/g, '')}`;
    if (rows.length && !found.title) warnings.push('Write title: and the name of the challenge.');
    many(found.items.length, 5, 'rules');
    return done(found, !rows.length);
  }
  if (type === 'blank') {
    const found = {};
    for (const row of rows) {
      const m = /^(text|answer|note)\s*[:：]\s*(.*)$/i.exec(row);
      const name = m ? m[1].toLowerCase() : 'text';
      const value = clean(m ? m[2] : row);
      if (value) found[name] = found[name] ? `${found[name]} ${value}` : value;
    }
    if (rows.length && !/_{2,}/.test(found.text ?? '')) warnings.push('Write text: and a sentence with ____ for the empty place.');
    if (!found.text) return done({ items: [] }, !rows.length);
    // The empty place is a highlight that render-start.js draws in its own way.
    const answer = found.answer && plain(found.answer).replaceAll('=', '');
    const bare = found.text.replaceAll('==', '');
    const text = (/_{2,}/.test(bare) ? bare : `${bare} ____`).replace(/_{2,}/g, `==${answer || 'xxxxxx'}==`);
    return done({ text, question: bare.replace(/\s*_{2,}\s*/g, ' … ').trim(), note: found.note, items: answer ? [{ label: answer }] : [], ...(answer && { waits: { 0: 2 } }) });
  }
  if (type === 'spin') {
    let question;
    let right;
    let wait = 0;
    const choices = [];
    for (const row of rows) {
      const pause = /^(?:@wait(?![a-z])\s*[:：=(]?|wait\s*[:：=])\s*(.*?)\s*\)?$/i.exec(row);
      if (pause) {
        const seconds = numberIn(pause[1]);
        if (seconds >= SPIN_WAIT.min && seconds <= SPIN_WAIT.max) wait = Math.round(seconds * 10) / 10;
        else if (pause[1] && seconds !== 0) warnings.push(`The wait before the wheel turns goes from ${SPIN_WAIT.min} to ${SPIN_WAIT.max} seconds, such as wait: 3`);
        continue;
      }
      const item = /^[-*+•](?:\s+(.*))?$/.exec(row);
      if (!item) { const text = clean(row.replace(/^(?:question|title)\s*[:：]\s*/i, '')); if (text) question = question ? `${question} ${text}` : text; continue; }
      const [, mark, text] = /^(?:\[([ xX✓]?)\]\s*)?(.*)$/.exec(item[1] ?? '');
      if (!text) continue;
      if (mark?.trim()) { if (right === undefined) right = choices.length; else warnings.push('Mark only one choice with [x].'); }
      choices.push(clean(text));
    }
    if (rows.length && choices.length < 2) warnings.push('Write at least 2 choices, such as - Tea');
    if (choices.length > 8) warnings.push('At most 8 choices fit on the wheel. The others are left out.');
    choices.length = Math.min(8, choices.length);
    // Without a mark, the words decide, so the video is the same every time.
    if (!(right < choices.length)) right = [...choices.join('')].reduce((sum, ch) => (sum * 31 + ch.codePointAt(0)) % 9973, 7) % Math.max(1, choices.length);
    return done({ question, choices, right, ...(wait && { wait }), ...(choices.length > 1 && { waits: { 0: SPIN_TIME + wait } }) }, !rows.length);
  }
  if (type === 'tier') {
    const tiers = [];
    const items = [];
    for (const row of rows) {
      const m = /^([^:：]{1,16}?)\s*[:：]\s*(.*)$/.exec(row);
      if (!m) { warnings.push(`"${row}" needs a tier, a colon and names, such as S: Tea, Coffee`); continue; }
      const name = plain(clean(m[1]));
      if (!tiers.includes(name)) tiers.push(name);
      for (const text of m[2].split(/\s*[,၊]\s*/)) if (text.trim()) items.push({ label: clean(text), value: name, row: tiers.indexOf(name) });
    }
    many(tiers.length, 6, 'tiers');
    many(items.length, 14, 'names');
    return done({ tiers, items }, !rows.length);
  }
  if (type === 'recap') {
    // "January: Opened the shop | shop" has a photo with the name shop.
    let title;
    const items = loose().flatMap((item) => {
      if (/^title$/i.test(item.label)) { title = item.value || undefined; return []; }
      const [, value, photo] = /^(.*?)(?:\s*\|\s*([^|]*))?$/.exec(item.value);
      return [{ label: item.label, value, ...(photo && { photo: plain(photo).trim().toLowerCase() }) }];
    });
    many(items.length, 12, 'pages');
    return done({ title, items }, !items.length);
  }
  if (type === 'ask') {
    const found = {};
    for (const row of rows) {
      const m = /^(title|question|answer)\s*[:：]\s*(.*)$/i.exec(row);
      const name = m ? m[1].toLowerCase() : 'question';
      const value = clean(m ? m[2] : row);
      if (value) found[name] = found[name] ? `${found[name]} ${value}` : value;
    }
    if (rows.length && !found.question) warnings.push('Write question: and the text.');
    return done({ title: found.title, items: found.question ? [found.question, found.answer].filter(Boolean).map((label) => ({ label })) : [] }, !rows.length);
  }
  if (type === 'comment') {
    const found = {};
    for (const row of rows) {
      const m = /^(name|text|reply|likes)\s*[:：]\s*(.*)$/i.exec(row);
      const name = m ? m[1].toLowerCase() : 'text';
      const value = clean(m ? m[2] : row);
      if (value) found[name] = found[name] ? `${found[name]} ${value}` : value;
    }
    if (rows.length && !found.text) warnings.push('Write text: and the comment.');
    return done({ name: found.name && plain(found.name), likes: found.likes, items: found.text ? [found.text, found.reply].filter(Boolean).map((label) => ({ label })) : [] }, !rows.length);
  }
  if (type === 'phrases') {
    // "repeat: 3" is a pause after each phrase, to say it aloud.
    const at = rows.findIndex((row) => /^repeat\s*[:：]\s*[\d\u1040-\u1049.]+\s*(s|sec|seconds?)?$/i.test(row));
    const asked = at < 0 ? 0 : numberIn(rows.splice(at, 1)[0].split(/[:：]/)[1]);
    if (asked && (asked < REPEAT.min || asked > REPEAT.max)) warnings.push(`The time to repeat goes from ${REPEAT.min} to ${REPEAT.max} seconds, such as repeat: 3`);
    const items = loose();
    many(items.length, 6, 'phrases');
    return done({ items, ...(asked && { repeat: Math.min(REPEAT.max, Math.max(REPEAT.min, asked)) }) }, !items.length);
  }
  if (type === 'word' || type === 'mistake') {
    const names = type === 'word' ? ['word', 'say', 'type', 'meaning', 'example', 'note', 'icon'] : ['wrong', 'right', 'why'];
    const found = {};
    for (const row of rows) {
      const m = /^([a-z]+)\s*[:：]\s*(.*)$/i.exec(row);
      const name = m && names.includes(m[1].toLowerCase()) ? m[1].toLowerCase() : null;
      const value = clean(name ? m[2] : row);
      if (value) found[name ?? names[0]] = found[name ?? names[0]] ? `${found[name ?? names[0]]} ${value}` : value;
    }
    if (found.icon) {
      const icon = found.icon.replaceAll(':', '').trim().toLowerCase();
      if (Object.hasOwn(ICONS, icon)) found.icon = icon;
      else { warnings.push(`No icon is called ":${icon}:". See Icons in the format guide.`); delete found.icon; }
    }
    for (const name of names.slice(0, type === 'word' ? 1 : 2)) if (rows.length && !found[name]) warnings.push(`Write ${name}: and the text.`);
    // Each part is a step. `value` belongs to the same step.
    const parts = type === 'word' ? ['word', 'meaning', 'example'] : names;
    const items = parts.filter((part) => found[part]).map((part) => ({ part, label: found[part], value: (part === 'example' && found.note) || '' }));
    return done({ items, say: found.say, kind: found.type, icon: found.icon }, !rows.length);
  }
  if (type === 'poll' || type === 'quiz') {
    const found = { items: [] };
    for (const row of rows) {
      const item = /^(?:[-*+•]|[A-Fa-f][.)])(?:\s+(.*))?$/.exec(row);
      const m = !item && /^(question|note|answer|time)\s*[:：]\s*(.*)$/i.exec(row);
      if (item) {
        const [, mark, text] = /^(?:\[([ xX✓]?)\]\s*)?(.*)$/.exec(item[1] ?? '');
        if (!text) continue; // still being written
        const pair = type === 'poll' && PAIR.exec(text);
        if (mark?.trim()) { if (found.right === undefined) found.right = found.items.length; else warnings.push('Mark only one right answer with [x].'); }
        found.items.push(pair && pair[1] && Number.isFinite(numberIn(pair[2])) ? { label: clean(pair[1]), value: clean(pair[2]) } : { label: clean(text), value: '' });
      } else {
        const name = m ? m[1].toLowerCase() : 'question';
        const value = clean(m ? m[2] : row);
        if (value) found[name] = found[name] ? `${found[name]} ${value}` : value;
      }
    }
    if (rows.length && !found.question) warnings.push('Write question: and the text.');
    if (rows.length && found.items.length < 2) warnings.push('Write at least 2 answers, such as - Coffee');
    if (found.items.length > 4) warnings.push('At most 4 answers fit in a scene. The others are left out.');
    found.items = found.items.slice(0, 4);
    if (type === 'poll') { delete found.right; delete found.time; delete found.answer; return done(found, !rows.length); }
    const asked = found.time === undefined ? QUIZ_TIME.usual : numberIn(found.time);
    found.time = asked >= QUIZ_TIME.min && asked <= QUIZ_TIME.max ? asked : QUIZ_TIME.usual;
    if (asked !== found.time) warnings.push(`The time to think goes from ${QUIZ_TIME.min} to ${QUIZ_TIME.max} seconds, such as time: 5`);
    if (!(found.right < found.items.length)) { delete found.right; if (found.items.length > 1) warnings.push('Mark the right answer with [x], such as - [x] Yangon'); }
    // The answer is one step more, after a pause to think.
    else found.waits = { [found.items.length]: found.time };
    return done(found, !rows.length);
  }

  // The others are in FIELDS. A line without a name is the main text.
  const names = FIELDS[type];
  const found = {};
  for (const row of rows) {
    const point = type === 'product' && /^[-*+•](?:\s+(.*))?$/.exec(row);
    if (point) { if (point[1]) (found.points ??= []).push(clean(point[1])); continue; }
    // "icon: laptop", "icon: :laptop:" and "photo: :laptop:" are all an icon.
    const icon = (type === 'product' || type === 'slider') && (/^icon\s*[:：]\s*:?([a-z0-9-]+):?\s*$/i.exec(row) ?? /^photo\s*[:：]\s*:([a-z0-9-]+):\s*$/i.exec(row));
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
  if (type === 'slider') {
    found.icon ??= 'heart';
    const n = found.value === undefined ? 80 : numberIn(found.value);
    if (!(n >= 0 && n <= 100)) warnings.push('The value goes from 0 to 100, such as value: 80');
    found.value = n >= 0 && n <= 100 ? n : 80;
  }
  if (type === 'follow' && found.icons) {
    const asked = plain(found.icons).toLowerCase().split(/[\s,]+/).filter(Boolean);
    const wrong = asked.filter((name) => !Object.hasOwn(FOLLOW_ICONS, name));
    if (wrong.length) warnings.push(`No follow icon is called "${wrong[0]}". Use ${Object.keys(FOLLOW_ICONS).join(', ')}.`);
    found.icons = [...new Set(asked.filter((name) => !wrong.includes(name)))];
    if (!found.icons.length) delete found.icons;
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
export const businessSteps = (v) => (v.type === 'spin' ? Math.min(1, v.choices.length) : BUSINESS.includes(v.type) ? (v.items ?? v.sides ?? []).length + (v.type === 'quiz' && v.right !== undefined ? 1 : 0) : 0);
export function businessTexts(v) {
  if (FOOTBALL_BLOCKS.includes(v.type)) return footballTexts(v);
  if (v.type === 'spin') return v.choices.slice(v.right, v.right + 1);
  if (v.type === 'challenge') return v.items.map((i) => i.label);
  if (v.sides) return v.sides.map((s) => [s.name, s.price, ...s.items].filter(Boolean).join('၊ '));
  if (v.type === 'quiz' && v.right !== undefined) return [...v.items.map((i) => i.label), [v.items[v.right].label, v.answer].filter(Boolean).join('။ ')];
  if (v.type === 'poll') return v.items.map((i) => i.label);
  if (v.type === 'testimonial') return [v.quote].filter(Boolean);
  if (v.type === 'cta') return [v.title, v.button, v.note].filter(Boolean);
  if (v.type === 'slider') return [v.question, v.note].filter(Boolean);
  if (v.type === 'follow') return [v.title, v.note].filter(Boolean);
  if (v.type === 'announce') return [v.title, v.text, v.date, v.time, v.place].filter(Boolean);
  if (v.type === 'event') return [v.title, v.date, v.time, v.place].filter(Boolean);
  if (v.type === 'product') return [v.name, v.text, v.now, ...(v.points ?? [])].filter(Boolean);
  if (v.type === 'offer') return [v.title, v.now, v.until, v.note].filter(Boolean);
  return v.items.map((i) => (i.value ? `${i.label}၊ ${i.value}` : i.label));
}

// The first scene with several openings, or null: { index, count }.
export function openingsOf(scenes) {
  const index = scenes.findIndex((s) => s.visual.versions);
  return index < 0 ? null : { index, count: scenes[index].visual.versions.length };
}
// The scenes with opening number `k` (from 0) in place.
export function useOpening(scenes, k) {
  const { index, count } = openingsOf(scenes) ?? {};
  if (!count) return scenes;
  return scenes.map((s, i) => (i === index ? { ...s, visual: { ...s.visual, items: s.visual.versions[Math.min(k, count - 1)] } } : s));
}
