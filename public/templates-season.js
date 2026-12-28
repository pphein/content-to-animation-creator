// Templates for festivals, sales and shop news. Prices, dates, places and codes are
// only examples: they are placeholders to write over. Add `photo: name` to a
// product block to show your own picture.
const group = 'Seasons and sales';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const buy = (title, button = 'Order now') => block('cta', `title: ${title}`, `button: ${button}`, 'link: example.com');

export const SEASON_TEMPLATES = [
  {
    name: 'Thingyan sale', group, about: 'A water festival sale with a product, an offer and an end date.', show: 2,
    look: { theme: 'ocean', pattern: 'gradient', style: 'soft', season: 'thingyan' },
    text: `# :droplet: **သင်္ကြန်** အထူးစျေး!

သင်္ကြန်မတိုင်ခင် ဝယ်ထားသင့်တဲ့ ပစ္စည်းတွေ စျေးလျှော့ထားပါတယ်။

## ရေပက်ခံ ထွက်ဖို့ အဆင်သင့်လား

ဖုန်းနဲ့ ပိုက်ဆံအိတ် ရေမစိုအောင် ကာကွယ်ပေးမယ့် အိတ်ပါ။

${block('product', 'name: ရေစိုခံ အိတ်', 'text: သင်္ကြန်အတွက် မရှိမဖြစ်', 'badge: New', '- ရေ လုံးဝ မဝင်', '- အရောင် ၅ မျိုး')}

## သင်္ကြန် အထူးစျေး

ဒီစျေးနဲ့ သင်္ကြန်မတိုင်ခင်အထိပဲ ရပါမယ်။

${block('offer', 'title: ရေစိုခံ **အိတ်**', 'was: 20,000 Ks', 'now: 15,000 Ks', 'until: ၁၂ ဧပြီအထိ')}

## မကုန်ခင် မှာလိုက်ပါ

${buy('သင်္ကြန်မတိုင်ခင် **ရောက်အောင်** ပို့ပေးမယ်')}
`,
  },
  {
    name: 'Thadingyut gifts', group, about: 'Gifts for parents and teachers at the festival of lights.', show: 1,
    look: { theme: 'plum', pattern: 'gradient', style: 'soft', season: 'thadingyut' },
    text: `# :gift: **သီတင်းကျွတ်** ကန်တော့ပွဲ လက်ဆောင်

မိဘ၊ ဆရာတွေကို ကန်တော့ဖို့ လက်ဆောင် ရွေးပြီးပြီလား။

## အသင့် ထုပ်ပိုးပြီးသား

ကန်တော့ဖို့ လိုတာတွေ အကုန် ပါတဲ့ လက်ဆောင်ခြင်းပါ။

${block('product', 'name: ကန်တော့ **လက်ဆောင်ခြင်း**', 'now: 35,000 Ks', '- မုန့်နဲ့ သစ်သီး', '- လှပစွာ ထုပ်ပိုး', '- အိမ်အရောက် ပို့')}

## ဘယ်လို မှာမလဲ

${block('process', ':gift: ရွေးပါ: ခြင်း အရွယ်အစား', ':calendar: ရက်ပြောပါ: ပို့ရမယ့် ရက်', ':truck: ပို့ပေးမယ်: အိမ်အရောက်')}

## ကြိုတင် မှာယူပါ

${buy('သီတင်းကျွတ်မှာ **ကျေးဇူးဆပ်** ကြရအောင်')}
`,
  },
  {
    name: 'Christmas sale', group, about: 'Snow, lights and a gift offer.', show: 1,
    look: { theme: 'forest', pattern: 'plain', style: 'soft', season: 'christmas' },
    text: `# :gift: **Christmas Sale** စပါပြီ!

ချစ်ရသူတွေအတွက် လက်ဆောင် ရွေးဖို့ အချိန်ကောင်းပါပဲ။

## Christmas အထူးစျေး

${block('offer', 'title: လက်ဆောင် **အားလုံး**', 'was: 50,000 Ks', 'now: 40,000 Ks', 'code: XMAS20', 'until: ၂၅ ဒီဇင်ဘာအထိ')}

## ဘာတွေ ရမလဲ

${block('features', ':gift: လက်ဆောင်ထုပ်: အခမဲ့ ထုပ်ပေး', ':truck: ပို့ခ: အခမဲ့', ':heart: ကတ်ပြား: စာ ရေးပေး')}

## အခုပဲ မှာလိုက်ပါ

${buy('**Merry Christmas!**')}
`,
  },
  {
    name: 'New Year greeting', group, about: 'Thank your customers and show the plan for next year.', show: 1,
    look: { theme: 'night', pattern: 'gradient', style: 'clean', season: 'newyear' },
    text: `# :sparkles: **Happy New Year!**

တစ်နှစ်လုံး အားပေးခဲ့တဲ့ customer တွေ အားလုံးကို ကျေးဇူးတင်ပါတယ်။

## ဒီနှစ် အတူတူ ရောက်ခဲ့တဲ့ နေရာ

${block('stats', ':users: Customers: 5,000+', ':package: Orders: 12,000', ':star: Rating: 4.8')}

## နှစ်သစ်မှာ လာမယ့် အရာတွေ

${block('timeline', 'January: App အသစ်', 'March: ဆိုင်ခွဲသစ်', 'June: ပစ္စည်းသစ်များ')}

---

> နှစ်သစ်မှာ **ကျန်းမာ ချမ်းသာ** ကြပါစေ
`,
  },
  {
    name: "Valentine's gifts", group, about: 'Hearts, a gift set and a countdown to order.', show: 1,
    look: { theme: 'rose', pattern: 'plain', style: 'soft', season: 'valentine' },
    text: `# :heart: **Valentine's Day** လက်ဆောင်

ချစ်သူကို ဘာပေးရမလဲ စဉ်းစားနေတုန်းလား။

## အမှတ်တရ ဖြစ်စေမယ့် လက်ဆောင်

${block('product', 'name: ပန်းနဲ့ **ချောကလက်**', 'was: 45,000 Ks', 'now: 36,000 Ks', '- လတ်ဆတ်တဲ့ ပန်း', '- ကတ်ပြားမှာ နာမည် ရေးပေး')}

## စောစော မှာထားပါ

${block('motion', 'countdown')}

## ၁၄ ရက်နေ့ မနက် ရောက်မယ်

${buy('ချစ်သူကို **အံ့ဩစေလိုက်ပါ**')}
`,
  },
  {
    name: "Mother's Day", group, about: 'A warm message for mothers and a small gift.', show: 1,
    look: { theme: 'mint', pattern: 'plain', style: 'soft', season: 'flowers' },
    text: `# :heart: **အမေများနေ့** မင်္ဂလာပါ

အမေ့ကို ချစ်တယ်လို့ နောက်ဆုံး ပြောဖြစ်ခဲ့တာ ဘယ်တုန်းကလဲ။

## အမေ့ရဲ့ မေတ္တာ

နေ့တိုင်း ကျွန်တော်တို့အတွက် ပင်ပန်းခံပေးနေတဲ့ အမေပါ။

${block('motion', 'mother cooking')}

## ဒီနေ့တော့ အမေ အနားယူပါစေ

${block('offer', 'title: အမေ့အတွက် **လက်ဆောင်**', 'was: 30,000 Ks', 'now: 24,000 Ks', 'until: အမေများနေ့အထိ')}

---

> အမေ့ကို **ကျေးဇူးတင်စကား** ပြောလိုက်ပါ
`,
  },
  {
    name: 'Back to school', group, about: 'A school set with a price and a checklist.', show: 1,
    look: { theme: 'chalkboard', pattern: 'plain', style: 'clean', season: 'school' },
    text: `# :book: **ကျောင်းဖွင့်ပြီ!**

ကလေးအတွက် ကျောင်းသုံးပစ္စည်းတွေ စုံပြီလား။

## စစ်ကြည့်ပါ

${block('checklist', '- [x] ကျောင်းစိမ်း', '- [x] လွယ်အိတ်', '- [ ] စာအုပ်နဲ့ ခဲတံ', '- [ ] ရေဘူး')}

## အစုံလိုက် ဝယ်ရင် ပိုသက်သာ

${block('product', 'name: ကျောင်းသုံး **အစုံ**', 'was: 40,000 Ks', 'now: 32,000 Ks', '- လွယ်အိတ်', '- စာအုပ် ၁၀ အုပ်', '- ရေဘူး')}

## ကျောင်းမဖွင့်ခင် ဝယ်ထားပါ

${buy('ကလေးအတွက် **အဆင်သင့်** ဖြစ်ပါစေ')}
`,
  },
  {
    name: '11.11 sale', group, about: 'A fast sale video: price first, then the reasons and the end.', show: 0,
    look: { theme: 'crimson', pattern: 'gradient', style: 'bold', season: '11.11', transition: 'zoom' },
    text: `## 11.11 **တစ်ရက်တည်း!**

${block('offer', 'title: စျေးအကျဆုံး **တစ်နေ့**', 'was: 100,000 Ks', 'now: 69,000 Ks', 'code: 1111', 'until: ၁၁ နိုဝင်ဘာ ညသန်းခေါင်အထိ')}

## ဘာတွေ ပိုရမလဲ

${block('features', ':truck: ပို့ခ အခမဲ့', ':gift: လက်ဆောင် ပါ', ':shield: အာမခံ ၁ နှစ်')}

## အချိန် ကုန်တော့မယ်

${block('motion', 'countdown')}

## နောက်မကျစေနဲ့

${buy('**အခုပဲ** ဝယ်လိုက်ပါ', 'Buy now')}
`,
  },
  {
    name: 'Black Friday', group, about: 'One big price, what is included and a countdown.', show: 0,
    look: { theme: 'black', pattern: 'plain', style: 'bold', season: 'blackfriday', transition: 'zoom' },
    text: `## **Black Friday** စပြီ!

${block('offer', 'title: တစ်နှစ်မှ **တစ်ခါ**', 'was: 200,000 Ks', 'now: 120,000 Ks', 'code: BLACK', 'until: သောကြာနေ့ ညအထိ')}

## ဘာတွေ လျှော့ထားလဲ

${block('features', ':shopping-bag: အဝတ်အစား', ':mobile: ဖုန်းနဲ့ ပစ္စည်း', ':home: အိမ်သုံးပစ္စည်း')}

## အချိန် ကုန်တော့မယ်

${block('motion', 'countdown')}

## မကုန်ခင် ဝယ်ပါ

${buy('ပစ္စည်း **အကန့်အသတ်** ရှိတယ်', 'Buy now')}
`,
  },
  {
    name: '12.12 sale', group, about: 'The last big online sale of the year.', show: 0,
    look: { theme: 'blueprint', pattern: 'gradient', style: 'bold', season: '12.12', transition: 'slide' },
    text: `## 12.12 **နှစ်ကုန် Sale**

${block('offer', 'title: ဒီနှစ် **နောက်ဆုံး** အခွင့်အရေး', 'was: 80,000 Ks', 'now: 56,000 Ks', 'code: 1212', 'until: ၁၂ ဒီဇင်ဘာ ညသန်းခေါင်အထိ')}

## ဝယ်နည်း လွယ်လွယ်လေး

${block('process', ':search: ရွေးပါ', ':ticket: Code ထည့်ပါ', ':truck: အိမ်မှာ စောင့်ပါ')}

## အခုပဲ ဝယ်လိုက်ပါ

${buy('**12.12** တစ်ရက်တည်း', 'Buy now')}
`,
  },
  {
    name: 'Tazaungdaing', group, about: 'A greeting for the festival of hot air balloons, with an event.', show: 1,
    look: { theme: 'night', pattern: 'gradient', style: 'soft', season: 'tazaungdaing' },
    text: `# :flame: **တန်ဆောင်တိုင်** ပွဲတော်

မီးပုံးပျံတွေနဲ့ လှပတဲ့ ညလေးတွေ ရောက်လာပါပြီ။

## အတူတူ လာခဲ့ပါ

${block('event', 'title: မီးထွန်း **ပွဲတော်**', 'date: ၁၅ နိုဝင်ဘာ', 'time: 6:00 PM', 'place: ဆိုင်ရှေ့', 'price: Free')}

---

> မီးအလင်းလို **တောက်ပတဲ့** ဘဝ ဖြစ်ပါစေ
`,
  },
  {
    name: 'Shop anniversary', group, about: 'Your story, thanks to customers and a party offer.', show: 1,
    look: { theme: 'blueprint', pattern: 'plain', style: 'soft', season: 'party' },
    text: `# :cake: **၅ နှစ်ပြည့်** ကျေးဇူးတင်ပွဲ

ဒီနေ့ ကျွန်တော်တို့ဆိုင် ၅ နှစ် ပြည့်ပါပြီ။ အားပေးခဲ့သူ အားလုံးကို ကျေးဇူးတင်ပါတယ်။

## ခရီးလမ်း

${block('timeline', 'ပထမနှစ်: ဆိုင်ငယ်လေး', 'တတိယနှစ်: Online စရောင်း', 'ပဉ္စမနှစ်: ဆိုင်ခွဲ ၃ ခု')}

## ကျေးဇူးတင် လက်ဆောင်

${block('offer', 'title: ပစ္စည်း **အားလုံး**', 'was: 50,000 Ks', 'now: 40,000 Ks', 'code: THANKS5', 'until: ဒီအပတ်အထိ')}

## ပျော်ပွဲ လာခဲ့ပါ

${block('event', 'title: ၅ နှစ်ပြည့် **ပွဲ**', 'date: 17 April', 'time: 10:00 AM', 'place: ဆိုင်ချုပ်', 'price: Free')}
`,
  },
  {
    name: 'New shop opening', group, about: 'An announcement with date and place, and an opening offer.', show: 0,
    look: { theme: 'tangerine', pattern: 'gradient', style: 'soft', season: 'party' },
    text: `${block('announce', 'tag: Grand opening', 'title: ဆိုင်ခွဲသစ် **ဖွင့်ပါပြီ!**', 'text: ပထမဆုံး လာသူ ၁၀၀ ကို လက်ဆောင် ပေးမယ်', 'date: ၁၅ မတ်လ', 'time: 9:00 AM', 'place: မန္တလေး၊ ၇၈ လမ်း')}

## ဘာတွေ ရှိမလဲ

${block('features', ':shopping-bag: ပစ္စည်းစုံ: အမျိုး ၅၀၀ ကျော်', ':coffee: ကော်ဖီ: အခမဲ့ တိုက်မယ်', ':gift: ကံစမ်းမဲ: ဆုကြီး ၃ ဆု')}

## လာခဲ့ကြပါ

${buy('မိသားစုနဲ့ **လာခဲ့ပါ**', 'မြေပုံ ကြည့်ရန်')}
`,
  },
  {
    name: 'Holiday notice', group, about: 'Tell customers when the shop is closed and opens again.', show: 0,
    look: { theme: 'sky', pattern: 'plain', style: 'soft' },
    text: `${block('announce', 'tag: အသိပေးချက်', 'title: ဆိုင် **ခေတ္တ ပိတ်ပါမယ်**', 'text: Online အော်ဒါတွေ တင်ထားနိုင်ပါတယ်', 'date: ၁၃ ကနေ ၁၇ ဧပြီ')}

## ဒီရက်တွေကို မှတ်ထားပါ

${block('timeline', '၁၂ ဧပြီ: နောက်ဆုံး ပို့မယ့်ရက်', '၁၃ ကနေ ၁၇ ဧပြီ: ဆိုင်ပိတ်', '၁၈ ဧပြီ: ပြန်ဖွင့်')}

---

> နားလည်ပေးတဲ့အတွက် **ကျေးဇူးတင်ပါတယ်**
`,
  },
];
