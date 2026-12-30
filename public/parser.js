// Turns pasted Markdown-like text into scenes.
// Rule: paragraphs are the voice script; everything structured is drawn on screen.

import { withSign } from './motion-signs.js';
import { emojiName, markSounds, silent, soundOf } from './animal-sounds.js';
import { ICONS } from './icons.js';
import { COLORS, masked, plain, unknownIcons } from './markup.js';
import { PLACE_ALSO } from './places.js';
import { CODE_SIZE, PATTERNS, PLACES, STYLES, THEMES } from './look.js';
import { FONTS } from './fonts.js';
import { SEASONS, seasonNamed } from './season.js';
import { TRANSITIONS } from './transitions.js';
import { BUSINESS, businessVisual } from './business.js';
import { pictureVisual } from './pictures.js';
import { colorOf, lessonLine, settings } from './lesson.js';
import { VALUES, readValue } from './motion-values.js';
import { WORDS } from './motion-words.js';
import { anyoneFor, isPerson, motionFor, designOf } from './motion.js';
import { dialogueVisual } from './cast.js';

export { plain };

const HEADING = /^(#{1,6})\s+(.*?)\s*#*$/;
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const LIST = /^\s*(?:[-*+•]|\d+[.)])\s+(.*)$/;
const ORDERED = /^\s*\d+[.)]\s+/;
const FENCE = /^\s*(```+|~~~+)\s*([^\s{]*)(.*)$/;
const DIRECTIVE = /^\s*@(theme|background|pattern|place|style|transition|font|season)\s+(\S+)\s*$/i;
// "@time 8" sets how long one scene lasts, in seconds.
const TIME = /^\s*@time\s+(\d\S*(?:\s+s(?:ec(?:ond)?s?)?)?|\S+)\s*$/i;
export const SCENE_TIME = { min: 2, max: 300 };
// "@wait 2" is a pause before the next thing appears: a block in a group, or a
// line in a motion or flow block. Blocks keep it as `waits`: { step: seconds }.
// Also "@wait3", "@wait: 3", "@wait(3)", and as an item of a list or quote.
const WAIT = /^\s*(?:(?:[-*+•>]|\d+[.)])\s*)*@wait(?![a-z])\s*[:=(]?\s*(.*?)\s*\)?\s*$/i;
const WAIT_INSIDE = /\s*@wait(?![a-z])\s*[:=(]?\s*[\d.]*\s*(?:s|secs?|seconds?)?(?![a-z\d])\)?/gi;
export const WAIT_TIME = { min: 0.5, max: 30 };
function waitIn(text = '') {
  const seconds = /^\d+(\.\d+)?\s*(s|secs?|seconds?)?$/i.test(text) ? Math.round(parseFloat(text) * 10) / 10 : 0;
  return seconds >= WAIT_TIME.min && seconds <= WAIT_TIME.max ? { seconds }
    : { text: `"@wait ${text}" is not used. Write ${WAIT_TIME.min} to ${WAIT_TIME.max} seconds, such as @wait 2.` };
}
// @group … @end shows several blocks in one scene. @view: a block that is not read aloud.
const GROUP = /^\s*@(group|end|view)(?:\s+(view))?\s*$/i;
const MAX_BULLETS = 6;

// Every scene has `line`, where it starts in the text, and `pictureLine`.
export function parse(text) {
  const scenes = [];
  const cast = []; // everyone who has spoken so far
  let cur = null;
  let view = false; // the next block is only shown
  let ahead = []; // settings that were written right above the next block
  let font; // of the next block in a group
  let wait = null; // before the next block in a group
  const addWait = (visual, step) => { visual.waits = { ...visual.waits, [step]: (visual.waits?.[step] ?? 0) + wait.seconds }; };

  const flush = () => {
    font = undefined;
    const last = cur?.group?.parts.at(-1)?.visual;
    if (wait && last) addWait(last, stepCountOf(last)); // after the last block: it stays longer
    wait = null;
    if (cur) scenes.push(...finish(together(cur)));
    cur = null;
    view = false;
  };
  let line = 0;
  const open = (heading = '', level = 0, look = {}) => {
    let settings = [];
    // Settings written just before a heading belong to that heading.
    if (cur && !cur.heading && !cur.visual && !cur.paras.length) { look = { ...cur.look, ...look }; if (!cur.group) settings = cur.settings; }
    flush();
    cur = { heading, level, visual: null, paras: [], warnings: [], look, settings, line: ahead[0]?.line ?? line, paraLines: [] };
  };
  const take = () => {
    cur.settings.push(...ahead.map((s) => ({ ...s, para: Math.max(0, cur.paras.length - 1) })));
    ahead = [];
  };

  const dropped = [];
  for (const block of blocks(text, dropped)) {
    line = block.line;
    if (block.type === 'heading') open(block.text, block.level);
    else if (block.type === 'rule') open();
    else if (block.type === 'look') {
      if (!cur) open();
      if (block.look) cur.look = { ...cur.look, ...block.look };
      else cur.warnings.push(block.text);
    } else if (block.type === 'setting') {
      if (!cur && !block.ahead) open();
      if (block.key === 'font' && cur?.group?.open) font = block.value;
      else if (block.ahead && !cur?.group?.open) ahead.push({ key: block.key, value: block.value, line });
      // Each paragraph can be a scene: the setting is for the one above it, or the first.
      else if (block.key) cur.settings.push({ key: block.key, value: block.value, line, para: Math.max(0, cur.paras.length - 1) });
      else cur.warnings.push(block.text);
    } else if (block.type === 'group') {
      if (!cur) open();
      if (cur.visual || cur.group) open(cur.heading, cur.level, cur.look);
      cur.group = { parts: [], lines: [], view: block.view, open: true, line };
      take();
    } else if (block.type === 'end') {
      if (!cur) open();
      if (cur.group?.open) cur.group.open = false;
      else cur.warnings.push('@end has no @group before it.');
    } else if (block.type === 'wait') {
      if (!cur) open();
      if (!block.seconds) cur.warnings.push(block.text);
      else if (!cur.group?.open) cur.warnings.push('@wait works between @group and @end, or inside a motion or flow block.');
      else {
        // After a paragraph, that is spoken first. Then comes the pause, then the block.
        const said = cur.paras.length > cur.group.parts.reduce((n, part) => n + part.paras, 0);
        wait = { seconds: (wait?.seconds ?? 0) + block.seconds, said };
      }
    } else if (block.type === 'view') {
      if (!cur) open();
      view = true;
    } else if (block.type === 'para') {
      if (!cur) open();
      if (cur.group && !cur.group.open) open(cur.heading, Math.max(2, cur.level), cur.look); // after @end
      cur.paras.push(block.text);
      cur.paraLines.push(ahead[0]?.line ?? line);
      take();
    } else if (block.type === 'warning') {
      if (!cur) open();
      cur.warnings.push(block.text);
    } else {
      if (!cur) open();
      const shown = view;
      view = false;
      for (const visual of toVisuals(block, cast)) {
        const { group } = cur;
        if (shown || (group?.open && group.view)) visual.view = true;
        if (group?.open) {
          if (font) visual.font = font;
          // In a group the question is a step too, so the pause comes one step later.
          if (visual.waits && ASKS.includes(visual.type)) visual.waits = Object.fromEntries(Object.entries(visual.waits).map(([k, s]) => [+k + 1, s]));
          if (wait) { addWait(visual, 0); if (wait.said) visual.waitSaid = true; wait = null; }
          cur.warnings.push(...(visual.warnings ?? []));
          delete visual.warnings;
          // The paragraphs since the last block are spoken when this one appears.
          const said = group.parts.reduce((n, part) => n + part.paras, 0);
          const paras = cur.paras.slice(said);
          group.parts.push({ visual: { ...visual, ...(paras.length && { say: paras.join(' ') }) }, paras: paras.length });
          group.lines.push(line);
          continue;
        }
        if (cur.visual || group) open(cur.heading, cur.level, cur.look);
        take();
        cur.visual = visual;
        cur.pictureLine = line;
        cur.warnings.push(...(visual.warnings ?? []));
        delete visual.warnings;
      }
      font = undefined;
    }
    if (dropped.length) {
      const tags = [...new Set(dropped.splice(0))].slice(0, 3).join(' ');
      cur.warnings.push(`Removed ${tags} from the text. To show a tag, put it in backticks: \`<h1>\``);
    }
  }
  flush();
  return scenes;
}

