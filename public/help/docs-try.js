// "Edit & Preview" on the documentation page: an example becomes an editor with its video
// beside it. It is loaded with the first click, because it needs everything that draws.
import * as audio from '../audio.js';
import { DEFAULT_LOOK, SHAPES } from '../look.js';
import { clearTextCache } from '../text.js';
import { fontsIn, loadFonts } from '../fonts.js';
import { parse, usedPictures } from '../parser.js';
import { withSamples } from '../pictures.js';
import { drawFrame } from '../render.js';
import { samplePicture } from '../sample-pictures.js';
import { createSuggester } from '../suggest.js';
import { buildTimeline, sceneAt } from '../timeline.js';

const SAY = document.documentElement.lang === 'my'
  ? { edit: 'နမူနာကို ပြင်ရန်', suggestions: 'အကြံပြုချက်များ', play: 'ဖွင့်ပါ', pause: 'ရပ်ပါ', reset: 'မူလအတိုင်း', time: 'အချိန်', preview: 'Preview',
    photo: (name) => `“${name}” ဆိုတဲ့ နမူနာဓာတ်ပုံ မရှိပါ။ ကိုယ့်ဓာတ်ပုံတွေကို app ထဲက ကိုယ့် script မှာပဲ မြင်ရပါတယ်။` }
  : { edit: 'Edit the example', suggestions: 'Suggestions', play: 'Play', pause: 'Pause', reset: 'Reset', time: 'Time', preview: 'Preview',
    photo: (name) => `There is no sample photo called “${name}”. Your own photos are only seen in your script in the app.` };

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

// The same fonts as in the app, for the canvas.
const fonts = Promise.all([
  ...['400', '600', '700'].flatMap((w) => [document.fonts.load(`${w} 20px "Plex Sans"`, 'A'), document.fonts.load(`${w} 20px "Noto My"`, 'က')]),
  ...['400', '600'].map((w) => document.fonts.load(`${w} 20px "Plex Mono"`, 'A')), document.fonts.load('600 20px "Noto IPA"', 'əθ'),
]).then(clearTextCache, () => {});

const written = new WeakMap(); // what someone wrote in an example, kept while the page is open
let open = null; // only one at a time: { example, close }

// What Copy takes.
export const textOf = (example) => (open?.example === example ? open.text() : example.querySelector('pre').textContent);

// Opens an example, or closes it. `changed(true or false)` is called when it did, also
// when it closes because another one opens.
export function toggle(example, changed) {
  const same = open?.example === example;
  open?.close();
  if (!same) start(example, changed);
}

