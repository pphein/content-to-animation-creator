// The English part of the format guide, for teaching English to people who speak
// Burmese. Same shape as software.js.
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const card = (title, note, text) => ({ title, note, text });

// The blocks that are made for lessons.
export const LESSON_BLOCKS = [
  card('A new word', 'word: the word, how it sounds, what it means and an example. An English voice reads the English and your voice reads the rest. note: is the example in Burmese. icon: is a small picture.', block('word', 'word: Curious', 'say: /ˈkjʊəriəs/', 'type: adjective', 'meaning: သိချင်စိတ်ပြင်းထန်တဲ့', 'example: She is **curious** about space.', 'note: သူမက အာကာသအကြောင်း သိချင်နေတယ်', 'icon: idea')),
  card('Listen and repeat', 'phrases: English, a colon, then Burmese, one on each line. repeat: is the silence after each phrase, so that people can say it. It goes from 1 to 10 seconds.', `## လိုက်ဆိုကြည့်ပါ\n\n${block('phrases', 'How are you?: နေကောင်းလား?', 'Nice to meet you.: တွေ့ရတာ ဝမ်းသာပါတယ်', 'See you tomorrow!: မနက်ဖြန် တွေ့မယ်!', 'repeat: 2')}`),
  card('A mistake and the right way', 'mistake: the wrong sentence gets a line through it, then the right one comes, then why.', block('mistake', 'wrong: I am agree.', 'right: I **agree**.', 'why: agree က verb ဖြစ်လို့ am မလိုပါဘူး')),
  card('A conversation with English voices', 'dialogue english: the lines in English are read by English voices. Without the word english, your Burmese voices read them.', `## ကော်ဖီဆိုင်မှာ\n\n${block('dialogue english', 'waiter: Hi! What can I get you?', 'girl Su (happy): Can I have a coffee, please?', 'waiter (happy): Sure! Anything else?', 'girl Su: No, thank you.')}`),
];

