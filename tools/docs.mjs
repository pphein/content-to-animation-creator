// Writes the documentation of everything a script can have, in English and in Burmese:
// docs/USAGE.md and docs/USAGE.my.md, and the same as pages in the app, public/help/docs.html
// and docs.my.html. Run it with npm run docs. The examples, names and notes come from the app
// itself, so run it again after changing them. A changed English text needs its Burmese one
// in docs-my.mjs. test/docs.test.mjs tells you when one of these is needed.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ANIMAL_SOUNDS } from '../public/animal-sounds.js';
import { SPEAKERS, FEELINGS } from '../public/cast.js';
import { DEVOPS_TOPICS } from '../public/devops.js';
import { FOOTBALL_TOPICS } from '../public/football-guide.js';
import { ENGLISH_TOPICS } from '../public/english.js';
import { FONTS } from '../public/fonts.js';
import { COLOR_MEANING, FONT_USE, LANGUAGES, MOTION_USE, PATTERN_USE, PLACE_USE, SAY_ACTION, SEASON_USE, SECTIONS, STYLE_USE, THEME_USE, TRANSITION_USE } from '../public/guide.js';
import { DOCS, STEPS } from '../public/help.js';
import { ICON_GROUPS } from '../public/icons.js';
import { HAIR, HATS, MOODS } from '../public/lesson.js';
import { PATTERNS, PLACES, STYLES, THEMES } from '../public/look.js';
import { DEEDS, DOERS, MOTION_GROUPS } from '../public/motion.js';
import { VALUES } from '../public/motion-values.js';
import { WORDS } from '../public/motion-words.js';
import { markFor, isSign } from '../public/motion-signs.js';
import { PICTURE_MODES } from '../public/pictures.js';
import { SEASONS } from '../public/season.js';
import { TOPICS } from '../public/software.js';
import { SHORTCUTS } from '../public/suggest.js';
import { TEMPLATES } from '../public/templates.js';
import { TRANSITIONS } from '../public/transitions.js';
import { MY } from './docs-my.mjs';

// The text in the language that is being written. Names, examples and what is on the
// buttons of the app are the same in both.
let lang = 'en';
export const missing = new Set(); // English texts without a Burmese one
const T = (text) => {
  if (lang === 'en' || !text) return text;
  if (!Object.hasOwn(MY, text)) missing.add(text);
  return MY[text] ?? text;
};
// The name of an example, with its English name, as it is in the guide.
const title = (text) => (T(text).toLowerCase().includes(text.toLowerCase()) ? T(text) : `${T(text).replace(/ \([^)]*\)$/, '')} (${text})`);