function start(example, changed) {
  const pre = example.querySelector('pre');
  const first = pre.textContent;
  const look = { ...DEFAULT_LOOK, shape: 'portrait' };
  const { w, h } = SHAPES.portrait;

  // The ids are those of the editor in the app, for its looks and its suggestions.
  const area = el('textarea', { id: 'text', spellcheck: false, value: written.get(example) ?? first });
  const ruler = el('div', { id: 'ruler' });
  const list = el('ul', { id: 'suggest', hidden: true });
  for (const [node, all] of [[area, { 'aria-label': SAY.edit, 'aria-autocomplete': 'list', 'aria-controls': 'suggest' }], [ruler, { 'aria-hidden': 'true' }], [list, { role: 'listbox', 'aria-label': SAY.suggestions }]]) {
    for (const [name, value] of Object.entries(all)) node.setAttribute(name, value);
  }
  const canvas = el('canvas', { width: w / 2, height: h / 2 });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', SAY.preview);
  const view = canvas.getContext('2d');
  view.scale(0.5, 0.5);
  const button = el('button', { type: 'button', className: 'primary' });
  const reset = el('button', { type: 'button', textContent: SAY.reset });
  const seek = el('input', { type: 'range', min: 0, step: 0.01 });
  seek.setAttribute('aria-label', SAY.time);
  const problems = el('ul', { className: 'problems' });
  problems.setAttribute('role', 'status');
  const box = el('div', { className: 'try' }, el('div', { className: 'editor' }, ruler, area, list),
    el('div', { className: 'video' }, canvas, seek, el('div', { className: 'row' }, button, reset)), problems);

  let timeline = null;
  let time = 0;
  let clock = null; // tells the time while it plays
  let run = 0; // the number of the last start, so that an older one ends

  const draw = () => {
    const e = timeline.entries[sceneAt(timeline, time)];
    withSamples(samplePicture, () => drawFrame(view, e && !clock && time - e.start < 0.05 ? { ...e, before: undefined } : e, e ? time - e.start : 0, look));
    seek.value = time;
  };
  const stop = () => {
    run++;
    clock = null;
    audio.stop();
    button.textContent = SAY.play;
  };
  const play = async () => {
    if (!timeline.entries.length) return;
    stop();
    if (time >= timeline.total - 0.1) time = 0;
    const mine = run;
    button.textContent = SAY.pause;
    const now = await audio.play(timeline, {}, time);
    if (mine !== run) { if (!clock) audio.stop(); return; }
    clock = now;
    const tick = () => {
      if (mine !== run) return;
      time = clock();
      // The end, or the example was hidden by a search.
      if (time >= timeline.total || !canvas.offsetParent) { time = Math.min(time, timeline.total - 0.01); stop(); }
      draw();
      if (clock) requestAnimationFrame(tick);
    };
    tick();
  };
  // Reads the text again. Then it shows the scene that is being written, with all of it there.
  const read = () => {
    const scenes = parse(area.value);
    timeline = buildTimeline(scenes, []);
    seek.max = timeline.total;
    button.disabled = !timeline.entries.length;
    const photos = [...new Set(scenes.flatMap(usedPictures))].filter((name) => !samplePicture(name)).map(SAY.photo);
    problems.replaceChildren(...[...new Set(scenes.flatMap((s) => s.warnings)), ...photos].map((textContent) => el('li', { textContent })));
    loadFonts(fontsIn(look, scenes)).then((more) => { if (more && !clock) draw(); }, () => {});
    return scenes;
  };
  const edited = () => {
    stop();
    written.set(example, area.value);
    const scenes = read();
    const row = area.value.slice(0, area.selectionStart).split('\n').length - 1;
    const line = scenes.findLast((s) => s.line <= row)?.line;
    const e = timeline.entries[scenes.findIndex((s) => s.line === line)];
    time = e ? e.start + Math.max(0, e.dur - 0.6) : 0;
    draw();
  };
  const suggester = createSuggester({
    area, list, ruler,
    insert: (text) => {
      area.focus();
      const was = area.value;
      // The first way can be undone with Ctrl+Z.
      document.execCommand(text ? 'insertText' : 'delete', false, text);
      if (area.value === was && text) area.setRangeText(text, area.selectionStart, area.selectionEnd, 'end');
      edited();
    },
  });
  area.oninput = (e) => { edited(); suggester.typed(e); };
  button.onclick = () => { if (clock) { stop(); draw(); } else play(); };
  reset.onclick = () => {
    suggester.close();
    area.value = first;
    edited();
    written.delete(example);
    time = 0;
    play();
  };
  seek.oninput = () => { const to = +seek.value; stop(); time = to; draw(); };

  // The window of the documentation in the app.
  const dialog = parent === window ? null : frameElement.closest('dialog');
  dialog?.addEventListener('close', stop);
  const close = () => {
    stop();
    suggester.close();
    dialog?.removeEventListener('close', stop);
    box.remove();
    pre.hidden = false;
    open = null;
    changed(false);
  };
  pre.hidden = true;
  pre.after(box);
  open = { example, close, text: () => area.value };
  changed(true);
  read();
  draw();
  // All of it is seen, or its beginning when the screen is small.
  example.scrollIntoView({ block: example.offsetHeight > innerHeight ? 'start' : 'nearest' });
  const mine = run;
  fonts.then(() => { if (open?.example === example && mine === run) play(); });
}
