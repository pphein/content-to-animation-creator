// The format guide: live examples that can be inserted into the script.
import { parse } from './parser.js';
import { buildTimeline, entry, sceneAt } from './timeline.js';
import { drawFrame } from './render.js';
import { FONTS, loadFonts } from './fonts.js';
import { EVENTS, SEASON_GROUPS } from './season-events.js';
import { SEASONS } from './season.js';
import { TRANSITIONS } from './transitions.js';
import { DEFAULT_LOOK, PATTERNS, PLACES, SHAPES, STYLES, THEMES, resolveLook } from './look.js';
import { ICONS, ICON_GROUPS } from './icons.js';
import { COLORS, plain } from './markup.js';
import { FORMS, LIMITS, OWN, SPEEDS, TENSES, readOwn, rowsIn, sample, sentenceFor, textOf, HAIR, HATS, MOODS } from './lesson.js';
import { PICTURE_TITLES, PICTURE_USE } from './motion-pictures.js';
import { SIGN_SAY, SIGN_TITLES, SIGN_USE, isSign, markFor } from './motion-signs.js';
import { DEEDS, DOERS, MOTION_GROUPS, PICTURE_GROUPS, drawMotion, isPerson, motionFor } from './motion.js';
import { METHODS, STATUS, VALUES, callsIn, callsText } from './motion-values.js';
import { WORDS } from './motion-words.js';
import { FEELINGS, SPEAKERS } from './cast.js';
import { aiInstructions } from './instructions.js';
import { ENGLISH_TOPICS, LESSON_BLOCKS, LESSON_FLOWS, OWN_DRAWINGS } from './english.js';
import { DEVOPS_FLOWS, DEVOPS_TOPICS } from './devops.js';
import { FOOTBALL_SAY, FOOTBALL_TITLES, FOOTBALL_TOPICS, FOOTBALL_USE, FOOTBALL_USES } from './football-guide.js';
import { TOPICS } from './software.js';
import { withSamples } from './pictures.js';
import { samplePicture } from './sample-pictures.js';
import { ANIMAL_SOUNDS, soundOf } from './animal-sounds.js';

const BASICS = [
  { title: 'Opening scene', note: 'One # makes a large title.', text: '# **Cache** ဆိုတာ ဘာလဲ?' },
  { title: 'Heading and script', note: '## starts a new scene. Paragraphs are what you say, and become captions.', text: '## Server\n\nServer က request ကို လက်ခံပါတယ်။\n\n> Request တိုင်းမှာ **response** ရှိတယ်' },
  { title: 'List', note: 'Items appear one at a time. Use 1. 2. 3. for numbers.', text: '## Tips\n\n- Code ကို ဖတ်ပါ\n- `git status` ကြည့်ပါ\n- Test ရေးပါ' },
  { title: 'Table', note: 'Rows appear one at a time. Use 2 or 3 columns.', text: '| Stack | Queue |\n|---|---|\n| LIFO | FIFO |\n| push / pop | enqueue / dequeue |' },
  { title: 'Scene time', note: '@time sets how many seconds one scene lasts, from 2 to 300. Write it under the heading, or below the paragraph or block. A longer voice is never cut off.', text: '## ခဏ စဉ်းစားကြည့်ပါ\n@time 8\n\n- API ဆိုတာ ဘာလဲ?\n- ဘယ်မှာ သုံးလဲ?' },
  { title: 'Big statement', note: '--- starts a scene without a heading.', text: '---\n\n> တစ်ခါ ရေး၊ **အမြဲ သုံး**' },
];

const ICON_USES = [
  { title: 'Icon as a bullet', note: 'Put the icon first in a list item.', text: '## Password\n\n- :check: ရှည်ရှည် ထားပါ\n- :shield: 2FA ဖွင့်ပါ\n- :x: နာမည် မသုံးပါနဲ့' },
  { title: 'Icons in boxes', note: 'Write the icon once. After that the name alone means the same box.', text: '```flow\n:user: User -> :server: Server: request\nServer -> :database: Database: query\n```' },
  { title: 'Icons in text', note: 'Works in titles, quotes, tables and notes too. The voice skips icons.', text: '# :rocket: **Deploy** လုပ်မယ်' },
];

const COLOR_USES = [
  { title: 'Colored words', note: 'Write {color:words}. Good for right and wrong, or before and after.', text: '> {red:နှေးတဲ့} query ကို {green:မြန်အောင်} လုပ်မယ်' },
  { title: 'Highlight and bold', note: '==words== fills the background. **words** uses the accent color.', text: '> ==Index== က **database** ကို မြန်စေတယ်' },
  { title: 'Colors in tables', note: 'Use the same color for the same meaning everywhere.', text: '| O(1) | O(n²) |\n|---|---|\n| {green:မြန်} | {red:နှေး} |\n| :check: Hash map | :x: Nested loop |' },
  { title: 'Words in < >', note: 'A word such as <javascript> is shown exactly like that, as code. The voice reads only the word. In bold, a highlight or a color it takes that style.', text: '> Script ရေးဖို့ <javascript> ကို သုံးပါတယ်' },
];

const GROUPS = [
  { title: 'Several blocks in one scene', note: 'Everything between @group and @end stays in one scene. The blocks appear one after another.', text: '## Login လုပ်ပုံ\n\n@group\n\n```motion\ngirl typing: မြမြ\n```\n\n- Password ရိုက်\n- Server က စစ်\n\n```js\nif (ok) login();\n```\n\n@end' },
  { title: 'Say something for each block', note: 'A paragraph is spoken when the block below it appears.', text: '## Cache\n\n@group\n\nCache က data ကို ခဏ သိမ်းထားပါတယ်။\n\n```motion\ncache: Cache\n```\n\nCode နဲ့ ဒီလို ရေးပါတယ်။\n\n```js\ncache.set("user", su);\ncache.get("user");\n```\n\n@end' },
  { title: 'Wait before a block', note: '@wait 2 is a pause of 2 seconds before the next block appears. Use 0.5 to 30 seconds. The auto voice is quiet during the pause.', text: '## အဖြေက ဘာလဲ\n\n@group\n> 2 + 3 × 4 = ?\n\n@wait 3\n- :check: 14 ပါ\n@end' },
  { title: 'Wait inside motion or flow', note: 'Write @wait on its own line inside the block. The next line appears after the pause.', text: '## Server ဆီ သွားပုံ\n\n@group\n```motion\nlaptop: Browser\n@wait 2\nserver: Server\n```\n\n```flow\nBrowser -> Server: request\n@wait 2\nServer -> Browser: response\n```\n@end' },
  { title: 'A font for one block', note: 'Write @font above a block in a group, and only that block changes. Under a heading it changes the whole scene.', text: '## စကားပုံ\n\n@group\n@font handwriting\n> Practice makes **perfect**.\n\n- နေ့တိုင်း လေ့ကျင့်ပါ\n- အမှားကနေ သင်ယူပါ\n@end' },
  { title: 'Only show, do not read', note: 'The auto voice reads lists, quotes and dialogues. Write @view above one to only show it, or @group view for the whole group.', text: '## Git\n\n@group\n\nCommand သုံးခုကို မှတ်ထားပါ။\n\n@view\n- git add\n- git commit\n- git push\n\n```motion\nboy typing: Aung\n```\n\n@end' },
];

const CODE = [
  { title: 'Step through lines', note: '{1,3-4} highlights line 1, then lines 3 to 4. Press Space for each step while recording.', text: '```js {1,2-3}\nfunction add(a, b) {\n  const sum = a + b;\n  return sum;\n}\n```' },
  { title: 'Right and wrong lines', note: 'good{…} marks lines green, bad{…} marks them red.', text: '```python bad{2} good{4}\n# မှား\nif user == None:\n# မှန်\nif user is None:\n    return\n```' },
  { title: 'Font size', note: 'size{…} sets the font size of one block, from 24 to 96. For the whole video, use Design → Code font size.', text: '```js size{72}\nlet a = 1;\na += 1;\n```' },
  { title: 'Before and after', note: 'In a diff block, lines that start with - are red and + are green.', text: '```diff\n- var count = 0;\n+ let count = 0;\n  count += 1;\n```' },
  { title: 'Terminal commands', note: 'Use sh for commands. Text after # is a comment.', text: '```sh\n# Branch အသစ် ဖန်တီး\ngit switch -c login\ngit push -u origin login\n```' },
];

const PICTURE_USES = [
  { title: 'Your own picture', note: 'Add it with the Picture button, or drop or paste it into the script. Write its name, and a caption after the colon if you like. It zooms in slowly.', text: '## ဆိုင်အသစ်\n\n```picture\nshop: ဆိုင်ခွဲအသစ် ဖွင့်ပါပြီ\n```' },
  { title: 'Several pictures', note: 'One name per line. They follow each other, one step each.', text: '```picture\nbefore: အရင်က\nafter: အခု\n```' },
  { title: 'The whole screen', note: 'Write full after picture. The picture fills the screen, behind the heading and captions, so its edges can be cut off.', text: '## ပင်လယ်ကမ်းခြေ\n\n```picture full\nbeach\n```' },
];
const PICTURE_MANY = [
  { title: 'Grid', note: 'Write grid after picture. The pictures come one by one and stay, all the same size. Best with 4, 6 or 9.', text: '## ထုတ်ကုန်များ\n\n```picture grid\nbag: အိတ်\nshoes: ဖိနပ်\nwatch: နာရီ\nhat: ဦးထုပ်\n```' },
  { title: 'Gallery', note: 'One large picture, with all of them small below. The frame moves to the one that is shown.', text: '## ခရီးသွား ဓာတ်ပုံများ\n\n```picture gallery\nbeach: ပင်လယ်\nforest: သစ်တော\ncity: မြို့\nsunrise: နေထွက်ချိန်\n```' },
  { title: 'Mosaic', note: 'The first picture is large and the others share the rest. Good for a place or an event, with 3 to 5 pictures.', text: '```picture mosaic\nbeach: ခရီးစဉ်\ncity\nforest\n```' },
  { title: 'Many pictures', note: 'When there are more than 9 in a grid or in circles, or more than 5 in a mosaic or a list, the video scrolls down to the next ones by itself, so all of them are seen. A bar at the side shows how far it is.', text: '## ဓာတ်ပုံ အားလုံး\n\n```picture mosaic\nbeach: ပင်လယ်\ncity\nforest\nsunrise\ncoffee\nshop: ဈေးဝယ်\nburger\ncake\nhat\nwatch\n```' },
  { title: 'Carousel', note: 'The pictures slide past like a carousel post, one step each, with the next one showing at the side. Good for products, menus and steps.', text: '## ထုတ်ကုန်အသစ်များ\n\n```picture carousel\nbag: လက်ကိုင်အိတ်\nshoes: ဖိနပ်\nwatch: နာရီ\n```' },
  { title: 'List with photos', note: 'A photo and its text in each row. Good for a menu, a price list or steps.', text: '## မီနူး\n\n```picture list\ncoffee: **ကော်ဖီ** 3,000 ကျပ်\nburger: **ဘာဂါ** 6,500 ကျပ်\ncake: **ကိတ်** 4,000 ကျပ်\n```' },
  { title: 'People in circles', note: 'Round photos with names below, for a team, speakers or customers.', text: '## ကျွန်တော်တို့ အဖွဲ့\n\n```picture circle\nsu: Su, Designer\naung: Aung, Developer\nmya: Mya, Writer\nko: Ko Ko, Manager\n```' },
  { title: 'Before and after', note: 'Two pictures in the same place. The line goes across, then stops in the middle. Use two photos of the same size.', text: '## ပြုပြင်ပြီး\n\n```picture compare\nbefore: အရင်က\nafter: အခု\n```' },
  { title: 'Polaroid', note: 'Photos in white frames fall on a pile, one step each. Text after the colon is written on the frame.', text: '```picture polaroid\nbeach: မနက်ခင်း\ncity: သူငယ်ချင်းများ\nforest: ခရီး\n```' },
];
const PICTURE_MOVES = [
  { title: 'Zoom in', note: 'Moves closer, to the middle of the picture. Put what matters in the middle of the photo.', text: '```picture zoom-in\nshop: အထဲ ဝင်ကြည့်ရအောင်\n```' },
  { title: 'Zoom out', note: 'Starts close, then shows everything. Good for a surprise.', text: '```picture zoom-out\ncity: မြို့တစ်မြို့လုံး\n```' },
  { title: 'Pan', note: 'Moves slowly from left to right. Best with a wide photo, such as a view.', text: '```picture pan\nbeach: ပင်လယ်ကမ်းခြေ\n```' },
];
const PICTURE_SCREENS = [
  { title: 'A screenshot', note: 'Write still after picture, so that it does not zoom and all of its edges are seen.', text: '```picture still\nweb-screen: Dashboard အသစ်\n```' },
  { title: 'In a phone', note: 'A screenshot of an app inside a phone. A long one starts at its top.', text: '## App အသစ်\n\n```picture phone\napp-screen: ဖုန်းနဲ့ မှာလို့ရပြီ\n```' },
  { title: 'In a browser', note: 'A screenshot of a website inside a browser window.', text: '## Website အသစ်\n\n```picture browser\nweb-screen: Dashboard အသစ်\n```' },
];

const BUSINESS_USES = [
  { title: 'Big numbers', note: 'stats counts up to each number. One per line: name, colon, value. An icon can come first.', text: '## ဒီနှစ် ရလဒ်\n\n```stats\n:users: Customers: 12,500+\n:trending: Growth: +38%\n:star: Rating: 4.8\n```' },
  { title: 'Bar chart', note: 'chart draws your numbers. Values such as 1.2M, 85% or $900 work.', text: '## ရောင်းအား\n\n```chart\nYangon: 420\nMandalay: 310\nNaypyidaw: 180\nTaunggyi: 95\n```' },
  { title: 'Column chart', note: 'Write column after chart. Good for months. Numbers below zero go down.', text: '```chart column\nJan: 120\nFeb: 180\nMar: 150\nApr: 260\n```' },
  { title: 'Line chart', note: 'chart line shows a change over time.', text: '```chart line\n2022: 1.2M\n2023: 1.9M\n2024: 2.4M\n2025: 3.8M\n```' },
  { title: 'Pie chart', note: 'chart pie shows parts of a whole, with their share in percent.', text: '```chart pie\nFacebook: 55\nTikTok: 30\nYouTube: 15\n```' },
  { title: 'Timeline', note: 'Dates, a plan, a roadmap or the history of a company.', text: '```timeline\nQ1: သုတေသန\nQ2: Beta စမ်းသပ်\nQ3: Launch\nQ4: မြို့ ၁၀ မြို့\n```' },
  { title: 'Before and after', note: 'Two names with a colon, each with a list. Put :x: or :check: before a name to mark its whole side. Also for us and others, or do and do not.', text: '```compare\n:x: Before:\n- စာရွက်နဲ့ မှတ်\n- ရက်ပေါင်းများစွာ စောင့်\n:check: After:\n- App နဲ့ မှတ်\n- ၅ မိနစ်ပဲ ကြာ\n```' },
  { title: 'Customer quote', note: 'quote, name, role and stars (1 to 5). The auto voice reads the quote. Use real words from real customers.', text: '```testimonial\nquote: ဝန်ဆောင်မှု **မြန်ပြီး** အဆင်ပြေပါတယ်\nname: ဖောက်သည် အမည်\nrole: ရာထူး၊ ကုမ္ပဏီ\nstars: 5\n```' },
  { title: 'Call to action', note: 'The last scene: title, button, link and note. All but one can be left out.', text: '```cta\ntitle: အခမဲ့ **စမ်းကြည့်ပါ**\nbutton: Sign up\nlink: example.com\nnote: ၁၄ ရက် အခမဲ့\n```' },
];

