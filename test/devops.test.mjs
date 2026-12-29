import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.Path2D ??= class {};
globalThis.OffscreenCanvas ??= class { getContext() { return { font: '', measureText: (s) => ({ width: s.length * 10 }) }; } };
const { DEVOPS_EXAMPLES, DEVOPS_FLOWS, DEVOPS_TOPICS } = await import('../public/devops.js');
const { DEVOPS_TEMPLATES } = await import('../public/templates-devops.js');
const { PATTERNS, THEMES } = await import('../public/look.js');
const { MOTION_GROUPS, motionFor } = await import('../public/motion.js');
const { MOTION_USE, instructions } = await import('../public/guide.js');
const { ICONS, ICON_GROUPS } = await import('../public/icons.js');
const { highlight } = await import('../public/render.js');
const { parse } = await import('../public/parser.js');

test('every DevOps topic has a theme, drawings, a template and ideas', () => {
  for (const [id, t] of Object.entries(DEVOPS_TOPICS)) {
    assert.ok(THEMES[t.theme] && PATTERNS[t.pattern], id);
    for (const name of t.motions) assert.ok(motionFor(name), `${id}: ${name}`);
    assert.ok(t.examples.length >= 3 && t.ideas.length >= 4, id);
    for (const idea of t.ideas) assert.deepEqual(parse(`# ${idea}`).flatMap((s) => s.warnings), [], idea);
    assert.ok(instructions().includes(`- ${t.name}: \`@theme ${t.theme}\``), id);
  }
  assert.deepEqual(Object.values(DEVOPS_TOPICS).flatMap((t) => t.templates).sort(), DEVOPS_TEMPLATES.map((t) => t.name).sort());
});

test('DevOps examples have no warnings, and their code is whole in portrait', () => {
  for (const { title, text } of [...DEVOPS_EXAMPLES, ...DEVOPS_TEMPLATES.map((t) => ({ title: t.name, text: t.text }))]) {
    const scenes = parse(text);
    assert.deepEqual(scenes.flatMap((s) => s.warnings), [], title);
    for (const [, icon] of text.matchAll(/:([a-z][a-z0-9-]*):(?= )/g)) assert.ok(ICONS[icon], `${title}: ${icon}`);
    for (const { visual: v } of scenes) if (v.type === 'code') {
      assert.ok(v.lines.length <= 12, title);
      for (const line of v.lines) assert.ok(line.length <= 42, `${title}: ${line}`);
    }
  }
});

test('the flows join people and systems', () => {
  for (const { title, text } of DEVOPS_FLOWS.filter((x) => x.text.includes('->'))) {
    const [{ visual: v }] = parse(text);
    assert.ok(v.links.length && v.items.length === new Set(v.items.map((i) => i.name + i.label)).size, title);
    assert.ok(v.items.some((i) => i.name.includes(' ')), title);
  }
});

test('names of two or three words are one character', () => {
  for (const [word, name] of [['devops engineer', 'devopsengineer'], ['Site reliability engineer answering pager', 'sreengineer pager'], ['sre fixing server', 'sreengineer fixingserver'], ['system engineer typing', 'sysadmin typing'], ['platform engineer building platform', 'platformengineer buildingplatform'],
    // As before.
    ['sre', 'monitoring'], ['devops', 'devops'], ['engineer', 'developer'], ['engineer typing', 'developer typing'], ['person typing', 'man typing'], ['terraform', 'iac'], ['VMs', 'virtualmachines'], ['blue-green deployment', 'bluegreen']]) assert.equal(motionFor(word), name, word);
  const [{ visual: v, warnings }] = parse('```dialogue\ndevops engineer Ko Ko (happy, deploying): Hi\nsre Su: Hello\nplatform engineer: Hey\ndeveloper Aung: Yo\nKo Ko: Again\n```');
  assert.deepEqual(v.cast.map((s) => [s.kind, s.name]), [['devopsengineer', 'Ko Ko'], ['sreengineer', 'Su'], ['platformengineer', 'platform engineer'], ['developer', 'Aung']]);
  assert.deepEqual(warnings, []);
  assert.equal(v.deeds[0].deed, 'deploying');
});

test('new drawings are explained and new icons exist', () => {
  for (const name of MOTION_GROUPS['DevOps, SRE and systems']) assert.ok(MOTION_USE[name], name);
  for (const name of [...ICON_GROUPS['DevOps and SRE'], ...ICON_GROUPS.Platforms]) assert.ok(ICONS[name], name);
});

test('config files are colored', () => {
  const first = (line, lang) => highlight(line, lang).find(([, s]) => /\w|#/.test(s));
  assert.deepEqual(first('  - runs-on: ubuntu', 'yaml'), ['kw', 'runs-on']);
  assert.deepEqual(first('FROM node:22', 'dockerfile'), ['kw', 'FROM']);
  assert.deepEqual(first('[Service]', 'ini'), ['kw', '[Service]']);
  assert.deepEqual(first('resource "a" "b" {', 'hcl'), ['kw', 'resource']);
  assert.equal(first('# a: b', 'yaml')[0], 'com');
  for (const line of ['    - { name: shop, image: "shop:1.0" }', 'on: push', 'http://a.b: c', '- run: npm ci # hi', 'Restart=always']) for (const lang of ['yaml', 'ini', 'nginx', 'hcl', 'sh']) assert.equal(highlight(line, lang).map(([, s]) => s).join(''), line);
});
