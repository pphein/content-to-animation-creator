// Templates that look written by hand. Everything in them is only an example to
// write over.
const group = 'Handwriting';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const make = (name, about, look, show, ...scenes) => ({ name, group, about, show, look: { style: 'handwritten', ...look }, text: `${scenes.map((s, i) => (i && !s.startsWith('#') ? `---\n\n${s}` : s)).join('\n\n')}\n` }); // a line starts a scene that has no heading

export const HAND_TEMPLATES = [
  make('Handwritten note', 'A page from your notebook, written while people watch.', { theme: 'paper', pattern: 'notebook' }, 0,
    '# Dear me, **ဒီနေ့ အတွက်**',
    '## မေ့မသွားဖို့\n\n- မနေ့ကထက် **နည်းနည်း** တိုးတက်ရင် ရပြီ\n- သူများနဲ့ မနှိုင်းနဲ့\n- နားချိန်လည်း လိုတယ်',
    '> နှေးနှေးသွားလည်း **ရောက်တာပဲ**',
    block('follow', 'title: နောက်စာမျက်နှာ **ဖတ်မလား?**', 'name: My Page', 'button: Follow', 'icons: like, send, save')),
  make('Chalkboard lesson', 'A teacher writes on the board.', { theme: 'chalkboard', pattern: 'plain' }, 1,
    '# ဒီနေ့ သင်ခန်းစာ: **Percent**',
    '## 20% off ဆိုတာ\n\n1. စျေးကို **0.2** နဲ့ မြှောက်\n2. ရတာကို မူလစျေးက **နုတ်**\n3. ဒါ ပေးရမယ့် စျေး',
    '## ဥပမာ\n\n- 30,000 x 0.2 = **6,000**\n- 30,000 - 6,000 = **24,000**',
    block('quiz', 'question: 10,000 Ks ကို 30% လျှော့ရင်?', '- 3,000 Ks', '- [x] 7,000 Ks', '- 9,700 Ks', 'time: 4')),
  make('Recipe card', 'What you need and what to do.', { theme: 'rose', pattern: 'notebook' }, 1,
    '# :soup: **Lemon tea** လုပ်နည်း',
    '## လိုအပ်တာ\n\n- လက်ဖက်ခြောက် 1 spoon\n- ရေနွေး 1 cup\n- သံပရာသီး တစ်ခြမ်း\n- ပျားရည်',
    '## လုပ်နည်း\n\n1. ရေနွေးထဲ လက်ဖက်ခြောက် ထည့်\n2. **3 minutes** စောင့်\n3. သံပရာရည် ညှစ်ထည့်\n4. ပျားရည် ရောမွှေ',
    '> ပူပူလေး **သောက်လိုက်ပါ**'),
  make('Thank-you letter', 'A personal letter to your customers.', { theme: 'sky', pattern: 'notebook' }, 0,
    '# Thank you! **ကျေးဇူးပါ**',
    'မင်္ဂလာပါ။ ဒီစာလေးကို ကိုယ်တိုင် ရေးလိုက်တာပါ။\n\nအားပေးခဲ့တဲ့ customer တိုင်းကို **ကျေးဇူးတင်ပါတယ်**။',
    '> See you soon, **My Shop**'),
  make('Plan of the day', 'A to-do list that is ticked one by one.', { theme: 'mint', pattern: 'notebook' }, 1,
    '# Monday **to-do list**',
    `## ဒီနေ့ လုပ်မယ်\n\n${block('checklist', '- Page မှာ ပုံ ၃ ပုံ တင်', '- အော်ဒါ ၅ ခု ထုပ်', '- Comment တွေ ဖြေ', '- စာရင်း ချုပ်')}`,
    '> တစ်ခုပြီး **တစ်ခု**',
    block('poll', 'question: မင်း အရင် ဘာလုပ်လဲ?', '- လွယ်တာ', '- ခက်တာ', 'note: Comment မှာ ပြောပြပါ')),
];
