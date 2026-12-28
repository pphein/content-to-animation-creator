// Templates for company pages. The numbers, names and quotes are only examples:
// they are placeholders to write over. Same rules as templates-motion.js.
const group = 'Business and marketing';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;

export const BUSINESS_TEMPLATES = [
  {
    name: 'Product launch', group, about: 'A problem, your product, its benefits and an offer.', show: 2,
    look: { theme: 'night', pattern: 'gradient', style: 'bold' },
    text: `# :rocket: **ထုတ်ကုန်အသစ်** မိတ်ဆက်

စာရင်းတွေ လက်နဲ့ မှတ်ရတာ ပင်ပန်းနေပြီလား။ အဖြေ ရှိပါပြီ။

## မကြာခင် လာပါပြီ

စောင့်မျှော်နေတဲ့ app အသစ်ကို မကြာခင် စတင် အသုံးပြုနိုင်ပါပြီ။ ဘာတွေ ပါလဲ ကြည့်ရအောင်။

${block('motion', 'countdown')}

## ဘာ ပြောင်းသွားမလဲ

အရင်က နာရီပေါင်းများစွာ ကြာတဲ့ အလုပ်ကို အခု မိနစ်ပိုင်းနဲ့ ပြီးနိုင်ပါတယ်။

${block('compare', ':x: Before:', '- စာရွက်နဲ့ မှတ်', '- အမှား များ', ':check: After:', '- ဖုန်းနဲ့ မှတ်', '- အလိုအလျောက် စစ်')}

## အထူးလျှော့စျေး

စောစော ဝယ်ယူသူတွေအတွက် အထူးလျှော့စျေး ရှိပါတယ်။ အချိန် ကန့်သတ်ထားလို့ လက်မလွတ်ပါစေနဲ့။

${block('motion', 'coupon: ပထမလ')}

## အခုပဲ စမ်းကြည့်ပါ

${block('cta', 'title: **အခမဲ့** စမ်းသုံးပါ', 'button: Sign up', 'link: example.com')}
`,
  },
  {
    name: 'Business results', group, about: 'Numbers, a chart and the next plan.', show: 1,
    look: { theme: 'ocean', pattern: 'plain' },
    text: `# :chart: **ဒီနှစ်** ဘာတွေ အောင်မြင်ခဲ့လဲ?

တစ်နှစ်တာအတွင်း ကျွန်တော်တို့ လုပ်နိုင်ခဲ့တာတွေကို မျှဝေချင်ပါတယ်။

## အဓိက ရလဒ်များ

ဖောက်သည်တွေ တိုးလာပြီး ဝန်ဆောင်မှုကိုလည်း ပိုကောင်းအောင် လုပ်နိုင်ခဲ့ပါတယ်။

${block('stats', ':users: Customers: 12,500', ':trending: Growth: +38%', ':star: Rating: 4.8')}

## ရောင်းအား

သုံးလပတ်တိုင်း ရောင်းအား တက်လာခဲ့ပါတယ်။

${block('chart column', 'Q1: 120', 'Q2: 165', 'Q3: 210', 'Q4: 290')}

## အဖွဲ့ရဲ့ ကြိုးစားမှု

ဒီအောင်မြင်မှုက ဝန်ထမ်းအားလုံး အတူတူ ကြိုးစားခဲ့လို့ ရလာတာပါ။ အားလုံးကို ဂုဏ်ယူပါတယ်။

${block('motion', 'teamwork')}

## ရှေ့ဆက် အစီအစဉ်

လာမယ့်နှစ်မှာ မြို့အသစ်တွေကို ဝန်ဆောင်မှု တိုးချဲ့သွားပါမယ်။

${block('timeline', 'Q1: ရုံးခွဲအသစ်', 'Q2: App အသစ်', 'Q3: မြို့ ၁၀ မြို့')}

---

> ယုံကြည်အားပေးမှုအတွက် **ကျေးဇူးတင်ပါတယ်**
`,
  },
  {
    name: 'We are hiring', group, about: 'A job, what you offer and how to apply.', show: 1, at: 0.5,
    look: { theme: 'plum', pattern: 'dots', style: 'soft' },
    text: `# :briefcase: အတူတူ **အလုပ်လုပ်** ကြမလား?

ကျွန်တော်တို့ အဖွဲ့ကို ဝင်မယ့် လုပ်ဖော်ကိုင်ဖက်သစ် ရှာနေပါတယ်။

## ရာထူးအသစ်

Marketing အဖွဲ့အတွက် တက်ကြွပြီး သင်ယူချင်စိတ်ရှိသူကို ဖိတ်ခေါ်ပါတယ်။

${block('motion', 'woman hiring')}

## ဘာတွေ ရမလဲ

ပညာသင်ခွင့်နဲ့ တိုးတက်ဖို့ အခွင့်အလမ်းတွေ ရှိပါတယ်။

- :books: အခမဲ့ သင်တန်း
- :home: အိမ်ကနေ အလုပ်လုပ်ခွင့်
- :heartbeat: ကျန်းမာရေး အာမခံ

## ဘယ်လို လျှောက်ရမလဲ

လျှောက်ရတာ လွယ်ပါတယ်။ အဆင့် သုံးဆင့်ပဲ ရှိပါတယ်။

${block('timeline', '1: CV ပို့ပါ', '2: Interview ဖြေပါ', '3: စတင် အလုပ်ဆင်းပါ')}

## စောင့်နေပါတယ်

${block('cta', 'title: ဒီနေ့ပဲ **လျှောက်လိုက်ပါ**', 'button: Apply now', 'link: example.com/jobs')}
`,
  },
  {
    name: 'Customer story', group, about: 'A customer’s problem, your help and the result.', show: 3,
    look: { theme: 'forest', pattern: 'plain', style: 'soft' },
    text: `# :heart: **ဖောက်သည်** တစ်ဦးရဲ့ ဇာတ်လမ်း

ဆိုင်ငယ်လေး တစ်ဆိုင်က ဘယ်လို တိုးတက်လာလဲ။ ကြည့်ရအောင်။

## အခက်အခဲ

အော်ဒါတွေ များလာတော့ မှားပို့တာ၊ နောက်ကျတာတွေ မကြာခဏ ဖြစ်လာပါတယ်။ ဖောက်သည်တွေလည်း စိတ်ပျက်ကြပါတယ်။

${block('motion', 'woman packing order')}

## ကျွန်တော်တို့ ကူညီပုံ

အဖွဲ့က အော်ဒါစနစ် တစ်ခု တပ်ဆင်ပေးပြီး အသုံးပြုနည်း သင်ပေးခဲ့ပါတယ်။

${block('motion', 'man helping customer')}

## ဖောက်သည်ရဲ့ စကား

${block('testimonial', 'quote: အခုဆို အော်ဒါတွေ **အချိန်မီ** ပို့နိုင်ပါပြီ', 'name: ဖောက်သည် အမည်', 'role: ဆိုင်ပိုင်ရှင်', 'stars: 5')}

## သင့်လုပ်ငန်းအတွက်

${block('cta', 'title: အခမဲ့ **ဆွေးနွေးပါ**', 'button: ဆက်သွယ်ရန်', 'link: example.com')}
`,
  },
  {
    name: 'Webinar invitation', group, about: 'The topic, what people learn, and how to join.', show: 1, at: 0.4,
    look: { theme: 'blueprint', pattern: 'circuit' },
    text: `# :presentation: အခမဲ့ **Webinar**

Social media နဲ့ လုပ်ငန်း ဘယ်လို တိုးချဲ့မလဲ။ အတူတူ လေ့လာကြပါမယ်။

## Online ကနေ တက်ရုံပဲ

ဘယ်နေရာကမဆို ဖုန်း ဒါမှမဟုတ် computer နဲ့ အလွယ်တကူ တက်ရောက်နိုင်ပါတယ်။

${block('motion', 'webinar')}

## ဘာတွေ သင်ရမလဲ

လက်တွေ့ အသုံးချနိုင်မယ့် အကြောင်းအရာ သုံးခုကို ဆွေးနွေးပါမယ်။

- :calendar: Content အစီအစဉ် ဆွဲနည်း
- :target: ဖောက်သည် ရှာနည်း
- :chart: ရလဒ် တိုင်းတာနည်း

## အစီအစဉ်

${block('timeline', '7:00 PM: မိတ်ဆက်', '7:15 PM: ဆွေးနွေးပွဲ', '8:00 PM: အမေး အဖြေ')}

## နေရာ ကန့်သတ်ထားပါတယ်

${block('cta', 'title: အခုပဲ **စာရင်းပေးပါ**', 'button: Register', 'link: example.com/webinar', 'note: အခမဲ့')}
`,
  },
  {
    name: 'Social media tips', group, about: 'Tips for a page, with work scenes.', show: 1, at: 0.6,
    look: { theme: 'rose', pattern: 'dots', style: 'soft' },
    text: `# :megaphone: Page ကို **လူသိများ** အောင်

နေ့တိုင်း post တင်ပေမဲ့ လူကြည့်နည်းနေလား။ ဒီနည်းတွေ စမ်းကြည့်ပါ။

## အစီအစဉ် ဆွဲပါ

တစ်လစာ content ကို ကြိုတင် စီစဉ်ထားရင် အချိန်မှန် ပုံမှန် တင်နိုင်ပါတယ်။

${block('motion', 'content calendar')}

## ပုံမှန် တင်ပါ

ဖောက်သည်တွေ online ရှိတဲ့ အချိန်ကို ရွေးပြီး တင်ပါ။ တစ်ပတ်ကို သုံးကြိမ်လောက် တင်ရင် ကောင်းပါတယ်။

${block('motion', 'girl posting online')}

## Live လွှင့်ပါ

Live လွှင့်ရင် ဖောက်သည်တွေနဲ့ တိုက်ရိုက် စကားပြောနိုင်ပါတယ်။ မေးခွန်းတွေကို ချက်ချင်း ဖြေပေးပါ။

${block('motion', 'woman going live')}

## ရလဒ်ကို ကြည့်ပါ

ဘယ် post ကို လူကြိုက်အများဆုံးလဲ ဆိုတာ လတိုင်း စစ်ကြည့်ပြီး နောက်လအတွက် ပြန်ပြင်ပါ။

${block('motion', 'dashboard')}

---

> ==ပုံမှန်== လုပ်သူက အနိုင်ရတယ်
`,
  },
  {
    name: 'How we work', group, about: 'The steps of an order, the teams and a checklist.', show: 1,
    look: { theme: 'ocean', pattern: 'plain' },
    text: `# :package: **အော်ဒါ** တစ်ခု ဘယ်လို ရောက်လာလဲ?

အော်ဒါ တင်လိုက်တဲ့အချိန်ကစပြီး သင့်လက်ထဲ ရောက်တဲ့အထိ ဘာတွေ လုပ်ပေးလဲ ကြည့်ရအောင်။

## မှာယူဖို့ လွယ်ပါတယ်

ဖုန်းတစ်လုံး ရှိရင် အိမ်ကနေ အချိန်မရွေး မှာယူနိုင်ပါတယ်။ ဆိုင်ကို လာစရာ မလိုပါဘူး။

${block('motion', 'woman using phone')}

## အဆင့် ၃ ဆင့်ပဲ ရှိပါတယ်

App ကနေ မှာပါ။ ကျွန်တော်တို့ ထုပ်ပိုးပြီး အိမ်အရောက် ပို့ပေးပါမယ်။

${block('process', ':shopping-cart: Order: App ကနေ မှာပါ', ':package: Pack: သေချာ ထုပ်ပိုး', ':truck: Deliver: အိမ်အရောက် ပို့')}

## ဘယ်အဖွဲ့က ဘာလုပ်လဲ

အဖွဲ့ ၃ ဖွဲ့ ပူးပေါင်း လုပ်ဆောင်ပြီး နောက်ဆုံးမှာ သင့်ကို အကြောင်းကြားပေးပါတယ်။

${block('lanes', 'Sales: အော်ဒါ လက်ခံ', 'Finance: ငွေ စစ်ဆေး', 'Warehouse: ထုပ်ပိုး', 'Sales: အကြောင်းကြား')}

## မပို့ခင် စစ်ဆေးပါတယ်

ပစ္စည်းတိုင်းကို မပို့ခင် ဒီအချက်တွေ စစ်ဆေးပါတယ်။

${block('checklist', '- [x] ပစ္စည်း မှန်ကန်', '- [x] အရေအတွက် ပြည့်စုံ', '- [x] လိပ်စာ မှန်ကန်')}

## အခုပဲ မှာကြည့်ပါ

${block('cta', 'title: ဒီနေ့ပဲ **မှာလိုက်ပါ**', 'button: Order now', 'link: example.com')}
`,
  },
  {
    name: 'Marketing promotion', group, about: 'Benefits, plans, prices and a special offer.', show: 1,
    look: { theme: 'night', pattern: 'gradient', style: 'bold' },
    text: `# :gift: **အထူးလျှော့စျေး** စပါပြီ

လုပ်ငန်းအတွက် app ကောင်းကောင်း ရှာနေလား။ ဒီအခွင့်အရေးကို လက်မလွတ်ပါနဲ့။

## အလုပ်တွေ များနေလား

စာရင်းတွေ၊ အော်ဒါတွေ တစ်ယောက်တည်း လုပ်နေရရင် အချိန် မလောက်ပါဘူး။ App က ကူညီပေးပါမယ်။

${block('motion', 'man typing')}

## ဘာကြောင့် ရွေးသင့်လဲ

မြန်ဆန်ပြီး လုံခြုံပါတယ်။ အသုံးပြုရတာလည်း လွယ်ကူပါတယ်။

${block('features', ':bolt: မြန်ဆန်: ၅ မိနစ်နဲ့ ပြီး', ':shield: လုံခြုံ: Data ကို ကာကွယ်', ':heart: လွယ်ကူ: သင်စရာ မလို')}

## ကိုယ်နဲ့ ကိုက်တာ ရွေးပါ

လုပ်ငန်းငယ်အတွက် Basic၊ အဖွဲ့နဲ့ လုပ်ရင် Pro ကို ရွေးပါ။

${block('pricing', 'Basic: $10', '- User 1', '- Email support', ':star: Pro: $25', '- User 10', '- 24/7 support', '- Reports')}

## ဒီလပဲ ရမယ့် စျေး

Code ကို ထည့်ပြီး လျှော့စျေးနဲ့ ဝယ်ယူနိုင်ပါတယ်။

${block('offer', 'title: Pro ကို **အထူးစျေး** နဲ့', 'was: $25', 'now: $20', 'code: SAVE20', 'until: ဒီလကုန်အထိ')}

## အခုပဲ စတင်ပါ

${block('cta', 'title: အခုပဲ **စာရင်းသွင်းပါ**', 'button: Sign up', 'link: example.com')}
`,
  },
];
