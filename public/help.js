// "Watch me": the tutorial video with its steps, captions and short documentation.
// tools/watch-me.mjs records the video from the same list, so they always match.

import { HELP } from './store.js';

// `say` is what the voice says, with an English caption for each sentence.
export const STEPS = [
  {
    id: 'intro', title: 'What the app does', text: 'Write text, add a voice, and export a video for TikTok, Reels, Shorts, Facebook or YouTube.',
    say: [['စာ ထည့်လိုက်ရုံနဲ့ TikTok၊ Reels၊ Facebook အတွက် animation video ရပါတယ်။', 'Add your text and get an animation video for TikTok, Reels and Facebook.'],
      ['ဘယ်လို လုပ်ရမလဲ ကြည့်ရအောင်။', 'Let’s see how to do it.']],
  },
  {
    id: 'start', title: 'Start a new video', text: 'Click New video. Pick a template for a sale, a festival, a trend, a chat or a lesson, or start from Blank.',
    say: [['New video ကို နှိပ်ပါ။', 'Click New video.'],
      // NOT IN V1: record the tutorial again after changing these lines.
      // ['Video link ထည့်ရင် အကျဉ်းချုပ်ပြီး scene တွေ ရေးပေးပါတယ်။', 'Give it a video link, and it summarizes the video as scenes.'],
      // ['ကိုယ့်မှတ်စု ဒါမှမဟုတ် data ကိုလည်း ထည့်လို့ ရပါတယ်။', 'You can also paste your own notes or data.'],
      ['ဈေးရောင်းဖို့၊ ပွဲတော်၊ trend နဲ့ chat အတွက် template တွေ ရှိပါတယ်။', 'There are templates for sales, festivals, trends and chats.'],
      ['အခု Messenger order နဲ့ စကြည့်မယ်။', 'Now let’s start with Messenger order.']],
  },
  {
    id: 'write', title: 'Write your script', text: 'Edit the text on the left. The preview follows your cursor. In a chat, write viber, whatsapp, telegram, instagram, sms or imessage to change how it looks.',
    say: [['ဘယ်ဘက်မှာ စာကို ပြင်ပါ။', 'Edit the text on the left.'],
      ['ပြင်လိုက်တာနဲ့ preview က ချက်ချင်း ပြောင်းပါတယ်။', 'The preview changes as soon as you edit.'],
      ['Messenger နေရာမှာ Viber လို့ ရေးရင် Viber ပုံစံ ဖြစ်သွားပါတယ်။', 'Write viber in place of messenger, and it looks like Viber.']],
  },
  {
    id: 'photos', title: 'Add your photos', text: 'Click Picture and add your photos. Insert sends one in the chat, or puts it in a scene of its own. Insert all puts them together in the style you choose, such as a grid or a gallery.',
    say: [['Picture ကို နှိပ်ပြီး ကိုယ့်ဓာတ်ပုံကို ထည့်ပါ။', 'Click Picture and add your own photo.'],
      ['Insert ကို နှိပ်ရင် chat ထဲ ရောက်သွားပါတယ်။', 'Click Insert, and it goes into the chat.']],
  },
  {
    id: 'guide', title: 'Look in Format guide', text: 'It has a ready example of every block: groups, code, moving drawings, animal sounds, actions, dialogues, picture grids and galleries, chats, quizzes, a wheel, trends, offers and more. Point at an example to see it move. Insert puts it into your text.',
    say: [['Format guide မှာ အားလုံးအတွက် နမူနာတွေ ရှိပါတယ်။', 'Format guide has examples of everything.'],
      ['Motion နဲ့ Actions မှာ လှုပ်ရှားတဲ့ ပုံတွေ ရှိပါတယ်။', 'Motion and Actions have moving drawings.'],
      ['Mouse တင်လိုက်ရင် လှုပ်ရှားပြပါတယ်။', 'Point at an example to see it move.'],
      ['Drawings မှာ တိရစ္ဆာန် အသံတွေကို နားထောင်လို့ ရပါတယ်။', 'In Drawings, you can listen to animal sounds.'],
      ['နာမည်နောက်မှာ sound လို့ ရေးမှ video ထဲမှာ အသံ ထွက်ပါတယ်။', 'Write (sound) after the name to hear it in your video.'],
      ['Dialogue မှာ ဇာတ်ကောင်တွေ စကားပြောကြပါတယ်။', 'In Dialogue, characters talk to each other.'],
      ['Pictures မှာ grid၊ gallery နဲ့ zoom ပုံစံတွေ ရှိပါတယ်။', 'Pictures has a grid, a gallery, zoom and more.'],
      ['ဓာတ်ပုံ များရင် video က အလိုလို scroll လုပ်ပြပါတယ်။', 'With many photos, the video scrolls by itself.'],
      ['Business မှာ quiz၊ chat၊ ကံစမ်းဘီးနဲ့ trend တွေ ရှိပါတယ်။', 'Business has quizzes, chats, a wheel to spin and trends.'],
      ['ကြိုက်တာကို Insert နှိပ်ပါ။', 'Click Insert on the one you like.']],
  },
  {
    id: 'suggest', title: 'Type / or @ for suggestions', text: 'Type / at the start of a line to add any block without opening the guide. Type @ to change one scene, such as @theme for its colors or @time for its length. Keep typing to search, such as /quiz or @th. The / and @ buttons above the script do the same.',
    say: [['Slash ကို နှိပ်ရင် ဒါမှမဟုတ် ရိုက်ရင်လည်း ထည့်လို့ရတာတွေ ပေါ်လာပါတယ်။', 'Or click or type a slash to see what you can add.'],
      ['At sign ကတော့ scene တစ်ခုရဲ့ အရောင်နဲ့ အချိန်ကို ပြောင်းဖို့ပါ။', 'The at sign changes one scene, such as its colors and time.']],
  },
  {
    id: 'docs', title: 'Read and try the documentation', text: 'Click Documentation at the top. It explains everything, with examples. Type a word, / or @ in its search box. Click Edit & Preview on an example to change it and see its video: your script stays the same. Choose English or Burmese at the top.',
    say: [['အသုံးပြုပုံ အားလုံးကို Documentation မှာ ဖတ်နိုင်ပါတယ်။', 'Read how to use everything in Documentation.'],
      ['သိချင်တာကို ဒီမှာ ရိုက်ပြီး ရှာပါ။', 'Type here to find what you need.'],
      ['Edit and Preview ကို နှိပ်ရင် editor နဲ့ video ပေါ်လာပါတယ်။', 'Click Edit & Preview to open an editor with its video.'],
      ['စာကို ပြင်လိုက်တာနဲ့ video လည်း ပြောင်းပါတယ်။', 'Change the text, and the video changes too.'],
      ['English လို ဖြစ်ဖြစ်၊ မြန်မာလို ဖြစ်ဖြစ် ဖတ်နိုင်ပါတယ်။', 'You can read it in English or in Burmese.']],
  },
  {
    id: 'design', title: 'Choose a design', text: 'The Design tab has colors, styles, fonts, scene transitions and season effects, and a place for your brand name and logo.',
    say: [['Design မှာ အရောင်နဲ့ style ကို ရွေးပါ။', 'Under Design, choose colors and a style.'],
      ['Scene တွေ ပြောင်းတဲ့ ပုံစံကိုလည်း ရွေးနိုင်ပါတယ်။', 'You can also choose how scenes change.'],
      ['ပွဲတော်အလိုက် effect တွေလည်း ရှိပါတယ်။', 'There are effects for festivals too.']],
  },
  {
    id: 'voice', title: 'Add a voice', text: 'In the Sound tab, click Auto voice for all scenes. Or select a scene and press R to record yourself. Music is in the same tab.',
    say: [['Sound မှာ Auto voice for all scenes ကို နှိပ်ပါ။', 'Under Sound, click Auto voice for all scenes.'],
      ['Scene အားလုံးအတွက် အသံ ထွက်လာပါမယ်။', 'Every scene gets a voice.'],
      ['ကိုယ့်အသံနဲ့ Record လုပ်လည်း ရပါတယ်။', 'You can also record your own voice.']],
  },
  {
    id: 'play', title: 'Check it', text: 'Click Play or press Space. Click a scene in the list to jump to it and to its text.',
    say: [['Play ကို နှိပ်ပြီး စစ်ကြည့်ပါ။', 'Click Play and check it.']],
  },
  {
    id: 'export', title: 'Export the video', text: 'Choose portrait, landscape, square or feed above the preview. Then click Export MP4 and keep the tab open. The video downloads when it is ready.',
    say: [['Video အရွယ်အစားကို ရွေးပါ။', 'Choose the shape of the video.'],
      ['ပြီးရင် Export MP4 ကို နှိပ်ပါ။', 'Then click Export MP4.'],
      ['Video ကို အလိုလို download လုပ်ပေးပါတယ်။', 'The video downloads by itself.']],
  },
  {
    id: 'share', title: 'Post it', text: 'Post text writes words and hashtags for your post. Swipe post makes one picture of each scene.',
    say: [['Post text က တင်ဖို့ စာနဲ့ hashtag တွေ ရေးပေးပါတယ်။', 'Post text writes the words and hashtags for your post.'],
      ['Swipe post က scene တစ်ခုစီကို ပုံအဖြစ် ထုတ်ပေးပါတယ်။', 'Swipe post turns each scene into a picture.'],
      ['အခု ကိုယ့် video ကို စလုပ်ကြည့်ပါ။', 'Now make your own video.']],
  },
];

