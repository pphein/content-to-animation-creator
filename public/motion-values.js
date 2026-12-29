// The values inside the moving drawings: "calculator: 7 - 4", "api: POST 201",
// "battery: 80%". VALUES reads the text after the colon. The drawings use the result.
import { clubFor, pairOf } from './football-clubs.js';
import { WORDS } from './motion-words.js';

const split = (text) => text.split(',').map((s) => s.trim()).filter(Boolean);
const some = (list) => (list.length && list.every((x) => x !== null && x !== undefined) ? list : null);
const between = (n, min, max) => n >= min && n <= max;

// ---- numbers ----

// "1.2K" as { n: 1200, unit: 1000, suffix: 'K', digits: 1, commas: false }
const UNIT = { K: 1e3, M: 1e6, B: 1e9 };
function amount(text) {
  const m = /^\+?(\d[\d,]*)(\.\d+)?\s*([KMB])?$/i.exec(text.trim());
  if (!m) return null;
  const suffix = m[3] ?? '';
  const unit = UNIT[suffix.toUpperCase()] ?? 1;
  return { n: +`${m[1].replace(/,/g, '')}${m[2] ?? ''}` * unit, unit, suffix, digits: m[2] ? m[2].length - 1 : 0, commas: m[1].includes(',') };
}
// "500" counts from 0 (or `start`), "100 to 500" from 100.
function range(text, start = 0) {
  const parts = text.split(/\s*(?:->|→|\bto\b|–)\s*/i).map(amount);
  if (parts.length > 2 || !some(parts)) return null;
  const last = parts.at(-1);
  return { ...last, from: parts.length > 1 ? parts[0].n : Math.min(start, last.n), to: last.n };
}
export function counted(v, t, seconds = 2.2) {
  const p = Math.min(1, Math.max(0, t / seconds));
  const n = (v.from + (v.to - v.from) * p * (2 - p)) / v.unit;
  const text = n.toFixed(v.digits);
  return (v.commas ? text.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : text) + v.suffix;
}
const percent = (text) => { const m = /^(\d{1,3}(?:\.\d+)?)\s*%$/.exec(text.trim()); return m && +m[1] <= 100 ? +m[1] : null; };
const percents = (text) => some(text.split(/\s*(?:->|→|\bto\b|–)\s*/i).map(percent));
const whole = (text, min, max) => (/^\d+$/.test(text) && between(+text, min, max) ? +text : null);
// "Tea 60%, Coffee 40" as names with numbers
const named = (text) => some(split(text).map((x) => { const m = /^(.*?\S)\s*:?\s+(\d[\d.]*)\s*%?$/.exec(x); return m && { name: m[1], value: +m[2], text: x.slice(x.lastIndexOf(m[2])) }; }));

// ---- sums ----

const OPS = { '+': '+', '-': '−', '−': '−', '–': '−', '*': '×', x: '×', X: '×', '×': '×', '/': '÷', '÷': '÷' };
const written = (n) => String(+n.toFixed(6)).replace('-', '−');
// "7 + 5 * 2" with its result. × and ÷ go before + and −.
export function sumOf(text) {
  const line = text.replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/\s*=\s*[-−]?[\d.]*\s*$/, '').trim();
  const parts = line.split(/\s*([-+−–*/x×÷])\s*/i);
  if (parts.length < 3 || parts.length > 11 || !parts.every((x, i) => (i % 2 ? OPS[x] : /^\d{1,9}(\.\d{1,4})?$/.test(x)))) return null;
  const tokens = parts.map((x, i) => (i % 2 ? OPS[x] : x));
  const terms = [+tokens[0]];
  for (let i = 1; i < tokens.length; i += 2) {
    const n = +tokens[i + 1];
    if (tokens[i] === '×') terms.push(terms.pop() * n);
    else if (tokens[i] === '÷') terms.push(terms.pop() / n);
    else terms.push(tokens[i] === '+' ? n : -n);
  }
  const result = terms.reduce((a, b) => a + b);
  const answer = Number.isFinite(result) ? written(result) : 'Error';
  // Each key that is pressed, and what the screen shows after it.
  const keys = [];
  let shown = '';
  tokens.forEach((x, i) => { if (i) shown += ' '; for (const key of x) { shown += key; keys.push([key, shown]); } });
  keys.push(['=', answer]);
  return { text: tokens.join(' '), answer, keys };
}
const inWords = (make) => (text) => { const s = sumOf(text); return s && { words: make(s) }; };

