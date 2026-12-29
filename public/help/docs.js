// Search and copy on the documentation page, in English and Burmese.
const burmese = document.documentElement.lang === 'my';
const SAY = burmese
  ? { found: (n) => `အပိုင်း ${n} ခုမှာ တွေ့ပါတယ်`, none: 'ရှာမတွေ့ပါ။ တခြားစကားလုံးနဲ့ စမ်းကြည့်ပါ။', copied: 'ကူးပြီးပြီ', denied: 'ခွင့်မပြုပါ', close: 'ပိတ်ရန်', failed: 'မဖွင့်နိုင်ပါ', copy: 'Copy' }
  : { found: (n) => `Found in ${n} ${n === 1 ? 'section' : 'sections'}`, none: 'Nothing found. Try another word.', copied: 'Copied', denied: 'Not allowed', close: 'Close editor', failed: 'Could not open', copy: 'Copy' };

// In the app the page is in a window that has its own title and Close button.
const inApp = parent !== window;
document.documentElement.classList.toggle('in-app', inApp);
if (inApp) addEventListener('scroll', () => { if (frameElement.offsetHeight) window.readTo = scrollY; });

// The button in the app opens the language that was chosen last. Both languages have the
// same ids, so the other one opens at the same section.
const languages = [...document.querySelectorAll('.languages a')];
const stored = () => { try { return localStorage.getItem('docs-language'); } catch { return null; } };
const chosen = languages.find((a) => a.lang === stored());
if (chosen && chosen.lang !== document.documentElement.lang) location.replace(chosen.href + location.hash);
for (const a of languages) {
  a.onclick = (e) => {
    try { localStorage.setItem('docs-language', a.lang); } catch { /* it is only not remembered */ }
    const seen = [...document.querySelectorAll('main h2')].findLast((h) => h.offsetParent && h.getBoundingClientRect().top < innerHeight / 2);
    a.hash = scrollY > 200 && seen ? seen.id : '';
    // Then the Back button of the browser does not go through the languages.
    if (inApp) { e.preventDefault(); location.replace(a.href); }
  };
}

const find = document.getElementById('find');
const sections = [...document.querySelectorAll('main section')];
const links = [...document.querySelectorAll('#contents li')];

// An example belongs to the paragraph above it, so they are found together.
const pieces = sections.map((section) => {
  const out = [];
  for (const n of [...section.children].slice(1)) {
    if (n.classList.contains('example') && out.length) out.at(-1).push(n); else out.push([n]);
  }
  return out;
});

function filter(q) {
  let count = 0;
  sections.forEach((section, i) => {
    const titled = section.firstElementChild.textContent.toLowerCase().includes(q);
    let any = false;
    for (const nodes of pieces[i]) {
      const hit = titled || nodes.some((n) => n.textContent.toLowerCase().includes(q));
      nodes.forEach((n) => { n.hidden = !hit; });
      const [first] = nodes;
      if (first.tagName === 'DETAILS') first.open = !!q && hit && !titled;
      for (const tr of first.querySelectorAll('tbody tr')) tr.hidden = !titled && !tr.textContent.toLowerCase().includes(q);
      any ||= hit;
    }
    section.hidden = links[i].hidden = !any;
    if (any) count++;
  });
  document.getElementById('found').textContent = !q ? '' : count ? SAY.found(count) : SAY.none;
}

// ---- / and @ in the search box ----

// The lists are the tables under Shortcuts.
const own = document.getElementById('doc-shortcuts').parentElement;
const shortcuts = [...own.querySelectorAll('tbody tr')].map((row) => {
  const [name, note, starts] = [...row.cells].map((c) => c.textContent);
  return { name, note, starts, row };
});
const list = document.getElementById('signs');
let shown = [];
let picked = 0;

// The part of the page that explains a shortcut: a heading, a row of a table or an example.
function placeOf({ name, starts, row }) {
  const sectionOf = {
    '/motion': 'doc-moving-drawings', '/action': 'doc-actions', '/code': 'doc-code', '/flow': 'doc-diagrams', '/table': 'doc-basics', '/numbers': 'doc-basics', '/settings': 'doc-settings-in-the-text',
  }[name];
  if (sectionOf) return document.getElementById(sectionOf);
  const rest = sections.filter((s) => s !== own);
  const all = (selector) => rest.flatMap((s) => [...s.querySelectorAll(selector)]);
  if (name[0] === '@') {
    const has = (n) => [...n.querySelectorAll('code')].some((c) => c.textContent.split(' ')[0] === name);
    const found = all('h3').find(has) ?? all('td:first-child').find(has)?.parentElement;
    if (found) return found;
  }
  // "```chart" is not "```chart pie", when there is an example of it alone. Any chat explains "```chat sms".
  const line = (test) => all('pre').find((pre) => pre.textContent.split('\n').some(test));
  return (line((l) => l.trim() === starts) ?? line((l) => l.startsWith(`${starts} `)) ?? line((l) => l.startsWith(starts.split(' ')[0])))?.parentElement ?? row;
}