const WORKFLOW_USES = [
  { title: 'Steps in order', note: 'process shows steps with arrows. One per line: name, colon, a few words. The words and an icon can be left out.', text: '## အော်ဒါ တင်ပုံ\n\n```process\n:shopping-cart: Order: App ကနေ မှာပါ\n:package: Pack: ထုပ်ပိုးပေးပါမယ်\n:truck: Deliver: ၂ ရက်အတွင်း ပို့ပါမယ်\n```' },
  { title: 'Steps that repeat', note: 'cycle goes back to the first step. Best with 3 to 6 steps.', text: '## အမြဲ တိုးတက်နေဖို့\n\n```cycle\nPlan: စီစဉ်\nDo: လုပ်ဆောင်\nCheck: စစ်ဆေး\nImprove: ပြင်ဆင်\n```' },
  { title: 'Which team does what', note: 'lanes: write the team, a colon and the task, in the order of the work. The same team can come back later. Up to 4 teams.', text: '## အော်ဒါ တစ်ခုရဲ့ ခရီး\n\n```lanes\nSales: အော်ဒါ လက်ခံ\nFinance: ငွေ စစ်ဆေး\nWarehouse: ထုပ်ပိုး\nSales: Customer ကို အကြောင်းကြား\n```' },
  { title: 'A task board', note: 'kanban: 2 to 4 names with a colon, each with a list.', text: '## ဒီအပတ် အလုပ်များ\n\n```kanban\nTo do:\n- Video ရိုက်\n- Poster\nDoing:\n- Script ရေး\nDone:\n- Research\n- Logo\n```' },
  { title: 'A checklist', note: 'Each point gets a tick. Write [ ] before a point that is not done yet.', text: '## Launch မတိုင်ခင်\n\n```checklist\n- [x] Website စစ်ပြီး\n- [x] Payment စမ်းပြီး\n- [ ] Post တင်ရန်\n```' },
];
const MARKETING_USES = [
  { title: 'Marketing funnel', note: 'funnel gets smaller at each stage. With numbers it also shows how many percent went on. The numbers can be left out.', text: '## Customer ဘယ်လို ရလာလဲ\n\n```funnel\nမြင်သူ: 10,000\nစိတ်ဝင်စားသူ: 2,500\nမေးမြန်းသူ: 800\nဝယ်သူ: 200\n```' },
  { title: 'Features and benefits', note: 'features shows a card for each one, with its icon.', text: '## ဘာကြောင့် ရွေးသင့်လဲ\n\n```features\n:bolt: မြန်ဆန်: ၅ မိနစ်နဲ့ ပြီး\n:shield: လုံခြုံ: Data ကို ကာကွယ်\n:heart: လွယ်ကူ: သင်စရာ မလို\n```' },
  { title: 'Plans and prices', note: 'pricing: the name and price of each plan, with a list below. Put :star: before the plan that you recommend. Up to 3 plans.', text: '## ဈေးနှုန်းများ\n\n```pricing\nBasic: $10\n- User 1\n- Email support\n:star: Pro: $25\n- User 10\n- 24/7 support\n- Reports\n```' },
  { title: 'Special offer', note: 'offer: title, was, now, code, until and note. The old price is crossed out and the discount is worked out for you.', text: '## အထူးလျှော့စျေး\n\n```offer\ntitle: ပွဲတော် **အထူးစျေး**\nwas: 40,000 Ks\nnow: 30,000 Ks\ncode: SAVE25\nuntil: ဒီလကုန်အထိ\n```' },
  { title: 'An announcement', note: 'announce: title, tag, text, date, time, place and note. Only the title is needed.', text: '```announce\ntag: Announcement\ntitle: ဆိုင်ခွဲသစ် **ဖွင့်ပါပြီ**\ntext: ပထမဆုံးနေ့မှာ လက်ဆောင် ပေးမယ်\ndate: ၁၅ မတ်လ\nplace: မန္တလေး\n```' },
  { title: 'An event', note: 'event: title, date, time, place, host, price and note. A date such as 17 April is shown as a calendar page.', text: '```event\ntitle: အခမဲ့ **Workshop**\ndate: 17 April\ntime: 2:00 PM\nplace: Yangon\nprice: Free\n```' },
  { title: 'A product with your photo', note: 'product: photo, icon, width, height, name, text, now, was and badge, and a list of points. Add the photo with the Picture button and write its name, such as photo: laptop. For its size, write photo: laptop 600x400, or only width: 600 to keep the whole photo. Without a photo, an icon that fits the name is shown. Choose another one with icon: laptop. With an old and a new price, the discount is worked out for you.', text: '```product\nname: လက်လုပ် အိတ်\ntext: ပေါ့ပါးပြီး ခိုင်ခံ့\nwas: 40,000 Ks\nnow: 30,000 Ks\n- အရောင် ၅ မျိုး\n- အိမ်အရောက် ပို့\n```' },
  { title: 'A season effect', note: '@season shows small moving things behind one scene. For the whole video, use Design → Season effect.', text: '## သင်္ကြန် အထူးစျေး\n@season thingyan\n@theme ocean\n\n```offer\ntitle: ရေပက်ရင်း **စျေးဝယ်**\nwas: 20,000 Ks\nnow: 15,000 Ks\n```' },
  { title: 'SWOT', note: 'swot: four names with a colon, each with a short list.', text: '## SWOT\n\n```swot\nStrengths:\n- အဖွဲ့ ကောင်း\nWeaknesses:\n- Budget နည်း\nOpportunities:\n- Online ဈေးကွက်\nThreats:\n- ပြိုင်ဘက် များ\n```' },
];

const TREND_USES = [
  { title: 'A hook', note: 'hook: 1 to 3 very short lines. Each one jumps in. Use it as the first scene, because people decide in the first seconds.', text: '```hook\nရပ်လိုက်ပါ!\nဒါကို **မသိသေးဘူး**လား\n```' },
  { title: 'A poll', note: 'poll: a question and 2 to 4 answers with -. People choose in the comments. With numbers, such as - Coffee: 62, it shows the result.', text: '```poll\nquestion: မနက်ဆို ဘာသောက်လဲ?\n- ကော်ဖီ\n- လက်ဖက်ရည်\nnote: Comment မှာ A လား B လား ရေးပါ\n```' },
  { title: 'A quiz', note: 'quiz: put [x] before the right answer. A timer runs, then the answer is shown. time: is 1 to 15 seconds, and the voice is quiet during it. answer: explains it.', text: '```quiz\nquestion: မြန်မာနိုင်ငံရဲ့ မြို့တော်က?\n- ရန်ကုန်\n- [x] နေပြည်တော်\n- မန္တလေး\ntime: 3\nanswer: ၂၀၀၆ ခုနှစ်ကတည်းကပါ\n```' },
  { title: 'Answer a comment', note: 'comment: name, text, reply and likes. Only text is needed. Use a real comment, and ask before you show the name of a person.', text: '```comment\nname: Customer\ntext: နယ်ကို ပို့ပေးလား?\nreply: **ပို့ပေးပါတယ်!** ၃ ရက်အတွင်း ရောက်မယ်\n```' },
  { title: 'A chat like Messenger', note: 'Write the app after chat: messenger, viber, whatsapp, telegram, instagram, sms or imessage. Add dark for the dark one. time: is the time of the first message, status: the small text under the name. A message that ends with | :heart: gets a heart.', text: '```chat messenger\ntitle: Customer\ntime: 9:41 AM\nCustomer: ဒီအိတ်လေး ရှိသေးလား?\nMe: ရှိပါသေးတယ်\nCustomer: ယူမယ်! | :heart:\nMe: ကျေးဇူးပါ\n```' },
  { title: 'A photo in a chat', note: 'Write photo: and the name of a picture from the Picture button. Words after | are below the photo. Put the cursor in the chat first, and the Picture button sends the photo there. photo: :gift: shows an icon until you have a photo.', text: '```chat messenger\ntitle: Customer\nCustomer: ဒီပုံထဲက ဟာ ရှိလား?\nCustomer: photo: :gift:\nMe: ရှိပါတယ်\nMe: photo: :shopping-cart: | အရောင်သစ်ပါ\n```' },
  { title: 'A chat like Viber', note: 'chat viber, whatsapp and telegram show the time and ticks in the messages. The ticks change when a message is seen.', text: '```chat viber\ntitle: Online Shop\ntime: 10:15\nMe: ဘယ်တော့ ရမလဲ?\nShop: မနက်ဖြန် ရောက်ပါမယ်\nMe: ကျေးဇူးပါ\n```' },
  { title: 'A chat', note: 'chat: each line is a name, a colon and the message. Me: is on the right. The other person types for a moment first. title: is the name at the top. Without an app, it has the colors of the video. For an example only: do not show it as a real chat.', text: '```chat\ntitle: Online Shop\nCustomer: အိတ်လေး ရှိသေးလား?\nMe: ရှိပါသေးတယ်\nCustomer: ဘယ်လောက်လဲ?\nMe: 30,000 Ks ပါ။ **ပို့ခ အခမဲ့**\n```' },
  { title: 'Like, share and follow', note: 'follow: title, name, button and note. The button is pressed by itself. Good as the last scene.', text: '```follow\ntitle: နောက်ထပ် **ကြည့်ချင်လား?**\nname: My Page\nbutton: Follow\n```' },
  { title: 'Top 5', note: 'top counts down. Write the best one last, or number the lines. A few words can come after a colon.', text: '## ရောင်းအား အကောင်းဆုံး\n\n```top\n5. ထီး\n4. ဦးထုပ်\n3. ဖိနပ်\n2. အိတ်\n1. အင်္ကျီ: အရောင် ၁၀ မျိုး\n```' },
];

const START_USES = [
  { title: 'A challenge', note: 'challenge: title, 2 to 5 rules with -, tag for your hashtag, and note. Keep the rules so simple that anyone can copy them, and safe.', text: '```challenge\ntitle: **၇ ရက်** စာဖတ် Challenge\n- တစ်နေ့ ၁၀ မျက်နှာ ဖတ်\n- ဓာတ်ပုံ ရိုက်\n- သူငယ်ချင်း ၃ ယောက် tag\ntag: #ChitSarPhat7\n```' },
  { title: 'Several openings for one video', note: 'Write or: between the openings of a hook. Buttons above the preview change the opening, and Export all openings makes one MP4 for each. Post them on different days and see which one people watch longer.', text: '```hook\nရပ်လိုက်ပါ!\n**ဒါကို ကြည့်**\nor:\nဘယ်သူမှ\n**မပြောပြဘူး**\nor:\n၁၀ စက္ကန့်ပဲ\n**စောင့်ကြည့်**\n```' },
  { title: 'Fill in the blank', note: 'blank: text with ____ for the empty place. With answer: it is filled after a moment. Without it, people fill it in the comments. note: is below.', text: '```blank\ntext: ငါ့ဖုန်းထဲမှာ ____ အများဆုံး ရှိတယ်\nanswer: ကြောင်ပုံ\n```' },
  { title: 'Spin the wheel', note: 'spin: a question and 2 to 8 choices. The wheel stops at the one with [x]. wait: 3 lets people guess for 3 seconds before it turns (0.5 to 15). The result is decided before, so do not use it to choose the winner of a real prize.', text: '```spin\nquestion: ဘာစားမလဲ?\nwait: 3\n- မုန့်ဟင်းခါး\n- [x] ရှမ်းခေါက်ဆွဲ\n- ထမင်းကြော်\n- ဒံပေါက်\n```' },
  { title: 'A tier list', note: 'tier: one line for each level, with names and commas. The names fly in one by one, in the order that you write.', text: '```tier\nS: မုန့်ဟင်းခါး\nA: ရှမ်းခေါက်ဆွဲ, အီကြာကွေး\nB: ထမင်းကြော်\nC: ပေါင်မုန့်\n```' },
];

const INSTAGRAM_USES = [
  { title: 'A year or month recap', note: 'recap: a title, then one line for each month or day. Each page falls on the pile. To add photos, click inside the recap, press Picture, add your photos, then press Put photos in the recap. You can also write | and the name of a photo at the end of a line, such as January: The start | shop. The words can be left out.', text: '```recap\ntitle: ငါတို့ရဲ့ **တစ်နှစ်တာ**\nJanuary: Page စဖွင့်\nJune: အဖွဲ့ဝင် အသစ်\nDecember: ကျေးဇူးတင်ပါတယ်!\n```' },
  { title: 'A photo dump', note: 'picture polaroid: your photos in white frames fall on a pile, one step each. Text after the colon is written on the frame.', text: '```picture polaroid\nphoto1: မနက်ခင်း\nphoto2: သူငယ်ချင်းများ\nphoto3: ခရီး\n```' },
  { title: 'A question sticker', note: 'ask: title, question and answer. The question is typed, then your answer comes.', text: '```ask\ntitle: ဘာမေးချင်လဲ?\nquestion: ဘယ်လို စခဲ့တာလဲ?\nanswer: ဖုန်း **တစ်လုံးတည်းနဲ့ပါ**\n```' },
  { title: 'A slider sticker', note: 'slider: question, icon, value from 0 to 100, and note. In a video it only moves by itself, so ask people to answer in the comments.', text: '```slider\nquestion: ဘယ်လောက် **ကြိုက်လဲ?**\nicon: flame\nvalue: 90\n```' },
  { title: 'Ask to save and send', note: 'icons: in a follow block chooses the small pictures: like, comment, share, send, save.', text: '```follow\ntitle: နောက်မှ ကြည့်ဖို့ **Save ထားပါ**\nname: My Page\nbutton: Save\nicons: like, send, save\n```' },
];

const DIAGRAMS = [
  { title: 'Flow', flow: 'flow', note: 'A -> B: label. Each arrow is one step, and arrows can go back.', text: '```flow\n:browser: Client -> :api: API: request\nAPI -> :cache: Cache: get\nAPI -> :database: DB: query\nAPI -> Client: response\n```' },
  { title: 'Sequence', flow: 'sequence', note: 'Messages in order. Use --> for a dashed reply.', text: '```sequence\nClient -> Server: SYN\nServer --> Client: SYN-ACK\nClient -> Server: ACK\n```' },
  { title: 'Colors of boxes and arrows', flow: 'flow', note: 'A color in ( ) after a box name colors the box, and after the words of an arrow it colors the arrow. Use red, orange, yellow, green, blue, purple, pink, gray, or your own such as #2f7fd6.', text: '```flow\nClient (blue) -> Server (purple): request (blue)\nServer -> Database (green): query (green)\nServer -> Client: response (orange)\n```' },
  { title: 'An arrow without words', flow: 'flow', note: 'Write the color inside the arrow: -(red)-> or dashed -(red)-->. This also works between moving drawings in a motion block.', text: '```flow\n:users: Users (pink) -(red)-> :user: Engineer (blue)\n```' },
  { title: 'One color for all', flow: 'flow', note: 'boxes{ } and arrows{ } after flow or sequence color everything that has no color of its own.', text: '```flow boxes{blue} arrows{orange}\nClient -> Server: request\nServer -> Database (red): query\n```' },
  { title: 'Array', note: 'One line per state. [ ] highlights a cell, and moved values slide.', text: '```array\n[5] [2] 9 : :search: compare\n[2] [5] 9 : :sync: swap\n```' },
  { title: 'Mermaid', note: 'Simple flowcharts and sequence diagrams can be pasted as they are.', text: '```mermaid\ngraph TD\n  A[Login] -->|ok| B[Home]\n  A -->|error| C[Retry]\n```' },
];

const DRAWING_USES = [
  { title: 'Letters and numbers', note: 'A letter, a number from 0 to 20, or 30, 40 and so on to 100, in English or Burmese. The words “letter” and “number” can be left out before a colon.', text: '```motion\nletter A: Apple\nletter က: ကကြီး\nnumber 7: Seven\n၃: သုံး\n```' },
  { title: 'Alphabet with pictures', note: 'A letter beside something that starts with it.', text: '```flow\n:letter-b: B -> :banana: Banana\n:letter-c: C -> :camel: Camel\n```' },
  { title: 'In a flow or sequence', note: 'Write :name: before the name of a box. When an icon has the same name, add -pic: :cat: is the icon and :cat-pic: is the drawing.', text: '```flow\n:egg-pic: Egg -> :dinosaur: Dinosaur: hatched\nDinosaur -> :bird: Bird: became\n```' },
  { title: 'In a motion block', note: 'One drawing on each line, without colons around the name.', text: '```motion\ndinosaur: ဒိုင်နိုဆော\nwhale: ဝေလငါး\nbee: ပျား\n```' },
  { title: 'An animal with its sound', note: 'Animals are silent. Write (sound) after one, and it is heard when it appears.', text: '```motion\nsnake: မြွေ\ncow: နွား (sound)\n```' },
  { title: 'Sounds in a list or text', note: 'Write (sound) right after the icon, or after an emoji such as 🐍.', text: '## ဘယ်သူ့ အသံလဲ\n\n- :duck:(sound) ဘဲ\n- 🐸(sound) ဖား\n- :snake: မြွေ' },
  { title: 'The 2D design', note: 'Write -v2 after the name of any drawing: outlines, shading and a white edge, like a sticker. It works in text and boxes too, as :rocket-v2:.', text: '```motion\ndog-v2: ခွေးလေး\nrocket-v2: Launch\n```' },
  { title: 'Actions in the 2D design', note: 'Write -v2 after the character or after the action. In a dialogue it goes after the character, as girl-v2 Su.', text: '```motion\ngirl-v2 typing: Su\nbear playing guitar-v2: Toddy\n```' },
  { title: 'The anime design', note: 'Write -v3 instead: large bright eyes, hair in strands, thin lines and hard shadows. It works everywhere -v2 works.', text: '```motion\ngirl-v3 typing: Su\nlion-v3: ခြင်္သေ့\n```' },
  { title: 'The comic design', note: 'Write -v4 for the people and colors of a comic. See the Cartoons tab.', text: '```motion\nman-v4: ကိုကို\nwoman-v4 reading: စုစု\n```' },
  { title: 'In a flashcard', note: 'Any of these names shows its picture.', text: '```motion\nflashcard: dinosaur = ဒိုင်နိုဆော, zebra = မြင်းကျား, bee = ပျား\n```' },
];

const MOTION_USES = [
  { title: 'Your own values', note: 'Many drawings take a value after the colon. = and a text adds a label. The Customize button of each drawing shows what it takes.', text: '```motion\ncalculator: 7 - 4 = Cost\napi: POST /users 201\nbattery: 80%\nchart: Jan 12, Feb 18, Mar 30\n```' },
  { title: 'Several requests', note: 'All HTTP methods and statuses work. The color follows the status. Commas are between requests.', text: '```motion\napi: GET 200, POST 201, DELETE 404, PUT 500\n```' },
  { title: 'Your own words in a drawing', note: 'Words in " " replace the ones inside the drawing, in the same order. Leave a place empty to keep its word.', text: '```motion\npipeline "Lint, Test, Release": CI/CD\n```' },
  { title: 'A color and a speed', note: 'In ( ) at the end: a color name or #2f7fd6, and slow, fast or 0.3x to 3x.', text: '```motion\nserver: Production (green)\ndatabase: Backup (#e0218a, slow)\ngirl typing: Su (purple, 1.5x)\n```' },
  { title: 'One moving drawing', note: 'A single drawing fills the scene. The text after : is its label, and you can leave it out.', text: '## Server ဆိုတာ\n\nServer က အမြဲ အလုပ်လုပ်နေပါတယ်။\n\n```motion\nserver: Web server\n```' },
  { title: 'Steps of a workflow', note: 'Put the steps in order. Labels can be Burmese or English.', text: '```motion\nidea: Idea ရှာ\nscript: Script ရေး\ncamera: ရိုက်ကူး\nediting: တည်းဖြတ်\n```' },
  { title: 'Several drawings', note: 'One per line, up to 6. Each line is one step, so they appear one at a time.', text: '```motion\nperson: User\ncomputer: Browser\nserver: API\ndatabase: Data\n```' },
  { title: 'Arrows between drawings', note: '-> shows the direction, --> is dashed and <-> goes both ways. Write the same drawing on another line to connect it again.', text: '```motion\nperson: User -> server: API\nserver <-> database: Data\n```' },
  { title: 'A cast of characters', note: 'Introduce who is in the story. Give each one a name.', text: '```motion\nboy: မောင်မောင်\ngirl: မြမြ\nteacher: ဆရာမ\ncat: ဖိုးဝ\n```' },
  { title: 'A story in feelings', note: 'The same story, one feeling per step. Use conversation, argument or friends when characters meet.', text: '```motion\nconfused: နားမလည်ဘူး\nthinking: စဉ်းစားမယ်\nhappy: သိသွားပြီ\n```' },
];

