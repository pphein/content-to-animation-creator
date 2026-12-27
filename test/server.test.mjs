import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import path from 'node:path';

test('deleting a video removes only that video', async (t) => {
  const data = mkdtempSync(path.join(tmpdir(), 'app-test-'));
  const probe = createServer().listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  probe.close();
  await once(probe, 'close');
  const server = spawn('node', [path.join(import.meta.dirname, '..', 'server.mjs')], { env: { ...process.env, PORT: port, DATA_DIR: data }, stdio: ['ignore', 'pipe', 'inherit'] });
  t.after(async () => { server.kill(); await once(server, 'exit'); rmSync(data, { recursive: true, force: true }); });
  await once(server.stdout, 'data');
  const origin = `http://127.0.0.1:${port}`;
  const ask = (method, url, body, from = origin) => fetch(origin + url, { method, body, headers: { origin: from } });
  for (const id of ['one', 'two']) {
    assert.equal((await ask('PUT', `/api/projects/${id}`, JSON.stringify({ name: id }))).status, 200);
    assert.equal((await ask('PUT', `/api/projects/${id}/audio/clip`, 'sound')).status, 200);
  }
  assert.equal((await ask('PUT', '/api/projects/one/video/portrait', 'movie')).status, 200);
  assert.equal(await (await fetch(`${origin}/api/projects/one/video/portrait`)).text(), 'movie');
  assert.equal((await fetch(`${origin}/api/projects/one/video/landscape`)).status, 404);
  assert.equal((await ask('PUT', '/api/projects/one/video/other', 'x')).status, 404);
  assert.equal((await ask('PUT', '/api/projects/two/video/landscape', 'movie')).status, 200);
  assert.equal((await ask('DELETE', '/api/projects/two/video/landscape')).status, 200);
  assert.equal((await fetch(`${origin}/api/projects/two/video/landscape`)).status, 404);
  assert.equal((await ask('DELETE', '/api/projects/one', undefined, 'http://evil.example')).status, 403);
  for (const bad of ['', '/', '/..%2F..', '/.', '/%2e%2e', '/one%2Faudio']) assert.equal((await ask('DELETE', `/api/projects${bad}`)).status, 404, bad);
  assert.equal((await (await fetch(`${origin}/api/projects`)).json()).length, 2);
  assert.equal((await ask('DELETE', '/api/projects/one')).status, 200);
  assert.ok(!existsSync(path.join(data, 'projects', 'one')) && existsSync(path.join(data, 'projects', 'two', 'clip')));
  assert.deepEqual((await (await fetch(`${origin}/api/projects`)).json()).map((p) => p.id), ['two']);
});

test('missing programs are explained, and an export without its page ends', async (t) => {
  const data = mkdtempSync(path.join(tmpdir(), 'app-test-'));
  const start = async (env) => {
    const probe = createServer().listen(0, '127.0.0.1');
    await once(probe, 'listening');
    const { port } = probe.address();
    probe.close();
    await once(probe, 'close');
    const server = spawn(process.execPath, [path.join(import.meta.dirname, '..', 'server.mjs')], { env: { ...process.env, PORT: port, DATA_DIR: data, TMPDIR: data, EXPORT_PATIENCE: 400, ...env }, stdio: ['ignore', 'pipe', 'ignore'] });
    t.after(async () => { server.kill(); await once(server, 'exit'); });
    await once(server.stdout, 'data');
    const origin = `http://127.0.0.1:${port}`;
    return (url, body) => fetch(origin + url, body === undefined ? {} : { method: 'POST', body, headers: { origin } });
  };
  t.after(() => rmSync(data, { recursive: true, force: true }));

  const bare = await start({ PATH: data });
  const problems = await (await bare('/api/missing')).json();
  assert.equal(problems.length, 2);
  assert.match(problems[0], /Exporting a video needs the free program ffmpeg/);
  const refused = await bare('/api/export?name=x&fps=30', 'sound');
  assert.equal(refused.status, 503);
  assert.match(await refused.text(), /ffmpeg/);

  if (spawnSync('ffmpeg', ['-version']).error) return; // the rest needs it
  const ask = await start({});
  const { id } = await (await ask('/api/export?name=x&fps=30', 'sound')).json();
  await new Promise((r) => setTimeout(r, 900));
  assert.equal((await ask(`/api/export/${id}/frame`, 'x')).status, 404);
  assert.ok(!readdirSync(data).some((f) => f.startsWith('video-export-')));
});