// ---- requests ----

export const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS', 'TRACE', 'CONNECT'];
export const STATUS = {
  100: 'Continue', 101: 'Switching Protocols', 102: 'Processing', 103: 'Early Hints',
  200: 'OK', 201: 'Created', 202: 'Accepted', 203: 'Non-Authoritative', 204: 'No Content', 205: 'Reset Content', 206: 'Partial Content', 207: 'Multi-Status', 208: 'Already Reported', 226: 'IM Used',
  300: 'Multiple Choices', 301: 'Moved Permanently', 302: 'Found', 303: 'See Other', 304: 'Not Modified', 305: 'Use Proxy', 307: 'Temporary Redirect', 308: 'Permanent Redirect',
  400: 'Bad Request', 401: 'Unauthorized', 402: 'Payment Required', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 406: 'Not Acceptable', 407: 'Proxy Auth Required', 408: 'Request Timeout', 409: 'Conflict', 410: 'Gone', 411: 'Length Required',
  412: 'Precondition Failed', 413: 'Content Too Large', 414: 'URI Too Long', 415: 'Unsupported Media Type', 416: 'Range Not Satisfiable', 417: 'Expectation Failed', 418: "I'm a teapot", 421: 'Misdirected Request', 422: 'Unprocessable Content', 423: 'Locked', 424: 'Failed Dependency',
  425: 'Too Early', 426: 'Upgrade Required', 428: 'Precondition Required', 429: 'Too Many Requests', 431: 'Headers Too Large', 451: 'Unavailable (Legal)',
  500: 'Internal Server Error', 501: 'Not Implemented', 502: 'Bad Gateway', 503: 'Service Unavailable', 504: 'Gateway Timeout', 505: 'Version Not Supported', 506: 'Variant Negotiates', 507: 'Insufficient Storage', 508: 'Loop Detected', 510: 'Not Extended', 511: 'Network Auth Required',
};
// "POST /users 201" in any order. Without a status it is the usual one of the method.
function call(text) {
  const out = { method: '', path: '', status: 0 };
  for (const x of text.split(/\s+/)) {
    if (!out.method && METHODS.includes(x.toUpperCase()) && (x === x.toUpperCase() || /\d{3}/.test(text))) out.method = x.toUpperCase();
    else if (!out.status && /^[1-5]\d\d$/.test(x)) out.status = +x;
    else if (!out.path && /^\/\S*$/.test(x)) out.path = x;
    else return null;
  }
  if (!out.method && !out.status) return null;
  return { ...out, method: out.method || 'GET', status: out.status || ({ POST: 201, DELETE: 204 }[out.method] ?? 200) };
}

// ---- the drawings ----

// Some short things with commas between them.
const things = (min, max, longest = 16) => (text) => { const list = split(text); return between(list.length, min, max) && list.every((x) => x.length <= longest) ? { list } : null; };
const count = (start) => (text) => { const v = range(text, start); return v && { count: v }; };
const two = (text) => {
  const list = named(text);
  if (list?.length !== 2) return null;
  const all = list[0].value + list[1].value;
  const share = /%/.test(text) || !all ? (x) => Math.min(100, x) : (x) => Math.round((x / all) * 100);
  return { list: list.map((x) => ({ name: x.name, share: share(x.value) })) };
};
const number = (min, max) => (text) => { const n = whole(text, min, max); return n === null ? null : { words: [String(n)] }; };
const price = /^[^\d\s]{0,3}\s?\d[\d,.]*\s?[A-Za-z\u1000-\u109f$€£¥]{0,6}$/;