// How an action is written in a script, where that is not its short name.
export const SAY_ACTION = {
  ...FOOTBALL_SAY,
  bunnyv2: 'bunny-v2', personv2: 'person-v2', bunnyv3: 'bunny-v3', personv3: 'person-v3',
  ...SIGN_SAY,
  texting: 'using phone', facebook: 'watching facebook', youtube: 'watching youtube', television: 'watching tv', handwash: 'washing hands', brushing: 'brushing teeth', photographing: 'taking photo', motorbike: 'riding motorbike', basketball: 'playing basketball', tennis: 'playing tennis', planting: 'planting tree', listening: 'listening to music',
  typingcomputer: 'typing computer', typingtablet: 'typing tablet', watchinglaptop: 'watching laptop', watchingcomputer: 'watching computer',
  watchingtablet: 'watching tablet', watchingphone: 'watching phone', gaminglaptop: 'playing game on laptop', gamingcomputer: 'playing game on computer',
  gamingtablet: 'playing game on tablet', gamingphone: 'playing game on phone', readinglaptop: 'reading on laptop', readingcomputer: 'reading on computer',
  readingtablet: 'reading on tablet', readingphone: 'reading on phone', videocalllaptop: 'video call on laptop', videocallcomputer: 'video call on computer',
  videocalltablet: 'video call on tablet', videocallphone: 'video call on phone', studyinglaptop: 'studying on laptop', studyingcomputer: 'studying on computer',
  studyingtablet: 'studying on tablet', studyingphone: 'studying on phone', watchingfootball: 'watching football', piano: 'playing piano',
  drums: 'playing drums', violin: 'playing violin', flute: 'playing flute', volleyball: 'playing volleyball',
  playingchess: 'playing chess', newspaper: 'reading newspaper', whiteboard: 'writing on whiteboard', recordingvideo: 'recording video',
  usingcamera: 'taking photo with camera', recordingpodcast: 'recording podcast', listeningradio: 'listening to radio', ridinghorse: 'riding horse',
  flyingdrone: 'flying drone',
  signingcontract: 'signing contract', goinglive: 'going live', packing: 'packing order', supporting: 'helping customer',
  cuttingribbon: 'cutting ribbon', posting: 'posting online',
  pager: 'answering pager', fixingserver: 'fixing server', watchingdashboard: 'watching dashboard', deploying: 'deploying app', pluggingcable: 'plugging cable', buildingplatform: 'building platform',
  raisinghand: 'raising hand', showingcard: 'showing card', repeating: 'repeating words',
  football: 'playing football', guitar: 'playing guitar',
};
const ACTION_USES = [
  { title: 'Animals and other characters', note: 'Every character can do every action: animals, police, a king, a robot and more.', text: '```motion\nbear watching youtube: Toddy\ncat using phone: Mimi\npolice drinking coffee: ဦးဘ\nrobot cooking: Robo\n```' },
  { title: 'Face, hair and hats', note: 'In brackets after the label. Faces: happy, sad, angry, surprised and more. Hair: short, long, curly or spiky hair, bob, bun, pigtails, bald. Also glasses, cap, hat, crown, helmet or headset.', text: '```motion\ngirl using phone: Su (happy, curly hair, glasses)\nboy typing: Aung (serious, cap, red)\nbear reading: Toddy (crown, slow)\n```' },
  { title: 'Action and device', note: 'Write the device after the action: laptop, computer, tablet, phone or tv. It works with typing, watching, reading, studying, playing game and video call.', text: '```motion\nboy typing on computer: မောင်မောင်\ngirl watching phone: မြမြ\nfather watching tv: ဖေဖေ\ngrandma video call on tablet: ဘွားဘွား\n```' },
  { title: 'Play something', note: 'Music and sport: playing guitar, piano, drums, violin, flute, football, volleyball, basketball, tennis or chess.', text: '```motion\nboy playing football: ဘောလုံး\ngirl playing guitar: ဂစ်တာ\nstudent playing piano: စန္ဒရား\n```' },
  { title: 'Say who does it', note: 'Write a person, then the action. The text after : is the label, such as a name.', text: '```motion\ngirl using phone: မြမြ\nboy gaming: မောင်မောင်\ngrandpa watching youtube: ဘိုးဘိုး\nmother cooking: မေမေ\n```' },
  { title: 'One action in a scene', note: 'A single action fills the scene. Good for a story with a voice.', text: '## ညနေခင်း\n\nမြမြ Facebook ကြည့်နေပါတယ်။\n\n```motion\ngirl watching facebook\n```' },
  { title: 'A day in steps', note: 'The same person, one action per step.', text: '```motion\nman walking: မနက်\nman typing: နေ့လယ်\nman football: ညနေ\nman reading: ည\n```' },
];

const DIALOGUE_USES = [
  { title: 'Animals talk to toddlers', note: 'Use short words, one idea in each line, and say important words again.', text: '```dialogue\nbunny ယုန်လေး (happy): ဘောလုံးလေး! ဘောလုံးလေး!\nbear ဝက်ဝံလေး: အတူတူ ကစားမယ်နော်\n```' },
  { title: 'Two people talk', note: 'Each line is: character, name, colon, words. After the first time, the name or the character alone is enough.', text: '```dialogue\nboy မောင်မောင်: ဆရာမ၊ API ဆိုတာ ဘာလဲ?\nteacher ဆရာမ: App နှစ်ခု စကားပြောတဲ့ နည်းပါ\nboy: အော်၊ နားလည်ပြီ!\n```' },
  { title: 'Feelings', note: 'Put a feeling in ( ) before the colon. It changes the face.', text: '```dialogue\ndeveloper ကိုကို (scared): Production ကျသွားပြီ!\nboss မန်နေဂျာ (angry): ဘယ်သူ deploy လုပ်တာလဲ?\n```' },
  { title: 'Do something while talking', note: 'Write an action in ( ), alone or after a feeling. It goes on until that character gets another action. (standing) stops it.', text: '```dialogue\nwoman Mya May (happy, using phone): ဖုန်းအသစ် ကြည့်ပါဦး!\nman Ko Ko (drinking coffee): လှလိုက်တာ\nwoman Mya May (standing): နင်လည်း ဝယ်မလား?\n```' },
  { title: 'Already busy when the scene starts', note: 'A line without words sets the action of a character. At the top it is there from the start.', text: '```dialogue\nman Ko Ko (typing):\nman Soe Thu: ဘာလုပ်နေတာလဲ?\nman Ko Ko: Code ရေးနေတာ\nman Ko Ko (surprised, calling): ဟာ! Server ကျသွားပြီ\n```' },
  { title: 'A narrator and a silent character', note: 'A paragraph is read by the narrator first. A character without words is only in the picture.', text: '## အိမ်မှာ\n\nညနေစောင်းမှာ မြမြ အိမ်ပြန်ရောက်လာတယ်။\n\n```dialogue\ncat ဖိုးဝ:\ngirl မြမြ (happy): ဖိုးဝရေ၊ ပြန်လာပြီ!\n```' },
];

