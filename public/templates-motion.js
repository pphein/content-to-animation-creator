// Templates built around moving drawings. Same format as templates.js.
// A drawing that explains something needs 5 seconds or more, so those scenes
// have one drawing and two or three sentences.
const group = 'With moving drawings';
const motion = (...lines) => `\`\`\`motion\n${lines.join('\n')}\n\`\`\``;

export const MOTION_TEMPLATES = [
  {
    name: 'How a website opens', group, about: 'From the browser to the database and back.', show: 1,
    look: { theme: 'blueprint', pattern: 'grid' },
    text: `# **Website** တစ်ခု ဘယ်လို ပွင့်လာလဲ?

Link တစ်ခု နှိပ်လိုက်တဲ့အခါ နောက်ကွယ်မှာ ဘာတွေ ဖြစ်သွားလဲ။ အတူတူ ကြည့်ရအောင်။

${motion('computer')}

## လမ်းကြောင်း တစ်ခုလုံး

Browser က request ပို့ပါတယ်။ Request က internet ကို ဖြတ်ပြီး server ဆီ ရောက်ပါတယ်။ Server က လိုတဲ့ data ကို database ကနေ ယူပါတယ်။

${motion('computer: Browser', 'network: Internet', 'server: Server', 'database: Database')}

## Request နဲ့ Response

Browser က GET request ပို့ပါတယ်။ အားလုံး အဆင်ပြေရင် server က status code 200 နဲ့ response ပြန်ပေးပါတယ်။

${motion('api')}

---

> Website တိုင်းရဲ့ နောက်မှာ **request** နဲ့ **response** ရှိပါတယ်
`,
  },
  {
    name: 'Git workflow', group, about: 'Branch, commit and merge.', show: 1, at: 0.55,
    look: { theme: 'night', pattern: 'dots' },
    text: `# **Git branch** ဘာလို့ သုံးတာလဲ?

Code ကို တိုက်ရိုက် ပြင်ရင် အားလုံး ပျက်သွားနိုင်ပါတယ်။ ဒါကြောင့် branch ကို သုံးကြပါတယ်။

## Branch ခွဲမယ်

Feature အသစ် ရေးမယ်ဆိုရင် main ကနေ branch တစ်ခု ခွဲပါ။ ကိုယ့် branch မှာ ပြင်သမျှက main ကို မထိခိုက်ပါဘူး။

${motion('git branch')}

## Command

ဒီ command တွေနဲ့ branch ခွဲပြီး commit လုပ်နိုင်ပါတယ်။

\`\`\`sh {1,2-3}
git switch -c feature
git add .
git commit -m "Add login"
\`\`\`

## Merge လုပ်မယ်

ပြီးသွားရင် pull request တင်ပါ။ အဖွဲ့သားတွေက စစ်ပေးပြီး အတည်ပြုရင် main ထဲကို merge လုပ်ပါတယ်။

${motion('pull request')}

---

> **main** ကို အမြဲ ==အလုပ်လုပ်တဲ့ အခြေအနေ== မှာ ထားပါ
`,
  },
  {
    name: 'CI/CD pipeline', group, about: 'From a commit to production.', show: 1,
    look: { theme: 'forest', pattern: 'plain' },
    text: `# **CI/CD** ဆိုတာ ဘာလဲ?

Code ကို လက်နဲ့ deploy လုပ်နေရတုန်းလား။ CI/CD က ဒီအလုပ်တွေကို အလိုအလျောက် လုပ်ပေးပါတယ်။

## Pipeline

Code ကို push လုပ်တာနဲ့ pipeline စပါတယ်။ အရင် build လုပ်၊ ပြီးရင် test စစ်၊ အားလုံး အောင်မှ deploy လုပ်ပါတယ်။

${motion('ci/cd')}

## Test ကျရင်

Test တစ်ခု ကျရင် pipeline က ရပ်သွားပါတယ်။ ပြင်ပြီးမှ ဆက်သွားလို့ အမှားတွေ user ဆီ မရောက်တော့ပါဘူး။

${motion('test')}

## Deploy

အားလုံး အောင်ရင် version အသစ်က production ကို ရောက်သွားပါပြီ။ လူက လက်နဲ့ လုပ်စရာ မလိုတော့ပါဘူး။

${motion('deploy: Production')}

---

> သေးသေး ပြင်၊ **ခဏခဏ** deploy လုပ်ပါ
`,
  },
  {
    name: 'Docker and Kubernetes', group, about: 'What each one does, and how they fit.', show: 2,
    look: { theme: 'ocean', pattern: 'grid' },
    text: `# **Docker** နဲ့ **Kubernetes**

ဒီနှစ်ခုက အတူတူပဲလား။ မတူပါဘူး။ ဘာကွာလဲ ကြည့်ရအောင်။

## Docker

Docker က app နဲ့ လိုအပ်တာ အားလုံးကို container တစ်ခုထဲ ထည့်ပေးပါတယ်။ ဒါကြောင့် ဘယ်စက်မှာမဆို တစ်ပုံစံတည်း run လို့ ရပါတယ်။

${motion('docker: Container')}

## Kubernetes

Kubernetes က container အများကြီးကို စီမံပေးပါတယ်။ Container တစ်ခု ပျက်သွားရင် အသစ်တစ်ခု အလိုအလျောက် ပြန်စပေးပါတယ်။

${motion('kubernetes: Cluster')}

## ဘာကွာလဲ

| Docker | Kubernetes |
|---|---|
| Container ဆောက် | Container စီမံ |
| စက်တစ်လုံး | စက်အများကြီး |

---

> Container ဆောက်ဖို့ **Docker**၊ စီမံဖို့ **Kubernetes**
`,
  },
  {
    name: 'Why caching is fast', group, about: 'Cache miss, cache hit, and when to use it.', show: 1,
    look: { theme: 'plum', pattern: 'gradient' },
    text: `# **Cache** က ဘာလို့ မြန်တာလဲ?

တူညီတဲ့ data ကို ခဏခဏ တောင်းနေရလား။ Cache က ဒါကို ဖြေရှင်းပေးပါတယ်။

## Miss နဲ့ Hit

ပထမတစ်ခါမှာ cache ထဲ data မရှိလို့ database အထိ သွားရပါတယ်။ ဒါကို miss လို့ ခေါ်ပါတယ်။ နောက်တစ်ခါမှာတော့ cache ကနေ ချက်ချင်း ရပါပြီ။ ဒါက hit ပါ။

${motion('cache')}

## ဘယ်အချိန် သုံးမလဲ

- :check: ခဏခဏ ဖတ်တဲ့ data
- :check: သိပ်မပြောင်းတဲ့ data
- :x: အမြဲ အသစ်လိုတဲ့ data

## သတိထားရန်

Data ဟောင်းတွေ ကျန်မနေအောင် သက်တမ်း သတ်မှတ်ထားပါ။ ဒါကို TTL လို့ ခေါ်ပါတယ်။

${motion('clock: TTL')}

---

> Cache က **မြန်**တယ်၊ ဒါပေမယ့် data က ==ဟောင်းနေနိုင်တယ်==
`,
  },
  {
    name: 'Handle an incident', group, about: 'SRE steps from alert to recovery.', show: 0,
    look: { theme: 'crimson', pattern: 'diagonal' },
    text: `# ညသန်းခေါင် **alert** တက်လာရင်

Production ပျက်နေပြီ။ အရင်ဆုံး ဘာလုပ်မလဲ။ မထိတ်လန့်ဘဲ အဆင့်လိုက် သွားရအောင်။

${motion('alert')}

## ၁။ Metrics ကြည့်ပါ

ဘယ်အချိန်က စပြီး ပြောင်းသွားတာလဲ ရှာပါ။ Error များလာတာလား၊ နှေးလာတာလား ခွဲကြည့်ပါ။

${motion('monitoring')}

## ၂။ Logs ဖတ်ပါ

အဲဒီအချိန်က log တွေကို ဖတ်ပါ။ အနီရောင် error လိုင်းတွေက အကြောင်းရင်းကို ပြောပြတတ်ပါတယ်။

${motion('logs')}

## ၃။ Rollback လုပ်ပါ

မကြာသေးခင်က deploy လုပ်ထားရင် version ဟောင်းကို ပြန်သွားပါ။ User တွေ အရင် သုံးလို့ရအောင် လုပ်ပြီးမှ အကြောင်းရင်းကို ရှာပါ။

${motion('rollback')}

---

> အရင် **ပြန်ကောင်းအောင်** လုပ်၊ ပြီးမှ ==အကြောင်းရင်း== ရှာပါ
`,
  },
  {
    name: 'Scale a system', group, about: 'Load balancer and autoscaling.', show: 2,
    look: { theme: 'mint', pattern: 'dots', style: 'soft' },
    text: `# User **တစ်သန်း** လာရင် ဘယ်လိုလုပ်မလဲ?

Server တစ်လုံးတည်းနဲ့ မနိုင်တော့ပါဘူး။ ဒါဆို system ကို ဘယ်လို ချဲ့မလဲ ကြည့်ရအောင်။

${motion('people: Users')}

## Server ထပ်တိုးမယ်

အသုံးများလာရင် server တွေ ထပ်တိုးပါတယ်။ အသုံးနည်းသွားရင် ပြန်လျှော့ပါတယ်။ ဒါကို autoscaling လို့ ခေါ်ပါတယ်။

${motion('autoscaling')}

## Load balancer

Request တွေကို server တစ်လုံးတည်းဆီ မပို့ပါဘူး။ Load balancer က server အားလုံးဆီ မျှပေးပါတယ်။ ဒါကြောင့် တစ်လုံးတည်း ဝန်မပိတော့ပါဘူး။

${motion('load balancer')}

---

> စက်ကို **ကြီးအောင်** လုပ်တာထက် ==အရေအတွက် တိုးတာ== က ပိုလွယ်တတ်ပါတယ်
`,
  },
  {
    name: 'Security basics', group, about: 'Encryption, login, firewall.', show: 1,
    look: { theme: 'black', pattern: 'binary' },
    text: `# :shield: **Security** အခြေခံ

Developer တိုင်း သိထားသင့်တဲ့ အချက်သုံးချက်ပါ။

## Encryption

HTTPS က data ကို လမ်းမှာ ဖတ်မရအောင် ဝှက်ပေးပါတယ်။ Password နဲ့ ကတ်နံပါတ်တွေကို HTTP နဲ့ ဘယ်တော့မှ မပို့ပါနဲ့။

${motion('https: HTTPS')}

## Authentication

Login က ဒီလူ ဘယ်သူလဲဆိုတာ စစ်ပေးပါတယ်။ Password တွေကို မူရင်းအတိုင်း မသိမ်းပါနဲ့။ Hash လုပ်ပြီးမှ သိမ်းပါ။

${motion('login: Login')}

## Firewall

Firewall က ခွင့်ပြုထားတဲ့ traffic ကိုပဲ ဝင်ခွင့်ပေးပါတယ်။ မလိုတဲ့ port တွေကို အမြဲ ပိတ်ထားပါ။

${motion('firewall')}

---

> Security က နောက်ဆုံးမှ ထည့်ရတာ မဟုတ်ဘူး၊ ==အစကတည်းက== စဉ်းစားရတာပါ
`,
  },
  {
    name: 'Data structures tour', group, about: 'Stack, queue, tree and hash map.', show: 1,
    look: { theme: 'chalkboard', pattern: 'plain' },
    text: `# **Data structure** လေးမျိုး

Interview မှာ အမေးများတဲ့ data structure လေးမျိုးကို အမြန် ကြည့်ရအောင်။

## Stack

နောက်ဆုံး ထည့်တာ အရင်ထွက်ပါတယ်။ ပန်းကန်ပြား ထပ်ထားသလိုပါပဲ။ Undo လုပ်တဲ့နေရာမှာ သုံးပါတယ်။

${motion('stack: LIFO')}

## Queue

အရင်ရောက်တာ အရင်ထွက်ပါတယ်။ ဆိုင်မှာ တန်းစီသလိုပါပဲ။ အလုပ်တွေကို အစဉ်လိုက် လုပ်တဲ့နေရာမှာ သုံးပါတယ်။

${motion('queue: FIFO')}

## Tree

အပေါ်ကနေ စပြီး အောက်ကို ဆင်းရှာပါတယ်။ ငယ်ရင် ဘယ်ဘက်၊ ကြီးရင် ညာဘက်ကို သွားပါတယ်။

${motion('binary tree: Binary search tree')}

## Hash map

Hash function က key ကို ဘယ်အကွက်မှာ ထားမလဲ ဆုံးဖြတ်ပေးပါတယ်။ ဒါကြောင့် ရှာတာ အရမ်း မြန်ပါတယ်။

${motion('hash map: Hash map')}

---

> ပြဿနာနဲ့ ကိုက်တဲ့ **structure** ကို ရွေးပါ
`,
  },
  {
    name: 'Two algorithms', group, about: 'Sort first, then search quickly.', show: 1,
    look: { theme: 'tangerine', pattern: 'grid', style: 'bold' },
    text: `# **Algorithm** နှစ်ခု မိတ်ဆက်

စီတာနဲ့ ရှာတာ။ Program တိုင်းလိုလို သုံးတဲ့ အလုပ်နှစ်ခုပါ။

## Bubble sort

ဘေးချင်းကပ် နှစ်ခုကို နှိုင်းယှဉ်ပါတယ်။ အစဉ်မှားနေရင် နေရာချင်း လဲပါတယ်။ အားလုံး စီပြီးတဲ့အထိ ထပ်ခါထပ်ခါ လုပ်ပါတယ်။ နားလည်လွယ်ပေမယ့် data များရင် နှေးပါတယ်။

${motion('bubble sort')}

## Binary search

စီပြီးသားဆိုရင် အလယ်က တန်ဖိုးကို အရင်ကြည့်ပါတယ်။ မလိုတဲ့ တစ်ဝက်ကို ဖယ်လိုက်ပါတယ်။ ဒါကြောင့် အရမ်း မြန်ပါတယ်။

${motion('binary search')}

## နှိုင်းယှဉ်ချက်

Data များလာလေလေ bubble sort က ပိုနှေးလာလေလေပါ။ Binary search ကတော့ data အများကြီးမှာလည်း မြန်နေဆဲပါ။

| Algorithm | အချိန် |
|---|---|
| Bubble sort | {red:O(n²)} |
| Binary search | {green:O(log n)} |

---

> Binary search သုံးဖို့ ==အရင် စီထားရပါမယ်==
`,
  },
  {
    name: 'Inside a computer', group, about: 'CPU, memory and disk for beginners.', show: 1,
    look: { theme: 'sky', pattern: 'circuit' },
    text: `# **Computer** ထဲမှာ ဘာတွေ ရှိလဲ?

App တစ်ခု ဖွင့်လိုက်ရင် ဒီပစ္စည်းသုံးခု အတူတူ အလုပ်လုပ်ကြပါတယ်။

## CPU

CPU က ဦးနှောက်ပါ။ Program ရဲ့ ညွှန်ကြားချက်တွေကို တစ်စက္ကန့်မှာ သန်းထောင်ချီ လုပ်ဆောင်ပေးပါတယ်။

${motion('cpu: ဦးနှောက်')}

## Memory

RAM က အလုပ်စားပွဲပါ။ အခု သုံးနေတဲ့ data တွေကို ခဏ ထားပါတယ်။ စက်ပိတ်လိုက်ရင် ပျောက်သွားပါတယ်။

${motion('ram: အလုပ်စားပွဲ')}

## Disk

Disk က ဗီရိုပါ။ စက်ပိတ်ထားလည်း file တွေ မပျောက်ပါဘူး။ ဒါပေမယ့် RAM ထက် ပိုနှေးပါတယ်။

${motion('disk: ဗီရို')}

---

> **CPU** တွက်၊ **RAM** ခဏထား၊ **Disk** သိမ်း
`,
  },
  {
    name: 'Monolith or microservices', group, about: 'When to split an application.', show: 1,
    look: { theme: 'lemon', pattern: 'plain' },
    text: `# **Microservices** တကယ် လိုလား?

လူတိုင်း microservices အကြောင်း ပြောနေကြပါတယ်။ ဒါပေမယ့် အားလုံး မလိုပါဘူး။

## ဘာကို ခွဲတာလဲ

App ကြီးတစ်ခုကို service သေးသေးလေးတွေ ခွဲလိုက်ပါတယ်။ Service တစ်ခုချင်းကို သီးခြား deploy လုပ်လို့ ရပြီး အချင်းချင်း message ပို့ကြပါတယ်။

${motion('microservices')}

## ဘာကွာလဲ

| Monolith | Microservices |
|---|---|
| {green:စရတာ လွယ်} | {red:စရတာ ခက်} |
| {red:တစ်ခုလုံး deploy} | {green:သီးခြား deploy} |
| {green:Debug လွယ်} | {red:Debug ခက်} |

---

> အဖွဲ့သေးရင် **monolith** နဲ့ စပါ၊ လိုမှ ခွဲပါ
`,
  },
  {
    name: 'Find and fix a bug', group, about: 'A calm way to debug.', show: 0,
    look: { theme: 'coffee', pattern: 'lines' },
    text: `# **Bug** ကို ဘယ်လို ဖမ်းမလဲ?

ခန့်မှန်းပြီး လျှောက်ပြင်နေရင် ပိုကြာတတ်ပါတယ်။ ဒီအဆင့်တွေအတိုင်း လုပ်ကြည့်ပါ။

${motion('bug')}

## ၁။ ပြန်ဖြစ်အောင် လုပ်ပါ

Bug ကို ကိုယ်တိုင် ပြန်ဖြစ်အောင် လုပ်ကြည့်ပါ။ ဘယ်အဆင့်မှာ ဖြစ်တယ်ဆိုတာ မှတ်ထားပါ။

${motion('terminal')}

## ၂။ Log ကို ဖတ်ပါ

Error message ကို အစအဆုံး ဖတ်ပါ။ File နာမည်နဲ့ line နံပါတ်က ဘယ်မှာ ရှာရမလဲ ပြောပြပါတယ်။

${motion('logs')}

## ၃။ Test ရေးပါ

ပြင်ပြီးရင် test တစ်ခု ရေးထားပါ။ နောက်တစ်ခါ ဒီ bug ပြန်ပေါ်လာရင် ချက်ချင်း သိနိုင်ပါတယ်။

${motion('test')}

---

> Error message က ရန်သူ မဟုတ်ဘူး၊ **လမ်းညွှန်** ပါ
`,
  },
  {
    name: 'Make your first video', group, about: 'For creators: from idea to upload.', show: 1,
    look: { theme: 'rose', pattern: 'gradient', style: 'soft' },
    text: `# ပထမဆုံး **video** လုပ်ကြမယ်

ဘယ်က စရမလဲ မသိဘူးလား။ ဒီအဆင့်တွေအတိုင်း လုပ်ကြည့်ပါ။

## အဆင့် လေးဆင့်

အရင်ဆုံး idea တစ်ခု ရွေးပါ။ ပြီးရင် script တိုတိုလေး ရေးပါ။ ဖုန်းနဲ့ ရိုက်လည်း ရပါတယ်။ နောက်ဆုံးမှာ မလိုတာတွေ ဖြတ်ပါ။

${motion('idea: Idea ရှာ', 'script: Script ရေး', 'camera: ရိုက်ကူး', 'editing: တည်းဖြတ်')}

## အသံ ကောင်းပါစေ

ရုပ်ထက် အသံက ပိုအရေးကြီးပါတယ်။ တိတ်ဆိတ်တဲ့ နေရာမှာ mic ကို ပါးစပ်နဲ့ နီးနီးထားပြီး ပြောပါ။

${motion('mic')}

## ပုံမှန် တင်ပါ

တစ်ပတ်ကို တစ်ခုလောက် ပုံမှန် တင်ပါ။ အစမှာ ကြည့်သူ နည်းလည်း စိတ်မပျက်ပါနဲ့။

${motion('calendar')}

## နောက် video မှာ တွေ့မယ်

အသုံးဝင်တယ်ဆိုရင် subscribe လုပ်ထားပါ။ မေးစရာရှိရင် comment မှာ ရေးခဲ့ပါ။

${motion('subscribe')}
`,
  },
  {
    name: 'Too much phone', group: 'Stories', about: 'A girl, her phone and a day outside.', show: 2, at: 0.75,
    look: { theme: 'ocean', pattern: 'gradient', style: 'soft' },
    text: `# :mobile: **ဖုန်း** နဲ့ တစ်နေ့တာ

မြမြ တစ်နေ့ကို ဖုန်း ဘယ်နှနာရီ သုံးသလဲ။ ကြည့်ရအောင်။

## မနက်ခင်း

မြမြ နိုးတာနဲ့ ဖုန်းကို ကိုင်လိုက်တယ်။ သူငယ်ချင်းတွေနဲ့ message ပို့ပြီး စကားပြောနေတယ်။

${motion('girl using phone')}

## နေ့လယ်

ထမင်းစားရင်း Facebook ကြည့်တယ်။ Post တစ်ခုပြီးတစ်ခု ကြည့်ရင်း တစ်နာရီ ကုန်သွားတယ်။

${motion('girl watching facebook')}

## ည

အိပ်ရာဝင်ချိန် ရောက်ပေမယ့် YouTube ကြည့်နေတုန်းပဲ။ နောက်တစ်ခုပဲ ကြည့်မယ်လို့ ပြောပြီး ဆက်ကြည့်နေတယ်။

${motion('girl watching youtube')}

## အမေ ပြောတယ်

\`\`\`dialogue
mother အမေ: သမီးရေ၊ မနက်ဖြန် အပြင်မှာ ကစားမလား?
girl မြမြ (happy): ကစားမယ် အမေ!
\`\`\`

## နောက်တစ်နေ့

မြမြ ဖုန်းကို အိမ်မှာ ထားခဲ့တယ်။ ကစားကွင်းမှာ တစ်နေ့လုံး ပျော်ပျော်ရွှင်ရွှင် ကစားနေတယ်။

${motion('girl playing')}

---

> ဖုန်းကို ခဏ ချထားပြီး ==အပြင်ထွက်== ကြည့်ပါ
`,
  },
];