function pick(i) {
  picked = i;
  [...list.children].forEach((li, k) => li.setAttribute('aria-selected', k === i));
  find.setAttribute('aria-activedescendant', list.children[i].id);
  list.children[i].scrollIntoView({ block: 'nearest' });
}

function close() {
  shown = [];
  list.hidden = true;
  document.getElementById('contents').hidden = false;
  find.setAttribute('aria-expanded', 'false');
  find.removeAttribute('aria-activedescendant');
}

function go(shortcut) {
  find.value = '';
  close();
  filter('');
  const place = placeOf(shortcut);
  const fold = place.closest('details');
  if (fold) fold.open = true;
  place.scrollIntoView({ block: place.offsetHeight > innerHeight || /^H/.test(place.tagName) ? 'start' : 'center', behavior: 'instant' });
  place.classList.remove('here');
  void place.offsetWidth; // starts the animation again
  place.classList.add('here');
}

find.oninput = () => {
  const q = find.value.trim().toLowerCase();
  const word = q.slice(1);
  // Names that start with it, then words in a name, then words in a note.
  const score = ({ name, note }) => (name.startsWith(q) ? 0 : name[0] !== q[0] ? 9 : name.slice(1).split(' ').some((w) => w.startsWith(word)) ? 1 : word.length > 2 && (burmese ? note.toLowerCase().includes(word) : note.toLowerCase().split(/[^a-z]+/).some((w) => w.startsWith(word))) ? 2 : 9);
  shown = /^[/@]/.test(q) ? shortcuts.filter((s) => score(s) < 9).sort((a, b) => score(a) - score(b)) : [];
  if (!shown.length) { close(); filter(q); return; }
  filter('');
  list.replaceChildren(...shown.map((s, i) => {
    const li = Object.assign(document.createElement('li'), { id: `sign-${i}` });
    li.setAttribute('role', 'option');
    li.append(Object.assign(document.createElement('b'), { textContent: s.name }), Object.assign(document.createElement('span'), { textContent: s.note }));
    li.onmousedown = (e) => e.preventDefault(); // the search box keeps the focus
    li.onclick = () => go(s);
    return li;
  }));
  list.hidden = false;
  document.getElementById('contents').hidden = true;
  find.setAttribute('aria-expanded', 'true');
  pick(0);
};
find.onkeydown = (e) => {
  if (!shown.length || e.isComposing) return;
  if (e.key === 'ArrowDown') pick((picked + 1) % shown.length);
  else if (e.key === 'ArrowUp') pick((picked || shown.length) - 1);
  else if (e.key === 'Enter') go(shown[picked]);
  else if (e.key === 'Escape') { find.value = ''; close(); }
  else return;
  e.preventDefault();
};
for (const button of document.querySelectorAll('.signs button')) {
  button.onclick = () => { find.value = button.dataset.sign; find.focus(); find.oninput(); };
}
if (inApp) addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.defaultPrevented) parent.postMessage('close-documentation', location.origin); });
// The keys work anywhere on the page: the sign is typed in the search box.
addEventListener('keydown', (e) => {
  if (!/^[/@]$/.test(e.key) || e.ctrlKey || e.metaKey || e.target.matches('input, textarea')) return;
  e.preventDefault();
  find.value = e.key;
  find.focus();
  find.oninput();
});

// "Edit & Preview" is in its own file, which is loaded with the first click.
let trying = null;
const tryOut = () => (trying ??= import('./docs-try.js').catch((e) => { trying = null; throw e; }));

document.querySelector('main').onclick = async ({ target }) => {
  const example = target.closest('.tools')?.parentElement;
  if (!example) return;
  if (target.matches('.copy')) {
    try {
      await navigator.clipboard.writeText(trying ? (await trying).textOf(example) : example.querySelector('pre').textContent);
      target.textContent = SAY.copied;
    } catch { target.textContent = SAY.denied; }
    setTimeout(() => { target.textContent = SAY.copy; }, 1500);
  }
  if (target.matches('.open')) {
    const name = target.dataset.name ??= target.textContent;
    target.disabled = true;
    try {
      (await tryOut()).toggle(example, (open) => {
        target.textContent = open ? SAY.close : name;
        target.setAttribute('aria-expanded', open);
        example.classList.toggle('trying', open);
      });
    } catch {
      target.textContent = SAY.failed;
      setTimeout(() => { target.textContent = name; }, 2500);
    }
    target.disabled = false;
  }
};
