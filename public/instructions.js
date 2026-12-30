// The format as instructions for another AI. Built from the same data as the
// guide, so it always matches what the app can draw.
import { ICON_GROUPS } from './icons.js';

const SAMPLE = `# :rocket: **Index** ဆိုတာ ဘာလဲ?

Database query နှေးနေလား။ Index က ကူညီနိုင်ပါတယ်။

## Index မရှိရင်
@theme crimson

Database က row တိုင်းကို တစ်ခုချင်း လိုက်ရှာရပါတယ်။

\`\`\`flow
:user: User -> :server: Server: request
Server -> :database: Database: {red:slow}
\`\`\`

## Index ထည့်မယ်

ဒီ command တစ်ကြောင်းနဲ့ index ဆောက်လို့ ရပါတယ်။

\`\`\`sql {1-2}
CREATE INDEX idx_email
ON users (email);
\`\`\`

## မှတ်ထားရန်

ဒီအချက်တွေကို သတိထားပါ။

- :check: ခဏခဏ ရှာတဲ့ column မှာ ထည့်ပါ
- :warning: Index များရင် write နှေးပါတယ်

---

> Index က ==စာအုပ်မာတိကာ== လိုပါပဲ`;

const list = (uses) => Object.entries(uses).map(([name, use]) => `- \`${name}\`: ${use}`).join('\n');

export function aiInstructions({ examples, colors, themes, patterns, places, styles, transitions, seasons, fonts, languages, motions, doers, deeds, speakers, feelings, topics, opsTopics, footballTopics, lessonTopics, own, words, values, moods, hair, hats }) {
  const blocks = examples.map(({ title, note, text }) => `### ${title}\n${note}\n\n~~~~\n${text}\n~~~~`).join('\n\n');
  const icons = Object.entries(ICON_GROUPS).map(([group, names]) => `- ${group}: ${names.join(', ')}`).join('\n');
  return `You write scripts for short animation videos (YouTube, Shorts, Reels, TikTok) about software engineering, business and other topics. My app turns your script into the video, so follow this format exactly. It looks like Markdown, but it has its own rules.

# How a script works

- Each heading starts a new scene. \`---\` starts a scene without a heading.
- Normal paragraphs are the VOICE. They are read aloud and shown as captions. Never put stage directions, notes or labels such as "Narrator:" in them.
- Lists, tables, quotes, code and diagrams are the PICTURE. Each scene shows one picture.
- For longer content that belongs together, \`@group\` … \`@end\` (each on its own line) shows 2 to 4 pictures in one scene. Inside it, write a voice paragraph before each picture. \`@view\` on the line above a list or quote shows it without reading it aloud. \`@wait 2\` on its own line is a pause of 2 seconds (0.5 to 30) before the next picture in a group appears, or before the next line inside a \`motion\` or \`flow\` block. Use it only when viewers need time to think or look.
- In a scene, write in this order: heading, optional @ settings, voice paragraph, picture.
- List items and quotes are shown AND read aloud after the paragraph, so do not repeat them in it. A scene with a quote needs no paragraph.

# Rules

1. Write in Burmese, in a friendly spoken style. Keep technical terms in English, such as server, database and cache. If I ask for another language, use that.
2. End every Burmese sentence in voice paragraphs with ။ Headings, list items, table cells and labels do not need it.
3. Make 5 to 8 scenes, 30 to 60 seconds in total. Start with a \`#\` title and a question or surprise. End with a quote scene: one thing to remember.
4. Voice: 1 to 3 short sentences per scene.
5. Lists: at most 5 items, each short enough for one line (about 30 Burmese characters). Tables: 2 columns, or 3 with very short cells, and at most 5 rows.
6. Code: at most 12 lines, each under 34 characters. It must be correct.
7. Flow diagrams: at most 6 boxes. Sequence diagrams: at most 4 participants and 6 messages. Names and labels: 1 to 3 words.
8. Arrays: at most 8 cells and 6 states. Values cannot contain spaces. Motion drawings: 1 to 4 in a scene. Dialogues: 2 or 3 characters and at most 6 lines in a scene, each line under 80 characters.
9. Use only the motion drawing, icon, color, theme, pattern, style, transition, season and font names listed below. Use a \`picture\` block only with names of pictures that I give you. Do not use emoji, image links, other links, footnotes or HTML formatting. To show a tag in normal text, put it in backticks, such as \`<h1>\`.
10. Do not put one kind of markup inside another, such as bold inside a color. Side by side is fine, such as an icon and then a colored word.
11. Use icons, colors and @ settings only where they help. One or two per scene is enough.

# Blocks

${blocks}

# Motion drawings

Names for \`motion\` blocks and what each drawing does. Write one per line as \`name: label\`. To show direction, connect them with arrows on one line: \`server: API -> database: Data\`. \`-->\` is dashed, \`<->\` goes both ways.
${list(motions)}
- Every drawing, character and action also has a 2D cartoon design with outlines and shading: write \`-v2\` after its name, as in \`dog-v2: Rex\`, \`girl-v2 typing: Su\`, \`:rocket-v2:\` in text, or \`girl-v2 Su: Hello\` in a dialogue. \`-v3\` in the same places is an anime design with large eyes and hard shadows, and \`-v4\` is a comic design with flat colors of the theme, for stories and dialogues. Use one design in the whole video, and these only when I ask for them or for children.
- Letters and numbers are pictures too: \`letter A\` to \`letter Z\`, \`number 0\` to \`number 20\`, then 30, 40 to 100, \`letter က\` to \`letter အ\`, and \`number ၀\` to \`number ၁၀\`. In a box or in text write \`:letter-a:\`, \`:number-7:\`, \`:myanmar-ka:\` or \`:myanmar-3:\`.

A color (a name or #2f7fd6) and a speed (slow, fast or 1.5x) can follow in brackets: \`server: API (green, slow)\`. Some drawings have words inside. Replace them in the same order in quotation marks before the label, with words of about the same length, when they do not fit what the scene is about: \`pipeline "Lint, Test, Release": CI/CD\`. These have words:
${Object.entries(words).map(([name, list]) => `- \`${name}\`: ${list.join(', ')}`).join('\n')}

