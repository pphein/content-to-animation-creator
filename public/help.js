// "Watch me": the tutorial video with its steps, captions and short documentation.
// tools/watch-me.mjs records the video from the same list, so they always match.

import { HELP } from './store.js';

// `say` is what the voice says, with an English caption for each sentence.
export const STEPS = [
  {
    id: 'intro', title: 'What the app does', text: 'Paste content, add a voice, and export a video: portrait for Shorts, Reels and TikTok, or landscape for YouTube.',
    say: [['စာ ထည့်လိုက်ရုံနဲ့ Shorts၊ Reels၊ TikTok အတွက် animation video ရပါတယ်။', 'Add your text and get an animation video for Shorts, Reels and TikTok.'],
      ['ဘယ်လို လုပ်ရမလဲ ကြည့်ရအောင်။', 'Let’s see how to do it.']],
  },
  {
    id: 'start', title: 'Start a new video', text: 'Click New video. Pick a template and replace its text, or start from Blank with your own.',
    say: [['New video ကို နှိပ်ပါ။', 'Click New video.'],
      // NOT IN V1: record the tutorial again after changing these lines.
      // ['Video link ထည့်ရင် အကျဉ်းချုပ်ပြီး scene တွေ ရေးပေးပါတယ်။', 'Give it a video link, and it summarizes the video as scenes.'],
      // ['ကိုယ့်မှတ်စု ဒါမှမဟုတ် data ကိုလည်း ထည့်လို့ ရပါတယ်။', 'You can also paste your own notes or data.'],
      ['Blank နဲ့ စပြီး ကိုယ့်စာကို ထည့်လို့ ရပါတယ်။', 'You can start from Blank with your own text.'],
      ['အခု template တစ်ခုနဲ့ စကြည့်မယ်။', 'Now let’s start with a template.']],
  },
  {
    id: 'write', title: 'Write your script', text: 'Edit the text on the left. Paragraphs are spoken. Lists, code, drawings and dialogues are shown. The preview follows your cursor.',
    say: [['ဘယ်ဘက်မှာ စာကို ပြင်ပါ။', 'Edit the text on the left.'],
      ['စာပိုဒ်တွေက ပြောမယ့် အသံပါ။', 'Paragraphs are what the voice says.'],
      ['List၊ code နဲ့ ပုံတွေက မြင်ရမယ့် အရာတွေပါ။', 'Lists, code and drawings are what people see.'],
      ['ပြင်လိုက်တာနဲ့ preview က ချက်ချင်း ပြောင်းပါတယ်။', 'The preview changes as soon as you edit.']],
  },
  {
    id: 'pictures', title: 'Add drawings and icons', text: 'Open Format guide to find icons, moving drawings, characters and diagrams. Insert puts one into your text.',
    say: [['Format guide ထဲမှာ icon တွေ၊ လှုပ်ရှားတဲ့ ပုံတွေ ရှိပါတယ်။', 'Format guide has icons and moving drawings.'],
      ['လိုချင်တာကို ရှာပြီး Insert ကို နှိပ်ပါ။', 'Search for what you want and click Insert.']],
  },
  {
    id: 'design', title: 'Choose a design', text: 'The Design tab changes colors, patterns and style for the whole video.',
    say: [['Design မှာ ကြိုက်တဲ့ အရောင်ကို ရွေးပါ။', 'Under Design, choose the colors you like.']],
  },
  {
    id: 'voice', title: 'Add a voice', text: 'In the Sound tab, click Auto voice for all scenes. Or select a scene and press R to record yourself.',
    say: [['Sound မှာ Auto voice for all scenes ကို နှိပ်ပါ။', 'Under Sound, click Auto voice for all scenes.'],
      ['Scene အားလုံးအတွက် အသံ ထွက်လာပါမယ်။', 'Every scene gets a voice.'],
      ['ကိုယ့်အသံနဲ့ Record လုပ်လည်း ရပါတယ်။', 'You can also record your own voice.']],
  },
  {
    id: 'play', title: 'Check it', text: 'Click Play or press Space. Click a scene in the list to jump to it.',
    say: [['Play ကို နှိပ်ပြီး စစ်ကြည့်ပါ။', 'Click Play and check it.']],
  },
  {
    id: 'export', title: 'Export the video', text: 'Click Export MP4, and keep the tab open. The video downloads to your device when it is ready.',
    say: [['အားလုံး ကောင်းပြီဆိုရင် Export MP4 ကို နှိပ်ပါ။', 'When everything is good, click Export MP4.'],
      ['ပြီးသွားရင် video ကို အလိုလို download လုပ်ပေးပါတယ်။', 'When it is ready, the video downloads by itself.']],
  },
];