const cell = (text) => String(text ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => [`| ${head.map(T).join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
// A name in code, also one that has a backtick in it.
const code = (text) => (/`/.test(text) ? `\`\` ${text} \`\`` : `\`${text}\``);
// Signs such as * and < in a note are shown as they are.
const note = (text) => text.replace(/[*_<>`]/g, (c) => `\\${c}`);
const examples = (list) => list.map((x) => `**${note(title(x.title))}${lang === 'en' ? '.' : '။'}** ${note(T(x.note ?? ''))}\n\n\`\`\`\`text\n${x.text}\n\`\`\`\``).join('\n\n');
const uses = (names, use) => table(['Name', 'Looks like', 'Good for'], Object.entries(names).map(([id, x]) => [code(id), x.name ?? x, T(use[id])]));
const fold = (title, body) => `<details>\n<summary>${title}</summary>\n\n${body}\n\n</details>`;
const say = (name) => SAY_ACTION[name] ?? name;

const APP = [
  ['Write', [
    ['New video', 'Starts from Blank or from a template'], ['Insert', 'The buttons above the script add an example of each block. Business has a menu with more'],
    ['Find', 'Finds and replaces in the script (Ctrl+F, Ctrl+H)'], ['Format guide', 'Every block with a preview and an Insert button. Copy for AI copies instructions, so that an AI chat can write a script for you'],
    ['/ and @', 'List all blocks, and all settings of a scene. Typing them at the start of a line does the same, see Shortcuts'], ['Suggestions', 'While you type, : finds icons and drawings, and { finds colors'], ['Delete', 'Deletes videos with their recordings, for good'],
  ]],
  ['Above and below the preview', [
    ['Portrait, Landscape, Square, Feed', 'The shape of the video: 9:16, 16:9, 1:1 or 4:5. It can be changed at any time'], ['Play', 'Plays from here (Space)'], ['Scenes', 'All scenes with their length. Click one to jump to it and to its text'],
  ]],
  ['Voice of a scene', [
    ['Auto voice', 'Reads this scene. Auto voice for all scenes, in the Sound tab, reads the whole video'], ['Record', 'Records your own voice (R). Press Space each time the next item should appear'], ['Use audio file', 'Uses a recording that you already have'],
    ['Voice color, Tone', 'Change how your recording sounds. Listen plays it, and Original voice brings it back'], ['Scene time', 'How many seconds the scene lasts. Automatic goes back to the usual length'],
  ]],
  ['Design', [
    ['Colors, Background color, Pattern, Style, Font', 'The look of the whole video. The lists are below'], ['Scene transition', 'How scenes change'], ['Season effect', 'Small moving things behind the video. Use its colors changes to a theme that fits'],
    ['Captions', 'Word by word lights up each word while it is read'], ['Loop ending', 'The end goes back to the first picture'], ['Series', 'A number such as Day 1/30. Make next part starts the next video with the same look'],
    ['Preview guide', 'Shows where phone apps put their buttons. It is never in the exported video'], ['Brand name, Logo', 'On every scene, with a position, or as a watermark'], ['Code font size', 'For all code blocks'],
  ]],
  ['Sound', [
    ['Auto voice, Speed, Pitch', 'The voice that reads your script'], ['Auto sync', 'Makes automatic voices again when their text changes'], ['Pronunciation', 'How to say words that the auto voice says wrong'],
    ['Music, Music volume', 'Calm, Focus, Upbeat or your own file. It gets quieter while someone speaks'], ['Change on the beat', 'Scenes change with the music'], ['Sound effects', 'Soft sounds when scenes and items appear. Animal sounds do not depend on it'],
  ]],
  ['Finish', [
    ['Export MP4', 'Makes the video and downloads it. Save keeps it in the app, and Thumbnail downloads its first picture'], ['Post text', 'Words and hashtags for TikTok, Instagram or Facebook'], ['Swipe post', 'A picture of each scene, for a post that people swipe through'],
  ]],
];

const topics = (list) => table(['Topic', 'Theme', 'Moving drawings', 'Scripts in New video'], Object.values(list).map((t) => [t.name, code(t.theme), t.motions.map((m) => say(m)).join(', '), t.templates.join(', ')]));

// Every section: [title, text].
function sectionsOf(language) {
  lang = language;
  const parts = [];
  const add = (name, ...body) => parts.push([name, body.filter(Boolean).join('\n\n')]);
  const heading = (name) => `### ${T(name)}`;
  const of = (name) => examples(SECTIONS[name]);

  add('Make a video', STEPS.slice(1).map((s, i) => `${i + 1}. **${T(s.title)}${lang === 'en' ? '.' : '။'}** ${note(T(s.text))}`).join('\n'), T('Click **Watch me** in the app to see these steps in a short video.'));
  add('The app', ...APP.map(([name, rows]) => `### ${T(name)}\n\n${table(['Where', 'What it does'], rows.map(([a, b]) => [`**${a}**`, note(T(b))]))}`));
  // The first line that it writes, without the place of the cursor.
  const first = (insert) => (insert.startsWith('| ') ? insert : insert.replace('|', '')).split('\n')[0].trim();
  const shortcuts = (sign) => table(['Type', 'What it adds', 'Starts with'], SHORTCUTS[sign].map((x) => [code(sign + x.label), T(x.note), code(first(x.insert))]));
  add('Shortcuts', T('Type `/` or `@` at the start of a line in the script, or click the **/** and **@** buttons above it. Keep typing to search, such as `/quiz`. Choose with **↑ ↓**, insert with **Enter** or **Tab**, and close with **Esc**.'),
    T('On this page, type `/` or `@` in the search box, and choose one to go to its example.'),
    `${heading('Blocks')}: \`/\``, T('In a `motion`, `dialogue` or `picture` block, `/` lists drawings, characters or your pictures instead.'), shortcuts('/'),
    `${heading('Settings')}: \`@\``, T('In a `motion`, `flow` or `sequence` block, only `@wait` is possible.'), shortcuts('@'));
  add('Basics', T('Paragraphs are what you say. Everything else is what people see.'), of('Basics'));
  add('Settings in the text', T('Each one is on its own line. `@time`, `@theme` and the others of the look go under a heading, and change only that scene.'),
    table(['Setting', 'What it does'], [
      ['`@time 8`', 'The scene lasts 8 seconds (2 to 300). A longer voice is never cut off'], ['`@wait 2`', 'A pause of 0.5 to 30 seconds, in a group or inside a motion, flow or sequence block'],
      ['`@group` … `@end`', 'Several blocks in one scene. `@group view` shows them without reading them aloud'], ['`@view`', 'Shows the next block without reading it aloud'],
      ['`@theme ocean`', 'Colors, see [Themes](#themes-patterns-styles-and-fonts)'], ['`@background #0E4430`', 'Any background color'], ['`@pattern`, `@style`, `@font`', 'The names are in the same lists'],
      ['`@transition zoom`', 'How this scene begins, see [Transitions and seasons](#transitions-and-seasons)'], ['`@season thingyan`', 'A season effect. `@season none` leaves it out'],
    ].map(([a, b]) => [a, T(b)])));
  add('Several blocks in one scene', of('Several blocks in one scene'));
  add('Icons and drawings in text', T('Write `:name:` anywhere in your text.'), of('Icons'), of('Drawings in any text'),
    fold(T('All {n} icons').replace('{n}', Object.values(ICON_GROUPS).flat().length), Object.entries(ICON_GROUPS).map(([group, names]) => `**${T(group)}:** ${names.map(code).join(', ')}`).join('\n\n')));
  add('Animal sounds', T('Animals are silent until you write `(sound)` after one. The sound starts when the animal appears. Listen to all of them in **Format guide → Drawings**.'),
    table(['Where', 'Silent', 'With sound'], [[T('Any text'), '`:snake:` or 🐍', '`:snake:(sound)` or `🐍(sound)`'], [T('A `motion` block'), '`snake: Cobra`', '`snake: Cobra (sound)` or `snake(sound): Cobra`'], [T('With a color and a speed'), '`snake: Cobra (green, slow)`', '`snake: Cobra (green, sound, slow)`']]),
    fold(T('All {n} animals and their sounds').replace('{n}', Object.keys(ANIMAL_SOUNDS).length), table(['Animal', 'Sound'], Object.entries(ANIMAL_SOUNDS).map(([name, sound]) => [code(name), T(sound)]))));
  add('Colors', of('Colors'), table(['Color', 'Good for'], Object.entries(COLOR_MEANING).map(([name, use]) => [code(name), T(use)])));
  add('Code', `${T('Write the language after the three backticks:')} ${LANGUAGES.split(/[ ,]+/).filter(Boolean).map(code).join(', ')}${lang === 'en' ? '.' : '။'} ${T('Others work too.')}`, of('Code'));
  add('Moving drawings', T('They go in a `motion` block, one on each line, as `name: label`.'), of('Moving drawings'),
    heading('Settings in brackets'), table(['Setting', 'Write'], [
      [T('Color'), T('A color name, or your own such as `#2f7fd6`')], [T('Speed'), T('`slow`, `fast`, or `0.3x` to `3x`')], [T('Sound'), T('`sound`, for animals')], [T('Face'), Object.keys(MOODS).map(code).join(', ')],
      [T('Hair'), HAIR.map((h) => code(['bob', 'bun', 'pigtails', 'bald'].includes(h) ? h : `${h} hair`)).join(', ')], [T('On the head'), ['glasses', ...HATS].map(code).join(', ')],
    ]),
    heading('Drawings that take a value'), table(['Drawing', 'Such as', 'What it takes'], Object.entries(VALUES).map(([name, v]) => [code(say(name)), code(`${say(name)}: ${v.examples[0]}`), T(v.note)])),
    fold(T('Words inside drawings, for you to replace'), table(['Drawing', 'Its words'], Object.entries(WORDS).map(([name, words]) => [code(say(name)), words.join(', ')]))),
    fold(T('All moving drawings'), Object.entries(MOTION_GROUPS).map(([group, names]) => (names.some(isSign) ? `**${T(group)}:** ${names.map((n) => code(`:${markFor(n)}:`)).join(', ')}` : `**${T(group)}**\n\n${table(['Name', 'What you see'], names.map((n) => [code(say(n)), T(MOTION_USE[n])]))}`)).join('\n\n')));
  add('Actions', `${T('Someone does something. Put a person or an animal in front: `girl typing: Su`. Every one of these can do every action:')} ${DOERS.map(code).join(', ')}${lang === 'en' ? '.' : '။'}`, of('Actions'),
    fold(T('All {n} actions').replace('{n}', DEEDS.length), DEEDS.map((d) => code(say(d))).join(', ')));
  add('Cartoons', T('People, animals and things like in a comic: flat colors of your theme, hard shadows and loose hair. Write -v4 after any name, in motion blocks, actions, dialogues and text.'), of('Cartoons'));
  add('Dialogue', T('Characters talk in a `dialogue` block, as `character Name (feeling, action): words`.'), of('Dialogue'), `**${T('Characters')}:** ${Object.keys(SPEAKERS).map(code).join(', ')}`, `**${T('Feelings')}:** ${Object.keys(FEELINGS).map(code).join(', ')}`);
  add('Diagrams', of('Diagrams'));
  add('Pictures', T('Click **Picture** to add your photos. In a `picture` block, write one name on each line, and a caption after the colon if you like. The style follows the word `picture`: ` ```picture grid `. **Picture → Insert all** writes the block for you.'),
    table(['Style', 'What it does'], [[T('(none)'), T('One after the other, with a slow zoom')], ...Object.entries(PICTURE_MODES).map(([mode, use]) => [code(mode), T(use)])]),
    T('With more than 9 pictures in `grid` or `circle`, or more than 5 in `mosaic` or `list`, the video scrolls to the next ones by itself. In `gallery` the small pictures slide sideways when there are more than 7. For more time, write `@time 30` under the block.'),
    of('Your own pictures'), heading('Several pictures together'), of('Several pictures together'), heading('Camera moves'), of('Camera moves'), heading('Screenshots'), of('Screenshots'));
  add('Business and trends', heading('Business'), of('Business'), heading('Workflow'), of('Workflow'), heading('Marketing'), of('Marketing'), heading('TikTok and Facebook'), of('TikTok and Facebook trends'), heading('Instagram'), of('Instagram trends'), heading('Start your own trend'), of('Start your own trend'));
  add('Topics', heading('Software'), topics(TOPICS), heading('DevOps, SRE and platform'), topics(DEVOPS_TOPICS), of('DevOps flows'), heading('Teaching English'), topics(ENGLISH_TOPICS), of('English lessons'));
  add('Football', T('For the Premier League and the cups of Europe: results, tables, line-ups, players and rules.'), T('Badges and trophies are our own drawings in the colors of the clubs, because the real ones are trademarks. To show a badge that you may use, name the file like the club, such as `arsenal-badge.png`, and add it with Picture. It replaces our badge everywhere in that video.'), of('Football'), topics(FOOTBALL_TOPICS));
  add('Backgrounds', T('Painted places behind your scenes, in the colors of your theme. Choose Place in Design for the whole video, or write @place under a heading for one scene. A place is used instead of the pattern.'), uses(PLACES, PLACE_USE), of('Backgrounds'));
  add('Themes, patterns, styles and fonts', T('Choose them in **Design** for the whole video, or write one under a heading for that scene.'),
    `${heading('Themes')}: \`@theme\``, uses(THEMES, THEME_USE), `${heading('Patterns')}: \`@pattern\``, uses(PATTERNS, PATTERN_USE), `${heading('Styles')}: \`@style\``, uses(STYLES, STYLE_USE), `${heading('Fonts')}: \`@font\``, uses(FONTS, FONT_USE));
  add('Transitions and seasons', `${heading('Transitions')}: \`@transition\``, uses(TRANSITIONS, TRANSITION_USE), `${heading('Seasons')}: \`@season\``, uses(SEASONS, SEASON_USE));
  const groups = [...new Set(TEMPLATES.map((t) => t.group))];
  add('Templates', T('**New video** has these scripts to start from.'), table(['Group', 'Scripts'], groups.map((g) => [g, TEMPLATES.filter((t) => t.group === g).map((t) => t.name).join(', ')])));
  const last = ['Keyboard', 'If something goes wrong'];
  for (const [name, rows] of DOCS.filter(([x]) => last.includes(x))) add(name, name === 'Keyboard' ? table(['Key', 'What it does'], rows.map(([a, b]) => [note(a), note(T(b))])) : table(['Problem', 'What to do'], rows.map(([a, b]) => [note(T(a)), note(T(b))])));

  return parts;
}

const INTRO = 'Everything that a script can have, with an example of each. In the app, **Format guide** shows the same examples moving, with a button to insert them.';
const TRY = '**Edit & Preview** on an example opens it in an editor with its video. Change it as you like: your script stays the same. **Copy** takes what you wrote.';
const MADE = '<!-- Made by tools/docs.mjs from the app itself. Do not edit it here: run npm run docs. -->';

export function usage(language = 'en') {
  const parts = sectionsOf(language);
  const other = lang === 'en' ? '[မြန်မာဘာသာ](USAGE.my.md)' : '[English](USAGE.md)';
  // Burmese headings keep the English names in their links.
  const mark = (name) => (lang === 'en' ? '' : `<a id="${slug(name)}"></a>\n\n`);
  return `${MADE}\n\n# ${T('How to use the app')}\n\n${other}\n\n${T(INTRO)} ${T('How to install the app is in the [README](../README.md).')}\n\n${
    parts.map(([name]) => `- [${T(name)}](#${slug(name)})`).join('\n')}\n\n${parts.map(([name, body]) => `${mark(name)}## ${T(name)}\n\n${body}`).join('\n\n')}\n`;
}

// ---- the page in the app ----

const safe = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (title) => title.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
// The id of a Burmese heading is the English one, so that links work in both languages.
const names = new Map(Object.entries(MY).map(([en, my]) => [my, en]));
const english = (heading) => {
  const [, name, sign = ''] = /^(.+?)(: `.*`)?$/.exec(heading);
  return (lang === 'en' ? name : names.get(name) ?? name) + sign;
};
// Code, bold, links and signs after a backslash.
function inline(text) {
  const kept = [];
  const keep = (html) => `\0${kept.push(html) - 1}\0`;
  const html = safe(text.replace(/\\([*_<>`|])/g, (_, c) => keep(safe(c))).replace(/`` (.+?) ``|`([^`]+)`/g, (_, a, b) => keep(`<code>${safe(a ?? b)}</code>`)))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(#([^)]+)\)/g, '<a href="#doc-$2">$1</a>');
  // Something kept can be inside something else that was kept.
  let out = html;
  while (/\0\d+\0/.test(out)) out = out.replace(/\0(\d+)\0/g, (_, i) => kept[i]);
  return out;
}
// The ids start with doc-, because the app has its own #templates and others in style.css.
// Only what usage() writes: headings, paragraphs, lists, tables, examples and <details>.
function toHtml(markdown) {
  const lines = markdown.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const block = (test) => { const from = i; while (i + 1 < lines.length && test(lines[i + 1])) i++; return lines.slice(from, i + 1); };
    const heading = /^(#{1,3}) (.+)$/.exec(line);
    if (!line.trim() || line.startsWith('<!--')) continue;
    if (line.startsWith('````')) {
      const end = lines.indexOf('````', i + 1);
      if (end < 0) throw new Error(`An example has no end: ${lines[i + 1]}`);
      out.push(`<div class="example"><div class="tools"><button type="button" class="copy">Copy</button><button type="button" class="open" aria-expanded="false">${safe(T('Edit & Preview'))}</button></div><pre>${safe(lines.slice(i + 1, end).join('\n'))}</pre></div>`);
      i = end;
    } else if (heading) out.push(`<h${heading[1].length} id="doc-${slug(english(heading[2]))}">${inline(heading[2])}</h${heading[1].length}>`);
    else if (/^<\/?(details|summary)/.test(line)) out.push(line);
    else if (line.startsWith('|')) {
      const rows = block((l) => l.startsWith('|')).map((l) => l.slice(2, -2).split(/(?<!\\)\s\|\s/));
      const tr = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${inline(c.trim())}</${tag}>`).join('')}</tr>`;
      out.push(`<div class="table"><table><thead>${tr(rows[0], 'th')}</thead><tbody>${rows.slice(2).map((r) => tr(r, 'td')).join('')}</tbody></table></div>`);
    } else if (/^\d+\. /.test(line)) out.push(`<ol>${block((l) => /^\d+\. /.test(l)).map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    else out.push(`<p>${inline(line)}</p>`);
  }
  return out.join('\n');
}

export function page(language = 'en') {
  const sections = sectionsOf(language).map(([name, body]) => ({ name, html: toHtml(`## ${T(name)}\n\n${body}`) }));
  return `<!doctype html>
${MADE}
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T('Documentation')} - Content to animation</title>
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="docs.css">
</head>
<body>
<nav aria-label="${T('Contents')}">
<a class="home" href="/">← ${T('Back to the app')}</a>
<h1>${T('Documentation')}</h1>
<p class="languages">${[['en', 'English', 'docs.html'], ['my', 'မြန်မာ', 'docs.my.html']].map(([id, name, file]) => `<a href="${file}" lang="${id}" hreflang="${id}"${id === lang ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</p>
<input id="find" type="search" placeholder="${T('Search, or type / or @')}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="signs" aria-autocomplete="list" aria-label="${T('Search in the documentation')}">
<div class="signs"><button type="button" data-sign="/">/ ${T('Blocks')}</button><button type="button" data-sign="@">@ ${T('Settings')}</button></div>
<ul id="signs" role="listbox" aria-label="${T('Shortcuts')}" hidden></ul>
<p id="found" role="status"></p>
<ul id="contents">
${sections.map(({ name }) => `<li><a href="#doc-${slug(name)}">${safe(T(name))}</a></li>`).join('\n')}
</ul>
</nav>
<main>
<p>${inline(T(INTRO))}</p>
<p>${inline(T(TRY))}</p>
${sections.map(({ html }) => `<section>\n${html}\n</section>`).join('\n')}
</main>
<script src="docs.js"></script>
</body>
</html>
`;
}

const ROOT = path.resolve(import.meta.dirname, '..');
if (process.argv[1] === import.meta.filename) {
  mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  for (const [id, end] of [['en', ''], ['my', '.my']]) {
    writeFileSync(path.join(ROOT, 'docs', `USAGE${end}.md`), usage(id));
    writeFileSync(path.join(ROOT, 'public', 'help', `docs${end}.html`), page(id));
  }
  if (missing.size) {
    console.error(`${missing.size} texts have no Burmese version in tools/docs-my.mjs:\n${[...missing].join('\n')}`);
    process.exitCode = 1;
  } else console.log('The documentation is ready in English and Burmese');
}
