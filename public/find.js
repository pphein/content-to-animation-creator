// Find and replace in the script.

const escape = (s) => s.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&');
const LATIN = '[\\p{Script=Latin}\\p{N}_]';

// Where `query` is in `text`, as [from, to] pairs. Burmese is written without
// spaces between words, so `word` only looks at the English letters and numbers
// around a match: "API" is a whole word in "APIကို" but not in "APIs".
export function findAll(text, query, { matchCase = false, word = false } = {}) {
  if (!query) return [];
  const edge = new RegExp(LATIN, 'u');
  const letters = [...query];
  const before = word && edge.test(letters[0]) ? `(?<!${LATIN})` : '';
  const after = word && edge.test(letters.at(-1)) ? `(?!${LATIN})` : '';
  const found = text.matchAll(new RegExp(before + escape(query) + after, matchCase ? 'gu' : 'giu'));
  return [...found].map((m) => [m.index, m.index + m[0].length]);
}

// The smallest single change that replaces every match, so one undo reverts it.
export function replaceAll(text, matches, replacement) {
  let out = '';
  matches.forEach(([from], i) => { out += (i ? text.slice(matches[i - 1][1], from) : '') + replacement; });
  return { from: matches[0][0], to: matches.at(-1)[1], text: out };
}

// `insert(text)` types over the selection of `area`. `show()` moves the preview to it.
export function createFinder({ area, insert, show }) {
  const $ = (id) => document.getElementById(id);
  const bar = $('find');
  const mirror = $('marks'); // the same text behind the text box, to color matches
  let matches = [];
  let now = -1;
  let message = '';

  const options = () => ({ matchCase: $('find-case').checked, word: $('find-word').checked });
  const locked = () => area.disabled || area.readOnly;

  function paint() {
    CSS.highlights?.delete('found');
    CSS.highlights?.delete('found-now');
    mirror.textContent = bar.hidden ? '' : `${area.value}\n`;
    const count = matches.length;
    $('find-count').textContent = message || (!$('find-text').value ? '' : count ? `${now + 1} of ${count}` : 'Not found');
    $('find-prev').disabled = $('find-next').disabled = !count;
    lock();
    if (bar.hidden || !count) return;
    mirror.style.width = `${area.clientWidth}px`;
    const range = ([from, to]) => { const r = new Range(); r.setStart(mirror.firstChild, from); r.setEnd(mirror.firstChild, to); return r; };
    if (CSS.highlights) {
      CSS.highlights.set('found', new Highlight(...matches.filter((_, i) => i !== now).map(range)));
      CSS.highlights.set('found-now', new Highlight(range(matches[now])));
    }
    mirror.scrollTop = area.scrollTop;
  }

  const lock = () => { $('replace-one').disabled = $('replace-all').disabled = !matches.length || locked(); };

  // Searches again and picks the first match at or after `from`.
  function search(from = area.selectionStart) {
    matches = bar.hidden ? [] : findAll(area.value, $('find-text').value, options());
    now = matches.length ? Math.max(0, matches.findIndex(([start]) => start >= from)) : -1;
    paint();
  }

  // Selects the current match, scrolls to it and shows its scene.
  function reveal() {
    if (now < 0) return;
    area.setSelectionRange(...matches[now]);
    const r = new Range();
    r.setStart(mirror.firstChild, matches[now][0]);
    r.setEnd(mirror.firstChild, matches[now][1]);
    const box = r.getBoundingClientRect();
    const view = mirror.getBoundingClientRect();
    if (box.top < view.top + 10 || box.bottom > view.bottom - 10) area.scrollTop += box.top - view.top - view.height / 3;
    mirror.scrollTop = area.scrollTop;
    show();
  }

  function go(step) {
    message = '';
    if (!matches.length) return paint();
    now = (now + step + matches.length) % matches.length;
    paint();
    reveal();
  }

  // Changes the text through the text box, so Ctrl+Z works, and returns to the bar.
  function change(from, to, text) {
    const back = document.activeElement;
    area.focus();
    area.setSelectionRange(from, to);
    insert(text);
    back?.focus();
  }

  function replaceOne() {
    if (now < 0 || locked()) return;
    message = '';
    const [from, to] = matches[now];
    const text = $('replace-text').value;
    change(from, to, text);
    search(from + text.length);
    reveal();
  }

  function replaceEvery() {
    if (!matches.length || locked()) return;
    const count = matches.length;
    const { from, to, text } = replaceAll(area.value, matches, $('replace-text').value);
    change(from, to, text);
    message = `Replaced ${count}`;
    area.setSelectionRange(from, from);
    search(from);
    show();
  }

  function open(field = 'find-text') {
    const picked = area.value.slice(area.selectionStart, area.selectionEnd);
    if (document.activeElement === area && picked && !picked.includes('\n')) $('find-text').value = picked;
    bar.hidden = false;
    message = '';
    search();
    reveal();
    $(field).focus();
    $(field).select();
  }

  function close() {
    bar.hidden = true;
    search();
    area.focus();
  }

  $('find-open').onclick = () => (bar.hidden ? open() : close());
  $('find-close').onclick = close;
  $('find-prev').onclick = () => go(-1);
  $('find-next').onclick = () => go(1);
  $('replace-one').onclick = replaceOne;
  $('replace-all').onclick = replaceEvery;
  $('find-text').oninput = $('find-case').onchange = $('find-word').onchange = () => { message = ''; search(); reveal(); };
  bar.onkeydown = (e) => {
    if (e.isComposing) return; // Enter that finishes a Burmese input method
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key !== 'Enter' || !e.target.matches('input[type=text]')) return;
    e.preventDefault();
    if (e.target.id === 'replace-text') replaceOne();
    else go(e.shiftKey ? -1 : 1);
  };
  area.addEventListener('scroll', () => { mirror.scrollTop = area.scrollTop; });
  new ResizeObserver(() => { if (!bar.hidden) paint(); }).observe(area);

  return { open, lock, update() { if (!bar.hidden) { message = ''; search(); } } };
}
