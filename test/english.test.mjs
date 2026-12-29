import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.Path2D ??= class {};
globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { ENGLISH_EXAMPLES, ENGLISH_TOPICS, LESSON_FLOWS } = await import('../public/english.js');
const { ENGLISH_TEMPLATES } = await import('../public/templates-english.js');
const { PATTERNS, THEMES } = await import('../public/look.js');
const { MOTION_GROUPS, motionFor } = await import('../public/motion.js');
const { MOTION_USE, instructions } = await import('../public/guide.js');
const { ICONS, ICON_GROUPS } = await import('../public/icons.js');
const { parse } = await import('../public/parser.js');
const { postText } = await import('../public/post.js');
const { sourceOf, spokenParts } = await import('../public/speech.js');
const { entry } = await import('../public/timeline.js');

const block = (type, body) => parse(`\`\`\`${type}\n${body}\n\`\`\``)[0];

test('every English topic has a theme, drawings, a template and ideas', () => {
  for (const [id, t] of Object.entries(ENGLISH_TOPICS)) {
    assert.ok(THEMES[t.theme] && PATTERNS[t.pattern], id);
    for (const name of t.motions) assert.ok(motionFor(name), `${id}: ${name}`);
    assert.ok(t.examples.length >= 3 && t.ideas.length >= 4, id);
    for (const idea of t.ideas) assert.deepEqual(parse(`# ${idea}`).flatMap((s) => s.warnings), [], idea);
    assert.ok(instructions().includes(`- ${t.name}: \`@theme ${t.theme}\``), id);
  }
  assert.deepEqual(Object.values(ENGLISH_TOPICS).flatMap((t) => t.templates).sort(), ENGLISH_TEMPLATES.map((t) => t.name).sort());
});

test('English examples have no warnings, and their icons exist', () => {
  for (const { title, text } of [...ENGLISH_EXAMPLES, ...ENGLISH_TEMPLATES.map((t) => ({ title: t.name, text: t.text }))]) {
    assert.deepEqual(parse(text).flatMap((s) => s.warnings), [], title);
    for (const [, icon] of text.matchAll(/:([a-z][a-z0-9-]*):(?= )/g)) assert.ok(ICONS[icon], `${title}: ${icon}`);
  }
  for (const { text, title } of LESSON_FLOWS) assert.ok(parse(text)[0].visual.links.length, title);
  for (const name of MOTION_GROUPS['English teaching']) assert.ok(MOTION_USE[name], name);
  for (const name of ICON_GROUPS['Language lessons']) assert.ok(ICONS[name], name);
});

test('a word has its parts, in one order, and says what is wrong', () => {
  const v = block('word', 'meaning: သုံး\nword: Three\nsay: /θriː/\ntype: number\nicon: :idea:\nexample: I have three.\nnote: ရှိတယ်').visual;
  assert.deepEqual(v.items.map((i) => [i.part, i.label, i.value]), [['word', 'Three', ''], ['meaning', 'သုံး', ''], ['example', 'I have three.', 'ရှိတယ်']]);
  assert.deepEqual([v.say, v.kind, v.icon], ['/θriː/', 'number', 'idea']);
  assert.equal(block('word', 'Hello').visual.items[0].label, 'Hello');
  assert.match(block('word', 'meaning: x').warnings[0], /word:/);
  assert.match(block('word', 'word: x\nicon: nothing-here').warnings[0], /No icon/);
  assert.match(block('mistake', 'wrong: x').warnings[0], /right:/);
});

test('phrases can wait for the learner', () => {
  const { visual: v } = block('phrases', 'Hi: ဟိုင်း\nIt is 7:15 now.: ၇ နာရီ ၁၅\nrepeat: 3');
  assert.equal(v.repeat, 3);
  assert.equal(v.items.length, 2);
  const parts = spokenParts({ visual: v });
  assert.deepEqual(parts.slice(0, 3).map((p) => [p.text, p.step, !!p.english, p.wait]), [['Hi', 0, true, undefined], ['', undefined, false, 3], ['ဟိုင်း', undefined, false, undefined]]);
  assert.match(block('phrases', 'Hi: x\nrepeat: 60').warnings[0], /1 to 10/);
  // Something that only starts like it is a phrase.
  assert.equal(block('phrases', 'Repeat: ပြန်ဆိုပါ').visual.items.length, 1);
  const long = entry(block('phrases', 'Hi: x\nBye: y\nrepeat: 3'), null).dur;
  assert.ok(long > entry(block('phrases', 'Hi: x\nBye: y'), null).dur + 4);
});