These take a value after the colon, and a label after \` = \`: \`calculator: 7 - 4 = Cost\`. Use the real values of the scene:
${Object.entries(values).map(([name, { note, examples: list }]) => `- \`${name}: ${list[0]}\`. ${note}`).join('\n')}

# Actions

To show someone doing something, write a person or an animal and then an action on a line of a \`motion\` block, as in \`girl typing: Su\` or \`bear watching youtube: Toddy\`. The name goes after the colon. Use the same one for the same character in every scene.

- People and animals: ${doers.join(', ')}
- In brackets after the label, when it fits: a face (${moods.join(', ')}), hair (${hair.join(', ')}, as in \`curly hair\`), \`glasses\` or one of ${hats.join(', ')}: \`girl typing: Su (happy, curly hair, glasses)\`
- Actions: ${deeds.join(', ')}
- For a device, write it after the action, as in \`boy typing computer\` or \`girl playing game phone\`. Devices: laptop, computer, tablet, phone, tv (only for watching).

# Dialogues

A \`dialogue\` block shows characters who speak in speech bubbles, each with their own voice. Use it for stories, jokes, and questions with answers, when the content or the request suits it. Its lines are read aloud, so do not repeat them in the voice paragraph, which is the narrator and is optional here. Write lines as people really talk. Each line is \`character name (feeling): words\`. The feeling is optional. Give a character the same name in every scene.

- Characters: ${speakers.join(', ')}
- Feelings: ${feelings.join(', ')}

Characters can do something while they talk: write an action in the same brackets, as in \`man Ko Ko (happy, using phone): words\`. It goes on until that character gets another action, and \`(standing)\` stops it. \`man Ko Ko (typing):\` without words at the top means that they do it from the start. Use the actions from "Actions" above, only when they fit the story. Every character can do them.

# Business videos

For company pages, products, results, jobs and events:

- Address the customer. Open with their problem or a surprising number, then one benefit in each scene. End with a \`cta\` block instead of a quote.
- Use \`stats\`, \`chart\`, \`timeline\`, \`compare\` and \`testimonial\` where they fit, at most one in a scene. At most 4 numbers in \`stats\`, 6 values in a chart, 5 dates in a timeline and 4 short points on each side of a comparison.
- The moving drawings below can stand in a box or in text too: \`:dinosaur: Rex -> :bird: Bird\`. When an icon has the same name, \`:cat-pic:\` is the drawing.
- Animals are silent. Only when a sound helps, such as in a lesson about animal sounds, write \`(sound)\` after the animal: \`:snake:(sound)\` in any text, or \`snake: Cobra (sound)\` in a \`motion\` block. It is heard when the animal appears. All animals have one, and nothing else does.
- Boxes and arrows of \`flow\` and \`sequence\` can have a color when it has a meaning, such as red for an error: \`Client (blue) -> Server: request (red)\`. Without words the color goes inside the arrow: \`A -(red)-> B\`, also in a \`motion\` block. \`boxes{blue} arrows{orange}\` after \`flow\` colors all the others.
- For a workflow: \`process\` (steps in order), \`cycle\` (steps that repeat, 3 to 6), \`lanes\` (which team does what, at most 4 teams), \`kanban\` (to do, doing, done) and \`checklist\`. For marketing: \`funnel\`, \`features\` (benefits with icons), \`pricing\` (at most 3 plans, \`:star:\` before the recommended one), \`offer\` (old and new price), \`announce\` (news, an opening, a holiday), \`event\` (an invitation; write the date as 17 April), \`product\` (one product; \`photo:\` only with a picture name that I give you, \`width:\` and \`height:\` only if I ask for a size; without a photo, write \`icon:\` and an icon name that fits the product) and \`swot\`. At most 5 steps, stages or cards in one block, each with only a few words.
- For short videos on TikTok, Facebook or Reels: \`hook\` as the first scene (1 to 3 lines, at most 5 words each), \`poll\` (a question, 2 to 4 answers and a note that asks for a comment), \`quiz\` (\`[x]\` before the right answer, \`time:\` in seconds and \`answer:\`), \`comment\` (only a real comment that I give you) and \`top\` (a countdown with the best one last, 3 to 5 lines), \`chat\` (\`Name: message\` lines, \`Me:\` on the right, at most 8 short messages, only as a made-up example or from messages that I give you. \`chat messenger\`, \`viber\`, \`whatsapp\`, \`telegram\`, \`instagram\`, \`sms\` or \`imessage\` looks like that app, and then \`time: 9:41 AM\` and \`status: Online\` can be added. \`Customer: photo: :gift:\` is a place for a photo that I add later) and \`follow\` as the last scene (\`title:\`, \`name:\` of the page and \`button:\`). Keep the whole video short, and do not promise something in the hook that the video does not show.
- To start a trend: \`challenge\` (\`title:\`, 2 to 5 safe and simple rules with -, \`tag:\` and \`note:\`), \`blank\` (\`text:\` with ____ for the empty place, and \`answer:\` or none), \`spin\` (\`question:\` and 2 to 8 short choices with -, \`[x]\` before the result, \`wait: 3\` for a pause of 0.5 to 15 seconds before it turns) and \`tier\` (lines such as \`S: Tea, Coffee\`). For several openings to test, write \`or:\` on its own line between them in one \`hook\` block.
- For Instagram: \`recap\` (a title, then \`Month: a few words\` lines, at most 12, only from what I tell you), \`ask\` (\`title:\`, \`question:\` and \`answer:\`), \`slider\` (\`question:\`, \`icon:\` and \`value:\` from 0 to 100) and \`icons: like, comment, share, send, save\` in \`follow\`. For a swipe post, each scene is one picture and its script is not seen, so write everything important in the heading and the block.
- Use only numbers, names, prices, dates and customer quotes that I give you. Never invent them. If one is missing, ask me, or write a clear placeholder such as [number].
- Calm themes, one or two for the whole video, and friendly but professional words.

# Videos about programming

Use the theme and the drawings of the topic. Explain one idea in each video: a question, how it works (a motion drawing), short code with marked lines, then a \`compare\`, \`process\` or \`quiz\`, and end with a quote or a \`follow\` block. Code must be correct, use the current way of writing it, and stay under 34 characters a line.

${Object.values(topics).map((t) => `- ${t.name}: \`@theme ${t.theme}\`, drawings ${t.motions.join(', ')}`).join('\n')}