export const ENGLISH_TOPICS = {
  alphabet: {
    name: 'Alphabet and phonics', theme: 'kids', pattern: 'dots', motions: ['blocks', 'pronunciation', 'spelling', 'teacher showing card'], templates: ['ABC for beginners'],
    examples: [
      card('Letters and words', 'One letter on each line.', `## A, B, C\n\n${block('phrases', 'A is for apple.: ပန်းသီး', 'B is for ball.: ဘောလုံး', 'C is for cat.: ကြောင်', 'repeat: 2')}`),
      card('A letter has a name and a sound', 'Two sides, point by point.', `## နာမည်နဲ့ အသံ\n\n${block('compare', 'နာမည်:', '- C (see)', '- H (aitch)', 'အသံ:', '- cat ထဲက /k/', '- hat ထဲက /h/')}`),
      card('Vowels', 'A table that people can save.', '## Short vowels\n\n| စာလုံး | အသံ | ဥပမာ |\n|---|---|---|\n| a | /æ/ | {red:cat} |\n| e | /e/ | {blue:bed} |\n| i | /ɪ/ | {green:sit} |\n| o | /ɒ/ | {orange:dog} |\n| u | /ʌ/ | {purple:cup} |'),
    ],
    ideas: ['A ကနေ Z အထိ ၁ မိနစ်နဲ့', 'Vowel ၅ လုံး ဘာလို့ အရေးကြီးလဲ?', 'C ကို ဘယ်တော့ /k/၊ ဘယ်တော့ /s/ ဖတ်လဲ?', 'Silent letter: know, write, hour', 'စာလုံးကြီး ဘယ်တော့ သုံးလဲ?'],
  },
  vocabulary: {
    name: 'Vocabulary', theme: 'vocabulary', pattern: 'dots', motions: ['vocabulary', 'flashcard', 'opposites', 'girl reading'], templates: ['Word of the day'],
    examples: [
      card('Word of the day', 'One word in each video, every day.', block('word', 'word: Reliable', 'say: /rɪˈlaɪəbəl/', 'type: adjective', 'meaning: ယုံကြည်အားကိုးရတဲ့', 'example: He is a **reliable** friend.', 'note: သူက အားကိုးရတဲ့ သူငယ်ချင်းပါ')),
      card('Say it better', 'Stronger words for simple ones.', '## Very မသုံးဘဲ ပြောမယ်\n\n| Very နဲ့ | ပိုကောင်းတာ |\n|---|---|\n| very big | {green:huge} |\n| very tired | {green:exhausted} |\n| very happy | {green:delighted} |\n| very cold | {green:freezing} |'),
      card('Words around one topic', 'Icons help people to remember.', '## Kitchen ထဲက စကားလုံး\n\n- :fire: **stove**: မီးဖို\n- :fridge: **fridge**: ရေခဲသေတ္တာ\n- :coffee: **cup**: ခွက်'),
      card('A vocabulary quiz', 'A question with a timer.', block('quiz', 'question: “Exhausted” ဆိုတာ ဘာလဲ?', '- ဗိုက်ဆာတယ်', '- [x] အရမ်းပင်ပန်းတယ်', '- ပျော်တယ်', 'time: 4', 'answer: I am exhausted. = အရမ်းပင်ပန်းနေပြီ')),
    ],
    ideas: ['တစ်နေ့ ၅ လုံး ဘယ်လို မှတ်မလဲ?', 'Good အစား သုံးလို့ရတဲ့ စကားလုံး ၅ လုံး', 'အိမ်ထဲက ပစ္စည်းတွေကို English လို', 'Look, see, watch ဘာကွာလဲ?', 'Prefix: un-, re-, dis-', 'အရောင်တွေကို English လို'],
  },
  grammar: {
    name: 'Grammar basics', theme: 'english', pattern: 'grid', motions: ['sentence', 'plural', 'correction', 'teacher presenting'], templates: ['How an English sentence is built'],
    examples: [
      card('Word order', 'Burmese puts the verb last. English does not.', `## စကားလုံး အစီအစဉ်\n\n${block('compare', 'မြန်မာ:', '- ငါ + ထမင်း + စား', '- Verb က နောက်ဆုံး', 'English:', '- I + eat + rice', '- Verb က အလယ်')}`),
      card('am, is, are', 'Which one goes with whom.', '## am / is / are\n\n| ဘယ်သူ | be verb |\n|---|---|\n| I | {red:am} |\n| he, she, it | {blue:is} |\n| you, we, they | {green:are} |'),
      card('A question', 'The words change places.', `## မေးခွန်း လုပ်ပုံ\n\n${block('process', 'Sentence: You are happy.', 'Move: are ကို ရှေ့ပို့', 'Question: Are you happy?')}`),
      card('A grammar quiz', 'A question with a timer.', block('quiz', 'question: She ___ to school every day.', '- go', '- [x] goes', '- going', 'time: 4', 'answer: he, she, it ဆိုရင် verb မှာ s သို့မဟုတ် es ထည့်ပါ')),
    ],
    ideas: ['Verb မှာ s ဘယ်တော့ ထည့်လဲ?', 'Do နဲ့ Does', 'Much နဲ့ Many ဘာကွာလဲ?', 'This, that, these, those', 'Can, should, must ဘယ်လို သုံးလဲ?', 'Child → children: ပုံမှန်မဟုတ်တဲ့ plural'],
  },
  tenses: {
    name: 'Tenses', theme: 'english', pattern: 'lines', motions: ['tenses', 'clock', 'sunrise', 'student writing'], templates: ['Past, present and future'],
    examples: [
      card('One verb, three times', 'A timeline from yesterday to tomorrow.', `## eat ကို အချိန် ၃ မျိုးနဲ့\n\n${block('timeline', 'Yesterday: I ate rice.', 'Every day: I eat rice.', 'Tomorrow: I will eat rice.')}`),
      card('Every day or right now', 'Present simple and present continuous.', `## ဘယ်ဟာ သုံးမလဲ\n\n${block('compare', 'အမြဲလုပ်:', '- I work here.', '- every day, usually', 'အခုလုပ်နေ:', '- I am working.', '- now, at the moment')}`),
      card('Irregular verbs', 'They have to be learned by heart.', '## အလွတ်မှတ်ရမယ့် verb များ\n\n| Now | Past | have + |\n|---|---|---|\n| go | went | {green:gone} |\n| see | saw | {green:seen} |\n| eat | ate | {green:eaten} |\n| write | wrote | {green:written} |'),
      card('did + verb', 'A mistake that nearly everyone makes.', block('mistake', "wrong: I didn't went there.", "right: I didn't **go** there.", 'why: did ပါပြီးရင် verb ကို ပုံမှန်အတိုင်း သုံးပါ')),
    ],
    ideas: ['Tense ၁၂ မျိုး မလိုပါဘူး၊ ဒီ ၄ မျိုး အရင်', 'Will နဲ့ Going to ဘာကွာလဲ?', 'I have eaten နဲ့ I ate', 'Since နဲ့ For', 'Used to ဆိုတာ ဘာလဲ?'],
  },
  small: {
    name: 'Articles and prepositions', theme: 'paper', pattern: 'notebook', motions: ['prepositions', 'correction', 'opposites', 'girl raising hand'], templates: ['In, on or at?'],
    examples: [
      card('in, on, at for time', 'From long to short.', '## အချိန်အတွက် in / on / at\n\n| Word | ဘယ်တော့ | ဥပမာ |\n|---|---|---|\n| in | {blue:လ၊ နှစ်} | in May |\n| on | {green:ရက်} | on Monday |\n| at | {red:နာရီ} | at 7 o’clock |'),
      card('a or an', 'It is about the sound, not the letter.', `## a လား an လား\n\n${block('compare', 'a:', '- a book', '- a university', 'an:', '- an apple', '- an hour')}`),
      card('A preposition too many', 'A common mistake.', block('mistake', 'wrong: We discussed about the plan.', 'right: We **discussed the plan**.', 'why: discuss ရဲ့ နောက်မှာ about မလိုပါဘူး')),
      card('Fill in the empty place', 'People answer in the comments.', block('blank', 'text: I am good ____ English.', 'answer: at')),
    ],
    ideas: ['a, an, the ကို ၁ မိနစ်နဲ့', 'In the morning ဒါပေမယ့် at night?', 'Married with လား married to လား?', 'Good at, afraid of, interested in', 'The မလိုတဲ့ နေရာများ'],
  },
  pronunciation: {
    name: 'Pronunciation', theme: 'speaking', pattern: 'gradient', motions: ['pronunciation', 'stress', 'microphone', 'student repeating words'], templates: ['Ship or sheep?', 'Words that people say wrong'],
    examples: [
      card('Two sounds that are close', 'Say both, one after the other.', `## ship နဲ့ sheep\n\n${block('compare', '/ɪ/ တို:', '- ship: သင်္ဘော', '- live: နေထိုင်', '/iː/ ရှည်:', '- sheep: သိုး', '- leave: ထွက်ခွာ')}`),
      card('The th sound', 'The tongue is between the teeth.', block('word', 'word: Three', 'say: /θriː/', 'type: number', 'meaning: သုံး', 'example: I have **three** tickets.', 'note: လျှာကို သွားကြားထားပြီး လေမှုတ်ပါ။ tree /triː/ မဟုတ်ပါဘူး')),
      card('Silent letters', 'Letters that nobody says.', '## မဖတ်ရတဲ့ စာလုံးများ\n\n- {red:k}now: /nəʊ/\n- ca{red:l}m: /kɑːm/\n- lis{red:t}en: /ˈlɪsən/\n- clim{red:b}: /klaɪm/'),
      card('The strong part moves', 'Stress can change in the same family.', '## Stress ပြောင်းသွားတယ်\n\n| Word | အသံ |\n|---|---|\n| **pho**tograph | /ˈfəʊtəɡrɑːf/ |\n| pho**to**grapher | /fəˈtɒɡrəfə/ |\n| photo**gra**phic | /ˌfəʊtəˈɡræfɪk/ |'),
    ],
    ideas: ['th ကို မှန်အောင် ပြောနည်း', '-ed ကို /t/, /d/, /ɪd/ ဖတ်ပုံ', 'V နဲ့ W ဘာကွာလဲ?', 'နောက်ဆုံးအသံ ဖျောက်မပစ်ပါနဲ့: like, live', 'Tongue twister စိန်ခေါ်မှု', 'US နဲ့ UK အသံ ကွာပုံ'],
  },
  speaking: {
    name: 'Everyday speaking', theme: 'speaking', pattern: 'dots', motions: ['conversation', 'student repeating words', 'girl calling', 'friends'], templates: ['Greetings: listen and repeat', 'At a coffee shop'],
    examples: [
      card('Not only “I am fine”', 'Answers that people really use.', `## How are you? လို့ မေးရင်\n\n${block('phrases', "I'm doing great!: အရမ်းကောင်းတယ်!", "Not bad, thanks.: မဆိုးပါဘူး", "A little tired today.: ဒီနေ့ နည်းနည်းပင်ပန်းတယ်", 'repeat: 2')}`),
      card('Ask politely', 'From direct to polite.', '## ယဉ်ယဉ်ကျေးကျေး တောင်းဆိုမယ်\n\n| ပုံစံ | ဘယ်လိုလဲ |\n|---|---|\n| Give me water. | {red:ရိုင်းတယ်} |\n| Can I have some water? | {orange:ရတယ်} |\n| Could I have some water, please? | {green:ယဉ်ကျေးတယ်} |'),
      card('Two friends meet', 'With actions and English voices.', `## လမ်းမှာ တွေ့ကြတယ်\n\n${block('dialogue english', 'boy Aung (happy): Hey Su! Long time no see!', 'girl Su (happy): Hi Aung! How have you been?', 'boy Aung: Pretty good. Are you free this weekend?', 'girl Su: Yes! Let’s get lunch.')}`),
      card('When you do not understand', 'Phrases that save a conversation.', `## နားမလည်ရင် ဒီလို ပြောပါ\n\n${block('phrases', 'Sorry, could you say that again?: ပြန်ပြောပေးလို့ရမလား?', 'Could you speak more slowly?: ဖြည်းဖြည်း ပြောပေးပါ', 'What does that mean?: ဘာအဓိပ္ပာယ်လဲ?')}`),
    ],
    ideas: ['ကိုယ့်ကိုယ်ကို ၃၀ စက္ကန့်နဲ့ မိတ်ဆက်မယ်', 'Thank you အစား ပြောလို့ရတာ ၅ ခု', 'ဖုန်းပြောတဲ့အခါ သုံးတဲ့ English', 'Small talk ဘယ်လို စမလဲ?', 'မှားမှာ ကြောက်လို့ မပြောရဲဘူးလား?'],
  },
  idioms: {
    name: 'Idioms and phrasal verbs', theme: 'tangerine', pattern: 'gradient', motions: ['cake', 'rain', 'idea', 'conversation'], templates: ['Idiom: a piece of cake'],
    examples: [
      card('An idiom', 'The words say one thing and mean another.', block('word', 'word: Piece of cake', 'type: idiom', 'meaning: အရမ်းလွယ်တယ်', 'example: The test was a **piece of cake**!', 'note: စာမေးပွဲက လွယ်လွယ်လေးပါ', 'icon: cake')),
      card('Real and hidden meaning', 'Two sides, point by point.', `## Break a leg!\n\n${block('compare', 'စာလုံးအတိုင်း:', '- ခြေထောက် ကျိုးပါစေ', 'တကယ့်အဓိပ္ပာယ်:', '- ကံကောင်းပါစေ', '- စင်ပေါ်မတက်ခင် ပြောတာ')}`),
      card('One verb, many meanings', 'A phrasal verb changes with its small word.', `## Get နဲ့ phrasal verb များ\n\n${block('phrases', 'Get up: အိပ်ရာထ', 'Get on: ကားပေါ်တက်', 'Get over: ကျော်လွှား', 'Get along: အဆင်ပြေ')}`),
    ],
    ideas: ['Under the weather ဆိုတာ ဘာလဲ?', 'Give up, give in, give away', 'ရာသီဥတုနဲ့ ဆိုင်တဲ့ idiom ၅ ခု', 'Idiom ကို ပုံနဲ့ ခန့်မှန်းကြည့်ပါ', 'Native speaker တွေ နေ့တိုင်းသုံးတဲ့ phrase'],
  },
  mistakes: {
    name: 'Common mistakes', theme: 'crimson', pattern: 'plain', motions: ['correction', 'confused', 'teacher whiteboard', 'boy raising hand'], templates: ['3 mistakes Burmese speakers make'],
    examples: [
      card('I am agree', 'agree is a verb.', block('mistake', 'wrong: I am agree with you.', 'right: I **agree** with you.', 'why: agree က verb ဖြစ်လို့ am မလိုပါဘူး')),
      card('He or she', 'Burmese often leaves it out, so it is easy to mix up.', block('mistake', 'wrong: My mother said he is tired.', 'right: My mother said **she** is tired.', 'why: အမျိုးသမီးဆိုရင် she၊ အမျိုးသားဆိုရင် he')),
      card('Open the light', 'Translated word for word.', block('mistake', 'wrong: Open the light, please.', 'right: **Turn on** the light, please.', 'why: မီး၊ TV၊ ပန်ကာ အတွက် turn on သုံးပါ')),
      card('Bored or boring', 'The feeling, or the thing that causes it.', `## bored နဲ့ boring\n\n${block('compare', 'ခံစားရတာ:', '- I am bored.', '- ငါ ပျင်းနေတယ်', 'ဖြစ်စေတာ:', '- It is boring.', '- ပျင်းစရာကောင်းတယ်')}`),
    ],
    ideas: ['Congratulation လား Congratulations လား?', 'Say, tell, speak, talk', 'I very like ဘာလို့ မှားလဲ?', 'Borrow နဲ့ Lend', 'Funny နဲ့ Fun ဘာကွာလဲ?', 'Myanmar လိုတွေးပြီး ပြန်ရင် ဖြစ်တတ်တဲ့အမှား'],
  },
  listening: {
    name: 'Listening', theme: 'night', pattern: 'gradient', motions: ['headphones', 'girl listening', 'student repeating words', 'streak'], templates: ['Listening: what did they say?'],
    examples: [
      card('How it is said quickly', 'What you read and what you hear.', '## မြန်မြန်ပြောရင် ဒီလို ကြားရတယ်\n\n| ရေးတာ | ကြားရတာ |\n|---|---|\n| want to | {green:wanna} |\n| going to | {green:gonna} |\n| let me | {green:lemme} |\n| got to | {green:gotta} |'),
      card('Listen, then answer', 'Put a dialogue in one scene and this quiz in the next.', block('quiz', 'question: What time does the train leave?', '- 7:15', '- [x] 7:50', '- 5:50', 'time: 5', 'answer: seven fifty = 7:50')),
      card('A way to practise', 'The same short clip, four times.', `## တစ်ခုတည်းကို ၄ ခါ နားထောင်ပါ\n\n${block('process', ':ear: Listen: စာမကြည့်ဘဲ', ':book: Read: စာနဲ့တွဲ', ':microphone: Repeat: လိုက်ဆို', ':check: Again: စာမကြည့်ဘဲ ပြန်')}`),
    ],
    ideas: ['English နားမလည်တာ ဘာကြောင့်လဲ?', 'Shadowing ဆိုတာ ဘာလဲ?', 'သီချင်းနဲ့ English လေ့လာနည်း', '15 နဲ့ 50 ခွဲနားထောင်ကြည့်ပါ', 'Podcast ဘယ်လို ရွေးမလဲ?'],
  },
  writing: {
    name: 'Reading and writing', theme: 'paper', pattern: 'notebook', motions: ['student writing', 'girl reading', 'spelling', 'correction'], templates: ['Write a better paragraph'],
    examples: [
      card('A paragraph', 'Three parts, always in this order.', `## Paragraph တစ်ခု ရေးပုံ\n\n${block('process', 'Topic: ဘာအကြောင်းလဲ', 'Details: အကြောင်းပြချက်၊ ဥပမာ', 'End: အနှစ်ချုပ်')}`),
      card('Linking words', 'They hold the sentences together.', '## စာကြောင်း ချိတ်ပေးတဲ့ စကားလုံး\n\n- :plus: ထပ်ဖြည့်: **also, moreover**\n- :refresh: ဆန့်ကျင်: **but, however**\n- :check: ရလဒ်: **so, therefore**'),
      card('there, their, they’re', 'The same sound and three meanings.', '## အသံတူ၊ အဓိပ္ပာယ်ကွာ\n\n| Word | အဓိပ္ပာယ် |\n|---|---|\n| there | {blue:အဲဒီမှာ} |\n| their | {green:သူတို့ရဲ့} |\n| they’re | {orange:they are} |'),
      card('Check before you send', 'Each point gets a tick.', `## မပို့ခင် စစ်ပါ\n\n${block('checklist', '- [x] စာလုံးကြီးနဲ့ စ', '- [x] Verb မှာ s ပါလား', '- [x] Tense တူလား', '- [ ] အသံထွက် ဖတ်ကြည့်')}`),
    ],
    ideas: ['Comma ဘယ်တော့ သုံးလဲ?', 'စာဖတ်ရင် dictionary ခဏခဏ မဖွင့်ပါနဲ့', 'its နဲ့ it’s', 'စာကြောင်းရှည်ကို တိုအောင် ရေးနည်း', 'Diary ကို English လို ရေးမယ်'],
  },
  work: {
    name: 'English for work', theme: 'black', pattern: 'plain', motions: ['interview', 'email', 'meeting', 'handshake'], templates: ['Job interview: tell me about yourself'],
    examples: [
      card('Email phrases', 'Ready to use.', `## Email မှာ သုံးမယ်\n\n${block('phrases', 'I hope you are well.: နေကောင်းမယ်လို့ မျှော်လင့်ပါတယ်', 'Please find the file attached.: File တွဲပို့လိုက်ပါတယ်', 'I look forward to your reply.: ပြန်စာကို မျှော်နေပါတယ်')}`),
      card('Say it more politely', 'In the office the tone is important.', `## ရုံးမှာ ပြောပုံ\n\n${block('compare', 'တိုက်ရိုက်:', '- I want a day off.', '- You are wrong.', 'ယဉ်ကျေး:', '- May I take a day off?', '- I see it differently.')}`),
      card('An interview', 'Question and answer with English voices.', `## Interview\n\n${block('dialogue english', 'boss: Why do you want this job?', 'woman Su: I enjoy solving problems, and I want to grow here.', 'boss (happy): What is your biggest strength?', 'woman Su (happy): I learn quickly.')}`),
      card('look forward to', 'A mistake in many emails.', block('mistake', 'wrong: I look forward to hear from you.', 'right: I look forward to **hearing** from you.', 'why: ဒီ to က preposition ဖြစ်လို့ နောက်မှာ -ing လိုက်ပါတယ်')),
    ],
    ideas: ['CV မှာ သုံးသင့်တဲ့ verb များ', 'Meeting မှာ သဘောမတူရင် ဘယ်လို ပြောမလဲ?', 'Dear Sir လား Hi လား?', 'Interview မေးခွန်း ၅ ခုနဲ့ အဖြေ', 'ဖုန်းဖြေတဲ့ English'],
  },
  travel: {
    name: 'Travel English', theme: 'sky', pattern: 'dots', motions: ['plane', 'suitcase', 'map', 'tourist'], templates: ['Travel: at the airport'],
    examples: [
      card('At the airport', 'What they ask and what you answer.', `## Immigration မှာ\n\n${block('dialogue english', 'police: What is the purpose of your visit?', 'tourist Aung: I am here on holiday.', 'police: How long will you stay?', 'tourist Aung (happy): For one week.')}`),
      card('Ask for the way', 'Short and useful.', `## လမ်းမေးမယ်\n\n${block('phrases', 'Excuse me, where is the station?: ဘူတာ ဘယ်မှာလဲ?', 'Is it far from here?: ဒီကနေ ဝေးလား?', 'Go straight, then turn left.: တည့်တည့်သွား၊ ပြီးရင် ဘယ်ကွေ့', 'repeat: 2')}`),
      card('Words at the airport', 'A table that people can save.', '## Airport စကားလုံးများ\n\n| Word | အဓိပ္ပာယ် |\n|---|---|\n| boarding pass | {blue:လေယာဉ်တက်ခွင့်ကတ်} |\n| gate | {green:ထွက်ပေါက်} |\n| delay | {red:နောက်ကျ} |\n| luggage | {orange:ခရီးဆောင်အိတ်} |'),
    ],
    ideas: ['Hotel မှာ check in လုပ်မယ်', 'စားသောက်ဆိုင်မှာ မှာစားမယ်', 'ဈေးဆစ်တဲ့ English', 'အရေးပေါ် အခြေအနေမှာ ပြောရမယ့် စကား', 'Taxi ပေါ်မှာ သုံးတဲ့ phrase ၅ ခု'],
  },
  exam: {
    name: 'Exams and study tips', theme: 'exam', pattern: 'notebook', motions: ['levels', 'streak', 'student studying on laptop', 'certificate'], templates: ['Learn English in 15 minutes a day'],
    examples: [
      card('The levels', 'From beginner to very good.', '## English အဆင့်များ\n\n| Level | ဘာလုပ်နိုင်လဲ |\n|---|---|\n| A1–A2 | {blue:အခြေခံ စကားပြော} |\n| B1–B2 | {green:အလုပ်၊ ခရီးသွား} |\n| C1–C2 | {purple:ကျွမ်းကျင်စွာ} |'),
      card('IELTS: four parts', 'Check the times and rules on the official site before you publish.', '## IELTS အပိုင်း ၄ ပိုင်း\n\n- :ear: **Listening**: နားထောင်\n- :book: **Reading**: ဖတ်\n- :pencil: **Writing**: ရေး\n- :microphone: **Speaking**: ပြော'),
      card('15 minutes a day', 'Small and every day.', `## တစ်နေ့ ၁၅ မိနစ်\n\n${block('process', ':flashcards: ၅ မိနစ်: စကားလုံးအသစ်', ':ear: ၅ မိနစ်: နားထောင်', ':microphone: ၅ မိနစ်: အသံထွက် ပြော')}`),
      card('A 7 day challenge', 'People join and post their own.', block('challenge', 'title: English ၇ ရက် စိန်ခေါ်မှု', '- တစ်နေ့ စကားလုံး ၅ လုံး', '- ၁ မိနစ် အသံထွက် ပြော', '- Video တင်', 'tag: #7DaysEnglish')),
    ],
    ideas: ['ဘယ်ကနေ စလေ့လာရမလဲ?', 'IELTS Speaking Part 2 ဘယ်လို ပြင်ဆင်မလဲ?', 'Grammar အရင်လား စကားပြော အရင်လား?', 'စကားလုံးတွေ ဘာလို့ မေ့လဲ?', 'သူငယ်ချင်းမရှိဘဲ speaking လေ့ကျင့်နည်း'],
  },
};