export const DOCS = [
  ['How to write scenes', [
    ['# Title', 'The opening scene'], ['## Heading', 'A new scene'], ['A paragraph', 'Spoken by the voice and shown as captions'], ['- item', 'A list, one item at a time'],
    ['> words', 'One big statement'], ['```motion … ```', 'Moving drawings, such as server: API'], ['girl typing: Su', 'An action, in a ```motion block. Format guide has them all under Actions'], ['```dialogue … ```', 'Characters who talk, such as boy Aung (happy): Hi!'],
    ['```flow … ```', 'Boxes and arrows, such as App -> Server: request'],
    ['```chat viber … ```', 'A chat like Viber, such as Customer: Hi! Also messenger, whatsapp, telegram, instagram, sms and imessage'], ['Me: photo: bag', 'In a chat, sends your picture called bag. Add it with the Picture button'],
    ['```quiz … ```', 'A question with a timer. Format guide → Business also has polls, offers, products, charts and a wheel to spin'], ['---', 'A new scene without a heading'],
    ['@wait 2', 'A pause of 2 seconds. @transition zoom and @font change one scene'], [':database:', 'An icon, anywhere in your text'],
  ]],
  ['Pictures and sounds', [
    ['```picture … ```', 'Your own photos, one name per line, such as shop: Our new shop. Add them with the Picture button'],
    ['```picture grid', 'All photos together. Also gallery, mosaic, circle (people), list (photo and text), carousel and polaroid. With many photos the video scrolls by itself'],
    ['```picture compare', 'Before and after, with a line that slides across. Write two names'],
    ['```picture zoom-in', 'The camera moves closer. Also zoom-out, pan (sideways), still (no zoom) and full (the whole screen)'],
    ['```picture phone', 'A screenshot in a phone. browser puts it in a browser window'],
    [':snake:', 'A moving drawing in any text. Format guide → Drawings has all of them'],
    [':snake:(sound)', 'The same with its sound. Animals are silent until you write (sound). 🐍(sound) works too'],
    ['snake: Cobra (sound)', 'A sound in a ```motion block. A color and a speed can be there too: (green, sound, slow)'],
  ]],
  ['Settings in the text', [
    ['@time 8', 'This scene lasts 8 seconds, or longer when its voice needs it'], ['@wait 2', 'A pause before the next block of a group, or the next line of a motion or flow block'],
    ['@group … @end', 'Several blocks in one scene. A paragraph is spoken when the block below it appears'], ['@view', 'Shows the next block without reading it aloud'],
    ['@theme ocean', 'Colors of one scene. Also @background #0E4430, @pattern, @style, @font, @transition and @season'],
  ]],
  ['Keyboard', [
    ['Space', 'Play or pause. While recording, show the next item'], ['R', 'Start or stop recording the selected scene'],
    ['/', 'At the start of a line: every block. In a ```motion, ```dialogue or ```picture block: drawings, characters or your pictures. The / button above the script does the same'],
    ['@', 'At the start of a line: settings of a scene, such as @theme and @time. There is a button for it too'],
    [': and {', 'In any text: icons and drawings after :, and colors after {'],
    ['↑ ↓ Enter Tab', 'Choose and insert a suggestion. Esc closes them'],
    ['Ctrl+F', 'Find in your script. Enter goes to the next match, Shift+Enter to the previous one'], ['Ctrl+H', 'Find and replace'], ['Ctrl+Z', 'Undo in the script, also after Replace all'],
  ]],
  ['If something goes wrong', [
    ['The auto voice does not answer', HELP.voice],
    ['You do not like how your recording sounds', 'Click its scene, then choose a Voice color and a Tone under Voice. Listen plays it. Original voice brings your recording back.'],
    ['A word sounds wrong', 'Open Sound, then Pronunciation, and write how it should sound.'],
    ['A scene is marked red', 'Its text changed after the voice was made. Click Auto voice for all scenes again. It only remakes those scenes. With Auto sync under Sound, this happens by itself.'],
    ['A drawing is missing', 'Click its scene and read the red note on the right. The name is probably not in Format guide.'],
    ['A photo is missing', 'Click Picture, add the photo, and write its name exactly as it is shown there.'],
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
