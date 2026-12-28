// How a chat block looks in the style of well-known apps: "```chat viber" or
// "```chat viber dark". Only colors and shapes, no logos. To add an app, add an
// entry here.
//   bg, bar, barInk: the screen, and the bar at the top
//   mine, other: [bubble, text]        ticks: [sent, seen], in the bubble with the time
//   seen: the word below my last message   faces: a picture next to the other person's bubbles
export const CHAT_STYLES = {
  messenger: {
    name: 'Messenger', use: 'Facebook Messenger. Blue bubbles, "Seen"', status: 'Active now', seen: 'Seen', faces: true, round: 36, bold: '#0A6CDF',
    light: { bg: '#FFFFFF', bar: '#FFFFFF', barInk: '#0A6CDF', title: '#050505', mine: ['#0A6CDF', '#FFFFFF'], other: ['#EDEEF1', '#050505'], dim: '#65676B' },
    dark: { bg: '#0B0B0D', bar: '#18191B', barInk: '#4DA3FF', title: '#FFFFFF', mine: ['#0A6CDF', '#FFFFFF'], other: ['#303136', '#F2F3F5'], dim: '#A8ABB1' },
  },
  viber: {
    name: 'Viber', use: 'Purple bar, light purple bubbles, times and ticks', status: 'Online', ticks: true, round: 26,
    light: { bg: '#F1EFF7', bar: '#665CAC', barInk: '#FFFFFF', title: '#FFFFFF', mine: ['#DCD8F7', '#1F1B33'], other: ['#FFFFFF', '#1F1B33'], dim: '#6A6580', tick: '#6A4FE0' },
    dark: { bg: '#17151F', bar: '#2B2740', barInk: '#CFC8FF', title: '#FFFFFF', mine: ['#51479A', '#FFFFFF'], other: ['#2E2B3A', '#F3F1FA'], dim: '#A7A2BA', tick: '#C9C1FF' },
  },
  whatsapp: {
    name: 'WhatsApp', use: 'Green bar, light green bubbles, blue ticks', status: 'online', ticks: true, tail: true, round: 18, paper: true,
    light: { bg: '#EFE8DF', bar: '#00705F', barInk: '#FFFFFF', title: '#FFFFFF', mine: ['#D9FDD3', '#111B21'], other: ['#FFFFFF', '#111B21'], dim: '#5B676E', tick: '#1787C9' },
    dark: { bg: '#0B141A', bar: '#1F2C33', barInk: '#E9EDEF', title: '#E9EDEF', mine: ['#005C4B', '#F2FFFB'], other: ['#202C33', '#E9EDEF'], dim: '#9DB0B9', tick: '#62C8F5' },
  },
  telegram: {
    name: 'Telegram', use: 'Green wallpaper, times and green ticks', status: 'online', ticks: true, tail: true, round: 28, paper: true,
    light: { bg: '#BBD3AE', bar: '#FFFFFF', barInk: '#2377B5', title: '#111111', mine: ['#EDFDDC', '#10210A'], other: ['#FFFFFF', '#111111'], dim: '#4C5C49', tick: '#2F8F33' },
    dark: { bg: '#0E1621', bar: '#17212B', barInk: '#6AB7F0', title: '#FFFFFF', mine: ['#2B5278', '#FFFFFF'], other: ['#182533', '#F5F5F5'], dim: '#A3B4C4', tick: '#8CD0FF' },
  },
  instagram: {
    name: 'Instagram', use: 'Direct messages. Purple bubbles, "Seen"', status: 'Active now', seen: 'Seen', faces: true, ring: true, round: 38,
    light: { bg: '#FFFFFF', bar: '#FFFFFF', barInk: '#111111', title: '#111111', mine: ['#7A3FF2', '#FFFFFF'], fade: '#B52FC9', other: ['#EFEFF1', '#111111'], dim: '#6B6B73' },
    dark: { bg: '#050507', bar: '#050507', barInk: '#F5F5F5', title: '#F5F5F5', mine: ['#7A3FF2', '#FFFFFF'], fade: '#B52FC9', other: ['#26262B', '#F5F5F5'], dim: '#A5A5AE' },
  },
  sms: {
    name: 'SMS', use: 'Text messages. Green bubbles, the name in the middle', status: 'Text message', seen: 'Delivered', tail: true, middle: true, round: 34,
    light: { bg: '#FFFFFF', bar: '#F6F6F8', barInk: '#0A6CDF', title: '#111111', mine: ['#1B8A3F', '#FFFFFF'], other: ['#E7E7EB', '#111111'], dim: '#6A6A70' },
    dark: { bg: '#050507', bar: '#17171A', barInk: '#4DA3FF', title: '#F5F5F5', mine: ['#1B8A3F', '#FFFFFF'], other: ['#2A2A2E', '#F5F5F5'], dim: '#A5A5AE' },
  },
  imessage: {
    name: 'iMessage', use: 'Messages on an iPhone. Blue bubbles, "Delivered"', status: 'iMessage', seen: 'Delivered', tail: true, middle: true, round: 34,
    light: { bg: '#FFFFFF', bar: '#F6F6F8', barInk: '#0A6CDF', title: '#111111', mine: ['#0A6CDF', '#FFFFFF'], other: ['#E7E7EB', '#111111'], dim: '#6A6A70' },
    dark: { bg: '#050507', bar: '#17171A', barInk: '#4DA3FF', title: '#F5F5F5', mine: ['#0A6CDF', '#FFFFFF'], other: ['#2A2A2E', '#F5F5F5'], dim: '#A5A5AE' },
  },
};
const ALSO = { facebook: 'messenger', fb: 'messenger', wa: 'whatsapp', tg: 'telegram', ig: 'instagram', insta: 'instagram', text: 'sms', message: 'sms', iphone: 'imessage' };

// "viber dark" as { app, dark }, and the words nobody knows.
export function chatStyle(text) {
  const found = { unknown: [] };
  for (const word of text.toLowerCase().replace(/what'?s\s+app/, 'whatsapp').split(/[\s,]+/).filter(Boolean)) {
    const name = Object.hasOwn(ALSO, word) ? ALSO[word] : word;
    if (word === 'dark') found.dark = true;
    else if (Object.hasOwn(CHAT_STYLES, name)) found.app = name;
    else if (!['style', 'light', 'plain'].includes(word)) found.unknown.push(word);
  }
  return found;
}

// "9:41 PM" as minutes and the way it is written, or null.
export function clockIn(text) {
  const m = /^(\d{1,2})[:.](\d\d)\s*([ap]m)?$/i.exec(text.trim());
  return m && +m[1] < 24 && +m[2] < 60 && !(m[3] && (+m[1] < 1 || +m[1] > 12)) ? { at: (+m[1] % (m[3] ? 12 : 24)) * 60 + +m[2] + (/^p/i.test(m[3] ?? '') ? 720 : 0), half: !!m[3] } : null;
}
export function clockText({ at, half }, later = 0) {
  const all = (at + later) % 1440;
  const h = Math.floor(all / 60);
  return `${half ? h % 12 || 12 : h}:${String(all % 60).padStart(2, '0')}${half ? (h < 12 ? ' AM' : ' PM') : ''}`;
}