export const MOTION_USE = {
  bunnyv2: 'A 2D cartoon bunny with a scarf hops and holds a carrot. Stories, children', personv2: 'A 2D cartoon person in a hoodie waves, from head to feet. A user, a greeting',
  bunnyv3: 'An anime bunny with large bright eyes and a ribbon jumps with joy. Stories, children', personv3: 'An anime person waves, with hair and a scarf in the wind. Stories, a greeting',
  ...FOOTBALL_USE,
  ...PICTURE_USE, ...SIGN_USE,
  orange: 'An orange with a leaf. Fruit, juice', apple: 'A red apple. Fruit, health', banana: 'A yellow banana. Fruit', lemon: 'A lemon. Fruit, sour', grapes: 'A bunch of grapes. Fruit', mango: 'A ripe mango. Fruit, summer', watermelon: 'A slice of watermelon. Fruit, summer', strawberry: 'A strawberry. Fruit, sweet', pineapple: 'A pineapple. Fruit', tomato: 'A tomato. Vegetables, cooking', carrot: 'A carrot. Vegetables', egg: 'An egg. Breakfast, cooking', cup: 'A cup of coffee or tea. Break, morning', umbrella: 'An umbrella. Rain, weather', pencil: 'A pencil. School, writing', hat: 'A straw hat. Clothes, sun', bird: 'A bird flaps its wing. Animals', dinosaur: 'A dinosaur nods and swings its tail. Animals, long ago', chair: 'A chair. Furniture, room', goat: 'A goat chews. Animals, farm', zebra: 'A zebra moves its ears. Animals', snake: 'A snake shows its tongue. Animals', bee: 'A bee flaps its wings. Animals, honey', ant: 'An ant walks. Animals, hard work', ladybug: 'A ladybug opens its wings. Animals, garden', whale: 'A whale blows water. Animals, sea', shark: 'A shark swims. Animals, danger', octopus: 'An octopus waves its arms. Animals, sea, many tasks', crab: 'A crab moves its claws. Animals, beach', snail: 'A snail goes slowly. Animals, slow', dragon: 'A dragon flaps its wings. Stories, New Year', water: 'A glass of water with bubbles. Drinks, health', milk: 'A box of milk. Drinks, breakfast', bread: 'A loaf of bread. Food, breakfast', burger: 'A burger. Food, lunch', mushroom: 'A mushroom with a smile. Food, forest', cactus: 'A cactus in a pot. Plants, desert', sofa: 'A sofa. Furniture, home', lamp: 'A lamp gives light. Furniture, evening',
  goroutines: 'main starts four jobs that run at the same time. Go, concurrency', channel: 'Values pass from one goroutine to the other. Go channels, pipes', eventloop: 'Jobs go from the queue to the stack, one by one. JavaScript, Node.js',
  promise: 'Waits, then goes to then or catch. Async and await, API calls', components: 'A state changes and its part of the tree is drawn again. React, Vue, Angular', virtualdom: 'Two trees are compared and only the difference changes. React, Vue',
  reactive: 'One value changes and all that use it follow. Vue, signals, state', binding: 'The input and the model change each other. Vue v-model, Angular forms', typecheck: 'A right value goes in, a wrong one is stopped. TypeScript, types',
  mvc: 'Controller, model and view work on a request. Laravel, Goravel, MVC', middleware: 'A request passes checks, or is sent back. Laravel, Express, security', inject: 'A service is put into a component, and a fake one for a test. Angular, Laravel, dependency injection',
  rendering: 'Code on the server makes a finished page. PHP, server rendering, templates', orm: 'A row of a table becomes an object. Eloquent, ORM, models', indent: 'Lines move in and belong together. Python, clean code',
  responsive: 'One page on a computer, tablet and phone. CSS, web design', wireframe: 'A drawing of a screen becomes a design. UI, planning', lifecycle: 'Plan, design, code, test, ship, learn, and again. Software building, agile',
  codereview: 'A comment, a fix and an approval. Pull requests, teamwork', workday: 'The sun, then the moon, over a desk while the code grows. Daily life, blog',
  pager: 'A phone wakes someone at night. On call', fixingserver: 'A wrench turns until the red lights are green. Repairs, maintenance', watchingdashboard: 'A chart jumps up and is seen at once. Monitoring, SRE',
  deploying: 'A red button is pressed and a rocket leaves. Releases', pluggingcable: 'A cable goes into a switch. Networks, data centers', buildingplatform: 'Block on block, with a flag at the end. Platform teams',
  sentence: 'I, drink and tea come together: subject, verb, object. Grammar, word order', tenses: 'ate, eat and will eat on a line of time. Tenses', pronunciation: 'A mouth changes its shape for four sounds. Pronunciation, phonics', flashcard: 'A card turns from the word to a picture. Vocabulary',
  vocabulary: 'New words fall into a jar. Vocabulary, progress', prepositions: 'A ball on, in, under and next to a box. Prepositions', translation: 'Hello goes over to Burmese and back. Translation', spelling: 'Letters fly to their places and make a word. Spelling',
  stress: 'ba-NA-na: the strong part is higher and bigger. Word stress', correction: 'A red pen repairs a sentence. Common mistakes, writing', opposites: 'Hot and cold, big and small, day and night. Opposites', plural: 'One cat becomes three, and an s is added. Plural',
  levels: 'Up the stairs from A1 to C2. Levels, progress', streak: 'A tick for each day, and the flame grows. Habits, daily practice',
  raisinghand: 'An arm goes up with a question. Class, questions', showingcard: 'Holds up cards with A, B and C. Teaching children', repeating: 'Hears a word, then says it. Listen and repeat',
  gitops: 'What is in Git becomes what runs. GitOps, Argo CD, Flux', iac: 'Lines of a file become a cloud, servers and a database. Terraform', canary: 'Few users get the new version, then all. Safe releases', bluegreen: 'A switch moves all users to the other copy. No downtime',
  slo: 'A measured line falls under the goal and comes back. SLO, SLI', errorbudget: 'Errors empty a battery until releases stop. SRE', tracing: 'How long each service took, and which one is slow. Traces', failover: 'One server stops and the standby takes over. High availability',
  selfservice: 'A click in a portal makes a repo, CI, an app and logs. Platforms, golden path', automation: 'A robot arm does the same work again and again. Automation, less toil', dns: 'A name goes in and an IP address comes out. DNS, domains', virtualmachines: 'One computer becomes several smaller ones. VMs, hypervisors',
  backups: 'Three copies, one of them in the cloud. Backups, 3-2-1', vault: 'A key is locked behind a heavy door. Secrets', chaos: 'Lightning stops one server and the others go on. Chaos engineering', boot: 'Services start one by one until the login. Linux, systemd',
  devopsengineer: 'The endless loop on a hoodie and a turning gear. DevOps, cloud engineers', sreengineer: 'A headset and the heartbeat of a service. SRE', platformengineer: 'A helmet and blocks to build with. Platform teams', sysadmin: 'A cable in the hand, next to a server. System and network engineers',
  person: 'Waves. A user, customer or developer', people: 'Talk to each other. Users, a team', computer: 'Types code. A client, browser or developer’s machine',
  system: 'A gear with parts that exchange data. Architecture, services', calculator: 'Works out your sum. Computing, algorithms, cost',
  server: 'Lights, fans and load bars. An API, backend or host', database: 'Stores records. One database', databases: 'Copy data from one to the other. Replication, backup',
  network: 'A packet hops between devices. Internet, routing, TCP/IP', cloud: 'Files upload and download. Hosting, storage, AWS',
  phone: 'Messages arrive and are answered. Mobile apps, notifications', api: 'A method goes in and a status comes out. REST, requests and responses',
  queue: 'The front leaves and a new one joins. FIFO, message queues', stack: 'Push and pop from the top. LIFO, call stack', list: 'Nodes are followed one by one. Linked lists',
  tree: 'A search goes from root to leaf. Binary trees, indexes', graph: 'The shortest path is found. Graphs, routing', sorting: 'Bars swap until they are in order. Sorting, algorithms',
  search: 'Half of the values are dropped each time. Binary search', hash: 'A key goes to its bucket. Hash maps, sharding', loop: 'An arrow goes round and i counts up. Loops, retries',
  recursion: 'A frame inside itself. Recursion', binary: 'Bits flip. Binary, encoding, data', cpu: 'Signals run through a chip. Processors, performance', memory: 'Data is written to RAM chips. Memory, allocation',
  threads: 'Three workers run at once. Threads, concurrency', compiler: 'Code becomes 0s and 1s. Compilers, builds',
  branch: 'A feature branch leaves main. Git', merge: 'A branch joins main and is approved. Git merges, pull requests', bug: 'A bug crawls until it is caught. Bugs, debugging',
  test: 'Tests run, one fails and is fixed. Unit tests, quality', package: 'Parts go into a box. Packages, libraries, artifacts', layers: 'Three plates light up in turn. Layered architecture, OSI, images',
  microservices: 'One app splits into four. Microservices, monoliths', terminal: 'npm start is typed and runs. Command line, Linux',
  lock: 'A padlock closes. Security, encryption, mutex', key: 'A key opens a door. Passwords, login, tokens', shield: 'Attacks bounce off. Protection', firewall: 'Good traffic passes, bad is stopped. Firewalls, filtering',
  pipeline: 'Build, test, deploy. CI/CD', devops: 'Work circles between Dev and Ops. DevOps culture', container: 'A crane stacks containers. Docker, images', cluster: 'A part fails and is restarted. Kubernetes, self-healing',
  deploy: 'A rocket takes off. Releases, launches', rollback: 'v2 breaks and v1 returns. Rollbacks, recovery', monitoring: 'A live graph with peaks. Metrics, observability', alert: 'A warning light turns. Incidents, on-call',
  balancer: 'Requests go to three servers in turn. Load balancing', scaling: 'Servers are added as load grows. Autoscaling', logs: 'Log lines scroll, some are errors. Logging',
  cache: 'First a slow MISS, then fast HITs. Caching, Redis', disk: 'A disk spins under its arm. Storage, I/O', clock: 'The hands turn. Time, latency, timeouts, cron', config: 'Sliders and a switch move. Settings, configuration',
  idea: 'A bulb lights up. Ideas, tips, solutions', script: 'A pencil writes a page. Scripts, blogs, documentation', calendar: 'Days are ticked off. Planning, deadlines, posting every day',
  camera: 'A film camera records. Filming, video production', microphone: 'Sound waves spread. Voice-over, podcasts', headphones: 'Sound bars move to a beat. Listening, sound editing',
  video: 'Play is pressed and the bar fills. Videos, streaming, tutorials', editing: 'A clip is cut on a timeline. Video editing', photo: 'A flash fires and a photo slides out. Images, thumbnails',
  music: 'A record spins and notes rise. Background music', like: 'A heart beats and the count grows. Likes, popularity', subscribe: 'A pointer clicks Subscribe. Calls to action, usually the last scene',
  bell: 'A bell rings and its number grows. Notifications, alerts', comments: 'Comments arrive. Feedback, reviews, questions', share: 'A post spreads to others. Sharing, going viral',
  chart: 'Bars rise and an arrow climbs. Growth, analytics, performance', money: 'Coins pile up. Income, cost, budget',
  trending: 'The third topic climbs to first place. Trends, rankings', hashtag: 'A # is drawn and topics pop up. Hashtags, topics', feed: 'Posts scroll and one gets a like. Social media, news feeds',
  reels: 'Short videos are swiped up. Reels, Shorts, TikTok', stories: 'A ring fills while stories play. Instagram and Facebook stories', live: 'A LIVE sign blinks and viewers join. Livestreams',
  influencer: 'Films with a phone and a ring light. Creators, vlogs', duet: 'Two people move on a split screen. Duets, collaborations', dance: 'Someone dances under lights. Dance challenges, parties',
  meme: 'A picture, then the joke. Memes, humor', poll: 'Votes come in and A wins. Polls, surveys', reactions: 'Five reactions jump up. Emojis, engagement',
  followers: 'People fly in and the number grows. Followers, audience', repost: 'Arrows circle around a post. Reposts, reusing content', recommend: 'A gate checks posts and passes some on. Algorithms, For You pages',
  book: 'A page turns and pictures rise. Stories, reading', typewriter: 'Types “Once upon a time”. How a story starts', hook: 'A hook catches someone who scrolls. The first three seconds', storyboard: 'Six frames are sketched. Planning scenes',
  storyarc: 'A face follows the story up to its peak. Plot, climax', clapper: 'A clapperboard closes and the take goes up. Scenes, filming', stage: 'A curtain opens and someone bows. Shows, introductions', campfire: 'A story is told by the fire. Folk tales, memories',
  journey: 'A hero climbs to a flag. Goals, progress, adventure', twist: 'A kind mask hides another face. Plot twists, scams', mystery: 'A door opens and eyes look out. Secrets, horror', treasure: 'A chest opens and gold shines. Rewards, discoveries',
  castle: 'Flags wave and windows light up. Fairy tales, history', night: 'The moon sleeps and a star falls. Bedtime stories, dreams', ending: '“The End” is written. The last scene',
  boy: 'Throws and catches a ball. A child, a son', girl: 'Holds a balloon. A child, a daughter', woman: 'Waves. A user, a customer, a greeting', mother: 'Rocks a baby. Mothers, care', father: 'Waves. Fathers, uncles, neighbors', grandma: 'Knits. Grandmothers, wisdom', grandpa: 'Leans on a stick. Grandfathers, old teachers',
  baby: 'Shakes a rattle. Babies, beginnings', student: 'Reads, then raises a hand. Students, graduates', teacher: 'Finishes a sum on the board. Teachers, explanations', boss: 'Looks at the watch. Managers, deadlines', developer: 'Types with headphones on. Programmers',
  doctor: 'Holds a heartbeat chart. Doctors, health', chef: 'Tosses food in a pan. Cooking, recipes', farmer: 'A plant grows. Farming, patience', police: 'Raises a hand to stop. Police, rules', hacker: 'A hooded figure in green code. Attackers, scams',
  hero: 'Flies with a cape. Heroes, solutions', villain: 'Rubs hands under lightning. The bad side, threats', king: 'Lifts a scepter. Kings, history, leaders', queen: 'Waves with a fan. Queens, princesses', robot: 'Looks around and waves. AI, bots, automation',
  ghost: 'Floats. Horror, hidden bugs', cat: 'Swings its tail. Cats, pets', dog: 'Wags its tail. Dogs, loyalty',
  happy: 'Jumps under confetti. Joy, success', sad: 'Stands under a rain cloud. Sadness, failure', angry: 'Steam comes out. Anger, frustration', surprised: 'Hands on the face. Shock, big news', laughing: 'Shakes with laughter. Comedy',
  crying: 'Tears fill a puddle. Grief, drama', thinking: 'A question becomes an answer. Decisions, ideas', confused: 'Scratches the head. Doubt, unclear things', scared: 'Trembles. Fear, risk', sleeping: 'Sleeps in bed. Rest, waiting', romance: 'A heart beats between two people. Love stories',
  conversation: 'Two people take turns. Dialogue, advice', argument: 'Two people shout. Conflict, debates', friends: 'Three friends hold each other. Friendship', family: 'Four people under a roof. Families, homes', classroom: 'Students raise their hands. Lessons, school',
  meeting: 'Four people talk at a table. Meetings, planning', interview: 'A question and an answer. Interviews, podcasts', handshake: 'Two people shake hands. Deals, agreement', crowd: 'Thirteen fans cheer. Audiences, fans', secret: 'One whispers, one is shocked. Secrets, gossip', chase: 'One runs, one follows. Action, competition',
  bunny: 'Folds an ear and holds a carrot. Rabbits, a small child', bear: 'Hugs a beating heart. Bears, a kind friend', duck: 'Flaps its wings. Ducks, water', elephant: 'Sprays water with its trunk. Elephants, someone big and gentle', lion: 'Roars softly. Lions, being brave',
  monkey: 'Lifts a banana. Monkeys, playing tricks', pig: 'Jumps in a puddle. Pigs, fun and mess', cow: 'Its bell rings. Cows, farms, milk', frog: 'Hops on a leaf. Frogs, ponds, rain', owl: 'Tilts its head on a branch. Owls, night, a wise friend',
  sun: 'Smiles and turns its rays. Morning, warm days', rainbow: 'Its colors are painted one by one. Colors, after the rain', rain: 'A smiling cloud drops rain. Weather, puddles', flower: 'Grows, opens and smiles. Gardens, growing up', butterfly: 'Flies above flowers. Gardens, change',
  star: 'A star rocks and small stars shine. Bedtime, wishes, praise', fish: 'Swims and blows bubbles. The sea, ponds', ball: 'Bounces. Playing, sharing', blocks: 'A, B and C make a tower. Letters, building', train: 'Rolls with smoke. Trains, trips', car: 'Drives past trees. Cars, trips',
  boat: 'Rocks on the waves. Boats, rivers', balloons: 'Three balloons sway. Parties, colors', counting: 'Apples are counted from 1 to 5. Numbers', shapes: 'A circle, a square and a triangle jump. Shapes', colors: 'Crayons draw red, yellow, green and blue. Colors, art',
  brushing: 'A child brushes teeth. Healthy habits, bedtime', handwash: 'Hands are washed with soap. Healthy habits, before eating', bath: 'A child splashes in the tub. Bath time', eating: 'A spoon goes to the mouth. Meals, trying food', peekaboo: 'Hides behind hands and looks out. Peekaboo, surprises',
  typing: 'Types on a laptop. Work, chat, homework', texting: 'Uses a phone with two thumbs, messages pop up. Chat, phone habits', calling: 'Talks and listens on the phone. Calls, news', pointing: 'Points a finger up and explains. Tips, key points', facebook: 'Scrolls a Facebook feed and likes a post. Social media habits',
  youtube: 'Presses play and watches with popcorn. YouTube, videos', television: 'Watches TV and changes the channel. Evenings, news', gaming: 'Plays with a controller and scores. Video games', reading: 'Turns the pages of a book. Reading, studying', writing: 'Fills a page. Homework, exams, diaries',
  cooking: 'Stirs a pot. Cooking, dinner', drinking: 'Drinks tea. Breaks, cafés', shopping: 'Shows full bags. Shopping, markets', sweeping: 'Sweeps dust away. Cleaning, helping at home', walking: 'Walks past trees. Going somewhere, slow progress', running: 'Runs fast. Sport, being late', cycling: 'Rides a bicycle. Trips, exercise',
  driving: 'Turns the wheel of a car. Trips, work', swimming: 'Swims with splashes. Summer, sport', jumping: 'Jumps over a rope. Play, exercise', exercise: 'Lifts a weight. Health, effort', football: 'Kicks a goal. Football, success', playing: 'Swings in a playground. Childhood, free time', guitar: 'Plays a guitar. Music, hobbies', singing: 'Sings into a microphone. Songs, karaoke',
  nurse: 'Carries a first aid box. Nurses, care', firefighter: 'Sprays water. Firefighters, rescue', builder: 'Hammers a nail. Builders, making things', scientist: 'A flask changes color. Science, experiments', astronaut: 'Floats among stars. Space, dreams', artist: 'Paints a rainbow line. Art, design', singer: 'Sings under lights. Singers, fame', shopkeeper: 'Sells fruit. Markets, small business',
  monk: 'Holds an alms bowl. Monks, wisdom, folk tales', princess: 'Smells a flower. Princesses, fairy tales', fairy: 'Waves a wand. Fairies, wishes', wizard: 'Holds a glowing staff. Magic, wise advice', pirate: 'Looks through a telescope. Pirates, treasure hunts', clown: 'Juggles three balls. Fun, the circus, multitasking', alien: 'Waves as a ship flies by. Space, strangers',
  tiger: 'Swings a striped tail. Tigers, strength', panda: 'Eats bamboo. Pandas, calm', fox: 'Sways a big tail. Foxes, clever tricks', mouse: 'Nibbles cheese. Mice, someone small', sheep: 'Fluffy wool breathes. Sheep, farms, bedtime', horse: 'Shakes its mane. Horses, travel', chicken: 'Flaps and an egg appears. Farms, mornings', penguin: 'Waddles in a scarf. Penguins, cold places',
  turtle: 'Hides in its shell and looks out. Turtles, slow and steady', giraffe: 'Bends a long neck. Giraffes, tall things', crocodile: 'Snaps its mouth. Crocodiles, danger in stories', squirrel: 'Eats an acorn. Squirrels, saving for later',
  bank: 'Coins fall into a bank. Banking, loans', stocks: 'Candles rise and fall. Stock markets, investing, risk', savings: 'Coins go into a piggy bank. Saving money, budgets', contract: 'A page is signed and approved. Contracts, agreements, policies', invoice: 'A receipt is printed. Bills, taxes, costs', funnel: 'Many go in, a few come out. Marketing, sales, hiring',
  target: 'An arrow hits the middle. Goals, focus, target customers', heartbeat: 'A heart beats and draws its line. Health, fitness', medicine: 'Pills fall from a bottle. Medicine, pharmacies', syringe: 'A plunger is pushed. Vaccines, injections, blood tests', hospital: 'Windows light up. Hospitals, clinics', ambulance: 'Hurries with its light on. Emergencies, first aid',
  dna: 'A double helix turns. Biology, family traits', lungs: 'Breathe in and out. Breathing, smoking, air pollution', virus: 'A germ wobbles. Diseases, hygiene, also computer viruses', tooth: 'A tooth is brushed until it shines. Dental care', atom: 'Electrons run around a nucleus. Physics, chemistry', magnet: 'Pulls steel balls. Magnetism, attracting customers',
  planets: 'Planets circle the sun. Space, astronomy', volcano: 'Lava shoots out. Geography, disasters', microscope: 'Cells move under a lens. Biology, research', earth: 'The world turns. Geography, the environment, global news', telescope: 'Follows a star. Astronomy, looking ahead', circuit: 'A switch closes and a bulb lights up. Electricity, electronics',
  gravity: 'An apple falls. Physics, forces', factory: 'Chimneys smoke and a gear turns. Manufacturing, pollution', crane: 'Lifts blocks onto a building. Construction, projects', robotarm: 'Picks up a part and puts it down. Automation, robotics', conveyor: 'Boxes pass and get a stamp. Production lines, quality checks', battery: 'Charges to 100%. Energy, electric cars, rest',
  solar: 'Sunlight lights a bulb. Solar power, clean energy', turbine: 'Wind turns two turbines. Wind power, climate', repair: 'A wrench turns a nut. Repairs, maintenance, support', tractor: 'Drives over a field. Farming, machines', harvest: 'Rice turns golden. Harvests, farming, results', watering: 'A plant grows and flowers. Gardening, growth, care',
  pizza: 'Slices are taken one by one. Food, sharing, fractions', noodles: 'Chopsticks lift hot noodles. Restaurants, recipes', icecream: 'Three scoops land on a cone. Desserts, summer', plane: 'Flies past clouds. Flights, travel, going abroad', bus: 'Drives with people inside. Public transport, school trips', motorcycle: 'Rides along a road. Motorcycles, road safety',
  truck: 'Carries goods. Logistics, moving house', traffic: 'A light changes from red to green. Road safety, rules', map: 'A route is drawn to a pin. Directions, trips, roadmaps', suitcase: 'Rolls along. Travel, packing, working abroad', cart: 'Goods fall into a cart. Online shops, checkout', parcel: 'A box is closed, taped and approved. Orders, delivery',
  store: 'A shop opens its door. Small business, opening day', forklift: 'Puts a box on a shelf. Warehouses, stock', discount: 'A price tag shows -50%. Sales, promotions', gift: 'A present opens. Gifts, prizes, surprises', house: 'Lights go on and smoke rises. Homes, real estate, family', city: 'Windows light up in tall buildings. Cities, companies',
  washer: 'Clothes turn. Laundry, housework', elevator: 'The floor number climbs and doors open. Buildings, levels', recycle: 'Three arrows turn around a leaf. Recycling, the environment', storm: 'Lightning flashes. Storms, weather, trouble', snow: 'Snow falls on a snowman. Winter, cold places', forest: 'Trees sway and birds fly. Nature, forests',
  ocean: 'Waves roll and a dolphin jumps. The sea, holidays', sunrise: 'The sun comes up. Mornings, new beginnings', gavel: 'A hammer comes down. Courts, decisions, auctions', justice: 'Scales tip and find their balance. Law, fairness, comparing', ballot: 'A vote goes into a box. Elections, choices', news: 'A news program with a headline. News, announcements',
  flag: 'A flag waves. Countries, national days', megaphone: 'Calls out loud. Announcements, advertising', trophy: 'A cup shines. Winning, awards', medal: 'A medal swings. Sport, honors', fireworks: 'Rockets burst into colors. New Year, celebrations', chess: 'A knight moves and gives check. Strategy, thinking ahead',
  pagoda: 'A golden pagoda shines. Myanmar, faith, full moon days', lantern: 'Lights float up. Thadingyut, Tazaungdaing, wishes', waterfestival: 'Water flies from a silver bowl. Thingyan, New Year', lotus: 'A lotus opens on the water. Calm, faith, beauty', judge: 'Brings down a hammer. Courts, decisions', lawyer: 'Points out a line in a file. Law, contracts, advice',
  pilot: 'Salutes as a plane passes. Flights, dream jobs', reporter: 'Speaks to a camera. News, interviews', dentist: 'Holds a mirror next to a tooth. Dental care', mechanic: 'Turns a big wrench. Repairs, garages', waiter: 'Carries a hot dish. Restaurants, service', soldier: 'Salutes. Soldiers, duty',
  driver: 'Turns a steering wheel. Taxis, trucks, road safety', courier: 'Brings a parcel. Delivery, online orders', athlete: 'Lifts a gold cup. Sport, winning', coach: 'Blows a whistle. Training, teamwork', tailor: 'Sews with needle and thread. Clothes, fashion', barber: 'Snaps scissors. Hair salons, beauty',
  photographer: 'Takes a photo with a flash. Photography, events', detective: 'Looks through a magnifier. Mysteries, research', electrician: 'Joins two wires. Electricity, safety', plumber: 'Stops a leaking pipe. Repairs, solving problems', gardener: 'Holds a growing flower. Gardens, care', fisherman: 'Lifts a fish. Fishing, rivers, patience',
  accountant: 'Adds up numbers. Accounts, taxes, budgets', operator: 'Answers calls with a headset. Customer service, call centers', patient: 'Has a bandage and gets better. Illness, insurance, recovery', tourist: 'Reads a map. Travel, guides', sailor: 'Waves above the sea. Ships, voyages', boxer: 'Throws punches. Boxing, competition',
  miner: 'Swings a pickaxe. Mining, hard work', dancer: 'Dances with a silk scarf. Myanmar dance, culture', bride: 'Holds flowers under a veil. Weddings', groom: 'Opens a box with a ring. Weddings, proposals', presenting: 'Points at a growing chart. Lessons, pitches, reports', painting: 'Paints a wall. Decorating, a new look',
  planting: 'Puts a young tree in the ground. Farming, the environment', digging: 'Digs with a spade. Farming, construction, hard work', fishing: 'Waits until a fish bites. Hobbies, patience', meditating: 'Sits and breathes. Calm, health, faith', praying: 'Holds the hands together. Faith, respect, hope', photographing: 'Takes a picture with a phone. Memories, travel',
  paying: 'Scans a code to pay. Mobile payments, shopping', traveling: 'Walks with a suitcase. Travel, working abroad', climbing: 'Climbs to a flag. Goals, challenges', basketball: 'Throws a ball into a basket. Sport, reaching a goal', tennis: 'Hits a ball back. Tennis, badminton', yoga: 'Stands on one leg. Health, balance',
  skating: 'Rides a skateboard and jumps. Hobbies, youth', sewing: 'Works at a sewing machine. Clothes, factories, small business', ironing: 'Moves an iron over cloth. Housework', carrying: 'Walks with a stack of boxes. Moving, warehouses', waiting: 'Looks at a watch. Queues, delays, slow apps', celebrating: 'Throws up both arms under confetti. Success, parties',
  listening: 'Nods to music. Music, podcasts, learning languages', donating: 'Puts a heart into a box. Charity, kindness', weighing: 'Stands on a scale. Health, diets', hammering: 'Drives a nail into wood. Building, repairs', motorbike: 'Rides with a helmet. Going to work, delivery, road safety',
  typingcomputer: 'Writes on a computer. Office work, coding', typingtablet: 'Writes on a tablet. Notes, forms', watchinglaptop: 'Watches a video on a laptop. Films, online videos', watchingcomputer: 'Watches a video on a computer. Videos, tutorials',
  watchingtablet: 'Watches a video on a tablet. Cartoons, children', watchingphone: 'Watches a video on a phone. Short videos, free time', gaminglaptop: 'Plays a game on a laptop. Games, breaks', gamingcomputer: 'Plays a game on a computer. Computer games, esports',
  gamingtablet: 'Plays a game on a tablet. Learning games', gamingphone: 'Plays a game on a phone. Mobile games, screen time', readinglaptop: 'Reads an article on a laptop. Research, news', readingcomputer: 'Reads an article on a computer. Documents, research',
  readingtablet: 'Reads an article on a tablet. E-books, magazines', readingphone: 'Reads an article on a phone. News, blogs', videocalllaptop: 'Talks to someone on a laptop. Online meetings, remote work', videocallcomputer: 'Talks to someone on a computer. Meetings, support',
  videocalltablet: 'Talks to someone on a tablet. Family calls, doctors online', videocallphone: 'Talks to someone on a phone. Family far away, friends', studyinglaptop: 'Follows an online lesson on a laptop. Courses, e-learning', studyingcomputer: 'Follows an online lesson on a computer. Courses, training',
  studyingtablet: 'Follows an online lesson on a tablet. School, homework', studyingphone: 'Follows an online lesson on a phone. Learning anywhere', watchingfootball: 'Cheers for a goal on TV. Matches, fans', piano: 'Plays the keys. Music lessons, concerts',
  drums: 'Beats two drums. Bands, rhythm, festivals', violin: 'Moves a bow over the strings. Classical music', flute: 'Fingers move on a flute. Music, culture', volleyball: 'Hits a ball over a net. Team sport',
  playingchess: 'Moves a piece on a board. Strategy, thinking', newspaper: 'Holds a wide newspaper. News, mornings', whiteboard: 'Draws a plan on a board. Lessons, planning, system design', recordingvideo: 'Films with a camera on a stand. Vlogs, film making',
  usingcamera: 'A camera flashes and a photo appears. Photography, events', recordingpodcast: 'Talks into a microphone. Podcasts, radio shows, voice work', listeningradio: 'Listens to an old radio. News, music, old times', ridinghorse: 'Gallops over a field. Travel, sport, stories',
  flyingdrone: 'Steers a drone. Filming, farming, technology',
  email: 'A letter leaves its envelope. Email, newsletters, inquiries', webinar: 'A speaker on a screen with viewers. Webinars, online events', campaign: 'One message becomes many posts. Campaigns, digital marketing', dashboard: 'Charts move on a screen. Data, performance, monitoring results',
  kpi: 'A needle climbs to green. Goals, performance, KPIs', report: 'A page with charts gets finished. Reports, results', roadmap: 'A road passes milestones to a flag. Strategy, plans', review: 'A customer gives five stars. Reviews, satisfaction',
  certificate: 'Gets a ribbon. Quality, training, ISO', briefcase: 'Plans, ideas and money come out. Business services, portfolio', teamwork: 'Four pieces join. Teamwork, partnership, solutions', badge: 'An employee card swings. Staff, new colleagues, events',
  countdown: '3, 2, 1, go. Launches, offers that end soon', coupon: 'A 20% voucher is cut out. Discounts, promotions', checklist: 'Tasks are ticked. Requirements, how to apply, audits', abtest: 'Two versions compete and B wins. Ads, testing',
  customers: 'A company in the middle of happy customers. Community, CRM', brand: 'A logo, letters and colors. Branding, design', compliance: 'Rules are checked under a shield. Policies, regulations, trust', contentcalendar: 'Posts fill a month. Content plans, schedules',
  brainstorming: 'Notes with ideas fill a board. Workshops, creativity', signingcontract: 'Signs a page. Deals, partnerships, new jobs', unboxing: 'Opens a parcel that shines. New products, reviews', goinglive: 'Talks to a phone in a ring light. Live sales, creators',
  welcoming: 'Waves at an open door. New staff, new customers', packing: 'Puts goods into a box. Online shops, delivery', supporting: 'Answers questions with a headset. Customer care, help desk', cuttingribbon: 'Cuts a red ribbon. Openings, launches',
  planning: 'Moves tasks over a board. Projects, agile teams', posting: 'Shares a post, and likes come in. Social media, marketing teams', hiring: 'Holds a sign that says We are hiring. Vacancies, recruitment',
  clapping: 'Claps to a beat. Songs, well done', hug: 'A child and a bear hug. Love, saying sorry, sharing', birthday: 'Candles are blown out. Birthdays, parties',
};