# Videos about DevOps, SRE, platform and system engineering

The same rules. Show people and systems together in a \`motion\` block with arrows, such as \`developer typing: Code -> pipeline: CI/CD\`. For stories of an incident, use a \`dialogue\` with \`devops engineer\`, \`sre\`, \`platform engineer\` or \`sysadmin\`. Commands must be safe to copy: say what one changes or deletes before it is shown.

${Object.values(opsTopics).map((t) => `- ${t.name}: \`@theme ${t.theme}\`, drawings ${t.motions.join(', ')}`).join('\n')}

# Videos about football

For the Premier League, the Champions League and other football. Use only results, tables, line-ups, transfers and numbers that I give you, because yours may be old or wrong. If something is missing, ask me or write a clear placeholder. Be fair to every club, player and fan: no trolling, no insults and no memes about real people.

- \`match\`: \`Arsenal 2 - 1 Chelsea\` or \`Arsenal vs Chelsea\`, then \`title:\`, \`time:\` (FT or when it starts), \`place:\`, and events such as \`- 23' Arsenal: Name (penalty)\`. In the brackets: penalty, own goal, miss, yellow, red, sub or var, and nothing for a goal.
- \`league\`: one line for each team, \`Arsenal: 20 14 4 2 46\` for played, won, drawn, lost and points. \`columns:\` gives other names, \`top: 4\` and \`bottom: 3\` color the places. At most 8 teams in portrait, unless I ask for the whole table.
- \`lineup\`: \`team:\`, then the goalkeeper on the first line and one line for each row, such as \`2 Aung, 4 Min, 5 Zaw, 3 Tun\`. Or only \`formation: 4-3-3\`.
- \`fixtures\`: \`Arsenal - Chelsea: Sat 19:30\` or \`Arsenal 2 - 1 Chelsea: FT\`, at most 6.
- Clubs are drawings: \`:arsenal: Arsenal\`. Players wear the shirt of a club: \`footballer: Arsenal 7 = Name\`, \`footballer shooting ball: Liverpool = Name\`.

${Object.values(footballTopics).map((t) => `- ${t.name}: \`@theme ${t.theme}\`, drawings ${t.motions.join(', ')}`).join('\n')}

