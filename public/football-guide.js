// The football part of the format guide: the Premier League and the cups of Europe. Same shape
// as software.js. Scores, tables and players in the examples are made up, and say so.
import { CLUBS, ENGLISH_CLUBS } from './football-clubs.js';

const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const card = (title, note, text) => ({ title, note, text });

// The blocks, for the Football tab and the documentation.
export const FOOTBALL_USES = [
  card('Match result', 'The score goes up with the goals when all goals are listed. In brackets: penalty, own goal, miss, yellow, red, sub or var.', block('match', 'title: Premier League', 'Arsenal 2 - 1 Chelsea', 'time: FT', 'place: ဥပမာ ပွဲ', "- 23' Arsenal: ကစားသမား ၇", "- 40' Chelsea: ကစားသမား ၄ (yellow)", "- 51' Chelsea: ကစားသမား ၉ (penalty)", "- 78' Arsenal: ကစားသမား ၁၁")),
  card('Match preview', 'Without a score it says VS.', block('match', 'title: Champions League', 'Real Madrid vs Man City', 'time: ဗုဒ္ဓဟူး 1:30 AM', 'place: Madrid')),
  card('League table', 'One line for each team: its name, a colon and its numbers. top and bottom color the first and last teams. Up to 20 teams.', block('league', 'title: ဇယား (ဥပမာ)', 'Arsenal: 10 7 2 1 23', 'Liverpool: 10 6 3 1 21', 'Man City: 10 6 2 2 20', 'Chelsea: 10 5 3 2 18', 'Everton: 10 2 3 5 9', 'Leeds: 10 1 3 6 6', 'top: 4', 'bottom: 1')),
  card('Table with your own columns', 'columns names the numbers. For top scorers, points or anything else.', block('league', 'title: ဂိုးသွင်းအများဆုံး (ဥပမာ)', 'columns: ပွဲ ဂိုး', ':footballer: ကစားသမား ၉: 10 11', ':footballer: ကစားသမား ၁၀: 10 8', ':footballer: ကစားသမား ၇: 9 7')),
  card('Line-up with names', 'The goalkeeper is on the first line, then one line for each row of players. A number before a name is optional.', block('lineup', 'team: Liverpool', 'coach: နည်းပြ', '1 အောင်', '2 ကိုကို, 4 မင်းမင်း, 5 ဇော်, 3 ထွန်း', '8 ဟိန်း, 6 နေ, 10 ဖြိုး', '7 ကျော်, 9 လင်း, 11 စိုး')),
  card('Line-up from a formation', 'Only numbers, from 1 to 11.', block('lineup', 'team: Barcelona', 'formation: 4-2-3-1')),
  card('Fixtures and results', 'A time after the colon, or a score between the teams.', block('fixtures', 'title: ဒီအပတ် ပွဲစဉ် (ဥပမာ)', 'Arsenal - Chelsea: စနေ 19:30', 'Liverpool - Everton: တနင်္ဂနွေ 21:00', 'Newcastle 2 - 2 Tottenham: FT')),
  card('Your own team', 'Any team name gets a badge with its first letters and its own color.', block('fixtures', 'title: ရပ်ကွက်ဖလား', 'Yangon Stars - Mandalay Boys: စနေ ညနေ ၄ နာရီ', 'Bago FC - Pathein Lions: တနင်္ဂနွေ')),
  card('A player in the shirt of a club', 'Write a club, a number or both, then = and the name.', block('motion', 'footballer: Arsenal 7 = ကစားသမား ၇', 'girl shooting ball: Barcelona = စုစု', 'goalkeeper: Chelsea 1 = ဂိုးသမား')),
  card('Badges in any text', 'Write the name of a club between two colons. They are our own badges in the colors of the clubs, not the real ones.', '## ဘယ်အသင်း အားပေးလဲ?\n\n- :arsenal: Arsenal\n- :liverpool: Liverpool\n- :real-madrid: Real Madrid'),
  card('A badge for your team', 'Two to four letters, and a color in brackets at the end.', block('motion', 'club: YGN = Yangon (green)', 'club: MDY = Mandalay (orange)')),
  card('Scoreboard, formation and possession', 'Drawings that take your numbers.', block('motion', 'scoreboard: Arsenal 2 - 1 Chelsea', 'formation: 4-4-2 = 4-4-2', 'possession: 58% = ဘောလုံးပိုင်ဆိုင်မှု')),
];