const TITLES = {
  ...PICTURE_TITLES, ...SIGN_TITLES, ...FOOTBALL_TITLES,
  bunnyv2: 'Bunny (v2)', personv2: 'Person (v2)', bunnyv3: 'Bunny (anime)', personv3: 'Person (anime)',
  sentence: 'Sentence: subject, verb, object', stress: 'Word stress', levels: 'Levels A1 to C2', streak: 'Daily streak', plural: 'One and many', correction: 'Correcting a mistake', raisinghand: 'Raising a hand', showingcard: 'Showing cards', repeating: 'Repeating words',
  gitops: 'GitOps', iac: 'Infrastructure as code', bluegreen: 'Blue-green release', canary: 'Canary release', slo: 'SLO', errorbudget: 'Error budget', selfservice: 'Self-service portal', dns: 'DNS', virtualmachines: 'Virtual machines', chaos: 'Chaos engineering', vault: 'Vault for secrets',
  devopsengineer: 'DevOps engineer', sreengineer: 'SRE engineer', platformengineer: 'Platform engineer', sysadmin: 'System engineer', pager: 'Answering a pager', fixingserver: 'Fixing a server', watchingdashboard: 'Watching a dashboard', deploying: 'Deploying an app', pluggingcable: 'Plugging in a cable', buildingplatform: 'Building a platform',
  eventloop: 'Event loop', virtualdom: 'Virtual DOM', typecheck: 'Type check', mvc: 'MVC', inject: 'Dependency injection', orm: 'ORM', codereview: 'Code review', workday: 'A working day', indent: 'Indentation', binding: 'Two-way binding',
  kpi: 'KPI', abtest: 'A/B test', contentcalendar: 'Content calendar', signingcontract: 'Signing a contract',
  goinglive: 'Going live', packing: 'Packing an order', supporting: 'Helping a customer', cuttingribbon: 'Cutting a ribbon',
  posting: 'Posting online',
  typingcomputer: 'Typing on a computer', typingtablet: 'Typing on a tablet', watchinglaptop: 'Watching a laptop', watchingcomputer: 'Watching a computer',
  watchingtablet: 'Watching a tablet', watchingphone: 'Watching a phone', gaminglaptop: 'Playing a game on a laptop', gamingcomputer: 'Playing a game on a computer',
  gamingtablet: 'Playing a game on a tablet', gamingphone: 'Playing a game on a phone', readinglaptop: 'Reading on a laptop', readingcomputer: 'Reading on a computer',
  readingtablet: 'Reading on a tablet', readingphone: 'Reading on a phone', videocalllaptop: 'Video call on a laptop', videocallcomputer: 'Video call on a computer',
  videocalltablet: 'Video call on a tablet', videocallphone: 'Video call on a phone', studyinglaptop: 'Studying on a laptop', studyingcomputer: 'Studying on a computer',
  studyingtablet: 'Studying on a tablet', studyingphone: 'Studying on a phone', watchingfootball: 'Watching football', piano: 'Playing the piano',
  drums: 'Playing the drums', violin: 'Playing the violin', flute: 'Playing the flute', volleyball: 'Playing volleyball',
  playingchess: 'Playing chess', newspaper: 'Reading a newspaper', whiteboard: 'Writing on a whiteboard', recordingvideo: 'Recording a video',
  usingcamera: 'Taking a photo with a camera', recordingpodcast: 'Recording a podcast', listeningradio: 'Listening to the radio', ridinghorse: 'Riding a horse',
  flyingdrone: 'Flying a drone',
  football: 'Playing football', guitar: 'Playing the guitar', texting: 'Using a phone', facebook: 'Watching Facebook', youtube: 'Watching YouTube', television: 'Watching TV', api: 'API', cpu: 'CPU', devops: 'DevOps', storyarc: 'Story arc', dna: 'DNA', robotarm: 'Robot arm', icecream: 'Ice cream', waterfestival: 'Water festival (Thingyan)' };

const PLACE_USES = [
  { title: 'A lesson in a classroom', note: 'Write @place under the heading. The colors are the ones of your theme.', text: '## စာသင်ချိန်\n@place classroom\n\n```motion\nman-v4: ဆရာ\nwoman-v4: ဆရာမ\n```' },
  { title: 'A talk in a café', note: 'Cartoons and a place together tell a story.', text: '## နားချိန်\n@place cafe\n\n```dialogue\nman-v4 Aung (think): ကော်ဖီ သောက်မလား?\nwoman-v4 Su (happy): သောက်မယ်!\n```' },
  { title: 'A sale in the shopping center', note: 'For shops and offers. You can also write @place mall.', text: '## ၅၀% လျှော့စျေး\n@place shopping-center\n\n```motion\nwoman-v4: ဈေးဝယ်မယ်! (happy)\n```' },
  { title: 'On-call in the server room', note: 'Other themes make another mood.', text: '## ည ၂ နာရီ\n@place server-room\n@theme night\n\n```motion\nman-v4: Server ကျပြီ! (scared)\n```' },
];

// The comic design, for the Cartoons tab and the documentation.
const CARTOON_USES = [
  { title: 'Two characters', note: 'Write -v4 after the name of any drawing or character.', text: '```motion\nboss-v4: ကိုအောင်\nwoman-v4: စုစု\n```' },
  { title: 'Cartoons talk', note: 'Write -v4 after the character. Feelings and actions work as usual.', text: '```dialogue\ndeveloper-v4 Aung (think): Deploy လုပ်ပြီးပြီလား?\nwoman-v4 Su (happy): ပြီးပြီ!\nAung (laugh): ကောင်းတယ်!\n```' },
  { title: 'Cartoon actions', note: 'After the character or after the action.', text: '```motion\ngirl-v4 typing: စာရေး\nman playing guitar-v4: ဂစ်တာ\n```' },
  { title: 'The man and the woman at work', note: 'man-v4 and woman-v4 do most actions in the same hand-drawn look. Whole-body ones, such as running, have simpler people, and so do a chosen hairstyle or hat.', text: '```motion\nman-v4 typing: Code ရေး\nwoman-v4 calling: ဖုန်းပြော\nman-v4 pointing: ရှင်းပြ\nwoman-v4 drinking: နားချိန်\n```' },
  { title: 'Cartoon feelings', note: 'A small story with one person.', text: '```motion\nsurprised-v4: အလို!\nangry-v4: စိတ်ဆိုး\nhappy-v4: ပျော်ပြီ\n```' },
  { title: 'Steps with arrows', note: 'People and things together.', text: '```motion\nman-v4 typing: User -> server-v4: API\nserver-v4: API -> database-v4: Data\n```' },
  { title: 'Cartoon animals', note: 'All animals have this design too.', text: '```motion\ndog-v4: ခွေးလေး\ncat-v4: ကြောင်လေး\nlion-v4: ခြင်္သေ့\n```' },
  { title: 'Cartoons in a list', note: 'In any text, write it between two colons.', text: '## မနက်ခင်း\n\n- :mug-v4: ကော်ဖီ\n- :bus-v4: ဘတ်စ်ကား\n- :laptop-v4: အလုပ်' },
];

// People come first in the Cartoons tab.
const CARTOON_FIRST = ['Characters', 'People at work', 'Characters together', 'Feelings', 'Actions', 'Actions with devices', 'Animals for toddlers'];
// The examples by topic, for docs/USAGE.md (see tools/docs.mjs).
export const SECTIONS = {
  Basics: BASICS, 'Several blocks in one scene': GROUPS, Icons: ICON_USES, 'Drawings in any text': DRAWING_USES, Colors: COLOR_USES, Code: CODE, 'Moving drawings': MOTION_USES, Actions: ACTION_USES, Cartoons: CARTOON_USES, Backgrounds: PLACE_USES,
  Dialogue: DIALOGUE_USES, Diagrams: DIAGRAMS, 'Your own pictures': PICTURE_USES, 'Several pictures together': PICTURE_MANY, 'Camera moves': PICTURE_MOVES, Screenshots: PICTURE_SCREENS,
  Business: BUSINESS_USES, Workflow: WORKFLOW_USES, Marketing: MARKETING_USES, 'TikTok and Facebook trends': TREND_USES, 'Instagram trends': INSTAGRAM_USES, 'Start your own trend': START_USES,
  'English lessons': [...LESSON_BLOCKS, ...OWN_DRAWINGS, ...LESSON_FLOWS], 'DevOps flows': DEVOPS_FLOWS, Football: FOOTBALL_USES,
};
export const EXAMPLES = [...BASICS, ...CARTOON_USES, ...PLACE_USES, ...ICON_USES, ...COLOR_USES, ...GROUPS, ...CODE, ...DIAGRAMS, ...PICTURE_USES, ...PICTURE_MANY, ...PICTURE_MOVES, ...PICTURE_SCREENS, ...LESSON_BLOCKS, ...FOOTBALL_USES, ...BUSINESS_USES, ...WORKFLOW_USES, ...MARKETING_USES, ...TREND_USES, ...INSTAGRAM_USES, ...START_USES, ...MOTION_USES, ...ACTION_USES, ...DIALOGUE_USES];

export const COLOR_MEANING = {
  red: 'Errors, danger, slow', orange: 'Warnings, limits', yellow: 'Key words, attention', green: 'Correct, fast, safe',
  blue: 'Information, links', purple: 'Special terms', pink: 'Second group', gray: 'Less important, old',
};
export const THEME_USE = {
  blueprint: 'Architecture, system design', night: 'Code and terminal topics', paper: 'Definitions, long explanations', black: 'Strong contrast, short facts',
  chalkboard: 'Algorithms, maths, lessons', forest: 'DevOps, success stories', ocean: 'APIs, networking, cloud', plum: 'Protocols, advanced topics',
  crimson: 'Mistakes, security warnings', coffee: 'Java, stories, history', tangerine: 'Announcements, tips', lemon: 'Interview questions, quizzes',
  mint: 'Checklists, good practice', sky: 'Comparisons, beginners', rose: 'Soft skills, career',
  go: 'Go, Goravel, concurrency', php: 'PHP, back end', laravel: 'Laravel, light and warm', javascript: 'JavaScript, browsers', react: 'React, components', typescript: 'TypeScript, types',
  vue: 'Vue, front end', angular: 'Angular, large apps', nodejs: 'Node.js, servers, npm', python: 'Python, data, AI',
  devops: 'DevOps, CI/CD and releases', docker: 'Docker and containers', kubernetes: 'Kubernetes and clusters', terraform: 'Infrastructure as code, Terraform', cloud: 'Cloud services. Light and clear', linux: 'Linux, servers and the terminal',
  observability: 'Monitoring, dashboards and SRE', incident: 'Incidents, on call and outages', platform: 'Platform engineering, tools for developers',
  english: 'English lessons, grammar', vocabulary: 'New words, word of the day', speaking: 'Speaking and pronunciation', exam: 'Exams, study tips. Light and calm', kids: 'Lessons for small children. Light and bright',
  epl: 'Premier League, tables and results', uefa: 'Champions League nights', europa: 'Europa League, transfers and news', matchday: 'Match day, tactics. Green like the pitch', derby: 'Derbies, quizzes for fans', skyblue: 'Rules, football for beginners. Light', champions: 'Trophies, finals, players. Black and gold',
};
export const PATTERN_USE = {
  grid: 'Design and diagrams', dots: 'Neutral, fits anything', lines: 'Notes and lists', diagonal: 'Titles and questions',
  circuit: 'Hardware and systems', binary: 'Security and data', gradient: 'Simple and modern', plain: 'Code, most readable',
  notebook: 'Paper with lines. With the handwritten style', pitch: 'A football pitch from above. Tactics and matches', stars: 'Stars of all sizes. Champions, finals and awards',
};
export const PLACE_USE = {
  none: 'Only the pattern', classroom: 'Lessons, school, teaching English', office: 'Work, meetings, business', home: 'Daily life, family, rest', bedroom: 'Sleep, morning and night routines', kitchen: 'Cooking, food, family',
  cafe: 'Talks between friends, a break', 'coffee-shop': 'A coffee shop seen from the street', 'tea-shop': 'Tea and talk at the side of the road', restaurant: 'Dinner, menus, a date', bar: 'Evenings, music, meeting friends',
  'shopping-center': 'Shops, sales, new products', supermarket: 'Prices, shopping lists, products', market: 'Fruit, vegetables, small business', hospital: 'Health, doctors, care', gym: 'Sport, training, habits', airport: 'Travel, flights, goodbyes', library: 'Books, study, definitions',
  street: 'The way to work, the city, news', park: 'Health, weekends, children', beach: 'Holidays, travel, summer', 'server-room': 'Servers, DevOps, on-call', stadium: 'Match days and results',
};
export const STYLE_USE = {
  clean: 'Everyday default', bold: 'Titles that must stand out', soft: 'Friendly, for beginners', terminal: 'Code and command line',
  handwritten: 'Written by a pen. Notes, letters, lessons',
};
export const FONT_USE = {
  sans: 'Clear and neutral, for everything', serif: 'Classic, like a book. News, quotes, history', rounded: 'Soft and friendly. Children, food, health', narrow: 'Tall and strong. Big titles, sport, sales',
  handwriting: 'Personal, like a note. Stories, recipes. Best for short texts', mono: 'Every letter is as wide. Code, technical topics',
};
export const TRANSITION_USE = {
  rise: 'The usual one. Moves up and fades', none: 'Straight to the next scene', fade: 'Calm, for stories and photos', slide: 'Next step, lists and tours', up: 'Like scrolling a feed',
  cover: 'The new scene slides over the old one', wipe: 'A colored line passes. Before and after', circle: 'Opens from the middle. A reveal', blinds: 'Stripes open. News and sport', zoom: 'Goes into the scene. Energy', flash: 'A white flash. Photos, fast videos',
};
export const SEASON_USE = {
  none: 'No effect in this scene', thingyan: 'Water drops, padauk flowers and waves', thadingyut: 'Paper lanterns rise above oil lamps', christmas: 'Snow and colored lights', newyear: 'Fireworks and stars',
  lunar: 'Red lanterns and gold coins', valentine: 'Hearts rise', flowers: "Flowers and petals. Mother's Day, spring", school: 'Letters and paper planes', sale: 'Price tags with %. Any sale, clearance', party: 'Confetti and balloons. Birthdays, anniversaries',
  rainy: 'Rain and rings on the ground', snow: 'Only snow',
  ...Object.fromEntries(Object.entries(EVENTS).map(([name, e]) => [name, e.use])),
};
export const LANGUAGES = 'js jsx ts tsx vue html css python java go rust c cpp csharp php blade kotlin swift ruby sql sh yaml dockerfile hcl nginx ini diff';

