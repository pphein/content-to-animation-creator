# Content to animation

Paste software and computer science content, add a voice, and export an MP4: portrait 1080x1920 for Shorts, Reels and TikTok, or landscape 1920x1080 for YouTube. Everything runs on your computer except the optional auto voice.

**[How to use the app](docs/USAGE.md)** has everything that a script can have, with an example of each. It is also in [Burmese](docs/USAGE.my.md). In the app, click **Documentation**.

## Start

1. Install [Node](https://nodejs.org) 20.15 or newer, [ffmpeg](https://ffmpeg.org) for exporting and [uv](https://docs.astral.sh/uv/) for the auto voice.

   **Windows** (in PowerShell)

   ```powershell
   winget install OpenJS.NodeJS.LTS
   winget install Gyan.FFmpeg
   winget install astral-sh.uv
   ```

   **Mac** (with [Homebrew](https://brew.sh))

   ```sh
   brew install node ffmpeg uv
   ```

   **Linux** (Debian or Ubuntu; install Node from [nodejs.org](https://nodejs.org), because the packaged one can be old)

   ```sh
   sudo apt install ffmpeg
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

2. Unzip the app and open a **new** terminal in its folder. Then start it:

   ```sh
   npm start
   ```

3. Open http://localhost:4600 in a recent Chrome, Edge or Firefox. Keep the terminal open while you work, and press **Ctrl+C** in it to stop the app.

The app says so if ffmpeg or uv is missing. The auto voice also needs internet. The app has been tested on Linux.

## Watch me

The tutorial opens by itself when you have no videos yet. Click **Watch me** in the app at any time for a short tutorial video in Burmese, with Burmese or English captions (choose them in the player's ⋮ menu). Click a step beside it to jump there. Below the video are the script format, the keyboard shortcuts and fixes for common problems. The file is [public/help/watch-me.mp4](public/help/watch-me.mp4).

## Make a video

1. Click **New video**, pick a template or Blank, and paste your content. Paragraphs are what you say. Lists, code, diagrams and tables are what people see. **Format guide** in the app lists every block.
2. Click a scene to see it in the preview and find its lines in the script, where they are marked. Press **R** to record. Items that are still to come are faint: press **Space** each time the next one should appear. Press **R** to stop.
   Or click **Auto voice for all scenes** to have the script read for you. It reads paragraphs, list items and quotes.
3. Pick background music and effects under **Sound**. Music gets quieter while someone speaks.
4. Choose **Portrait 9:16** or **Landscape 16:9** above the preview. You can change it at any time: the script, voices and timing stay the same. A new video starts with the shape you used last.
5. Click **Export MP4**. The video downloads to your device when it is ready. The first scene is its thumbnail, and **Thumbnail** downloads that picture as a JPG, for example for YouTube. **Save** in the same window also keeps it in the app, one portrait and one landscape for each video. After that, **Export MP4** opens the saved one at once to watch or download, and tells you if you changed the video since. **Export again** makes a new one.

**Lines between scenes.** The script shows a dashed line with the scene number where each new scene starts. It is only a guide and not a part of your text.

**Suggestions** open while you type: `/` at the start of a line lists every block, `@` lists settings, `:` finds icons, and `{` colors. The **/** and **@** buttons above the script do the same. In the documentation, type `/` or `@` in the search box to jump to an example. After the language of a code block, a space lists `size`, steps, `good` and `bad`, and `size{` lists font sizes. In a `motion` or `dialogue` block they list drawings, actions, characters and feelings. Choose with **↑ ↓**, insert with **Enter** or **Tab**, close with **Esc**. The rules are in `public/suggest.js`.

To change a word everywhere, click **Find** or press **Ctrl+F** (**Ctrl+H** goes to the replace box). Each match is highlighted and its scene is shown. **Ctrl+Z** in the script undoes a replacement.

Editing the script keeps your recordings. A scene is marked when its script no longer matches its recording. With **Sound → Auto sync** on, scenes that already have an auto voice get a new one about two seconds after you change the script, the voice or the pronunciation. Your own recordings are never replaced.

**Software content.** **Format guide → Software** has 14 topics: Go, PHP, Laravel, Goravel (a Go framework in the style of Laravel), JavaScript, TypeScript, React, Vue, Angular, Node.js, Python, web applications, building software and the daily life of an engineer. Each topic has a theme, moving drawings, code, a quiz or a workflow, ideas for videos, and a full script to start from. The 15 scripts are also in **New video → Software and programming**. The topics are in `public/software.js`, the scripts in `public/templates-software.js` and the drawings in `public/motion-dev.js`.

**DevOps content.** **Format guide → DevOps** has 14 topics: DevOps basics, CI/CD, safe releases, Docker, Kubernetes, infrastructure as code, cloud, Linux and system engineering, networking, observability, SRE, incidents and on call, platform engineering, and DevSecOps with backups. It works like the Software tab and also shows characters, characters in a flow and icons. Four characters are for these videos: `devops engineer`, `sre engineer`, `platform engineer` and `sysadmin`. They speak in a `dialogue` and can do every action, such as `sre answering pager` or `sysadmin fixing server`. Join them to systems with arrows: `developer typing: Code -> pipeline: CI/CD`. The 15 scripts are also in **New video → DevOps, SRE and platform**. The topics are in `public/devops.js`, the scripts in `public/templates-devops.js` and the drawings in `public/motion-devops.js`.

**Football content.** **Format guide → Football** has 9 topics: match day, league table, European nights, player profile, tactics, rules for beginners, trophies, transfers and a quiz. Four blocks are made for it: `match`, `league`, `lineup` and `fixtures`. Clubs are drawings, such as `:arsenal:`, and players wear their colors: `footballer: Arsenal 7 = Name`. All badges and trophies are our own drawings. They are not the real crests and cups, which are trademarks. To use a badge that you have the right to use, add it with **Picture** under the name of the club, such as `arsenal-badge.png`.

**Teaching English.** **Format guide → English** has 14 topics for people who speak Burmese: alphabet, vocabulary, grammar, tenses, small words, pronunciation, speaking, idioms, common mistakes, listening, writing, work, travel, and exams with study tips. Three blocks are made for lessons:

- `word`: `word:`, `say:` (phonetics), `type:`, `meaning:`, `example:`, `note:` and `icon:`
- `phrases`: `English: Burmese` lines. `repeat: 3` is 3 seconds of silence after each one, for the learner (1 to 10).
- `mistake`: `wrong:`, `right:` and `why:`

The moving drawings for lessons use your own words. Without them they show an example:

| You write | You see |
|---|---|
| `sentence: She (subject) \| reads (verb) \| books (object)` | The parts come together. The names in ( ) are optional |
| `tenses: past simple, present perfect write` | Each tense on a line of time, with *I wrote* and *I have written*. `all write` shows 12 tenses, and `present perfect \| Your sentence` uses your sentence |
| `pronunciation: /ʃɪp/ ship, /ʃiːp/ sheep` | A mouth that follows each sound |
| `flashcard: orange = လိမ္မော်သီး, cat = ကြောင်` | Cards that turn to a picture. A picture of yours with the same name is used first |
| `vocabulary: big, run, happy` | Words that fall into a jar |
| `prepositions: cat \| in, on, behind` | Your thing around a box |
| `translation: Thank you = ကျေးဇူးတင်ပါတယ်` | From one language to the other |
| `spelling: orange` · `stress: ba-NA-na` · `plural: child` | Letters, the strong part, and one and many |
| `correction: He go \| He goes` | A red pen that finds the difference |
| `opposites: tall / short, full / empty` | Pairs |
| `levels: A2 to B2` · `streak: 30` | Steps to a level, and days in a row |
| `teacher showing card "orange, egg"` · `girl raising hand "Why?"` · `student repeating words "hello"` | People with your words |

Settings can follow in ( ): a color (`blue` or any color such as `#2f7fd6`), a speed (`slow`, `fast`, or `0.3x` to `3x`) or the seconds for one word or card (`1s` to `30s`): `flashcard: orange (blue, 4s)`. A part of a sentence can have its own color: `sentence: She | reads (verb, red) | books`. A text after ` = ` is a label under the drawing, except for `flashcard` and `translation`, where it is the meaning. In a scene without a script, the auto voice reads the words when they appear. **Customize** on a card of these drawings in the format guide opens a form for your words, a text below, the color, the speed and the seconds, and shows the drawing while you type. **Make your own** at the top of the English tab is the same for all of them. `public/lesson.js` reads the words, and `public/motion-things.js` has the pictures of things.

With the voice Nilar or Thiha, an English voice (Jenny or Andrew) reads the English of these blocks a little slower, and your voice reads the Burmese. ` ```dialogue english ` does the same for a conversation. The 16 scripts are also in **New video → English lessons**. The topics are in `public/english.js`, the scripts in `public/templates-english.js` and the drawings in `public/motion-english.js`.

**Business content.** For company pages there are thirty-three more blocks. **Business** above the script shows an example of each one.

| Block | Shows |
|---|---|
| `stats` | Big numbers that count up: `Customers: 12,500+` |
| `chart` | A chart of your numbers. Write `bar`, `column`, `line` or `pie` after `chart` |
| `timeline` | Dates and plans: `Q1: Launch` |
| `compare` | Two sides with lists, such as `:x: Before:` and `:check: After:` |
| `testimonial` | A customer's words with `quote:`, `name:`, `role:` and `stars:` |
| `cta` | A call to action with `title:`, `button:`, `link:` and `note:` |
| `process` | A workflow: steps with arrows, such as `Pack: We pack it` |
| `cycle` | Steps that repeat |
| `lanes` | Which team does what, in the order of the work: `Sales: Take the order` |
| `kanban` | A board with 2 to 4 lists, such as `To do:`, `Doing:` and `Done:` |
| `checklist` | Points that get a tick. `[ ]` is not done yet |
| `funnel` | Stages from visitors to customers, with the percent that went on |
| `features` | Benefits on cards with icons: `:bolt: Fast: Ready in 5 minutes` |
| `pricing` | Up to 3 plans with prices and lists. `:star:` marks the one you recommend |
| `offer` | An old and a new price with `title:`, `was:`, `now:`, `code:`, `until:` and `note:` |
| `swot` | Strengths, weaknesses, opportunities and threats |
| `hook` | 1 to 3 short lines that jump in, for the first seconds |
| `poll` | `question:`, 2 to 4 answers with `-` and a `note:`. With numbers (`- Coffee: 62`) it shows the result |
| `quiz` | `question:` and answers, with `[x]` before the right one. A timer (`time:`) runs before the answer is shown, and `answer:` explains it |
| `comment` | A comment and your answer: `name:`, `text:`, `reply:` and `likes:` |
| `chat` | Messages on a phone: `Customer: Hello`, and `Me:` on the right. `title:` is the name at the top. `chat messenger`, `viber`, `whatsapp`, `telegram`, `instagram`, `sms` and `imessage` look like that app, also with `dark` after it. With an app you can add `time: 9:41 AM`, `status: Online`, and ` \| :heart:` after a message. `Customer: photo: bag` sends your picture `bag`, `photo: bag \| Look!` has words below it, and `photo: :gift:` shows an icon instead. The styles are in `public/chat-styles.js` |
| `follow` | Like, share and follow for the end: `title:`, `name:`, `button:`, `note:` and `icons:` (like, comment, share, send, save) |
| `recap` | A page for each month or day: `January: The start`. Add ` \| shop` at the end of a line for your photo with the name shop. To fill all lines, click inside the recap, then **Picture → Put photos in the recap** |
| `ask` | A question sticker: `title:`, `question:` and `answer:` |
| `slider` | A slider sticker: `question:`, `icon:`, `value:` from 0 to 100 and `note:` |
| `challenge` | Rules with `-`, `title:`, `tag:` for the hashtag and `note:` |
| `blank` | A sentence to finish: `text: My best day is ____`, and `answer:` if you want to show it |
| `spin` | A wheel with 2 to 8 choices. It stops at `- [x]`. `wait: 3` counts down 3 seconds before it turns (0.5 to 15) |
| `tier` | `S: Tea, Coffee`, one line for each level |
| `top` | A countdown to number 1. The best one is last, or number the lines |
| `announce` | News, such as an opening or a holiday: `title:`, `tag:`, `text:`, `date:`, `time:`, `place:` and `note:` |
| `event` | An invitation: `title:`, `date:`, `time:`, `place:`, `host:`, `price:` and `note:`. A date such as `17 April` is a calendar page |
| `product` | One product: `photo:` (the name of your picture), `icon:` (shown when there is no photo; without it, an icon that fits the name is used), `width:` and `height:` (the size of the photo, 100 to 1900; with only one, the other follows the photo; with both, the photo fills that size and its edges are cut if its shape is different; a size that is too big for the screen gets smaller), `name:`, `text:`, `was:`, `now:`, `badge:` and a list of points |

**Design → Brand name** shows your company or page name on every scene. **New video → Business and marketing** has eight scripts to start from. Their numbers, names and quotes are only examples, so write your own over them. **New video → TikTok and Facebook trends** has scripts for popular kinds of short videos.

**Your own pictures.** Click **Picture** above the script to add photos, screenshots or product pictures (JPG, PNG, WebP or SVG), or drop or paste them into the script. A `picture` block shows them by name, with a caption after the colon:

    ```picture
    shop: Our new shop
    ```

Several names follow each other, one step each. `picture carousel` slides from one to the next, with the neighbours at the sides and dots below. **Picture → Insert all** writes it for you, in the style you choose. `picture polaroid` lets photos with white frames fall on a pile. `picture still` does not zoom, for screenshots. `picture full` fills the whole screen behind the heading. These keep all pictures on the screen: `picture grid`, `picture mosaic` (the first one large), `picture circle` (people with names), `picture list` (a photo and its text in each row) and `picture compare` (before and after). With more than 9 pictures in `grid` or `circle`, or more than 5 in `mosaic` or `list`, the video scrolls to the next ones by itself. `picture gallery` shows one large picture with small ones below. `picture zoom-in`, `zoom-out` and `pan` move the camera, and `picture phone` and `picture browser` put a frame around a screenshot. **Design → Logo** shows a logo on every scene, beside the brand name. **Brand position** puts them at the top or bottom, left, center or right, or in the center of the screen. **Brand style** can make them a watermark: small in that position, large in the middle, or repeated over the whole video, with a strength you choose. Pictures are stored with the video, at most 2160 pixels long, and without the place a phone may have written into them.

**Scene time.** A scene lasts as long as its voice, or as long as its text needs. To choose the time yourself, click the scene and write the seconds (2 to 300) in **Scene time** under **Voice**. This adds a line such as `@time 8` to the script, which you can also write yourself: under a heading, or below the paragraph or block. Without a voice, the steps are spread over that time. With a voice, the scene waits after it. A voice is never cut off, so a time that is too short has no effect. **Automatic** removes the line.

**Change your voice.** When a scene has your own recording or audio file, **Voice color** (Warm, Bright, Clear, Radio host, Soft, Phone call, Echo, Big hall, Robot) and **Tone** (−6 lower to +6 higher) appear under **Voice**. **Listen** plays only that voice. **Use for all recordings** gives every recording, and new ones, the same sound. Speed and captions stay the same, the original recording is kept, and **Original voice** brings it back. The auto voice has its own pitch under **Sound**. The code is in `public/tone.js`.

<!-- NOT IN V1: video link and raw content. The code is commented out in public/index.html, public/app.js, public/help.js and server.mjs.

## Make a video from a link

Click **New video**, paste a link under **Video link** and click **Make scenes**. The app reads the video's captions with [yt-dlp](https://github.com/yt-dlp/yt-dlp) (through `uv`), and [Claude Code](https://claude.com/claude-code) on this computer writes a Burmese summary as scenes. It uses your Claude login, so there is no API key, but it counts towards your Claude usage and sends the captions to Anthropic.

- Only the captions are read, not the picture. For a video without captions, paste its words under **Raw content or data**.
- Without Claude Code, copy the request into any AI chat and paste the answer into a Blank video.
- Check the facts and the wording before you publish, and credit the original video.

## Format raw content or data

Click **New video**, open **Raw content or data**, and paste notes, an article, CSV, JSON, a log or code, or open a text file. Choose how much to keep and the language, then click **Format it**. This also uses Claude Code, so the content is sent to Anthropic: do not paste secrets or private data. The app lists numbers in the result that are not in your original. Check those first.

-->

## Format extras

**Format guide** in the app shows every one of these with a preview and an Insert button.

- A ```` ```motion ```` block shows moving drawings, one per line, such as `server: API`. Arrows connect them: `server: API -> database: Data`, with `-->` for a dashed arrow and `<->` for both ways. There are drawings for technology, computer science, software engineering, security, DevOps/SRE, content creation, social media, storytelling, characters, people at work, feelings and toddlers, and for other fields: business, health, science, industry, farming and food, travel, shops, homes, nature, public life, sport and Myanmar culture. **Format guide → Motion** has them all, with a search.
- Every moving drawing can be changed. Press **Customize** on its card in the format guide, or write it yourself: `pipeline "Lint, Test, Release": CI/CD (green, 1.5x)`. The words in `" "` replace the ones inside the drawing, in the same order, and an empty place keeps the usual word. After `:` is the text below. In `( )` at the end are a color (a name or `#2f7fd6`) and a speed (`slow`, `fast`, or `0.3x` to `3x`). Faces keep their natural colors. `public/motion-words.js` has the words of each drawing.
- Many drawings also take a value after the colon, and a label after ` = `: `calculator: 7 - 4 = Cost` works out 3, and `api: POST /users 201, DELETE 404` shows each method and status. Text that is not a value stays a label. `public/motion-values.js` reads them:

  | Drawings | Values |
  |---|---|
  | `calculator`, `teacher`, `studying on laptop` | Any sum with + - * /: `12.5 * 3` |
  | `api` | All HTTP methods and statuses, with a path: `GET /users 404` |
  | `queue`, `stack`, `channel`, `list`, `tree`, `graph`, `sorting`, `search`, `hash` | Your items: `sorting: 9, 4, 7, 1`, `search: 6 in 1, 3, 6, 9` |
  | `loop`, `binary`, `clock`, `calendar` | `0 to 100 by 25`, `13`, `9:30`, `Dec 7` |
  | `chart`, `stocks`, `dashboard`, `funnel`, `poll`, `abtest` | `Jan 12, Feb 18`, `1000, 200, 50`, `Tea 60, Coffee 40` |
  | `kpi`, `battery`, `slo`, `error budget`, `canary`, `scaling` | `75%`, `20% to 65%`, `5%, 25%, 100%`, `2 to 4` |
  | `like`, `live`, `followers`, `bell` | `500`, `100 to 5000`, `1.2K` |
  | `countdown`, `counting`, `elevator`, `birthday`, `review`, `clapper` | `5, START`, `3`, `1 to 12`, `10`, `3.5`, `3, 5` |
  | `coupon`, `discount`, `invoice`, `weighing`, `heartbeat`, `traffic` | `30% OFF`, `$90 to $45`, `30,000 Ks`, `65 kg`, `72 bpm`, `red` |
  | `checklist`, `test`, `trending`, `terminal`, `dns`, `rollback`, `gitops` | `Plan, Code, Ship`, `$ git push`, `example.com 192.0.2.10`, `v3 to v2`, `v5` |
  | `trophy`, `medal`, `athlete`, `gaming` | `2`, `10`, `+50` |
- Every character can do every action, animals too: `bear watching youtube: Toddy`, `police riding horse: U Ba`, `cat dancing: Mimi`. Family words such as `uncle` and `little sister` work, and so does `happy girl`. A face, hair, glasses, a hat, a color and a speed go in brackets: `girl using phone: Su (happy, curly hair, glasses, red)`. `public/motion-costumes.js` takes the head and clothes from the character's own drawing.
- Actions such as `typing`, `using phone`, `watching facebook`, `watching youtube`, `gaming`, `cooking` and `football` can have a person in front: `girl using phone: Su`. The **Action** button inserts an example, and **Format guide → Actions** shows them all and lets you choose the person. They are in `public/motion-actions.js`, and the people are `WHO` in `public/motion-bright.js`.
- A ```` ```dialogue ```` block makes characters talk: `boy Aung (happy): Hello!`. Each has a speech bubble and their own auto voice. **Format guide → Dialogue** lists the characters and feelings. Characters can also do something while they talk: `man Ko Ko (happy, using phone): Hi`. The action goes on until that character gets another one, `(standing)` stops it, and `man Ko Ko (typing):` without words at the top starts it with the scene. This works for the people who can do actions in a `motion` block.
- `:database:` draws an icon, in any text, list item or diagram box.
- `<javascript>` is shown exactly like that, as code, and the voice reads only the word. Pasted HTML, such as `<b>` or `<h1>Title</h1>`, is still removed. Put it in backticks to show it.
- `{green:text}` colors words, `==text==` highlights them.
- `@group` … `@end` shows several blocks (motion, lists, code, tables and so on) in one scene, one after another. A paragraph is spoken when the block below it appears. `@view` above a block, or `@group view`, shows it without reading it aloud.
- **Format guide → Drawings** lists every drawing as a small picture, such as dinosaur, zebra, whale, burger and lamp: animals, birds, insects, fish, fruits, vegetables, vehicles, shapes, letters and numbers. Letters and numbers can be English or Burmese: `letter A: Apple`, `letter က: ကကြီး`, `number 7: Seven`, `၃: သုံး`, and in text `:letter-a:`, `:number-7:`, `:myanmar-ka:`. The same names work in a `motion` block (`dinosaur: Rex`), on a flashcard, and as `:dinosaur:` in a `flow`, a `sequence`, a workflow or any text. When an icon has the same name, `:cat:` is the icon and `:cat-pic:` the drawing.
- Boxes and arrows in a `flow` or `sequence` block can have colors: `Client (blue) -> Server (purple): request (red)`. An arrow without words has its color inside: `A -(red)-> B`, or dashed `A -(red)--> B`. That also works between moving drawings in a `motion` block. For all the others: ```` ```flow boxes{blue} arrows{orange} ````. Use the color names of the app or your own, such as `#2f7fd6`. **Format guide → Diagrams → Customize** has a form for it. Pasted Mermaid diagrams keep the theme's colors.
- `@wait 2` in a group is a pause of 2 seconds (0.5 to 30) before the next block appears. Inside a `motion`, `flow` or `sequence` block it is a pause before the next line. The scene gets longer by that time, and the auto voice is quiet during it. In your own recording you decide when each step appears, so `@wait` is not used there.
- Code is as large as its lines allow. When it is too long for the screen, it scrolls up during the scene, or to each step when you mark lines, such as ```` ```js {1-3,8-12} ````.
- The font size of code is chosen for you. Set your own for the whole video under **Design → Code font size**, or for one block with `size{60}` after the language (24 to 96).
- `good{3}` and `bad{1-2}` after a code language mark right and wrong lines. `diff` blocks do it from `+` and `-`.
- `@theme ocean`, `@background #0E4430`, `@pattern dots` and `@style bold` under a heading change one scene. `@transition slide` changes how one scene comes in, instead of the transition of the video. `@font serif` does the same for the font. In a group, `@font` above a block changes only that block.

## Stories for toddlers

**New video → For toddlers** has six templates: a bedtime story, sharing, animal sounds, counting to five, washing and brushing, and the rainbow. The pieces also work in any script:

- Animals move and can talk in a dialogue: `bunny`, `bear`, `duck`, `elephant`, `lion`, `monkey`, `pig`, `cow`, `frog`, `owl`, `tiger`, `panda`, `fox`, `mouse`, `sheep`, `horse`, `chicken`, `penguin`, `turtle`, `giraffe`, `crocodile` and `squirrel`.
- Drawings for play and learning, such as `counting`, `shapes`, `colors`, `rainbow`, `train`, `brushing` and `hug`. They are in `public/motion-toddler.js`.
- Icons such as `:toy-horse:`, `:ice-cream:` and `:one:` to `:five:`, under **For toddlers** in the icon list.

## Videos for other fields

**New video → Work and daily life** has six templates: saving money, healthy habits, a small business, road safety, the environment and Thingyan. The pieces also work in any script:

- 30 people at work who can talk in a dialogue, such as `judge`, `pilot`, `reporter`, `mechanic`, `courier` and `patient`. They are in `public/motion-jobs.js`.
- Business drawings and actions in `public/motion-enterprise.js`: 20 drawings such as `webinar`, `campaign`, `dashboard`, `kpi`, `roadmap`, `review`, `coupon` and `content calendar`, and 11 actions such as `woman going live`, `man helping customer`, `girl posting online` and `boss signing contract`.
- 37 actions with devices, music and sport, in `public/motion-devices.js`. Write the device after the action: `boy typing on computer`, `girl watching laptop`, `father watching tv`, `student playing game on phone`. Laptop, computer, tablet and phone work with typing, watching, reading, studying, playing game and video call. Others are `playing guitar`, `piano`, `drums`, `violin`, `flute`, `football`, `volleyball` or `chess`, `riding horse`, `recording video` and more. Common spelling mistakes such as `computor` and `guitor` are understood.
- 25 more actions, such as `teacher presenting`, `grandma praying`, `man paying` and `girl planting tree`. They are in `public/motion-deeds.js`.
- 76 drawings by field, such as `bank`, `hospital`, `factory`, `harvest`, `plane`, `parcel`, `gavel` and `pagoda`. They are in `public/motion-fields.js`.
- Icons by field, such as `:briefcase:`, `:syringe:` and `:luggage:`.

## Write scripts with an AI chat

Point at a card in the **Format guide** to see its example play inside the card. With the keyboard, use Tab.

In **Format guide**, click **Copy for AI** and paste the text into any AI chat with your topic at the end. Paste the answer into a new video. The instructions are built from the guide's own data in `public/instructions.js`.

## Design

**Design → Font** has sans, serif, rounded, narrow, handwriting and code fonts, each with a matching Burmese font. **Automatic** follows the style. Code blocks always use the code font. A font is loaded only when a video uses it. Burmese has no handwriting or narrow font here, so it uses a rounded or the usual one.

**Design → Scene transition** chooses how scenes change: rise (the usual one), none, fade, slide, up, cover, wipe, circle, blinds, zoom or flash. Scenes keep their length, and the logo stays in its place.

**Design → Season effect** shows small moving things behind the whole video: sales (9.9, 10.10, 11.11, 12.12, Black Friday, Cyber Monday …), world events (New Year, Valentine's Day, Easter, Eid, Diwali, Halloween, Christmas …), Myanmar festivals and days (one for every month from Thingyan to Tabaung, national days and state days) and weather. **Guide → Themes** shows all of them with their dates. **Use its colors** changes to a matching theme. `@season thingyan` under a heading does it for one scene, and `@season none` leaves it out there. The effects are in `public/season.js` and `public/season-events.js`, where a new event is one more recipe. **New video → Seasons and sales** has scripts to start from.

**For social media.** Above the preview, choose Portrait 9:16, Landscape 16:9, Square 1:1 or Feed 4:5. In **Design**, **Captions → Word by word** lights up each word while it is read. With an auto voice, the time of every sentence is exact and the words inside it are shared out by length. **Loop ending** goes back to the first picture at the end. **Preview guide** shows about where phone apps put their buttons, or what the Instagram profile grid cuts off (3:4). It is never in the exported video. **Swipe post** at the top makes a JPG picture of each scene for an Instagram or Facebook carousel, without voice and captions. **Series** in Design shows a number such as Day 1/30, and **Make next part** starts the next video with the same script, look and pictures. **Several openings:** write `or:` between the openings of a `hook` block, then choose one above the preview, or **Export all openings** for one MP4 each. **Sound → Change on the beat** moves the scene changes to the beat of the music. Your own music needs a steady beat. **Post text** makes a text with a few hashtags from your script, for TikTok, Instagram or Facebook.

The **Design** tab has color themes, a custom background color, background patterns and five styles (Clean, Bold, Soft, Terminal, Handwritten). **Handwritten** writes titles, lists and quotes with a pencil while people watch, and uses the handwriting font when Font is Automatic. It goes well with the **Notebook** pattern, or with the Chalkboard theme. **New video → Handwriting** has five templates. To add a theme, add one line to `THEME_SEEDS` in `public/look.js`. To add a starter template, add an entry to `public/templates.js`, or to `public/templates-motion.js` if it uses moving drawings, or to `public/templates-toddler.js` if it is for small children.

## Sound

- **Auto voice** is experimental. It uses the unofficial `edge-tts` package, which sends your script to Microsoft's online speech service. It is free and needs no key, but Microsoft can change or block it, and it comes with no licence for commercial use. For guaranteed terms, Azure Speech offers the same voices with a key.
- **Voices**: Nilar and Thiha are native Burmese voices. Ava, Emma and Brian are English voices that also read Burmese, with an accent. The rest read English only.
- **Pronunciation** (in the Sound panel) fixes words the auto voice says wrong, without changing captions. Common abbreviations (HTML, CSS, ACID…) are built in for the Burmese voices, in `public/abbreviations.js`. Your own list is saved in `pronunciation.json` and shared by all videos.
- **Animal sounds**: all 81 animals have one, made by the app in `public/animal-sounds.js`. Animals are silent until you write `(sound)`: `:snake:(sound)` or `🐍(sound)` in any text, and `snake: Cobra (sound)` in a `motion` block. The sound starts when the animal appears, also when Sound effects is off. Listen to them in **Format guide → Drawings**.
- **Music and effects** are generated by the app in `public/sound.js`, so they carry no third-party copyright. If you use your own music file, check that you may publish it.

## Files

- `projects/` holds your scripts, voice recordings and saved exports. Back this folder up. **Delete** in the app removes a video with its recordings for good.
- `public/parser.js` turns text into scenes, `timeline.js` sets the timing, `render.js` draws frames, `motion.js` and the `motion-*.js` files draw the moving drawings.
- `public/speech.js` and `speak.py` make the auto voice. `public/audio.js` mixes all sound.
- `video.mjs` and `public/summary.js` are for making a video from a link or raw content. That feature is commented out in this version. Search for `NOT IN V1` to find every part.
- `public/help.js` holds the steps of the **Watch me** tutorial. After changing the interface or the steps, record it again with `node tools/watch-me.mjs` (about four minutes, needs internet). It does not touch your videos.
- `server.mjs` saves projects and runs ffmpeg. It only accepts connections from this computer.

- `docs/USAGE.md` and the page behind **Documentation**, `public/help/docs.html`, are made from the app itself, and so are the Burmese ones, `docs/USAGE.my.md` and `public/help/docs.my.html`. After adding a block, a drawing or an example, write its Burmese text in `tools/docs-my.mjs` and run `npm run docs`. It lists every text that has no Burmese one.
- `tools/release.mjs` makes the ZIP to publish: `npm run release` writes it to `dist/`. It contains only the app, never your videos, exports or pronunciation list.

Run `npm test` for the tests.

## Web version (pilot)

`web/` is the version for a website. It has the full editor (`/editor.html`) and a test page (`/`), and makes the MP4 in the visitor's browser, without ffmpeg. It uses the same drawing, sound and voice code as the app. Videos are kept in the visitor's browser, with **Backup** to save them to a file and restore them. Nothing is saved on a server. Only the auto voice needs one: `web/api/speak.py`, a small Vercel function.

- Try it here: `npm run web`, then open http://localhost:4700. The pilot code is `pilot-test`.
- The editor is the page of the app itself. `tools/web.mjs` puts it together, and a file in `web/` takes the place of the one with the same name in `public/`: `store.js` (saving) and `export.js`.
- Vercel builds it from GitHub on every push. In the project's settings, set **Root Directory** to `web` and leave the other build settings alone: `web/vercel.json` has them.
- Add the setting `PILOT_CODE` under **Environment Variables**, a code of 6 or more letters and numbers, and deploy again.
- The auto voice works only for people with the pilot code. A link that ends in `#code=THE-CODE` fills it in for them. Without `PILOT_CODE` it is off. It uses the unofficial `edge-tts`, so keep it to a small test.

## Licence

This app is under the [MIT License](LICENSE). Fonts are under the SIL Open Font License and icons (Tabler Icons) under the MIT License, both included in `public/fonts/`.

Facebook, YouTube, TikTok, Instagram and other names and logos belong to their owners. This project is not connected with them, or approved or sponsored by them.