export const FOOTBALL_TOPICS = {
  matchday: {
    name: 'Match day', theme: 'epl', pattern: 'stars', motions: ['stadium', 'scoreboard', 'footballer shootingball', 'footballer celebratinggoal'], templates: ['Match result', 'Match preview'],
    examples: [
      card('Goal!', 'The moment of the match.', `## ဂိုး!\n\n${block('motion', 'footballer celebrating goal: ၇၈ မိနစ်')}`),
      card('How to watch', 'Three steps before the match.', `## ပွဲမစခင်\n\n${block('process', ':clock: ပွဲချိန်စစ်', ':soccer-field: Line-up ကြည့်', ':soccer-ball: ပွဲကြည့်')}`),
      card('Who wins?', 'Ask before the match.', block('poll', 'question: ဘယ်သူ နိုင်မလဲ?', '- Arsenal', '- သရေ', '- Chelsea', 'note: Comment မှာ ခန့်မှန်းပါ')),
    ],
    ideas: ['ဒီညပွဲ ဘယ်သူ နိုင်မလဲ?', 'ပွဲကို ပြောင်းလဲစေတဲ့ ၁ မိနစ်', 'ဒီအပတ် အကောင်းဆုံး ဂိုး ၃ ဂိုး', 'ပွဲပြီး ၃၀ စက္ကန့် အကျဉ်းချုပ်', 'Man of the match ဘယ်သူလဲ?'],
  },
  table: {
    name: 'League table', theme: 'epl', pattern: 'gradient', motions: ['leaguetable', 'leaguetrophy', 'footballfan', 'club'], templates: ['League table of the week'],
    examples: [
      card('How points work', 'Win, draw and loss.', '## ရမှတ် ဘယ်လိုတွက်လဲ?\n\n| ရလဒ် | ရမှတ် |\n|---|---|\n| နိုင် | {green:3} |\n| သရေ | {yellow:1} |\n| ရှုံး | {red:0} |'),
      card('What the letters mean', 'The heads of the columns.', '## ဇယားက စာလုံးတွေ\n\n- **P** ကစားပြီးပွဲ\n- **W D L** နိုင် သရေ ရှုံး\n- **GD** ဂိုးကွာခြားချက်\n- **Pts** ရမှတ်'),
      card('Points of a season', 'A chart of one team.', `## ရမှတ် တက်လာပုံ (ဥပမာ)\n\n${block('chart line', 'Aug: 6', 'Sep: 14', 'Oct: 21', 'Nov: 30')}`),
    ],
    ideas: ['ထိပ်ဆုံး ၄ သင်း ဘယ်သူဖြစ်မလဲ?', 'တန်းဆင်းဇုန်ထဲက အသင်း ၃ သင်း', 'ဂိုးကွာခြားချက်က ဘာလို့ အရေးကြီးလဲ?', 'ချန်ပီယံဖြစ်ဖို့ ရမှတ် ဘယ်လောက် လိုလဲ?'],
  },
  europe: {
    name: 'European nights', theme: 'uefa', pattern: 'stars', motions: ['europeancup', 'europatrophy', 'conferencetrophy', 'knockout'], templates: ['Champions League: how it works'],
    examples: [
      card('Three cups', 'The competitions between the clubs of Europe.', `## ဥရောပ ဖလား ၃ ခု\n\n${block('motion', 'european cup: Champions League', 'europa trophy: Europa League', 'conference trophy: Conference League')}`),
      card('The way to the final', 'From 36 teams to one.', `## ဗိုလ်လုပွဲ လမ်းကြောင်း\n\n${block('process', 'League phase: ၃၆ သင်း', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final')}`),
      card('Two matches', 'Home and away.', block('fixtures', 'title: ၂ ကျော့ (ဥပမာ)', 'Bayern Munich - Inter: ပထမအကျော့', 'Inter - Bayern Munich: ဒုတိယအကျော့')),
    ],
    ideas: ['Champions League ပုံစံသစ် ရှင်းပြချက်', 'Europa League နဲ့ Conference League ဘာကွာလဲ?', 'ဥရောပည တွေ ဘာလို့ ထူးခြားလဲ?', 'အိမ်ကွင်း အဝေးကွင်း အားသာချက်'],
  },
  players: {
    name: 'Player profile', theme: 'champions', pattern: 'diagonal', motions: ['footballer', 'goalkeeper', 'footballer dribbling', 'bestplayer'], templates: ['Player profile'],
    examples: [
      card('Numbers of a player', 'Four numbers count up.', `## ရာသီ စာရင်း (ဥပမာ)\n\n${block('stats', 'ပွဲ: 30', 'ဂိုး: 18', 'Assist: 9', 'MVP: 6')}`),
      card('Two players', 'Side by side, with facts only.', block('compare', 'ကစားသမား A:', '- ၁၈ ဂိုး', '- ၉ assist', 'ကစားသမား B:', '- ၁၅ ဂိုး', '- ၁၄ assist')),
      card('Career', 'The clubs of a player by year.', `## ဖြတ်သန်းလာတဲ့ လမ်း\n\n${block('timeline', '2018: လူငယ်အသင်း', '2020: ပထမဆုံး ပွဲ', '2023: လက်ရွေးစင်', '2026: ဖလား')}`),
    ],
    ideas: ['လူငယ်ကစားသမား တစ်ယောက် အကြောင်း', 'နံပါတ် ၁၀ ဝတ်သူတွေ', 'ဂိုးသမားကောင်း တစ်ယောက်မှာ ဘာရှိရလဲ?', 'ခံစစ်ကစားသမားတွေကို ဘာလို့ သတိမထားမိကြလဲ?'],
  },
  tactics: {
    name: 'Tactics', theme: 'matchday', pattern: 'pitch', motions: ['formation', 'footballmanager', 'possession', 'footballer passingball'], templates: ['Tactics: 4-3-3'],
    examples: [
      card('Two formations', 'See how the players stand.', `## 4-4-2 နဲ့ 3-5-2\n\n${block('motion', 'formation: 4-4-2 = 4-4-2', 'formation: 3-5-2 = 3-5-2')}`),
      card('Pressing', 'What a team does after it loses the ball.', `## ဘောလုံး ဆုံးရှုံးသွားရင်\n\n${block('cycle', 'ဝိုင်းဖိ', 'ပြန်လု', 'မြန်မြန်ပေး', 'တိုက်စစ်')}`),
      card('Who does what', 'The lines of a team.', '## နေရာတွေ\n\n| နေရာ | တာဝန် |\n|---|---|\n| ဂိုးသမား | ဂိုးကာ |\n| ခံစစ် | ရပ်တန့် |\n| ကွင်းလယ် | ချိတ်ဆက် |\n| ရှေ့တန်း | ဂိုးသွင်း |'),
    ],
    ideas: ['4-3-3 ဆိုတာ ဘာလဲ?', 'High press ဘယ်လို အလုပ်လုပ်လဲ?', 'False nine ရှင်းပြချက်', 'တန်ပြန်တိုက်စစ် အဆင့်ဆင့်', 'ဘောလုံးပိုင်ဆိုင်မှု များတိုင်း နိုင်လား?'],
  },
  rules: {
    name: 'Rules for beginners', theme: 'skyblue', pattern: 'pitch', motions: ['offside', 'varcheck', 'referee showingyellowcard', 'footballer takingpenalty'], templates: ['Offside in 30 seconds', 'Yellow and red cards'],
    examples: [
      card('Offside', 'The line shows it.', `## လူကျွံ\n\n${block('motion', 'offside')}`),
      card('What the referee shows', 'Two cards.', `## ကတ် ၂ မျိုး\n\n${block('motion', 'yellow card: သတိပေး', 'red card: ထွက်')}`),
      card('How long is a match?', 'Fill in the number.', block('blank', 'text: ပွဲတစ်ပွဲမှာ ____ မိနစ် ကစားရတယ်', 'answer: ၉၀')),
    ],
    ideas: ['လူကျွံကို ၃၀ စက္ကန့်နဲ့ ရှင်းပြမယ်', 'VAR က ဘယ်အချိန် ဝင်စစ်လဲ?', 'ပင်နယ်တီ ဘယ်အချိန် ပေးလဲ?', 'နာကျင်အချိန်ပို ဘယ်လိုတွက်လဲ?'],
  },
  trophies: {
    name: 'Trophies and awards', theme: 'champions', pattern: 'stars', motions: ['leaguetrophy', 'domesticcup', 'goldenboot', 'footballer liftingtrophy'], templates: ['The champions'],
    examples: [
      card('Cups of a season', 'What an English club can win.', `## တစ်ရာသီမှာ ရနိုင်တဲ့ ဖလား\n\n${block('motion', 'league trophy: Premier League', 'domestic cup: FA Cup', 'league cup: League Cup')}`),
      card('Awards', 'For players.', `## ကစားသမား ဆုများ\n\n${block('motion', 'golden boot: ဂိုးအများဆုံး', 'golden glove: ဂိုးသမား', 'best player: အကောင်းဆုံး')}`),
      card('Treble', 'Three cups in one season.', '> **Treble** ဆိုတာ တစ်ရာသီထဲ ဖလားကြီး ၃ လုံး ရတာ'),
    ],
    ideas: ['Treble ဆိုတာ ဘာလဲ?', 'Golden Boot ကို ဘယ်လို ရွေးလဲ?', 'FA Cup က ဘာလို့ အထူးဆန်းဆုံးလဲ?', 'ဖလားပွဲ တစ်ပွဲတည်းနဲ့ ဆုံးဖြတ်တဲ့ ရင်ခုန်မှု'],
  },
  transfers: {
    name: 'Transfers and news', theme: 'europa', pattern: 'diagonal', motions: ['footballshirt', 'commentator', 'footballmanager signingcontract', 'substitution'], templates: ['Transfer news'],
    examples: [
      card('In and out', 'Who came and who left.', block('compare', ':transfer-in: အဝင်:', '- ကစားသမား A', '- ကစားသမား B', ':transfer-out: အထွက်:', '- ကစားသမား C')),
      card('A new shirt', 'With the number of the player.', `## အသင်းသစ်\n\n${block('motion', 'football shirt: Newcastle 9 = ကစားသမားသစ်')}`),
      card('News in a dialogue', 'A commentator and a fan talk.', block('dialogue', 'commentator ကိုမင်း (happy): ဒီည သတင်းထူး ရှိပါတယ်', 'football fan စုစု (surprised): ဘာလဲ ဘာလဲ?')),
    ],
    ideas: ['ဒီအပတ် အပြောင်းအရွှေ့ သတင်း ၃ ခု', 'အပြောင်းအရွှေ့ကြေး ဘယ်လို သတ်မှတ်လဲ?', 'အငှားချတယ် ဆိုတာ ဘာလဲ?', 'Free transfer ဆိုတာ တကယ် အလကားလား?'],
  },
  quiz: {
    name: 'Quiz for fans', theme: 'derby', pattern: 'pitch', motions: ['footballfan', 'footballfan wavingscarf', 'penaltyshootout', 'goalkeeper savinggoal'], templates: ['Football quiz'],
    examples: [
      card('One question', 'With a timer.', block('quiz', 'question: Premier League မှာ အသင်း ဘယ်နှစ်သင်း ရှိလဲ?', '- 18', '- [x] 20', '- 24', 'time: 4')),
      card('Guess the club', 'From the colors only.', `## ဘယ်အသင်းလဲ?\n\n${block('motion', 'football shirt: Barcelona')}`),
      card('Whose fan are you?', 'The wheel chooses.', block('spin', 'question: ဘယ်အသင်း အားပေးရမလဲ?', '- Arsenal', '- Liverpool', '- Chelsea', '- Man City')),
    ],
    ideas: ['Premier League quiz ၅ ခု', 'ဂျာစီ အရောင်ကြည့်ပြီး အသင်းခန့်မှန်းပါ', 'ဘောလုံးဝါသနာရှင် အစစ်လား စမ်းကြည့်ပါ', 'ပင်နယ်တီ ကန်ရင် ဘယ်ဘက် ကန်မလဲ?'],
  },
};
export const FOOTBALL_EXAMPLES = [...FOOTBALL_USES, ...Object.values(FOOTBALL_TOPICS).flatMap((t) => t.examples)];

