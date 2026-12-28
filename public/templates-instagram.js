// Templates for popular kinds of Instagram posts. Everything in them is only an
// example to write over.
const group = 'Instagram trends';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const make = (name, about, look, show, ...scenes) => ({ name, group, about, show, look, text: `${scenes.join('\n\n---\n\n')}\n` });

export const INSTAGRAM_TEMPLATES = [
  make('Year recap', 'One moment from each month. Click inside the recap, then Picture, to add photos.', { theme: 'night', pattern: 'gradient', style: 'soft' }, 1,
    block('hook', 'ဒီနှစ် ဘာမှ', 'မလုပ်ဖြစ်ဘူး **ထင်နေတာ...**'),
    block('recap', 'title: ငါတို့ရဲ့ **တစ်နှစ်တာ**', 'January: Page စဖွင့်', 'March: ပထမဆုံး အော်ဒါ', 'June: အဖွဲ့ဝင် အသစ်', 'August: ပစ္စည်း အသစ်', 'October: ဆိုင်ခန်း ပြောင်း', 'December: **ကျေးဇူးတင်ပါတယ်!**'),
    block('follow', 'title: နောက်နှစ်လည်း **အတူတူနော်**', 'name: My Page', 'button: Follow', 'icons: like, comment, send')),
  make('Photo dump', 'Your own photos fall on a pile. Add them with Picture.', { theme: 'paper', pattern: 'plain', style: 'soft' }, 1,
    block('hook', 'ဒီလရဲ့', '**အမှတ်တရများ**'),
    block('picture polaroid', 'photo1: မနက်ခင်း', 'photo2: သူငယ်ချင်းများ', 'photo3: ခရီး', 'photo4: အိမ်အပြန်'),
    block('follow', 'title: ဘယ်ပုံ **အကြိုက်ဆုံးလဲ?**', 'name: My Page', 'button: Follow')),
  make('Tips to save', 'Short tips. Also good as a swipe post.', { theme: 'lemon', pattern: 'plain', style: 'bold' }, 0,
    block('hook', 'ဖုန်းနဲ့ ဓာတ်ပုံ', '**လှလှ ရိုက်နည်း**'),
    `## 1. အလင်းကို ရှာပါ\n\n${block('motion', 'sun: ပြတင်းပေါက် အနီး')}`,
    `## 2. Lens ကို သုတ်ပါ\n\n${block('motion', 'phone: ရိုက်ခါနီးတိုင်း')}`,
    `## 3. နောက်ခံ ရှင်းပါ\n\n${block('motion', 'camera: ပစ္စည်း နည်းနည်းပဲ')}`,
    block('follow', 'title: နောက်မှ ကြည့်ဖို့ **Save ထားပါ**', 'name: My Page', 'button: Save', 'icons: like, send, save')),
  make('Ask me anything', 'Questions from followers and your answers.', { theme: 'plum', pattern: 'gradient', style: 'soft' }, 1,
    block('hook', 'မေးထားတာတွေ', '**ဖြေမယ်!**'),
    block('ask', 'title: ဘာမေးချင်လဲ?', 'question: ဘယ်လို စခဲ့တာလဲ?', 'answer: ဖုန်း **တစ်လုံးတည်းနဲ့ပါ**'),
    block('ask', 'title: ဘာမေးချင်လဲ?', 'question: အခက်ဆုံးက ဘာလဲ?', 'answer: **ပုံမှန် တင်ဖို့ပါ**'),
    block('follow', 'title: မင်းရော **ဘာမေးချင်လဲ?**', 'name: My Page', 'button: Follow', 'icons: like, comment, send')),
  make('In and out', 'What you keep and what you leave behind.', { theme: 'rose', pattern: 'plain', style: 'soft' }, 1,
    block('hook', 'နှစ်သစ်မှာ', '**ဘာယူ ဘာထား?**'),
    block('compare', ':check: In:', '- စောစော အိပ်', '- စာရင်း မှတ်', '- လမ်းလျှောက်', ':x: Out:', '- ည နက်တဲ့အထိ ဖုန်း', '- မလိုဘဲ ဝယ်', '- နောက်မှ လုပ်မယ်'),
    block('poll', 'question: မင်းက ဘာကို **ထားခဲ့မလဲ?**', '- ဖုန်း', '- အကြွေး', 'note: Comment မှာ ပြောပြပါ')),
  make('Rate it', 'Show something and let people rate it.', { theme: 'tangerine', pattern: 'plain', style: 'soft' }, 2,
    block('hook', 'ဒါ အသစ်!', '**ဘယ်လောက် ကြိုက်လဲ?**'),
    block('product', 'name: လက်လုပ် အိတ်', 'now: 30,000 Ks', '- ပေါ့ပါး', '- အရောင် ၅ မျိုး'),
    block('slider', 'question: ဘယ်လောက် **ကြိုက်လဲ?**', 'icon: heart', 'value: 90', 'note: Comment မှာ 1 ကနေ 10 အထိ ပေးပါ'),
    block('follow', 'title: သူငယ်ချင်းကို **ပို့ပေးပါ**', 'name: My Page', 'button: Send', 'icons: like, send, save')),
];