// Moving drawings with the words of your lesson.
const drawn = (title, note, ...lines) => card(title, note, block('motion', ...lines));
export const OWN_DRAWINGS = [
  drawn('Your own sentence', 'Put | between the parts, and the name of a part in ( ).', 'sentence: She (subject) | is reading (verb) | a book (object)'),
  drawn('A tense and a verb', 'All 12 tenses work, such as past simple, present continuous or future perfect.', 'tenses: past simple, present perfect, future simple write'),
  drawn('Your own phonetics', 'Write the sounds between / /, then the word. The mouth follows each sound.', 'pronunciation: /ʃɪp/ ship, /ʃiːp/ sheep'),
  drawn('Flashcards of things', 'Things with a picture turn around. = adds the meaning.', 'flashcard: orange = လိမ္မော်သီး, cat = ကြောင်, umbrella = ထီး'),
  drawn('Correct your own sentence', 'The wrong sentence, | and the right one. The pen finds the difference.', 'correction: He is teacher | He is a teacher'),
  drawn('A color and a speed', 'Any color name, and slow or fast, in ( ) at the end.', 'stress: com-PU-ter, PHO-to-graph (purple, slow)'),
];

// People and ideas joined by arrows.
export const LESSON_FLOWS = [
  card('A lesson', 'The teacher shows, the student repeats.', `## ဒီလို သင်ကြမယ်\n\n${block('motion', 'teacher showing card: Look -> student repeating words: Repeat', 'student repeating words: Repeat -> vocabulary: Remember')}`),
  card('From listening to speaking', 'The order in which a language is learned.', `## ဘာသာစကား လေ့လာပုံ\n\n${block('motion', 'girl listening: Listen -> girl repeating words: Speak', 'girl repeating words: Speak -> girl reading: Read', 'girl reading: Read -> girl writing: Write')}`),
  card('A question in class', 'Someone asks, the teacher explains.', `## မေးရဲပါ\n\n${block('motion', 'boy raising hand: Question -> teacher whiteboard: Explain', 'teacher whiteboard: Explain -> happy: I see!')}`),
  card('Every day a little', 'Practice becomes a new level.', `## နေ့တိုင်း နည်းနည်း\n\n${block('motion', 'student studying on phone: 15 min -> streak: Every day', 'streak: Every day -> levels: Next level')}`),
];
export const ENGLISH_EXAMPLES = [...LESSON_BLOCKS, ...OWN_DRAWINGS, ...LESSON_FLOWS, ...Object.values(ENGLISH_TOPICS).flatMap((t) => t.examples)];