export const FOOTBALL_USE = {
  footballer: 'Spins a ball on a finger. Give a club and a number. Players', goalkeeper: 'Big gloves catch the ball. Goalkeepers', referee: 'Lifts a yellow or a red card. Rules, decisions', footballmanager: 'Points and calls from the side. Football coaches, tactics', footballfan: 'Holds up a scarf in the colors of the club. Supporters', commentator: 'Talks into a headset. Live matches, football news',
  shootingball: 'A hard shot with a trail. Goals, attack', dribbling: 'Runs with the ball at the feet. Skills', passingball: 'Two players pass to each other. Teamwork', headingball: 'Jumps and heads the ball. Corners, crosses', overheadkick: 'Kicks backwards in the air. The goal of the week', savinggoal: 'Dives in front of the net. Goalkeepers, saves',
  takingpenalty: 'Shoots past the goalkeeper from the spot. Penalties', takingfreekick: 'The ball bends over the wall. Free kicks', tackling: 'Slides and wins the ball. Defenders', throwingin: 'Throws the ball in with two hands. Rules', jugglingball: 'Keeps the ball in the air and counts. Training', celebratinggoal: 'Slides on the knees under confetti. Goals, wins',
  liftingtrophy: 'Holds a cup up high. Champions, finals', showingyellowcard: 'A yellow card goes up. Warnings, rules', showingredcard: 'A red card goes up. Sent off', blowingwhistle: 'Blows a whistle. Start, half-time, full-time', wavingscarf: 'Swings a scarf over the head. Fans, derbies',
  scoreboard: 'Goals go up to your score, with two badges. Results', formation: 'Eleven players run to their places. Tactics', stadium: 'Lights shine over full stands. Match day', footballgoal: 'The ball hits the net. Goals', soccerball: 'A football jumps and turns. Football topics', footballshirt: 'A shirt in the colors of a club, with a number. Transfers, players', footballboots: 'A pair of boots with studs. Training, equipment',
  whistle: 'A referee’s whistle blows. Start and end', yellowcard: 'A hand holds up a yellow card. A warning', redcard: 'A hand holds up a red card. Sent off', cornerflag: 'A flag moves in the wind at the corner. Corners', varcheck: 'A goal is checked again on a screen. VAR', substitution: 'A board with two numbers. Players on and off', matchclock: 'A stopwatch with the minute. Time, added time',
  possession: 'A ring shows who has the ball more. Match numbers', leaguetable: 'One team climbs to the top. Tables', knockout: 'Eight teams, four, two, one. Cups', offside: 'A line shows who is too far. Rules', penaltyshootout: 'Five kicks for each team. Finals', club: 'A badge with your own letters. Any team',
  leaguetrophy: 'A silver cup with a star and ribbons. League champions', europeancup: 'A round silver cup in a ring of stars. Champions League', europatrophy: 'A tall vase with orange bands. Europa League', conferencetrophy: 'Silver with green lines around it. Conference League', domesticcup: 'An old silver cup with a lid. FA Cup and other national cups', leaguecup: 'A small cup with green ribbons. League Cup', supercup: 'A silver shield with a ball. Super Cup, Community Shield',
  goldenboot: 'A golden boot. Top scorer', goldenglove: 'A golden glove. Best goalkeeper', bestplayer: 'A golden star with MVP. Player of the match',
  ...Object.fromEntries(Object.keys(CLUBS).map((id) => [id, id in ENGLISH_CLUBS ? 'Our own badge in the colors of the club. English football' : 'Our own badge in the colors of the club. European football'])),
};
export const FOOTBALL_TITLES = {
  footballmanager: 'Football manager', footballfan: 'Football fan', shootingball: 'Shooting', passingball: 'Passing', headingball: 'Heading the ball', overheadkick: 'Overhead kick', savinggoal: 'Saving a goal', takingpenalty: 'Taking a penalty', takingfreekick: 'Taking a free kick', throwingin: 'Throw-in', jugglingball: 'Juggling the ball', celebratinggoal: 'Celebrating a goal', liftingtrophy: 'Lifting a trophy', showingyellowcard: 'Showing a yellow card', showingredcard: 'Showing a red card', blowingwhistle: 'Blowing a whistle', wavingscarf: 'Waving a scarf',
  footballgoal: 'Football goal', soccerball: 'Football', footballshirt: 'Football shirt', footballboots: 'Football boots', yellowcard: 'Yellow card', redcard: 'Red card', cornerflag: 'Corner flag', varcheck: 'VAR check', matchclock: 'Match clock', leaguetable: 'League table', penaltyshootout: 'Penalty shootout', club: 'Your own badge',
  leaguetrophy: 'League trophy', europeancup: 'European cup', europatrophy: 'Europa trophy', conferencetrophy: 'Conference trophy', domesticcup: 'National cup', leaguecup: 'League cup', supercup: 'Super cup', goldenboot: 'Golden boot', goldenglove: 'Golden glove', bestplayer: 'Best player',
  ...Object.fromEntries(Object.entries(CLUBS).map(([id, c]) => [id, c.name])),
};
// How an action is written after a person.
export const FOOTBALL_SAY = {
  shootingball: 'shooting ball', passingball: 'passing ball', headingball: 'heading ball', overheadkick: 'overhead kick', savinggoal: 'saving goal', takingpenalty: 'taking penalty', takingfreekick: 'taking free kick', throwingin: 'throwing in', jugglingball: 'juggling ball', celebratinggoal: 'celebrating goal', liftingtrophy: 'lifting trophy', showingyellowcard: 'showing yellow card', showingredcard: 'showing red card', blowingwhistle: 'blowing whistle', wavingscarf: 'waving scarf',
};