test('an English voice reads the English of a lesson, also after a script', () => {
  const scene = parse('## A\n\nစကားလုံးအသစ်ပါ။\n\n```word\nword: Three\nsay: /θriː/\nmeaning: သုံး\n```')[0];
  const said = sourceOf(scene, [], 'my-MM-NilarNeural').split('\n');
  assert.equal(said.length, 3);
  assert.ok(!/en-US/.test(said[0]) && /^en-US-JennyNeural .*: Three$/.test(said[1]) && said[2] === 'သုံး', said.join('|'));
  assert.match(sourceOf(scene, [], 'my-MM-ThihaNeural'), /en-US-AndrewNeural/);
  // These voices know English, so nothing changes.
  for (const voice of ['en-US-AvaMultilingualNeural', 'en-GB-SoniaNeural']) assert.ok(!/Neural/.test(sourceOf(scene, [], voice)));
  assert.ok(!/θ/.test(said.join('')), 'phonetics are not read');
  const quiet = parse('```word\nword: Three\n```'.replace('```word', '@view\n```word'))[0];
  assert.deepEqual(spokenParts(quiet), []);
});

test('a dialogue has English voices only when it asks for them', () => {
  const lines = '\ngirl Su: Hello!\nboy Aung: Hi!\ngirl Su: မင်္ဂလာပါ\n```';
  const usual = sourceOf(parse(`\`\`\`dialogue${lines}`)[0], [], 'my-MM-NilarNeural').split('\n');
  assert.ok(usual.every((l) => l.startsWith('my-MM')));
  const english = sourceOf(parse(`\`\`\`dialogue english${lines}`)[0], [], 'my-MM-NilarNeural').split('\n');
  assert.ok(/^en-/.test(english[0]) && /^en-/.test(english[1]) && /^my-MM/.test(english[2]), english.join('|'));
  assert.notEqual(english[0].split(' ')[0], english[1].split(' ')[0]);
});

test('new names did not take over old ones', () => {
  for (const [word, name] of [['grammar', 'sentence'], ['mistakes', 'correction'], ['phonics', 'pronunciation'], ['student repeating words', 'student repeating'], ['girl raising hand', 'girl raisinghand'], ['abc', 'blocks'], ['dictionary', 'hash'], ['question', 'confused'], ['teaching', 'classroom']]) assert.equal(motionFor(word), name, word);
});