export const instructions = () => aiInstructions({
  words: WORDS, values: VALUES, moods: Object.keys(MOODS), hair: HAIR, hats: HATS,
  examples: EXAMPLES, colors: COLOR_MEANING, themes: THEME_USE, patterns: PATTERN_USE, places: PLACE_USE, styles: STYLE_USE, transitions: TRANSITION_USE, seasons: SEASON_USE, fonts: FONT_USE, languages: LANGUAGES, topics: TOPICS, opsTopics: DEVOPS_TOPICS, footballTopics: FOOTBALL_TOPICS, lessonTopics: ENGLISH_TOPICS, own: OWN, motions: Object.fromEntries(Object.entries(MOTION_USE).filter(([name]) => !isSign(name))), doers: DOERS, deeds: DEEDS.map((name) => SAY_ACTION[name] ?? name), speakers: Object.keys(SPEAKERS), feelings: Object.keys(FEELINGS),
});

const SOFTWARE_THEMES = ['go', 'php', 'laravel', 'javascript', 'typescript', 'react', 'vue', 'angular', 'nodejs', 'python'];
const DEVOPS_THEMES = ['devops', 'docker', 'kubernetes', 'terraform', 'cloud', 'linux', 'observability', 'incident', 'platform'];
const CREW = ['devopsengineer', 'sreengineer', 'platformengineer', 'sysadmin'];
const CREW_DOES = ['devopsengineer deploying', 'sreengineer pager', 'sreengineer watchingdashboard', 'platformengineer buildingplatform', 'sysadmin fixingserver', 'sysadmin pluggingcable'];
const FOOTBALL_THEMES = ['epl', 'uefa', 'europa', 'matchday', 'derby', 'skyblue', 'champions'];
const FOOTBALL_CAST = ['footballer', 'goalkeeper', 'referee', 'footballmanager', 'footballfan', 'commentator'];
const FOOTBALL_DOES = Object.keys(FOOTBALL_SAY).toSpliced(1, 0, 'dribbling', 'tackling').map((deed) => `${{ savinggoal: 'goalkeeper', showingyellowcard: 'referee', showingredcard: 'referee', blowingwhistle: 'referee', wavingscarf: 'footballfan' }[deed] ?? 'footballer'} ${deed}`);
const ENGLISH_THEMES = ['english', 'vocabulary', 'speaking', 'exam', 'kids'];
const LESSON_DOES = ['teacher showingcard', 'student repeating', 'girl raisinghand', 'teacher whiteboard', 'boy studyingphone', 'student writing'];
// What was typed under "Customize", by the name on the card, kept while the page is open.
const made = {};
let making = 'flashcard'; // the drawing under "Make your own"
const capital = (text) => text[0].toUpperCase() + text.slice(1);
const titled = (name) => TITLES[name] ?? capital(name);
// `text` is for a drawing that teaches English. `value` and `words` are inside another one.
// `who` does an action, and `deed` is what a character does. `open` is for "Make your
// own", which starts with more to change.
const firstWords = (drawing, who = '', open = false) => ({
  text: OWN[drawing]?.examples[!open ? 0 : drawing === 'tenses' ? 2 : 1] ?? '', value: VALUES[drawing]?.examples[0] ?? '', words: [], who, deed: '', label: '', tone: '', speed: '', seconds: '', mood: '', hair: '', glasses: '', wear: '', sound: '',
});
// For some drawings the value is what its words say, such as a sum. They have one box.
const inWords = (drawing) => !!VALUES[drawing]?.read(VALUES[drawing].examples[0]).words;
// Rows for requests: [method, status, path]
const CALLS = { cells: ['Method', 'Status', 'Path, such as /users'], add: 'Add a request' };
// The script of a drawing with someone's own choices.
function madeText(drawing, x) {
  const deed = DEEDS.includes(drawing) ? drawing : x.deed;
  const say = [deed === drawing ? x.who : drawing, deed && (SAY_ACTION[deed] ?? deed)].filter(Boolean).join(' ');
  const look = [x.mood, x.hair, x.glasses, x.wear, x.tone, x.seconds ? `${x.seconds}s` : x.speed, x.sound].filter(Boolean);
  const label = x.label.trim();
  if (Object.hasOwn(OWN, drawing)) return `\`\`\`motion\n${sample(say, x.text.trim(), look, label)}\n\`\`\``;
  // An empty box keeps the usual word, but not the last ones.
  const value = x.deed ? '' : x.value.trim();
  const words = x.deed || inWords(drawing) ? [] : x.words.slice(0, x.words.findLastIndex((w) => w.trim()) + 1).map((w) => w.trim());
  return `\`\`\`motion\n${say}${words.length ? ` "${words.join(', ')}"` : ''}${value ? `: ${value}${label && ` = ${label}`}` : label && `: ${label}`}${look.length ? ` (${look.join(', ')})` : ''}\n\`\`\``;
}
const opened = {}; // the topic that was opened last in each tab

// Everyone who can do an action, for a list to choose from.
const doerGroups = () => {
  const { 'People at work': work, 'Animals for toddlers': animals } = MOTION_GROUPS;
  const pets = [...animals, 'cat', 'dog'];
  const groups = { People: DOERS.filter((d) => !pets.includes(d) && !work.includes(d)), 'People at work': work, Animals: pets };
  return Object.entries(groups).map(([label, list]) => el('optgroup', { label }, ...list.map((d) => el('option', { value: d, textContent: capital(d) }))));
};

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

// The guide always shows portrait scenes. Its cards are made for them.
function preview(text, look, tall = false) {
  const scenes = parse(text);
  const canvas = el('canvas', { width: 324, height: tall ? 576 : 380 });
  const view = canvas.getContext('2d');
  view.scale(324 / SHAPES.portrait.w, 324 / SHAPES.portrait.w);
  if (!tall) view.translate(0, -190); // skip the area phone apps cover
  const e = entry(scenes.at(-1), null);
  withSamples(samplePicture, () => drawFrame(view, e, e.dur - 0.6, { ...look, shape: 'portrait' }));
  return canvas;
}

// Plays an example in the picture of its card, again and again, while someone points at
// the card or moves to it with Tab. Then the picture is still again. It also plays when
// the computer asks for less motion, because nothing moves until someone asks for it.
// `part` is { from, length }: the seconds to repeat, instead of all of it.
function playable(card, text, look, part = null) {
  const canvas = card.querySelector('canvas');
  const view = canvas.getContext('2d');
  const own = { ...look, shape: 'portrait' };
  let timeline = null;
  let frame = 0;
  const show = (t) => {
    const e = timeline.entries[sceneAt(timeline, t)];
    withSamples(samplePicture, () => drawFrame(view, e, t - e.start, own));
  };
  const stop = () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    if (canvas.isConnected) show(timeline.total - 0.6);
  };
  const play = () => {
    if (frame) return;
    timeline ??= buildTimeline(parse(text), []);
    // Without a voice, nobody waits for the heading to be read. A pause to think stays.
    const [first] = timeline.entries;
    first.opening = false; // a video starts with a part of its title, a card with nothing
    const from = part ? part.from : first.scene.visual.waits ? 0 : Math.max(0, (first.cues[0] ?? 0) - 0.3);
    const start = performance.now();
    const tick = (now) => {
      if (!canvas.isConnected) { frame = 0; return; } // another section was opened
      show(from + (Math.max(0, now - start) / 1000) % (part ? part.length : timeline.total - from));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
  card.addEventListener('pointerenter', play);
  card.addEventListener('pointerleave', stop);
  card.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) play(); });
  card.addEventListener('focusout', stop);
  card.play = play;
  // Shows another text in the same card, from its beginning.
  card.change = (now) => {
    text = now;
    timeline = null;
    cancelAnimationFrame(frame);
    frame = 0;
    play();
  };
  return card;
}

