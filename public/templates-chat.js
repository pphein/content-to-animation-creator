// Chats that look like well-known apps. The people and messages are only examples.
const group = 'Phone chats';
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const make = (name, about, look, show, ...scenes) => ({ name, group, about, show, look: { pattern: 'gradient', style: 'soft', ...look }, text: `${scenes.join('\n\n---\n\n')}\n` });

export const CHAT_TEMPLATES = [
  make('Messenger order', 'A customer orders in Facebook Messenger.', { theme: 'sky' }, 1,
    block('hook', 'Page မှာ', '**ဘယ်လို မှာမလဲ?**'),
    block('chat messenger', 'title: Customer', 'time: 9:41 AM', 'Customer: photo: :shopping-cart:', 'Customer: ဒီအိတ်လေး ရှိသေးလား?', 'Me: ရှိပါသေးတယ်ရှင့်', 'Customer: ဘယ်လောက်လဲ?', 'Me: 30,000 Ks ပါ', 'Me: ပို့ခ **အခမဲ့** နော်', 'Customer: ယူမယ်! | :heart:', 'Me: ကျေးဇူးပါ'),
    block('follow', 'title: မှာချင်ရင် **Message ပို့ပါ**', 'name: My Page', 'button: Message')),
  make('Viber customer service', 'A question about delivery, answered in Viber.', { theme: 'plum' }, 1,
    block('hook', 'ပစ္စည်း', '**ဘယ်ရောက်နေပြီလဲ?**'),
    block('chat viber', 'title: Online Shop', 'time: 10:15', 'Me: အော်ဒါ ဘယ်တော့ ရမလဲ?', 'Shop: စစ်ပေးပါမယ်ရှင့်', 'Shop: မနက်ဖြန် **မနက် ၁၀ နာရီ** ရောက်ပါမယ်', 'Me: ကျေးဇူးပါ | :thumb-up:'),
    block('cta', 'title: မေးစရာ ရှိရင် **Viber မှာ မေးပါ**', 'button: Message us')),
  make('WhatsApp appointment', 'Book a time in a few messages.', { theme: 'mint' }, 1,
    block('hook', 'ရက်ချိန်း ယူတာ', '**၃၀ စက္ကန့်ပဲ**'),
    block('chat whatsapp', 'title: Beauty Salon', 'time: 2:30 PM', 'Me: Hello! Saturday အားလား?', 'Salon: ၁၁ နာရီနဲ့ ၃ နာရီ အားပါတယ်', 'Me: ၃ နာရီ ယူမယ်', 'Salon: **Booked!** တွေ့မယ်နော် | :heart:'),
    block('cta', 'title: ဒီနေ့ပဲ **ရက်ချိန်း ယူပါ**', 'button: Book now')),
  make('SMS warning', 'Teach people to notice a false message.', { theme: 'crimson' }, 1,
    block('hook', 'ဒီလို SMS ရရင်', '**မနှိပ်ပါနဲ့!**'),
    block('chat sms', 'title: Unknown number', 'time: 8:05', 'Unknown: ဆုကြီး ပေါက်ပါတယ်!', 'Unknown: Link ကို နှိပ်ပြီး **PIN** ထည့်ပါ', 'Me: မထည့်ပါဘူး'),
    `## ဘာလုပ်သင့်လဲ\n\n${block('checklist', '- Link ကို မနှိပ်နဲ့', '- PIN ကို ဘယ်သူ့မှ မပေးနဲ့', '- နံပါတ်ကို block လုပ်')}`),
  make('Group chat story', 'Friends make a plan in a Telegram group.', { theme: 'ocean' }, 0,
    block('chat telegram', 'title: Friends', 'status: 3 members', 'time: 18:20', 'Aung: ဒီနေ့ ဘာစားမလဲ?', 'Su: မုန့်ဟင်းခါး!', 'Aung: ရှမ်းခေါက်ဆွဲ ကောင်းတယ်', 'Me: နှစ်ခုလုံး **စားမယ်** | :heart:'),
    block('poll', 'question: မင်းဆို ဘာရွေးမလဲ?', '- မုန့်ဟင်းခါး', '- ရှမ်းခေါက်ဆွဲ', 'note: Comment မှာ ပြောပြပါ')),
  make('Instagram DM, dark', 'Answer a follower who asks for the price.', { theme: 'black' }, 1,
    block('hook', '"Price?"', '**ဒီလို ဖြေကြည့်ပါ**'),
    block('chat instagram dark', 'title: Follower', 'Follower: Price?', 'Me: Hi! 25,000 Ks ပါ', 'Me: ဘယ်အရောင် ကြိုက်လဲ?', 'Follower: အနက်ရောင် :heart:', 'Me: ချန်ထားပေးမယ်နော်'),
    block('ask', 'question: စျေးမေးရင် **ဘယ်လို ဖြေလဲ?**')),
];