test('the text of a post has the word and its meaning', () => {
  const text = postText(parse('```word\nword: Three\nmeaning: သုံး\n```'), {}, 'facebook');
  assert.match(text, /Three = သုံး/);
  assert.match(text, /#LearnEnglish/);
});

const { OWN, changes, playTime, pluralOf, readOwn, sample, secondsOf, soundsIn, verbForms } = await import('../public/lesson.js');
const drawing = (line) => parse(`\`\`\`motion\n${line}\n\`\`\``)[0];
const only = (line) => { const s = drawing(line); assert.deepEqual(s.warnings, [], line); return s.visual.items[0]; };

test('every example of own words can be read, and written again', () => {
  for (const [name, { examples }] of Object.entries(OWN)) {
    assert.ok(examples.length >= 2 && MOTION_USE[name], name);
    for (const x of examples) assert.ok(only(sample(name, x)).own, `${name}: ${x}`);
  }
});

test('a thing can be written in three ways, with a label, a color and a speed', () => {
  for (const line of ['flashcard: orange', 'flashcard orange', 'flashcard "orange"', 'Flash card: orange']) assert.equal(only(line).own.list[0].word, 'orange', line);
  const item = only('flashcard orange: Fruit (blue, slow)');
  assert.deepEqual([item.label, item.tone, item.speed], ['Fruit', 'blue', 'slow']);
  assert.ok(secondsOf(item) > secondsOf(only('flashcard: orange')));
  assert.deepEqual(only('flashcard: cat = ကြောင်, egg').own.list, [{ word: 'cat', meaning: 'ကြောင်' }, { word: 'egg', meaning: '' }]);
  assert.equal(only('levels: B1 = Next').label, 'Next');
  assert.equal(only('teacher showing card "orange, egg": Look').name, 'teacher showingcard');
  assert.match(drawing('flashcard: qwerty').warnings[0], /No picture for "qwerty"/);
  assert.match(drawing('tenses past perfct | x').warnings[0], /Write it like this/);
});

test('labels of the lesson drawings, and all other drawings, stay as they were', () => {
  for (const [line, name, label] of [['streak: Every day', 'streak', 'Every day'], ['vocabulary: Remember', 'vocabulary', 'Remember'], ['levels: Next level', 'levels', 'Next level'], ['sentence: ဝါကျ', 'sentence', 'ဝါကျ'], ['student repeating words: Repeat', 'student repeating', 'Repeat'], ['server: Backup (5s)', 'server', 'Backup (5s)'], ['server: API (new)', 'server', 'API (new)']]) {
    const item = only(line);
    assert.deepEqual([item.name, item.label, item.own], [name, label, undefined], line);
  }
  assert.equal(drawing('flashcard: cat -> flashcard: dog\nflashcard: dog -> happy').visual.items.length, 3);
});

test('verbs, plurals and tenses are right', () => {
  for (const [verb, past, done, ing] of [['write', 'wrote', 'written', 'writing'], ['stop', 'stopped', 'stopped', 'stopping'], ['study', 'studied', 'studied', 'studying'], ['play', 'played', 'played', 'playing'], ['lie', 'lied', 'lied', 'lying'], ['see', 'saw', 'seen', 'seeing'], ['open', 'opened', 'opened', 'opening'], ['visit', 'visited', 'visited', 'visiting'], ['go home', 'went home', 'gone home', 'going home'], ['fix', 'fixed', 'fixed', 'fixing'], ['run', 'ran', 'run', 'running'], ['be', 'was', 'been', 'being'], ['agree', 'agreed', 'agreed', 'agreeing'], ['rain', 'rained', 'rained', 'raining']]) {
    const v = verbForms(verb);
    assert.deepEqual([v.past, v.done, v.ing], [past, done, ing], verb);
  }
  for (const [one, many] of [['box', 'boxes'], ['baby', 'babies'], ['boy', 'boys'], ['child', 'children'], ['knife', 'knives'], ['cat', 'cats']]) assert.equal(pluralOf(one), many);
  const all = only('tenses: all write').own.types.map((x) => x.sentence);
  assert.equal(new Set(all).size, 12);
  assert.ok(all.includes('I had been writing') && all.includes('I will have written'));
  assert.deepEqual(only('tenses: past, present progressive go').own.types.map((x) => x.sentence), ['I went', 'I am going']);
  assert.equal(only('tenses: present perfect | She has left').own.types[0].sentence, 'She has left');
});

test('phonetics are cut into sounds, and a pen finds what changed', () => {
  assert.deepEqual(soundsIn('ˈtʃiːz').map((s) => s.text), ['ˈtʃ', 'iː', 'z']);
  assert.equal(only('pronunciation /i:/ sheep: သိုး').own.list[0].phonetics, 'iː');
  assert.equal(only('pronunciation: three /θriː/').own.list[0].word, 'three');
  assert.deepEqual(changes('He is teacher', 'He is a teacher').filter((p) => p.instead !== undefined), [{ text: '', instead: 'a' }]);
  assert.deepEqual(changes('I am agree', 'I agree').filter((p) => p.instead !== undefined), [{ text: 'am', instead: '' }]);
  assert.equal(readOwn('stress', 'banana'), null);
});

test('the finished drawing stays until the scene ends', () => {
  const item = only('flashcard: orange');
  const once = secondsOf(item);
  assert.equal(playTime(item, 1, once), 1);
  assert.equal(playTime(item, once + 1, once + 2), playTime(item, once, once + 2));
  assert.equal(playTime(item, once + 1, once * 2), once + 1); // there is time for it again
  assert.equal(playTime({ name: 'server' }, 99, 3), 99);
});

test('own words are all seen, and read when they appear', () => {
  const scene = drawing('flashcard: orange = လိမ္မော်သီး, cat = ကြောင်');
  const e = entry(scene, null);
  assert.ok(e.dur >= secondsOf(scene.visual.items[0]));
  const parts = spokenParts(scene).filter((p) => p.text);
  assert.deepEqual(parts.map((p) => [p.text, !!p.english]), [['orange', true], ['လိမ္မော်သီး', false], ['cat', true], ['ကြောင်', false]]);
  assert.ok(parts.every((p, i) => !i || p.after > parts[i - 1].after));
  // Also after a short script. A length that someone chose stays.
  assert.ok(entry(parse('Hi.\n\n```motion\nflashcard: orange, cat, egg\n```')[0], { duration: 1, cues: [], auto: true }).dur > 10);
  assert.ok(entry(parse('Hi.\n@time 4\n\n```motion\nflashcard: orange, cat, egg\n```')[0], null).dur < 5);
});

const { FORMS, rateOf, rowsIn, textOf } = await import('../public/lesson.js');

test('a color, a speed and seconds can be exact', () => {
  const item = only('flashcard: orange, cat (#27d, 4s)');
  assert.deepEqual([item.tone, item.seconds, secondsOf(item)], ['#2277dd', 4, 8]);
  assert.equal(rateOf(only('spelling: orange (1.5x)')), 1.5);
  assert.equal(rateOf(only('spelling: orange (90x)')), 3);
  assert.equal(rateOf(only('flashcard (4s)')), 3.6 / 4);
  assert.equal(rateOf({ name: 'server' }), 1);
  assert.equal(only('levels: Next level (2024)').label, 'Next level (2024)');
});

test('a part of a sentence has its own color, or the whole sentence has one', () => {
  const { own, tone } = only('sentence: She | reads (verb, red) | books (, blue)');
  assert.deepEqual(own.parts, [{ text: 'She', role: '' }, { text: 'reads', role: 'verb', color: 'red' }, { text: 'books', role: '', color: 'blue' }]);
  assert.equal(tone, undefined);
  assert.equal(only('sentence: She | reads | books (blue)').tone, 'blue');
});

test('the form writes the same as people do, with a text below', () => {
  for (const drawing of Object.keys(FORMS)) {
    for (const x of OWN[drawing].examples) {
      const rows = rowsIn(drawing, x);
      if (!rows) { assert.equal(drawing, 'tenses'); continue; } // three forms of a verb have one box
      const again = textOf(drawing, rows);
      const plain = (own) => JSON.parse(JSON.stringify(own, (key, v) => (['verb', 'rest'].includes(key) ? undefined : v)));
      assert.deepEqual(plain(readOwn(drawing, again)), plain(readOwn(drawing, x)), `${drawing}: ${x} -> ${again}`);
    }
  }
  assert.equal(textOf('flashcard', [['a = b, c', 'd'], ['', '']]), 'a b c = d');
  for (const [name, { examples }] of Object.entries(OWN)) {
    const item = only(sample(name, examples[0], ['red', '2s'], 'My text'));
    assert.deepEqual([item.label, item.tone, item.seconds, !!item.own], ['My text', 'red', 2, true], name);
  }
});

test('a flashcard has a dinosaur, and helps with a misspelled word', () => {
  const card = (text) => parse(`\`\`\`motion\nflashcard: ${text}\n\`\`\``)[0].warnings;
  assert.deepEqual(card('cat = ကြောင်, dinosaur = ဒိုင်နိုဆော'), []);
  assert.deepEqual(card('cat = ကြောင်, diansaur = ဒိုင်နိုဆော'), ['No picture for "diansaur". Did you mean "dinosaur"?']);
  // Words that are right but have no picture stay as they are.
  for (const word of ['freedom', 'happiness', 'knowledge', 'yesterday', 'beautiful', 'because', 'important', 'different', 'language', 'question', 'pencils']) assert.deepEqual(card(`${word} = x`), [], word);
});
