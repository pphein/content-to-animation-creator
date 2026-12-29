// Makes the text of a post from the script. No AI: it only puts together what the
// script says, so nothing in it is invented.
import { plain, visualsOf } from './parser.js';
import { SEASONS, seasonOf } from './season.js';

export const POST_APPS = { tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook' };

const text = (value) => plain(value ?? '').replace(/\s+/g, ' ').trim();
// The most important words of a block, if it has some.
function said(v) {
  if (v.type === 'hook') return v.items.map((i) => text(i.label)).join(' ');
  if (v.type === 'poll' || v.type === 'quiz') return text(v.question);
  if (v.type === 'word') return [text(v.items[0]?.label), text(v.items.find((i) => i.part === 'meaning')?.label)].filter(Boolean).join(' = ');
  if (v.type === 'mistake') return text(v.items.find((i) => i.part === 'right')?.label);
  if (v.type === 'phrases') return v.items.slice(0, 3).map((i) => text(i.label)).join(', ');
  if (v.type === 'comment' || v.type === 'ask') return text(v.items[0]?.label);
  if (v.type === 'recap' || v.type === 'challenge') return text(v.title);
  if (v.type === 'blank') return text(v.question).replace('…', '____');
  if (v.type === 'spin') return text(v.question);
  if (v.type === 'quote') return text(v.text);
  if (v.type === 'product') return [text(v.name), text(v.now)].filter(Boolean).join(' – ');
  if (v.type === 'offer') return [text(v.title), [text(v.was), text(v.now)].filter(Boolean).join(' → '), text(v.until)].filter(Boolean).join(' – ');
  if (v.type === 'event' || v.type === 'announce') return [v.title, v.date, v.time, v.place].map(text).filter(Boolean).join(' – ');
  return '';
}
const asks = (v) => (v.type === 'cta' ? [v.title, v.link] : v.type === 'follow' ? [v.title] : v.type === 'slider' ? [v.question, v.note] : v.type === 'poll' || v.type === 'blank' || v.type === 'challenge' ? [v.note] : []).map(text).filter(Boolean).join(' ');
const tag = (name) => `#${name.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu, '')}`;

function tags(scenes, look) {
  const all = scenes.flatMap((s) => visualsOf(s));
  const seasons = [seasonOf(look), ...scenes.map((s) => seasonOf(look, s))].filter((s) => s !== 'none');
  const has = (...types) => all.some((v) => types.includes(v.type));
  return [
    ...all.flatMap((v) => (v.type === 'challenge' && v.tag ? [v.tag] : [])),
    ...seasons.map((s) => SEASONS[s].name.split(/[,(]/)[0]),
    look.brand,
    has('offer') && 'Promotion', has('product') && 'OnlineShop', has('quiz') && 'Quiz', has('code') && 'Coding', has('word', 'phrases', 'mistake') && 'LearnEnglish',
    scenes.some((s) => /[\u1000-\u109f]/.test(JSON.stringify([s.heading, s.narration, all]))) && 'Myanmar',
  ].filter(Boolean).map(tag).filter((t, i, list) => /\p{L}/u.test(t) && list.indexOf(t) === i);
}

export function postText(scenes, look, app) {
  if (!scenes.length) return '';
  const lines = scenes.map((s) => ({ head: text(s.heading), more: visualsOf(s).map(said).filter(Boolean).join(' '), ask: visualsOf(s).map(asks).filter(Boolean).join(' '), voice: text(s.narration) }));
  const first = lines[0];
  const title = first.head || first.more || first.voice.split(/(?<=[။.!?])/)[0] || lines.map((l) => l.head || l.more).find(Boolean) || '';
  const ask = lines.map((l) => l.ask).filter(Boolean).at(-1);
  const points = [...new Set([first.head && first.more, ...lines.slice(1).map((l) => (l.head && l.more ? `${l.head}: ${l.more}` : l.head || l.more))])].filter((p) => p && p !== title && p !== ask);
  // Facebook and Instagram show more of a text. On TikTok the video says the rest.
  const body = app !== 'tiktok' ? [first.voice !== title && first.voice, points.slice(0, 6).map((p) => `• ${p}`).join('\n')].filter(Boolean) : [];
  return [title, ...body, ask, tags(scenes, look).slice(0, app === 'facebook' ? 3 : 5).join(' ')].filter(Boolean).join('\n\n');
}
