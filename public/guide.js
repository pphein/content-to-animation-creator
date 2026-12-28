// The format guide: live examples that can be inserted into the script.
import { parse } from './parser.js';
import { entry } from './timeline.js';
import { drawFrame } from './render.js';
import { DEFAULT_LOOK, PATTERNS, SHAPES, STYLES, THEMES, resolveLook } from './look.js';
import { ICONS, ICON_GROUPS } from './icons.js';
import { COLORS } from './markup.js';
import { DEEDS, DOERS, MOTION_GROUPS, motionFor } from './motion.js';
import { FEELINGS, SPEAKERS } from './cast.js';
import { aiInstructions } from './instructions.js';

const BASICS = [
  { title: 'Opening scene', note: 'One # makes a large title.', text: '# **Cache** ဆိုတာ ဘာလဲ?' },
  { title: 'Heading and script', note: '## starts a new scene. Paragraphs are what you say, and become captions.', text: '## Server\n\nServer က request ကို လက်ခံပါတယ်။\n\n> Request တိုင်းမှာ **response** ရှိတယ်' },
  { title: 'List', note: 'Items appear one at a time. Use 1. 2. 3. for numbers.', text: '## Tips\n\n- Code ကို ဖတ်ပါ\n- `git status` ကြည့်ပါ\n- Test ရေးပါ' },
  { title: 'Table', note: 'Rows appear one at a time. Use 2 or 3 columns.', text: '| Stack | Queue |\n|---|---|\n| LIFO | FIFO |\n| push / pop | enqueue / dequeue |' },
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

const CODE = [
  { title: 'Step through lines', note: '{1,3-4} highlights line 1, then lines 3 to 4. Press Space for each step while recording.', text: '```js {1,2-3}\nfunction add(a, b) {\n  const sum = a + b;\n  return sum;\n}\n```' },
  { title: 'Right and wrong lines', note: 'good{…} marks lines green, bad{…} marks them red.', text: '```python bad{2} good{4}\n# မှား\nif user == None:\n# မှန်\nif user is None:\n    return\n```' },
  { title: 'Font size', note: 'size{…} sets the font size of one block, from 24 to 96. For the whole video, use Design → Code font size.', text: '```js size{72}\nlet a = 1;\na += 1;\n```' },
  { title: 'Before and after', note: 'In a diff block, lines that start with - are red and + are green.', text: '```diff\n- var count = 0;\n+ let count = 0;\n  count += 1;\n```' },
  { title: 'Terminal commands', note: 'Use sh for commands. Text after # is a comment.', text: '```sh\n# Branch အသစ် ဖန်တီး\ngit switch -c login\ngit push -u origin login\n```' },
];

const DIAGRAMS = [
  { title: 'Flow', note: 'A -> B: label. Each arrow is one step, and arrows can go back.', text: '```flow\n:browser: Client -> :api: API: request\nAPI -> :cache: Cache: get\nAPI -> :database: DB: query\nAPI -> Client: response\n```' },
  { title: 'Sequence', note: 'Messages in order. Use --> for a dashed reply.', text: '```sequence\nClient -> Server: SYN\nServer --> Client: SYN-ACK\nClient -> Server: ACK\n```' },
  { title: 'Array', note: 'One line per state. [ ] highlights a cell, and moved values slide.', text: '```array\n[5] [2] 9 : :search: compare\n[2] [5] 9 : :sync: swap\n```' },
  { title: 'Mermaid', note: 'Simple flowcharts and sequence diagrams can be pasted as they are.', text: '```mermaid\ngraph TD\n  A[Login] -->|ok| B[Home]\n  A -->|error| C[Retry]\n```' },
];

const MOTION_USES = [
  { title: 'One moving drawing', note: 'A single drawing fills the scene. The text after : is its label, and you can leave it out.', text: '## Server ဆိုတာ\n\nServer က အမြဲ အလုပ်လုပ်နေပါတယ်။\n\n```motion\nserver: Web server\n```' },
  { title: 'Steps of a workflow', note: 'Put the steps in order. Labels can be Burmese or English.', text: '```motion\nidea: Idea ရှာ\nscript: Script ရေး\ncamera: ရိုက်ကူး\nediting: တည်းဖြတ်\n```' },
  { title: 'Several drawings', note: 'One per line, up to 6. Each line is one step, so they appear one at a time.', text: '```motion\nperson: User\ncomputer: Browser\nserver: API\ndatabase: Data\n```' },
  { title: 'A cast of characters', note: 'Introduce who is in the story. Give each one a name.', text: '```motion\nboy: မောင်မောင်\ngirl: မြမြ\nteacher: ဆရာမ\ncat: ဖိုးဝ\n```' },
  { title: 'A story in feelings', note: 'The same story, one feeling per step. Use conversation, argument or friends when characters meet.', text: '```motion\nconfused: နားမလည်ဘူး\nthinking: စဉ်းစားမယ်\nhappy: သိသွားပြီ\n```' },
];

// How an action is written in a script, where that is not its short name.
export const SAY_ACTION = { texting: 'using phone', facebook: 'watching facebook', youtube: 'watching youtube', television: 'watching tv', handwash: 'washing hands', brushing: 'brushing teeth' };
const ACTION_USES = [
  { title: 'Say who does it', note: 'Write a person, then the action. The text after : is the label, such as a name.', text: '```motion\ngirl using phone: မြမြ\nboy gaming: မောင်မောင်\ngrandpa watching youtube: ဘိုးဘိုး\nmother cooking: မေမေ\n```' },
  { title: 'One action in a scene', note: 'A single action fills the scene. Good for a story with a voice.', text: '## ညနေခင်း\n\nမြမြ Facebook ကြည့်နေပါတယ်။\n\n```motion\ngirl watching facebook\n```' },
  { title: 'A day in steps', note: 'The same person, one action per step.', text: '```motion\nman walking: မနက်\nman typing: နေ့လယ်\nman football: ညနေ\nman reading: ည\n```' },
];

const DIALOGUE_USES = [
  { title: 'Animals talk to toddlers', note: 'Use short words, one idea in each line, and say important words again.', text: '```dialogue\nbunny ယုန်လေး (happy): ဘောလုံးလေး! ဘောလုံးလေး!\nbear ဝက်ဝံလေး: အတူတူ ကစားမယ်နော်\n```' },
  { title: 'Two people talk', note: 'Each line is: character, name, colon, words. After the first time, the name or the character alone is enough.', text: '```dialogue\nboy မောင်မောင်: ဆရာမ၊ API ဆိုတာ ဘာလဲ?\nteacher ဆရာမ: App နှစ်ခု စကားပြောတဲ့ နည်းပါ\nboy: အော်၊ နားလည်ပြီ!\n```' },
  { title: 'Feelings', note: 'Put a feeling in ( ) before the colon. It changes the face.', text: '```dialogue\ndeveloper ကိုကို (scared): Production ကျသွားပြီ!\nboss မန်နေဂျာ (angry): ဘယ်သူ deploy လုပ်တာလဲ?\n```' },
  { title: 'A narrator and a silent character', note: 'A paragraph is read by the narrator first. A character without words is only in the picture.', text: '## အိမ်မှာ\n\nညနေစောင်းမှာ မြမြ အိမ်ပြန်ရောက်လာတယ်။\n\n```dialogue\ncat ဖိုးဝ:\ngirl မြမြ (happy): ဖိုးဝရေ၊ ပြန်လာပြီ!\n```' },
];

export const MOTION_USE = {
  person: 'Waves. A user, customer or developer', people: 'Talk to each other. Users, a team', computer: 'Types code. A client, browser or developer’s machine',
  system: 'A gear with parts that exchange data. Architecture, services', calculator: 'Works out 7 + 5. Computing, algorithms, cost',
  server: 'Lights, fans and load bars. An API, backend or host', database: 'Stores records. One database', databases: 'Copy data from one to the other. Replication, backup',
  network: 'A packet hops between devices. Internet, routing, TCP/IP', cloud: 'Files upload and download. Hosting, storage, AWS',
  phone: 'Messages arrive and are answered. Mobile apps, notifications', api: 'GET goes in and 200 comes out. REST, requests and responses',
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
  boy: 'Throws and catches a ball. A child, a son', girl: 'Holds a balloon. A child, a daughter', mother: 'Rocks a baby. Mothers, care', father: 'Waves. Fathers, uncles, neighbors', grandma: 'Knits. Grandmothers, wisdom', grandpa: 'Leans on a stick. Grandfathers, old teachers',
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
  typing: 'Types on a laptop. Work, chat, homework', texting: 'Uses a phone with two thumbs, messages pop up. Chat, phone habits', calling: 'Talks and listens on the phone. Calls, news', facebook: 'Scrolls a Facebook feed and likes a post. Social media habits',
  youtube: 'Presses play and watches with popcorn. YouTube, videos', television: 'Watches TV and changes the channel. Evenings, news', gaming: 'Plays with a controller and scores. Video games', reading: 'Turns the pages of a book. Reading, studying', writing: 'Fills a page. Homework, exams, diaries',
  cooking: 'Stirs a pot. Cooking, dinner', drinking: 'Drinks tea. Breaks, cafés', shopping: 'Shows full bags. Shopping, markets', sweeping: 'Sweeps dust away. Cleaning, helping at home', walking: 'Walks past trees. Going somewhere, slow progress', running: 'Runs fast. Sport, being late', cycling: 'Rides a bicycle. Trips, exercise',
  driving: 'Turns the wheel of a car. Trips, work', swimming: 'Swims with splashes. Summer, sport', jumping: 'Jumps over a rope. Play, exercise', exercise: 'Lifts a weight. Health, effort', football: 'Kicks a goal. Football, success', playing: 'Swings in a playground. Childhood, free time', guitar: 'Plays a guitar. Music, hobbies', singing: 'Sings into a microphone. Songs, karaoke',
  nurse: 'Carries a first aid box. Nurses, care', firefighter: 'Sprays water. Firefighters, rescue', builder: 'Hammers a nail. Builders, making things', scientist: 'A flask changes color. Science, experiments', astronaut: 'Floats among stars. Space, dreams', artist: 'Paints a rainbow line. Art, design', singer: 'Sings under lights. Singers, fame', shopkeeper: 'Sells fruit. Markets, small business',
  monk: 'Holds an alms bowl. Monks, wisdom, folk tales', princess: 'Smells a flower. Princesses, fairy tales', fairy: 'Waves a wand. Fairies, wishes', wizard: 'Holds a glowing staff. Magic, wise advice', pirate: 'Looks through a telescope. Pirates, treasure hunts', clown: 'Juggles three balls. Fun, the circus, multitasking', alien: 'Waves as a ship flies by. Space, strangers',
  tiger: 'Swings a striped tail. Tigers, strength', panda: 'Eats bamboo. Pandas, calm', fox: 'Sways a big tail. Foxes, clever tricks', mouse: 'Nibbles cheese. Mice, someone small', sheep: 'Fluffy wool breathes. Sheep, farms, bedtime', horse: 'Shakes its mane. Horses, travel', chicken: 'Flaps and an egg appears. Farms, mornings', penguin: 'Waddles in a scarf. Penguins, cold places',
  turtle: 'Hides in its shell and looks out. Turtles, slow and steady', giraffe: 'Bends a long neck. Giraffes, tall things', crocodile: 'Snaps its mouth. Crocodiles, danger in stories', squirrel: 'Eats an acorn. Squirrels, saving for later',
  clapping: 'Claps to a beat. Songs, well done', hug: 'A child and a bear hug. Love, saying sorry, sharing', birthday: 'Candles are blown out. Birthdays, parties',
};

const TITLES = { texting: 'Using a phone', facebook: 'Watching Facebook', youtube: 'Watching YouTube', television: 'Watching TV', api: 'API', cpu: 'CPU', devops: 'DevOps', storyarc: 'Story arc' };

export const EXAMPLES = [...BASICS, ...ICON_USES, ...COLOR_USES, ...CODE, ...DIAGRAMS, ...MOTION_USES, ...ACTION_USES, ...DIALOGUE_USES];

export const COLOR_MEANING = {
  red: 'Errors, danger, slow', orange: 'Warnings, limits', yellow: 'Key words, attention', green: 'Correct, fast, safe',
  blue: 'Information, links', purple: 'Special terms', pink: 'Second group', gray: 'Less important, old',
};
export const THEME_USE = {
  blueprint: 'Architecture, system design', night: 'Code and terminal topics', paper: 'Definitions, long explanations', black: 'Strong contrast, short facts',
  chalkboard: 'Algorithms, maths, lessons', forest: 'DevOps, success stories', ocean: 'APIs, networking, cloud', plum: 'Protocols, advanced topics',
  crimson: 'Mistakes, security warnings', coffee: 'Java, stories, history', tangerine: 'Announcements, tips', lemon: 'Interview questions, quizzes',
  mint: 'Checklists, good practice', sky: 'Comparisons, beginners', rose: 'Soft skills, career',
};
export const PATTERN_USE = {
  grid: 'Design and diagrams', dots: 'Neutral, fits anything', lines: 'Notes and lists', diagonal: 'Titles and questions',
  circuit: 'Hardware and systems', binary: 'Security and data', gradient: 'Simple and modern', plain: 'Code, most readable',
};
export const STYLE_USE = {
  clean: 'Everyday default', bold: 'Titles that must stand out', soft: 'Friendly, for beginners', terminal: 'Code and command line',
};
export const LANGUAGES = 'js ts python java go rust c cpp csharp php kotlin swift ruby sql sh yaml dockerfile diff';

export const instructions = () => aiInstructions({
  examples: EXAMPLES, colors: COLOR_MEANING, themes: THEME_USE, patterns: PATTERN_USE, styles: STYLE_USE, languages: LANGUAGES, motions: MOTION_USE, doers: DOERS, deeds: DEEDS, speakers: Object.keys(SPEAKERS), feelings: Object.keys(FEELINGS),
});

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
  drawFrame(view, e, e.dur - 0.6, { ...look, shape: 'portrait' });
  return canvas;
}

