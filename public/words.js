// Pronunciation: what the automatic voice says instead of what is written.
// Entries are { word, say }. Captions and on-screen text never change.

const BURMESE = /[\u1000-\u109f]/;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// `burmese`: the voice can read Burmese spellings. `builtin`: the abbreviation
// list, used for anything the user's own `words` do not cover.
export function respell(text, words, burmese, builtin = []) {
  const own = new Map();
  for (const { word, say } of words) {
    const w = word.trim();
    // An English-only voice cannot read a Burmese spelling.
    if (w && say.trim() && (burmese || !BURMESE.test(say))) own.set(w.toLowerCase(), say.trim());
  }
  const extra = new Map(builtin.filter((b) => !own.has(b.word.toLowerCase())).map((b) => [b.word.toLowerCase(), b]));
  if (!own.size && !extra.size) return text;
  // Longest first, so "Redis Cache" wins over "Cache". Latin words must match
  // whole ("API" is not in "RAPID"), but Burmese may follow without a space.
  // Built-in ones also match a plural or a version: "APIs", "HTML5".
  const all = [...own.keys(), ...extra.keys()].sort((a, b) => b.length - a.length)
    .map((w) => (/^[a-z0-9_]/.test(w) ? '(?<![a-z0-9_])' : '') + escape(w)
      + (extra.has(w) ? '(?:s(?![a-z0-9_])|(?![a-z_]))' : /[a-z0-9_]$/.test(w) ? '(?![a-z0-9_])' : ''));
  return text.replace(new RegExp(all.join('|'), 'gi'), (m, at) => {
    const key = m.toLowerCase();
    if (own.has(key)) return own.get(key);
    const entry = extra.get(key) ?? extra.get(key.slice(0, -1));
    if (entry.exact && !m.startsWith(entry.word)) return m;
    return entry.say + (/\d/.test(text[at + m.length] ?? '') ? ' ' : '');
  });
}
