// Has Claude Code write scripts, from the captions of an online video or from raw
// content. Of a video, only the captions are downloaded.
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { parse } from './public/parser.js';
import { AMOUNTS, LANGUAGES, LENGTHS, MAX_WORDS, newNumbers, rawPrompt, systemPrompt, videoPrompt } from './public/summary.js';

export class VideoError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// Only public web addresses: a link must not reach this computer or the local network.
export function checkLink(link) {
  let url;
  try { url = new URL(/^[a-z]+:\/\//i.test(link.trim()) ? link.trim() : `https://${link.trim()}`); } catch { url = null; }
  const host = url?.hostname ?? '';
  const isPublic = /\.[a-z][a-z0-9-]*$/i.test(host) && !/(^|\.)(localhost|local|internal|lan|home|arpa)$/i.test(host);
  if (!url || !/^https?:$/.test(url.protocol) || !isPublic || url.username) {
    throw new VideoError(400, 'That is not a video link. Copy it from the address bar, such as https://www.youtube.com/watch?v=…');
  }
  return url.href;
}

// Captions made by people are better than automatic ones. Automatic translations are never used.
export function pickCaptions({ language, subtitles = {}, automatic_captions: automatic = {} }) {
  const base = (l) => l.split('-')[0];
  const wanted = [language, language && base(language), 'en', 'my'].filter(Boolean);
  const find = (tracks) => {
    const names = Object.keys(tracks ?? {}).filter((n) => n !== 'live_chat');
    for (const w of wanted) {
      const hit = names.find((n) => n === w) ?? names.find((n) => base(n) === base(w));
      if (hit) return hit;
    }
    return names[0];
  };
  const own = find(subtitles);
  if (own) return { name: own, auto: false };
  const original = Object.keys(automatic ?? {}).find((n) => n.endsWith('-orig'));
  const heard = original ?? (language && Object.keys(automatic ?? {}).find((n) => n === language || n === base(language)));
  return heard ? { name: heard, auto: true } : null;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };

// The plain words of a json3, vtt or srt caption file.
export function captionText(text, type) {
  let lines;
  if (type === 'json3') {
    lines = (JSON.parse(text).events ?? []).map((e) => (e.segs ?? []).map((s) => s.utf8 ?? '').join(''));
  } else {
    lines = text.replace(/\r/g, '').split('\n')
      .filter((l) => !/-->/.test(l) && !/^\s*\d+\s*$/.test(l) && !/^(WEBVTT|Kind:|Language:|NOTE|STYLE|X-TIMESTAMP)/.test(l))
      .map((l) => l.replace(/<[^>]*>/g, '').replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, n) => ENTITIES[n]));
  }
  const out = [];
  for (const line of lines) {
    const l = line.replace(/\s+/g, ' ').trim();
    // Rolling captions repeat the line before.
    if (l && l !== out.at(-1)) out.push(l);
  }
  return out.join(' ');
}

const downloader = (args) => ['run', '--quiet', '--no-project', '--with', 'yt-dlp', 'yt-dlp', '--ignore-config', '--no-playlist', '--playlist-items', '1',
  '--skip-download', '--socket-timeout', '15', '--no-cache-dir', ...args];