// Turns the blocks of a group into one picture: { type: 'group', parts }. The
// `say` of a part is what is said when it appears, `rest` what is said at the end.
function together(section) {
  const { group } = section;
  if (!group) return section;
  const { parts, lines, line } = group;
  if (!parts.length) return { ...section, warnings: [...section.warnings, 'This @group is empty. Put lists, code or drawings between @group and @end.'] };
  const visuals = parts.map((part) => part.visual);
  if (visuals.length === 1 && !visuals[0].waits) { // a pause needs to know which words come before it
    const [{ say, ...visual }] = visuals;
    return { ...section, visual, pictureLine: lines[0] };
  }
  const rest = section.paras.slice(parts.reduce((n, part) => n + part.paras, 0)).join(' ');
  return { ...section, visual: { type: 'group', parts: visuals, ...(rest && { rest }) }, pictureLine: line, partLines: lines };
}

// Every picture of a scene. A group has several.
export const visualsOf = ({ visual }) => (visual.type === 'group' ? visual.parts : [visual]);
// The names of the pictures in a scene.
export const usedPictures = (scene) => visualsOf(scene).flatMap((v) => (v.type === 'picture' ? v.items.map((i) => i.name) : v.type === 'product' && v.photo ? [v.photo] : v.type === 'recap' || v.type === 'chat' ? v.items.flatMap((i) => i.photo || []) : []));

// Where scene `i` is in `text`, as [from, to]. Parts of one long list share their lines.
export function rangeOf(scenes, i, text) {
  const lines = text.split('\n');
  const { line, pictureLine = line } = scenes[i];
  const last = Math.max(line, pictureLine); // the rest of a long list starts where the list does
  let end = scenes.find((s) => s.line > last)?.line ?? lines.length;
  while (end > line + 1 && (!lines[end - 1].trim() || RULE.test(lines[end - 1]))) end--;
  const from = lines.slice(0, line).reduce((n, l) => n + l.length + 1, 0);
  return [from, from + lines.slice(line, end).join('\n').length];
}

// A section without a visual becomes one spoken scene per paragraph.
function finish(section) {
  const { look } = section;
  return split(section).map((s, i, all) => {
    const own = {}; // time, timeLines, and the same for transition, font and season
    for (const { key, value, line, para } of section.settings) {
      if (all.length > 1 && para !== i) continue;
      own[key] = value;
      (own[`${key}Lines`] ??= []).push(line);
    }
    const unknown = unknownIcons(JSON.stringify([s.heading, s.narration, ...visualsOf(s).filter((v) => v.type !== 'code')]));
    const warnings = [...s.warnings, ...unknown.map((name) => `No icon is called ":${name}:". See Icons in the format guide.`)];
    return { ...s, warnings, line: i ? section.paraLines[i] : section.line, pictureLine: section.pictureLine, ...(section.partLines && { partLines: section.partLines }), ...(Object.keys(look).length && { look }), ...own };
  });
}

