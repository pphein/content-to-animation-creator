// Your own words in the drawings for English lessons: "flashcard: orange, cat" or
// "tenses: past perfect write". This file reads them, motion-english.js draws them.
import { COLORS } from './markup.js';
import { signFor } from './motion-signs.js';
import { meantThing, pictureFor } from './motion-things.js';

const LATIN = /[a-z]/i;
const BURMESE = /[\u1000-\u109f]/;
const split = (text, by = ',') => text.split(by).map((s) => s.trim()).filter(Boolean);
const some = (list) => (list.length && list.every(Boolean) ? list : null);

// ---- verbs ----

const IRREGULAR = new Map(`be was been|become became become|begin began begun|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|dig dug dug|do did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lead led led|leave left left|lend lent lent|let let let|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|put put put|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|sell sold sold|send sent sent|set set set|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|shut shut shut|sing sang sung|sit sat sat|sleep slept slept|speak spoke spoken|spend spent spent|stand stood stood|steal stole stolen|swim swam swum|take took taken|teach taught taught|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written`.split('|').map((l) => { const [base, past, done] = l.split(' '); return [base, [past, done]]; }));
// The last letter is doubled when a short verb ends like "stop", and in these.
const doubled = (v) => (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v) || ['begin', 'forget', 'prefer', 'admit', 'control', 'travel'].includes(v) ? v + v.at(-1) : v);
export function verbForms(phrase) {
  const [verb, ...rest] = phrase.toLowerCase().split(/\s+/);
  const add = (word) => [word, ...rest].join(' ');
  const regular = /e$/.test(verb) ? `${verb}d` : /[^aeiou]y$/.test(verb) ? `${verb.slice(0, -1)}ied` : `${doubled(verb)}ed`;
  const [past, done] = IRREGULAR.get(verb) ?? [regular, regular];
  const ing = /ie$/.test(verb) ? `${verb.slice(0, -2)}ying` : /[^eoy]e$/.test(verb) && verb !== 'be' ? `${verb.slice(0, -1)}ing` : `${doubled(verb)}ing`;
  return { base: add(verb), now: add(verb === 'be' ? 'am' : verb), past: add(past), done: add(done), ing: add(ing) };
}

const TYPE = /^(past|present|future)(?:\s+(simple|continuous|progressive|perfect(?:\s+(?:continuous|progressive))?))?(?:\s+tense)?(?:\s+(.+))?$/i;
export const TENSES = ['past', 'present', 'future'].flatMap((time) => ['simple', 'continuous', 'perfect', 'perfect continuous'].map((aspect) => `${time} ${aspect}`));
function tense(text) {
  const m = TYPE.exec(text);
  return m && { time: m[1].toLowerCase(), aspect: (m[2] ?? 'simple').toLowerCase().replace(/\s+/g, ' ').replace('progressive', 'continuous'), rest: m[3] ?? '' };
}
export function tenseSentence({ time, aspect }, verb) {
  const v = verbForms(verb);
  const at = { past: 0, present: 1, future: 2 }[time];
  return `I ${{
    simple: [v.past, v.now, `will ${v.base}`],
    continuous: [`was ${v.ing}`, `am ${v.ing}`, `will be ${v.ing}`],
    perfect: [`had ${v.done}`, `have ${v.done}`, `will have ${v.done}`],
    'perfect continuous': [`had been ${v.ing}`, `have been ${v.ing}`, `will have been ${v.ing}`],
  }[aspect][at]}`;
}
const VERB = /^[a-z]+(?: [a-z]+){0,3}$/i;

// ---- sounds ----