export async function readVideo(link, run, signal) {
  const url = checkLink(link);
  const dir = await mkdtemp(path.join(os.tmpdir(), 'video-'));
  const fetchPart = async (args) => {
    const r = await run('uv', downloader(args), { cwd: dir, signal, timeout: 90000 });
    if (r.missing) throw new VideoError(500, 'Reading a video needs the "uv" program. See the README.');
    return r;
  };
  try {
    const info = await fetchPart(['-J', '--', url]);
    let d = null;
    try { d = JSON.parse(info.out); } catch { /* reported below */ }
    if (d?.entries) d = d.entries.find(Boolean);
    if (info.code !== 0 || !d) {
      const why = /ERROR: (?:\[[^\]]*\] )?(.*)/.exec(info.err)?.[1]?.slice(0, 200);
      throw new VideoError(422, `This video could not be read. ${why ?? 'Check the link and your internet.'}`);
    }
    const about = { url, title: String(d.title ?? 'Video').slice(0, 200), channel: String(d.channel ?? d.uploader ?? '').slice(0, 100), duration: d.duration ?? 0 };
    const track = pickCaptions(d);
    const none = new VideoError(422, 'This video has no captions, so its words cannot be read. Paste its words under Raw content instead, or try another video.');
    if (!track) throw none;
    const saved = path.join(dir, 'info.json');
    await writeFile(saved, JSON.stringify(d));
    const got = await fetchPart(['--load-info-json', saved, track.auto ? '--write-auto-subs' : '--write-subs', '--sub-langs', track.name.replace(/[^\w-]/g, '.'), '--sub-format', 'json3/vtt/srt', '-o', 'captions']);
    const name = (await readdir(dir)).find((f) => /^captions\..*(json3|vtt|srt)$/.test(f));
    if (!name) throw new VideoError(502, `The captions could not be downloaded. Try again in a few minutes. ${/ERROR: (.*)/.exec(got.err)?.[1]?.slice(0, 160) ?? ''}`.trim());
    const all = captionText(await readFile(path.join(dir, name), 'utf8'), path.extname(name).slice(1));
    if (all.length < 80) throw none;
    return { ...about, captions: track.name, automatic: track.auto, transcript: all.slice(0, MAX_WORDS), cut: all.length > MAX_WORDS };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function ask(prompt, run, signal) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'script-'));
  try {
    // No tools, no settings and an empty folder: a transcript cannot make it do anything but write.
    const r = await run('claude', ['-p', '--restricted', '--tools', '', '--strict-mcp-config', '--disable-slash-commands', '--no-session-persistence',
      '--model', 'sonnet', '--output-format', 'json', '--system-prompt', systemPrompt()], { cwd: dir, signal, input: prompt, timeout: 300000 });
    if (r.missing) throw new VideoError(501, 'Writing the script needs Claude Code on this computer. You can copy the request into any AI chat instead.');
    let d = null;
    try { d = JSON.parse(r.out); } catch { /* reported below */ }
    if (r.code !== 0 || !d || d.is_error || !d.result) {
      const why = String(d?.result || r.err.trim().split('\n').at(-1) || 'It took too long.').slice(0, 200);
      throw new VideoError(502, `Claude could not write the script: ${why} You can copy the request into any AI chat instead.`);
    }
    return d.result;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function writeScript(video, length, run, signal) {
  const { title, channel = '', transcript } = video ?? {};
  if (![title, channel, transcript].every((s) => typeof s === 'string') || !transcript.trim() || !Object.hasOwn(LENGTHS, length)) throw new VideoError(400, 'Invalid request');
  return compose(videoPrompt({ title: title.slice(0, 200), channel: channel.slice(0, 100), transcript: transcript.slice(0, MAX_WORDS) }, length), run, signal);
}

export async function formatRaw({ text, amount, language }, run, signal) {
  if (typeof text !== 'string' || !text.trim() || !Object.hasOwn(AMOUNTS, amount) || !Object.hasOwn(LANGUAGES, language)) throw new VideoError(400, 'Invalid request');
  const used = text.slice(0, MAX_WORDS);
  const made = await compose(rawPrompt(used, amount, language), run, signal);
  return { ...made, numbers: newNumbers(parse(made.script), used) };
}

async function compose(prompt, run, signal) {
  const check = (text) => { const scenes = parse(text); return { text, scenes: scenes.length, pictures: scenes.some((s) => !['title', 'talk'].includes(s.visual.type)), warnings: [...new Set(scenes.flatMap((s) => s.warnings))] }; };
  let best = check(await ask(prompt, run, signal));
  if (best.warnings.length || !best.pictures) {
    // One chance to correct what the app cannot draw.
    const problems = best.warnings.length ? best.warnings : ['The answer was not a script with pictures.'];
    const again = check(await ask(`${prompt}\n\nYour first answer had problems.\n<answer>\n${best.text}\n</answer>\n<problems>\n${problems.join('\n')}\n</problems>\nReply with the whole corrected script.`, run, signal));
    if (again.pictures && again.warnings.length <= best.warnings.length || !best.pictures) best = again;
  }
  if (!best.pictures) throw new VideoError(502, 'Claude did not return a usable script. Try again.');
  return { script: best.text, warnings: best.warnings };
}
