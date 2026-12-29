// Starting points for new videos. The thumbnail is scene number `show`, at `at` (0 to 1) of its length.
import { MOTION_TEMPLATES } from './templates-motion.js';
import { BUSINESS_TEMPLATES } from './templates-business.js';
import { SEASON_TEMPLATES } from './templates-season.js';
import { CHAT_TEMPLATES } from './templates-chat.js';
import { TREND_TEMPLATES } from './templates-trend.js';
import { INSTAGRAM_TEMPLATES } from './templates-instagram.js';
import { START_TEMPLATES } from './templates-start.js';
import { HAND_TEMPLATES } from './templates-hand.js';
import { FIELD_TEMPLATES } from './templates-fields.js';
import { SOFTWARE_TEMPLATES } from './templates-software.js';
import { DEVOPS_TEMPLATES } from './templates-devops.js';
import { FOOTBALL_TEMPLATES } from './templates-football.js';
import { ENGLISH_TEMPLATES } from './templates-english.js';
import { TODDLER_TEMPLATES } from './templates-toddler.js';

export const TEMPLATES = [
  { name: 'Blank', group: 'Start here', about: 'Start empty and paste your own content.', look: {}, text: '' },
  ...TODDLER_TEMPLATES,
  ...SOFTWARE_TEMPLATES,
  ...DEVOPS_TEMPLATES,
  ...FOOTBALL_TEMPLATES,
  ...ENGLISH_TEMPLATES,
  ...TREND_TEMPLATES,
  ...CHAT_TEMPLATES,
  ...INSTAGRAM_TEMPLATES,
  ...START_TEMPLATES,
  ...HAND_TEMPLATES,
  ...BUSINESS_TEMPLATES,
  ...SEASON_TEMPLATES,
  ...FIELD_TEMPLATES,
  ...MOTION_TEMPLATES,
  {
    name: 'Characters talk', group: 'Stories', about: 'Two friends, a teacher and a lesson.', show: 1, at: 0.4,
    look: { theme: 'plum', pattern: 'dots' },
    text: `# :clapper: **Password** ပုံပြင်

မောင်မောင် ဒီနေ့ ဘာဖြစ်လို့ စိတ်ညစ်နေတာလဲ။ ကြည့်ရအောင်။

## ကျောင်းမှာ

\`\`\`dialogue
boy မောင်မောင် (sad): ငါ့ account ကို တစ်ယောက်ယောက် ခိုးသွားပြီ
girl မြမြ (surprised): ဟင်! Password က ဘာလဲ?
boy: ၁၂၃၄၅၆ ပါ
\`\`\`

## ဆရာမ ရှင်းပြတယ်

\`\`\`dialogue
teacher ဆရာမ: အဲဒါက လူတိုင်း ခန့်မှန်းလို့ရတဲ့ password ပေါ့
boy မောင်မောင် (thinking): ဒါဆို ဘယ်လို ပေးရမလဲ?
teacher: ရှည်ရှည်ပေးပါ။ နေရာတိုင်းမှာ မတူပါစေနဲ့
\`\`\`

## နောက်တစ်နေ့

မောင်မောင် password အသစ် ပြောင်းလိုက်ပါတယ်။

\`\`\`dialogue
girl မြမြ: အဆင်ပြေသွားပြီလား?
boy မောင်မောင် (happy): ပြေပြီ! အခု ဘယ်သူမှ မခိုးနိုင်တော့ဘူး
\`\`\`

---

> Password ကို **ရှည်ရှည်** ပေး၊ နေရာတိုင်း ==မတူစေနဲ့==
`,
  },
  {
    name: 'Explain a concept', group: 'Explain', about: 'What it is, how it works, what to remember.', show: 1,
    look: { theme: 'ocean', pattern: 'dots' },
    text: `# **API** ဆိုတာ ဘာလဲ?

App တွေ တစ်ခုနဲ့တစ်ခု ဘယ်လို စကားပြောကြလဲ။ အဖြေက API ပါ။

## ဘယ်လို အလုပ်လုပ်လဲ

App က API ကို request ပို့ပါတယ်။ API က server ဆီက data ကို ယူပြီး ပြန်ပေးပါတယ်။

\`\`\`flow
App -> API: request
API -> Server: data တောင်း
\`\`\`

## မှတ်ထားရန်

- API က app နှစ်ခုကြားက ကြားခံ
- Request ပို့ရင် response ပြန်ရ
- Server အတွင်းပိုင်းကို သိစရာ မလို
`,
  },
  {
    name: 'Compare two things', group: 'Compare', about: 'Side by side, one row at a time.', show: 1,
    look: { theme: 'sky', pattern: 'plain', style: 'soft' },
    text: `# **SQL** နဲ့ **NoSQL**

Database ရွေးတော့မယ်ဆိုရင် ဒါကို အရင်သိထားပါ။

## ဘာကွာလဲ

| SQL | NoSQL |
|---|---|
| Table နဲ့ သိမ်း | Document နဲ့ သိမ်း |
| Schema ပုံသေ | Schema ပြောင်းလွယ် |
| PostgreSQL | MongoDB |

---

> Data တွေ ဆက်စပ်မှုများရင် **SQL** ကို အရင်စဉ်းစားပါ။
`,
  },
  {
    name: 'Algorithm steps', group: 'Algorithms and data', about: 'An array that changes step by step.', show: 1, at: 0.38,
    look: { theme: 'chalkboard', pattern: 'grid' },
    text: `# **Binary Search**

စီထားတဲ့ စာရင်းထဲမှာ အမြန်ဆုံး ဘယ်လိုရှာမလဲ။

## 9 ကို ရှာကြည့်မယ်

အလယ်က တန်ဖိုးကို ကြည့်ပြီး မလိုတဲ့ တစ်ဝက်ကို ဖယ်သွားပါတယ်။

\`\`\`array
1 3 5 7 9 11 13 : 9 ကို ရှာမယ်
1 3 5 [7] 9 11 13 : အလယ်က 7၊ 9 က ပိုကြီး
9 11 13 : ဘယ်ဘက်ကို ဖယ်
9 [11] 13 : အလယ်က 11၊ 9 က ပိုငယ်
[9] : တွေ့ပြီ
\`\`\`

---

> တစ်ခါကြည့်တိုင်း တစ်ဝက် လျော့လို့ **O(log n)** ပါ။
`,
  },
  {
    name: 'Code walkthrough', group: 'Code', about: 'Highlights lines while you explain them.', show: 1,
    look: { theme: 'night', pattern: 'plain', style: 'terminal' },
    text: `# **Debounce** ရေးကြည့်မယ်

User စာရိုက်တိုင်း request ပို့နေရင် server ပင်ပန်းပါတယ်။

## Code

Timer ဟောင်းကို ဖျက်ပါတယ်။ ပြီးရင် timer အသစ် စပါတယ်။ User ရပ်သွားမှ function က အလုပ်လုပ်ပါတယ်။

\`\`\`js {4,5-7}
function debounce(fn, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, wait);
  };
}
\`\`\`

---

> Search box တွေမှာ **debounce** သုံးပါ။
`,
  },
  {
    name: 'System design', group: 'Systems', about: 'Build an architecture box by box.', show: 1,
    look: { theme: 'blueprint', pattern: 'circuit' },
    text: `# **URL Shortener** ဘယ်လိုဆောက်မလဲ?

Link အရှည်ကြီးကို link အတိုလေး ပြောင်းပေးတဲ့ system ပါ။

## Architecture

Load balancer က request တွေကို server တွေဆီ ခွဲပေးပါတယ်။ Server က cache ကို အရင်ကြည့်ပြီး မရှိမှ database ကို မေးပါတယ်။

\`\`\`flow
User -> Load Balancer
Load Balancer -> Server 1
Load Balancer -> Server 2
Server 1 -> Cache
Server 2 -> Database
\`\`\`

## အဓိက အချက်များ

- ID တစ်ခုစီက မတူရ
- ဖတ်တာ များလို့ cache လို
- Server ထပ်တိုးလို့ ရရမယ်
`,
  },
  {
    name: 'Protocol messages', group: 'Systems', about: 'Who sends what, and in which order.', show: 1,
    look: { theme: 'plum', pattern: 'gradient' },
    text: `# **TCP Handshake**

Data မပို့ခင် client နဲ့ server က အရင် ချိတ်ဆက်ရပါတယ်။

## အဆင့် ၃ ဆင့်

Client က SYN ပို့ပါတယ်။ Server က SYN-ACK ပြန်ပါတယ်။ Client က ACK ပို့ရင် ချိတ်ဆက်ပြီးပါပြီ။

\`\`\`sequence
Client -> Server: SYN
Server --> Client: SYN-ACK
Client -> Server: ACK
Client -> Server: data
\`\`\`
`,
  },
  {
    name: 'Interview question', group: 'Quizzes and tips', about: 'Ask, let people think, then answer.', show: 0,
    look: { theme: 'lemon', pattern: 'diagonal', style: 'bold' },
    text: `# **Process** နဲ့ **Thread** ဘာကွာလဲ?

Interview မှာ မေးလေ့ရှိတဲ့ မေးခွန်းပါ။ ခဏ စဉ်းစားကြည့်ပါ။

## အဖြေ

| Process | Thread |
|---|---|
| Memory သီးသန့် | Memory မျှသုံး |
| စဖို့ ပိုကြာ | စဖို့ ပိုမြန် |

---

> Thread တွေက **memory ကို မျှသုံး** ကြပါတယ်။
`,
  },
  {
    name: 'Quick tips', group: 'Quizzes and tips', about: 'A short list people can save.', show: 1,
    look: { theme: 'mint', pattern: 'lines' },
    text: `# **Git** သုံးရင် သိထားသင့်တာ ၄ ခု

နေ့တိုင်း သုံးရမယ့် အကြံပြုချက်တွေပါ။

## Tips

1. Commit ကို သေးသေးလေး လုပ်ပါ
2. Message ကို ရှင်းရှင်း ရေးပါ
3. Branch ခွဲပြီး အလုပ်လုပ်ပါ
4. \`git status\` ကို ခဏခဏ ကြည့်ပါ
`,
  },
  {
    name: 'Mistake and fix', group: 'Code', about: 'Wrong code first, then the right code.', show: 1,
    look: { theme: 'crimson', pattern: 'binary' },
    text: `# ဒီ **code** က အန္တရာယ်ရှိတယ်

ဒီအမှားကြောင့် database တစ်ခုလုံး ပါသွားနိုင်ပါတယ်။

## မှားနေတဲ့ code

User ရေးတဲ့စာကို query ထဲ တိုက်ရိုက် ထည့်ထားပါတယ်။ ဒါကို SQL injection လို့ ခေါ်ပါတယ်။

\`\`\`js {2}
const sql =
  "SELECT * FROM users WHERE id=" + id;
db.query(sql);
\`\`\`

## ပြင်ထားတဲ့ code

Parameter သုံးရင် database က စာကို command လို့ မယူတော့ပါဘူး။

\`\`\`js {2,3}
db.query(
  "SELECT * FROM users WHERE id = $1",
  [id]
);
\`\`\`
`,
  },
  {
    name: 'Word of the day', group: 'Explain', about: 'One technical term, explained simply.', show: 1,
    look: { theme: 'paper', pattern: 'dots' },
    text: `# :book: **Idempotent**

ဒီနေ့ လေ့လာမယ့် စကားလုံးကတော့ idempotent ပါ။

## အဓိပ္ပာယ်

> တစ်ခါလုပ်လုပ် ==ဆယ်ခါလုပ်လုပ်== ရလဒ် **အတူတူပဲ**

## ဥပမာ

ငွေပေးချေတဲ့ request ကို နှစ်ခါပို့မိရင်တောင် ငွေ တစ်ခါပဲ ဖြတ်သင့်ပါတယ်။

- :check: GET က idempotent ဖြစ်
- :check: DELETE က idempotent ဖြစ်
- :x: POST က ပုံမှန်အားဖြင့် မဖြစ်
`,
  },
  {
    name: 'Tool introduction', group: 'Explain', about: 'What a tool does and why to use it.', show: 1,
    look: { theme: 'sky', pattern: 'gradient', style: 'soft' },
    text: `# :docker: **Docker** ဆိုတာ ဘာလဲ?

ကိုယ့်စက်မှာ အလုပ်လုပ်ပြီး server မှာ အလုပ်မလုပ်တာ ကြုံဖူးလား။

## ဘယ်လို ကူညီလဲ

Code နဲ့ လိုအပ်တာအားလုံးကို container တစ်ခုထဲ ထည့်ပေးပါတယ်။

\`\`\`flow
:file: Dockerfile -> :package: Image: build
Image -> :container: Container: run
\`\`\`

## စသုံးကြည့်ရန်

\`\`\`sh {1,2}
docker build -t myapp .
docker run -p 3000:3000 myapp
\`\`\`
`,
  },
  {
    name: 'Learning roadmap', group: 'Explain', about: 'What to learn, in which order.', show: 1,
    look: { theme: 'forest', pattern: 'lines' },
    text: `# :map: **Backend** လမ်းပြမြေပုံ

Backend developer ဖြစ်ချင်ရင် ဒီအစဉ်အတိုင်း လေ့လာကြည့်ပါ။

## ဘာကို အရင် လေ့လာမလဲ

1. Programming language တစ်ခု
2. Git နဲ့ command line
3. Database နဲ့ SQL
4. API ရေးနည်း
5. Deploy လုပ်နည်း

---

> :flag: တစ်ဆင့်ပြီးတိုင်း **project သေးသေး** တစ်ခု ဆောက်ပါ
`,
  },
  {
    name: 'Myth and fact', group: 'Compare', about: 'Correct common wrong beliefs.', show: 1,
    look: { theme: 'plum', pattern: 'dots' },
    text: `# Programming **အထင်အမြင်လွဲ** များ

လူတော်တော်များများ ယုံနေကြတဲ့ အရာတွေပါ။

## တကယ်က ဘယ်လိုလဲ

| :x: အထင် | :check: အမှန် |
|---|---|
| {red:သင်္ချာ အရမ်းတော်ရ} | {green:အခြေခံ သိရင် ရ} |
| {red:အကုန် အလွတ်ကျက်ရ} | {green:ရှာတတ်ရင် ရ} |
| {red:အသက်ကြီးရင် နောက်ကျ} | {green:အချိန်မရွေး စလို့ရ} |
`,
  },
  {
    name: 'Status codes', group: 'Compare', about: 'A reference table people can save.', show: 1,
    look: { theme: 'night', pattern: 'grid' },
    text: `# :world: HTTP **status code** များ

Server က ပြန်ပေးတဲ့ နံပါတ်တွေ ဘာကို ဆိုလိုလဲ။

## မှတ်ထားသင့်တာများ

| Code | အဓိပ္ပာယ် |
|---|---|
| {green:200} | အောင်မြင် |
| {blue:301} | နေရာပြောင်းသွား |
| {orange:404} | ရှာမတွေ့ |
| {red:500} | Server မှာ အမှားရှိ |
`,
  },
  {
    name: 'Sorting', group: 'Algorithms and data', about: 'Cells swap places until they are in order.', show: 1, at: 0.42,
    look: { theme: 'ocean', pattern: 'grid', style: 'soft' },
    text: `# :sort: **Bubble Sort**

ဘေးချင်းကပ် နှစ်ခုကို နှိုင်းယှဉ်ပြီး နေရာလဲသွားတဲ့ နည်းပါ။

## တစ်ဆင့်ချင်း ကြည့်မယ်

ကြီးတဲ့ တန်ဖိုးက ညာဘက်ကို တဖြည်းဖြည်း ရောက်သွားပါတယ်။

\`\`\`array
5 2 9 1 : စမယ်
[2] [5] 9 1 : 5 နဲ့ 2 လဲ
2 5 [1] [9] : 9 နဲ့ 1 လဲ
2 [1] [5] 9 : 5 နဲ့ 1 လဲ
[1] [2] 5 9 : 2 နဲ့ 1 လဲ
[1] [2] [5] [9] : :check: စီပြီး
\`\`\`

---

> ရိုးရှင်းပေမယ့် **O(n²)** ဖြစ်လို့ data များရင် နှေးပါတယ်
`,
  },
  {
    name: 'Data structure', group: 'Algorithms and data', about: 'Add and remove items to show how it works.', show: 1, at: 0.6,
    look: { theme: 'coffee', pattern: 'plain' },
    text: `# :stack: **Stack** ဆိုတာ ဘာလဲ?

ပန်းကန်ပြားတွေ ထပ်ထားသလိုပါပဲ။ နောက်ဆုံးထည့်တာကို အရင်ဆုံး ယူရပါတယ်။

## Push နဲ့ Pop

\`\`\`array
A : push A
A [B] : push B
A B [C] : push C
A [B] : pop လုပ်ရင် C ထွက်
[A] : pop လုပ်ရင် B ထွက်
\`\`\`

## ဘယ်မှာ သုံးလဲ

- :undo: Undo လုပ်တဲ့အခါ
- :function: Function တွေ ခေါ်တဲ့အခါ
- :browser: Browser မှာ back နှိပ်တဲ့အခါ
`,
  },
  {
    name: 'Refactor', group: 'Code', about: 'Old lines in red, new lines in green.', show: 1,
    look: { theme: 'black', pattern: 'plain' },
    text: `# :wand: Code ကို **သန့်ရှင်းရေး** လုပ်မယ်

အလုပ်လုပ်တဲ့ code ကို ပိုဖတ်လို့ကောင်းအောင် ပြင်ကြည့်ရအောင်။

## ပြင်ကြည့်မယ်

if ကို မလိုအပ်ဘဲ သုံးထားပါတယ်။ တစ်ကြောင်းတည်းနဲ့ ရပါတယ်။

\`\`\`diff
  function isAdult(age) {
-   if (age >= 18) {
-     return true;
-   }
-   return false;
+   return age >= 18;
  }
\`\`\`

---

> Code နည်းလေ ==bug နည်းလေ== ပါပဲ
`,
  },
  {
    name: 'Useful commands', group: 'Code', about: 'Terminal commands, one at a time.', show: 1,
    look: { theme: 'night', pattern: 'binary', style: 'terminal' },
    text: `# :git: Git **အမှားပြင်** နည်းများ

Git မှာ မှားသွားရင် မကြောက်ပါနဲ့။ ပြန်ပြင်လို့ ရပါတယ်။

## Commands

ပထမ command က commit message ကို ပြင်ပါတယ်။ ဒုတိယက နောက်ဆုံး commit ကို ဖြုတ်ပြီး code ကို ချန်ထားပါတယ်။ တတိယက ပြင်ထားတာတွေကို ခဏ သိမ်းပါတယ်။

\`\`\`sh {2,5,8}
# Message ပြင်
git commit --amend

# Commit ဖြုတ်
git reset --soft HEAD~1

# ခဏ သိမ်း
git stash
\`\`\`
`,
  },
  {
    name: 'Login flow', group: 'Systems', about: 'Security steps between a user and a server.', show: 1,
    look: { theme: 'crimson', pattern: 'circuit' },
    text: `# :lock: **Login** ဝင်ရင် ဘာဖြစ်လဲ?

Password ရိုက်ပြီး login နှိပ်လိုက်တဲ့အခါ နောက်ကွယ်မှာ ဘာတွေဖြစ်လဲ။

## တစ်ဆင့်ချင်း

Browser က password ကို HTTPS နဲ့ ပို့ပါတယ်။ Server က hash နဲ့ တိုက်စစ်ပါတယ်။ မှန်ရင် token ပြန်ပေးပါတယ်။

\`\`\`sequence
:browser: Browser -> :server: Server: password
Server -> :database: DB: hash ယူ
DB --> Server: hash
Server --> Browser: :key: token
\`\`\`

## သတိထားရန်

- :x: Password ကို ဒီအတိုင်း မသိမ်းပါနဲ့
- :shield: Hash လုပ်ပြီးမှ သိမ်းပါ
- :clock: Token ကို သက်တမ်း သတ်မှတ်ပါ
`,
  },
  {
    name: 'Code quiz', group: 'Quizzes and tips', about: 'Show code, ask for the output, then reveal.', show: 1,
    look: { theme: 'tangerine', pattern: 'diagonal', style: 'bold' },
    text: `# :question: ဘာ **ထွက်မလဲ**?

ဒီ code ကို run ရင် ဘာထွက်မလဲ ခန့်မှန်းကြည့်ပါ။

## Code

အဖြေကို comment မှာ အရင်ရေးခဲ့ပါ။

\`\`\`js
const sum = 0.1 + 0.2;
console.log(sum === 0.3);
\`\`\`

## အဖြေ

အဖြေက false ပါ။ Computer က ဒဿမကိန်းတွေကို binary နဲ့ သိမ်းလို့ နည်းနည်း လွဲသွားတာပါ။

> :x: **false** ပါ။ ရလဒ်က 0.3 ==အတိအကျ မဟုတ်လို့ပါ==
`,
  },
  {
    name: 'Career advice', group: 'Quizzes and tips', about: 'Friendly advice for beginners.', show: 1,
    look: { theme: 'rose', pattern: 'gradient', style: 'soft' },
    text: `# :idea: **Junior** တွေအတွက် အကြံပြုချက်

အလုပ်စဝင်တဲ့ developer တွေ သိထားသင့်တာလေးတွေပါ။

## စမလုပ်ခင်

- :message: မသိရင် မေးပါ
- :notes: မေးပြီးသားကို မှတ်ထားပါ
- :pull-request: PR သေးသေး တင်ပါ
- :test: ကိုယ့် code ကို စမ်းပါ
- :heart: ကိုယ့်ကိုယ်ကို ဖိအားမပေးပါနဲ့

---

> လူတိုင်း **junior** ဘဝက စခဲ့ကြတာပါ
`,
  },
];
