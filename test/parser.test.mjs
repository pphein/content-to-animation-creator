import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse, rangeOf, alignTakes } from '../public/parser.js';
import { entry } from '../public/timeline.js';
import { codeTime, highlight, wrapParts } from '../public/render.js';

const types = (s) => parse(s).map((x) => x.visual.type);

test('plain prose becomes one spoken scene per paragraph', () => {
  const s = parse('ပထမ စာပိုဒ်။\n\nဒုတိယ စာပိုဒ်။');
  assert.deepEqual(s.map((x) => [x.visual.type, x.narration]), [['talk', 'ပထမ စာပိုဒ်။'], ['talk', 'ဒုတိယ စာပိုဒ်။']]);
});

test('paragraphs around a visual are its script', () => {
  const [s, ...rest] = parse('## H\nbefore\n\n- a\n- b\n\nafter');
  assert.equal(rest.length, 0);
  assert.equal(s.narration, 'before after');
  assert.deepEqual(s.visual.items, ['a', 'b']);
});

test('a second visual starts a new scene with the same heading', () => {
  const s = parse('## H\n- a\n\n> q');
  assert.deepEqual(s.map((x) => [x.heading, x.visual.type]), [['H', 'bullets'], ['H', 'quote']]);
});

test('long lists split and keep their numbering', () => {
  const s = parse(Array.from({ length: 8 }, (_, i) => `${i + 1}. item`).join('\n'));
  assert.deepEqual(s.map((x) => [x.visual.items.length, x.visual.from]), [[4, 1], [4, 5]]);
});

test('markdown inside a code block is left alone', () => {
  const [s] = parse('```py {2}\n# comment\n- x\n```');
  assert.deepEqual(s.visual.lines, ['# comment', '- x']);
  assert.deepEqual(s.visual.groups, [[2, 2]]);
});

test('unclosed fence does not hang or crash', () => {
  assert.deepEqual(types('```js\nlet a = 1'), ['code']);
  assert.deepEqual(types('```flow\n'), []);
});

test('flow edges, chains and labels', () => {
  const { edges } = parse('```flow\nA -> B -> C: go\nC -> A\n```')[0].visual;
  assert.deepEqual(edges.map((e) => [e.from, e.to, e.label]), [['A', 'B', ''], ['B', 'C', 'go'], ['C', 'A', '']]);
});

test('sequence replies are dashed', () => {
  const { edges } = parse('```sequence\nA -> B: hi\nB --> A: ok\n```')[0].visual;
  assert.deepEqual(edges.map((e) => e.dashed), [false, true]);
});

test('simple mermaid works', () => {
  const f = parse('```mermaid\ngraph TD\n  A[Web App] -->|calls| B(API)\n  B --> C[(DB)]\n```')[0].visual;
  assert.deepEqual(f.nodes.map((n) => n.label), ['Web App', 'API', 'DB']);
  assert.equal(f.edges[0].label, 'calls');
  const s = parse('```mermaid\nsequenceDiagram\nparticipant U as User\nU->>API: login\nAPI-->>U: token\n```')[0].visual;
  assert.deepEqual(s.nodes.map((n) => n.label), ['User', 'API']);
});

test('array states track highlights and repeated values', () => {
  const { states } = parse('```array\n[1] 1 2 : note\n1 [2] 1\n```')[0].visual;
  assert.deepEqual(states[0].cells.map((c) => [c.key, c.on]), [['1#1', true], ['1#2', false], ['2#1', false]]);
  assert.equal(states[0].note, 'note');
});

test('recordings follow their scene through edits', () => {
  const before = parse('## A\none\n\n## B\ntwo\n\n## C\nthree');
  const old = before.map((scene, i) => ({ scene, take: `t${i}` }));
  const inserted = parse('## New\nzero\n\n## A\none\n\n## B\ntwo changed\n\n## C\nthree');
  assert.deepEqual(alignTakes(old, inserted).takes, [null, 't0', 't1', 't2']);

  const cut = parse('## A\none\n\n## C\nthree');
  const r = alignTakes(old, cut);
  assert.deepEqual(r.takes, ['t0', 't2']);
  const again = alignTakes(cut.map((scene, i) => ({ scene, take: r.takes[i] })), before, r.orphans);
  assert.deepEqual(again.takes, ['t0', 't1', 't2']);
});

test('the example parses without warnings', () => {
  const s = parse(readFileSync(new URL('./samples/cache.md', import.meta.url), 'utf8'));
  assert.deepEqual(s.map((x) => x.visual.type), ['title', 'sequence', 'flow', 'code', 'array', 'table', 'bullets', 'quote']);
  assert.deepEqual(s.flatMap((x) => x.warnings), []);
});