const PAIRS = ['tʃ', 'dʒ', 'aɪ', 'eɪ', 'ɔɪ', 'aʊ', 'əʊ', 'oʊ', 'ɪə', 'eə', 'ʊə'];
// "/θriː/" as θ, r, iː
export function soundsIn(phonetics) {
  const out = [];
  let rest = phonetics;
  while (rest) {
    const pair = PAIRS.find((p) => rest.startsWith(p));
    const one = pair ?? [...rest][0];
    rest = rest.slice(one.length);
    if (/[ːˑ]/.test(one) && out.length) out[out.length - 1] += one;
    else if (/[ˈˌ.\s]/.test(one)) out.push({ mark: one });
    else out.push(one);
  }
  // A stress mark belongs to the sound after it.
  return out.reduce((all, s, i) => (s.mark ? all : [...all, { sound: s, text: `${out[i - 1]?.mark ?? ''}${s}` }]), []);
}
function sound(text) {
  const m = /^(.*?)\s*[/[]([^/\]]+)[/\]]\s*(.*)$/.exec(text) ?? (/[^\x00-\x7f]/.test(text) && !BURMESE.test(text) ? [text, '', text.split(/\s+/)[0], text.split(/\s+/).slice(1).join(' ')] : null);
  if (!m) return null;
  const phonetics = m[2].trim().replace(/:/g, 'ː').replace(/'/g, 'ˈ').replace(/g/g, 'ɡ');
  const sounds = soundsIn(phonetics);
  return sounds.length ? { phonetics, sounds, word: [m[1], m[3]].filter(Boolean).join(' ') } : null;
}

// ---- words ----

const MANY = { child: 'children', man: 'men', woman: 'women', person: 'people', foot: 'feet', tooth: 'teeth', mouse: 'mice', goose: 'geese', fish: 'fish', sheep: 'sheep', deer: 'deer', leaf: 'leaves', knife: 'knives', wife: 'wives', life: 'lives', wolf: 'wolves', half: 'halves', shelf: 'shelves', potato: 'potatoes', tomato: 'tomatoes', hero: 'heroes', mango: 'mangoes' };
export const pluralOf = (word) => MANY[word.toLowerCase()] ?? (/(s|x|z|ch|sh)$/i.test(word) ? `${word}es` : /[^aeiou]y$/i.test(word) ? `${word.slice(0, -1)}ies` : `${word}s`);

// What a red pen has to change, word by word: { text, instead }. `instead` is only
// there for a change, and `text` is '' where a word is missing.
export function changes(wrong, right) {
  const [a, b] = [wrong.split(/\s+/), right.split(/\s+/)];
  const same = (i, j) => a[i] === b[j];
  const long = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) long[i][j] = same(i, j) ? 1 + long[i + 1][j + 1] : Math.max(long[i + 1][j], long[i][j + 1]);
  const out = [];
  let [i, j, gone, come] = [0, 0, [], []];
  const flush = () => { if (gone.length || come.length) out.push({ text: gone.join(' '), instead: come.join(' ') }); [gone, come] = [[], []]; };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && same(i, j)) { flush(); out.push({ text: a[i] }); i++; j++; }
    else if (j >= b.length || (i < a.length && long[i + 1][j] >= long[i][j + 1])) gone.push(a[i++]);
    else come.push(b[j++]);
  }
  flush();
  return out;
}

const SPOTS = { on: 'on', in: 'in', inside: 'in', under: 'under', below: 'under', 'next to': 'next to', beside: 'next to', behind: 'behind', 'in front of': 'in front of', between: 'between', above: 'above', over: 'above' };
const STEPS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const cards = (text) => some(split(text).map((x) => { const [word, meaning = ''] = split(x, '='); return word && (word.length > 1 || signFor(word)) && word.length <= 24 && (LATIN.test(word) || signFor(word) || meaning) ? { word, meaning } : null; }));