// `actions` is { insert(text, inline), copy(text), use(change), look() }.
export function buildGuide(actions) {
  // `x.own` is { say, drawing } for a drawing that takes your own words. Its card has a form.
  const example = (x) => {
    const look = { ...actions.look(), style: DEFAULT_LOOK.style, loop: false };
    let { text } = x;
    const code = el('pre', { textContent: text });
    const buttons = el('div', { className: 'row' }, el('button', { textContent: 'Insert', onclick: () => actions.insert(text) }),
      el('button', { textContent: 'Copy', onclick: () => actions.copy(text, 'Example copied.') }));
    const card = playable(el('article', {}, preview(text, look),
      el('div', {}, el('h3', { textContent: x.title }), el('p', { textContent: x.note }), code, buttons)), text, look);
    if (x.flow) flowForm(card, buttons, x, (now) => { text = now; code.textContent = now; card.change(now); });
    if (x.own) customize(card, buttons, x.own, (now) => { text = now; code.textContent = now; card.change(now); });
    return card;
  };
  const examples = (list) => el('div', { className: 'examples' }, ...list.map(example));

  // The same for boxes and arrows: a row for each arrow, and a color for each box.
  const flowForm = (card, buttons, { title, flow, text }, show) => {
    const form = el('div', { className: 'custom', id: `flow-${title.replace(/\W+/g, '-')}`, hidden: true });
    const button = el('button', { textContent: 'Customize', onclick: () => {
      form.hidden = !form.hidden;
      button.setAttribute('aria-expanded', !form.hidden);
      card.classList.toggle('open', !form.hidden);
    } });
    button.setAttribute('aria-controls', form.id);
    button.setAttribute('aria-expanded', false);
    // Signs that would be read as an arrow, a label or a color. Icons stay.
    const safe = (s) => s.replace(/[()|→`]|-+>+|<-+/g, ' ').replace(/:[a-z0-9-]+:|:/g, (m) => (m.length > 1 ? m : ' ')).replace(/\s+/g, ' ').trim();
    // A list of colors, with a box to choose any other one.
    const colors = (label, value, usual, set) => {
      const list = el('select', {}, ...[['', usual], ...COLORS.map((c) => [c, capital(c)]), ['own', 'My own color']].map(([v, textContent]) => el('option', { value: v, textContent })));
      const own = value.startsWith('#');
      const pick = el('input', { type: 'color', value: own ? value : '#2f7fd6', hidden: !own, oninput: () => set(pick.value) });
      list.value = own ? 'own' : value;
      list.onchange = () => { pick.hidden = list.value !== 'own'; set(pick.hidden ? list.value : pick.value); };
      list.setAttribute('aria-label', label);
      pick.setAttribute('aria-label', `${label}: my own`);
      return el('span', { className: 'colors' }, list, pick);
    };
    let rows, boxes, all;
    const read = () => {
      const [{ visual }] = parse(text);
      const name = new Map(visual.nodes.map((n) => [n.id, n.label]));
      rows = visual.edges.map((e) => ({ from: name.get(e.from), to: name.get(e.to), words: e.label, color: e.color ?? '', dashed: e.dashed }));
      boxes = new Map(visual.nodes.map((n) => [plain(n.label), n.color ?? '']));
      all = { boxes: '', arrows: '' };
    };
    const write = () => {
      const colored = new Set();
      const box = (said) => {
        const name = safe(said);
        const color = !colored.has(plain(name)) && boxes.get(plain(name));
        colored.add(plain(name));
        return name + (color ? ` (${color})` : '');
      };
      const lines = rows.filter((r) => safe(r.from) && safe(r.to)).map((r) => {
        const words = safe(r.words);
        const arrow = r.color && !words ? `-(${r.color})-${r.dashed ? '-' : ''}>` : r.dashed ? '-->' : '->';
        return `${box(r.from)} ${arrow} ${box(r.to)}${words ? `: ${words}${r.color ? ` (${r.color})` : ''}` : ''}`;
      });
      const rest = Object.entries(all).filter(([, v]) => v).map(([k, v]) => ` ${k}{${v}}`).join('');
      if (lines.length) show(`\`\`\`${flow}${rest}\n${lines.join('\n')}\n\`\`\``);
    };
    const boxList = el('div', { className: 'fields' });
    const drawBoxes = () => {
      const names = new Map(rows.flatMap((r) => [r.from, r.to]).map(safe).filter(Boolean).map((n) => [plain(n), n]));
      boxList.replaceChildren(...[...names].map(([id]) => el('label', {}, id, colors(`Color of ${id}`, boxes.get(id) ?? '', 'Theme color', (v) => { boxes.set(id, v); write(); }))));
    };
    const draw = (focus) => {
      const line = (r, i) => {
        const field = (key, name) => {
          const input = el('input', { type: 'text', spellcheck: false, placeholder: name, value: r[key], oninput: () => { r[key] = input.value; if (key !== 'words') drawBoxes(); write(); } });
          input.setAttribute('aria-label', `${name} ${i + 1}`);
          return input;
        };
        const kind = el('select', { onchange: () => { r.dashed = kind.value === 'dashed'; write(); } }, el('option', { value: '', textContent: 'Line' }), el('option', { value: 'dashed', textContent: 'Dashed' }));
        kind.value = r.dashed ? 'dashed' : '';
        kind.setAttribute('aria-label', `Line of arrow ${i + 1}`);
        const gone = el('button', { textContent: '×', title: 'Remove', disabled: rows.length < 2, onclick: () => { rows.splice(i, 1); draw(); write(); } });
        gone.setAttribute('aria-label', `Remove arrow ${i + 1}`);
        return el('div', { className: 'line' }, field('from', 'From'), field('to', 'To'), field('words', 'Words on the arrow'), colors(`Color of arrow ${i + 1}`, r.color, 'Arrow color', (v) => { r.color = v; write(); }), kind, gone);
      };
      drawBoxes();
      form.replaceChildren(
        el('p', { textContent: 'Arrows' }), ...rows.map(line),
        el('button', { textContent: '+ Add an arrow', onclick: () => { rows.push({ from: rows.at(-1)?.to ?? '', to: '', words: '', color: '', dashed: false }); draw(true); } }),
        el('p', { textContent: 'Boxes' }), boxList,
        el('p', { textContent: 'Everything without its own color' }),
        el('div', { className: 'fields' }, el('label', {}, 'All boxes', colors('Color of all boxes', all.boxes, 'Theme color', (v) => { all.boxes = v; write(); })),
          el('label', {}, 'All arrows', colors('Color of all arrows', all.arrows, 'Theme color', (v) => { all.arrows = v; write(); })),
          el('button', { textContent: 'Reset', onclick: () => { read(); draw(); show(text); } })));
      if (focus) form.querySelectorAll('.line')[rows.length - 1].querySelectorAll('input')[1].focus();
    };
    read();
    draw();
    card.append(form);
    buttons.append(button);
  };

  // Adds "Customize" to a card: a form for the words and the look of its drawing. `say`
  // is the name on the card.
  const customize = (card, buttons, { say, drawing, who, open }, show) => {
    const id = `own-${say.replace(/\W+/g, '-')}${open ? '-top' : ''}`;
    const form = el('div', { className: 'custom', id, hidden: true });
    const button = el('button', { textContent: 'Customize', onclick: () => turn(form.hidden) });
    button.setAttribute('aria-controls', id);
    const turn = (on) => {
      if (on && !form.childElementCount) form.append(...fields());
      form.hidden = !on;
      button.setAttribute('aria-expanded', on);
      card.classList.toggle('open', on);
    };
    const fields = () => {
      let x = made[say] ?? firstWords(drawing, who, open);
      const lesson = Object.hasOwn(OWN, drawing);
      const field = (name, label, node) => el('label', { className: `own-${name}` }, label, node);
      const options = (list) => list.map(([value, textContent]) => el('option', { value, textContent }));
      const problem = el('p', { className: 'problem' });
      problem.setAttribute('role', 'status');
      const update = () => {
        made[say] = x;
        speed.disabled = !!x.seconds; // the seconds decide it
        if (!lesson) {
          const fits = x.deed || !x.value.trim() || !VALUES[drawing] || VALUES[drawing].read(x.value.trim());
          problem.textContent = fits ? '' : 'This does not fit yet. Look at the examples.';
          if (fits) show(madeText(drawing, x));
          return;
        }
        const own = readOwn(drawing, x.text);
        problem.textContent = own ? own.warn || '' : 'This does not fit yet. Look at the examples.';
        if (own) show(madeText(drawing, x));
      };

      // The words: a row of boxes for each part, or one box.
      const words = el('div', { className: 'words' });
      // The first tense that is not there yet, with the same verb.
      const newTense = (rows) => {
        const name = TENSES.find((t) => !rows.some((r) => r[0] === t)) ?? TENSES[0];
        const verb = rows.findLast((r) => r[2])?.[2] ?? 'eat';
        return [name, sentenceFor(name, verb), verb];
      };
      const shape = drawing === 'api' ? CALLS : FORMS[drawing];
      const given = VALUES[drawing];
      const safe = (text) => text.replace(/["“”]/g, '');
      const write = () => {
        if (!lesson) {
          const usual = Object.hasOwn(WORDS, drawing) && !inWords(drawing) ? WORDS[drawing] : [];
          const value = el('div', { className: 'value' });
          if (drawing === 'api') lines(value, callsIn(x.value), (rows) => { x.value = callsText(rows); });
          else if (given) value.append(field('value', 'Value', el('input', { type: 'text', spellcheck: false, value: x.value, placeholder: 'Empty: the usual one', oninput: (e) => { x.value = safe(e.target.value); update(); } })));
          words.replaceChildren(value, ...(usual.length ? [el('p', { textContent: usual.length > 1 ? 'Words in the drawing. An empty box keeps the usual word.' : 'The word in the drawing' }), el('div', { className: 'line' }, ...usual.map((word, i) => {
            const box = el('input', { type: 'text', spellcheck: false, placeholder: word, value: x.words[i] ?? '' });
            box.oninput = () => { x.words = usual.map((_, k) => (k === i ? safe(box.value).replace(/,/g, ' ') : x.words[k] ?? '')); update(); };
            box.setAttribute('aria-label', `In place of ${word}`);
            return box;
          }))] : []));
          return;
        }
        const rows = shape && rowsIn(drawing, x.text);
        if (!rows) {
          words.replaceChildren(field('text', 'Your words', el('input', { type: 'text', spellcheck: false, value: x.text, oninput: (e) => { x.text = e.target.value; update(); } })),
            ...(shape ? [el('button', { textContent: 'Choose tenses from a list', onclick: () => { x.text = 'past simple, present simple, future simple eat'; write(); update(); } })] : []));
          return;
        }
        lines(words, rows, () => { x.text = textOf(drawing, rows); });
      };
      // A row of boxes for each part. `keep` writes the rows down.
      const lines = (into, rows, keep) => {
        const typed = () => { keep(rows); update(); };
        const again = (focus) => { draw(); typed(); into.querySelectorAll('.line')[focus]?.querySelector('input, select')?.focus(); };
        const draw = () => into.replaceChildren(...rows.map((row, i) => {
          const line = el('div', { className: 'line' }, ...shape.cells.map((name, k) => {
            const box = name === 'Color' ? el('select', {}, ...options([['', 'Color'], ...COLORS.map((c) => [c, capital(c)]), ...(row[k].startsWith('#') ? [[row[k], row[k]]] : [])]))
              : name === 'Tense' ? el('select', {}, ...options(TENSES.map((t) => [t, capital(t)])))
                : name === 'Method' ? el('select', {}, ...options(METHODS.map((v) => [v, v])))
                  : name === 'Status' ? el('select', {}, ...options(Object.entries(STATUS).map(([v, text]) => [v, `${v} ${text}`])))
                    : el('input', { type: 'text', spellcheck: false, placeholder: name });
            box.value = row[k];
            box.oninput = () => {
              row[k] = box.value;
              // A sentence made from a verb follows its tense, until someone changes it.
              if (name === 'Sentence') row[2] = '';
              if (name === 'Tense' && row[2]) { row[1] = sentenceFor(row[0], row[2]); line.querySelector('input').value = row[1]; }
              typed();
            };
            box.setAttribute('aria-label', rows.length > 1 ? `${name} ${i + 1}` : name);
            return box;
          }));
          if (shape.add) {
            const gone = el('button', { textContent: '×', title: 'Remove', disabled: rows.length < 2, onclick: () => { rows.splice(i, 1); again(Math.min(i, rows.length - 1)); } });
            gone.setAttribute('aria-label', `Remove ${i + 1}`);
            line.append(gone);
          }
          return line;
        }), ...(shape.add ? [el('button', { textContent: `+ ${shape.add}`, onclick: () => { rows.push(drawing === 'tenses' ? newTense(rows) : drawing === 'api' ? ['GET', '200', ''] : shape.cells.map(() => '')); again(rows.length - 1); } })] : []));
        draw();
      };

      const label = el('input', { type: 'text', oninput: () => { x.label = safe(label.value); update(); } });
      const doer = el('select', {}, el('option', { value: '', textContent: 'Anyone' }), ...doerGroups());
      doer.onchange = () => { x.who = doer.value; quiet(); update(); };
      const does = el('select', {}, ...options([['', 'Nothing special'], ...DEEDS.map((d) => [d, titled(d)])]));
      does.onchange = () => { x.deed = does.value; words.hidden = !!x.deed; update(); };
      // The look of a person or an animal.
      const pickers = { mood: ['Face', [['', 'Usual'], ...Object.keys(MOODS).map((v) => [v, capital(v)])]], hair: ['Hair', [['', 'Usual'], ...HAIR.map((v) => [`${v}${['bob', 'bun', 'pigtails', 'bald'].includes(v) ? '' : ' hair'}`, capital(v)])]], glasses: ['Glasses', [['', 'Usual'], ['glasses', 'Glasses']]], wear: ['On the head', [['', 'Usual'], ...HATS.map((v) => [v, capital(v)])]] };
      const looks = !lesson && isPerson(drawing) ? Object.entries(pickers).map(([key, [name, list]]) => {
        const box = el('select', {}, ...options(list));
        box.onchange = () => { x[key] = box.value; update(); };
        return { key, box, node: field(key, name, box) };
      }) : [];
      const tone = el('select', {}, ...options([['', 'Theme colors'], ...COLORS.map((c) => [c, capital(c)]), ['own', 'My own color']]));
      const pick = el('input', { type: 'color', value: '#2f7fd6', oninput: () => { x.tone = pick.value; update(); } });
      pick.setAttribute('aria-label', 'My own color');
      tone.onchange = () => { pick.hidden = tone.value !== 'own'; x.tone = pick.hidden ? tone.value : pick.value; update(); };
      const speed = el('select', {}, ...options([['', 'Normal'], ...Object.keys(SPEEDS).map((v) => [v, capital(v)]), ...['0.5x', '0.75x', '1.25x', '1.5x', '2x', '3x'].map((v) => [v, v])]));
      speed.onchange = () => { x.speed = speed.value; update(); };
      const heard = !lesson && el('select', {}, ...options([['', 'No sound'], ['sound', 'With sound']]));
      const animal = () => soundOf(DEEDS.includes(drawing) ? x.who : drawing);
      if (heard) heard.onchange = () => { x.sound = heard.value; if (x.sound) actions.hear(animal()); update(); };
      const hears = heard && field('sound', 'Sound', heard);
      // Only animals have a sound. Someone else can be chosen for an action.
      const quiet = () => { if (!hears) return; hears.hidden = !animal(); if (hears.hidden) x.sound = ''; heard.value = x.sound; };
      const [min, max] = LIMITS.seconds;
      const seconds = el('input', { type: 'number', min, max, step: 0.5, placeholder: 'Auto' });
      seconds.oninput = () => { x.seconds = +seconds.value ? Math.min(max, Math.max(min, +seconds.value)) : ''; update(); };
      const fill = () => {
        write();
        const own = x.tone.startsWith('#');
        [label.value, tone.value, speed.value, seconds.value, doer.value, does.value] = [x.label, own ? 'own' : x.tone, x.speed, x.seconds, x.who, x.deed];
        for (const { key, box } of looks) box.value = x[key];
        quiet();
        words.hidden = !!x.deed;
        pick.hidden = !own;
        if (own) pick.value = x.tone;
      };
      const tries = el('div', { className: 'ideas' }, ...(OWN[drawing] ?? given)?.examples.map((text) => el('button', { textContent: text, onclick: () => { x[lesson ? 'text' : 'value'] = text; write(); update(); } })) ?? []);
      const reset = el('button', { textContent: 'Reset', onclick: () => { x = firstWords(drawing, who, open); fill(); update(); } });
      fill();
      if (made[say]) update();
      return [
        words, ...(lesson || given ? [problem] : []),
        el('div', { className: 'fields' }, ...(DEEDS.includes(drawing) ? [field('who', 'Who does it', doer)] : DOERS.includes(drawing) ? [field('deed', 'What they do', does)] : []), ...looks.map((l) => l.node), field('label', 'Text below', label), field('tone', 'Color', el('span', {}, tone, pick)), field('speed', 'Speed', speed), ...(hears ? [hears] : []), ...(lesson ? [field('seconds', OWN[drawing].examples.some((text) => readOwn(drawing, text).turns > 1) ? 'Seconds for each' : 'Seconds', seconds)] : []), reset),
        ...(lesson ? [el('p', { textContent: `${shape ? 'To write it in your script yourself: ' : ''}${OWN[drawing].note}` }), tries] : given ? [el('p', { textContent: given.note }), tries] : []),
      ];
    };
    card.append(form);
    if (open) turn(true); else { button.setAttribute('aria-expanded', false); buttons.append(button); }
  };

  const uses = (title, names, purpose, key) => el('section', {}, el('h3', { textContent: title }),
    el('div', { className: 'uses' }, ...Object.entries(names).map(([id, item]) => {
      const text = key === 'font' ? '# **Aa** မြန်မာ API' : '# **Aa** :rocket: API';
      const look = { ...DEFAULT_LOOK, [key]: id };
      // A transition goes to a scene in another color and back. It starts from the picture
      // on the card, soon before the change, and ends at the same moment of the last scene.
      const changes = key === 'transition';
      const played = changes ? `${text}\n@time 2\n\n# **Bb** :star: Web\n@theme tangerine\n@time 2\n\n${text}\n@time 2` : text;
      return playable(el('div', { className: 'use' }, preview(text, look),
        el('div', {}, el('strong', { textContent: item.name ?? item }), el('span', { textContent: purpose[id] }), el('code', { textContent: `@${key} ${id}` }),
          el('div', { className: 'row' },
            el('button', { textContent: 'Whole video', onclick: () => actions.use(key === 'theme' ? { theme: id, background: null } : { [key]: id }) }),
            el('button', { textContent: 'One scene', onclick: () => actions.insert(`@${key} ${id}`) })))), played, look, changes ? { from: 1.4, length: 4 } : null);
    })));

  // Drawn again when the fonts are there.
  const withFonts = (cards) => {
    const first = cards();
    loadFonts(Object.keys(FONTS)).then((more) => { if (more) first.replaceWith(cards()); }, () => {});
    return first;
  };

  const icons = () => {
    const none = el('p', { textContent: 'No icon with that name.', hidden: true });
    const groups = Object.entries(ICON_GROUPS).map(([group, names]) => el('section', {}, el('h3', { textContent: group }),
      el('div', { className: 'icons' }, ...names.map((name) => {
        const b = iconButton(name);
        b.dataset.find = `${name} ${group}`.toLowerCase();
        return b;
      }))));
    const search = el('input', { type: 'search', placeholder: 'Find an icon, such as database', oninput: () => {
      const q = search.value.trim().toLowerCase();
      let found = 0;
      for (const g of groups) {
        const hits = [...g.querySelectorAll('button')].filter((b) => !(b.hidden = !b.dataset.find.includes(q))).length;
        g.hidden = !hits;
        found += hits;
      }
      none.hidden = found > 0;
    } });
    search.setAttribute('aria-label', 'Find an icon');
    return [el('p', { textContent: 'Write :name: anywhere in your text. Click an icon to insert it where your cursor was.' }), search, none, ...groups,
      el('h3', { textContent: 'Ways to use icons' }), examples(ICON_USES)];
  };

  // Every drawing as a small picture, to choose one for any block.
  const SPOTS = {
    text: ['Flow, sequence, workflow or any text', (name) => `:${markOf(name)}:`],
    motion: ['A motion block', (name) => `\`\`\`motion\n${sayOf(name)}: ${titled(name)}\n\`\`\``],
  };
  // With another design chosen, every name gets -v2, -v3 or -v4. A few have it already.
  let design = '';
  const styled = (name) => design && !/v[23]$/.test(name);
  const sayOf = (name) => `${SAY_ACTION[name] ?? name}${styled(name) ? `-${design}` : ''}`;
  const markOf = (name) => (styled(name) ? `${markFor(name)}-${design}` : Object.hasOwn(ICONS, name) ? `${name}-pic` : markFor(name));
  // `only` is the design of the Cartoons tab.
  const drawingList = (only = '') => {
    const c = resolveLook(actions.look());
    design = only;
    const designs = el('select', { id: 'drawing-design' }, el('option', { value: '', textContent: 'Usual' }), el('option', { value: 'v2', textContent: '2D design (-v2)' }), el('option', { value: 'v3', textContent: 'Anime design (-v3)' }), el('option', { value: 'v4', textContent: 'Comic design (-v4)' }));
    designs.value = only;
    const place = el('select', {}, ...Object.entries(SPOTS).map(([value, [textContent]]) => el('option', { value, textContent })));
    place.id = 'drawing-place';
    const tiles = [];
    const groups = Object.entries(MOTION_GROUPS).filter(([, names]) => !only || !names.every((name) => /v[23]$/.test(name))).sort(([a], [b]) => only ? CARTOON_FIRST.includes(b) - CARTOON_FIRST.includes(a) : PICTURE_GROUPS.includes(b) - PICTURE_GROUPS.includes(a)).map(([group, names]) => el('section', {}, el('h3', { textContent: group }),
      el('div', { className: 'icons drawings' }, ...names.map((name) => {
        const canvas = el('canvas', { width: 112, height: 112 });
        canvas.style.background = c.bg;
        const mark = el('span', { textContent: `:${markOf(name)}:` });
        const b = el('button', { title: MOTION_USE[name], onclick: () => actions.insert(SPOTS[place.value][1](name), place.value === 'text') }, canvas, mark);
        b.dataset.find = `${name} ${SAY_ACTION[name] ?? ''} ${titled(name)} ${MOTION_USE[name]} ${group}`.toLowerCase();
        tiles.push({ name, canvas, mark });
        return b;
      }))));
    // Drawn when it comes into view, and moving while the mouse is on it.
    const paint = ({ name, canvas }, t) => { const g = canvas.getContext('2d'); g.clearRect(0, 0, 112, 112); const own = styled(name) && motionFor(`${name}-${design}`); drawMotion(g, own || name, 56, 56, 100, t, c, c.family, styled(name) && !own ? { design } : undefined); };
    const seen = new IntersectionObserver((list) => { for (const { target, isIntersecting } of list) if (isIntersecting) { seen.unobserve(target); paint(tiles.find((x) => x.canvas === target), 2.4); } }, { rootMargin: '200px' });
    for (const tile of tiles) {
      seen.observe(tile.canvas);
      const button = tile.canvas.parentElement;
      let on = false;
      const move = (from) => { if (on && button.isConnected) { paint(tile, 2.4 + (performance.now() - from) / 1000); requestAnimationFrame(() => move(from)); } };
      button.onpointerenter = () => { on = true; move(performance.now()); };
      button.onpointerleave = () => { on = false; };
    }
    const nameTiles = () => { for (const { name, mark } of tiles) mark.textContent = place.value === 'text' ? `:${markOf(name)}:` : sayOf(name); };
    place.onchange = nameTiles;
    designs.onchange = () => {
      design = designs.value;
      nameTiles();
      for (const tile of tiles) { seen.unobserve(tile.canvas); seen.observe(tile.canvas); } // draws the ones in view again
    };
    const none = el('p', { textContent: 'No drawing with that name.', hidden: true });
    const search = el('input', { type: 'search', placeholder: 'Find a picture, such as dinosaur', oninput: () => {
      const q = search.value.trim().toLowerCase();
      let found = 0;
      for (const g of groups) {
        const hits = [...g.querySelectorAll('button')].filter((b) => !(b.hidden = !b.dataset.find.includes(q))).length;
        g.hidden = !hits;
        found += hits;
      }
      none.hidden = found > 0;
    } });
    search.setAttribute('aria-label', 'Find a picture');
    return [el('p', { textContent: `All ${tiles.length} drawings. Choose where you want to use one, then click it to insert it where your cursor was.` }),
      el('p', {}, el('label', { htmlFor: place.id, textContent: 'Use it in: ' }), place, ' ', el('label', { htmlFor: designs.id, textContent: 'Design: ' }), designs),
      el('details', { className: 'sounds' }, el('summary', { textContent: `Listen to the sounds of ${Object.keys(ANIMAL_SOUNDS).length} animals` }),
        el('p', {}, 'Animals are silent in a video until you write (sound): ', el('code', { textContent: ':snake:(sound)' }), ' or ', el('code', { textContent: '🐍(sound)' }), ' in any text, and ', el('code', { textContent: 'snake: Cobra (sound)' }), ' in a motion block.'),
        el('div', { className: 'ideas' }, ...Object.entries(ANIMAL_SOUNDS).map(([name, says]) => el('button', { textContent: `▶ ${titled(name)}`, title: capital(says), onclick: () => actions.hear(name) })))),
      search, none, ...groups,
      el('h3', { textContent: 'Ways to use drawings' }), examples(DRAWING_USES)];
  };

  const colors = () => {
    const c = resolveLook(actions.look());
    return [el('p', { textContent: 'These colors adjust to your theme, so they are always readable. Click one to insert it, then replace the word.' }),
      el('div', { className: 'tones' }, ...COLORS.map((name) => {
        const sample = el('b', { textContent: name });
        sample.style.cssText = `background:${c.bg};color:${c.tones[name]}`;
        return el('button', { onclick: () => actions.insert(`{${name}:text}`, true) }, sample, el('span', { textContent: COLOR_MEANING[name] }), el('code', { textContent: `{${name}:text}` }));
      })), examples(COLOR_USES)];
  };

  const code = () => {
    const c = resolveLook(actions.look());
    const parts = [['kw', 'Keywords: if, return, SELECT'], ['fn', 'Function names'], ['str', '"Strings"'], ['num', 'Numbers: 42'], ['com', '// Comments']];
    const legend = el('div', { className: 'legend' }, ...parts.map(([k, label]) => {
      const s = el('span', { textContent: label });
      s.style.color = c.code[k];
      return s;
    }));
    legend.style.background = c.panel;
    return [el('p', { textContent: 'Write the language after ```. Code is colored by meaning, and the colors follow your theme:' }), legend,
      el('p', {}, 'Languages: ', el('code', { textContent: LANGUAGES }), '. Others work too, with // comments. Lines under 34 characters stay whole in portrait, longer ones wrap. Code that is too long for the screen scrolls up during the scene, or to each step if you mark lines with {1-3,8-12}.'),
      examples(CODE)];
  };

  const iconButton = (name) => {
    const b = el('button', { title: `Insert :${name}:`, onclick: () => actions.insert(`:${name}: `, true) });
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
    b.append(name);
    return b;
  };

  // A tab with topics: everything for one of them, or an overview of all.
  // `more` is shown in the overview after the themes.
  const topicTab = ({ id: tab, topics, themes, group, intro, shows = 'code, workflow', examplesTitle = 'Code, quizzes and workflows', top = () => [], more = () => [] }) => () => {
    const page = el('div');
    const pick = el('select', { id: `${tab}-topic` }, el('option', { value: '', textContent: 'All topics' }), ...Object.entries(topics).map(([id, t]) => el('option', { value: id, textContent: t.name })));
    const theme = (id) => uses('Theme', { [id]: THEMES[id] }, THEME_USE, 'theme');
    const scripts = (names) => el('div', { className: 'row' }, ...names.map((name) => el('button', { textContent: `New video: ${name}`, onclick: () => actions.start(name) })));
    const show = () => {
      opened[tab] = pick.value;
      const t = topics[pick.value];
      page.replaceChildren(...(t ? [
        el('h3', { textContent: 'Start with a full script' }), scripts(t.templates),
        theme(t.theme),
        el('h3', { textContent: 'Moving drawings' }), drawings(t.motions),
        el('h3', { textContent: examplesTitle }), examples(t.examples),
        el('h3', { textContent: 'Ideas for videos' }), el('p', { textContent: 'Click one to insert it as a title.' }),
        el('div', { className: 'ideas' }, ...t.ideas.map((idea) => el('button', { textContent: idea, onclick: () => actions.insert(`# ${idea}`) }))),
      ] : [
        el('h3', { textContent: 'Topics' }),
        el('div', { className: 'ideas' }, ...Object.entries(topics).map(([id, x]) => el('button', { textContent: x.name, onclick: () => { pick.value = id; show(); pick.focus(); } }))),
        ...top(),
        uses('Themes', Object.fromEntries(themes.map((id) => [id, THEMES[id]])), THEME_USE, 'theme'),
        ...more(),
        el('h3', { textContent: 'Moving drawings' }), drawings(MOTION_GROUPS[group]),
        el('h3', { textContent: 'Workflows' }), examples(Object.values(topics).flatMap((x) => x.examples).filter((x) => /```(process|cycle|lanes|kanban|checklist|timeline)/.test(x.text))),
      ]));
    };
    pick.onchange = show;
    pick.value = opened[tab] ?? '';
    show();
    return [
      el('p', { textContent: `${intro} Choose a topic to see its theme, drawings, ${shows}, templates and ideas.` }),
      el('p', {}, el('label', { htmlFor: `${tab}-topic`, textContent: 'Topic: ' }), pick), page,
    ];
  };
  // The script of a card for a drawing, and maybe who does it, with a form to change it.
  const lineOf = (drawing, who = '') => {
    const say = [who, SAY_ACTION[drawing] ?? drawing].filter(Boolean).join(' ');
    return { text: madeText(drawing, made[say] ?? firstWords(drawing, who)), own: { say, drawing, who } };
  };
  // Drawings by name. "sysadmin fixingserver" is written "sysadmin fixing server".
  const drawings = (names) => examples(names.map((name) => {
    const said = motionFor(name).split(' ');
    const [who, deed] = [said.length > 1 && said[0], said.at(-1)];
    const title = TITLES[deed] ?? deed[0].toUpperCase() + deed.slice(1);
    const use = MOTION_USE[deed];
    return { title, note: use ? `${use}.` : 'Someone does something. More of these are in Actions.', ...lineOf(deed, who || '') };
  }));
  const iconRow = (name) => el('section', {}, el('h3', { textContent: `Icons: ${name}` }), el('div', { className: 'icons' }, ...ICON_GROUPS[name].map(iconButton)));
  const software = topicTab({ id: 'software', topics: TOPICS, themes: SOFTWARE_THEMES, group: 'Programming and frameworks', intro: 'For programming, frameworks, web applications and your blog as an engineer.' });
  const devops = topicTab({
    id: 'devops', topics: DEVOPS_TOPICS, themes: DEVOPS_THEMES, group: 'DevOps, SRE and systems', intro: 'For DevOps, SRE, platform and system engineering.',
    more: () => [
      el('h3', { textContent: 'Characters' }), el('p', { textContent: 'They also speak in a dialogue, and can do every action.' }), drawings(CREW),
      el('h3', { textContent: 'Characters at work' }), drawings(CREW_DOES),
      el('h3', { textContent: 'Characters in a flow' }), el('p', {}, 'Join a person and a system with ', el('code', { textContent: '->' }), '. The same name and label on the next line is the same drawing.'), examples(DEVOPS_FLOWS),
      iconRow('DevOps and SRE'), iconRow('Platforms'), iconRow('Systems'),
    ],
  });
  const football = topicTab({
    id: 'football', topics: FOOTBALL_TOPICS, themes: FOOTBALL_THEMES, group: 'Football matches', intro: 'For the Premier League and the cups of Europe: results, tables, line-ups, players and rules.', shows: 'examples', examplesTitle: 'Examples',
    top: () => [
      el('h3', { textContent: 'Results, tables, line-ups and players' }),
      el('p', { textContent: 'Badges and trophies are our own drawings in the colors of the clubs, because the real ones are trademarks. To show a badge that you may use, name the file like the club, such as arsenal-badge.png, and add it with Picture. It replaces our badge everywhere in that video.' }), examples(FOOTBALL_USES),
    ],
    more: () => [
      el('h3', { textContent: 'Characters' }), el('p', { textContent: 'They also speak in a dialogue, and can do every action. Write a club after the colon for its colors.' }), drawings(FOOTBALL_CAST),
      el('h3', { textContent: 'Actions' }), drawings(FOOTBALL_DOES),
      el('h3', { textContent: 'Trophies and awards' }), drawings(MOTION_GROUPS['Football trophies']),
      el('h3', { textContent: 'Badges of clubs' }), drawings(MOTION_GROUPS['Football clubs']),
      iconRow('Football'),
    ],
  });
  // Choose a drawing, type your own words, and see it move before it goes in the script.
  const maker = () => {
    const kind = el('select', { id: 'own-drawing' }, ...Object.keys(OWN).map((name) => el('option', { value: name, textContent: titled(name).split(':')[0] })));
    const shown = el('div', { className: 'examples' });
    const choose = () => {
      making = kind.value;
      const say = SAY_ACTION[making] ?? making;
      shown.replaceChildren(example({ title: titled(making), note: 'It changes while you type. Insert puts it in your script.', text: madeText(making, made[say] ?? firstWords(making, '', true)), own: { say, drawing: making, open: true } }));
    };
    kind.value = making;
    kind.onchange = () => { choose(); shown.firstChild.play(); };
    choose();
    return el('section', { className: 'maker' }, el('h3', { textContent: 'Make your own' }), el('label', { htmlFor: 'own-drawing', textContent: 'Drawing: ' }), kind, shown);
  };
  const english = topicTab({
    id: 'english', topics: ENGLISH_TOPICS, themes: ENGLISH_THEMES, group: 'English teaching', intro: 'For teaching English to people who speak Burmese.', shows: 'lessons', examplesTitle: 'Lessons and quizzes',
    top: () => [maker()],
    more: () => [
      el('h3', { textContent: 'Drawings with your words' }), examples(OWN_DRAWINGS),
      el('h3', { textContent: 'Blocks for lessons' }),
      el('p', { textContent: 'With the voice Nilar or Thiha, an English voice reads the English in these blocks. Ava, Emma and Brian read both languages themselves. Put @view above a block to show it without reading it.' }), examples(LESSON_BLOCKS),
      el('h3', { textContent: 'Characters in a lesson' }), drawings(LESSON_DOES),
      el('h3', { textContent: 'Lessons as a flow' }), examples(LESSON_FLOWS),
      iconRow('Language lessons'),
    ],
  });

  return {
    Basics: () => [el('p', { textContent: 'Paragraphs are what you say. Everything else is what people see. Auto voice also reads list items and quotes.' }), examples(BASICS)],
    Groups: () => [el('p', { textContent: 'A group shows several blocks in one scene, for long content that belongs together. In portrait they are below each other, in landscape side by side. When there is no more room, the first ones move out of the way.' }), examples(GROUPS)],
    Icons: icons,
    Drawings: () => drawingList(),
    Cartoons: () => [el('p', { textContent: 'People, animals and things like in a comic: flat colors of your theme, hard shadows and loose hair. Write -v4 after any name, in motion blocks, actions, dialogues and text.' }),
      el('h3', { textContent: 'Ways to use cartoons' }), examples(CARTOON_USES), ...drawingList('v4').slice(0, -2)],
    Backgrounds: () => [el('p', { textContent: 'Painted places behind your scenes, in the colors of your theme. Choose Place in Design for the whole video, or write @place under a heading for one scene. A place is used instead of the pattern.' }),
      uses('Places', PLACES, PLACE_USE, 'place'), el('h3', { textContent: 'Ways to use places' }), examples(PLACE_USES)],
    Colors: colors,
    Themes: () => [
      el('p', { textContent: '“Whole video” changes the design now. “One scene” inserts a line such as @theme ocean. Put that line under a scene’s heading.' }),
      uses('Color themes', THEMES, THEME_USE, 'theme'), uses('Patterns', PATTERNS, PATTERN_USE, 'pattern'), withFonts(() => uses('Styles', STYLES, STYLE_USE, 'style')), withFonts(() => uses('Fonts', FONTS, FONT_USE, 'font')), uses('Transitions between scenes', TRANSITIONS, TRANSITION_USE, 'transition'), ...Object.entries(SEASON_GROUPS).map(([group, label]) => uses(`Season effects: ${label}`, Object.fromEntries(Object.entries(SEASONS).filter(([, s]) => s.group === group)), SEASON_USE, 'season')),
      el('p', {}, 'Any background color for one scene: ', el('code', { textContent: '@background #0E4430' })),
    ],
    Code: code,
    Motion: () => {
      const none = el('p', { textContent: 'No moving drawing with that name.', hidden: true });
      // Letters and numbers are only in Drawings, because there are many of them.
      const groups = Object.entries(MOTION_GROUPS).filter(([, names]) => !names.some(isSign)).map(([group, names]) => {
        const cards = examples(names.map((name) => ({ title: TITLES[name] ?? name[0].toUpperCase() + name.slice(1), note: `${MOTION_USE[name]}.`, ...lineOf(name) })));
        [...cards.children].forEach((card, i) => { card.dataset.find = `${names[i]} ${TITLES[names[i]] ?? ''} ${MOTION_USE[names[i]]} ${group}`.toLowerCase(); });
        return el('section', {}, el('h3', { textContent: group }), cards);
      });
      const search = el('input', { type: 'search', placeholder: 'Find a drawing, such as typing, teacher or toddler', oninput: () => {
        const q = search.value.trim().toLowerCase();
        const also = motionFor(q)?.split(' ').at(-1); // the action in "girl typing"
        let found = 0;
        for (const g of groups) {
          const hits = [...g.querySelectorAll('article')].filter((a) => !(a.hidden = !(a.dataset.find.includes(q) || (also && a.dataset.find.startsWith(`${also} `))))).length;
          g.hidden = !hits;
          found += hits;
        }
        none.hidden = found > 0;
      } });
      search.setAttribute('aria-label', 'Find a moving drawing');
      return [
      el('p', {}, 'Moving drawings go in a ', el('code', { textContent: '```motion' }), ' block, one per line. They keep moving for the whole scene and use your theme’s colors. Press ', el('b', { textContent: 'Customize' }), ' on a card to change the words, the text below, the color and the speed.'),
      search, none, ...groups,
      el('h3', { textContent: 'Ways to use them' }), examples(MOTION_USES),
      ];
    },
    Actions: () => {
      const grid = el('div');
      const who = el('select', {}, el('option', { value: '', textContent: 'Anyone' }), ...doerGroups());
      who.id = 'action-who';
      const show = () => grid.replaceChildren(examples(DEEDS.map((name) => ({
        title: TITLES[name] ?? name[0].toUpperCase() + name.slice(1), note: `${MOTION_USE[name]}.`,
        ...lineOf(name, who.value),
      }))));
      who.onchange = show;
      show();
      return [
        el('p', {}, 'Actions go in a ', el('code', { textContent: '```motion' }), ' block. Put any person or animal before the action: ', el('code', { textContent: 'girl typing: Su' }), ' or ', el('code', { textContent: 'bear watching youtube: Toddy' }), '. In brackets you can add a face, hair, glasses, a hat, a color and a speed: ', el('code', { textContent: 'girl typing: Su (happy, curly hair, glasses, red)' }), '.'),
        el('p', {}, el('label', { htmlFor: 'action-who', textContent: 'Who does it: ' }), who),
        grid, el('h3', { textContent: 'Ways to use them' }), examples(ACTION_USES),
      ];
    },
    Dialogue: () => [
      el('p', {}, 'Characters talk in a ', el('code', { textContent: '```dialogue' }), ' block. Each one has a speech bubble and their own auto voice, and keeps the same look and voice in the whole video.'),
      el('p', {}, 'Characters: ', el('code', { textContent: Object.keys(SPEAKERS).join(', ') }), '. A name without a character becomes a man or a woman.'),
      el('p', {}, 'Feelings: ', el('code', { textContent: Object.keys(FEELINGS).join(', ') }), '.'),
      el('p', {}, 'Actions: everything in ', el('b', { textContent: 'Actions' }), ', such as ', el('code', { textContent: 'typing, using phone, drinking, reading' }), '. Every character can do them.'),
      el('p', { textContent: 'Best with 2 or 3 characters and up to 6 lines in one scene.' }),
      examples(DIALOGUE_USES),
    ],
    Diagrams: () => [examples(DIAGRAMS)],
    Pictures: () => [
      el('p', { textContent: 'Show your own photos, screenshots and products. They stay with your video. The pictures in these cards are only samples. In your video, a gray card means that no picture has that name yet. A logo for every scene is in Design → Logo, with its position and a watermark style.' }),
      examples(PICTURE_USES),
      el('h3', { textContent: 'Several pictures together' }), el('p', { textContent: 'Picture → Insert all writes a block with all pictures of your video, in the style you choose. Captions are optional.' }), examples(PICTURE_MANY),
      el('h3', { textContent: 'Camera moves' }), examples(PICTURE_MOVES),
      el('h3', { textContent: 'Screenshots' }), examples(PICTURE_SCREENS),
    ],
    Business: () => [
      el('p', { textContent: 'Blocks for company pages: results, plans, offers and customers. They appear step by step, like lists. Without a script, the auto voice reads them.' }),
      examples(BUSINESS_USES),
      el('h3', { textContent: 'Workflow' }), examples(WORKFLOW_USES),
      el('h3', { textContent: 'TikTok and Facebook trends' }), examples(TREND_USES),
      el('h3', { textContent: 'Instagram trends' }), el('p', { textContent: 'For a post that people swipe through, press Swipe post at the top. It makes one picture for each scene.' }), examples(INSTAGRAM_USES),
      el('h3', { textContent: 'Start your own trend' }), el('p', { textContent: 'For a series, such as Day 1/30, use Design → Series. Sound → Change on the beat lets the scenes change with the music.' }), examples(START_USES),
      el('h3', { textContent: 'Marketing' }), examples(MARKETING_USES),
      el('p', {}, 'To show your company or page name on every scene, write it in Design → Brand name. Moving drawings for business are in ', el('b', { textContent: 'Motion' }), ', and ready scripts are in New video.'),
    ],
    Software: software,
    DevOps: devops,
    English: english,
    Football: football,
  };
}