// `note` and `examples` are for the form. `read` answers null when the text is only a
// label. In its answer, `words` replace the ones of WORDS and `lasts` is how many
// seconds it takes to see everything.
const sum = { note: 'A sum with + − × ÷. The answer is worked out.', examples: ['7 - 4', '12 × 3', '20 ÷ 4 + 1'] };
const studying = { ...sum, read: inWords((s) => [`${s.text} =`, s.answer]) };
// A club, for the colors of a shirt, and a number with it: "Arsenal 7", "7" or "Arsenal".
const shirt = (numbers = true) => ({
  note: numbers ? 'A club for the colors of the shirt, a number, or both.' : 'A club, for the colors.', examples: numbers ? ['Arsenal 7', '9', 'Real Madrid', '11 Liverpool'] : ['Liverpool', 'Man City', 'Barcelona'],
  read(text) {
    const m = numbers ? /^(?:(\d{1,2})\s+)?(.*?)(?:\s+#?(\d{1,2}))?$/.exec(text) : [text, undefined, text];
    if (numbers && /^#?\d{1,2}$/.test(text)) return { words: [text.replace('#', '')] };
    const id = m && clubFor(m[2]);
    const n = m?.[1] ?? m?.[3];
    return id ? { kit: id, ...(n && { words: [n] }) } : null;
  },
});
const shirts = shirt(false);
export const VALUES = {
  calculator: {
    note: 'Any sum with + - * / and decimals. The result is worked out. Put a comma before the next sum.', examples: ['7 + 4', '7 - 4', '12.5 * 3', '100 / 8 + 2', '7 + 4, 7 - 4, 7 * 4'],
    read(text) {
      const list = some(split(text.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')).map(sumOf));
      if (!list || list.length > 6) return null;
      const sums = list.map((s) => ({ keys: s.keys, step: Math.min(0.7, 5 / s.keys.length) }));
      const each = Math.max(...sums.map((s) => 0.42 + s.keys.length * s.step + 1.6));
      return { sums, each, lasts: each * sums.length };
    },
  },
  teacher: { ...sum, read: inWords((s) => [s.text, `= ${s.answer}`]) }, studyinglaptop: studying, studyingcomputer: studying, studyingtablet: studying, studyingphone: studying,
  api: {
    note: 'A method, a path if you like, and a status. Put a comma before the next request.', examples: ['POST 201', 'GET /users 200', 'DELETE /users/5 404', 'PUT 500', 'GET 200, POST 201, PATCH 422, GET 503'],
    read(text) { const calls = some(split(text).map(call)); return calls && calls.length < 11 ? { calls, lasts: calls.length * 3.4 } : null; },
  },
  queue: { note: 'Two or more things. The first one leaves first.', examples: ['5, 8, 13, 21, 34', 'A, B, C, D, E'], read: things(2, 20, 6) },
  stack: { note: 'Two to four things, from the bottom to the top.', examples: ['10, 20, 30, 40', 'main, login, query'], read: things(2, 4, 10) },
  channel: { note: 'Two or more values that go through.', examples: ['3, 6, 9', 'a, b, c'], read: things(2, 20, 4) },
  sorting: { note: 'Three to eight numbers. They are sorted from small to large.', examples: ['9, 4, 7, 1', '30, 10, 50, 20, 40'], read(text) { const list = some(split(text).map((x) => (/^\d{1,5}(\.\d+)?$/.test(x) ? +x : null))); return list && between(list.length, 3, 8) ? { list } : null; } },
  search: {
    note: 'The number to find, “in”, and up to nine numbers.', examples: ['17', '6 in 1, 3, 6, 9, 12', '7 in 2, 4, 6, 8'],
    read(text) {
      const m = /^(\d{1,4})\s*(?:\?|(?:\?\s*)?in\s+([\d,\s]+))?$/i.exec(text);
      const list = m && (m[2] ? some(split(m[2]).map((x) => whole(x, 0, 9999))) : [2, 5, 8, 11, 14, 17, 20]);
      if (!list || !between(list.length, 2, 9)) return null;
      list.sort((a, b) => a - b);
      const steps = [];
      for (let lo = 0, hi = list.length - 1; lo <= hi;) { const mid = (lo + hi) >> 1; steps.push([lo, hi, mid]); if (list[mid] === +m[1]) break; if (list[mid] < +m[1]) lo = mid + 1; else hi = mid - 1; }
      return { find: +m[1], list, steps };
    },
  },
  hash: { note: 'One or more keys. Each one always goes to the same place.', examples: ['Su, Aung, Mya', 'user:1, user:2'], read(text) { const v = things(2, 10, 12)(text); return v && { ...v, places: v.list.map((k) => [...k].reduce((h, x) => (h * 31 + x.codePointAt(0)) % 9973, 7) % 4), lasts: v.list.length * 1.8 }; } },
  loop: {
    note: 'From one number to another, and “by” for the step.', examples: ['1 to 5', '10 to 0', '0 to 100 by 25', 'n = 1 to 3'],
    read(text) {
      const m = /^(?:([a-z]\w{0,5})\s*=\s*)?(\d{1,4})\s*(?:to|\.\.|->|→|–)\s*(\d{1,4})(?:\s*(?:by|step)\s*(\d{1,4}))?$/i.exec(text);
      if (!m) return null;
      const [a, b, by] = [+m[2], +m[3], +(m[4] ?? 1)];
      const n = by ? Math.floor(Math.abs(b - a) / by) + 1 : 0;
      return between(n, 2, 100) ? { name: m[1] ?? 'i', list: Array.from({ length: n }, (_, i) => a + (b < a ? -1 : 1) * by * i), lasts: Math.min(14, n * 1.2) } : null;
    },
  },
  binary: { note: 'A number up to 65535, or 0s and 1s.', examples: ['13', '255', '101010'], read(text) { const n = /^[01]{3,16}$/.test(text) ? parseInt(text, 2) : whole(text, 0, 65535); return n === null ? null : { number: n, bits: /^[01]{3,16}$/.test(text) ? text : n.toString(2) }; } },
  clock: { note: 'A time.', examples: ['9:30', '6:15 pm', '23:45'], read(text) { const m = /^(\d{1,2})[:.](\d{2})\s*(am|pm)?$/i.exec(text); return m && +m[1] < 25 && +m[2] < 60 ? { hour: +m[1], minute: +m[2], text } : null; } },
  chart: {
    note: 'Two to eight numbers. A name can go in front of each one.', examples: ['10, 25, 40, 80', 'Jan 12, Feb 18, Mar 9, Apr 30', '80%, 60%, 20%'],
    read(text) { const bars = some(split(text).map((x) => { const m = /^(?:(.*?\S)\s*:?\s+)?(\d+(?:\.\d+)?)\s*(%|K|M)?$/i.exec(x); return m && { name: m[1] ?? '', value: +m[2] * (UNIT[m[3]?.toUpperCase()] ?? 1), text: m[2] + (m[3] ?? '') }; })); return bars && between(bars.length, 2, 8) ? { bars } : null; },
  },
  stocks: { note: 'Three to nine prices. Each candle goes from one to the next.', examples: ['10, 14, 12, 18, 16, 25', '90, 80, 85, 60, 40'], read(text) { const list = some(split(text).map((x) => (/^\d+(\.\d+)?$/.test(x) ? +x : null))); return list && between(list.length, 3, 9) ? { list } : null; } },
  funnel: { note: 'Three numbers or words, from the top to the bottom.', examples: ['1000, 200, 50', 'Views, Chats, Orders'], read: things(3, 3, 14) },
  dashboard: { note: 'Up to three numbers.', examples: ['1.2K, 85%, $300', '24, 7, 99%'], read(text) { const v = things(2, 3, 7)(text); return v?.list.some((x) => /\d/.test(x)) ? v : null; } },
  kpi: { note: 'How much of the goal is reached.', examples: ['75%', '30%', '100%'], read(text) { const n = percent(text); return n === null ? null : { percent: n }; } },
  battery: { note: 'How full it gets, or from one to the other.', examples: ['80%', '20% to 65%', '90% to 5%'], read(text) { const p = percents(text); return p && p.length < 3 ? { from: p.length > 1 ? p[0] : 0, to: p.at(-1) } : null; } },
  errorbudget: { note: 'How much is left at the end.', examples: ['40%', '5%'], read(text) { const n = percent(text); return n === null ? null : { left: n }; } },
  slo: { note: 'The goal.', examples: ['99.5%', '99.99%'], read(text) { const n = percent(text.replace(/^goal\s+/i, '')); return n === null ? null : { words: [`goal ${n}%`] }; } },
  canary: { note: 'How many users get the new version, step by step.', examples: ['5%, 25%, 100%', '1%, 10%, 50%, 100%'], read(text) { const shares = some(split(text).map(percent)); return shares && shares.length < 7 ? { shares, lasts: 1.6 * shares.length + 2.2 } : null; } },
  scaling: { note: 'Servers, from the fewest to the most, up to 6.', examples: ['1 to 6', '2 to 4'], read(text) { const v = range(text); return v && v.from >= 1 && v.to <= 6 && v.from < v.to ? { from: v.from, to: v.to } : null; } },
  gitops: { note: 'The version that runs first.', examples: ['v5', 'v12'], read(text) { const m = /^v(\d{1,3})$/i.exec(text); return m && { version: +m[1] }; } },
  rollback: { note: 'The new version, “to”, and the one that comes back.', examples: ['v3 to v2', '2.1 to 2.0'], read(text) { const m = /^(v?\d[\w.]{0,6})\s*(?:to|->|→)\s*(v?\d[\w.]{0,6})$/i.exec(text); return m && { words: [m[2], m[1]] }; } },
  dns: { note: 'A name and its IP address.', examples: ['example.com 192.0.2.10', 'my-shop.com 198.51.100.7'], read(text) { const m = /^([a-z0-9-]+(?:\.[a-z0-9-]+)+)\s+(\d{1,3}(?:\.\d{1,3}){3})$/i.exec(text); return m && { words: [m[1], '', m[2]] }; } },
  terminal: { note: 'A command after $.', examples: ['$ git push', '$ docker compose up', '$ go run main.go'], read(text) { const m = /^\$\s*(.{1,40})$/.exec(text); return m && { words: [m[1]] }; } },
  like: { note: 'The number it counts up to, or from one to the other.', examples: ['500', '100 to 5000', '1.2K', '12,500'], read: count(0) },
  live: { note: 'How many people watch.', examples: ['350', '1.5K'], read: count(0) },
  followers: { note: 'How many new followers.', examples: ['1000', '10K', '900 to 1000'], read: count(0) },
  bell: { note: 'How many notifications.', examples: ['5', '99'], read(text) { const v = range(text); return v && v.to < 1000 ? { count: v } : null; } },
  poll: { note: 'Two answers with their votes or percent.', examples: ['Tea 60, Coffee 40', 'Yes 81%, No 19%'], read: two },
  abtest: { note: 'Two versions with their results. The higher one wins.', examples: ['A 80, B 20', 'Red 35%, Blue 65%'], read: two },
  trending: { note: 'Three topics. The first one climbs to the top.', examples: ['AI, Go, PHP', 'Thingyan, Travel, Food'], read: things(3, 3, 14) },
  clapper: { note: 'The scene, then the take.', examples: ['3, 5', 'scene 12 take 1'], read(text) { const m = /^(?:scene\s*)?(\d{1,3})\s*(?:,|\s)\s*(?:take\s*)?(\d{1,3})$/i.exec(text); return m && { scene: +m[1], take: +m[2] }; } },
  counting: { note: 'A number up to 10.', examples: ['3', '10'], read(text) { const n = whole(text, 1, 10); return n === null ? null : { to: n, lasts: n * 1.3 + 2.2 }; } },
  countdown: { note: 'A number up to 60, and a word for the end.', examples: ['5', '10', '5, START'], read(text) { const m = /^(\d{1,2})(?:\s*,\s*(.{1,14}))?$/.exec(text); return m && between(+m[1], 1, 60) ? { from: +m[1], end: m[2] ?? '', lasts: +m[1] + 1 } : null; } },
  elevator: { note: 'From one floor to another.', examples: ['1 to 12', '8 to 1'], read(text) { const v = /to|->|→/.test(text) ? range(text) : null; return v && v.to < 200 && v.from < 200 && v.from !== v.to ? { from: v.from, to: v.to } : null; } },
  review: { note: 'Stars, from 0 to 5. Halves are fine.', examples: ['4', '3.5', '1'], read(text) { const m = /^([0-5](?:\.5)?)(?:\s*(?:stars?|\/\s*5))?$/i.exec(text); return m && +m[1] <= 5 ? { stars: +m[1] } : null; } },
  checklist: { note: 'Two to four tasks.', examples: ['Plan, Code, Test, Ship', 'Passport, Ticket, Phone'], read: things(2, 4) },
  test: { note: 'Two to four tests. The third one fails first and is fixed.', examples: ['Login, Signup, Pay, Logout', 'Unit, API, UI'], read: things(2, 4) },
  calendar: { note: 'How many days are ticked, up to 12, and a month if you like.', examples: ['5', 'Dec 7', '12'], read(text) { const m = /^(?:([^\d,]{2,10}?)\s+)?(\d{1,2})(?:\s*days?)?$/i.exec(text); return m && between(+m[2], 1, 12) ? { days: +m[2], month: m[1] ?? '' } : null; } },
  heartbeat: { note: 'Beats in a minute, from 30 to 200.', examples: ['72 bpm', '150 bpm'], read(text) { const n = whole(text.replace(/\s*bpm$/i, ''), 30, 200); return n === null ? null : { bpm: n }; } },
  weighing: { note: 'A weight.', examples: ['65 kg', '140 lb'], read(text) { const m = /^(\d{1,3}(?:\.\d)?)\s*(kg|lbs?|ပေါင်|ကီလို)$/i.exec(text); return m && { weight: +m[1] / (/kg|ကီလို/i.test(m[2]) ? 120 : 265), text }; } },
  traffic: { note: 'One light that stays on: red, yellow or green.', examples: ['red', 'yellow', 'green'], read(text) { const i = ['red', 'yellow', 'green'].indexOf(text.toLowerCase()); return i < 0 ? null : { light: i }; } },
  birthday: { note: 'How many candles, up to 10.', examples: ['1', '5', '10'], read(text) { const n = whole(text, 1, 10); return n === null ? null : { candles: n }; } },
  coupon: { note: 'What it is worth.', examples: ['30% OFF', '50%', '5,000 Ks'], read(text) { const m = /^(\d{1,3}\s?%)(?:\s+(\S.{0,9}))?$/.exec(text) ?? (price.test(text) && /\D/.test(text) ? /^(\S*?\s?[\d,.]+)\s?(.*)$/.exec(text) : null); return m && { words: [m[1], m[2] || 'OFF'] }; } },
  discount: {
    note: 'The old price, “to”, and the new price or percent.', examples: ['$90 to $45', '40,000 to 30,000', '$20 to -30%'],
    read(text) { const p = text.split(/\s*(?:->|→|\bto\b)\s*/i); return p.length === 2 && price.test(p[0]) && (price.test(p[1]) || /^[-−]\d{1,3}\s?%$/.test(p[1])) ? { words: p } : null; },
  },
  footballer: shirt(), goalkeeper: shirt(), footballshirt: shirt(), footballfan: shirts, shootingball: shirts, dribbling: shirts, passingball: shirts, headingball: shirts, overheadkick: shirts, savinggoal: shirts, takingpenalty: shirts, takingfreekick: shirts,
  tackling: shirts, throwingin: shirts, jugglingball: shirts, celebratinggoal: shirts, liftingtrophy: shirts, wavingscarf: shirts,
  club: { note: 'The letters on the badge, 2 to 4. Add a color in brackets.', examples: ['YGN', 'MDY', 'FC'], read: (text) => (/^[A-Z][A-Z0-9]{1,3}$/.test(text) ? { words: [text] } : null) },
  scoreboard: { note: 'Two teams and the score.', examples: ['Arsenal 2 - 1 Chelsea', 'Real Madrid 3-3 Barcelona', 'Yangon 1 - 0 Mandalay'], read(text) { const m = pairOf(text); return m?.score ? { ...m, lasts: 5 } : null; } },
  formation: { note: 'How the players stand, without the goalkeeper. The numbers make 10.', examples: ['4-4-2', '3-5-2', '4-2-3-1'], read(text) { const rows = text.split(/\s*[-–]\s*/).map(Number); return /^\d(\s*[-–]\s*\d){1,4}$/.test(text) && rows.every((n) => n > 0) && rows.reduce((a, b) => a + b, 0) === 10 ? { rows } : null; } },
  possession: { note: 'The share of the first team.', examples: ['55%', '70%'], read(text) { const n = percent(text); return n === null ? null : { percent: n }; } },
  matchclock: { note: 'The minute, also with added time.', examples: ["45'", "90+4'", "67'"], read: (text) => (/^\d{1,3}(\+\d{1,2})?['’]$/.test(text) ? { words: [text.replace('’', "'")] } : null) },
  invoice: { note: 'The total.', examples: ['$ 120', '30,000 Ks'], read: (text) => (price.test(text) && !/^\d{1,2}$/.test(text) ? { words: [text] } : null) },
  gaming: { note: 'Points for each hit.', examples: ['+50', '+1000'], read: (text) => (/^\+\d{1,5}$/.test(text) ? { words: [text] } : null) },
  athlete: { note: 'The number on the shirt.', examples: ['10', '99'], read: number(0, 99) }, trophy: { note: 'The place.', examples: ['1', '2'], read: number(1, 99) }, medal: { note: 'The place.', examples: ['2', '3'], read: number(1, 99) },
};

// The value in a text, or null. Drawings with words inside also take a list of them.
export function readValue(drawing, text = '') {
  const said = text.replace(/\*\*|==/g, '').trim();
  if (!said) return null;
  const { words, lasts, ...values } = (Object.hasOwn(VALUES, drawing) && VALUES[drawing].read(said)) || {};
  if (words || Object.keys(values).length) return { ...(words && { words }), ...(lasts && { lasts }), ...(Object.keys(values).length && { values }) };
  const usual = Object.hasOwn(WORDS, drawing) ? WORDS[drawing] : [];
  const list = said.split(',').map((x) => x.trim());
  return usual.length > 1 && list.length > 1 && list.length <= usual.length && list.every((x) => x.length <= 16) && list.some(Boolean) ? { words: list } : null;
}
// A request for each row of the form: [method, status, path]
export const callsIn = (text) => (VALUES.api.read(text)?.calls ?? [call('GET 200')]).map((x) => [x.method, String(x.status), x.path]);
export const callsText = (rows) => rows.map(([method, status, path]) => [method, path && `/${path.replace(/[\s,"“”]/g, '').replace(/^\/+/, '')}`, status].filter(Boolean).join(' ')).join(', ');
