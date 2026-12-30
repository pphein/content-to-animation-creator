// Suggestions while typing in the script: blocks, drawings, actions, characters,
// feelings, icons, colors and settings.
import { markFor } from './motion-signs.js';
import { BUSINESS, CHART_KINDS } from './business.js';
import { CHAT_STYLES } from './chat-styles.js';
import { PICTURE_MODES, pictureNames } from './pictures.js';
import { FEELINGS, SPEAKERS, dialogueVisual } from './cast.js';
import { COLOR_MEANING, LANGUAGES, MOTION_USE, PATTERN_USE, PLACE_USE, SAY_ACTION, STYLE_USE, FONT_USE, SEASON_USE, TRANSITION_USE, THEME_USE } from './guide.js';
import { ICONS } from './icons.js';
import { CODE_SIZE } from './look.js';
import { COLORS } from './markup.js';
import { HAIR, HATS, MOODS, OWN, SPEEDS, TENSES } from './lesson.js';
import { ANIMAL_SOUNDS, soundOf } from './animal-sounds.js';
import { METHODS, STATUS, VALUES } from './motion-values.js';
import { WORDS } from './motion-words.js';
import { DEEDS, DOERS, MOTIONS, isPerson, motionFor as find, designOf } from './motion.js';

const PICTURES = new RegExp(`^(motion|dialogue?|flow|sequence|array|mermaid|picture|${BUSINESS.join('|')})$`);
const FENCE = /^\s*(`{3,}|~{3,})\s*([^\s{]*)/;

// `|` is where the cursor goes. `more` opens the next suggestions.
const BLOCKS = [
  ['motion', 'Moving drawings', '```motion\n|\n```', true],
  ['action', 'Someone does something', '```motion\ngirl |\n```', true],
  ['dialogue', 'Characters talk', '```dialogue\n|\n```', true],
  ['flow', 'Boxes and arrows', '```flow\n|Client -> Server: request\n```'],
  ['sequence', 'Messages in order', '```sequence\n|Client -> Server: SYN\n```'],
  ['array', 'Cells that move', '```array\n|[5] [2] 9 : compare\n```'],
  ['picture', 'Your own photo or screenshot', '```picture\n|\n```', true],
  ['stats', 'Big numbers that count up', '```stats\n|Customers: 12,500\nGrowth: +38%\n```'],
  ['chart', 'A bar, column, line or pie chart', '```chart |\nJanuary: 120\nFebruary: 180\n```', true],
  ['timeline', 'Dates and plans', '```timeline\n|January: Start\nMarch: Launch\n```'],
  ['compare', 'Two sides, such as before and after', '```compare\n:x: Before:\n- |\n:check: After:\n- \n```'],
  ['testimonial', 'What a customer says', '```testimonial\nquote: |\nname: \nrole: \nstars: 5\n```'],
  ['cta', 'Call to action with a button', '```cta\ntitle: |\nbutton: \nlink: \n```'],
  ['process', 'Workflow: steps with arrows', '```process\n|Order: Customer orders\nPack: \nDeliver: \n```'],
  ['cycle', 'Workflow: steps that repeat', '```cycle\n|Plan\nDo\nCheck\nImprove\n```'],
  ['lanes', 'Workflow: which team does what', '```lanes\nSales: |Take the order\nWarehouse: Pack it\nSales: Tell the customer\n```'],
  ['kanban', 'Workflow: a board such as to do, doing, done', '```kanban\nTo do:\n- |\nDoing:\n- \nDone:\n- \n```'],
  ['checklist', 'Workflow: points that get a tick', '```checklist\n- [x] |First point\n- [ ] Next point\n```'],
  ['funnel', 'Marketing: from visitors to customers', '```funnel\n|Visitors: 10,000\nLeads: 2,500\nCustomers: 400\n```'],
  ['features', 'Marketing: benefits with icons', '```features\n:bolt: |Fast: \n:shield: Safe: \n```'],
  ['pricing', 'Marketing: plans and prices', '```pricing\nBasic: |$10\n- \n:star: Pro: $25\n- \n```'],
  ['offer', 'Marketing: an old and a new price', '```offer\ntitle: |\nwas: $40\nnow: $30\nuntil: \n```'],
  ['announce', 'Marketing: news, an opening or a holiday', '```announce\ntag: Announcement\ntitle: |\ntext: \ndate: \nplace: \n```'],
  ['event', 'Marketing: an invitation with date and place', '```event\ntitle: |\ndate: 17 April\ntime: \nplace: \n```'],
  ['product', 'Marketing: your product with photo and price', '```product\nphoto: |\nname: \nwas: \nnow: \n- \n```', true],
  ['hook', 'Trends: big words for the first seconds', '```hook\n|Stop!\nYou need this\n```'],
  ['poll', 'Trends: ask people to choose in the comments', '```poll\nquestion: |Tea or coffee?\n- Tea\n- Coffee\nnote: \n```'],
  ['quiz', 'Trends: a question, a timer and the answer', '```quiz\nquestion: |Is it true?\n- [x] Yes\n- No\ntime: 3\nanswer: \n```'],
  ['comment', 'Trends: answer a comment', '```comment\nname: \ntext: |How much is it?\nreply: \n```'],
  ['chat', 'Trends: messages on a phone. Add an app, such as chat viber', '```chat |\nCustomer: Hello\nMe: Hi!\n```', true],
  ...Object.entries(CHAT_STYLES).map(([id, { name }]) => [`chat ${id}`, `A chat like ${name}`, `\`\`\`chat ${id}\ntitle: |Customer\ntime: 9:41\nCustomer: Hello\nMe: Hi!\n\`\`\``]),
  ['follow', 'Trends: ask people to like, share and follow', '```follow\ntitle: |\nname: \nbutton: Follow\n```'],
  ['recap', 'Instagram: one page for each month', '```recap\ntitle: |My year\nJanuary: The start\nJune: The best day\n```'],
  ['ask', 'Instagram: a question sticker and your answer', '```ask\nquestion: |How did you start?\nanswer: With a phone\n```'],
  ['slider', 'Instagram: a slider sticker', '```slider\nquestion: |How much do you like it?\nicon: heart\nvalue: 80\n```'],
  ['challenge', 'Own trend: rules and a hashtag', '```challenge\ntitle: |7 days challenge\n- First rule\n- Second rule\ntag: #MyChallenge\n```'],
  ['blank', 'Own trend: a sentence to finish', '```blank\ntext: |My best day is ____\nanswer: \n```'],
  ['spin', 'Own trend: a wheel that stops at one choice', '```spin\nquestion: |What do we eat?\nwait: 2\n- [x] Noodles\n- Rice\n- Salad\n```'],
  ['tier', 'Own trend: from the best to the worst', '```tier\nS: |Tea\nA: Coffee, Juice\nB: Water\n```'],
  ['top', 'Trends: count down to number 1', '```top\n3. |Third\n2. Second\n1. Best\n```'],
  ['word', 'English: one word with sound, meaning and example', '```word\nword: |\nsay: \ntype: \nmeaning: \nexample: \nnote: \n```'],
  ['phrases', 'English: phrases to listen and repeat', '```phrases\n|How are you?: နေကောင်းလား?\nSee you soon!: မကြာခင် တွေ့မယ်!\nrepeat: 2\n```'],
  ['mistake', 'English: a mistake and the right way', '```mistake\nwrong: |\nright: \nwhy: \n```'],
  ['dialogue english', 'English: characters talk with English voices', '```dialogue english\ngirl Su: |Hello!\nboy Aung: Hi!\n```'],
  ['match', 'Football: a result with goals and cards', '```match\n|Arsenal 2 - 1 Chelsea\ntime: FT\n- 23\' Arsenal: Name\n- 51\' Chelsea: Name (penalty)\n- 78\' Arsenal: Name\n```'],
  ['league', 'Football: a league table with badges', '```league\n|Arsenal: 10 7 2 1 23\nLiverpool: 10 6 3 1 21\nChelsea: 10 6 1 3 19\ntop: 1\n```'],
  ['lineup', 'Football: eleven players on a pitch', '```lineup\nteam: |Arsenal\nformation: 4-3-3\n```'],
  ['fixtures', 'Football: the next matches, or results', '```fixtures\n|Arsenal - Chelsea: Sat 19:30\nLiverpool - Everton: Sun 21:00\n```'],
  ['swot', 'Marketing: strengths, weaknesses and more', '```swot\nStrengths:\n- |\nWeaknesses:\n- \nOpportunities:\n- \nThreats:\n- \n```'],
];
const LINES = [
  ['heading', 'A new scene', '## |'],
  ['title', 'The opening scene', '# |'],
  ['list', 'One item at a time', '- |'],
  ['numbers', 'Numbered steps', '1. |'],
  ['quote', 'One big statement', '> |'],
  ['table', '2 or 3 columns', '| A | B |\n|---|---|\n| 1 | 2 |'],
  ['scene', 'A new scene without a heading', '---\n\n|'],
  ['group', 'Several blocks in one scene', '@group\n\n- |\n\n@end'],
];
const SETTINGS = [
  ['theme', 'Colors of this scene', '@theme |', true], ['background', 'Any color for this scene', '@background #0E4430'],
  ['pattern', 'Background pattern of this scene', '@pattern |', true], ['place', 'A painted place behind this scene, such as a classroom', '@place |', true], ['style', 'Look of this scene', '@style |', true], ['transition', 'How this scene comes in', '@transition |', true], ['season', 'Snow, lanterns, hearts or confetti behind this scene', '@season |', true], ['font', 'Font of this scene, or of the next block in a group', '@font |', true],
  ['time', 'How long this scene lasts, in seconds', '@time |', true], ['wait', 'A pause before the next block in a group, in seconds', '@wait |', true],
  ['group', 'Several blocks in one scene', '@group\n\n- |\n\n@end'], ['end', 'The end of a group', '@end'], ['view', 'The next block is shown, not read aloud', '@view\n|'],
];