test('a missing or stray fence does not swallow the scenes after it', () => {
  const types = (t) => parse(t).map((s) => s.visual.type);
  // Stray fence, then normal blocks.
  const stray = parse('## A\nhi\n```\n\n## B\n\n```motion\nserver\n```\n\n## C\n- x');
  assert.deepEqual(stray.map((s) => s.visual.type), ['talk', 'motion', 'bullets']);
  assert.match(stray.flatMap((s) => s.warnings).join(), /Line 3 has ```/);
  // No end: the next heading or block ends it.
  assert.deepEqual(types('## A\n```motion\nserver\n\n## B\n- x'), ['motion', 'bullets']);
  assert.deepEqual(types('## A\n```motion\nserver\n```flow\na -> b\n```\n\n## B\n- x'), ['motion', 'flow', 'bullets']);
  assert.match(parse('## A\n```motion\nserver\n\n## B\n- x')[0].warnings[0], /no end/);
  // Comments in code are not headings.
  assert.deepEqual(parse('## A\n```sh\n# one\nls\n```')[0].visual.lines, ['# one', 'ls']);
});

test('every scene knows its line in the text', () => {
  const text = '# T\n\nhi\n\nmore\n\n## A\n\nvoice\n\n```motion\nserver\n```\n\n- x\n\n---\n\n> q';
  assert.deepEqual(parse(text).map((s) => s.line), [0, 4, 6, 14, 16]);
  assert.equal(parse(text)[2].pictureLine, 10);
  assert.deepEqual(parse(`\n\`\`\`\`markdown\n${text}\n\`\`\`\``).map((s) => s.line), [2, 6, 8, 16, 18]);
});

test('finds the lines of a scene in the script', () => {
  const list = Array.from({ length: 8 }, (_, i) => `- item ${i}`).join('\n');
  const text = `# One\nHello\n\n---\n\n## Two\n${list}\n\nSpoken\n\nFirst para\n\n## Three\n\nA\n\nB\n\n`;
  const scenes = parse(text);
  const found = scenes.map((_, i) => text.slice(...rangeOf(scenes, i, text)));
  assert.equal(found[0], '# One\nHello');
  assert.equal(found[1], `## Two\n${list}\n\nSpoken\n\nFirst para`);
  assert.equal(found.at(-2), '## Three\n\nA');
  assert.equal(found.at(-1), 'B');
});

test('long code has time to scroll, and every line has a moment on the screen', () => {
  const code = (n, info = '') => parse(`## A\n\`\`\`js${info}\n${Array.from({ length: n }, (_, i) => `a${i}`).join('\n')}\n\`\`\``)[0];
  assert.ok(entry(code(30), null).dur > entry(code(3), null).dur + 5);
  const plainCode = entry(code(30), null);
  const times = plainCode.scene.visual.lines.map((_, n) => codeTime(plainCode, n));
  assert.ok(times.every((t, n) => t > 0 && t < plainCode.dur && (!n || t > times[n - 1])));
  const steps = entry(code(30, ' {1-3,20-22}'), null);
  assert.ok(codeTime(steps, 1) < steps.cues[1] && codeTime(steps, 20) > steps.cues[1]);
});

test('a code block can have its own font size', () => {
  const block = (info) => parse(`## A\n\`\`\`js ${info}\na\nb\n\`\`\``)[0];
  assert.equal(block('size{60}').visual.size, 60);
  assert.equal(block('').visual.size, undefined);
  const all = block('{1,2} size{ 72 } good{1}').visual;
  assert.deepEqual([all.size, all.groups, all.good], [72, [[1, 1], [2, 2]], [1]]);
  for (const same of ['size {60}', 'Size{60}', 'size=60', 'size: 60', 'size{60px}', '{1}size{60}']) assert.equal(block(same).visual.size, 60, same);
  assert.deepEqual(block('size {2}').visual.groups, []); // not a step
  const bare = parse('```size{60}\na\n```')[0].visual;
  assert.deepEqual([bare.lang, bare.size], ['', 60]);
  for (const bad of ['size{big}', 'size{4}', 'size{}', 'size{500}']) {
    assert.equal(block(bad).visual.size, undefined);
    assert.match(block(bad).warnings[0], /from 24 to 96/);
  }
});

test('long code lines do not break before a comma or a closing bracket', () => {
  const rows = (text, width) => wrapParts(highlight(text, 'js'), width, (s) => s.length).map((r) => r.map(([, s]) => s).join(''));
  assert.deepEqual(rows('function step6(a, b) {', 16), ['function ', '  step6(a, b) {']);
  assert.deepEqual(rows('function step6(a, b) {', 11), ['function ', '  step6(a, ', '  b) {']);
  assert.deepEqual(rows('add(first,second);', 12), ['add(first,', '  second);']);
  assert.deepEqual(rows('short(1);', 20), ['short(1);']);
  const lines = ['  const user = await getUser(1, "name", [2, 3]);', 'if (a[b[c]]) { run({ x: [1,2,3] }); }', 'abcdefghijklmnopqrstuvwxyz();', 'items.map((x)=>x.name).filter(Boolean),', '# မင်္ဂလာပါခင်ဗျာ, ok)'];
  for (const line of lines) {
    for (let width = 9; width < 40; width++) {
      const out = rows(line, width);
      assert.equal(out.join('').replace(/\s/g, ''), line.replace(/\s/g, ''), 'nothing is lost');
      for (const r of out) assert.ok(r.length <= width, `${width}: ${r}`);
      for (const r of out.slice(1)) assert.ok(r.trim() && (!/^\s*[,;)\]}]/.test(r) || line.includes(` ${r.trim()[0]}`)), `${width}: ${JSON.stringify(out)}`);
    }
  }
});
