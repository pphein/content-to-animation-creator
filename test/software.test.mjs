import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.Path2D ??= class {};
globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { TOPICS, SOFTWARE_EXAMPLES } = await import('../public/software.js');
const { SOFTWARE_TEMPLATES } = await import('../public/templates-software.js');
const { TEMPLATES } = await import('../public/templates.js');
const { PATTERNS, THEMES } = await import('../public/look.js');
const { MOTION_GROUPS, motionFor } = await import('../public/motion.js');
const { MOTION_USE, instructions } = await import('../public/guide.js');
const { highlight } = await import('../public/render.js');
const { parse } = await import('../public/parser.js');

test('every software topic has a theme, drawings, a template, a workflow and ideas', () => {
  for (const [id, t] of Object.entries(TOPICS)) {
    assert.ok(THEMES[t.theme] && PATTERNS[t.pattern], id);
    for (const name of t.motions) assert.equal(motionFor(name), name, id);
    assert.ok(t.templates.length, id);
    for (const name of t.templates) assert.ok(TEMPLATES.some((x) => x.name === name), name);
    assert.ok(t.examples.length >= 3 && t.ideas.length >= 4, id);
    for (const idea of t.ideas) assert.deepEqual(parse(`# ${idea}`).flatMap((s) => s.warnings), [], idea);
  }
  const used = Object.values(TOPICS).flatMap((t) => t.templates);
  assert.deepEqual([...used].sort(), SOFTWARE_TEMPLATES.map((t) => t.name).sort());
});

test('software examples have no warnings, and their code is whole in portrait', () => {
  for (const { title, text } of [...SOFTWARE_EXAMPLES, ...SOFTWARE_TEMPLATES.map((t) => ({ title: t.name, text: t.text }))]) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], title);
    for (const { visual: v } of scenes) if (v.type === 'code') {
      assert.ok(v.lines.length <= 12, title);
      for (const line of v.lines) assert.ok(line.length <= 42, `${title}: ${line}`);
    }
  }
});

test('the drawings for programming have a use, and people find them by other words', () => {
  for (const name of MOTION_GROUPS['Programming and frameworks']) assert.ok(MOTION_USE[name], name);
  for (const [word, name] of [['Event loop', 'eventloop'], ['async/await', 'promise'], ['React', 'components'], ['dependency injection', 'inject'], ['injection', 'syringe'], ['golang', 'goroutines'], ['SDLC', 'lifecycle'], ['Virtual DOM', 'virtualdom'], ['dependency', 'package']]) assert.equal(motionFor(word), name, word);
});

test('tags are colored in HTML, Vue and JSX, but comparisons and types are not', () => {
  const kinds = (line, lang) => highlight(line, lang).filter(([k]) => k === 'kw').map(([, s]) => s);
  assert.deepEqual(kinds('<button @click="n++">Hi</button>', 'vue'), ['<button', '</button']);
  assert.deepEqual(kinds('<User.Name /> <></>', 'jsx'), ['<User.Name', '/>', '<>', '</>']);
  assert.ok(!kinds('Array<string>', 'tsx').some((s) => s.startsWith('<')));
  assert.deepEqual(kinds('a <b', 'js'), []);
  assert.deepEqual(kinds('defer close(ch)', 'go'), ['defer']);
  assert.deepEqual(kinds('defer = 1', 'js'), []);
  assert.equal(highlight('<!-- a -->', 'html')[0][0], 'com');
  for (const line of ['<a href="x">{{ n }}</a>', "$x = $a['b'] ?? 1; // hi", '<!-- open']) for (const lang of ['html', 'php', 'jsx', 'blade']) assert.equal(highlight(line, lang).map(([, s]) => s).join(''), line);
});

test('the AI instructions name the topics', () => {
  for (const t of Object.values(TOPICS)) assert.ok(instructions().includes(`- ${t.name}: \`@theme ${t.theme}\``), t.name);
});