// The change in `text` that gives scene `i` its own `key`: "time", "transition", "font" or "season",
// or takes it away when `value` is null: { from, to, insert }. Null when these
// lines belong to several scenes.
export function settingEdit(text, i, key, value) {
  const scenes = parse(text);
  const { line, [`${key}Lines`]: own = [] } = scenes[i];
  const lines = text.split('\n');
  const start = (k) => lines.slice(0, k).reduce((n, l) => n + l.length + 1, 0);
  let edit;
  if (own.length) {
    // One line is changed. To remove several, everything between them is written again.
    const [first, last] = [own[0], own.at(-1)];
    const kept = lines.slice(first, last + 1).filter((_, k) => !own.includes(first + k));
    if (value) kept.push(`@${key} ${value}`);
    const insert = kept.join('\n');
    const to = start(last) + lines[last].length;
    // Without a line there, its line break goes too.
    edit = insert ? { from: start(first), to, insert } : first ? { from: start(first) - 1, to, insert } : { from: 0, to: Math.min(text.length, to + 1), insert };
  } else if (value) {
    const at = HEADING.test(lines[line]) || RULE.test(lines[line]) ? start(line) + lines[line].length : rangeOf(scenes, i, text)[1];
    edit = { from: at, to: at, insert: `\n@${key} ${value}` };
  } else return null;
  const after = parse(text.slice(0, edit.from) + edit.insert + text.slice(edit.to));
  const right = after.length === scenes.length && after.every((s, k) => s.raw === scenes[k].raw
    && ['time', 'transition', 'font', 'season'].every((name) => s[name] === (k === i && name === key ? value ?? undefined : scenes[k][name])));
  return right ? edit : null;
}

function split({ heading, level, visual, paras, warnings }) {
  if (visual) return [scene(heading, visual, paras.join(' '), warnings)];
  if (level === 1) {
    const [first = '', ...rest] = paras;
    return [scene(heading, { type: 'title' }, first, warnings),
      ...rest.map((p) => scene('', { type: 'talk' }, p, []))];
  }
  if (paras.length) return paras.map((p, i) => scene(heading, { type: 'talk' }, p, i ? [] : warnings));
  if (heading) return [scene(heading, { type: 'title' }, '', warnings)];
  return [];
}

function scene(heading, visual, narration, warnings) {
  return { heading, visual, narration, warnings, raw: JSON.stringify([heading, visual, narration]) };
}

