// Everything the app keeps: videos, voice clips, saved exports and the word list.
// Here the local server keeps it. The web version has its own store.js with the
// same functions (web/store.js). They throw an Error with a text for the user.
const RESTART = 'The app was updated. In its terminal, press Ctrl+C, run npm start, and reload this page. Until then, some buttons do not work.';

async function ask(url, options) {
  const res = await fetch(url, options).catch(() => { throw new Error('Is the server still running?'); });
  if (!res.ok) throw new Error(res.status === 404 && options ? RESTART : await res.text());
  return res;
}

export const HELP = { voice: 'It needs internet. If you updated the app, stop it with Ctrl+C, run npm start and reload the page.' };

// { id, name, changed } of every video, the newest first.
export const listProjects = async () => (await ask('/api/projects')).json();
export const getProject = async (id) => (await ask(`/api/projects/${id}`)).json();
// `body` is the project as JSON text. keepalive lets it finish while the page closes.
export const putProject = (id, body) => ask(`/api/projects/${id}`, { method: 'PUT', body, keepalive: body.length < 60000 });
export const deleteProject = (id) => ask(`/api/projects/${id}`, { method: 'DELETE' });

export const putClip = (project, clip, blob) => ask(`/api/projects/${project}/audio/${clip}`, { method: 'PUT', body: blob });
export async function getClip(project, clip) {
  const res = await fetch(`/api/projects/${project}/audio/${clip}`);
  if (!res.ok) throw new Error('A voice recording is missing from the project folder.');
  return res.arrayBuffer();
}

const videoAt = (project, shape) => `/api/projects/${project}/video/${shape}`;
export const putVideo = (project, shape, blob) => ask(videoAt(project, shape), { method: 'PUT', body: blob });
export const deleteVideo = (project, shape) => ask(videoAt(project, shape), { method: 'DELETE' });
// An address for the player, or null when the file is gone.
export async function videoUrl(project, shape, version) {
  const res = await fetch(videoAt(project, shape), { headers: { range: 'bytes=0-0' } }).catch(() => null);
  await res?.body?.cancel();
  return res?.ok ? `${videoAt(project, shape)}?at=${version}` : null;
}

export const getWords = async () => (await ask('/api/words')).json();
export const putWords = (words) => ask('/api/words', { method: 'PUT', body: JSON.stringify(words) });

// What keeps the app from working fully, as sentences: programs that are not
// installed, or a server that is older than this page.
export async function problems() {
  const get = async (url, other) => { const r = await fetch(url); return r.ok ? r.json() : other; };
  const found = await get('/api/missing', []);
  if (!await get('/api/current', false)) found.unshift(RESTART); // an older server does not know it
  return found;
}
