// Templates for starting a trend of your own. Everything in them is only an
// example to write over.
const group = 'Start your own trend';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const make = (name, about, look, show, ...scenes) => ({ name, group, about, show, look, text: `${scenes.join('\n\n---\n\n')}\n` });

export const START_TEMPLATES = [
  make('Challenge', 'Simple rules that people can copy, with your hashtag.', { theme: 'tangerine', pattern: 'plain', style: 'bold', loop: true }, 1,
    block('hook', '၇ ရက်ပဲ', '**လုပ်ကြည့်ရဲလား?**'),
    block('challenge', 'title: **၇ ရက်** စာဖတ် Challenge', '- တစ်နေ့ ၁၀ မျက်နှာ ဖတ်', '- စာအုပ်ကို ဓာတ်ပုံ ရိုက်', '- သူငယ်ချင်း ၃ ယောက် tag', 'tag: #ChitSarPhat7', 'note: ဒီနေ့ပဲ စလိုက်ပါ'),
    block('follow', 'title: မင်းရဲ့ Video ကို **စောင့်နေမယ်**', 'name: My Page', 'button: Follow', 'icons: like, comment, share')),
  make('30 days series, 3 openings', 'Day 1 of a series, with three openings to test.', { theme: 'night', pattern: 'gradient', style: 'soft', series: { label: 'Day', n: 1, of: 30 } }, 1,
    block('hook', 'ရက် ၃၀', '**ဆက်တိုက် လုပ်မယ်**', 'or:', 'ဒါကို ဘယ်သူမှ', '**မယုံကြဘူး**', 'or:', 'တစ်နေ့ ၁၀ မိနစ်နဲ့', '**ဘာပြောင်းမလဲ?**'),
    `## ဒီနေ့ လုပ်ခဲ့တာ\n\n${block('checklist', '- မနက် စောစော ထ', '- မိနစ် ၁၀ လမ်းလျှောက်', '- ရေ များများ သောက်')}`,
    block('follow', 'title: မနက်ဖြန် **ဆက်ကြည့်ပါ**', 'name: My Page', 'button: Follow')),
  make('Fill in the blank', 'A sentence that people finish in the comments.', { theme: 'lemon', pattern: 'plain', style: 'soft' }, 1,
    block('hook', 'ဒါကို', '**ဖြည့်ကြည့်ပါ**'),
    block('blank', 'text: လစာထုတ်ရက်မှာ ပထမဆုံး ____ ဝယ်တယ်', 'answer: မုန့်'),
    block('blank', 'text: ငါ့ဖုန်းထဲမှာ ____ အများဆုံး ရှိတယ်', 'note: Comment မှာ ဖြည့်ပေးပါ'),
    block('follow', 'title: အရယ်ရဆုံး အဖြေကို **ဖတ်ပြမယ်**', 'name: My Page', 'button: Follow')),
  make('Spin the wheel', 'A wheel chooses what you do today.', { theme: 'plum', pattern: 'gradient', style: 'soft' }, 1,
    block('hook', 'ဒီနေ့ ဘာစားမလဲ?', '**ဘီးက ဆုံးဖြတ်မယ်**'),
    block('spin', 'question: ဘာစားမလဲ?', 'wait: 3', '- မုန့်ဟင်းခါး', '- [x] ရှမ်းခေါက်ဆွဲ', '- လက်ဖက်သုပ်', '- ထမင်းကြော်', '- ဒံပေါက်', '- မုန့်တီ'),
    block('poll', 'question: မင်းဆို ဘာ **ရွေးမလဲ?**', '- မုန့်ဟင်းခါး', '- ဒံပေါက်', 'note: Comment မှာ ပြောပြပါ')),
  make('Tier list', 'Put things in order, and let people disagree.', { theme: 'black', pattern: 'plain', style: 'soft' }, 1,
    block('hook', 'မုန့်တွေကို', '**အဆင့်သတ်မှတ်မယ်**'),
    `## မနက်စာ **Tier list**\n\n${block('tier', 'S: မုန့်ဟင်းခါး', 'A: ရှမ်းခေါက်ဆွဲ, အီကြာကွေး', 'B: ထမင်းကြော်', 'C: ပေါင်မုန့်')}`,
    block('follow', 'title: သဘောမတူရင် **Comment ရေးပါ**', 'name: My Page', 'button: Follow')),
];