// Everything that / and @ list at the start of a line. The documentation has the same lists.
const named = ([label, note, insert, more]) => ({ label, note, insert, more });
export const SHORTCUTS = {
  '/': [...LINES.slice(0, 1), ...BLOCKS, ...LINES.slice(1), ['code', 'Code with colors', '```js\n|\n```'], ['settings', 'Colors and look of this scene', '@|', true]].map(named),
  '@': SETTINGS.map(named),
};

const WAITS = { 1: 'A short pause, in seconds', 2: 'Time to look', 3: 'Time to read', 5: 'Time to think or answer' };
const TIMES = { 3: 'Very short', 5: 'Short', 8: 'Normal', 10: 'Normal', 15: 'Long', 20: 'Long', 30: 'Very long', 60: 'One minute' };

// What can follow the language of a code block.
const CODE_OPTIONS = [
  ['size', 'Font size of this code', 'size{|}', true], ['steps', 'Highlight lines one after another, such as {1,3-4}', '{|}'],
  ['good', 'Mark right lines, such as good{3}', 'good{|}'], ['bad', 'Mark wrong lines, such as bad{1-2}', 'bad{|}'],
];
const SIZES = {
  24: 'Smallest', 30: 'Small', 36: 'Small', 42: 'Normal, for long lines', 48: 'Normal, for long code', 54: 'Normal', 60: 'Normal, for short code',
  72: 'Large', 84: 'Very large, for a few short lines', 96: 'Largest',
};
const SIZE = /(?:^|[\s}])size\s*(?:\{|[:=]\s*)/i;

// The block that is open where `lines` end, such as "motion", or null.
function blockAt(lines) {
  let open = null;
  for (const line of lines) {
    const [, fence, lang] = FENCE.exec(line) ?? [];
    if (open && PICTURES.test(open.lang) && /^#{1,6}\s/.test(line)) open = null;
    if (!fence) continue;
    if (!open || /^[a-z]/i.test(lang)) { if (!open || fence.startsWith(open.fence)) open = { fence, lang: lang.toLowerCase() }; }
    else if (fence.startsWith(open.fence)) open = null;
  }
  return open && open.lang;
}

// Whether a block that starts just before `lines` already has its end.
function closed(lines) {
  for (const line of lines) {
    if (/^#{1,6}\s/.test(line)) return false;
    const m = FENCE.exec(line);
    if (m) return !m[2];
  }
  return false;
}

// Names that start with `q` first, short ones before long ones, then words
// inside a name, then the notes. `same` is another word for the name.
function rank(items, q) {
  if (!q) return items;
  const score = ({ label, note, also, same }) => {
    if (same) return -1;
    if (label.startsWith(q)) return 0;
    if (also) return 1;
    if (label.split(/[\s-]/).some((w) => w.startsWith(q))) return 2;
    return q.length > 2 && note.toLowerCase().split(/[^a-z]+/).some((w) => w.startsWith(q)) ? 3 : 9;
  };
  return items.map((item) => [score(item), item]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0] || a[1].label.length - b[1].label.length).map(([, item]) => item);
}

const say = (deed) => SAY_ACTION[deed] ?? deed;
// [what is written, the action]. These two actions also have a device.
const WRITTEN = [...DEEDS.map((d) => [say(d), d]), ['typing laptop', 'typing'], ['typing phone', 'texting']];
// "typing on computer" and "typing computer" are the same.
const short = (s) => s.replace(/\b(on|with|the|a|to) /g, '');

const designs = (n) => [['v2', '2D design'], ['v3', 'Anime design'], ['v4', 'Comic design']].filter(([v]) => v.endsWith(n));
const motionFor = (text) => find(designOf(text)[0]);
function drawings(q) {
  // "dog-v2" or "girl typing-v": the same ones in the other designs.
  const second = /^(.*[^\s-])\s*-v([234]?)$/.exec(q);
  if (second) return drawings(second[1]).filter((i) => !i.more && !/v[23]$/.test(i.label)).flatMap((i) => designs(second[2]).map(([v, note]) => ({ ...i, label: `${i.label}-${v}`, note: `${note}. ${i.note}`, insert: `${i.label}-${v}: ` })));
  const [first, ...rest] = q.split(' ');
  if (DOERS.includes(first) && rest.length) {
    const typed = rest.join(' ');
    return rank(WRITTEN.map(([label, d]) => ({ label, note: MOTION_USE[d], also: typed && (d.startsWith(typed) || short(label).startsWith(short(typed))) })), typed)
      .map((i) => ({ ...i, label: `${first} ${i.label}`, insert: `${first} ${i.label}: ` }));
  }
  const same = q && motionFor(q); // "mic" finds the microphone
  return rank([
    ...MOTIONS.map((m) => ({ label: SAY_ACTION[m] ?? m, note: MOTION_USE[m], same: m === same, also: q && m.startsWith(q) })),
    ...DOERS.map((d) => ({ label: `${d} …`, note: 'does an action, such as typing', insert: `${d} `, more: true })),
  ], q).map((i) => ({ insert: `${i.label}: `, ...i }));
}

// Everyone who already speaks in the script, such as "boy Aung".
function speakers(lines) {
  const heads = new Set();
  let talk = false;
  for (const line of lines) {
    const m = FENCE.exec(line);
    if (m) talk = /^dialogue?$/i.test(m[2]);
    else if (talk) { const head = /^\s*([^:：(（]+?)\s*(?:[(（][^)）]*[)）])?\s*[:：]/.exec(line)?.[1]; if (head) heads.add(head); }
  }
  return [...heads];
}

const LOOKS = [...COLORS.map((label) => ({ label, note: 'Color', insert: `${label})` })), ...[...Object.keys(SPEEDS), '0.5x', '1.5x', '2x'].map((label) => ({ label, note: 'Speed', insert: `${label})` }))];
const PERSON_LOOKS = [...Object.keys(MOODS).map((label) => ({ label, note: 'Face' })), ...HAIR.map((h) => ({ label: ['bob', 'bun', 'pigtails', 'bald'].includes(h) ? h : `${h} hair`, note: 'Hair' })), ...['glasses', ...HATS].map((label) => ({ label, note: 'On the head' }))].map((i) => ({ ...i, insert: `${i.label})` }));
// What can be written at `caret`: { from, to, items, pick }, or null. An item is
// { label, note, insert, icon, more }. `insert` replaces from-to. `pick` is the
// item that Enter takes, or -1 when Enter should still start a new line.
export function suggest(text, caret) {
  const start = text.lastIndexOf('\n', caret - 1) + 1;
  const end = (text.indexOf('\n', caret) + 1 || text.length + 1) - 1;
  const before = text.slice(start, caret);
  const after = text.slice(caret, end);
  if (/^[\p{L}\p{M}\p{N}_-]/u.test(after)) return null; // in the middle of a word
  const above = text.slice(0, start).split('\n').slice(0, -1);
  const below = text.slice(end + 1).split('\n');
  const block = blockAt(above);
  const result = (typed, items, { pick = 0, eat = 0, most = 40 } = {}) => {
    const q = typed.toLowerCase();
    const list = items.slice(0, most);
    if (!list.length) return null;
    // A complete name is not replaced by Enter, only by Tab.
    return { from: caret - typed.length, to: caret + eat, items: list, pick: !q || list.some((i) => i.label === q) ? -1 : pick };
  };
  let m;

  if (block === null) {
    if ((m = /^\s*(`{3})\s*([a-z]*)$/i.exec(before)) && !after.trim()) {
      const q = m[2].toLowerCase();
      const has = closed(below);
      const blocks = BLOCKS.map(([label, note, body, more]) => ({ label, note, more: more && !has, insert: has ? (label === 'action' ? 'motion' : label) : body.slice(3) }));
      const code = LANGUAGES.split(' ').map((label) => ({ label, note: 'Code', insert: has ? label : `${label}\n|\n\`\`\`` }));
      return result(m[2], rank([...blocks, ...code], q));
    }
    if ((m = /^(\/([a-z]*))$/i.exec(before)) && !after.trim()) {
      const r = result(m[1], rank(SHORTCUTS['/'], m[2].toLowerCase()), { most: Infinity });
      return r && { ...r, pick: 0 };
    }
    if ((m = /^\s*(@([a-z]*))$/i.exec(before)) && !after.trim()) {
      const r = result(m[1], rank(SHORTCUTS['@'], m[2].toLowerCase()));
      return r && { ...r, pick: 0 };
    }
    if ((m = /^\s*@(theme|pattern|place|style|transition|font|season)\s+([a-z0-9.-]*)$/i.exec(before)) && !after.trim()) {
      const uses = { theme: THEME_USE, pattern: PATTERN_USE, place: PLACE_USE, style: STYLE_USE, transition: TRANSITION_USE, font: FONT_USE, season: SEASON_USE }[m[1].toLowerCase()];
      return result(m[2], rank(Object.entries(uses).map(([label, note]) => ({ label, note, insert: label })), m[2].toLowerCase()));
    }
    if ((m = /^\s*@time\s+(\d*)$/i.exec(before)) && !after.trim()) {
      return result(m[1], Object.entries(TIMES).filter(([n]) => n.startsWith(m[1])).map(([label, note]) => ({ label, note: `Seconds. ${note}`, insert: label })), { pick: -1 });
    }
    const [fenced, , lang] = FENCE.exec(before) ?? [];
    if (fenced) {
      const rest = before.slice(fenced.length);
      if (lang?.toLowerCase() === 'chart' && (m = /^\s+([a-z]*)$/i.exec(rest)) && !after.trim()) return result(m[1], rank(Object.entries(CHART_KINDS).map(([label, note]) => ({ label, note, insert: label })), m[1].toLowerCase()));
      if (lang?.toLowerCase() === 'chat' && (m = /^\s+(?:[a-z]+\s+)?([a-z]*)$/i.exec(rest)) && !after.trim()) {
        const chosen = /^\s+[a-z]+\s/i.test(rest);
        const all = chosen ? [{ label: 'dark', note: 'White text on black, as at night', insert: 'dark' }] : Object.entries(CHAT_STYLES).map(([label, { use }]) => ({ label, note: use, insert: label }));
        return result(m[1], rank(all, m[1].toLowerCase()));
      }
      if (lang?.toLowerCase() === 'picture' && (m = /^\s+([a-z-]*)$/i.exec(rest)) && !after.trim()) return result(m[1], rank(Object.entries(PICTURE_MODES).map(([label, note]) => ({ label, note, insert: label })), m[1].toLowerCase()));
      if (!lang || PICTURES.test(lang.toLowerCase())) return null;
      if ((m = /(?:^|[\s}])size\s*\{(\d*)$/i.exec(rest))) {
        const q = m[1];
        const sizes = Object.entries(SIZES).filter(([n]) => n.startsWith(q));
        // Any other size that is allowed can be finished with Enter too.
        if (!SIZES[q] && +q >= CODE_SIZE.min && +q <= CODE_SIZE.max) sizes.unshift([q, 'Your own size']);
        const r = result(q, sizes.map(([label, note]) => ({ label, note, insert: `${label}}` })), { eat: after.startsWith('}') ? 1 : 0 });
        return r && { ...r, pick: q ? 0 : r.items.findIndex((i) => i.label === '60') };
      }
      if ((m = /(?:\s|\})([a-z]*)$/i.exec(rest))) {
        const left = CODE_OPTIONS.filter(([label]) => label !== 'size' || !SIZE.test(rest + after));
        return result(m[1], rank(left.map(([label, note, insert, more]) => ({ label, note, insert, more })), m[1].toLowerCase()).map((i) => (/\}$/.test(rest) ? { ...i, insert: ` ${i.insert}` } : i)));
      }
      return null; // "good{" is not a color
    }
  } else if (!PICTURES.test(block)) return null; // code
  else if (/^(motion|dialogue?|picture)$/.test(block) && (m = /^(\s*)\/([a-z][a-z0-9 -]*)?$/i.exec(before)) && !after.trim()) {
    // Here / lists what this block can have: drawings, characters or your pictures.
    const slash = start + m[1].length;
    const r = suggest(text.slice(0, slash) + text.slice(slash + 1), caret - 1);
    return r && { ...r, to: r.to + 1, pick: Math.max(0, r.pick) };
  }

  // A pause works between blocks, and inside the ones that are drawn step by step.
  if ((m = /^\s*@wait\s+(\d*)$/i.exec(before)) && !after.trim()) {
    return result(m[1], Object.entries(WAITS).filter(([n]) => n.startsWith(m[1])).map(([label, note]) => ({ label, note, insert: label })), { pick: -1 });
  }
  if (/^(motion|flow|sequence)$/.test(block) && (m = /^\s*(@([a-z]*))$/i.exec(before)) && !after.trim() && 'wait'.startsWith(m[2].toLowerCase())) {
    return result(m[1], [{ label: 'wait', note: 'A pause before the next line, in seconds', insert: '@wait |', more: true }]);
  }

  if (block === 'picture' && (m = /^\s*([a-z0-9-]*)$/i.exec(before)) && !after.trim()) {
    return result(m[1], rank(pictureNames().map((label) => ({ label, note: 'Your picture', insert: `${label}: ` })), m[1].toLowerCase()));
  }
  if (block === 'recap' && (m = /\|\s*([a-z0-9-]*)$/i.exec(before)) && !after.trim()) {
    return result(m[1], rank(pictureNames().map((label) => ({ label, note: 'Your picture', insert: label })), m[1].toLowerCase()));
  }
  if (block === 'product' && (m = /^\s*icon\s*:\s*([a-z0-9-]*)$/i.exec(before)) && !after.trim()) {
    return result(m[1], rank(Object.keys(ICONS).map((label) => ({ label, note: '', icon: ICONS[label], insert: label })), m[1].toLowerCase()));
  }
  if (block === 'product' && (m = /^\s*(width|height)\s*:\s*(\d*)$/i.exec(before)) && !after.trim()) {
    const all = [300, 400, 500, 600, 700, 800, 900].map((n) => ({ label: String(n), note: `Photo ${m[1].toLowerCase()}. From 100 to 1900`, insert: String(n) }));
    return result(m[2], rank(all, m[2]));
  }
  if (block === 'product' && (m = /^\s*photo\s*:\s*([a-z0-9-]*)$/i.exec(before)) && /^(\s+\d+\s*[x×*]\s*\d+)?\s*$/i.test(after)) {
    return result(m[1], rank(pictureNames().map((label) => ({ label, note: 'Your picture', insert: label })), m[1].toLowerCase()));
  }
  if (block === 'chat' && !after.trim()) {
    if ((m = /^\s*[^:：]+[:：]\s*photo\s*[:：]\s*([a-z0-9-]*)$/i.exec(before))) return result(m[1], rank(pictureNames().map((label) => ({ label, note: 'Your picture', insert: label })), m[1].toLowerCase()));
    if ((m = /^\s*(?!(?:title|style|status|time)\s*[:：])[^:：]+[:：]\s*(p[a-z]*)$/i.exec(before)) && 'photo'.startsWith(m[1].toLowerCase())) return result(m[1], [{ label: 'photo', note: 'Send one of your pictures', insert: 'photo: |', more: true }], { pick: -1 });
  }
  // "flashcard: " has examples of what can be written, and "(" the colors and speeds.
  if (block === 'motion' && !after.trim() && (m = /^\s*([a-z ]+?)\s*:\s*(.*)$/i.exec(before)) && Object.hasOwn(OWN, motionFor(m[1]) ?? '')) {
    const [name, typed] = [motionFor(m[1]), m[2]];
    const look = /\((?:[^()]*,\s*)?([a-z0-9.]*)$/i.exec(typed);
    if (look) return result(look[1], rank([...LOOKS, ...['3s', '5s', '8s'].map((label) => ({ label, note: 'Seconds for one word or card', insert: `${label})` }))], look[1].toLowerCase()));
    if (name === 'tenses') {
      const last = /(?:^|,\s*)([a-z ]*)$/i.exec(typed);
      if (last?.[1]) return result(last[1], rank(TENSES.map((label) => ({ label, note: 'Then a verb, such as write', insert: `${label} ` })), last[1].toLowerCase()));
    }
    if (!typed) return result('', OWN[name].examples.map((label) => ({ label, note: OWN[name].note, insert: label })), { pick: -1 });
  }
  // Colors in ( ): of a box, of an arrow, and inside an arrow as in "-(red)->".
  if (/^(flow|sequence)$/.test(block) && !after.trim() && (m = /(-?)\(([a-z]*)$/i.exec(before)) && before.length > m[0].length) {
    const inside = !!m[1];
    return result(m[2], rank(COLORS.map((label) => ({ label, note: inside ? 'Color of the arrow' : 'Color', insert: inside ? `${label})-> ` : `${label})` })), m[2].toLowerCase()));
  }
  if (block === 'motion' && !after.trim() && (m = /-\(([a-z]*)$/i.exec(before))) {
    return result(m[1], rank(COLORS.map((label) => ({ label, note: 'Color of the arrow', insert: `${label})-> ` })), m[1].toLowerCase()));
  }
  // The words inside a drawing, and the color and speed of all the others.
  if (block === 'motion' && !after.trim() && (m = /^\s*([a-z0-9 /-]+?)\s*["“]$/i.exec(before))) {
    const usual = WORDS[motionFor(m[1])?.split(' ').at(-1)];
    if (usual) return result('', [{ label: usual.join(', '), note: 'The words in this drawing, for you to change', insert: `${usual.join(', ')}"` }], { pick: -1 });
  }
  if (block === 'motion' && !after.trim() && (m = /^\s*([a-z0-9 /-]+?)\s*(?:["“][^"“”]*["”]\s*)?(?::.*)?\((?:[^()]*,\s*)?([a-z0-9.]*)$/i.exec(before)) && motionFor(m[1])) return result(m[2], rank([...(soundOf(motionFor(m[1])) ? [{ label: 'sound', note: `Sound: ${ANIMAL_SOUNDS[soundOf(motionFor(m[1]))]}`, insert: 'sound)' }] : []), ...(isPerson(motionFor(m[1])) ? PERSON_LOOKS : []), ...LOOKS], m[2].toLowerCase()), { pick: -1 });
  // The values it takes: "calculator: ", and the methods and statuses of "api: ".
  if (block === 'motion' && !after.trim() && (m = /^\s*([a-z0-9 /-]+?)\s*(?:["“][^"“”]*["”]\s*)?:\s*([^=]*)$/i.exec(before))) {
    const drawing = motionFor(m[1])?.split(' ').at(-1);
    const part = drawing === 'api' && m[2] ? /(?:^|,\s*)([A-Z]*)$/.exec(m[2]) : null;
    if (part) return result(part[1], METHODS.filter((x) => x.startsWith(part[1])).map((label) => ({ label, note: 'Method', insert: `${label} `, more: true })));
    const status = drawing === 'api' && /(?:^|[\s,])[A-Z]+\s+(?:\/\S*\s+)?(\d{0,2})$/.exec(m[2]);
    if (status) return result(status[1], Object.entries(STATUS).filter(([x]) => x.startsWith(status[1])).sort(([a], [b]) => [2, 4, 5, 3, 1].indexOf(+a[0]) - [2, 4, 5, 3, 1].indexOf(+b[0])).map(([label, note]) => ({ label, note, insert: label })));
    if (!m[2] && Object.hasOwn(VALUES, drawing ?? '')) return result('', VALUES[drawing].examples.map((label) => ({ label, note: VALUES[drawing].note, insert: label })), { pick: -1 });
  }
  // After an arrow comes another drawing: "server: API -> ".
  if (block === 'motion' && (m = /^\s*([a-z0-9 /-]*)$/i.exec(before.replace(/^.*(?:>|→|↔)\s*/, '')))) {
    const colon = /^\s*:\s?/.exec(after)?.[0].length ?? 0;
    // After "girl " nothing is chosen yet, so Enter still starts a new line.
    return result(m[1], drawings(m[1].toLowerCase()), { eat: colon, pick: /\s$/.test(m[1]) ? -1 : 0 });
  }
  if (/^dialogue?$/.test(block)) {
    if ((m = /^\s*([^:：()（）]+)[(（](?:[^:：()（）]*[,၊]\s*)?([a-z][a-z ]*|)$/i.exec(before))) {
      const rest = /^[)）]?\s*[:：]?\s?/.exec(after)[0].length;
      const q = m[2].toLowerCase();
      // "Aung" is the boy from an earlier line.
      const [{ cast, said }] = dialogueVisual([...speakers(above), m[1]].map((head) => `${head}: x`), [], (text) => text);
      const acts = DOERS.includes(cast[said.at(-1)?.who]?.kind)
        ? [...WRITTEN.filter(([label]) => !Object.hasOwn(FEELINGS, label)).map(([label, d]) => ({ label, note: MOTION_USE[d], also: q && (d.startsWith(q) || short(label).startsWith(short(q))) })), { label: 'standing', note: 'Stops the action' }] : [];
      return result(m[2], rank([...Object.keys(FEELINGS).map((label) => ({ label, note: 'Feeling' })), ...acts], q).map((i) => ({ ...i, insert: `${i.label}): ` })), { eat: rest });
    }
    if ((m = /^\s*([^:：()（）]*)$/.exec(before)) && !after.trim()) {
      const q = m[1].toLowerCase();
      const known = speakers([...above, '', ...below]).filter((h) => !q || h.toLowerCase().split(' ').some((_, i, w) => w.slice(i).join(' ').startsWith(q)))
        .map((label) => ({ label, note: 'Speaks in this video', insert: `${label}: ` }));
      const kinds = q.includes(' ') ? [] : rank(Object.keys(SPEAKERS).map((label) => ({ label, note: 'New character. Write a name next', insert: `${label} ` })), q);
      const r = result(m[1], [...known, ...kinds]);
      return r && known.some((k) => k.label.toLowerCase() === q) ? null : r;
    }
  }

  // ":snake:(" has a sound.
  if ((m = /:([a-z0-9-]+):\s*\((s?o?u?n?d?)$/i.exec(before)) && 'sound'.startsWith(m[2].toLowerCase()) && soundOf(m[1].toLowerCase())) return result(m[2], [{ label: 'sound', note: `Sound: ${ANIMAL_SOUNDS[soundOf(m[1].toLowerCase())]}`, insert: 'sound)' }]);
  // Icons and colors work in any text.
  if ((m = /(?:^|[^\w:]):([a-z][a-z0-9-]*)$/.exec(before))) {
    const second = /^(.+)-v([234]?)$/.exec(m[1]); // ":dog-v"
    const items = second ? rank(MOTIONS.filter((name) => !/v[23]$/.test(name)).flatMap((name) => designs(second[2]).map(([v, note]) => ({ label: `${markFor(name)}-${v}`, note, insert: `:${markFor(name)}-${v}:` }))), second[1]) : rank([...Object.keys(ICONS).map((label) => ({ label, note: '', icon: ICONS[label], insert: `:${label}:` })), ...MOTIONS.map((name) => (Object.hasOwn(ICONS, name) ? `${name}-pic` : markFor(name))).map((label) => ({ label, note: 'Drawing', insert: `:${label}:` }))], m[1]);
    const r = result(`:${m[1]}`, items, { eat: after.startsWith(':') ? 1 : 0 });
    return r && { ...r, pick: 0 };
  }
  if ((m = /\{([a-z]*)$/.exec(before))) {
    const items = rank(COLORS.map((label) => ({ label, note: COLOR_MEANING[label], insert: `${label}:|}` })), m[1]);
    const r = result(m[1], items, { eat: after.startsWith('}') ? 1 : 0 });
    return r && { ...r, pick: m[1] ? 0 : -1 };
  }
  return null;
}

// Where a button can write / or @ so that it lists something: here, on a new line below,
// or after the block. Returns { at, lead }, where `lead` is written before the sign.
export function signPlace(text, caret, sign) {
  const lists = (at, lead) => suggest(`${text.slice(0, at)}${lead}${sign}${text.slice(at)}`, at + lead.length + 1);
  const start = text.lastIndexOf('\n', caret - 1) + 1;
  let end = (text.indexOf('\n', caret) + 1 || text.length + 1) - 1;
  if (!text.slice(start, end).trim() && lists(end, '')) return { at: end, lead: '' };
  for (;;) {
    const lead = blockAt(text.slice(0, end).split('\n')) === null ? '\n\n' : '\n';
    if (lists(end, lead)) return { at: end, lead };
    if (end >= text.length) return null;
    end = (text.indexOf('\n', end + 1) + 1 || text.length + 1) - 1;
  }
}

// Shows the suggestions under the cursor of `area`. `insert(text)` types over its selection.
export function createSuggester({ area, list, ruler, insert }) {
  let now = null; // what is shown
  let picked = -1;

  function close() {
    now = null;
    list.hidden = true;
    area.removeAttribute('aria-activedescendant');
  }

  function pick(i, scroll = true) {
    picked = i;
    [...list.children].forEach((li, k) => li.setAttribute('aria-selected', k === i));
    if (i < 0) { area.removeAttribute('aria-activedescendant'); return; }
    area.setAttribute('aria-activedescendant', list.children[i].id);
    if (scroll) list.children[i].scrollIntoView({ block: 'nearest' });
  }

  function place() {
    ruler.style.width = `${area.clientWidth}px`;
    ruler.textContent = `${area.value.slice(0, now.from)}\u200b`;
    const r = new Range();
    r.setStart(ruler.firstChild, now.from);
    r.setEnd(ruler.firstChild, now.from + 1);
    const at = r.getBoundingClientRect();
    const box = area.getBoundingClientRect();
    const top = at.top - ruler.getBoundingClientRect().top - area.scrollTop;
    if (top < 0 || top > area.clientHeight) return false; // scrolled out of sight
    const below = area.clientHeight - top - at.height - 12;
    const above = top - 12;
    const up = below < 170 && above > below;
    list.style.maxHeight = `${Math.max(90, Math.min(260, up ? above : below))}px`;
    list.style.left = `${Math.max(8, Math.min(at.left - ruler.getBoundingClientRect().left - 8, box.width - list.offsetWidth - 20))}px`;
    list.style.top = `${up ? top - list.offsetHeight - 4 : top + at.height + 4}px`;
    return true;
  }

  function update() {
    now = area.selectionStart === area.selectionEnd ? suggest(area.value, area.selectionStart) : null;
    if (!now) return close();
    list.replaceChildren(...now.items.map(({ label, note, icon }, i) => {
      const li = Object.assign(document.createElement('li'), { id: `suggest-${i}` });
      li.setAttribute('role', 'option');
      if (icon) li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg>`;
      li.append(Object.assign(document.createElement('b'), { textContent: label }), Object.assign(document.createElement('span'), { textContent: note }));
      li.onmousedown = (e) => { e.preventDefault(); accept(i); }; // the text box keeps the focus
      return li;
    }));
    list.hidden = false;
    list.scrollTop = 0;
    pick(now.pick, false);
    place();
  }

  function accept(i) {
    const { from, to, items } = now;
    const { insert: text, more } = items[i];
    const cursor = text.indexOf('|');
    const table = text.startsWith('| '); // its bars are not a cursor
    close();
    area.setSelectionRange(from, to);
    insert(table || cursor < 0 ? text : text.slice(0, cursor) + text.slice(cursor + 1));
    if (!table && cursor >= 0) area.setSelectionRange(from + cursor, from + cursor);
    if (more) update();
  }

  area.addEventListener('keydown', (e) => {
    if (!now || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const count = now.items.length;
    if (e.key === 'ArrowDown') pick((picked + 1) % count);
    else if (e.key === 'ArrowUp') pick(picked <= 0 ? count - 1 : picked - 1);
    else if (e.key === 'Tab' && !e.shiftKey) accept(Math.max(0, picked));
    else if (e.key === 'Enter' && !e.shiftKey && picked >= 0) accept(picked);
    else if (e.key === 'Escape') close();
    else {
      if (/^(Arrow|Home|End|Page)/.test(e.key)) close();
      return;
    }
    e.preventDefault();
  });
  area.addEventListener('mousedown', close);
  // When only the window loses the focus, the text box is still the active element.
  area.addEventListener('blur', () => { if (document.activeElement !== area) close(); });
  // Typing can scroll the text a moment later, so the list moves along.
  area.addEventListener('scroll', () => { if (now && !place()) close(); });
  addEventListener('resize', close);

  // Only typing opens suggestions, not pasting or undo.
  const typed = (e) => (/^(insertText|insertCompositionText|insertLineBreak|deleteContentBackward)$/.test(e?.inputType ?? '') ? update() : close());
  // Writes / or @ at a place where it lists something, and shows the list.
  function open(sign) {
    if (area.disabled) return;
    const place = signPlace(area.value, area.selectionEnd, sign);
    area.focus();
    if (!place) return;
    area.setSelectionRange(place.at, place.at);
    insert(place.lead + sign);
    update();
  }
  return { typed, close, open };
}