// Each one reads what is written after its name, or answers null: then the text is
// only a label. `each` is how long one turn lasts, in seconds. `said` is read aloud.
const READ = {
  sentence(text) {
    const parts = split(text, text.includes('|') ? '|' : /\s+/).map((x) => {
      // "books (object, blue)": the name of the part and its own color
      const m = /^(.*?)\s*\(([^()]+)\)$/.exec(x);
      if (!m?.[1]) return { text: x, role: '' };
      const names = split(m[2]);
      const color = names.length && colorOf(names.at(-1));
      return { text: m[1], role: (color ? names.slice(0, -1) : names).join(', '), ...(color && { color }) };
    });
    if (parts.length < 2 || (!text.includes('|') && !LATIN.test(text))) return null;
    return { parts, turns: 1, each: 2.4 + parts.length * 0.6, said: [parts.map((p) => p.text).join(' ')], warn: parts.length > 12 && 'More than 12 parts in a sentence will look small.' };
  },
  tenses(text) {
    const list = (types) => ({ types, turns: types.length, each: 3.2, said: types.map((x) => x.sentence), warn: types.length > 12 && 'More than 12 tenses take too long.' });
    if (text.includes('|')) {
      const parts = split(text, '|');
      if (tense(parts[0]) && parts.length % 2 === 0) {
        const types = parts.flatMap((x, i) => (i % 2 ? [] : [tense(x)?.rest === '' && { ...tense(x), sentence: parts[i + 1] }]));
        return some(types) && list(types);
      }
      return parts.length === 3 ? { words: parts, turns: 1, each: 4.8, said: parts } : null;
    }
    const every = /^all(?:\s+tenses)?(?:\s+(.+))?$/i.exec(text);
    const said = every ? TENSES.map(tense) : some(split(text, /\s*,\s*|\s+and\s+/).map(tense));
    if (said) {
      const verb = every?.[1] ?? said.findLast((x) => x.rest)?.rest ?? 'work';
      if (!said.every((x) => VERB.test(x.rest || verb))) return null;
      return list(said.map((x) => ({ time: x.time, aspect: x.aspect, sentence: tenseSentence(x, x.rest || verb), verb: x.rest || verb })));
    }
    if (!/^[a-z]+(?: [a-z]+){0,2}$/.test(text)) return null;
    const v = verbForms(text);
    return { words: [v.past, v.now, `will ${v.base}`], turns: 1, each: 4.8, said: [v.past, v.now, `will ${v.base}`] };
  },
  pronunciation(text) {
    const list = some(split(text, /[,|]/).map(sound));
    return list && { list, turns: list.length, each: Math.max(1.6, ...list.map((s) => 1.1 + s.sounds.length * 0.4)), said: list.map((s) => s.word) };
  },
  flashcard(text) {
    const list = cards(text);
    const none = list?.filter((x) => !x.meaning && !pictureFor(x.word)).map((x) => x.word);
    const typo = list?.map((x) => [x.word, meantThing(x.word)]).find(([, meant]) => meant);
    return list && { list, turns: list.length, each: 3.6, said: list.flatMap((x) => [x.word, x.meaning]), warn: typo ? `No picture for "${typo[0]}". Did you mean "${typo[1]}"?` : none.length > 0 && `No picture for "${none.join('", "')}". Add a picture with that name under Pictures, or write a meaning: ${none[0]} = မြန်မာ` };
  },
  vocabulary(text) {
    const list = split(text);
    return list.length > 1 && list.every((w) => w.length <= 16) ? { list, turns: 1, each: 2.2 + list.length * 0.8, said: list, warn: list.length > 12 && 'More than 12 words do not fit in the jar.' } : null;
  },
  prepositions(text) {
    const [a, b] = split(text, '|');
    const list = some(split((b ?? a ?? '').toLowerCase()).map((x) => SPOTS[x] && { name: x, spot: SPOTS[x] }));
    return list && { list, thing: b ? a : '', turns: list.length, each: 1.8, said: list.map((x) => x.name), warn: b && !pictureFor(a) && `No picture for "${a}".` };
  },
  translation(text) {
    const list = some(split(text, '|').map((x) => { const [from, to] = split(x, '='); return from && to ? { from, to } : null; }));
    return list && { list, turns: list.length, each: 4.6, said: list.flatMap((x) => [x.from, x.to]) };
  },
  spelling(text) {
    const list = split(text);
    return some(list) && list.every((w) => /^[a-z'’-]{2,14}$/i.test(w)) ? { list, turns: list.length, each: 2 + Math.max(...list.map((w) => w.length)) * 0.4, said: list } : null;
  },
  stress(text) {
    const list = some(split(text).map((w) => { const parts = w.split('-'); return parts.length > 1 && parts.length < 8 && parts.every((x) => /^[a-z']+$/i.test(x)) && parts.some((x) => x === x.toUpperCase()) ? parts : null; }));
    return list && { list, turns: list.length, each: 1.2 + Math.max(...list.map((w) => w.length)) * 0.45, said: list.map((w) => w.join('').toLowerCase()) };
  },
  correction(text) {
    const [wrong, right, more] = split(text, '|');
    if (!right || more) return null;
    const parts = changes(wrong, right);
    const n = parts.filter((p) => p.instead !== undefined).length;
    return { parts, turns: 1, each: 2.6 + n * 1.3, said: [right], warn: !n && 'Both sentences are the same.' };
  },
  opposites(text) {
    const list = some(split(text).map((x) => { const pair = split(x, '/'); return pair.length === 2 ? pair : null; }));
    return list && { list, turns: list.length, each: 2.4, said: list.flat() };
  },
  plural(text) {
    const list = split(text).map((x) => { const [one, many] = split(x, '/'); return [one, many ?? pluralOf(one)]; });
    return some(list) && list.every(([one, many]) => LATIN.test(one) && one.length > 1 && one.length <= 14 && many.length <= 16) ? { list, turns: list.length, each: 3.6, said: list.flat() } : null;
  },
  levels(text) {
    const known = /^([abc][12])(?:\s+to\s+([abc][12]))?$/i.exec(text);
    if (known) {
      const [a, b] = known.slice(1).map((x) => STEPS.indexOf(x?.toUpperCase()));
      return b >= 0 && b <= a ? null : { names: STEPS, from: b < 0 ? 0 : a, to: b < 0 ? a : b, turns: 1, each: 2.4 + 0.95 * (b < 0 ? a : b - a), said: [] };
    }
    const names = split(text);
    return names.length > 1 && names.length < 8 && names.every((n) => n.length <= 14) ? { names, from: 0, to: names.length - 1, turns: 1, each: 2.4 + 0.95 * (names.length - 1), said: [] } : null;
  },
  streak(text) {
    const n = +(/^(\d{1,4})(?:\s+days?)?$/i.exec(text)?.[1] ?? 0);
    return n ? { days: n, turns: 1, each: 1.8 + Math.min(7, n) * 0.55, said: [] } : null;
  },
  raisinghand: (text) => (text.length <= 40 ? { text, turns: 1, each: 4, said: [text] } : null),
  showingcard(text) { const list = cards(text); return list && { list, turns: list.length, each: 2.2, said: list.map((x) => x.word) }; },
  repeating: (text) => { const list = split(text); return some(list) && list.every((w) => w.length <= 24) ? { list, turns: list.length, each: 4, said: list } : null; },
};

const MEANS = ['flashcard', 'translation']; // here = is the meaning, not a label
// How to write each one. The first example is also what is drawn when nothing is written.
export const OWN = {
  sentence: { note: 'Put | between the parts. The name of a part goes in ( ), and a color can follow it: (verb, red). Without |, every word is a part.', examples: ['I (subject) | drink (verb) | tea (object)', 'She | is reading | a book | at home', 'We love English'] },
  tenses: { note: 'A verb, three forms with |, or the names of tenses and a verb. “all” shows the 12 tenses. For your own sentence write: tense | sentence.', examples: ['ate | eat | will eat', 'write', 'past simple, present perfect go home', 'present perfect continuous | I have been waiting for an hour', 'all learn'] },
  pronunciation: { note: 'Phonetics between / /, then a word if you like. Put a comma before the next one.', examples: ['/æ/, /iː/, /uː/, /θ/', '/ʃɪp/ ship, /ʃiːp/ sheep', '/ˈkʌmftəbəl/ comfortable'] },
  flashcard: { note: 'A thing, or several with commas. = adds the meaning. The picture can be one of yours, with the same name.', examples: ['apple', 'orange = လိမ္မော်သီး', 'cat = ကြောင်, banana = ငှက်ပျောသီး, umbrella = ထီး'] },
  vocabulary: { note: 'Two or more words, with commas.', examples: ['big, run, happy, go, learn', 'mother, father, sister, brother, baby'] },
  prepositions: { note: 'on, in, under, next to, behind, in front of, between or above. A thing and | in front puts it there in place of the ball.', examples: ['on, in, under, next to', 'cat | in, on, behind', 'behind, in front of, between, above'] },
  translation: { note: 'English = မြန်မာ. Put | before the next one.', examples: ['Hello = မင်္ဂလာပါ', 'Thank you = ကျေးဇူးတင်ပါတယ် | Sorry = တောင်းပန်ပါတယ်'] },
  spelling: { note: 'A word of up to 14 letters, or several with commas.', examples: ['HOUSE', 'orange, friend, beautiful'] },
  stress: { note: 'Put - between the parts, and write the strong one in capital letters.', examples: ['ba-NA-na', 'to-MA-to, com-PU-ter, PHO-to-graph'] },
  correction: { note: 'The wrong sentence, then |, then the right one. The pen finds what is different.', examples: ['She go home | She goes home', 'I am agree with you | I agree with you', 'He is teacher | He is a teacher'] },
  opposites: { note: 'Two words with /. Put a comma before the next pair.', examples: ['hot / cold, big / small, day / night', 'tall / short, happy / sad', 'full / empty, up / down'] },
  plural: { note: 'A word. The plural is made for you, or write your own after /.', examples: ['cat', 'apple, box, child', 'cactus / cacti'] },
  levels: { note: 'A level such as B1, from one to another, or your own steps with commas.', examples: ['C2', 'A2 to B2', 'Listen, Speak, Read, Write'] },
  streak: { note: 'A number of days, up to 9999.', examples: ['7', '30', '100 days'] },
  raisinghand: { quoted: true, note: 'The question goes in " ".', examples: ['?', 'Why?', 'How do you say it?'] },
  showingcard: { quoted: true, note: 'Things go in " ", with commas.', examples: ['apple, ball, cat', 'orange, egg, umbrella'] },
  repeating: { quoted: true, note: 'What is repeated goes in " ".', examples: ['hello', 'Good morning, Thank you'] },
};
export const SPEEDS = { slow: 0.6, fast: 1.6 };
export const LIMITS = { speed: [0.3, 3], seconds: [1, 30] };
// A color by its name, or any other one as #2f7fd6 or #27d. Null when it is neither.
export function colorOf(text) {
  const s = text.toLowerCase();
  if (COLORS.includes(s) || /^#[0-9a-f]{6}$/.test(s)) return s;
  return /^#[0-9a-f]{3}$/.test(s) ? `#${[...s.slice(1)].map((x) => x + x).join('')}` : null;
}
export const readOwn = (drawing, text) => READ[drawing]?.(text.trim()) ?? null;
// What is drawn when nothing is written. It is read when it is needed: while the files
// are loading, the ones for pictures may not be ready.
export const usual = {};
for (const name of Object.keys(OWN)) {
  let own;
  Object.defineProperty(usual, name, { enumerable: true, get: () => (own ??= readOwn(name, OWN[name].examples[0])) });
}
// How fast it plays. 1 is normal. "4s" makes one turn, such as one card, 4 seconds long.
export function rateOf(item) {
  if (!item) return 1;
  if (item.seconds) return (item.own ?? usual[item.name.split(' ').at(-1)]).each / item.seconds;
  return SPEEDS[item.speed] ?? item.speed ?? 1;
}
export const secondsOf = (item) => (item.own ? item.own.turns * item.own.each : item.lasts ?? 0) / rateOf(item);

// A drawing with own words starts again only when there is time for all of it. At
// the end of a scene the finished drawing stays. `left` is how long it is seen.
export function playTime(item, t, left) {
  const once = secondsOf(item);
  return once ? Math.min(t, Math.max(1, Math.floor(left / once)) * once - 0.35 / rateOf(item)) : t;
}

// What the auto voice reads of an item, and when: each text waits for its turn.
export function saidOf(item) {
  const { own } = item;
  const inTurn = own.said.length / own.turns;
  return own.said.map((text, i) => ({ text, after: ((i / inTurn) * own.each) / rateOf(item) }));
}

// "(blue, slow)" or "(#2f7fd6, 1.5x)" or "(4s)" at the end of a line, or null when it
// is something else.
// How someone looks, for people and animals: "(happy, curly hair, glasses, crown)".
export const MOODS = { happy: 'laugh', smiling: 'smile', sad: 'sad', angry: 'angry', surprised: 'surprised', laughing: 'laugh', crying: 'cry', thinking: 'think', confused: 'confused', scared: 'scared', sleepy: 'sleep', serious: 'flat', talking: 'talk' };
export const HAIR = ['short', 'long', 'curly', 'spiky', 'parted', 'bob', 'bun', 'pigtails', 'bald'];
export const HATS = ['cap', 'hat', 'crown', 'helmet', 'headset'];
function styleOf(s) {
  const hair = /^(.*?)(?: hair)?$/.exec(s)[1];
  if (Object.hasOwn(MOODS, s)) return { mood: MOODS[s] };
  if (HAIR.includes(hair) && (hair !== s || ['bob', 'bun', 'pigtails', 'bald'].includes(s))) return { hair };
  if (s === 'glasses') return { glasses: true };
  return HATS.includes(s) ? { wear: s } : null;
}
// `person` is true when the line is about someone, and `animal` when it can have a sound.
export function settings(text, person = false, animal = false) {
  const m = /^(.*\S)\s*\(([a-z0-9#][a-z0-9#., ]*)\)$/i.exec(text);
  if (!m) return null;
  const look = {};
  const within = ([min, max], n) => Math.min(max, Math.max(min, n));
  for (const s of split(m[2].toLowerCase())) {
    const [, n, unit] = /^(\d+(?:\.\d+)?)\s*(x|s|sec|seconds?)$/.exec(s) ?? [];
    if (colorOf(s)) look.tone = colorOf(s);
    else if (Object.hasOwn(SPEEDS, s)) look.speed = s;
    else if (unit === 'x') look.speed = within(LIMITS.speed, +n);
    else if (unit) look.seconds = within(LIMITS.seconds, +n);
    else if (animal && s === 'sound') look.sound = true;
    else if (person && styleOf(s)) Object.assign(look, styleOf(s));
    else return null;
  }
  return { text: m[1], look };
}

// A line of a motion block with own words, as an item of the block. Null when it is
// a usual line. `find` is motionFor. These are all the same:
//   flashcard: orange     flashcard orange     flashcard "orange"
// and what is after = , or after a colon in the last two, is the label.
export function lessonLine(line, find, clean) {
  const set = settings(line);
  const text = set?.text ?? line;
  const kind = (head) => { const name = head && find(head.replace(/^:/, '')); const drawing = name?.split(' ').at(-1); return Object.hasOwn(OWN, drawing ?? '') ? { name, drawing } : null; };
  const make = ({ name, drawing }, said, label) => {
    const { warn, ...own } = readOwn(drawing, said.replace(/\*\*|==/g, '')) ?? {};
    return own.turns ? { item: { name, label: clean(label ?? ''), own, ...set?.look }, warn } : null;
  };
  const wrong = (k, said) => ({ item: { name: k.name, label: '', ...set?.look }, warn: `Could not use "${said}" for ${k.drawing}. Write it like this: ${sample(k.name, OWN[k.drawing].examples[1])}` });

  let m = /^([^"“”:|=]+?)\s*["“]([^"“”]+)["”]\s*(?::\s*(.*))?$/.exec(text);
  let k = m && kind(m[1]);
  if (k) return make(k, m[2], m[3]) ?? wrong(k, m[2]);

  m = /^([^:]+?)\s*:\s*(.*)$/.exec(text);
  k = kind(m ? m[1] : text);
  if (k) {
    const said = m?.[2] ?? '';
    const meaning = MEANS.includes(k.drawing) ? null : /^(.*?)\s+=\s+(.+)$/.exec(said);
    const own = said && !OWN[k.drawing].quoted && make(k, meaning ? meaning[1] : said, meaning?.[2]);
    return own || (set ? { item: { name: k.name, label: clean(said), ...set.look } } : null);
  }
  // The words follow the name. A colon in "/iː/" does not start the label.
  const [, first, label] = /^((?:\/[^/]*\/|[^:/]|\/)+?)(?:\s*:\s*(.*))?$/.exec(text) ?? [];
  const words = (first ?? '').split(/\s+/);
  if (find(first ?? '')) return null;
  k = words.length > 1 && !kind(words.slice(0, 2).join(' ')) ? kind(words[0]) : null;
  if (!k || OWN[k.drawing].quoted) return null;
  const said = words.slice(1).join(' ');
  return make(k, said, label) ?? wrong(k, said);
}
// The line for a drawing. `label` is the text below it.
export const sample = (name, own, look = [], label = '') => {
  const short = name.replace(/\s/g, '');
  const drawing = Object.keys(OWN).find((d) => short.includes(d));
  const quoted = OWN[drawing]?.quoted || (label && MEANS.includes(drawing));
  return `${name}${quoted ? ` "${own}"${label && `: ${label}`}` : `: ${own}${label && ` = ${label}`}`}${look.length ? ` (${look.join(', ')})` : ''}`;
};

// ---- a form for people who do not want to write signs ----

// Drawings with more than one thing to fill in: `cells` are the boxes of a row, `by`
// is between two rows and `between` is between two boxes.
export const FORMS = {
  sentence: { cells: ['Words', 'Name of the part', 'Color'], add: 'Add a part', by: ' | ' },
  tenses: { cells: ['Tense', 'Sentence'], add: 'Add a tense', by: ' | ', between: ' | ' },
  pronunciation: { cells: ['Phonetics', 'Word'], add: 'Add a sound or word', by: ', ' },
  flashcard: { cells: ['Thing', 'Meaning'], add: 'Add a card', by: ', ', between: ' = ' },
  translation: { cells: ['English', 'မြန်မာ'], add: 'Add a sentence', by: ' | ', between: ' = ' },
  correction: { cells: ['Wrong', 'Right'], between: ' | ' },
  opposites: { cells: ['Word', 'Opposite'], add: 'Add a pair', by: ', ', between: ' / ' },
  plural: { cells: ['One', 'Many'], add: 'Add a word', by: ', ', between: ' / ' },
};
// The sentence for a tense by its name, such as "past simple" and "write".
export const sentenceFor = (name, verb) => tenseSentence(tense(name), verb);
// "cat = ကြောင်, egg" as [['cat', 'ကြောင်'], ['egg', '']]. Null when it needs one box:
// the three forms of a verb. A tense that was made from a verb also has the verb.
export function rowsIn(drawing, text) {
  const { cells, by, between } = FORMS[drawing];
  const own = readOwn(drawing, text);
  if (drawing === 'tenses') return own?.types?.map((x) => [`${x.time} ${x.aspect}`, x.sentence, x.verb ?? '']) ?? null;
  const rows = drawing === 'sentence' ? own?.parts.map((p) => [p.text, p.role, p.color ?? ''])
    : drawing === 'pronunciation' ? own?.list.map((s) => [s.phonetics, s.word])
      : (by ? split(text, by.trim()) : [text]).map((row) => split(row, between.trim()));
  return (rows?.length ? rows : [[]]).map((row) => cells.map((_, i) => row[i] ?? ''));
}
export function textOf(drawing, rows) {
  const { by = '', between = '' } = FORMS[drawing];
  const signs = { sentence: /[|()]/g, pronunciation: /[/[\],|]/g }[drawing] ?? new RegExp(`[${`${by}${between}`.replace(/\s/g, '')}]`, 'g');
  return rows.map((row) => row.map((x) => x.replace(signs, ' ').replace(/\s+/g, ' ').trim())).filter(([a, b]) => a || b).map(([a, b, color]) => {
    if (drawing === 'pronunciation') return `${a && `/${a}/`} ${b}`.trim();
    // "(, blue)" is a part with a color and no name. "(blue)" is for the whole drawing.
    if (drawing === 'sentence') return `${a}${b || color ? ` (${b}${color && `, ${color}`})` : ''}`;
    return b ? `${a}${between}${b}` : a;
  }).join(by);
}