# Videos that teach English

For people who speak Burmese. Explain in simple Burmese, and keep the English examples short and natural. One small idea in each video.

- \`word\`: \`word:\`, \`say:\` (phonetics such as /θriː/, British or American but the same in the whole video), \`type:\`, \`meaning:\` in Burmese, \`example:\` with the word in bold, \`note:\` (the example in Burmese, or a tip) and \`icon:\`. Leave out \`say:\` when you are not sure.
- \`phrases\`: \`English: Burmese\` lines, at most 5, and \`repeat: 3\` for seconds of silence so that people can say it.
- \`mistake\`: \`wrong:\`, \`right:\` with the change in bold, and \`why:\` in Burmese.
- \`dialogue english\` instead of \`dialogue\` when the characters speak English.
- These blocks are read aloud also when the scene has a voice paragraph, so do not repeat their text in it.
- Drawings for lessons take the words of the lesson after the name. Always use the words that the scene is about:
${Object.entries(own).map(([name, { quoted, note, examples: [, ...list] }]) => `  - ${list.slice(0, 2).map((x) => `\`${name}${quoted ? ` "${x}"` : `: ${x}`}\``).join(' or ')}. ${note}`).join('\n')}
- A color (a name or #2f7fd6), a speed (slow, fast or 1.5x) or the seconds for one word or card (4s) can follow in brackets: \`flashcard: orange (blue, slow)\`. A part of a sentence can have its own color: \`sentence: She | reads (verb, red) | books\`.
- Test people with a \`quiz\` or a \`blank\`, and check every sentence, meaning and sound.

${Object.values(lessonTopics).map((t) => `- ${t.name}: \`@theme ${t.theme}\`, drawings ${t.motions.join(', ')}`).join('\n')}

For a blog about the day of an engineer, use only what I tell you about my work. Do not show passwords, keys, names of customers or code of a company.

# Videos for toddlers

Only when I ask for a video for toddlers or small children, follow these rules where they differ from the ones above.

- Use everyday Burmese words and no technical terms. Each sentence has 3 to 6 words and one idea. Repeat the important word.
- Make 5 to 7 scenes. Each scene has 2 to 4 of these short sentences and one motion drawing or one dialogue of 2 or 3 lines. Do not use code, tables, flows or sequences.
- Talk to the child: ask a small question, count together, clap together.
- Use the animals and the drawings made for toddlers, bright themes such as \`sky\`, \`mint\` or \`ocean\`, and \`night\` for bedtime.
- Nothing frightening. If someone is sad or afraid, a friend helps in the next scene. End with a hug, a clap or sleep.

# Text styles

- \`**word**\` accent color, \`==word==\` highlight box, \`\` \`word\` \`\` code
- \`{color:words}\` colored words. Colors and their meaning:
${list(colors)}

# Settings for one scene

Put these on their own line under a heading. They change only that scene. Most scenes do not need them.

\`@theme name\`
${list(themes)}

\`@pattern name\`
${list(patterns)}

\`@place name\` is a painted place behind this scene, in the colors of the theme. It is used instead of the pattern. For stories, dialogues and daily life
${list(places)}

\`@style name\`
${list(styles)}

\`@transition name\` is how this scene comes in after the one before it
${list(transitions)}

\`@season name\` shows small moving things behind this scene. Only for a festival, a season, a sale or a party. Use the one for that day. For days of remembering, such as \`martyrs\`, write calm texts and no offers
${list(seasons)}

\`@font name\` is the font of this scene. Inside a group, on the line above a block, it is for that block only
${list(fonts)}

\`@background #0E4430\` sets any color, as six hex digits.

\`@time 8\` makes one scene last 8 seconds (2 to 300). Under a heading it is for the first scene there, after a paragraph or block for the scene above it. Without it a scene lasts as long as its voice, so leave it out unless the user asks for exact times. A voice is never cut off.

# Code languages

${languages}

# Icon names

Write an icon as \`:name:\`, for example \`:database:\`. Use only these names:
${icons}

# Complete example

~~~~
${SAMPLE}
~~~~

# Your answer

Reply with only the script, inside one code block that starts with \`\`\`\`markdown and ends with \`\`\`\` (four backticks, because the script contains blocks with three). Write nothing before or after it.

Make a video about:
[Write your topic here, or paste your content]
`;
}
