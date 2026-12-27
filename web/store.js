// The store of the web version: everything stays in the visitor's browser, in
// IndexedDB. Same functions as public/store.js, and backup and restore.
import { check } from './encode.js';

const FULL = 'The storage of this browser is full. Delete videos you do not need, or make space on this device.';
export const HELP = { voice: 'It needs internet, and the pilot code in the Sound tab.' };

let opened;
const open = () => (opened ??= new Promise((resolve, reject) => {
  const ask = indexedDB.open('content-to-animation', 1);
  ask.onupgradeneeded = () => {
    ask.result.createObjectStore('projects', { keyPath: 'id' }); // { id, name, changed, body }
    ask.result.createObjectStore('files'); // clips and videos, under [project, name]
    ask.result.createObjectStore('settings');
  };
  ask.onsuccess = () => {
    ask.result.onversionchange = () => ask.result.close();
    resolve(ask.result);
  };
  ask.onerror = () => reject(new Error('This browser does not allow saving. Leave the private window, or allow site data.'));
}));

// Runs `job(store, ...)` in one transaction. Resolves with the result of the
// request it returns, once everything is really written.
async function run(names, mode, job) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const change = db.transaction(names, mode);
    const request = job(...[names].flat().map((name) => change.objectStore(name)));
    change.oncomplete = () => resolve(request?.result);
    change.onabort = change.onerror = () => reject(new Error(change.error?.name === 'QuotaExceededError' ? FULL : `Storage problem: ${change.error?.message ?? 'unknown'}`));
  });
}
const filesOf = (project) => IDBKeyRange.bound([project], [project, []]);

// Asks the browser once not to clear the data when space is low.
let kept;
const keep = () => (kept ??= navigator.storage?.persist?.().catch(() => false));

export async function listProjects() {
  const all = await run('projects', 'readonly', (s) => s.getAll());
  return all.map(({ id, name, changed }) => ({ id, name, changed })).sort((a, b) => b.changed - a.changed);
}
export async function getProject(id) {
  const found = await run('projects', 'readonly', (s) => s.get(id));
  if (!found) throw new Error('This video is not in this browser any more.');
  return JSON.parse(found.body);
}
export function putProject(id, body) {
  keep();
  return run('projects', 'readwrite', (s) => { s.put({ id, name: JSON.parse(body).name, changed: Date.now(), body }); });
}
export const deleteProject = (id) => run(['projects', 'files'], 'readwrite', (projects, files) => { projects.delete(id); files.delete(filesOf(id)); });

export const putClip = async (project, clip, blob) => {
  const data = await blob.arrayBuffer(); // Safari has lost Blobs in the past
  return run('files', 'readwrite', (s) => { s.put(data, [project, clip]); });
};
export async function getClip(project, clip) {
  const data = await run('files', 'readonly', (s) => s.get([project, clip]));
  if (!data) throw new Error('A voice recording is missing in this browser.');
  return data;
}

const video = (shape) => `video-${shape}`;
export const putVideo = (project, shape, blob) => run('files', 'readwrite', (s) => { s.put(blob, [project, video(shape)]); });
export const deleteVideo = (project, shape) => run('files', 'readwrite', (s) => { s.delete([project, video(shape)]); });
export async function videoUrl(project, shape) {
  const blob = await run('files', 'readonly', (s) => s.get([project, video(shape)]));
  return blob ? URL.createObjectURL(blob) : null;
}

export const getWords = async () => (await run('settings', 'readonly', (s) => s.get('words'))) ?? [{ word: 'Cache', say: 'ကက်ရှ်' }];
export const putWords = (words) => run('settings', 'readwrite', (s) => { s.put(words, 'words'); });

export async function problems() {
  const found = [];
  await open().catch((e) => found.push(e.message));
  if (!(await check()).video) found.push('This browser cannot make MP4 videos. You can write and preview here. To export, use a new version of Chrome or Edge.');
  return found;
}

// ---- backup ----

// One file: a mark, the length of the index, the index as JSON, then all clips.
// Saved exports are left out: they are large, and can be made again.
const MARK = 'CTA-BACKUP-1\n';