// AI chats often return the whole script inside one ```markdown block.
// `skipped` is the number of lines before the script.
function unwrap(text) {
  const m = /^(\s*(`{3,}|~{3,})(?:markdown|md)[ \t]*\n)([\s\S]*?)\n[ \t]*\2\s*$/i.exec(text);
  return m ? { script: m[3], skipped: m[1].split('\n').length - 1 } : { script: text, skipped: 0 };
}

// These blocks never contain a heading, so a heading means the end is missing.
const PICTURES = new RegExp(`^(motion|dialogue?|flow|sequence|array|mermaid|picture|${BUSINESS.join('|')})$`, 'i');

// Where the block that opens at `from` ends: { end, next, closed }.
function fenceEnd(lines, from, fence, lang) {
  let i = from + 1;
  for (; i < lines.length; i++) {
    const s = lines[i].trim();
    if (PICTURES.test(lang) && HEADING.test(lines[i])) break;
    if (!s.startsWith(fence)) continue;
    // "```motion" starts another block. It cannot close this one.
    if (/^[a-z]/i.test(s.replace(/^[`~]+\s*/, ''))) break;
    return { end: i, next: i + 1, closed: true };
  }
  return { end: i, next: i, closed: false };
}

// Marks the animals that make a sound, but not in code. A motion block reads its own.
function withSounds(lines) {
  const picture = (name) => (Object.hasOwn(ICONS, name) ? `${name}-pic` : name);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const [, fence, lang] = lines[i].match(FENCE) ?? [];
    if (!fence) { out.push(markSounds(lines[i], picture)); continue; }
    const { next, closed } = fenceEnd(lines, i, fence, lang);
    const skip = !closed && !lang ? i + 1 : next; // a fence without a partner is ignored
    const marks = PICTURES.test(lang) && !/^motion$/i.test(lang);
    out.push(...lines.slice(i, skip).map((l) => (marks ? markSounds(l, picture) : l)));
    i = skip - 1;
  }
  return out;
}

// HTML tags that were removed from the text are added to `dropped`.
function* blocks(text, dropped) {
  const { script, skipped } = unwrap(text.replace(/\r\n?/g, '\n').replace(/[\u200b\ufeff]/g, ''));
  const at = { line: 0 };
  for (const block of read(withSounds(script.split('\n')), dropped, at)) yield { ...block, line: at.line + skipped };
}

// `at.line` is the line where the current block starts.
function* read(lines, dropped, at) {
  const ended = closing(lines.join('\n'));
  const tidy = (s) => clean(s, dropped, ended);
  let i = 0;
  const starts = (l) => HEADING.test(l) || RULE.test(l) || LIST.test(l) || FENCE.test(l) || DIRECTIVE.test(l) || TIME.test(l) || WAIT.test(l) || GROUP.test(l) || /^\s*>/.test(l) || isRow(l);

  while (i < lines.length) {
    const line = lines[i];
    let m;
    if (!line.trim()) { i++; continue; }
    at.line = i;

    if ((m = line.match(FENCE))) {
      const [, fence, lang, info] = m;
      const { end, next, closed } = fenceEnd(lines, i, fence, lang);
      if (!closed && !lang) {
        // A fence with no partner would turn everything below it into code.
        yield { type: 'warning', text: `Line ${i + 1} has ${fence} without a second one, so it was skipped. Put ${fence} before and after a block.` };
        i++;
        continue;
      }
      const body = lines.slice(i + 1, end);
      i = next;
      yield { type: 'fence', lang: lang.toLowerCase(), info, lines: body };
      if (!closed) yield { type: 'warning', text: `The ${fence}${lang} block has no end. Add a line with ${fence} after it.` };
    } else if ((m = line.match(GROUP))) {
      yield { type: m[1].toLowerCase(), view: !!m[2] };
      i++;
    } else if ((m = line.match(DIRECTIVE))) {
      const setting = directive(m[1].toLowerCase(), m[2].toLowerCase());
      yield setting.key ? { ...setting, ahead: aheadOf(lines, i) } : setting;
      i++;
    } else if ((m = line.match(TIME))) {
      const seconds = /^\d+(\.\d+)?\s*(s|secs?|seconds?)?$/i.test(m[1]) ? Math.round(parseFloat(m[1]) * 10) / 10 : 0;
      yield seconds >= SCENE_TIME.min && seconds <= SCENE_TIME.max ? { type: 'setting', key: 'time', value: seconds }
        : { type: 'setting', text: `"${m[1]}" is not a scene time. Use ${SCENE_TIME.min} to ${SCENE_TIME.max} seconds, such as @time 8.` };
      i++;
    } else if ((m = line.match(WAIT))) {
      yield { type: 'wait', ...waitIn(m[1]) };
      i++;
    } else if ((m = line.match(HEADING))) {
      yield { type: 'heading', level: m[1].length, text: tidy(m[2]) };
      i++;
    } else if (RULE.test(line)) {
      yield { type: 'rule' };
      i++;
    } else if (LIST.test(line)) {
      const items = [];
      const ordered = ORDERED.test(line);
      while (i < lines.length && lines[i].trim() && !WAIT.test(lines[i])) {
        const item = lines[i].match(LIST);
        if (item) items.push(tidy(item[1]));
        else if (/^\s/.test(lines[i])) items[items.length - 1] += ' ' + tidy(lines[i]);
        else break;
        i++;
        // "Loose" lists have blank lines between their items.
        if (!lines[i]?.trim() && LIST.test(lines[i + 1] ?? '') && !RULE.test(lines[i + 1])) i++;
      }
      yield { type: 'list', items, ordered };
    } else if (/^\s*>/.test(line)) {
      const body = [];
      while (i < lines.length && /^\s*>/.test(lines[i]) && !WAIT.test(lines[i])) body.push(tidy(lines[i++].replace(/^\s*>\s?/, '')));
      yield { type: 'quote', text: body.join(' ').trim() };
    } else if (isRow(line)) {
      const rows = [];
      while (i < lines.length && isRow(lines[i])) {
        const cells = lines[i++].trim().replace(/^\||\|$/g, '').split('|').map(tidy);
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
      }
      yield { type: 'table', rows };
    } else {
      const body = [];
      do body.push(lines[i++].trim()); while (i < lines.length && lines[i].trim() && !starts(lines[i]));
      let raw = body.join(' ');
      if (raw.replace(/`[^`]*`/g, '').search(WAIT_INSIDE) >= 0) { // never read aloud
        yield { type: 'warning', text: 'Put @wait on its own line. Inside a sentence it is not used.' };
        raw = raw.split(/(`[^`]*`)/).map((t, k) => (k % 2 ? t : t.replace(WAIT_INSIDE, ''))).join('').trim();
      }
      if (/!\[[^\]]*\]\([^)]*\)/.test(raw)) yield { type: 'warning', text: 'Pictures from a link are not supported. Add your own with the Picture button.' };
      const t = tidy(raw.replace(/!\[[^\]]*\]\([^)]*\)/g, ''));
      if (t) yield { type: 'para', text: t };
    }
  }
}

// Whether a setting is for the block below it: right above that, after an empty line.
function aheadOf(lines, i) {
  const setting = (l) => l !== undefined && (DIRECTIVE.test(l) || TIME.test(l) || /^\s*@view\s*$/i.test(l));
  let [from, to] = [i, i];
  while (setting(lines[from - 1])) from--;
  while (setting(lines[to + 1])) to++;
  const next = lines[to + 1];
  return !lines[from - 1]?.trim() && !!next?.trim() && !HEADING.test(next) && !RULE.test(next) && !/^\s*@end\s*$/i.test(next);
}

// "@theme ocean" and friends change the look of one scene.
function directive(name, value) {
  if (name === 'place' && Object.hasOwn(PLACE_ALSO, value)) value = PLACE_ALSO[value];
  const own = { transition: TRANSITIONS, font: FONTS, season: SEASONS }[name]; // like @time, these are for one scene
  if (name === 'season') value = seasonNamed(value) ?? value;
  if (own) {
    if (Object.hasOwn(own, value)) return { type: 'setting', key: name, value };
    return { type: 'setting', text: `Unknown ${name} "${value}". Choose from: ${Object.keys(own).join(', ')}.` };
  }
  if (name === 'background') {
    if (/^#[0-9a-f]{6}$/.test(value)) return { type: 'look', look: { background: value } };
    return { type: 'look', text: `"${value}" is not a color. Use six digits, such as #0E4430.` };
  }
  const known = { theme: THEMES, pattern: PATTERNS, place: PLACES, style: STYLES }[name];
  if (Object.hasOwn(known, value)) return { type: 'look', look: name === 'theme' ? { theme: value, background: null } : { [name]: value } };
  return { type: 'look', text: `Unknown ${name} "${value}". Choose from: ${Object.keys(known).join(', ')}.` };
}

const isRow = (l) => /^\s*\|.*\|\s*$/.test(l);

// Tags that only format text. They come from pasted web pages.
const FORMATTING = /^(br|hr|p|div|span|b|i|u|em|strong|font|center)$/i;
// A word or a short name between < and >, such as <javascript> or <first name>.
const ANGLED = /<(\p{L}[\p{L}\p{M}\p{N}_+#.-]*(?: [\p{L}\p{M}\p{N}_+#.-]+){0,3})>/gu;
// Names that have an end tag, such as h1 in "<h1>Title</h1>". Code does not count.
const closing = (text) => new Set([...text.replace(/^\s*(```+|~~~+)[\s\S]*?^\s*\1/gm, '').replace(/`[^`\n]+`/g, '').matchAll(/<\/([a-z][\w-]*)\s*>/gi)].map((m) => m[1].toLowerCase()));

// Keeps the markup that markup.js understands; drops links and HTML.
// Anything in backticks is code and stays exactly as written, and so does a
// word in < >. `ended` has the names of tags that are real HTML in this script.
function clean(s, dropped = [], ended = closing(s)) {
  const codes = [];
  const keep = (code) => `\0${codes.push(code) - 1}\0`;
  return s.trim()
    .replace(/`[^`]+`/g, keep)
    .replace(/\[([^\]]+)\]\((?:[^)]*)\)/g, '$1')
    .replace(/__(.+?)__/g, '**$1**')
    // It looks like code, but inside bold, a highlight or a color it takes that style.
    .replace(/\*\*.+?\*\*|==(?=\S)[^=]+==|\{[a-z]+:[^{}]+\}|<[^<>]+>/gu, (part) => part.replace(ANGLED, (word, name) => (
      FORMATTING.test(name) || ended.has(name.toLowerCase()) ? word : keep(part === word ? `\`${word}\`` : word))))
    .replace(/<\/?[a-z][^>]*>/gi, (tag) => {
      if (/^<br\b/i.test(tag)) return ' ';
      dropped.push(tag);
      return '';
    })
    .replace(/\s+/g, ' ')
    .replace(/\0(\d+)\0/g, (_, i) => codes[i]);
}

function toVisuals(b, cast) {
  if (b.type === 'quote') return [{ type: 'quote', text: b.text }];
  if (b.type === 'table') {
    const [head, ...rows] = b.rows;
    if (!head) return [];
    return [{ type: 'table', head, rows, warnings: head.length > 3 ? ['Tables with more than 3 columns are hard to read on a phone.'] : [] }];
  }
  if (b.type === 'list') {
    const out = [];
    const parts = Math.ceil(b.items.length / MAX_BULLETS);
    const size = Math.ceil(b.items.length / parts);
    for (let i = 0; i < b.items.length; i += size) {
      out.push({ type: 'bullets', items: b.items.slice(i, i + size), ordered: b.ordered, from: i + 1 });
    }
    return out;
  }
  let { lang, lines } = b;
  let mermaid = false;
  if (lang === 'mermaid') {
    const first = lines.findIndex((l) => l.trim());
    const kind = (lines[first] ?? '').trim();
    if (/^sequenceDiagram/.test(kind)) lang = 'sequence';
    else if (/^(graph|flowchart)\b/.test(kind)) lang = 'flow';
    if (lang !== 'mermaid') { mermaid = true; lines = lines.slice(first + 1); }
  }
  if (lang === 'flow' || lang === 'sequence') return withWaits(lines, (l) => diagram(lang, l, mermaid, b.info));
  if (lang === 'array') return arrayVisual(lines);
  if (lang === 'motion') return withWaits(lines, motionVisual);
  if (lang === 'dialogue' || lang === 'dialog') {
    const [visual] = dialogueVisual(lines, cast, clean);
    // ```dialogue english: English voices read the lines in English.
    return [/\benglish\b/i.test(b.info ?? '') ? { ...visual, english: true } : visual];
  }
  if (lang === 'picture') return pictureVisual(lines, b.info, clean);
  if (BUSINESS.includes(lang)) return businessVisual(lang, lines, b.info, clean);
  return codeVisual(lang, lines, b.info);
}

// How many steps a block has, for the ones that can have a pause. It is at least one.
const ASKS = ['spin', 'blank'];
const stepCountOf = (v) => (ASKS.includes(v.type) ? 1 : 0) + Math.max(1, (v.type === 'flow' || v.type === 'sequence' ? v.edges : v.items ?? v.said ?? v.groups ?? v.rows ?? v.sides ?? v.states ?? v.steps ?? []).length + (v.type === 'quiz' && v.right !== undefined ? 1 : 0));

// Takes the @wait lines out of a block and remembers before which step they are.
function withWaits(lines, make) {
  const kept = [];
  const waits = {};
  const warnings = [];
  for (const line of lines) {
    const m = line.match(WAIT);
    if (!m) { kept.push(line); continue; }
    const { seconds, text } = waitIn(m[1]);
    if (!seconds) { warnings.push(text); continue; }
    const [before] = make(kept);
    const step = before?.edges?.length ?? before?.items?.length ?? 0;
    waits[step] = (waits[step] ?? 0) + seconds;
  }
  const visuals = make(kept);
  if (visuals.length) {
    visuals[0].warnings.push(...warnings);
    if (Object.keys(waits).length) visuals[0].waits = waits;
  }
  return visuals;
}

// "-(red)->" is an arrow with a color, also dashed as "-(red)-->".
const ARROW = /\s*(-\([^()]*\)--?>|-->>|->>|-->|==>|->|→)\s*/;
const arrowOf = (text) => {
  const m = /^(<?)-\(([^()]*)\)(--?>)$/.exec(text);
  return m ? { plain: m[1] + m[3], color: colorOf(m[2].trim()), said: m[2] } : { plain: text };
};
// "Client (blue)" as { text, color }. Other brackets stay a part of the text.
function colored(text) {
  const m = /^(.*?)\s*\(([a-z]+|#[0-9a-f]{3,6})\)$/i.exec(text.trim());
  const color = m && colorOf(m[2]);
  return color ? { text: m[1], color } : { text };
}
// "boxes{blue} arrows{red}" after ```flow is for everything without its own color.
function flowColors(info, warnings) {
  const out = {};
  for (const [, what, said] of (info ?? '').matchAll(/(boxes|arrows)\s*\{([^}]*)\}/gi)) {
    const color = colorOf(said.trim());
    if (color) out[what.toLowerCase()] = color;
    else warnings.push(`No color is called "${said}". ${COLOR_HELP}`);
  }
  return out;
}
const COLOR_HELP = `Colors: ${COLORS.join(', ')}, or your own such as #2f7fd6.`;

function diagram(type, lines, mermaid, info) {
  const warnings = [];
  const all = mermaid ? {} : flowColors(info, warnings);
  const colors = new Map();
  const labels = new Map();
  const edges = [];
  const node = (raw) => {
    const { text: s, color } = mermaid ? { text: raw.trim() } : colored(raw);
    if (mermaid && type === 'flow') {
      const m = s.match(/^([^\s[({]+)[[({]+"?(.+?)"?[\])}]+$/);
      if (m) { labels.set(m[1], m[2]); return m[1]; }
    }
    // ":database: DB" and "DB" are the same box. Icons and colors are looks.
    const id = plain(s) || s.replace(/^:([a-z0-9-]+):$/, (_, icon) => `:${silent(icon)}:`);
    if (!labels.has(id) || (labels.get(id) === id && s !== id)) labels.set(id, s);
    if (color) colors.set(id, color);
    return id;
  };

  for (const line of lines) {
    const l = line.trim().replace(/;$/, '');
    if (!l || l.startsWith('%%') || l.startsWith('#')) continue;
    const alias = type === 'sequence' && l.match(/^(?:participant|actor)\s+(\S+)(?:\s+as\s+(.+))?$/);
    if (alias) {
      const { text, color } = colored(alias[2] ?? alias[1]);
      labels.set(alias[1], text);
      if (color) colors.set(alias[1], color);
      continue;
    }
    const parts = l.split(ARROW);
    if (parts.length < 3) {
      if (mermaid && /[[({]/.test(l) && !/^(subgraph|style|class)/.test(l)) node(l);
      else warnings.push(`Not understood: "${l}"`);
      continue;
    }
    // The label follows the last node: "A -> B: label".
    const tail = parts[parts.length - 1];
    const colon = masked(tail).search(/:(?!\/\/)/);
    let label = '';
    if (colon >= 0) {
      label = clean(tail.slice(colon + 1));
      parts[parts.length - 1] = tail.slice(0, colon);
    }
    for (let i = 0; i + 2 < parts.length; i += 2) {
      let to = parts[i + 2];
      let own = i + 4 > parts.length ? label : '';
      const arrow = arrowOf(parts[i + 1]);
      if (arrow.said !== undefined && !arrow.color) warnings.push(`No color is called "${arrow.said}". ${COLOR_HELP}`);
      const piped = to.match(/^\|([^|]*)\|\s*(.*)$/);
      if (piped) { own = clean(piped[1]); to = parts[i + 2] = piped[2]; }
      // "Client -> Server: request (red)", or ": (red)" without words.
      const words = mermaid ? { text: own } : colored(own);
      const color = words.color ?? arrow.color ?? all.arrows;
      if (!parts[i].trim() || !to.trim()) { warnings.push(`Not understood: "${l}"`); continue; }
      edges.push({ from: node(parts[i]), to: node(to), label: words.text, dashed: arrow.plain.startsWith('--') && !(mermaid && type === 'flow'), ...(color && { color }) });
    }
  }
  if (!edges.length) return [];
  const nodes = [...labels].map(([id, label]) => { const color = colors.get(id) ?? all.boxes; return { id, label: clean(label), ...(color && { color }) }; });
  if (type === 'sequence' && nodes.length > 4) warnings.push('More than 4 participants gets cramped in a video.');
  if (type === 'flow' && nodes.length > 9) warnings.push('More than 9 boxes gets cramped in a video.');
  return [{ type, nodes, edges, warnings }];
}

// Each line is one state: "5 [2] 9 : note". Brackets mark highlighted cells.
function arrayVisual(lines) {
  const states = lines.filter((l) => l.trim()).map((line) => {
    const m = line.match(/^(.*?)(?:\s+:|:\s)\s*(.*)$/);
    const seen = new Map();
    const cells = (m ? m[1] : line).trim().split(/[\s,]+/).filter(Boolean).map((tok) => {
      const on = /^\[.+\]$/.test(tok);
      const value = on ? tok.slice(1, -1) : tok;
      const n = (seen.get(value) ?? 0) + 1;
      seen.set(value, n);
      return { value, on, key: `${value}#${n}` }; // the key lets a cell slide when it moves
    });
    return { cells, note: m ? clean(m[2]) : '' };
  }).filter((s) => s.cells.length);
  if (!states.length) return [];
  const big = states.some((s) => s.cells.length > 10);
  return [{ type: 'array', states, warnings: big ? ['More than 10 cells will look small.'] : [] }];
}

// Each line is one moving drawing: "server: API". The label is optional. Arrows
// connect drawings: "server: API -> database", "-->" is dashed, "<->" goes both ways.
const LINK = /\s*(<?-\([^()]*\)--?>|<--?>|↔|-->>|->>|-->|==>|->|→)\s*/;
function motionVisual(lines) {
  const items = [];
  const links = [];
  const warnings = [];
  // "dog-v2: Rex" is the dog in the 2D design, "dog-v3" in the anime one.
  const read = (said) => {
    const [usual, design] = designOf(emojiName(said));
    const item = readUsual(usual);
    return item && design ? { ...item, design } : item;
  };
  const readUsual = (said) => {
    let text = withSign(said); // "letter က: ...", "7: ..." and "🐍: ..."
    // "snake(sound): Cobra" is the same as "snake: Cobra (sound)".
    const [asked, before] = /^(:?[a-z][a-z0-9 /-]*:?)\s*\(sound\)\s*/i.exec(text) ?? [];
    const loud = !!asked && !!soundOf(motionFor(before.replace(/^:|:$/g, '').replace(/-pic$/i, '')) ?? '');
    if (loud) text = `${/^:/.test(text.slice(asked.length)) ? before.replace(/:$/, '') : before} ${text.slice(asked.length)}`.trim();
    const own = lessonLine(text, motionFor, clean); // "flashcard: orange"
    if (own) {
      if (own.warn && !warnings.includes(own.warn)) warnings.push(own.warn);
      return own.item;
    }
    // "pipeline "Lint, Test, Ship": CI/CD (blue, 1.5x)": words inside the drawing, a
    // label, and a color and speed. "(5s)" alone is a part of the label.
    const about = /^:?([a-z][a-z0-9 /-]*)/i.exec(text)?.[1].trim() ?? '';
    const one = motionFor(about) ?? anyoneFor(about)?.deed;
    const set = settings(text, !!one && isPerson(one), !!one && !!soundOf(one));
    const { seconds, ...look } = set?.look ?? {};
    const chosen = Object.keys(look).length > 0;
    if (loud) look.sound = true;
    const m = (chosen ? set.text : text).match(/^:?([a-z][a-z0-9 /-]*?)\s*(?:["“]([^"“”]*)["”]\s*)?(?::\s*(.*))?$/i);
    const unknown = m && !motionFor(m[1]) ? anyoneFor(m[1]) : null; // "Su using phone"
    const name = m && (motionFor(m[1]) ?? unknown?.deed);
    if (!name) return name;
    if (unknown) warnings.push(`No character is called "${unknown.who}", so anyone does it. Put a character first and the name last, such as girl ${m[1].trim().split(/\s+/).slice(unknown.who.split(' ').length).join(' ')}: ${unknown.who}`);
    const drawing = name.split(' ').at(-1);
    const usual = Object.hasOwn(WORDS, drawing) ? WORDS[drawing] : [];
    // "calculator: 7 - 4" has a value, and "api: POST 201 = Sign up" a label too.
    let label = m[3] ?? '';
    const [, first, rest] = /^(.*\S)\s+=\s+(.+)$/.exec(label) ?? [];
    let value = first ? readValue(drawing, first) : null;
    if (value) label = /^[-−]?[\d.]+$/.test(rest) ? '' : rest; // "7 - 4 = 3" is worked out anyway
    else if ((value = readValue(drawing, label))) label = '';
    const inside = value ? null : readValue(drawing, m[2]); // calculator "7 - 4": Cost
    if (inside) return { name, label: clean(label), ...inside, ...look };
    const words = m[2]?.split(',').map((w) => clean(w.trim())).slice(0, usual.length) ?? [];
    const warn = (w) => { if (!warnings.includes(w)) warnings.push(w); };
    if (m[2]?.trim() && !usual.length && VALUES[drawing]) warn(`Could not use "${m[2]}" for ${m[1]}. ${VALUES[drawing].note} Such as ${m[1]}: ${VALUES[drawing].examples[0]}`);
    else if (m[2]?.trim() && !usual.length) warn(`"${m[1]}" has no words to change. For a text below it write: ${m[1]}: ${m[2]}`);
    else if (m[2]?.split(',').length > usual.length) warn(`"${m[1]}" has room for ${usual.length} ${usual.length > 1 ? 'words' : 'word'}: ${usual.join(', ')}`);
    if (chosen && seconds) warn('Seconds in ( ) are for the English drawings. For this one use a speed such as 1.5x, or @time for the scene.');
    return { name, label: clean(label), ...(words.some(Boolean) && { words }), ...value, ...look };
  };
  for (const line of lines.map((l) => l.trim()).filter(Boolean)) {
    const parts = line.split(LINK);
    const names = parts.filter((_, i) => i % 2 === 0);
    const found = names.map(read);
    // An arrow can also be part of a label, as in "script: a -> b".
    const whole = names.length > 1 && names[0].includes(':') && names.some((text, i) => text && !found[i]) ? read(line) : null;
    if (whole || names.length === 1) {
      const item = whole ?? found[0];
      if (item) items.push(item);
      else warnings.push(`No moving drawing for "${line}". See Motion in the format guide.`);
      continue;
    }
    let last = -1;
    found.forEach((item, i) => {
      if (!item) {
        if (names[i]) warnings.push(`No moving drawing for "${names[i]}". See Motion in the format guide.`);
        last = -1;
        return;
      }
      // The same drawing on another line is the same one, so arrows can branch and return.
      let at = items.findIndex((x, k) => k !== last && x.name === item.name && x.design === item.design && (!item.label || x.label === item.label) && (!item.own || JSON.stringify(x.own) === JSON.stringify(item.own)) && (!item.words || String(x.words) === String(item.words)) && (!item.values || JSON.stringify(x.values) === JSON.stringify(item.values)));
      if (at < 0) at = items.push(item) - 1;
      else if (item.sound) items[at].sound = true;
      const { plain: arrow = '', color, said } = arrowOf(parts[i * 2 - 1] ?? '');
      if (said !== undefined && !color) warnings.push(`No color is called "${said}". ${COLOR_HELP}`);
      if (last >= 0) links.push({ from: last, to: at, ...(arrow.startsWith('--') && { dashed: true }), ...(/^[<↔]/.test(arrow) && { both: true }), ...(color && { color }) });
      last = at;
    });
  }
  if (!items.length && !warnings.length) warnings.push('Write the name of a drawing on each line. See Motion in the format guide.');
  if (items.length > 6) warnings.push('More than 6 moving drawings will look small.');
  return [{ type: 'motion', items, ...(links.length && { links }), warnings }];
}

const LINES = /^(\d+)(?:-(\d+))?$/;

function codeVisual(lang, lines, info) {
  // {1-2} steps through lines, good{3} and bad{4} mark right and wrong ones, size{60} sets the font size.
  // Other ways to write the size work too: "size {60}", "size=60", "Size: 60".
  if (lang === 'size' && info.startsWith('{')) [lang, info] = ['', `size${info}`]; // no language
  let asked;
  info = info.replace(/(^|[\s}])size\s*(?:\{([^}]*)\}|[:=]\s*([^\s{]*))/gi, (_, before, a, b) => { asked ??= (a ?? b).trim(); return `${before} `; });
  const pick = (re) => (info.match(re)?.[1] ?? '').split(',').map((g) => g.trim().match(LINES)).filter(Boolean)
    .map((m) => [+m[1], +(m[2] ?? m[1])]).filter(([a, b]) => a >= 1 && a <= b && a <= lines.length);
  while (lines.length && !lines[0].trim()) lines = lines.slice(1);
  while (lines.length && !lines.at(-1).trim()) lines = lines.slice(0, -1);
  if (!lines.length) return [];
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
  lines = lines.map((l) => l.slice(indent).replace(/\t/g, '  ').trimEnd());
  const groups = pick(/(?:^|\s)\{([^}]*)\}/);
  const expand = (ranges) => ranges.flatMap(([a, b]) => lines.map((_, i) => i + 1).slice(a - 1, b));
  const signed = (sign) => (lang === 'diff' ? lines.flatMap((l, i) => (l.startsWith(sign) ? [i + 1] : [])) : []);
  const good = [...expand(pick(/\bgood\{([^}]*)\}/)), ...signed('+')];
  const bad = [...expand(pick(/\bbad\{([^}]*)\}/)), ...signed('-')];
  const warnings = [];
  const px = /^(\d+)(?:px)?$/i.exec(asked ?? '')?.[1];
  const size = px >= CODE_SIZE.min && px <= CODE_SIZE.max ? +px : null;
  if (asked !== undefined && !size) warnings.push(`size{${asked}} is not used. Write a number from ${CODE_SIZE.min} to ${CODE_SIZE.max}, such as size{60}.`);
  if (lines.length > 40) warnings.push('More than 40 lines of code scroll by quickly. Divide them over two scenes.');
  if (Math.max(...lines.map((l) => l.length)) > 52) warnings.push('Long code lines will wrap. Lines under 34 characters stay whole in portrait.');
  return [{ type: 'code', lang, lines, groups, ...(good.length && { good }), ...(bad.length && { bad }), ...(size && { size }), warnings }];
}

// Carries recordings across edits. `old` is [{ scene, take }]; `orphans` holds
// takes whose scene is currently missing, so cut-and-paste or undo restores them.
export function alignTakes(old, scenes, orphans = []) {
  const pool = [...old.filter((o) => o.take), ...orphans];
  const takes = scenes.map(() => null);
  const claim = (i, test) => {
    if (takes[i]) return;
    const k = pool.findIndex(test);
    if (k >= 0) takes[i] = pool.splice(k, 1)[0].take;
  };
  scenes.forEach((s, i) => claim(i, (o) => o.scene.raw === s.raw));
  scenes.forEach((s, i) => s.narration && claim(i, (o) => o.scene.narration === s.narration));
  scenes.forEach((s, i) => s.heading && claim(i, (o) => o.scene.heading === s.heading && o.scene.visual.type === s.visual.type));
  // Same number of scenes: whatever is left was edited in place.
  if (old.length === scenes.length) scenes.forEach((s, i) => old[i].take && claim(i, (o) => o === old[i]));
  return { takes, orphans: pool.slice(0, 50) };
}