const DOCS = [
  ['How to write scenes', [
    ['# Title', 'The opening scene'], ['## Heading', 'A new scene'], ['A paragraph', 'Spoken by the voice and shown as captions'], ['- item', 'A list, one item at a time'],
    ['> words', 'One big statement'], ['```motion … ```', 'Moving drawings, such as server: API'], ['girl typing: Su', 'An action, in a ```motion block. Format guide has them all under Actions'], ['```dialogue … ```', 'Characters who talk, such as boy Aung (happy): Hi!'],
    ['```flow … ```', 'Boxes and arrows, such as App -> Server: request'], [':database:', 'An icon, anywhere in your text'],
  ]],
  ['Keyboard', [
    ['Space', 'Play or pause. While recording, show the next item'], ['R', 'Start or stop recording the selected scene'],
    ['/', 'At the start of a line: suggestions for every block. They also open in a ```motion or ```dialogue block, and after :, { and @'],
    ['↑ ↓ Enter Tab', 'Choose and insert a suggestion. Esc closes them'],
    ['Ctrl+F', 'Find in your script. Enter goes to the next match, Shift+Enter to the previous one'], ['Ctrl+H', 'Find and replace'], ['Ctrl+Z', 'Undo in the script, also after Replace all'],
  ]],
  ['If something goes wrong', [
    ['The auto voice does not answer', HELP.voice],
    ['You do not like how your recording sounds', 'Click its scene, then choose a Voice color and a Tone under Voice. Listen plays it. Original voice brings your recording back.'],
    ['A word sounds wrong', 'Open Sound, then Pronunciation, and write how it should sound.'],
    ['A scene is marked red', 'Its text changed after the voice was made. Click Auto voice for all scenes again. It only remakes those scenes. With Auto sync under Sound, this happens by itself.'],
    ['A drawing is missing', 'Click its scene and read the red note on the right. The name is probably not in Format guide.'],
    // NOT IN V1:
    // ['A video link does not work', 'The video needs captions. If it has none, paste its words under Raw content or data.'],
  ]],
  ['About', [
    ['Names and logos', 'Facebook, YouTube and other names and logos belong to their owners. This app is not connected with them or approved by them.'],
    ['Licence', 'This app is free software under the MIT License. Fonts and icons have their own free licences, in public/fonts.'],
  ]],
];

const el = (tag, props = {}, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// Fills the dialog the first time it opens.
export async function showHelp(dialog) {
  dialog.showModal();
  if (dialog.dataset.ready) return;
  dialog.dataset.ready = 'yes';
  const video = dialog.querySelector('video');
  const times = await fetch('/help/watch-me.json').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  video.hidden = !times;
  const steps = STEPS.map(({ id, title, text }, i) => {
    const from = times?.steps[id];
    const b = el('button', { type: 'button', disabled: from === undefined }, el('strong', { textContent: `${i + 1}. ${title}` }),
      ...(from === undefined ? [] : [el('span', { className: 'at', textContent: clock(from) })]), el('span', { textContent: text }));
    b.onclick = () => { video.currentTime = from + 0.01; video.play().catch(() => {}); };
    return el('li', {}, b);
  });
  dialog.querySelector('ol').replaceChildren(...steps);
  dialog.querySelector('.docs').replaceChildren(...DOCS.map(([title, rows]) => el('section', {}, el('h3', { textContent: title }),
    el('dl', {}, ...rows.flatMap(([name, use]) => [el('dt', { textContent: name }), el('dd', { textContent: use })])))));
  if (!times) return;
  for (const [k, label, lang] of [[0, 'မြန်မာ', 'my'], [1, 'English', 'en']]) {
    const track = video.addTextTrack('captions', label, lang);
    times.captions.forEach(({ step, line, from, to }) => track.addCue(new VTTCue(from, to, STEPS.find((s) => s.id === step).say[line][k])));
    track.mode = k ? 'disabled' : 'showing';
  }
  video.ontimeupdate = () => {
    const now = STEPS.findLastIndex(({ id }) => video.currentTime >= times.steps[id]);
    steps.forEach((li, i) => li.firstChild.setAttribute('aria-current', i === now && video.currentTime > 0));
  };
}