export async function backup() {
  const [projects, words] = await Promise.all([run('projects', 'readonly', (s) => s.getAll()), getWords()]);
  const index = { made: Date.now(), words, projects: [] };
  const parts = [];
  for (const { id, name, changed, body } of projects) {
    const [keys, values] = await Promise.all([run('files', 'readonly', (s) => s.getAllKeys(filesOf(id))), run('files', 'readonly', (s) => s.getAll(filesOf(id)))]);
    const clips = [];
    keys.forEach(([, clip], i) => {
      if (clip.startsWith('video-')) return;
      clips.push([clip, values[i].byteLength]);
      parts.push(values[i]);
    });
    index.projects.push({ id, name, changed, body, clips });
  }
  const text = new TextEncoder().encode(JSON.stringify(index));
  return { blob: new Blob([MARK, `${text.length}\n`, text, ...parts], { type: 'application/octet-stream' }), count: projects.length };
}

const SAFE = /^[a-z0-9-]{1,64}$/;

// Adds what is in a backup, and never replaces a video. One that is here in
// another version is added beside it. Resolves with { added, same }.
export async function restore(file) {
  const bad = () => new Error('This is not a backup from this app, or it is damaged. Nothing was changed.');
  const head = await file.slice(0, MARK.length + 16).text();
  const size = head.startsWith(MARK) && /^(\d{1,12})\n/.exec(head.slice(MARK.length));
  if (!size) throw bad();
  let at = MARK.length + size[0].length;
  let index;
  try { index = JSON.parse(await file.slice(at, at += Number(size[1])).text()); } catch { throw bad(); }
  // Everything is checked before anything is written.
  const lengths = Array.isArray(index?.projects) && index.projects.flatMap((p) => (Array.isArray(p?.clips) ? p.clips.map((c) => c?.[1]) : [NaN]));
  const fine = lengths && lengths.every((n) => Number.isSafeInteger(n) && n >= 0) && at + lengths.reduce((a, b) => a + b, 0) === file.size
    && index.projects.every((p) => SAFE.test(p.id) && typeof p.body === 'string' && p.clips.every(([clip]) => SAFE.test(clip)));
  if (!fine) throw bad();
  const parsed = index.projects.map((p) => {
    try { const v = JSON.parse(p.body); if (typeof v?.text === 'string' && v.id === p.id) return v; } catch { /* below */ }
    throw bad();
  });

  const here = new Map((await run('projects', 'readonly', (s) => s.getAll())).map((p) => [p.id, p.body]));
  let added = 0;
  let same = 0;
  for (const [i, { id, body, changed, clips }] of index.projects.entries()) {
    const start = at;
    at += clips.reduce((sum, [, length]) => sum + length, 0);
    if (here.get(id) === body) { same++; continue; }
    const project = parsed[i];
    delete project.saved; // the exports are not in a backup
    if (here.has(id)) Object.assign(project, { id: crypto.randomUUID(), name: `${project.name} (restored)` });
    const data = [];
    let from = start;
    for (const [clip, length] of clips) data.push([clip, await file.slice(from, from += length).arrayBuffer()]);
    await run(['projects', 'files'], 'readwrite', (projects, files) => {
      projects.put({ id: project.id, name: project.name, changed: Number(changed) || Date.now(), body: JSON.stringify(project) });
      for (const [clip, bytes] of data) files.put(bytes, [project.id, clip]);
    });
    added++;
  }
  const words = await getWords();
  const known = new Set(words.map((w) => w.word));
  const more = (Array.isArray(index.words) ? index.words : []).filter((w) => typeof w?.word === 'string' && typeof w?.say === 'string' && !known.has(w.word));
  if (more.length) await putWords([...words, ...more.map(({ word, say }) => ({ word, say }))]);
  return { added, same };
}

// { used, total, safe } in bytes. `safe`: the browser will not clear it by itself.
export async function space() {
  const { usage = 0, quota = 0 } = await navigator.storage?.estimate?.() ?? {};
  return { used: usage, total: quota, safe: await navigator.storage?.persisted?.() ?? false };
}