// Plays a scene for as long as it is on the page.
function moving(text, look) {
  const canvas = preview(text, look);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return canvas;
  const view = canvas.getContext('2d');
  const e = { ...entry(parse(text).at(-1), null), dur: Infinity };
  let start = null;
  let shown = false;
  const tick = (now) => {
    if (canvas.isConnected) shown = true;
    else if (shown) return; // another section was opened
    start ??= now;
    const { top, bottom } = canvas.getBoundingClientRect();
    if (canvas.isConnected && bottom > 0 && top < innerHeight) drawFrame(view, e, (now - start) / 1000, { ...look, shape: 'portrait' });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return canvas;
}

// `actions` is { insert(text, inline), copy(text), use(change), look() }.
export function buildGuide(actions) {
  const examples = (list, show = preview) => el('div', { className: 'examples' }, ...list.map((x) => el('article', {},
    show(x.text, { ...actions.look(), style: DEFAULT_LOOK.style }),
    el('div', {}, el('h3', { textContent: x.title }), el('p', { textContent: x.note }), el('pre', { textContent: x.text }),
      el('div', { className: 'row' }, el('button', { textContent: 'Insert', onclick: () => actions.insert(x.text) }),
        el('button', { textContent: 'Copy', onclick: () => actions.copy(x.text, 'Example copied.') }))))));

  const uses = (title, names, purpose, key) => el('section', {}, el('h3', { textContent: title }),
    el('div', { className: 'uses' }, ...Object.entries(names).map(([id, item]) => el('div', { className: 'use' },
      preview('# **Aa** :rocket: API', { ...DEFAULT_LOOK, [key]: id }),
      el('div', {}, el('strong', { textContent: item.name ?? item }), el('span', { textContent: purpose[id] }), el('code', { textContent: `@${key} ${id}` }),
        el('div', { className: 'row' },
          el('button', { textContent: 'Whole video', onclick: () => actions.use(key === 'theme' ? { theme: id, background: null } : { [key]: id }) }),
          el('button', { textContent: 'One scene', onclick: () => actions.insert(`@${key} ${id}`) })))))));

  const icons = () => {
    const none = el('p', { textContent: 'No icon with that name.', hidden: true });
    const groups = Object.entries(ICON_GROUPS).map(([group, names]) => el('section', {}, el('h3', { textContent: group }),
      el('div', { className: 'icons' }, ...names.map((name) => {
        const b = el('button', { title: `Insert :${name}:`, onclick: () => actions.insert(`:${name}: `, true) });
        b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
        b.append(name);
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

  return {
    Basics: () => [el('p', { textContent: 'Paragraphs are what you say. Everything else is what people see. Auto voice also reads list items and quotes.' }), examples(BASICS)],
    Icons: icons,
    Colors: colors,
    Themes: () => [
      el('p', { textContent: '“Whole video” changes the design now. “One scene” inserts a line such as @theme ocean. Put that line under a scene’s heading.' }),
      uses('Color themes', THEMES, THEME_USE, 'theme'), uses('Patterns', PATTERNS, PATTERN_USE, 'pattern'), uses('Styles', STYLES, STYLE_USE, 'style'),
      el('p', {}, 'Any background color for one scene: ', el('code', { textContent: '@background #0E4430' })),
    ],
    Code: code,
    Motion: () => {
      const none = el('p', { textContent: 'No moving drawing with that name.', hidden: true });
      const groups = Object.entries(MOTION_GROUPS).map(([group, names]) => {
        const cards = examples(names.map((name) => ({ title: TITLES[name] ?? name[0].toUpperCase() + name.slice(1), note: `${MOTION_USE[name]}.`, text: `\`\`\`motion\n${name}\n\`\`\`` })), moving);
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
      el('p', {}, 'Moving drawings go in a ', el('code', { textContent: '```motion' }), ' block, one per line. They keep moving for the whole scene and use your theme’s colors.'),
      search, none, ...groups,
      el('h3', { textContent: 'Ways to use them' }), examples(MOTION_USES, moving),
      ];
    },
    Actions: () => {
      const grid = el('div');
      const who = el('select', {}, el('option', { value: '', textContent: 'Anyone' }), ...DOERS.map((name) => el('option', { value: name, textContent: name[0].toUpperCase() + name.slice(1) })));
      who.id = 'action-who';
      const show = () => grid.replaceChildren(examples(DEEDS.map((name) => ({
        title: TITLES[name] ?? name[0].toUpperCase() + name.slice(1), note: `${MOTION_USE[name]}.`,
        text: `\`\`\`motion\n${[who.value, SAY_ACTION[name] ?? name].filter(Boolean).join(' ')}\n\`\`\``,
      })), moving));
      who.onchange = show;
      show();
      return [
        el('p', {}, 'Actions go in a ', el('code', { textContent: '```motion' }), ' block. Put a person before the action: ', el('code', { textContent: 'girl typing: Su' }), '.'),
        el('p', {}, el('label', { htmlFor: 'action-who', textContent: 'Who does it: ' }), who),
        grid, el('h3', { textContent: 'Ways to use them' }), examples(ACTION_USES, moving),
      ];
    },
    Dialogue: () => [
      el('p', {}, 'Characters talk in a ', el('code', { textContent: '```dialogue' }), ' block. Each one has a speech bubble and their own auto voice, and keeps the same look and voice in the whole video.'),
      el('p', {}, 'Characters: ', el('code', { textContent: Object.keys(SPEAKERS).join(', ') }), '. A name without a character becomes a man or a woman.'),
      el('p', {}, 'Feelings: ', el('code', { textContent: Object.keys(FEELINGS).join(', ') }), '.'),
      el('p', { textContent: 'Best with 2 or 3 characters and up to 6 lines in one scene.' }),
      examples(DIALOGUE_USES, moving),
    ],
    Diagrams: () => [examples(DIAGRAMS)],
  };
}
