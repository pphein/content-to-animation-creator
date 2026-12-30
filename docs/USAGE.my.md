<!-- Made by tools/docs.mjs from the app itself. Do not edit it here: run npm run docs. -->

# App အသုံးပြုနည်း

[English](USAGE.md)

Script ထဲမှာ ထည့်လို့ရသမျှ အားလုံးကို နမူနာတစ်ခုစီနဲ့ ပြထားပါတယ်။ App ထဲက **Format guide** မှာ ဒီနမူနာတွေကို လှုပ်ရှားပြပြီး ထည့်ဖို့ ခလုတ်လည်း ပါပါတယ်။ App ကို install လုပ်နည်းက [README](../README.md) မှာ ရှိပါတယ်။

- [Video လုပ်နည်း](#make-a-video)
- [App အကြောင်း](#the-app)
- [ဖြတ်လမ်းများ](#shortcuts)
- [အခြေခံ](#basics)
- [စာထဲက setting များ](#settings-in-the-text)
- [Scene တစ်ခုထဲမှာ block အများကြီး](#several-blocks-in-one-scene)
- [စာထဲက icon နဲ့ ပုံများ](#icons-and-drawings-in-text)
- [တိရစ္ဆာန်အသံများ](#animal-sounds)
- [အရောင်များ](#colors)
- [Code](#code)
- [လှုပ်ရှားတဲ့ပုံများ](#moving-drawings)
- [လုပ်ဆောင်ချက်များ](#actions)
- [ကာတွန်းများ](#cartoons)
- [စကားပြောခန်း](#dialogue)
- [ပုံကြမ်းများ (diagram)](#diagrams)
- [ဓာတ်ပုံများ](#pictures)
- [စီးပွားရေးနဲ့ trend များ](#business-and-trends)
- [ခေါင်းစဉ်များ](#topics)
- [ဘောလုံး](#football)
- [နောက်ခံများ](#backgrounds)
- [Theme, pattern, style နဲ့ font များ](#themes-patterns-styles-and-fonts)
- [Transition နဲ့ season များ](#transitions-and-seasons)
- [Template များ](#templates)
- [ကီးဘုတ်](#keyboard)
- [တစ်ခုခု မှားသွားရင်](#if-something-goes-wrong)

<a id="make-a-video"></a>

## Video လုပ်နည်း

1. **Video အသစ် စပါ။** New video ကို နှိပ်ပါ။ ဈေးရောင်းဖို့၊ ပွဲတော်၊ trend၊ chat ဒါမှမဟုတ် သင်ခန်းစာအတွက် template တစ်ခု ရွေးပါ။ Blank နဲ့လည်း စနိုင်ပါတယ်။
2. **Script ရေးပါ။** ဘယ်ဘက်မှာ စာကို ပြင်ပါ။ Preview က cursor ရှိတဲ့နေရာကို လိုက်ပြပါတယ်။ Chat ပုံစံ ပြောင်းဖို့ viber, whatsapp, telegram, instagram, sms ဒါမှမဟုတ် imessage လို့ ရေးပါ။
3. **ကိုယ့်ဓာတ်ပုံတွေ ထည့်ပါ။** Picture ကို နှိပ်ပြီး ဓာတ်ပုံတွေ ထည့်ပါ။ Insert က ပုံကို chat ထဲ ပို့ပေးတယ်၊ ဒါမှမဟုတ် scene တစ်ခုအဖြစ် ထည့်ပေးတယ်။ Insert all က grid ဒါမှမဟုတ် gallery လို ကိုယ်ရွေးတဲ့ပုံစံနဲ့ အားလုံးကို အတူတူ ထည့်ပေးပါတယ်။
4. **Format guide မှာ ကြည့်ပါ။** Block တိုင်းအတွက် အသင့်သုံး နမူနာတွေ ရှိပါတယ်။ Group၊ code၊ လှုပ်ရှားတဲ့ပုံ၊ တိရစ္ဆာန်အသံ၊ လုပ်ဆောင်ချက်၊ စကားပြောခန်း၊ picture grid နဲ့ gallery၊ chat၊ quiz၊ ကံစမ်းဘီး၊ trend၊ အထူးဈေး စသဖြင့်ပါ။ နမူနာပေါ် mouse တင်ရင် လှုပ်ရှားပြပါတယ်။ Insert က ကိုယ့်စာထဲ ထည့်ပေးပါတယ်။
5. **/ ဒါမှမဟုတ် @ ရိုက်ပြီး ရွေးပါ။** စာကြောင်းအစမှာ / ရိုက်ရင် guide မဖွင့်ဘဲ block တွေ ထည့်လို့ရပါတယ်။ Scene တစ်ခုကို ပြောင်းဖို့ @ ရိုက်ပါ။ ဥပမာ @theme က အရောင်၊ @time က ကြာချိန်ပါ။ ရှာဖို့ /quiz ဒါမှမဟုတ် @th လို ဆက်ရိုက်ပါ။ Script အပေါ်က / နဲ့ @ ခလုတ်တွေကလည်း အတူတူပါပဲ။
6. **Documentation ကို ဖတ်ပြီး စမ်းကြည့်ပါ။** အပေါ်က Documentation ကို နှိပ်ပါ။ အားလုံးကို နမူနာတွေနဲ့ ရှင်းပြထားပါတယ်။ ရှာတဲ့နေရာမှာ စကားလုံး၊ / ဒါမှမဟုတ် @ ရိုက်ပါ။ နမူနာပေါ်က ပြင်ပြီး ကြည့်ရန် ကို နှိပ်ပြီး ပြင်ကြည့်ရင် video ကို မြင်ရပါတယ်၊ ကိုယ့် script က မပြောင်းပါဘူး။ English ဒါမှမဟုတ် မြန်မာကို အပေါ်မှာ ရွေးပါ။
7. **ဒီဇိုင်း ရွေးပါ။** Design tab မှာ အရောင်၊ style၊ font၊ scene transition၊ season effect တွေနဲ့ ကိုယ့် brand နာမည်၊ logo ထည့်ဖို့ နေရာ ရှိပါတယ်။
8. **အသံ ထည့်ပါ။** Sound tab မှာ Auto voice for all scenes ကို နှိပ်ပါ။ ကိုယ်တိုင် အသံသွင်းချင်ရင် scene တစ်ခု ရွေးပြီး R ကို နှိပ်ပါ။ သီချင်းလည်း ဒီ tab မှာပဲ ရှိပါတယ်။
9. **စစ်ကြည့်ပါ။** Play ဒါမှမဟုတ် Space ကို နှိပ်ပါ။ စာရင်းထဲက scene ကို နှိပ်ရင် အဲဒီ scene နဲ့ သူ့စာဆီ ရောက်သွားပါတယ်။
10. **Video ထုတ်ပါ။** Preview အပေါ်မှာ portrait, landscape, square ဒါမှမဟုတ် feed ကို ရွေးပါ။ ပြီးရင် Export MP4 ကို နှိပ်ပြီး tab ကို ဖွင့်ထားပါ။ ပြီးသွားတာနဲ့ video ကို download လုပ်ပေးပါတယ်။
11. **Post တင်ပါ။** Post text က post အတွက် စာနဲ့ hashtag တွေ ရေးပေးပါတယ်။ Swipe post က scene တစ်ခုစီကို ပုံတစ်ပုံစီ လုပ်ပေးပါတယ်။

ဒီအဆင့်တွေကို video တိုလေးနဲ့ ကြည့်ဖို့ app ထဲက **Watch me** ကို နှိပ်ပါ။

<a id="the-app"></a>

## App အကြောင်း

### ရေးသားခြင်း

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **New video** | Blank ဒါမှမဟုတ် template တစ်ခုနဲ့ စပါတယ် |
| **Insert** | Script အပေါ်က ခလုတ်တွေက block တစ်မျိုးစီရဲ့ နမူနာကို ထည့်ပေးပါတယ်။ Business မှာ နောက်ထပ် menu ရှိပါတယ် |
| **Find** | Script ထဲမှာ ရှာပြီး အစားထိုးပါတယ် (Ctrl+F, Ctrl+H) |
| **Format guide** | Block တိုင်းကို preview နဲ့ Insert ခလုတ်တို့နဲ့ ပြထားပါတယ်။ Copy for AI က ညွှန်ကြားချက်တွေကို copy ယူပေးလို့ AI chat ကို script ရေးခိုင်းနိုင်ပါတယ် |
| **/ and @** | Block အားလုံးနဲ့ scene ရဲ့ setting အားလုံးကို စာရင်းပြပါတယ်။ စာကြောင်းအစမှာ ရိုက်ရင်လည်း အတူတူပါပဲ၊ ဖြတ်လမ်းများ မှာ ကြည့်ပါ |
| **Suggestions** | စာရိုက်နေတုန်း : က icon နဲ့ ပုံတွေကို၊ { က အရောင်တွေကို ရှာပေးပါတယ် |
| **Delete** | Video တွေကို သူတို့ရဲ့ အသံသွင်းချက်တွေနဲ့အတူ အပြီးဖျက်ပါတယ် |

### Preview ရဲ့ အပေါ်နဲ့ အောက်

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **Portrait, Landscape, Square, Feed** | Video ရဲ့ ပုံသဏ္ဌာန်: 9:16, 16:9, 1:1 ဒါမှမဟုတ် 4:5။ အချိန်မရွေး ပြောင်းနိုင်ပါတယ် |
| **Play** | ဒီနေရာကနေ ဖွင့်ပါတယ် (Space) |
| **Scenes** | Scene အားလုံးနဲ့ သူတို့ရဲ့ ကြာချိန်။ တစ်ခုကို နှိပ်ရင် အဲဒီ scene နဲ့ သူ့စာဆီ ရောက်ပါတယ် |

### Scene တစ်ခုရဲ့ အသံ

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **Auto voice** | ဒီ scene ကို ဖတ်ပေးပါတယ်။ Sound tab က Auto voice for all scenes က video တစ်ခုလုံးကို ဖတ်ပေးပါတယ် |
| **Record** | ကိုယ့်အသံကို သွင်းပါတယ် (R)။ နောက်တစ်ခု ပေါ်စေချင်တဲ့အချိန်တိုင်း Space ကို နှိပ်ပါ |
| **Use audio file** | ရှိပြီးသား အသံဖိုင်ကို သုံးပါတယ် |
| **Voice color, Tone** | အသံသွင်းထားတာကို ပြောင်းလဲပေးပါတယ်။ Listen က ဖွင့်ပြပြီး Original voice က မူလအသံကို ပြန်ယူပေးပါတယ် |
| **Scene time** | Scene က ဘယ်နှစက္ကန့် ကြာမလဲ။ Automatic က ပုံမှန်ကြာချိန်ကို ပြန်သွားပါတယ် |

### ဒီဇိုင်း

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **Colors, Background color, Pattern, Style, Font** | Video တစ်ခုလုံးရဲ့ ပုံစံ။ စာရင်းတွေက အောက်မှာ ရှိပါတယ် |
| **Scene transition** | Scene တွေ ဘယ်လိုပြောင်းမလဲ |
| **Season effect** | Video နောက်ခံမှာ လှုပ်ရှားနေတဲ့ အရာလေးတွေ။ Use its colors က လိုက်ဖက်တဲ့ theme ကို ပြောင်းပေးပါတယ် |
| **Captions** | Word by word က ဖတ်နေတဲ့ စကားလုံးကို တစ်လုံးချင်း လင်းပြပါတယ် |
| **Loop ending** | အဆုံးကနေ ပထမဆုံးပုံကို ပြန်ရောက်ပါတယ် |
| **Series** | Day 1/30 လို နံပါတ်။ Make next part က ဒီပုံစံအတိုင်း နောက် video ကို စပေးပါတယ် |
| **Preview guide** | ဖုန်း app တွေရဲ့ ခလုတ်နေရာတွေကို ပြပါတယ်။ ထုတ်ထားတဲ့ video ထဲမှာ ဘယ်တော့မှ မပါပါဘူး |
| **Brand name, Logo** | Scene တိုင်းမှာ ပြပါတယ်။ နေရာ ရွေးနိုင်ပြီး watermark အဖြစ်လည်း ထားနိုင်ပါတယ် |
| **Code font size** | Code block အားလုံးအတွက် |

### အသံ

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **Auto voice, Speed, Pitch** | Script ကို ဖတ်ပေးတဲ့ အသံ |
| **Auto sync** | စာ ပြောင်းသွားရင် အလိုအလျောက်အသံကို ပြန်လုပ်ပေးပါတယ် |
| **Pronunciation** | Auto voice မှားဖတ်တဲ့ စကားလုံးတွေကို ဘယ်လိုဖတ်ရမလဲ |
| **Music, Music volume** | Calm, Focus, Upbeat ဒါမှမဟုတ် ကိုယ့်ဖိုင်။ စကားပြောနေချိန်မှာ အသံတိုးသွားပါတယ် |
| **Change on the beat** | Scene တွေက သီချင်းစည်းချက်နဲ့ ပြောင်းပါတယ် |
| **Sound effects** | Scene နဲ့ အရာတွေ ပေါ်လာချိန်မှာ အသံညင်သာလေးတွေ။ တိရစ္ဆာန်အသံတွေက ဒီ setting နဲ့ မဆိုင်ပါဘူး |

### အပြီးသတ်ခြင်း

| နေရာ | ဘာလုပ်ပေးလဲ |
|---|---|
| **Export MP4** | Video ကို လုပ်ပြီး download လုပ်ပေးပါတယ်။ Save က app ထဲမှာ သိမ်းပေးပြီး Thumbnail က ပထမဆုံးပုံကို download လုပ်ပေးပါတယ် |
| **Post text** | TikTok, Instagram ဒါမှမဟုတ် Facebook အတွက် စာနဲ့ hashtag တွေ |
| **Swipe post** | Scene တစ်ခုစီရဲ့ ပုံ။ လူတွေ ဘေးကို ပွတ်ဆွဲကြည့်တဲ့ post အတွက်ပါ |

<a id="shortcuts"></a>

## ဖြတ်လမ်းများ

Script ထဲမှာ စာကြောင်းအစတွင် `/` ဒါမှမဟုတ် `@` ရိုက်ပါ၊ ဒါမှမဟုတ် အပေါ်က **/** နဲ့ **@** ခလုတ်တွေကို နှိပ်ပါ။ ရှာဖို့ `/quiz` လို ဆက်ရိုက်ပါ။ **↑ ↓** နဲ့ ရွေး၊ **Enter** ဒါမှမဟုတ် **Tab** နဲ့ ထည့်ပြီး **Esc** နဲ့ ပိတ်ပါ။

ဒီစာမျက်နှာက ရှာဖွေတဲ့အကွက်မှာ `/` ဒါမှမဟုတ် `@` ရိုက်ပြီး တစ်ခုကို ရွေးရင် သူ့နမူနာဆီ ရောက်သွားပါတယ်။

### Block များ: `/`

`motion`, `dialogue` ဒါမှမဟုတ် `picture` block ထဲမှာတော့ `/` က ပုံတွေ၊ ဇာတ်ကောင်တွေ ဒါမှမဟုတ် ကိုယ့်ဓာတ်ပုံတွေကို စာရင်းပြပါတယ်။

| ရိုက်ရန် | ဘာထည့်ပေးလဲ | အစစာကြောင်း |
|---|---|---|
| `/heading` | Scene အသစ် | `##` |
| `/motion` | လှုပ်ရှားတဲ့ပုံများ | `` ```motion `` |
| `/action` | တစ်ယောက်ယောက်က တစ်ခုခု လုပ်နေတယ် | `` ```motion `` |
| `/dialogue` | ဇာတ်ကောင်တွေ စကားပြောတယ် | `` ```dialogue `` |
| `/flow` | အကွက်နဲ့ မြှားများ | `` ```flow `` |
| `/sequence` | အစဉ်လိုက် message များ | `` ```sequence `` |
| `/array` | ရွေ့လျားတဲ့ အကွက်များ | `` ```array `` |
| `/picture` | ကိုယ့်ဓာတ်ပုံ ဒါမှမဟုတ် screenshot | `` ```picture `` |
| `/stats` | တဖြည်းဖြည်း တက်လာတဲ့ ဂဏန်းကြီးများ | `` ```stats `` |
| `/chart` | Bar, column, line ဒါမှမဟုတ် pie chart | `` ```chart `` |
| `/timeline` | ရက်စွဲနဲ့ အစီအစဉ်များ | `` ```timeline `` |
| `/compare` | အရင်နဲ့ အခု လို နှစ်ဖက်ယှဉ်ပြခြင်း | `` ```compare `` |
| `/testimonial` | ဖောက်သည်တစ်ယောက်ရဲ့ စကား | `` ```testimonial `` |
| `/cta` | ခလုတ်ပါတဲ့ ဖိတ်ခေါ်ချက် | `` ```cta `` |
| `/process` | Workflow: မြှားတွေနဲ့ အဆင့်များ | `` ```process `` |
| `/cycle` | Workflow: ပြန်ကျော့တဲ့ အဆင့်များ | `` ```cycle `` |
| `/lanes` | Workflow: ဘယ်အဖွဲ့က ဘာလုပ်လဲ | `` ```lanes `` |
| `/kanban` | Workflow: လုပ်ရန်၊ လုပ်နေဆဲ၊ ပြီးပြီ လို board | `` ```kanban `` |
| `/checklist` | Workflow: အမှန်ခြစ် ပေါ်လာတဲ့ အချက်များ | `` ```checklist `` |
| `/funnel` | Marketing: ကြည့်သူကနေ ဖောက်သည်အထိ | `` ```funnel `` |
| `/features` | Marketing: icon တွေနဲ့ အကျိုးကျေးဇူးများ | `` ```features `` |
| `/pricing` | Marketing: plan နဲ့ ဈေးနှုန်းများ | `` ```pricing `` |
| `/offer` | Marketing: ဈေးဟောင်းနဲ့ ဈေးသစ် | `` ```offer `` |
| `/announce` | Marketing: သတင်း၊ ဆိုင်ဖွင့်ပွဲ ဒါမှမဟုတ် ပိတ်ရက် | `` ```announce `` |
| `/event` | Marketing: ရက်စွဲနဲ့ နေရာပါတဲ့ ဖိတ်စာ | `` ```event `` |
| `/product` | Marketing: ဓာတ်ပုံနဲ့ ဈေးပါတဲ့ ကိုယ့်ပစ္စည်း | `` ```product `` |
| `/hook` | Trend: ပထမစက္ကန့်တွေအတွက် စာလုံးကြီးများ | `` ```hook `` |
| `/poll` | Trend: comment မှာ ရွေးခိုင်းခြင်း | `` ```poll `` |
| `/quiz` | Trend: မေးခွန်း၊ အချိန်မှတ်နဲ့ အဖြေ | `` ```quiz `` |
| `/comment` | Trend: comment တစ်ခုကို ပြန်ဖြေခြင်း | `` ```comment `` |
| `/chat` | Trend: ဖုန်းထဲက message များ။ chat viber လို app နာမည် ထည့်နိုင်ပါတယ် | `` ```chat `` |
| `/chat messenger` | Messenger ပုံစံ chat | `` ```chat messenger `` |
| `/chat viber` | Viber ပုံစံ chat | `` ```chat viber `` |
| `/chat whatsapp` | WhatsApp ပုံစံ chat | `` ```chat whatsapp `` |
| `/chat telegram` | Telegram ပုံစံ chat | `` ```chat telegram `` |
| `/chat instagram` | Instagram ပုံစံ chat | `` ```chat instagram `` |
| `/chat sms` | SMS ပုံစံ chat | `` ```chat sms `` |
| `/chat imessage` | iMessage ပုံစံ chat | `` ```chat imessage `` |
| `/follow` | Trend: like, share, follow လုပ်ခိုင်းခြင်း | `` ```follow `` |
| `/recap` | Instagram: လတစ်လအတွက် တစ်မျက်နှာ | `` ```recap `` |
| `/ask` | Instagram: မေးခွန်း sticker နဲ့ ကိုယ့်အဖြေ | `` ```ask `` |
| `/slider` | Instagram: slider sticker | `` ```slider `` |
| `/challenge` | ကိုယ်ပိုင် trend: စည်းမျဉ်းနဲ့ hashtag | `` ```challenge `` |
| `/blank` | ကိုယ်ပိုင် trend: ဖြည့်ရမယ့် ဝါကျ | `` ```blank `` |
| `/spin` | ကိုယ်ပိုင် trend: ရွေးချယ်စရာတစ်ခုမှာ ရပ်တဲ့ ဘီး | `` ```spin `` |
| `/tier` | ကိုယ်ပိုင် trend: အကောင်းဆုံးကနေ အဆိုးဆုံးအထိ | `` ```tier `` |
| `/top` | Trend: နံပါတ် 1 အထိ ပြောင်းပြန်ရေတွက်ခြင်း | `` ```top `` |
| `/word` | အင်္ဂလိပ်စာ: စကားလုံးတစ်လုံးကို အသံထွက်၊ အဓိပ္ပာယ်၊ ဥပမာနဲ့ | `` ```word `` |
| `/phrases` | အင်္ဂလိပ်စာ: နားထောင်ပြီး လိုက်ဆိုရမယ့် စကားစုများ | `` ```phrases `` |
| `/mistake` | အင်္ဂလိပ်စာ: အမှားနဲ့ အမှန် | `` ```mistake `` |
| `/dialogue english` | အင်္ဂလိပ်စာ: ဇာတ်ကောင်တွေက အင်္ဂလိပ်အသံနဲ့ ပြောတယ် | `` ```dialogue english `` |
| `/match` | ဘောလုံး: ပွဲရလဒ်၊ ဂိုးနဲ့ ကတ်များ | `` ```match `` |
| `/league` | ဘောလုံး: badge ပါတဲ့ အမှတ်ပေးဇယား | `` ```league `` |
| `/lineup` | ဘောလုံး: ကွင်းထဲက ကစားသမား ၁၁ ယောက် | `` ```lineup `` |
| `/fixtures` | ဘောလုံး: လာမယ့် ပွဲစဉ် ဒါမှမဟုတ် ရလဒ်များ | `` ```fixtures `` |
| `/swot` | Marketing: အားသာချက်၊ အားနည်းချက် စသဖြင့် | `` ```swot `` |
| `/title` | အဖွင့် scene | `#` |
| `/list` | တစ်ခုပြီးမှ တစ်ခု ပေါ်တယ် | `-` |
| `/numbers` | နံပါတ်တပ်ထားတဲ့ အဆင့်များ | `1.` |
| `/quote` | စာကြီးတစ်ကြောင်း | `>` |
| `/table` | ကော်လံ 2 ခု ဒါမှမဟုတ် 3 ခု | `\| A \| B \|` |
| `/scene` | ခေါင်းစဉ်မပါတဲ့ scene အသစ် | `---` |
| `/group` | Scene တစ်ခုထဲမှာ block အများကြီး | `@group` |
| `/code` | အရောင်တွေနဲ့ code | `` ```js `` |
| `/settings` | ဒီ scene ရဲ့ အရောင်နဲ့ ပုံစံ | `@` |

### Setting များ: `@`

`motion`, `flow` ဒါမှမဟုတ် `sequence` block ထဲမှာ `@wait` တစ်ခုပဲ သုံးလို့ရပါတယ်။

| ရိုက်ရန် | ဘာထည့်ပေးလဲ | အစစာကြောင်း |
|---|---|---|
| `@theme` | ဒီ scene ရဲ့ အရောင်များ | `@theme` |
| `@background` | ဒီ scene အတွက် ကြိုက်တဲ့အရောင် | `@background #0E4430` |
| `@pattern` | ဒီ scene ရဲ့ နောက်ခံ pattern | `@pattern` |
| `@place` | ဒီ scene နောက်က ပန်းချီနေရာ၊ ဥပမာ စာသင်ခန်း | `@place` |
| `@style` | ဒီ scene ရဲ့ style | `@style` |
| `@transition` | ဒီ scene ဘယ်လို ဝင်လာမလဲ | `@transition` |
| `@season` | ဒီ scene နောက်မှာ နှင်း၊ မီးပုံး၊ အသည်း ဒါမှမဟုတ် confetti | `@season` |
| `@font` | ဒီ scene ဒါမှမဟုတ် group ထဲက နောက် block ရဲ့ font | `@font` |
| `@time` | ဒီ scene ကြာမယ့် စက္ကန့် | `@time` |
| `@wait` | Group ထဲက နောက် block မတိုင်ခင် ခဏရပ်မယ့် စက္ကန့် | `@wait` |
| `@group` | Scene တစ်ခုထဲမှာ block အများကြီး | `@group` |
| `@end` | Group ရဲ့ အဆုံး | `@end` |
| `@view` | နောက် block ကို ပြရုံပဲ ပြပြီး အသံထွက် မဖတ်ပါ | `@view` |

<a id="basics"></a>

## အခြေခံ

စာပိုဒ်တွေက ကိုယ်ပြောမယ့် စကားပါ။ ကျန်တာအားလုံးက လူတွေ မြင်ရမယ့် အရာတွေပါ။

**အဖွင့် scene (Opening scene)။** # တစ်ခုက ခေါင်းစဉ်ကြီး ဖြစ်စေပါတယ်။

````text
# **Cache** ဆိုတာ ဘာလဲ?
````

**ခေါင်းစဉ်နဲ့ script (Heading and script)။** ## က scene အသစ် စပေးပါတယ်။ စာပိုဒ်တွေက ကိုယ်ပြောမယ့် စကားဖြစ်ပြီး caption လည်း ဖြစ်လာပါတယ်။

````text
## Server

Server က request ကို လက်ခံပါတယ်။

> Request တိုင်းမှာ **response** ရှိတယ်
````

**စာရင်း (List)။** တစ်ခုပြီးမှ တစ်ခု ပေါ်လာပါတယ်။ နံပါတ်အတွက် 1. 2. 3. သုံးပါ။

````text
## Tips

- Code ကို ဖတ်ပါ
- `git status` ကြည့်ပါ
- Test ရေးပါ
````

**ဇယား (Table)။** အတန်းတွေ တစ်တန်းချင်း ပေါ်လာပါတယ်။ ကော်လံ 2 ခု ဒါမှမဟုတ် 3 ခု သုံးပါ။

````text
| Stack | Queue |
|---|---|
| LIFO | FIFO |
| push / pop | enqueue / dequeue |
````

**Scene ကြာချိန် (Scene time)။** @time က scene တစ်ခု ဘယ်နှစက္ကန့် ကြာမလဲ သတ်မှတ်ပါတယ် (2 ကနေ 300)။ ခေါင်းစဉ်အောက်မှာ၊ ဒါမှမဟုတ် စာပိုဒ် ဒါမှမဟုတ် block အောက်မှာ ရေးပါ။ အသံက ပိုရှည်ရင် ဘယ်တော့မှ မဖြတ်ပါဘူး။

````text
## ခဏ စဉ်းစားကြည့်ပါ
@time 8

- API ဆိုတာ ဘာလဲ?
- ဘယ်မှာ သုံးလဲ?
````

**စာကြီး (Big statement)။** --- က ခေါင်းစဉ်မပါတဲ့ scene ကို စပေးပါတယ်။

````text
---

> တစ်ခါ ရေး၊ **အမြဲ သုံး**
````

<a id="settings-in-the-text"></a>

## စာထဲက setting များ

တစ်ခုစီကို စာကြောင်းသီးသန့် ရေးပါ။ `@time`, `@theme` နဲ့ ပုံစံပိုင်းဆိုင်ရာ တခြား setting တွေကို ခေါင်းစဉ်အောက်မှာ ရေးပါ။ အဲဒီ scene ကိုပဲ ပြောင်းပါတယ်။

| Setting | ဘာလုပ်ပေးလဲ |
|---|---|
| `@time 8` | Scene က 8 စက္ကန့် ကြာပါတယ် (2 ကနေ 300)။ အသံက ပိုရှည်ရင် ဘယ်တော့မှ မဖြတ်ပါဘူး |
| `@wait 2` | Group ထဲမှာ၊ ဒါမှမဟုတ် motion, flow, sequence block ထဲမှာ 0.5 ကနေ 30 စက္ကန့်အထိ ခဏရပ်ခြင်း |
| `@group` … `@end` | Scene တစ်ခုထဲမှာ block အများကြီး။ `@group view` က အသံထွက်မဖတ်ဘဲ ပြပါတယ် |
| `@view` | နောက် block ကို အသံထွက်မဖတ်ဘဲ ပြပါတယ် |
| `@theme ocean` | အရောင်များ။ [Theme များ](#themes-patterns-styles-and-fonts) မှာ ကြည့်ပါ |
| `@background #0E4430` | ကြိုက်တဲ့ နောက်ခံအရောင် |
| `@pattern`, `@style`, `@font` | နာမည်တွေက အဲဒီစာရင်းတွေထဲမှာပါပဲ |
| `@transition zoom` | ဒီ scene ဘယ်လို စမလဲ။ [Transition နဲ့ season များ](#transitions-and-seasons) မှာ ကြည့်ပါ |
| `@season thingyan` | Season effect တစ်ခု။ `@season none` က ဖယ်ပေးပါတယ် |

<a id="several-blocks-in-one-scene"></a>

## Scene တစ်ခုထဲမှာ block အများကြီး

**Scene တစ်ခုထဲမှာ block အများကြီး (Several blocks in one scene)။** @group နဲ့ @end ကြားက အရာအားလုံးက scene တစ်ခုထဲမှာပဲ ရှိပါတယ်။ Block တွေက တစ်ခုပြီးတစ်ခု ပေါ်လာပါတယ်။

````text
## Login လုပ်ပုံ

@group

```motion
girl typing: မြမြ
```

- Password ရိုက်
- Server က စစ်

```js
if (ok) login();
```

@end
````

**Block တစ်ခုစီအတွက် တစ်ခုခု ပြောပါ (Say something for each block)။** စာပိုဒ်ကို သူ့အောက်က block ပေါ်လာချိန်မှာ ပြောပါတယ်။

````text
## Cache

@group

Cache က data ကို ခဏ သိမ်းထားပါတယ်။

```motion
cache: Cache
```

Code နဲ့ ဒီလို ရေးပါတယ်။

```js
cache.set("user", su);
cache.get("user");
```

@end
````

**Block မတိုင်ခင် ခဏစောင့်ပါ (Wait before a block)။** @wait 2 က နောက် block မပေါ်ခင် 2 စက္ကန့် ရပ်ပါတယ်။ 0.5 ကနေ 30 စက္ကန့် သုံးပါ။ ရပ်နေချိန်မှာ auto voice က တိတ်နေပါတယ်။

````text
## အဖြေက ဘာလဲ

@group
> 2 + 3 × 4 = ?

@wait 3
- :check: 14 ပါ
@end
````

**Motion ဒါမှမဟုတ် flow ထဲမှာ ခဏစောင့်ပါ (Wait inside motion or flow)။** Block ထဲမှာ @wait ကို စာကြောင်းသီးသန့် ရေးပါ။ ခဏရပ်ပြီးမှ နောက်စာကြောင်း ပေါ်လာပါတယ်။

````text
## Server ဆီ သွားပုံ

@group
```motion
laptop: Browser
@wait 2
server: Server
```

```flow
Browser -> Server: request
@wait 2
Server -> Browser: response
```
@end
````

**Block တစ်ခုအတွက် font (A font for one block)။** Group ထဲမှာ block ရဲ့ အပေါ်မှာ @font ရေးရင် အဲဒီ block ပဲ ပြောင်းပါတယ်။ ခေါင်းစဉ်အောက်မှာ ရေးရင် scene တစ်ခုလုံး ပြောင်းပါတယ်။

````text
## စကားပုံ

@group
@font handwriting
> Practice makes **perfect**.

- နေ့တိုင်း လေ့ကျင့်ပါ
- အမှားကနေ သင်ယူပါ
@end
````

**ပြရုံပဲ ပြ၊ မဖတ်နဲ့ (Only show, do not read)။** Auto voice က စာရင်း၊ quote နဲ့ စကားပြောခန်းတွေကို ဖတ်ပါတယ်။ ပြရုံပဲ ပြချင်ရင် အပေါ်မှာ @view ရေးပါ။ Group တစ်ခုလုံးအတွက် @group view ရေးပါ။

````text
## Git

@group

Command သုံးခုကို မှတ်ထားပါ။

@view
- git add
- git commit
- git push

```motion
boy typing: Aung
```

@end
````

<a id="icons-and-drawings-in-text"></a>

## စာထဲက icon နဲ့ ပုံများ

စာထဲ ဘယ်နေရာမှာမဆို `:name:` လို့ ရေးပါ။

**Icon ကို bullet အဖြစ် သုံးခြင်း (Icon as a bullet)။** စာရင်းရဲ့ စာကြောင်းအစမှာ icon ကို အရင်ထည့်ပါ။

````text
## Password

- :check: ရှည်ရှည် ထားပါ
- :shield: 2FA ဖွင့်ပါ
- :x: နာမည် မသုံးပါနဲ့
````

**အကွက်ထဲက icon များ (Icons in boxes)။** Icon ကို တစ်ခါပဲ ရေးပါ။ အဲဒီနောက် နာမည်တစ်ခုတည်း ရေးရင်လည်း ဒီအကွက်ကိုပဲ ဆိုလိုပါတယ်။

````text
```flow
:user: User -> :server: Server: request
Server -> :database: Database: query
```
````

**စာထဲက icon များ (Icons in text)။** ခေါင်းစဉ်၊ quote၊ ဇယားနဲ့ မှတ်စုတွေမှာလည်း ရပါတယ်။ အသံက icon တွေကို ကျော်သွားပါတယ်။

````text
# :rocket: **Deploy** လုပ်မယ်
````

**စာလုံးနဲ့ ဂဏန်းများ (Letters and numbers)။** စာလုံးတစ်လုံး၊ 0 ကနေ 20 အထိ ဂဏန်း၊ ဒါမှမဟုတ် 30, 40 ကနေ 100 အထိကို အင်္ဂလိပ်လို ဒါမှမဟုတ် မြန်မာလို ရေးနိုင်ပါတယ်။ Colon ရှေ့က “letter” နဲ့ “number” ဆိုတဲ့ စကားလုံးတွေကို မရေးလည်း ရပါတယ်။

````text
```motion
letter A: Apple
letter က: ကကြီး
number 7: Seven
၃: သုံး
```
````

**ပုံတွေနဲ့ အက္ခရာ (Alphabet with pictures)။** စာလုံးတစ်လုံးနဲ့ အဲဒီစာလုံးနဲ့ စတဲ့ အရာတစ်ခု။

````text
```flow
:letter-b: B -> :banana: Banana
:letter-c: C -> :camel: Camel
```
````

**Flow ဒါမှမဟုတ် sequence ထဲမှာ (In a flow or sequence)။** အကွက်နာမည်ရှေ့မှာ :name: ရေးပါ။ နာမည်တူ icon ရှိရင် -pic ထည့်ပါ။ :cat: က icon ဖြစ်ပြီး :cat-pic: က ပုံပါ။

````text
```flow
:egg-pic: Egg -> :dinosaur: Dinosaur: hatched
Dinosaur -> :bird: Bird: became
```
````

**Motion block ထဲမှာ (In a motion block)။** စာကြောင်းတစ်ကြောင်းမှာ ပုံတစ်ပုံ၊ နာမည်ဘေးမှာ colon မလိုပါဘူး။

````text
```motion
dinosaur: ဒိုင်နိုဆော
whale: ဝေလငါး
bee: ပျား
```
````

**အသံပါတဲ့ တိရစ္ဆာန် (An animal with its sound)။** တိရစ္ဆာန်တွေက ပုံမှန်မှာ အသံမထွက်ပါဘူး။ နောက်မှာ (sound) ရေးရင် ပေါ်လာချိန်မှာ အသံကြားရပါတယ်။

````text
```motion
snake: မြွေ
cow: နွား (sound)
```
````

**စာရင်း ဒါမှမဟုတ် စာထဲက အသံများ (Sounds in a list or text)။** Icon ရဲ့ နောက်မှာ ကပ်ပြီး၊ ဒါမှမဟုတ် 🐍 လို emoji ရဲ့ နောက်မှာ (sound) ရေးပါ။

````text
## ဘယ်သူ့ အသံလဲ

- :duck:(sound) ဘဲ
- 🐸(sound) ဖား
- :snake: မြွေ
````

**2D ဒီဇိုင်း (The 2D design)။** ဘယ်ပုံနာမည်နောက်မှာမဆို -v2 ရေးပါ။ Sticker လို အနားသတ်မျဉ်း၊ အရိပ်နဲ့ အဖြူရောင်အနား ပါလာမယ်။ စာနဲ့ အကွက်ထဲမှာလည်း :rocket-v2: လို ရေးလို့ရတယ်။

````text
```motion
dog-v2: ခွေးလေး
rocket-v2: Launch
```
````

**2D ဒီဇိုင်းနဲ့ လုပ်ဆောင်ချက်များ (Actions in the 2D design)။** ဇာတ်ကောင်နောက်မှာ ဒါမှမဟုတ် လုပ်ဆောင်ချက်နောက်မှာ -v2 ရေးပါ။ Dialogue မှာတော့ girl-v2 Su လို ဇာတ်ကောင်နောက်မှာ ရေးပါ။

````text
```motion
girl-v2 typing: Su
bear playing guitar-v2: Toddy
```
````

**Anime ဒီဇိုင်း (The anime design)။** -v3 ရေးပါ။ မျက်လုံးကြီးကြီး တောက်တောက်၊ ဆံပင်အမျှင်လေးတွေ၊ မျဉ်းပါးပါးနဲ့ အရိပ်ပြတ်ပြတ် ပါလာမယ်။ -v2 ရေးလို့ရတဲ့ နေရာတိုင်းမှာ ရေးလို့ရတယ်။

````text
```motion
girl-v3 typing: Su
lion-v3: ခြင်္သေ့
```
````

**Comic ဒီဇိုင်း (The comic design)။** Comic စာအုပ်ထဲကလို လူနဲ့ အရောင်များအတွက် -v4 ရေးပါ။ Cartoons tab မှာ ကြည့်ပါ။

````text
```motion
man-v4: ကိုကို
woman-v4 reading: စုစု
```
````

**Flashcard ထဲမှာ (In a flashcard)။** ဒီနာမည်တွေထဲက ဘယ်ဟာမဆို သူ့ပုံကို ပြပါတယ်။

````text
```motion
flashcard: dinosaur = ဒိုင်နိုဆော, zebra = မြင်းကျား, bee = ပျား
```
````

<details>
<summary>Icon 850 ခုလုံး</summary>

**System များ:** `server`, `database`, `cloud`, `api`, `cache`, `queue`, `balancer`, `network`, `router`, `world`, `container`, `docker`, `cpu`, `memory`, `disk`, `webhook`, `plug`, `firewall`, `storage`, `backup`, `servers`, `cluster`, `hub`, `mesh`, `cable`, `offline`, `cloud-up`, `cloud-down`, `cloud-lock`, `satellite`, `antenna`, `building`, `factory`, `stack`, `pipe`

**လူနဲ့ စက်ပစ္စည်းများ:** `user`, `users`, `robot`, `laptop`, `mobile`, `desktop`, `browser`, `wifi`, `team`, `add-user`, `admin`, `support`, `watch`, `tablet`, `tv`, `keyboard`, `mouse`, `printer`, `camera`, `microphone`, `headphones`, `gamepad`, `bluetooth`, `battery`, `usb`, `qrcode`

**Code:** `code`, `terminal`, `bug`, `branch`, `merge`, `commit`, `git`, `github`, `package`, `function`, `json`, `file`, `folder`, `test`, `deploy`, `rocket`, `tools`, `variable`, `binary`, `regex`, `loop`, `condition`, `window`, `component`, `puzzle`, `layers`, `fork`, `pull-request`, `history`, `schema`, `sql`, `csv`, `pdf`, `code-file`, `zip`, `comment`, `build`, `wrench`, `wand`, `notebook`, `markdown`

**Language နဲ့ tool များ:** `js`, `ts`, `python`, `react`, `node`, `go`, `rust`, `php`, `html`, `css`, `java`, `kotlin`, `swift`, `cpp`, `csharp`, `flutter`, `vue`, `angular`, `svelte`, `nextjs`, `laravel`, `django`, `tailwind`, `bootstrap`, `vite`, `graphql`, `mongodb`, `mysql`, `redux`, `firebase`, `supabase`, `npm`, `gitlab`, `vscode`, `nginx`, `terraform`, `openai`, `deno`, `prisma`, `wordpress`, `notion`, `trello`, `figma`

**Platform များ:** `aws`, `azure`, `google`, `cloudflare`, `linux`, `debian`, `ubuntu`, `windows`, `apple`, `android`, `chrome`, `firefox`, `youtube`, `facebook`, `tiktok`, `telegram`, `slack`, `vercel`, `stackoverflow`, `discord`, `instagram`, `linkedin`, `ansible`, `bitbucket`, `elastic`, `redhat`, `fedora`, `arch`, `mint`, `powershell`, `openvpn`, `sentry`

**DevOps နဲ့ SRE:** `pod`, `pods`, `serverless`, `automation`, `versions`, `activity`, `uptime`, `dashboard`, `radar`, `trace`, `logs`, `siren`, `alarm`, `lifebuoy`, `barrier`, `topology`, `ring`, `sitemap`, `switch`, `split`, `replace`, `rotate`, `prompt`, `script`, `www`, `temperature`, `headset`, `firstaid`, `server-cog`, `server-off`, `server-bolt`, `cloud-cog`, `cloud-check`, `cloud-computing`, `database-export`, `database-import`, `database-cog`, `shield-check`, `clipboard-check`, `git-compare`, `user-cog`, `user-code`, `users-group`

**ဘာသာစကား သင်ခန်းစာ:** `teacher`, `vocabulary`, `message-language`, `message-question`, `letters`, `letter-case`, `letter-a`, `spellcheck`, `highlight`, `flashcards`, `volume`, `speakerphone`, `raise-hand`, `repeat`, `daily`, `eraser`, `a-or-b`, `blockquote`

**အခြေအနေ:** `check`, `x`, `info`, `question`, `warning`, `ban`, `star`, `heart`, `flag`, `idea`, `target`, `clock`, `hourglass`, `fast`, `bolt`, `fire`, `thumb-up`, `thumb-down`, `circle-check`, `circle-x`, `loading`, `stopwatch`, `timer`, `calendar-check`, `bell-ring`, `gauge`, `pulse`, `happy`, `sad`, `new`, `crown`, `award`, `diamond`, `pin`, `alert`, `percent`, `infinity`

**လုံခြုံရေး:** `lock`, `unlock`, `key`, `shield`, `fingerprint`, `password`, `eye`, `eye-off`, `virus`, `certificate`, `shield-off`, `shield-lock`, `incognito`, `password-user`, `scan`, `safe`, `bomb`, `skull`, `id`, `face`, `secret`

**လုပ်ဆောင်ချက်များ:** `search`, `send`, `download`, `upload`, `refresh`, `sync`, `trash`, `edit`, `settings`, `link`, `copy`, `play`, `pause`, `stop`, `login`, `logout`, `plus`, `minus`, `save`, `cut`, `paste`, `clipboard`, `share`, `zoom-in`, `zoom-out`, `undo`, `redo`, `expand`, `shrink`, `move`, `swap`, `shuffle`, `left`, `right`, `arrow-up`, `arrow-down`, `enter`, `next`, `previous`, `call`, `pointer`, `hand`

**Data နဲ့ လေ့လာခြင်း:** `chart`, `up`, `down`, `table`, `list`, `sort`, `filter`, `tree`, `graph`, `hash`, `math`, `money`, `calendar`, `mail`, `message`, `bell`, `book`, `school`, `trophy`, `pie`, `line-chart`, `area-chart`, `dots-chart`, `report`, `calculator`, `abacus`, `function-math`, `sigma`, `pi`, `brain`, `ai`, `atom`, `flask`, `microscope`, `telescope`, `puzzle-piece`, `map`, `route`, `compass`, `certificate-2`, `pencil`, `notes`, `bookmark`, `article`, `quote`, `newspaper`, `language`, `presentation`, `wallet`, `card`, `cart`, `gift`, `truck`, `home`, `plane`, `car`

**Social media:** `trending`, `viral`, `live`, `reels`, `feed`, `story`, `carousel`, `photo`, `gallery`, `video`, `selfie`, `hearts`, `repost`, `reply`, `chat`, `comments`, `comment-heart`, `follow`, `unfollow`, `follower`, `verified`, `mention`, `poll`, `megaphone`, `gif`, `sticker`, `music`, `dance`, `twitter`, `whatsapp`, `messenger`, `snapchat`, `threads`, `pinterest`, `reddit`, `twitch`, `spotify`, `line-app`, `wechat`

**ပုံပြင်ပြောခြင်း:** `story-book`, `clapper`, `stage`, `masks`, `storyboard`, `scene`, `typewriter`, `feather`, `sparkles`, `hook`, `castle`, `campfire`, `tent`, `mountain`, `trees`, `moon`, `sun`, `rain`, `storm`, `snow`, `swords`, `treasure`, `dice`, `place`, `shoe`, `door`, `candle`, `broken-heart`, `confetti`, `balloon`, `flower`

**ဇာတ်ကောင်များ:** `man`, `woman`, `boy`, `baby`, `elder`, `friends`, `doctor`, `nurse`, `chef`, `detective`, `king`, `queen`, `knight`, `ghost`, `alien`, `cat`, `dog`, `paw`, `horse`, `fish`, `butterfly`, `walk`, `run`, `karate`, `yoga`, `praying`, `glasses`, `handshake`

**ခံစားချက်များ:** `smile`, `laugh`, `happy-tears`, `cry`, `angry`, `surprised`, `confused`, `nervous`, `bored`, `love`, `wink`, `crazy`, `silly`, `nerd`, `sick`, `silent`, `neutral`, `puzzled`, `sleep`

**ကလေးငယ်များအတွက်:** `kid`, `bottle`, `stroller`, `diaper`, `bed`, `bath`, `soap`, `tooth`, `shirt`, `sock`, `umbrella`, `toy-horse`, `ball`, `beach-ball`, `blocks`, `paint`, `brush`, `piano`, `merry-go-round`, `windmill`, `beach`, `pool`, `high-five`, `abc`, `one-two-three`, `shapes`, `one`, `two`, `three`, `four`, `five`, `rainbow`, `snowman`, `leaf`, `seedling`, `mushroom`, `pig`, `deer`, `bat`, `spider`, `apple-fruit`, `cherry`, `lemon`, `melon`, `carrot`, `egg`, `milk`, `bread`, `soup`, `cookie`, `candy`, `lollipop`, `ice-cream`, `cake`, `bus`, `train`, `boat`, `bike`, `scooter`, `tractor`, `helicopter`, `submarine`, `fire-truck`, `ambulance`, `ufo`

**စီးပွားရေးနဲ့ ဘဏ္ဍာရေး:** `briefcase`, `bank`, `coin`, `cash`, `credit-card`, `piggy-bank`, `receipt`, `tax`, `invoice`, `contract`, `signature`, `stocks`, `funnel`, `businessplan`, `exchange`, `shop`, `tie`, `stamp`, `bitcoin`, `dollar`, `euro`, `yen`, `hierarchy`, `target-arrow`

**ကျန်းမာရေးနဲ့ ဆေးပညာ:** `hospital`, `heartbeat`, `pill`, `pills`, `syringe`, `vaccine-bottle`, `dna`, `lungs`, `bandage`, `first-aid`, `medical`, `prescription`, `thermometer`, `wheelchair`, `bone`, `ear`, `blood`, `body-scan`, `mask`, `smoking`, `no-smoking`, `hand-wash`, `drip`, `health-data`

**ကျောင်းနဲ့ သိပ္ပံ:** `backpack`, `ruler`, `certificate-3`, `chalkboard`, `books`, `math-symbols`, `ruler-measure`, `planet`, `comet`, `rocket-2`, `magnet`, `radioactive`, `test-pipe`, `prism`, `telescope-2`, `meteor`, `weight`, `weight-scale`, `geometry`, `vector`, `perspective`, `school-bell`, `writing`

**စက်မှုနဲ့ စွမ်းအင်:** `crane`, `hammer`, `helmet`, `shovel`, `pickaxe`, `ladder`, `forklift`, `barrel`, `manual-gearbox`, `gas-station`, `solar-panel`, `wind-turbine`, `circuit`, `resistor`, `bulldozer`, `cone`, `assembly`, `screw`, `axe`, `engine`, `flame`, `charging`, `package-open`, `brick`

**စိုက်ပျိုးရေးနဲ့ အစားအစာ:** `plant`, `wheat`, `warehouse`, `basket`, `bucket`, `watering`, `pepper`, `salad`, `salt`, `pizza`, `burger`, `meat`, `sausage`, `bowl`, `noodles`, `rice`, `tea`, `coffee`, `cup`, `beer`, `glass`, `wine`, `cheese`, `fridge`, `grill`, `microwave`, `cooker`, `cutlery`, `lunch`, `avocado`, `orange`, `pumpkin`

**ခရီးသွားနဲ့ သယ်ယူပို့ဆောင်ရေး:** `takeoff`, `landing`, `airport`, `luggage`, `passport`, `ticket`, `map-2`, `globe`, `anchor`, `ship`, `speedboat`, `motorbike`, `car-crash`, `suv`, `traffic-light`, `road`, `parking`, `bus-stop`, `road-sign`, `bridge`, `hotel`, `hiking`, `steering-wheel`, `caravan`, `parachute`, `kayak`, `gps`

**ဆိုင်နဲ့ ပစ္စည်းပို့ခြင်း:** `packages`, `delivery`, `returns`, `shopping-bag`, `shopping-cart`, `barcode`, `discount`, `rosette-discount`, `cash-register`, `basket-check`, `scale`, `map-delivery`, `moped`, `open-sign`, `hanger`, `shirt-sport`, `tag`, `tags`, `receipt-refund`, `star-half`, `rating`, `perfume`

**အိမ်နဲ့ မြို့:** `sofa`, `armchair`, `lamp`, `window-2`, `washing-machine`, `vacuum`, `iron`, `air-conditioner`, `fan`, `stairs`, `elevator`, `building-community`, `cottage`, `city`, `fence`, `toilet-paper`, `chair`, `plug-home`, `smart-home`, `mailbox`

**သဘာဝနဲ့ ရာသီဥတု:** `leaf-2`, `recycle`, `sunrise`, `sunset`, `wind`, `tornado`, `cloud-snow`, `cloud-fog`, `droplet`, `ripple`, `sine`, `volcano`, `temperature-sun`, `temperature-snow`, `haze`, `plant-2`, `cactus`, `clover`, `world-heart`

**ဥပဒေ၊ သတင်းနဲ့ လူမှုရေး:** `gavel`, `checkbox`, `flag-2`, `flag-3`, `radio`, `tv-old`, `heading`, `police`, `courthouse`, `id-card`, `license`, `monument`, `peace`, `church`, `mosque`, `pavilion`, `gift-card`

**ဘောလုံး:** `soccer-ball`, `soccer-kick`, `soccer-field`, `football-ground`, `tournament`, `laurel`, `laurel-1`, `laurel-2`, `laurel-3`, `transfer-in`, `transfer-out`, `shield-star`, `shield-half`, `shield-checkered`, `shield-chevron`, `honour`, `hand-stop`, `ranking`, `rosette-1`, `clock-play`

**အားကစားနဲ့ ပွဲများ:** `basketball`, `tennis`, `baseball`, `bowling`, `swimming`, `medal`, `medal-2`, `olympics`, `barbell`, `treadmill`, `skateboard`, `ski`, `golf`, `stopwatch-2`, `podium`, `target-2`, `chess`, `cards`, `guitar-pick`, `microphone-2`, `disc`, `cheers`

</details>

<a id="animal-sounds"></a>

## တိရစ္ဆာန်အသံများ

တိရစ္ဆာန်နောက်မှာ `(sound)` မရေးမချင်း အသံမထွက်ပါဘူး။ တိရစ္ဆာန် ပေါ်လာချိန်မှာ အသံ စပါတယ်။ အသံအားလုံးကို **Format guide → Drawings** မှာ နားထောင်နိုင်ပါတယ်။

| နေရာ | အသံမပါ | အသံပါ |
|---|---|---|
| ဘယ်စာထဲမှာမဆို | `:snake:` or 🐍 | `:snake:(sound)` or `🐍(sound)` |
| `motion` block တစ်ခု | `snake: Cobra` | `snake: Cobra (sound)` or `snake(sound): Cobra` |
| အရောင်နဲ့ အမြန်နှုန်းပါရင် | `snake: Cobra (green, slow)` | `snake: Cobra (green, sound, slow)` |

<details>
<summary>တိရစ္ဆာန် 81 ကောင်လုံးနဲ့ သူတို့ရဲ့ အသံများ</summary>

| တိရစ္ဆာန် | အသံ |
|---|---|
| `bunny` | တိုးတိုးလေး အော်ပြီး ခြေဆောင့်သံ |
| `bear` | နက်တဲ့ မာန်ဖီသံ |
| `duck` | ဂတ် ဂတ် ဂတ် |
| `elephant` | တံပိုးမှုတ်သလို အော်သံ |
| `lion` | ရှည်လျားတဲ့ ဟောက်သံ |
| `monkey` | အူး အူး အား အား |
| `pig` | အွတ် အွတ် |
| `cow` | မောသံ |
| `frog` | အုံ အုံ |
| `owl` | ဟူး၊ ဟူး ဟူး |
| `tiger` | ပြင်းထန်တဲ့ ဟိန်းသံ |
| `panda` | သိုးကလေးလို အော်သံ |
| `fox` | မြင့်မားတဲ့ အော်သံတိုများ |
| `mouse` | သေးသေးလေး တကျွိကျွိ |
| `sheep` | ဘဲ... (သိုးအော်သံ) |
| `horse` | မြင်းဟီသံ |
| `chicken` | ကတော် ကတော် |
| `penguin` | ကျယ်လောင်တဲ့ အော်သံ |
| `turtle` | တိုးတိုးနဲ့ ဖြည်းဖြည်း ရှူးသံ |
| `giraffe` | နိမ့်နိမ့် ညည်းသံ |
| `crocodile` | နက်တဲ့ တုန်ခါသံနဲ့ ပါးစပ်ပိတ်သံ |
| `squirrel` | မြန်မြန် တတောက်တောက် ဟောင်သံ |
| `goat` | မဲ... (ဆိတ်အော်သံ) |
| `zebra` | ဟောင်သလို အော်သံ |
| `snake` | ရှည်လျားတဲ့ ရှူးသံ |
| `bird` | တကျိကျိ အော်သံ |
| `dinosaur` | ကြီးမားတဲ့ ဟိန်းသံ |
| `dragon` | မီးမှုတ်သံပါတဲ့ ဟိန်းသံ |
| `wolf` | အူသံ |
| `deer` | အက်ကွဲတဲ့ အော်သံ |
| `camel` | လည်ချောင်းထဲက ညည်းသံ |
| `kangaroo` | ချောင်းဆိုးသံနဲ့ ခုန်သံ |
| `koala` | ဟောက်သံနဲ့ အင်းသံ |
| `hippo` | နက်တဲ့ အော်သံ |
| `rhino` | နှာမှုတ်သံ |
| `hedgehog` | နှာရှုံ့သံ |
| `bat` | တောင်ပံခတ်သံနဲ့ အလွန်မြင့်တဲ့ အသံ |
| `buffalo` | နိမ့်ပြီး ရှည်တဲ့ ကျွဲအော်သံ |
| `donkey` | ဟီးဟော ဟီးဟော |
| `raccoon` | စကားများသလို တုန်သံ |
| `hamster` | တကျွိကျွိ အော်သံလေးများ |
| `lizard` | တောက်တဲ့ တောက်တဲ့ |
| `parrot` | အော်သံနဲ့ လေချွန်သံ |
| `peacock` | ကျယ်လောင်တဲ့ မေအော်သံ |
| `flamingo` | ငန်းလို အော်သံ |
| `swan` | ခရာမှုတ်သလို အော်သံနဲ့ ရှူးသံ |
| `eagle` | တဖြည်းဖြည်း နိမ့်သွားတဲ့ အော်သံ |
| `bee` | တဝီဝီ (ပျားသံ) |
| `ant` | သေးငယ်တဲ့ ခြေသံများ |
| `ladybug` | တောင်ပံသေးသေးလေးတွေရဲ့ အသံ |
| `snail` | တိုးတိုးနဲ့ ဖြည်းဖြည်း ပျစ်ပျစ်သံ |
| `spider` | မြန်ပြီး သေးငယ်တဲ့ ခြေသံများ |
| `scorpion` | လက်မသံနဲ့ တဂျောက်ဂျောက်သံ |
| `caterpillar` | အရွက်ဝါးသံ |
| `dragonfly` | မြန်ပြီး ခြောက်တဲ့ တောင်ပံသံ |
| `grasshopper` | တကျည်ကျည် အသံ |
| `whale` | ရှည်လျားတဲ့ သီချင်းသံ |
| `shark` | နက်တဲ့ ရေစီးသံ |
| `octopus` | ပျစ်ပျစ်သံနဲ့ ပူဖောင်းသံ |
| `crab` | လက်မတဂျောက်ဂျောက်သံ |
| `goldfish` | ပူဖောင်းသေးလေးများ |
| `clownfish` | မြန်မြန် ပေါက်သံလေးများ |
| `angelfish` | ပေါ့ပါးတဲ့ ပူဖောင်းသံ |
| `pufferfish` | ဖောင်းလာပြီး ဖောက်ခနဲ မြည်သံ |
| `tuna` | ရေစင်သံ |
| `catfish` | ရေအောက်က အော်သံ |
| `swordfish` | မြန်ဆန်တဲ့ ဝှီးသံနဲ့ ရေစင်သံ |
| `dolphin` | လေချွန်သံနဲ့ တတောက်တောက်သံ |
| `seahorse` | သေးငယ်တဲ့ ဖောက်ခနဲသံများ |
| `jellyfish` | ဖြည်းဖြည်းနဲ့ နူးညံ့တဲ့ လှိုင်းသံ |
| `starfish` | ဖြည်းဖြည်း တက်လာတဲ့ ပူဖောင်းအနည်းငယ် |
| `shrimp` | ကျယ်လောင်တဲ့ ဖောက်ခနဲသံ |
| `lobster` | လေးလံတဲ့ လက်မသံ |
| `squid` | ရေပန်းထွက်သံ |
| `stingray` | ရေထဲက ကျယ်ပြန့်တဲ့ ဆူးတောင်သံ |
| `seal` | အတ် အတ် အတ် |
| `seashell` | ပင်လယ်လှိုင်းသံ |
| `cat` | ညောင် |
| `dog` | ဝုတ် ဝုတ် |
| `butterfly` | နူးညံ့တဲ့ တောင်ပံသံ |
| `fish` | ပူဖောင်းသံများ |

</details>

<a id="colors"></a>

## အရောင်များ

**အရောင်ပါတဲ့ စကားလုံးများ (Colored words)။** {အရောင်:စကားလုံး} လို့ ရေးပါ (အရောင်ကို red လို အင်္ဂလိပ်လို ရေးရပါတယ်)။ အမှားနဲ့ အမှန်၊ အရင်နဲ့ အခု ပြဖို့ ကောင်းပါတယ်။

````text
> {red:နှေးတဲ့} query ကို {green:မြန်အောင်} လုပ်မယ်
````

**Highlight နဲ့ စာလုံးထူ (Highlight and bold)။** ==words== က နောက်ခံကို အရောင်ဖြည့်ပါတယ်။ \*\*words\*\* က အဓိကအရောင်ကို သုံးပါတယ်။

````text
> ==Index== က **database** ကို မြန်စေတယ်
````

**ဇယားထဲက အရောင်များ (Colors in tables)။** အဓိပ္ပာယ်တူရင် နေရာတိုင်းမှာ အရောင်တူ သုံးပါ။

````text
| O(1) | O(n²) |
|---|---|
| {green:မြန်} | {red:နှေး} |
| :check: Hash map | :x: Nested loop |
````

**\< \> ထဲက စကားလုံးများ (Words in \< \>)။** \<javascript\> လို စကားလုံးကို code အဖြစ် ဒီအတိုင်း ပြပါတယ်။ အသံကတော့ စကားလုံးကိုပဲ ဖတ်ပါတယ်။ စာလုံးထူ၊ highlight ဒါမှမဟုတ် အရောင်ထဲမှာဆိုရင် အဲဒီပုံစံကို ယူပါတယ်။

````text
> Script ရေးဖို့ <javascript> ကို သုံးပါတယ်
````

| အရောင် | ဘယ်အတွက် ကောင်းလဲ |
|---|---|
| `red` | အမှား၊ အန္တရာယ်၊ နှေးတာ |
| `orange` | သတိပေးချက်၊ ကန့်သတ်ချက် |
| `yellow` | အဓိကစကားလုံး၊ အာရုံစိုက်စရာ |
| `green` | မှန်တာ၊ မြန်တာ၊ လုံခြုံတာ |
| `blue` | အချက်အလက်၊ link |
| `purple` | အထူးဝေါဟာရ |
| `pink` | ဒုတိယအုပ်စု |
| `gray` | သိပ်အရေးမကြီးတာ၊ ဟောင်းတာ |

<a id="code"></a>

## Code

Backtick သုံးခုနောက်မှာ language နာမည် ရေးပါ: `js`, `jsx`, `ts`, `tsx`, `vue`, `html`, `css`, `python`, `java`, `go`, `rust`, `c`, `cpp`, `csharp`, `php`, `blade`, `kotlin`, `swift`, `ruby`, `sql`, `sh`, `yaml`, `dockerfile`, `hcl`, `nginx`, `ini`, `diff`။ တခြား language တွေလည်း ရပါတယ်။

**စာကြောင်းတွေကို အဆင့်လိုက် ပြခြင်း (Step through lines)။** {1,3-4} က စာကြောင်း 1 ကို အရင်၊ ပြီးရင် 3 ကနေ 4 ကို highlight လုပ်ပါတယ်။ အသံသွင်းနေရင် အဆင့်တိုင်းမှာ Space ကို နှိပ်ပါ။

````text
```js {1,2-3}
function add(a, b) {
  const sum = a + b;
  return sum;
}
```
````

**မှန်တဲ့နဲ့ မှားတဲ့ စာကြောင်းများ (Right and wrong lines)။** good{…} က စာကြောင်းတွေကို အစိမ်းရောင်၊ bad{…} က အနီရောင် လုပ်ပေးပါတယ်။

````text
```python bad{2} good{4}
# မှား
if user == None:
# မှန်
if user is None:
    return
```
````

**Font အရွယ်အစား (Font size)။** size{…} က block တစ်ခုရဲ့ font အရွယ်အစားကို 24 ကနေ 96 အထိ သတ်မှတ်ပါတယ်။ Video တစ်ခုလုံးအတွက် Design → Code font size ကို သုံးပါ။

````text
```js size{72}
let a = 1;
a += 1;
```
````

**အရင်နဲ့ အခု (Before and after)။** diff block ထဲမှာ - နဲ့ စတဲ့ စာကြောင်းက အနီ၊ + နဲ့ စတာက အစိမ်းပါ။

````text
```diff
- var count = 0;
+ let count = 0;
  count += 1;
```
````

**Terminal command များ (Terminal commands)။** Command အတွက် sh ကို သုံးပါ။ # နောက်က စာက comment ပါ။

````text
```sh
# Branch အသစ် ဖန်တီး
git switch -c login
git push -u origin login
```
````

<a id="moving-drawings"></a>

## လှုပ်ရှားတဲ့ပုံများ

`motion` block ထဲမှာ စာကြောင်းတစ်ကြောင်းကို တစ်ပုံ၊ `name: label` ပုံစံနဲ့ ရေးပါ။

**ကိုယ့်တန်ဖိုးများ (Your own values)။** ပုံတော်တော်များများမှာ colon နောက်မှာ တန်ဖိုး ထည့်လို့ရပါတယ်။ = နဲ့ စာတစ်ခုက label ထည့်ပေးပါတယ်။ ပုံတစ်ပုံစီရဲ့ Customize ခလုတ်က ဘာထည့်လို့ရလဲ ပြပါတယ်။

````text
```motion
calculator: 7 - 4 = Cost
api: POST /users 201
battery: 80%
chart: Jan 12, Feb 18, Mar 30
```
````

**Request အများကြီး (Several requests)။** HTTP method နဲ့ status အားလုံး ရပါတယ်။ အရောင်က status ကို လိုက်ပါတယ်။ Request တွေကြားမှာ comma ထည့်ပါ။

````text
```motion
api: GET 200, POST 201, DELETE 404, PUT 500
```
````

**ပုံထဲမှာ ကိုယ့်စကားလုံးများ (Your own words in a drawing)။** " " ထဲက စကားလုံးတွေက ပုံထဲက စကားလုံးတွေကို အစဉ်လိုက် အစားထိုးပါတယ်။ မူလစကားလုံး ထားချင်ရင် အဲဒီနေရာကို ကွက်လပ် ထားပါ။

````text
```motion
pipeline "Lint, Test, Release": CI/CD
```
````

**အရောင်နဲ့ အမြန်နှုန်း (A color and a speed)။** အဆုံးမှာ ( ) ထဲ ရေးပါ။ အရောင်နာမည် ဒါမှမဟုတ် #2f7fd6၊ ပြီးတော့ slow, fast ဒါမှမဟုတ် 0.3x ကနေ 3x။

````text
```motion
server: Production (green)
database: Backup (#e0218a, slow)
girl typing: Su (purple, 1.5x)
```
````

**လှုပ်ရှားတဲ့ပုံ တစ်ပုံ (One moving drawing)။** ပုံတစ်ပုံတည်းဆိုရင် scene တစ်ခုလုံး ပြည့်ပါတယ်။ : နောက်က စာက label ပါ၊ မရေးလည်း ရပါတယ်။

````text
## Server ဆိုတာ

Server က အမြဲ အလုပ်လုပ်နေပါတယ်။

```motion
server: Web server
```
````

**Workflow ရဲ့ အဆင့်များ (Steps of a workflow)။** အဆင့်တွေကို အစဉ်လိုက် ရေးပါ။ Label ကို မြန်မာလို ဒါမှမဟုတ် အင်္ဂလိပ်လို ရေးနိုင်ပါတယ်။

````text
```motion
idea: Idea ရှာ
script: Script ရေး
camera: ရိုက်ကူး
editing: တည်းဖြတ်
```
````

**ပုံ အများကြီး (Several drawings)။** စာကြောင်းတစ်ကြောင်းကို တစ်ပုံ၊ 6 ပုံအထိ။ စာကြောင်းတစ်ကြောင်းက အဆင့်တစ်ဆင့်မို့ တစ်ခုချင်း ပေါ်လာပါတယ်။

````text
```motion
person: User
computer: Browser
server: API
database: Data
```
````

**ပုံတွေကြားက မြှားများ (Arrows between drawings)။** -\> က ဦးတည်ရာကို ပြပါတယ်၊ --\> က မျဉ်းပြတ်၊ \<-\> က နှစ်ဖက်စလုံးပါ။ ပြန်ဆက်ချင်ရင် ဒီပုံကိုပဲ တခြားစာကြောင်းမှာ ထပ်ရေးပါ။

````text
```motion
person: User -> server: API
server <-> database: Data
```
````

**ဇာတ်ကောင်များ မိတ်ဆက်ခြင်း (A cast of characters)။** ဇာတ်လမ်းထဲမှာ ဘယ်သူတွေပါလဲ မိတ်ဆက်ပါ။ တစ်ယောက်စီကို နာမည်ပေးပါ။

````text
```motion
boy: မောင်မောင်
girl: မြမြ
teacher: ဆရာမ
cat: ဖိုးဝ
```
````

**ခံစားချက်တွေနဲ့ ဇာတ်လမ်း (A story in feelings)။** ဇာတ်လမ်းတစ်ခုတည်းကို အဆင့်တစ်ဆင့် ခံစားချက်တစ်ခုနဲ့ ပြပါတယ်။ ဇာတ်ကောင်တွေ တွေ့ဆုံရင် conversation, argument ဒါမှမဟုတ် friends ကို သုံးပါ။

````text
```motion
confused: နားမလည်ဘူး
thinking: စဉ်းစားမယ်
happy: သိသွားပြီ
```
````

### ကွင်းထဲက setting များ

| Setting | ရေးသားခြင်း |
|---|---|
| အရောင် | အရောင်နာမည်၊ ဒါမှမဟုတ် `#2f7fd6` လို ကိုယ်ပိုင်အရောင် |
| အမြန်နှုန်း | `slow`, `fast` ဒါမှမဟုတ် `0.3x` ကနေ `3x` |
| အသံ | `sound`၊ တိရစ္ဆာန်တွေအတွက် |
| မျက်နှာ | `happy`, `smiling`, `sad`, `angry`, `surprised`, `laughing`, `crying`, `thinking`, `confused`, `scared`, `sleepy`, `serious`, `talking` |
| ဆံပင် | `short hair`, `long hair`, `curly hair`, `spiky hair`, `parted hair`, `bob`, `bun`, `pigtails`, `bald` |
| ခေါင်းပေါ်မှာ | `glasses`, `cap`, `hat`, `crown`, `helmet`, `headset` |

### တန်ဖိုး ထည့်လို့ရတဲ့ ပုံများ

| ပုံ | ဥပမာ | ဘာထည့်လို့ရလဲ |
|---|---|---|
| `calculator` | `calculator: 7 + 4` | + - * / နဲ့ ဒဿမပါတဲ့ ဘယ်အတွက်အချက်မဆို။ အဖြေကို တွက်ပေးပါတယ်။ နောက်တစ်ခုအတွက် comma ထည့်ပါ။ |
| `teacher` | `teacher: 7 - 4` | + − × ÷ ပါတဲ့ အတွက်အချက်။ အဖြေကို တွက်ပေးပါတယ်။ |
| `studying on laptop` | `studying on laptop: 7 - 4` | + − × ÷ ပါတဲ့ အတွက်အချက်။ အဖြေကို တွက်ပေးပါတယ်။ |
| `studying on computer` | `studying on computer: 7 - 4` | + − × ÷ ပါတဲ့ အတွက်အချက်။ အဖြေကို တွက်ပေးပါတယ်။ |
| `studying on tablet` | `studying on tablet: 7 - 4` | + − × ÷ ပါတဲ့ အတွက်အချက်။ အဖြေကို တွက်ပေးပါတယ်။ |
| `studying on phone` | `studying on phone: 7 - 4` | + − × ÷ ပါတဲ့ အတွက်အချက်။ အဖြေကို တွက်ပေးပါတယ်။ |
| `api` | `api: POST 201` | Method၊ လိုရင် path နဲ့ status။ နောက် request မတိုင်ခင် comma ထည့်ပါ။ |
| `queue` | `queue: 5, 8, 13, 21, 34` | နှစ်ခု ဒါမှမဟုတ် ပိုများတဲ့ အရာများ။ ပထမဆုံးက အရင်ထွက်ပါတယ်။ |
| `stack` | `stack: 10, 20, 30, 40` | အောက်ကနေ အပေါ်ကို အရာ နှစ်ခုကနေ လေးခုအထိ။ |
| `channel` | `channel: 3, 6, 9` | ဖြတ်သွားမယ့် တန်ဖိုး နှစ်ခု ဒါမှမဟုတ် ပိုများများ။ |
| `sorting` | `sorting: 9, 4, 7, 1` | ဂဏန်း သုံးလုံးကနေ ရှစ်လုံးအထိ။ အငယ်ကနေ အကြီးကို စီပေးပါတယ်။ |
| `search` | `search: 17` | ရှာမယ့် ဂဏန်း၊ “in” နဲ့ ဂဏန်း ကိုးလုံးအထိ။ |
| `hash` | `hash: Su, Aung, Mya` | Key တစ်ခု ဒါမှမဟုတ် ပိုများများ။ Key တစ်ခုက အမြဲ နေရာတစ်ခုတည်းကို သွားပါတယ်။ |
| `loop` | `loop: 1 to 5` | ဂဏန်းတစ်ခုကနေ နောက်တစ်ခုအထိ၊ အဆင့်အတွက် “by”။ |
| `binary` | `binary: 13` | 65535 အထိ ဂဏန်း၊ ဒါမှမဟုတ် 0 နဲ့ 1 များ။ |
| `clock` | `clock: 9:30` | အချိန်။ |
| `chart` | `chart: 10, 25, 40, 80` | ဂဏန်း နှစ်လုံးကနေ ရှစ်လုံးအထိ။ တစ်ခုစီရဲ့ ရှေ့မှာ နာမည် ထည့်နိုင်ပါတယ်။ |
| `stocks` | `stocks: 10, 14, 12, 18, 16, 25` | ဈေးနှုန်း သုံးခုကနေ ကိုးခုအထိ။ Candle တစ်ခုစီက ဈေးတစ်ခုကနေ နောက်တစ်ခုကို သွားပါတယ်။ |
| `funnel` | `funnel: 1000, 200, 50` | အပေါ်ကနေ အောက်ကို ဂဏန်း ဒါမှမဟုတ် စကားလုံး သုံးခု။ |
| `dashboard` | `dashboard: 1.2K, 85%, $300` | ဂဏန်း သုံးလုံးအထိ။ |
| `kpi` | `kpi: 75%` | ပန်းတိုင်ကို ဘယ်လောက် ရောက်ပြီလဲ။ |
| `battery` | `battery: 80%` | ဘယ်လောက် ပြည့်မလဲ၊ ဒါမှမဟုတ် တစ်ခုကနေ နောက်တစ်ခုအထိ။ |
| `errorbudget` | `errorbudget: 40%` | အဆုံးမှာ ဘယ်လောက် ကျန်လဲ။ |
| `slo` | `slo: 99.5%` | ပန်းတိုင်။ |
| `canary` | `canary: 5%, 25%, 100%` | Version အသစ်ကို user ဘယ်နှယောက် ရမလဲ၊ အဆင့်လိုက်။ |
| `scaling` | `scaling: 1 to 6` | Server အရေအတွက်၊ အနည်းဆုံးကနေ အများဆုံး 6 လုံးအထိ။ |
| `gitops` | `gitops: v5` | အရင်ဆုံး run မယ့် version။ |
| `rollback` | `rollback: v3 to v2` | Version အသစ်၊ “to” နဲ့ ပြန်လာမယ့် version။ |
| `dns` | `dns: example.com 192.0.2.10` | နာမည်နဲ့ သူ့ IP address။ |
| `terminal` | `terminal: $ git push` | $ နောက်က command။ |
| `like` | `like: 500` | ရေတွက်မယ့် ဂဏန်း၊ ဒါမှမဟုတ် တစ်ခုကနေ နောက်တစ်ခုအထိ။ |
| `live` | `live: 350` | လူဘယ်နှယောက် ကြည့်နေလဲ။ |
| `followers` | `followers: 1000` | Follower အသစ် ဘယ်နှယောက်လဲ။ |
| `bell` | `bell: 5` | Notification ဘယ်နှခုလဲ။ |
| `poll` | `poll: Tea 60, Coffee 40` | အဖြေနှစ်ခုနဲ့ သူတို့ရဲ့ မဲ ဒါမှမဟုတ် ရာခိုင်နှုန်း။ |
| `abtest` | `abtest: A 80, B 20` | Version နှစ်ခုနဲ့ ရလဒ်များ။ ပိုများတာက နိုင်ပါတယ်။ |
| `trending` | `trending: AI, Go, PHP` | ခေါင်းစဉ် သုံးခု။ ပထမဆုံးက ထိပ်ကို တက်သွားပါတယ်။ |
| `clapper` | `clapper: 3, 5` | Scene နံပါတ်၊ ပြီးရင် take နံပါတ်။ |
| `counting` | `counting: 3` | 10 အထိ ဂဏန်း။ |
| `countdown` | `countdown: 5` | 60 အထိ ဂဏန်းနဲ့ အဆုံးအတွက် စကားလုံး။ |
| `elevator` | `elevator: 1 to 12` | အထပ်တစ်ထပ်ကနေ နောက်တစ်ထပ်အထိ။ |
| `review` | `review: 4` | ကြယ် 0 ကနေ 5 အထိ။ တစ်ဝက်လည်း ရပါတယ်။ |
| `checklist` | `checklist: Plan, Code, Test, Ship` | အလုပ် နှစ်ခုကနေ လေးခုအထိ။ |
| `test` | `test: Login, Signup, Pay, Logout` | Test နှစ်ခုကနေ လေးခုအထိ။ တတိယတစ်ခုက အရင်ကျပြီး ပြင်ပေးပါတယ်။ |
| `calendar` | `calendar: 5` | ဘယ်နှရက် အမှန်ခြစ်မလဲ၊ 12 ရက်အထိ။ ကြိုက်ရင် လနာမည်လည်း ထည့်ပါ။ |
| `heartbeat` | `heartbeat: 72 bpm` | တစ်မိနစ် နှလုံးခုန်နှုန်း၊ 30 ကနေ 200။ |
| `weighing` | `weighing: 65 kg` | ကိုယ်အလေးချိန်။ |
| `traffic` | `traffic: red` | လင်းနေမယ့် မီးတစ်လုံး: red, yellow ဒါမှမဟုတ် green။ |
| `birthday` | `birthday: 1` | ဖယောင်းတိုင် ဘယ်နှတိုင်လဲ၊ 10 အထိ။ |
| `coupon` | `coupon: 30% OFF` | တန်ဖိုး ဘယ်လောက်လဲ။ |
| `discount` | `discount: $90 to $45` | ဈေးဟောင်း၊ “to” နဲ့ ဈေးသစ် ဒါမှမဟုတ် ရာခိုင်နှုန်း။ |
| `footballer` | `footballer: Arsenal 7` | ဂျာစီအရောင်အတွက် အသင်းနာမည်၊ နံပါတ်၊ ဒါမှမဟုတ် နှစ်ခုလုံး။ |
| `goalkeeper` | `goalkeeper: Arsenal 7` | ဂျာစီအရောင်အတွက် အသင်းနာမည်၊ နံပါတ်၊ ဒါမှမဟုတ် နှစ်ခုလုံး။ |
| `footballshirt` | `footballshirt: Arsenal 7` | ဂျာစီအရောင်အတွက် အသင်းနာမည်၊ နံပါတ်၊ ဒါမှမဟုတ် နှစ်ခုလုံး။ |
| `footballfan` | `footballfan: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `shooting ball` | `shooting ball: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `dribbling` | `dribbling: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `passing ball` | `passing ball: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `heading ball` | `heading ball: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `overhead kick` | `overhead kick: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `saving goal` | `saving goal: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `taking penalty` | `taking penalty: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `taking free kick` | `taking free kick: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `tackling` | `tackling: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `throwing in` | `throwing in: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `juggling ball` | `juggling ball: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `celebrating goal` | `celebrating goal: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `lifting trophy` | `lifting trophy: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `waving scarf` | `waving scarf: Liverpool` | အရောင်အတွက် အသင်းနာမည်။ |
| `club` | `club: YGN` | Badge ပေါ်က စာလုံး ၂ လုံးကနေ ၄ လုံး။ အရောင်ကို ကွင်းထဲမှာ ရေးပါ။ |
| `scoreboard` | `scoreboard: Arsenal 2 - 1 Chelsea` | အသင်း ၂ သင်းနဲ့ ရမှတ်။ |
| `formation` | `formation: 4-4-2` | ဂိုးသမား မပါဘဲ ကစားသမားတွေ ဘယ်လိုရပ်လဲ။ ဂဏန်းတွေ ပေါင်းရင် ၁၀ ဖြစ်ရမယ်။ |
| `possession` | `possession: 55%` | ပထမအသင်းရဲ့ ရာခိုင်နှုန်း။ |
| `matchclock` | `matchclock: 45'` | မိနစ်။ နာကျင်အချိန်ပိုလည်း ရေးလို့ရတယ်။ |
| `invoice` | `invoice: $ 120` | စုစုပေါင်း။ |
| `gaming` | `gaming: +50` | ထိတိုင်း ရမယ့် အမှတ်။ |
| `athlete` | `athlete: 10` | အင်္ကျီပေါ်က နံပါတ်။ |
| `trophy` | `trophy: 1` | နေရာ။ |
| `medal` | `medal: 2` | နေရာ။ |

<details>
<summary>ပုံတွေထဲမှာ အစားထိုးလို့ရတဲ့ စကားလုံးများ</summary>

| ပုံ | သူ့စကားလုံးများ |
|---|---|
| `api` | API |
| `list` | A, B, C |
| `tree` | 8, 4, 12, 2, 6, 10, 14 |
| `graph` | A, B, C, D, E, F |
| `cpu` | CPU |
| `branch` | main, feature |
| `terminal` | npm start, Ready |
| `goroutines` | main |
| `channel` | channel |
| `eventloop` | stack, loop, queue |
| `promise` | then, catch |
| `components` | App, Nav, List, Item, state |
| `virtualdom` | virtual, page |
| `reactive` | state |
| `binding` | input, model, Aung, Su Su |
| `typecheck` | string, number, "Su", 42 |
| `mvc` | Controller, Model, View |
| `middleware` | log, auth, csrf |
| `inject` | Component, Service, Fake |
| `orm` | users, User, Su, Aung, Mya |
| `lifecycle` | Plan, Design, Code, Test, Ship, Learn |
| `pipeline` | Build, Test, Deploy |
| `devops` | DEV, OPS |
| `rollback` | v1, v2 |
| `cache` | MISS, HIT |
| `gitops` | Git, sync |
| `bluegreen` | blue, green |
| `slo` | goal 99.9%, time |
| `errorbudget` | release, stop releases |
| `tracing` | web, api, auth, db, slow |
| `failover` | primary, standby, new primary |
| `selfservice` | Create, Repo, CI, App, Logs |
| `dns` | shop.com, DNS, 203.0.113.10 |
| `virtualmachines` | hardware, hypervisor, VM, Linux, Win |
| `boot` | kernel, network, sshd, nginx, server login: |
| `subscribe` | Subscribe, Subscribed |
| `money` | $ |
| `live` | LIVE |
| `meme` | NO TESTS, IT WORKS |
| `poll` | A, B |
| `typewriter` | Once upon a time |
| `hook` | ? |
| `clapper` | SCENE, TAKE |
| `twist` | ?! |
| `ending` | The End |
| `teacher` | 2 + 3, = 5 |
| `developer` | </> |
| `athlete` | 7 |
| `playing football` | GOAL! |
| `watching football` | GOAL |
| `recording video` | REC |
| `going live` | LIVE |
| `welcoming` | WELCOME |
| `hiring` | WE'RE, HIRING |
| `studying on laptop` | 2 + 3 =, 5 |
| `studying on computer` | 2 + 3 =, 5 |
| `studying on tablet` | 2 + 3 =, 5 |
| `studying on phone` | 2 + 3 =, 5 |
| `webinar` | LIVE |
| `briefcase` | $ |
| `countdown` | 3, 2, 1, GO! |
| `coupon` | 20%, OFF |
| `abtest` | A, B |
| `brand` | Aa |
| `typing` | A, B, C, D, E |
| `gaming` | +10 |
| `thinking` | ?, ! |
| `answering pager` | ! |
| `surprised` | ! |
| `laughing` | HA |
| `confused` | ? |
| `conversation` | OK! |
| `classroom` | A B C |
| `interview` | ? |
| `blocks` | A, B, C |
| `bank` | $ |
| `savings` | $ |
| `invoice` | $ 95 |
| `store` | SHUT, OPEN |
| `discount` | $90, -50% |
| `news` | NEWS |
| `trophy` | 1 |
| `medal` | 1 |
| `footballer` | 10 |
| `goalkeeper` | 1 |
| `footballshirt` | 10 |
| `celebrating goal` | GOAL! |
| `footballgoal` | GOAL! |
| `substitution` | 7, 10 |
| `matchclock` | 90' |
| `varcheck` | VAR |
| `offside` | OFFSIDE |
| `bestplayer` | MVP |
| `club` | FC |

</details>

<details>
<summary>လှုပ်ရှားတဲ့ပုံ အားလုံး</summary>

**လူနဲ့ နည်းပညာ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `person` | လက်ပြတယ်။ User၊ customer ဒါမှမဟုတ် developer |
| `woman` | လက်ပြတယ်။ အသုံးပြုသူ၊ ဖောက်သည်၊ နှုတ်ဆက်ခြင်း |
| `people` | အချင်းချင်း စကားပြောတယ်။ User များ၊ အဖွဲ့ |
| `computer` | Code ရိုက်တယ်။ Client၊ browser ဒါမှမဟုတ် developer ရဲ့ စက် |
| `system` | Data ဖလှယ်တဲ့ အစိတ်အပိုင်းတွေနဲ့ ဂီယာ။ Architecture၊ service |
| `calculator` | ကိုယ့်အတွက်အချက်ကို တွက်ပေးတယ်။ တွက်ချက်မှု၊ algorithm၊ ကုန်ကျစရိတ် |
| `server` | မီး၊ ပန်ကာနဲ့ load bar များ။ API၊ backend ဒါမှမဟုတ် host |
| `database` | မှတ်တမ်းတွေ သိမ်းတယ်။ Database တစ်ခု |
| `databases` | Data ကို တစ်ခုကနေ တစ်ခုကို ကူးတယ်။ Replication၊ backup |
| `network` | Packet တစ်ခု စက်တွေကြား ခုန်သွားတယ်။ Internet၊ routing၊ TCP/IP |
| `cloud` | ဖိုင်တွေ တင်ပြီး ဆွဲချတယ်။ Hosting၊ storage၊ AWS |
| `phone` | Message တွေ ရောက်လာပြီး ပြန်ဖြေတယ်။ Mobile app၊ notification |
| `api` | Method ဝင်ပြီး status ထွက်တယ်။ REST၊ request နဲ့ response |

**ကွန်ပျူတာသိပ္ပံ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `queue` | ရှေ့ဆုံးက ထွက်ပြီး အသစ်က ဝင်တယ်။ FIFO၊ message queue |
| `stack` | အပေါ်ကနေ ထည့်ပြီး ပြန်ထုတ်တယ်။ LIFO၊ call stack |
| `list` | Node တွေကို တစ်ခုချင်း လိုက်တယ်။ Linked list |
| `tree` | Root ကနေ leaf အထိ ရှာတယ်။ Binary tree၊ index |
| `graph` | အတိုဆုံးလမ်းကို ရှာတွေ့တယ်။ Graph၊ routing |
| `sorting` | အစဉ်ကျတဲ့အထိ bar တွေ နေရာလဲတယ်။ Sorting၊ algorithm |
| `search` | တစ်ကြိမ်တိုင်း တန်ဖိုးတစ်ဝက် ဖယ်တယ်။ Binary search |
| `hash` | Key က သူ့ bucket ကို သွားတယ်။ Hash map၊ sharding |
| `loop` | မြှားက လှည့်ပြီး i က တိုးသွားတယ်။ Loop၊ ထပ်ကြိုးစားခြင်း |
| `recursion` | Frame ထဲမှာ frame။ Recursion |
| `binary` | Bit တွေ ပြောင်းတယ်။ Binary၊ encoding၊ data |
| `cpu` | Signal တွေ chip ထဲ ဖြတ်တယ်။ Processor၊ performance |
| `memory` | Data ကို RAM chip ထဲ ရေးတယ်။ Memory၊ allocation |
| `threads` | Worker သုံးခု တပြိုင်တည်း အလုပ်လုပ်တယ်။ Thread၊ concurrency |
| `compiler` | Code က 0 နဲ့ 1 ဖြစ်သွားတယ်။ Compiler၊ build |

**Software engineering**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `branch` | Feature branch တစ်ခု main ကနေ ခွဲထွက်တယ်။ Git |
| `merge` | Branch က main နဲ့ ပေါင်းပြီး approve ရတယ်။ Git merge၊ pull request |
| `bug` | ဖမ်းမိတဲ့အထိ bug က လမ်းလျှောက်တယ်။ Bug၊ debugging |
| `test` | Test တွေ run တယ်၊ တစ်ခုကျပြီး ပြင်တယ်။ Unit test၊ အရည်အသွေး |
| `package` | အစိတ်အပိုင်းတွေ သေတ္တာထဲ ဝင်တယ်။ Package၊ library၊ artifact |
| `layers` | အပြားသုံးခု အလှည့်ကျ လင်းတယ်။ Layered architecture၊ OSI၊ image |
| `microservices` | App တစ်ခုက လေးခု ကွဲသွားတယ်။ Microservice၊ monolith |
| `terminal` | npm start ကို ရိုက်ပြီး run တယ်။ Command line၊ Linux |

**Programming နဲ့ framework များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `goroutines` | main က အလုပ်လေးခုကို တပြိုင်တည်း စတယ်။ Go၊ concurrency |
| `channel` | တန်ဖိုးတွေ goroutine တစ်ခုကနေ တစ်ခုကို ရောက်တယ်။ Go channel၊ pipe |
| `eventloop` | အလုပ်တွေ queue ကနေ stack ကို တစ်ခုချင်း သွားတယ်။ JavaScript၊ Node.js |
| `promise` | စောင့်ပြီးမှ then ဒါမှမဟုတ် catch ကို သွားတယ်။ Async နဲ့ await၊ API call |
| `components` | State ပြောင်းရင် tree ထဲက သူ့အပိုင်းကို ပြန်ဆွဲတယ်။ React၊ Vue၊ Angular |
| `virtualdom` | Tree နှစ်ခုကို ယှဉ်ပြီး ကွာတာကိုပဲ ပြောင်းတယ်။ React၊ Vue |
| `reactive` | တန်ဖိုးတစ်ခု ပြောင်းရင် သူ့ကိုသုံးတာအားလုံး လိုက်ပြောင်းတယ်။ Vue၊ signal၊ state |
| `binding` | Input နဲ့ model က အပြန်အလှန် ပြောင်းစေတယ်။ Vue v-model၊ Angular form |
| `typecheck` | မှန်တဲ့တန်ဖိုးက ဝင်၊ မှားတာကို တားတယ်။ TypeScript၊ type |
| `mvc` | Controller၊ model နဲ့ view တို့ request တစ်ခုကို လုပ်တယ်။ Laravel၊ Goravel၊ MVC |
| `middleware` | Request က စစ်ဆေးမှုကို ဖြတ်တယ်၊ ဒါမှမဟုတ် ပြန်လွှတ်ခံရတယ်။ Laravel၊ Express၊ လုံခြုံရေး |
| `inject` | Service ကို component ထဲ ထည့်ပြီး test အတွက် အတုထည့်တယ်။ Angular၊ Laravel၊ dependency injection |
| `rendering` | Server ပေါ်က code က စာမျက်နှာကို အပြီးလုပ်ပေးတယ်။ PHP၊ server rendering၊ template |
| `orm` | ဇယားရဲ့ အတန်းတစ်တန်းက object ဖြစ်သွားတယ်။ Eloquent၊ ORM၊ model |
| `indent` | စာကြောင်းတွေ အတွင်းရွေ့ပြီး အတူတူ ဖြစ်သွားတယ်။ Python၊ သန့်ရှင်းတဲ့ code |
| `responsive` | ကွန်ပျူတာ၊ tablet နဲ့ ဖုန်းမှာ စာမျက်နှာတစ်ခုတည်း။ CSS၊ web design |
| `wireframe` | Screen ပုံကြမ်းက design ဖြစ်သွားတယ်။ UI၊ အစီအစဉ် |
| `lifecycle` | Plan၊ design၊ code၊ test၊ ship၊ learn ပြီးရင် ပြန်စတယ်။ Software တည်ဆောက်ခြင်း၊ agile |
| `codereview` | Comment၊ ပြင်ဆင်မှုနဲ့ approve။ Pull request၊ အဖွဲ့လိုက်အလုပ် |
| `workday` | Code တိုးလာချိန်မှာ စားပွဲပေါ် နေပြီးတော့ လ။ နေ့စဉ်ဘဝ၊ blog |

**လုံခြုံရေး**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `lock` | သော့ခလောက် ပိတ်တယ်။ လုံခြုံရေး၊ encryption၊ mutex |
| `key` | သော့က တံခါးကို ဖွင့်တယ်။ Password၊ login၊ token |
| `shield` | တိုက်ခိုက်မှုတွေ ပြန်ကန်ထွက်တယ်။ ကာကွယ်ရေး |
| `firewall` | ကောင်းတဲ့ traffic က ဖြတ်၊ ဆိုးတာက ရပ်တယ်။ Firewall၊ filtering |

**DevOps, SRE နဲ့ system များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `pipeline` | Build၊ test၊ deploy။ CI/CD |
| `devops` | Dev နဲ့ Ops ကြား အလုပ် လည်ပတ်တယ်။ DevOps ယဉ်ကျေးမှု |
| `container` | ကရိန်းက container တွေ ဆင့်တယ်။ Docker၊ image |
| `cluster` | အပိုင်းတစ်ခု ပျက်ပြီး ပြန်စတယ်။ Kubernetes၊ self-healing |
| `deploy` | ဒုံးပျံ ထွက်သွားတယ်။ Release၊ စတင်မိတ်ဆက်ခြင်း |
| `rollback` | v2 ပျက်ပြီး v1 ပြန်လာတယ်။ Rollback၊ ပြန်လည်ကောင်းမွန်ခြင်း |
| `monitoring` | အတက်အကျရှိတဲ့ live graph။ Metrics၊ observability |
| `alert` | သတိပေးမီး လည်တယ်။ Incident၊ on-call |
| `balancer` | Request တွေ server သုံးခုကို အလှည့်ကျ သွားတယ်။ Load balancing |
| `scaling` | Load များလာရင် server တွေ ထပ်တိုးတယ်။ Autoscaling |
| `logs` | Log တွေ ရွေ့ပြီး တချို့က error ပါ။ Logging |
| `cache` | အရင်နှေးတဲ့ MISS၊ ပြီးရင် မြန်တဲ့ HIT များ။ Caching၊ Redis |
| `disk` | Disk တစ်ခု လည်နေတယ်။ Storage၊ I/O |
| `clock` | နာရီလက်တံတွေ လည်တယ်။ အချိန်၊ latency၊ timeout၊ cron |
| `config` | Slider နဲ့ ခလုတ် ရွေ့တယ်။ Setting၊ configuration |
| `gitops` | Git ထဲက အရာက run နေတဲ့အရာ ဖြစ်သွားတယ်။ GitOps၊ Argo CD၊ Flux |
| `iac` | ဖိုင်ထဲက စာကြောင်းတွေက cloud၊ server နဲ့ database ဖြစ်သွားတယ်။ Terraform |
| `canary` | Version အသစ်ကို user အနည်းငယ်၊ ပြီးရင် အားလုံး ရတယ်။ ဘေးကင်းတဲ့ release |
| `bluegreen` | ခလုတ်တစ်ခုက user အားလုံးကို နောက်တစ်ခုဆီ ရွှေ့တယ်။ Downtime မရှိ |
| `slo` | တိုင်းထားတဲ့မျဉ်းက ပန်းတိုင်အောက် ကျပြီး ပြန်တက်တယ်။ SLO၊ SLI |
| `errorbudget` | Release ရပ်တဲ့အထိ error တွေက battery ကို ကုန်စေတယ်။ SRE |
| `tracing` | Service တစ်ခုစီ ဘယ်လောက်ကြာလဲ၊ ဘယ်ဟာနှေးလဲ။ Trace |
| `failover` | Server တစ်ခု ရပ်ပြီး အရန်က တာဝန်ယူတယ်။ High availability |
| `selfservice` | Portal မှာ တစ်ချက်နှိပ်ရင် repo၊ CI၊ app နဲ့ log တွေ ရတယ်။ Platform၊ golden path |
| `automation` | စက်ရုပ်လက်က အလုပ်တစ်ခုတည်းကို ထပ်ခါထပ်ခါ လုပ်တယ်။ Automation၊ လက်လုပ်အလုပ် လျှော့ချခြင်း |
| `dns` | နာမည်ဝင်ပြီး IP address ထွက်တယ်။ DNS၊ domain |
| `virtualmachines` | ကွန်ပျူတာတစ်လုံးက အသေးလေးတွေ ဖြစ်သွားတယ်။ VM၊ hypervisor |
| `backups` | မိတ္တူသုံးခု၊ တစ်ခုက cloud ထဲမှာ။ Backup၊ 3-2-1 |
| `vault` | သော့ကို လေးလံတဲ့ တံခါးနောက်မှာ သိမ်းထားတယ်။ Secret များ |
| `chaos` | လျှပ်စီးက server တစ်ခုကို ရပ်စေပေမယ့် တခြားဟာတွေ ဆက်လုပ်တယ်။ Chaos engineering |
| `boot` | Login ရောက်တဲ့အထိ service တွေ တစ်ခုချင်း စတယ်။ Linux၊ systemd |

**အင်္ဂလိပ်စာ သင်ကြားခြင်း**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `sentence` | I, drink နဲ့ tea ပေါင်းသွားတယ်: subject, verb, object။ Grammar၊ စကားလုံးအစဉ် |
| `tenses` | အချိန်မျဉ်းပေါ်မှာ ate, eat နဲ့ will eat။ Tense များ |
| `pronunciation` | အသံလေးမျိုးအတွက် ပါးစပ်ပုံစံ ပြောင်းတယ်။ အသံထွက်၊ phonics |
| `flashcard` | ကတ်က စကားလုံးကနေ ပုံကို လှန်တယ်။ ဝေါဟာရ |
| `vocabulary` | စကားလုံးအသစ်တွေ ပုလင်းထဲ ကျတယ်။ ဝေါဟာရ၊ တိုးတက်မှု |
| `prepositions` | ဘောလုံးက သေတ္တာရဲ့ on, in, under နဲ့ next to။ Preposition များ |
| `translation` | Hello က မြန်မာလို ဖြစ်ပြီး ပြန်လာတယ်။ ဘာသာပြန် |
| `spelling` | စာလုံးတွေ နေရာအသီးသီးကို ပျံသွားပြီး စကားလုံး ဖြစ်တယ်။ စာလုံးပေါင်း |
| `stress` | ba-NA-na: ဖိဆိုတဲ့အပိုင်းက ပိုမြင့်ပြီး ပိုကြီးတယ်။ Word stress |
| `correction` | ဘောပင်နီက ဝါကျကို ပြင်ပေးတယ်။ အမှားများတာတွေ၊ စာရေးခြင်း |
| `opposites` | ပူနဲ့အေး၊ ကြီးနဲ့ငယ်၊ နေ့နဲ့ည။ ဆန့်ကျင်ဘက်များ |
| `plural` | ကြောင်တစ်ကောင်က သုံးကောင်ဖြစ်ပြီး s ပေါင်းတယ်။ အများကိန်း |
| `levels` | A1 ကနေ C2 အထိ လှေကားတက်တယ်။ အဆင့်များ၊ တိုးတက်မှု |
| `streak` | နေ့တိုင်း အမှန်ခြစ်ပြီး မီးတောက် ကြီးလာတယ်။ အလေ့အကျင့်၊ နေ့စဉ်လေ့ကျင့်ခြင်း |

**Content ဖန်တီးခြင်း**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `idea` | မီးသီး လင်းလာတယ်။ အကြံ၊ tip၊ ဖြေရှင်းနည်း |
| `script` | ခဲတံက စာတစ်မျက်နှာ ရေးတယ်။ Script၊ blog၊ documentation |
| `calendar` | ရက်တွေကို အမှန်ခြစ်တယ်။ အစီအစဉ်၊ deadline၊ နေ့တိုင်း post တင်ခြင်း |
| `camera` | ရုပ်ရှင်ကင်မရာ ရိုက်နေတယ်။ ရိုက်ကူးရေး၊ video ထုတ်လုပ်ခြင်း |
| `microphone` | အသံလှိုင်း ပျံ့သွားတယ်။ Voice-over၊ podcast |
| `headphones` | အသံတိုင်တွေ စည်းချက်နဲ့ လှုပ်တယ်။ နားထောင်ခြင်း၊ အသံတည်းဖြတ်ခြင်း |
| `video` | Play နှိပ်ပြီး bar ပြည့်လာတယ်။ Video၊ streaming၊ tutorial |
| `editing` | Clip ကို timeline ပေါ်မှာ ဖြတ်တယ်။ Video တည်းဖြတ်ခြင်း |
| `photo` | Flash လင်းပြီး ဓာတ်ပုံ ထွက်လာတယ်။ ပုံများ၊ thumbnail |
| `music` | ဓာတ်ပြား လည်ပြီး ဂီတသင်္ကေတတွေ တက်တယ်။ နောက်ခံသီချင်း |
| `like` | အသည်းခုန်ပြီး အရေအတွက် တိုးတယ်။ Like၊ လူကြိုက်များမှု |
| `subscribe` | Pointer က Subscribe ကို နှိပ်တယ်။ ဖိတ်ခေါ်ချက်၊ များသောအားဖြင့် နောက်ဆုံး scene |
| `bell` | ခေါင်းလောင်းမြည်ပြီး နံပါတ် တိုးတယ်။ Notification၊ alert |
| `comments` | Comment တွေ ရောက်လာတယ်။ အကြံပြုချက်၊ review၊ မေးခွန်း |
| `share` | Post တစ်ခု တခြားသူတွေဆီ ပျံ့တယ်။ Share၊ viral ဖြစ်ခြင်း |
| `chart` | Bar တွေ မြင့်ပြီး မြှား တက်တယ်။ တိုးတက်မှု၊ analytics၊ performance |
| `money` | ဒင်္ဂါးတွေ စုလာတယ်။ ဝင်ငွေ၊ ကုန်ကျစရိတ်၊ budget |

**Social media trend များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `trending` | တတိယခေါင်းစဉ်က ပထမနေရာကို တက်တယ်။ Trend၊ အဆင့်သတ်မှတ်ချက် |
| `hashtag` | # ကို ဆွဲပြီး ခေါင်းစဉ်တွေ ပေါ်လာတယ်။ Hashtag၊ ခေါင်းစဉ် |
| `feed` | Post တွေ ရွေ့ပြီး တစ်ခုက like ရတယ်။ Social media၊ news feed |
| `reels` | Video တိုတွေကို အပေါ်ပွတ်ဆွဲတယ်။ Reels, Shorts, TikTok |
| `stories` | Story တွေ ပြနေချိန် အဝိုင်း ပြည့်လာတယ်။ Instagram နဲ့ Facebook story |
| `live` | LIVE မှိတ်တုတ်မှိတ်တုတ်ဖြစ်ပြီး ကြည့်သူတွေ ဝင်လာတယ်။ Livestream |
| `influencer` | ဖုန်းနဲ့ ring light သုံးပြီး ရိုက်တယ်။ Creator၊ vlog |
| `duet` | Screen နှစ်ခြမ်းမှာ လူနှစ်ယောက် လှုပ်ရှားတယ်။ Duet၊ ပူးပေါင်းလုပ်ခြင်း |
| `dance` | မီးရောင်အောက်မှာ ကတယ်။ Dance challenge၊ ပါတီ |
| `meme` | ပုံ၊ ပြီးတော့ ဟာသ။ Meme၊ ဟာသ |
| `poll` | မဲတွေ ဝင်လာပြီး A နိုင်တယ်။ Poll၊ စစ်တမ်း |
| `reactions` | Reaction ငါးခု ခုန်ထွက်လာတယ်။ Emoji၊ engagement |
| `followers` | လူတွေ ပျံဝင်လာပြီး အရေအတွက် တိုးတယ်။ Follower၊ ပရိသတ် |
| `repost` | Post ပတ်လည်မှာ မြှားတွေ လည်တယ်။ Repost၊ content ပြန်သုံးခြင်း |
| `recommend` | ဂိတ်က post တွေကို စစ်ပြီး တချို့ကို ဖြတ်ခွင့်ပေးတယ်။ Algorithm၊ For You page |

**ပုံပြင်ပြောခြင်း**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `book` | စာရွက်လှန်ပြီး ပုံတွေ ထွက်လာတယ်။ ပုံပြင်၊ စာဖတ်ခြင်း |
| `typewriter` | “Once upon a time” ကို ရိုက်တယ်။ ပုံပြင် ဘယ်လိုစလဲ |
| `hook` | ငါးမျှားချိတ်က scroll လုပ်သူကို ဖမ်းမိတယ်။ ပထမ သုံးစက္ကန့် |
| `storyboard` | အကွက်ခြောက်ကွက် ပုံကြမ်းဆွဲတယ်။ Scene အစီအစဉ်ချခြင်း |
| `storyarc` | မျက်နှာလေးက ဇာတ်လမ်းအထွတ်အထိပ်အထိ လိုက်တက်တယ်။ ဇာတ်ကွက်၊ အထွတ်အထိပ် |
| `clapper` | Clapperboard ပိတ်ပြီး take တိုးတယ်။ Scene၊ ရိုက်ကူးရေး |
| `stage` | ကန့်လန့်ကာဖွင့်ပြီး ဦးညွှတ်တယ်။ ပွဲ၊ မိတ်ဆက် |
| `campfire` | မီးပုံဘေးမှာ ပုံပြင်ပြောတယ်။ ရိုးရာပုံပြင်၊ အမှတ်တရ |
| `journey` | သူရဲကောင်းက အလံဆီ တက်တယ်။ ပန်းတိုင်၊ တိုးတက်မှု၊ စွန့်စားခန်း |
| `twist` | ကြင်နာတဲ့ မျက်နှာဖုံးနောက်မှာ တခြားမျက်နှာ။ ဇာတ်လမ်းအလှည့်အပြောင်း၊ လိမ်လည်မှု |
| `mystery` | တံခါးပွင့်ပြီး မျက်လုံးတွေ ကြည့်နေတယ်။ လျှို့ဝှက်ချက်၊ ထိတ်လန့်ဖွယ် |
| `treasure` | သေတ္တာပွင့်ပြီး ရွှေရောင်လင်းတယ်။ ဆုလာဘ်၊ တွေ့ရှိမှု |
| `castle` | အလံတွေ လွင့်ပြီး ပြတင်းပေါက်တွေ လင်းတယ်။ ဒဏ္ဍာရီ၊ သမိုင်း |
| `night` | လက အိပ်ပြီး ကြယ်ကြွေတယ်။ အိပ်ရာဝင်ပုံပြင်၊ အိပ်မက် |
| `ending` | “The End” ကို ရေးတယ်။ နောက်ဆုံး scene |

**ဇာတ်ကောင်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `boy` | ဘောလုံးကို ပစ်ပြီး ဖမ်းတယ်။ ကလေး၊ သား |
| `girl` | ပူဖောင်းကိုင်ထားတယ်။ ကလေး၊ သမီး |
| `mother` | ကလေးချော့တယ်။ အမေ၊ ဂရုစိုက်မှု |
| `father` | လက်ပြတယ်။ အဖေ၊ ဦးလေး၊ အိမ်နီးချင်း |
| `grandma` | ဇာထိုးတယ်။ အဖွား၊ ဉာဏ်ပညာ |
| `grandpa` | တောင်ဝှေး ထောက်တယ်။ အဖိုး၊ ဆရာကြီး |
| `baby` | ချောက်ချက် လှုပ်တယ်။ ကလေးငယ်၊ အစပြုခြင်း |
| `student` | စာဖတ်ပြီး လက်ထောင်တယ်။ ကျောင်းသား၊ ဘွဲ့ရ |
| `teacher` | ကျောက်သင်ပုန်းပေါ်မှာ ဂဏန်းတွက်တယ်။ ဆရာ၊ ရှင်းပြချက် |
| `boss` | နာရီကို ကြည့်တယ်။ မန်နေဂျာ၊ deadline |
| `developer` | နားကြပ်တပ်ပြီး စာရိုက်တယ်။ Programmer |
| `doctor` | နှလုံးခုန်ဇယား ကိုင်ထားတယ်။ ဆရာဝန်၊ ကျန်းမာရေး |
| `chef` | ဒယ်ထဲက အစားအစာကို မြှောက်လှန်တယ်။ ချက်ပြုတ်ခြင်း၊ ဟင်းချက်နည်း |
| `farmer` | အပင် ကြီးလာတယ်။ စိုက်ပျိုးရေး၊ စိတ်ရှည်မှု |
| `police` | ရပ်ဖို့ လက်ပြတယ်။ ရဲ၊ စည်းကမ်း |
| `hacker` | Code အစိမ်းတွေထဲက ခေါင်းစွပ်နဲ့လူ။ တိုက်ခိုက်သူ၊ လိမ်လည်မှု |
| `hero` | ဝတ်ရုံနဲ့ ပျံတယ်။ သူရဲကောင်း၊ ဖြေရှင်းနည်း |
| `villain` | လျှပ်စီးအောက်မှာ လက်ပွတ်နေတယ်။ လူဆိုး၊ ခြိမ်းခြောက်မှု |
| `king` | ရာဇလှံတံ မြှောက်တယ်။ ဘုရင်၊ သမိုင်း၊ ခေါင်းဆောင် |
| `queen` | ယပ်တောင်နဲ့ လက်ပြတယ်။ ဘုရင်မ၊ မင်းသမီး |
| `robot` | ဘေးဘီကြည့်ပြီး လက်ပြတယ်။ AI၊ bot၊ automation |
| `ghost` | လေထဲ မျောနေတယ်။ ထိတ်လန့်ဖွယ်၊ ပုန်းနေတဲ့ bug |
| `cat` | အမြီးလှုပ်တယ်။ ကြောင်၊ အိမ်မွေးတိရစ္ဆာန် |
| `dog` | အမြီးနှံ့တယ်။ ခွေး၊ သစ္စာရှိမှု |
| `nurse` | ရှေးဦးသူနာပြုသေတ္တာ ကိုင်ထားတယ်။ သူနာပြု၊ ဂရုစိုက်မှု |
| `firefighter` | ရေပက်တယ်။ မီးသတ်သမား၊ ကယ်ဆယ်ရေး |
| `builder` | သံရိုက်တယ်။ ဆောက်လုပ်ရေးသမား၊ ပစ္စည်းလုပ်ခြင်း |
| `scientist` | ဖန်ဘူးထဲက အရောင်ပြောင်းတယ်။ သိပ္ပံ၊ စမ်းသပ်မှု |
| `astronaut` | ကြယ်တွေကြား မျောနေတယ်။ အာကာသ၊ အိပ်မက် |
| `artist` | သက်တံရောင်မျဉ်း ဆွဲတယ်။ အနုပညာ၊ design |
| `singer` | မီးရောင်အောက်မှာ သီချင်းဆိုတယ်။ အဆိုတော်၊ ကျော်ကြားမှု |
| `shopkeeper` | သစ်သီးရောင်းတယ်။ ဈေး၊ အသေးစားစီးပွားရေး |
| `monk` | သပိတ်ကိုင်ထားတယ်။ ရဟန်း၊ ဉာဏ်ပညာ၊ ရိုးရာပုံပြင် |
| `princess` | ပန်းနမ်းတယ်။ မင်းသမီး၊ ဒဏ္ဍာရီ |
| `fairy` | မှော်တုတ်တံ ဝှေ့ယမ်းတယ်။ နတ်သမီး၊ ဆုတောင်း |
| `wizard` | လင်းနေတဲ့ တောင်ဝှေးကိုင်ထားတယ်။ မှော်ပညာ၊ ဉာဏ်ရှိတဲ့ အကြံ |
| `pirate` | မှန်ပြောင်းနဲ့ ကြည့်တယ်။ ပင်လယ်ဓားပြ၊ ရတနာရှာခြင်း |
| `clown` | ဘောလုံးသုံးလုံး မြှောက်ကစားတယ်။ ပျော်စရာ၊ ဆပ်ကပ်၊ အလုပ်များစွာ တပြိုင်တည်းလုပ်ခြင်း |
| `alien` | ယာဉ်ပျံဖြတ်သွားချိန် လက်ပြတယ်။ အာကာသ၊ သူစိမ်း |

**အလုပ်ခွင်က လူများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `judge` | တူထုချတယ်။ တရားရုံး၊ ဆုံးဖြတ်ချက် |
| `lawyer` | ဖိုင်ထဲက စာကြောင်းကို ထောက်ပြတယ်။ ဥပဒေ၊ စာချုပ်၊ အကြံပေး |
| `pilot` | လေယာဉ်ဖြတ်သွားချိန် အလေးပြုတယ်။ လေယာဉ်ခရီး၊ အိပ်မက်အလုပ် |
| `reporter` | ကင်မရာကို စကားပြောတယ်။ သတင်း၊ အင်တာဗျူး |
| `dentist` | သွားဘေးမှာ မှန်ကိုင်ထားတယ်။ သွားကျန်းမာရေး |
| `mechanic` | ဂွကြီး လှည့်တယ်။ ပြုပြင်ရေး၊ ဝပ်ရှော့ |
| `waiter` | ဟင်းပူပူ သယ်လာတယ်။ စားသောက်ဆိုင်၊ ဝန်ဆောင်မှု |
| `soldier` | အလေးပြုတယ်။ စစ်သား၊ တာဝန် |
| `driver` | စတီယာရင် လှည့်တယ်။ တက္ကစီ၊ ကုန်ကား၊ လမ်းအန္တရာယ်ကင်းရှင်းရေး |
| `courier` | ပါဆယ် လာပို့တယ်။ ပစ္စည်းပို့၊ online order |
| `athlete` | ရွှေဖလား မြှောက်တယ်။ အားကစား၊ အနိုင်ရခြင်း |
| `coach` | ဝီစီမှုတ်တယ်။ လေ့ကျင့်ရေး၊ အဖွဲ့လိုက်အလုပ် |
| `tailor` | အပ်နဲ့ချည် ချုပ်တယ်။ အဝတ်အစား၊ fashion |
| `barber` | ကတ်ကြေး ညှပ်တယ်။ ဆံပင်ညှပ်ဆိုင်၊ အလှအပ |
| `photographer` | Flash နဲ့ ဓာတ်ပုံရိုက်တယ်။ ဓာတ်ပုံပညာ၊ ပွဲ |
| `detective` | မှန်ဘီလူးနဲ့ ကြည့်တယ်။ လျှို့ဝှက်ဆန်းကြယ်မှု၊ သုတေသန |
| `electrician` | ကြိုးနှစ်ချောင်း ဆက်တယ်။ လျှပ်စစ်၊ ဘေးကင်းရေး |
| `plumber` | ယိုနေတဲ့ ပိုက်ကို ပိတ်တယ်။ ပြုပြင်ရေး၊ ပြဿနာဖြေရှင်းခြင်း |
| `gardener` | ကြီးထွားနေတဲ့ ပန်းကိုင်ထားတယ်။ ဥယျာဉ်၊ ဂရုစိုက်မှု |
| `fisherman` | ငါးကို ဆွဲတင်တယ်။ ငါးဖမ်းခြင်း၊ မြစ်၊ စိတ်ရှည်မှု |
| `accountant` | ဂဏန်းတွေ ပေါင်းတယ်။ စာရင်းကိုင်၊ အခွန်၊ budget |
| `operator` | နားကြပ်နဲ့ ဖုန်းဖြေတယ်။ ဖောက်သည်ဝန်ဆောင်မှု၊ call center |
| `patient` | ပတ်တီးစည်းထားပြီး သက်သာလာတယ်။ ရောဂါ၊ အာမခံ၊ ပြန်ကောင်းခြင်း |
| `tourist` | မြေပုံဖတ်တယ်။ ခရီးသွား၊ လမ်းညွှန် |
| `sailor` | ပင်လယ်ပေါ်မှာ လက်ပြတယ်။ သင်္ဘော၊ ပင်လယ်ခရီး |
| `boxer` | လက်သီးထိုးတယ်။ လက်ဝှေ့၊ ပြိုင်ပွဲ |
| `miner` | ပေါက်ချွန်းနဲ့ တူးတယ်။ သတ္တုတွင်း၊ အလုပ်ကြမ်း |
| `dancer` | ပိုးပဝါနဲ့ ကတယ်။ မြန်မာအက၊ ယဉ်ကျေးမှု |
| `bride` | ပဝါခြုံပြီး ပန်းကိုင်ထားတယ်။ မင်္ဂလာဆောင် |
| `groom` | လက်စွပ်ဘူး ဖွင့်တယ်။ မင်္ဂလာဆောင်၊ လက်ထပ်ခွင့်တောင်းခြင်း |
| `devopsengineer` | Hoodie ပေါ်မှာ infinity loop နဲ့ လည်နေတဲ့ ဂီယာ။ DevOps၊ cloud engineer |
| `sreengineer` | နားကြပ်နဲ့ service တစ်ခုရဲ့ နှလုံးခုန်သံ။ SRE |
| `platformengineer` | ဦးထုပ်မာနဲ့ ဆောက်ဖို့ အတုံးများ။ Platform အဖွဲ့ |
| `sysadmin` | Server ဘေးမှာ cable ကိုင်ထားတယ်။ System နဲ့ network engineer |
| `footballer` | လက်ချောင်းပေါ်မှာ ဘောလုံး လှည့်တယ်။ အသင်းနဲ့ နံပါတ် ရေးပါ။ ကစားသမား |
| `goalkeeper` | လက်အိတ်ကြီးနဲ့ ဘောလုံး ဖမ်းတယ်။ ဂိုးသမား |
| `referee` | အဝါကတ် ဒါမှမဟုတ် အနီကတ် မြှောက်ပြတယ်။ စည်းမျဉ်း၊ ဆုံးဖြတ်ချက် |
| `footballmanager` | ကွင်းဘေးကနေ လက်ညှိုးထိုးပြီး အော်ပြောတယ်။ ဘောလုံးနည်းပြ၊ နည်းဗျူဟာ |
| `footballfan` | အသင်းအရောင် လည်စည်းကို မြှောက်ကိုင်ထားတယ်။ ပရိသတ် |
| `commentator` | Headset နဲ့ ပြောနေတယ်။ တိုက်ရိုက်ပွဲ၊ ဘောလုံးသတင်း |

**လုပ်ဆောင်ချက်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `typing` | Laptop မှာ စာရိုက်တယ်။ အလုပ်၊ chat၊ အိမ်စာ |
| `using phone` | လက်မနှစ်ဖက်နဲ့ ဖုန်းသုံးပြီး message တွေ ပေါ်လာတယ်။ Chat၊ ဖုန်းသုံးတဲ့အကျင့် |
| `calling` | ဖုန်းပြောပြီး နားထောင်တယ်။ ဖုန်းခေါ်ဆိုမှု၊ သတင်း |
| `pointing` | လက်ညှိုးထောင်ပြီး ရှင်းပြတယ်။ အကြံပြုချက်၊ အဓိကအချက် |
| `watching facebook` | Facebook feed ကို scroll လုပ်ပြီး like ပေးတယ်။ Social media အကျင့် |
| `watching youtube` | Play နှိပ်ပြီး ပေါက်ပေါက်စားရင်း ကြည့်တယ်။ YouTube၊ video |
| `watching tv` | TV ကြည့်ပြီး လိုင်းပြောင်းတယ်။ ညနေခင်း၊ သတင်း |
| `gaming` | Controller နဲ့ ကစားပြီး အမှတ်ရတယ်။ Video game |
| `reading` | စာအုပ်စာရွက် လှန်တယ်။ စာဖတ်ခြင်း၊ လေ့လာခြင်း |
| `writing` | စာတစ်မျက်နှာ ရေးတယ်။ အိမ်စာ၊ စာမေးပွဲ၊ diary |
| `cooking` | အိုးမွှေတယ်။ ချက်ပြုတ်ခြင်း၊ ညစာ |
| `drinking` | လက်ဖက်ရည်သောက်တယ်။ အနားယူချိန်၊ ကော်ဖီဆိုင် |
| `shopping` | အပြည့်ထည့်ထားတဲ့ အိတ်တွေ ပြတယ်။ ဈေးဝယ်ခြင်း၊ ဈေး |
| `sweeping` | ဖုန်တွေ လှဲတယ်။ သန့်ရှင်းရေး၊ အိမ်အလုပ်ကူခြင်း |
| `walking` | သစ်ပင်တွေဘေး လမ်းလျှောက်တယ်။ တစ်နေရာရာသွားခြင်း၊ ဖြည်းဖြည်းတိုးတက်ခြင်း |
| `running` | မြန်မြန် ပြေးတယ်။ အားကစား၊ နောက်ကျခြင်း |
| `cycling` | စက်ဘီးစီးတယ်။ ခရီး၊ လေ့ကျင့်ခန်း |
| `driving` | ကားစတီယာရင် လှည့်တယ်။ ခရီး၊ အလုပ် |
| `swimming` | ရေစင်အောင် ကူးတယ်။ နွေရာသီ၊ အားကစား |
| `jumping` | ကြိုးခုန်တယ်။ ကစားခြင်း၊ လေ့ကျင့်ခန်း |
| `exercise` | အလေးမတယ်။ ကျန်းမာရေး၊ ကြိုးစားအားထုတ်မှု |
| `playing football` | ဂိုးကန်သွင်းတယ်။ ဘောလုံး၊ အောင်မြင်မှု |
| `playing` | ကစားကွင်းမှာ ဒန်းစီးတယ်။ ကလေးဘဝ၊ အားလပ်ချိန် |
| `playing guitar` | ဂစ်တာတီးတယ်။ ဂီတ၊ ဝါသနာ |
| `singing` | မိုက်ကရိုဖုန်းနဲ့ သီချင်းဆိုတယ်။ သီချင်း၊ karaoke |
| `presenting` | တက်နေတဲ့ chart ကို ညွှန်ပြတယ်။ သင်ခန်းစာ၊ တင်ပြချက်၊ report |
| `painting` | နံရံဆေးသုတ်တယ်။ အိမ်အလှဆင်ခြင်း၊ ပုံစံသစ် |
| `planting tree` | သစ်ပင်ပေါက်လေး စိုက်တယ်။ စိုက်ပျိုးရေး၊ ပတ်ဝန်းကျင် |
| `digging` | ဂေါ်ပြားနဲ့ တူးတယ်။ စိုက်ပျိုးရေး၊ ဆောက်လုပ်ရေး၊ အလုပ်ကြမ်း |
| `fishing` | ငါးဟပ်တဲ့အထိ စောင့်တယ်။ ဝါသနာ၊ စိတ်ရှည်မှု |
| `meditating` | ထိုင်ပြီး အသက်ရှူတယ်။ ငြိမ်သက်မှု၊ ကျန်းမာရေး၊ ဘာသာတရား |
| `praying` | လက်အုပ်ချီတယ်။ ဘာသာတရား၊ လေးစားမှု၊ မျှော်လင့်ချက် |
| `taking photo` | ဖုန်းနဲ့ ဓာတ်ပုံရိုက်တယ်။ အမှတ်တရ၊ ခရီးသွား |
| `paying` | ငွေပေးဖို့ code ကို scan ဖတ်တယ်။ Mobile payment၊ ဈေးဝယ်ခြင်း |
| `traveling` | ခရီးဆောင်အိတ်နဲ့ လမ်းလျှောက်တယ်။ ခရီးသွား၊ နိုင်ငံခြားမှာ အလုပ်လုပ်ခြင်း |
| `climbing` | အလံဆီ တက်တယ်။ ပန်းတိုင်၊ စိန်ခေါ်မှု |
| `playing basketball` | ဘောလုံးကို ခြင်းထဲ ပစ်ထည့်တယ်။ အားကစား၊ ပန်းတိုင်ရောက်ခြင်း |
| `playing tennis` | ဘောလုံးကို ပြန်ရိုက်တယ်။ တင်းနစ်၊ ကြက်တောင် |
| `yoga` | ခြေတစ်ချောင်းနဲ့ ရပ်တယ်။ ကျန်းမာရေး၊ ဟန်ချက် |
| `skating` | Skateboard စီးပြီး ခုန်တယ်။ ဝါသနာ၊ လူငယ် |
| `sewing` | အပ်ချုပ်စက်နဲ့ အလုပ်လုပ်တယ်။ အဝတ်အစား၊ စက်ရုံ၊ အသေးစားစီးပွားရေး |
| `ironing` | အဝတ်ကို မီးပူတိုက်တယ်။ အိမ်အလုပ် |
| `carrying` | သေတ္တာအထပ်လိုက် သယ်သွားတယ်။ အိမ်ပြောင်းခြင်း၊ ဂိုဒေါင် |
| `waiting` | လက်ပတ်နာရီ ကြည့်တယ်။ တန်းစီခြင်း၊ နောက်ကျခြင်း၊ နှေးတဲ့ app |
| `celebrating` | Confetti အောက်မှာ လက်နှစ်ဖက် မြှောက်တယ်။ အောင်မြင်မှု၊ ပါတီ |
| `listening to music` | သီချင်းနဲ့ ခေါင်းညိတ်တယ်။ ဂီတ၊ podcast၊ ဘာသာစကားလေ့လာခြင်း |
| `donating` | အသည်းကို သေတ္တာထဲ ထည့်တယ်။ အလှူ၊ ကြင်နာမှု |
| `weighing` | ပေါင်ချိန်စက်ပေါ် ရပ်တယ်။ ကျန်းမာရေး၊ အစားအသောက်ထိန်းခြင်း |
| `hammering` | သစ်သားထဲ သံရိုက်တယ်။ ဆောက်လုပ်ခြင်း၊ ပြုပြင်ရေး |
| `riding motorbike` | ဦးထုပ်ဆောင်းပြီး ဆိုင်ကယ်စီးတယ်။ အလုပ်သွားခြင်း၊ ပစ္စည်းပို့၊ လမ်းအန္တရာယ်ကင်းရှင်းရေး |
| `watching football` | TV မှာ ဂိုးဝင်လို့ အားပေးတယ်။ ပွဲစဉ်၊ ပရိသတ် |
| `playing piano` | ခလုတ်တွေ နှိပ်တီးတယ်။ ဂီတသင်ခန်းစာ၊ ဖျော်ဖြေပွဲ |
| `playing drums` | ဗုံနှစ်လုံး တီးတယ်။ တီးဝိုင်း၊ စည်းချက်၊ ပွဲတော် |
| `playing violin` | ဘိုးတံနဲ့ ကြိုးတွေကို ဆွဲတီးတယ်။ ဂန္ထဝင်ဂီတ |
| `playing flute` | ပုလွေပေါ်မှာ လက်ချောင်းတွေ လှုပ်တယ်။ ဂီတ၊ ယဉ်ကျေးမှု |
| `playing volleyball` | ပိုက်ပေါ် ဘောလုံးရိုက်ကျော်တယ်။ အသင်းလိုက်အားကစား |
| `playing chess` | ကျားကွက်ပေါ်မှာ အရုပ်ရွှေ့တယ်။ ဗျူဟာ၊ စဉ်းစားခြင်း |
| `reading newspaper` | သတင်းစာ ဖြန့်ကိုင်ထားတယ်။ သတင်း၊ မနက်ခင်း |
| `writing on whiteboard` | Board ပေါ်မှာ အစီအစဉ်ဆွဲတယ်။ သင်ခန်းစာ၊ အစီအစဉ်ချခြင်း၊ system design |
| `recording video` | သုံးချောင်းထောက်ပေါ်က ကင်မရာနဲ့ ရိုက်တယ်။ Vlog၊ ရုပ်ရှင်ရိုက်ခြင်း |
| `taking photo with camera` | ကင်မရာ flash လင်းပြီး ဓာတ်ပုံ ပေါ်လာတယ်။ ဓာတ်ပုံပညာ၊ ပွဲ |
| `recording podcast` | မိုက်ကရိုဖုန်းထဲ စကားပြောတယ်။ Podcast၊ ရေဒီယို၊ အသံပိုင်းအလုပ် |
| `listening to radio` | ရေဒီယိုအဟောင်း နားထောင်တယ်။ သတင်း၊ သီချင်း၊ ဟိုးအရင်က |
| `riding horse` | ကွင်းပြင်မှာ မြင်းစီးတယ်။ ခရီး၊ အားကစား၊ ပုံပြင် |
| `flying drone` | Drone မောင်းတယ်။ ရိုက်ကူးရေး၊ စိုက်ပျိုးရေး၊ နည်းပညာ |
| `brainstorming` | အကြံစာရွက်လေးတွေ board ပေါ် ပြည့်လာတယ်။ Workshop၊ ဖန်တီးမှု |
| `signing contract` | စာရွက်မှာ လက်မှတ်ထိုးတယ်။ သဘောတူညီချက်၊ မိတ်ဖက်၊ အလုပ်သစ် |
| `unboxing` | လင်းလက်နေတဲ့ ပါဆယ်ဖွင့်တယ်။ ပစ္စည်းအသစ်၊ review |
| `going live` | Ring light ထဲက ဖုန်းကို စကားပြောတယ်။ Live ရောင်းခြင်း၊ creator |
| `welcoming` | တံခါးဝမှာ လက်ပြတယ်။ ဝန်ထမ်းသစ်၊ ဖောက်သည်သစ် |
| `packing order` | ပစ္စည်းတွေ သေတ္တာထဲ ထည့်တယ်။ Online ဆိုင်၊ ပစ္စည်းပို့ |
| `helping customer` | နားကြပ်နဲ့ မေးခွန်းဖြေတယ်။ ဖောက်သည်ဝန်ဆောင်မှု၊ help desk |
| `cutting ribbon` | ဖဲကြိုးနီ ဖြတ်တယ်။ ဖွင့်ပွဲ၊ စတင်မိတ်ဆက်ခြင်း |
| `planning` | Board ပေါ်မှာ အလုပ်တွေ ရွှေ့တယ်။ Project၊ agile အဖွဲ့ |
| `posting online` | Post share ပြီး like တွေ ဝင်လာတယ်။ Social media၊ marketing အဖွဲ့ |
| `hiring` | We are hiring ဆိုင်းဘုတ် ကိုင်ထားတယ်။ အလုပ်ခေါ်စာ၊ ဝန်ထမ်းရှာခြင်း |
| `answering pager` | ညဘက် ဖုန်းက နှိုးလိုက်တယ်။ On call |
| `fixing server` | မီးနီတွေ စိမ်းတဲ့အထိ ဂွလှည့်တယ်။ ပြုပြင်ရေး၊ ထိန်းသိမ်းရေး |
| `watching dashboard` | Chart ခုန်တက်တာကို ချက်ချင်းမြင်တယ်။ Monitoring၊ SRE |
| `deploying app` | ခလုတ်နီ နှိပ်လိုက်လို့ ဒုံးပျံထွက်တယ်။ Release |
| `plugging cable` | Cable ကို switch ထဲ တပ်တယ်။ Network၊ data center |
| `building platform` | အတုံးတစ်ခုပေါ်တစ်ခု ဆင့်ပြီး နောက်ဆုံးမှာ အလံ။ Platform အဖွဲ့ |
| `raising hand` | မေးခွန်းနဲ့အတူ လက်ထောင်တယ်။ အတန်း၊ မေးခွန်း |
| `showing card` | A, B နဲ့ C ကတ်တွေ ပြတယ်။ ကလေးသင်ကြားရေး |
| `repeating words` | စကားလုံးကို ကြားပြီး လိုက်ဆိုတယ်။ နားထောင်ပြီး လိုက်ဆိုခြင်း |
| `shooting ball` | အရှိန်နဲ့ ကန်လိုက်တဲ့ ဘောလုံး။ ဂိုး၊ တိုက်စစ် |
| `dribbling` | ခြေထောက်နား ဘောလုံးကပ်ပြီး ပြေးတယ်။ ကျွမ်းကျင်မှု |
| `passing ball` | ကစားသမား ၂ ယောက် အချင်းချင်း ဘောလုံးပေးတယ်။ အသင်းလိုက် ကစားခြင်း |
| `heading ball` | ခုန်ပြီး ခေါင်းတိုက်တယ်။ ထောင့်ကန်ဘော၊ ဖြတ်တင်ဘော |
| `overhead kick` | လေထဲမှာ နောက်ပြန် ကန်တယ်။ အပတ်စဉ် အကောင်းဆုံးဂိုး |
| `saving goal` | ဂိုးရှေ့မှာ ပစ်ခုန်ပြီး ကာတယ်။ ဂိုးသမား၊ ဂိုးကာခြင်း |
| `taking penalty` | ပင်နယ်တီအမှတ်ကနေ ဂိုးသမားကို ကျော်ပြီး ကန်သွင်းတယ်။ ပင်နယ်တီ |
| `taking free kick` | ဘောလုံးက လူတန်းကို ကွေ့ပြီး ကျော်တယ်။ ပြစ်ဒဏ်ဘော |
| `tackling` | လျှောထိုးပြီး ဘောလုံး ရယူတယ်။ ခံစစ်ကစားသမား |
| `throwing in` | လက် ၂ ဖက်နဲ့ ဘောလုံး ပစ်သွင်းတယ်။ စည်းမျဉ်း |
| `juggling ball` | ဘောလုံးကို မြေမကျအောင် ကန်ပြီး ရေတွက်တယ်။ လေ့ကျင့်ရေး |
| `celebrating goal` | စက္ကူပန်းတွေအောက်မှာ ဒူးနဲ့ လျှောပြီး အောင်ပွဲခံတယ်။ ဂိုး၊ အနိုင် |
| `lifting trophy` | ဖလားကို မြှောက်ကိုင်တယ်။ ချန်ပီယံ၊ ဗိုလ်လုပွဲ |
| `showing yellow card` | အဝါကတ် မြှောက်ပြတယ်။ သတိပေးချက်၊ စည်းမျဉ်း |
| `showing red card` | အနီကတ် မြှောက်ပြတယ်။ ကွင်းထဲက ထုတ်ခြင်း |
| `blowing whistle` | ခရာ မှုတ်တယ်။ ပွဲစ၊ ပထမပိုင်းပြီး၊ ပွဲပြီး |
| `waving scarf` | ခေါင်းပေါ်မှာ လည်စည်း ဝှေ့ယမ်းတယ်။ ပရိသတ်၊ ဒါဘီပွဲ |

**စီးပွားရေးနဲ့ marketing**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `email` | စာအိတ်ထဲက စာထွက်လာတယ်။ Email၊ newsletter၊ စုံစမ်းမေးမြန်းခြင်း |
| `webinar` | Screen ပေါ်မှာ ဟောပြောသူနဲ့ ကြည့်သူများ။ Webinar၊ online ပွဲ |
| `campaign` | Message တစ်ခုက post အများကြီး ဖြစ်သွားတယ်။ Campaign၊ digital marketing |
| `dashboard` | Screen ပေါ်မှာ chart တွေ လှုပ်တယ်။ Data၊ performance၊ ရလဒ်စောင့်ကြည့်ခြင်း |
| `kpi` | လက်တံက အစိမ်းရောင်ဆီ တက်တယ်။ ပန်းတိုင်၊ performance၊ KPI |
| `report` | Chart ပါတဲ့ စာမျက်နှာ ပြီးသွားတယ်။ Report၊ ရလဒ် |
| `roadmap` | လမ်းက မှတ်တိုင်တွေဖြတ်ပြီး အလံဆီ ရောက်တယ်။ ဗျူဟာ၊ အစီအစဉ် |
| `review` | ဖောက်သည်က ကြယ်ငါးပွင့် ပေးတယ်။ Review၊ စိတ်ကျေနပ်မှု |
| `certificate` | ဖဲကြိုးဆု ရတယ်။ အရည်အသွေး၊ သင်တန်း၊ ISO |
| `briefcase` | အစီအစဉ်၊ အကြံနဲ့ ငွေ ထွက်လာတယ်။ စီးပွားရေးဝန်ဆောင်မှု၊ portfolio |
| `teamwork` | အပိုင်းလေးပိုင်း ဆက်သွားတယ်။ အဖွဲ့လိုက်အလုပ်၊ မိတ်ဖက်၊ ဖြေရှင်းနည်း |
| `badge` | ဝန်ထမ်းကတ် လှုပ်နေတယ်။ ဝန်ထမ်း၊ လုပ်ဖော်ကိုင်ဖက်သစ်၊ ပွဲ |
| `countdown` | 3, 2, 1, go။ စတင်မိတ်ဆက်ခြင်း၊ မကြာခင်ကုန်မယ့် အထူးဈေး |
| `coupon` | 20% voucher ကို ညှပ်ထုတ်တယ်။ လျှော့ဈေး၊ promotion |
| `checklist` | အလုပ်တွေ အမှန်ခြစ်တယ်။ လိုအပ်ချက်၊ လျှောက်နည်း၊ စစ်ဆေးခြင်း |
| `abtest` | Version နှစ်ခု ပြိုင်ပြီး B နိုင်တယ်။ ကြော်ငြာ၊ testing |
| `customers` | ပျော်ရွှင်တဲ့ ဖောက်သည်တွေအလယ်က ကုမ္ပဏီ။ Community၊ CRM |
| `brand` | Logo၊ စာလုံးနဲ့ အရောင်များ။ Branding၊ design |
| `compliance` | ဒိုင်းအောက်မှာ စည်းမျဉ်းတွေ စစ်တယ်။ မူဝါဒ၊ စည်းမျဉ်း၊ ယုံကြည်မှု |
| `contentcalendar` | Post တွေက တစ်လလုံး ပြည့်လာတယ်။ Content အစီအစဉ်၊ အချိန်ဇယား |

**စက်ပစ္စည်းတွေနဲ့ လုပ်ဆောင်ချက်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `watching laptop` | Laptop မှာ video ကြည့်တယ်။ ရုပ်ရှင်၊ online video |
| `watching computer` | ကွန်ပျူတာမှာ video ကြည့်တယ်။ Video၊ tutorial |
| `watching tablet` | Tablet မှာ video ကြည့်တယ်။ ကာတွန်း၊ ကလေး |
| `watching phone` | ဖုန်းမှာ video ကြည့်တယ်။ Video တို၊ အားလပ်ချိန် |
| `typing computer` | ကွန်ပျူတာမှာ စာရေးတယ်။ ရုံးအလုပ်၊ coding |
| `typing tablet` | Tablet မှာ စာရေးတယ်။ မှတ်စု၊ form |
| `playing game on laptop` | Laptop မှာ game ကစားတယ်။ Game၊ အနားယူချိန် |
| `playing game on computer` | ကွန်ပျူတာမှာ game ကစားတယ်။ Computer game၊ esports |
| `playing game on tablet` | Tablet မှာ game ကစားတယ်။ ပညာပေး game |
| `playing game on phone` | ဖုန်းမှာ game ကစားတယ်။ Mobile game၊ screen time |
| `reading on laptop` | Laptop မှာ ဆောင်းပါးဖတ်တယ်။ သုတေသန၊ သတင်း |
| `reading on computer` | ကွန်ပျူတာမှာ ဆောင်းပါးဖတ်တယ်။ စာရွက်စာတမ်း၊ သုတေသန |
| `reading on tablet` | Tablet မှာ ဆောင်းပါးဖတ်တယ်။ E-book၊ မဂ္ဂဇင်း |
| `reading on phone` | ဖုန်းမှာ ဆောင်းပါးဖတ်တယ်။ သတင်း၊ blog |
| `video call on laptop` | Laptop နဲ့ video call ပြောတယ်။ Online meeting၊ remote work |
| `video call on computer` | ကွန်ပျူတာနဲ့ video call ပြောတယ်။ Meeting၊ support |
| `video call on tablet` | Tablet နဲ့ video call ပြောတယ်။ မိသားစု၊ online ဆရာဝန် |
| `video call on phone` | ဖုန်းနဲ့ video call ပြောတယ်။ အဝေးက မိသားစု၊ သူငယ်ချင်း |
| `studying on laptop` | Laptop မှာ online သင်ခန်းစာ လိုက်လုပ်တယ်။ သင်တန်း၊ e-learning |
| `studying on computer` | ကွန်ပျူတာမှာ online သင်ခန်းစာ လိုက်လုပ်တယ်။ သင်တန်း၊ လေ့ကျင့်ရေး |
| `studying on tablet` | Tablet မှာ online သင်ခန်းစာ လိုက်လုပ်တယ်။ ကျောင်း၊ အိမ်စာ |
| `studying on phone` | ဖုန်းမှာ online သင်ခန်းစာ လိုက်လုပ်တယ်။ နေရာမရွေး လေ့လာခြင်း |

**ခံစားချက်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `happy` | Confetti အောက်မှာ ခုန်တယ်။ ပျော်ရွှင်မှု၊ အောင်မြင်မှု |
| `sad` | မိုးတိမ်အောက်မှာ ရပ်နေတယ်။ ဝမ်းနည်းမှု၊ ကျရှုံးမှု |
| `angry` | အငွေ့တွေ ထွက်လာတယ်။ ဒေါသ၊ စိတ်ပျက်မှု |
| `surprised` | မျက်နှာကို လက်နဲ့အုပ်တယ်။ အံ့သြမှု၊ သတင်းကြီး |
| `laughing` | တဟားဟား ရယ်တယ်။ ဟာသ |
| `crying` | မျက်ရည်တွေ အိုင်ဖြစ်တယ်။ ဝမ်းနည်းပူဆွေးမှု၊ ဒရာမာ |
| `thinking` | မေးခွန်းက အဖြေ ဖြစ်သွားတယ်။ ဆုံးဖြတ်ချက်၊ အကြံ |
| `confused` | ခေါင်းကုတ်တယ်။ သံသယ၊ မရှင်းတဲ့အရာ |
| `scared` | တုန်နေတယ်။ ကြောက်ရွံ့မှု၊ အန္တရာယ် |
| `sleeping` | ကုတင်ပေါ်မှာ အိပ်တယ်။ အနားယူခြင်း၊ စောင့်ဆိုင်းခြင်း |
| `romance` | လူနှစ်ယောက်ကြားမှာ အသည်းခုန်တယ်။ အချစ်ဇာတ်လမ်း |

**ဇာတ်ကောင်များ အတူတူ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `conversation` | လူနှစ်ယောက် အလှည့်ကျ ပြောတယ်။ စကားပြောခန်း၊ အကြံပေး |
| `argument` | လူနှစ်ယောက် အော်ငြင်းတယ်။ ပဋိပက္ခ၊ ဆွေးနွေးငြင်းခုံခြင်း |
| `friends` | သူငယ်ချင်းသုံးယောက် ဖက်ထားတယ်။ ခင်မင်မှု |
| `family` | ခေါင်မိုးအောက်က လူလေးယောက်။ မိသားစု၊ အိမ် |
| `classroom` | ကျောင်းသားတွေ လက်ထောင်တယ်။ သင်ခန်းစာ၊ ကျောင်း |
| `meeting` | လူလေးယောက် စားပွဲမှာ ဆွေးနွေးတယ်။ Meeting၊ အစီအစဉ်ချခြင်း |
| `interview` | မေးခွန်းနဲ့ အဖြေ။ အင်တာဗျူး၊ podcast |
| `handshake` | လူနှစ်ယောက် လက်ဆွဲနှုတ်ဆက်တယ်။ သဘောတူညီချက် |
| `crowd` | ပရိသတ် ၁၃ ယောက် အားပေးတယ်။ ပရိသတ်၊ fan များ |
| `secret` | တစ်ယောက်က တိုးတိုးပြော၊ တစ်ယောက်က အံ့သြတယ်။ လျှို့ဝှက်ချက်၊ အတင်းအဖျင်း |
| `chase` | တစ်ယောက်ပြေး၊ တစ်ယောက်လိုက်တယ်။ Action၊ ပြိုင်ဆိုင်မှု |

**ကလေးငယ်များအတွက် တိရစ္ဆာန်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `bunny` | နားရွက်ခေါက်ပြီး မုန်လာဥနီ ကိုင်ထားတယ်။ ယုန်၊ ကလေးငယ် |
| `bear` | ခုန်နေတဲ့ အသည်းကို ဖက်ထားတယ်။ ဝက်ဝံ၊ ကြင်နာတဲ့ သူငယ်ချင်း |
| `duck` | တောင်ပံခတ်တယ်။ ဘဲ၊ ရေ |
| `elephant` | နှာမောင်းနဲ့ ရေပက်တယ်။ ဆင်၊ ကြီးပေမယ့် နူးညံ့သူ |
| `lion` | တိုးတိုးလေး ဟိန်းတယ်။ ခြင်္သေ့၊ ရဲရင့်ခြင်း |
| `monkey` | ငှက်ပျောသီး မြှောက်တယ်။ မျောက်၊ ကျီစယ်ခြင်း |
| `pig` | ရေအိုင်ထဲ ခုန်တယ်။ ဝက်၊ ပျော်စရာနဲ့ ပေပွခြင်း |
| `cow` | ခေါင်းလောင်းမြည်တယ်။ နွား၊ ခြံ၊ နို့ |
| `frog` | အရွက်ပေါ်မှာ ခုန်တယ်။ ဖား၊ ရေကန်၊ မိုး |
| `owl` | သစ်ကိုင်းပေါ်မှာ ခေါင်းစောင်းတယ်။ ဇီးကွက်၊ ည၊ ပညာရှိသူငယ်ချင်း |
| `tiger` | အစင်းပါတဲ့ အမြီး လှုပ်တယ်။ ကျား၊ ခွန်အား |
| `panda` | ဝါးစားတယ်။ ပန်ဒါ၊ ငြိမ်သက်မှု |
| `fox` | အမြီးကြီး ယမ်းတယ်။ မြေခွေး၊ ပါးနပ်တဲ့ လှည့်ကွက် |
| `mouse` | ဒိန်ခဲကိုက်စားတယ်။ ကြွက်၊ သေးငယ်သူ |
| `sheep` | အမွှေးပွပွတွေ လှုပ်တယ်။ သိုး၊ ခြံ၊ အိပ်ချိန် |
| `horse` | လည်ဆံမွေး ခါတယ်။ မြင်း၊ ခရီး |
| `chicken` | တောင်ပံခတ်ပြီး ဥတစ်လုံး ပေါ်လာတယ်။ ခြံ၊ မနက်ခင်း |
| `penguin` | မာဖလာနဲ့ ယိုင်ယိုင်လေး လျှောက်တယ်။ ပင်ဂွင်း၊ အေးတဲ့နေရာ |
| `turtle` | အခွံထဲပုန်းပြီး ပြန်ကြည့်တယ်။ လိပ်၊ ဖြည်းဖြည်းမှန်မှန် |
| `giraffe` | လည်ပင်းရှည် ကိုင်းတယ်။ သစ်ကုလားအုတ်၊ မြင့်တဲ့အရာ |
| `crocodile` | ပါးစပ် ဖျပ်ခနဲ ပိတ်တယ်။ မိကျောင်း၊ ပုံပြင်ထဲက အန္တရာယ် |
| `squirrel` | ဝက်သစ်ချသီးစားတယ်။ ရှဉ့်၊ နောက်အတွက် စုဆောင်းခြင်း |

**ကလေးတွေ ကစားရင်း လေ့လာတယ်**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `sun` | ပြုံးပြီး အလင်းတန်းတွေ လည်တယ်။ မနက်ခင်း၊ နွေးတဲ့နေ့ |
| `rainbow` | အရောင်တွေ တစ်ရောင်ချင်း ဆေးခြယ်တယ်။ အရောင်၊ မိုးရွာပြီးချိန် |
| `rain` | ပြုံးနေတဲ့ တိမ်က မိုးရွာတယ်။ ရာသီဥတု၊ ရေအိုင် |
| `flower` | ကြီးထွား၊ ပွင့်ပြီး ပြုံးတယ်။ ဥယျာဉ်၊ ကြီးပြင်းလာခြင်း |
| `butterfly` | ပန်းတွေပေါ် ပျံတယ်။ ဥယျာဉ်၊ ပြောင်းလဲမှု |
| `star` | ကြယ်က လှုပ်ပြီး ကြယ်လေးတွေ လင်းတယ်။ အိပ်ချိန်၊ ဆုတောင်း၊ ချီးကျူးခြင်း |
| `fish` | ရေကူးပြီး ပူဖောင်းမှုတ်တယ်။ ပင်လယ်၊ ရေကန် |
| `ball` | ခုန်နေတယ်။ ကစားခြင်း၊ မျှဝေခြင်း |
| `blocks` | A, B နဲ့ C က မျှော်စင် ဖြစ်တယ်။ စာလုံး၊ ဆောက်ခြင်း |
| `train` | မီးခိုးနဲ့ လှိမ့်သွားတယ်။ ရထား၊ ခရီး |
| `car` | သစ်ပင်တွေဘေး မောင်းသွားတယ်။ ကား၊ ခရီး |
| `boat` | လှိုင်းပေါ်မှာ လှုပ်နေတယ်။ လှေ၊ မြစ် |
| `balloons` | ပူဖောင်းသုံးလုံး ယိမ်းတယ်။ ပါတီ၊ အရောင် |
| `counting` | ပန်းသီးတွေကို 1 ကနေ 5 အထိ ရေတွက်တယ်။ ဂဏန်း |
| `shapes` | စက်ဝိုင်း၊ စတုရန်းနဲ့ တြိဂံ ခုန်တယ်။ ပုံသဏ္ဌာန် |
| `colors` | ရောင်စုံခဲတံတွေက အနီ၊ အဝါ၊ အစိမ်း၊ အပြာ ဆွဲတယ်။ အရောင်၊ အနုပညာ |
| `brushing teeth` | ကလေးက သွားတိုက်တယ်။ ကျန်းမာတဲ့အကျင့်၊ အိပ်ချိန် |
| `washing hands` | ဆပ်ပြာနဲ့ လက်ဆေးတယ်။ ကျန်းမာတဲ့အကျင့်၊ အစားမစားခင် |
| `bath` | ကလေးက ရေချိုးကန်ထဲ ရေပက်ကစားတယ်။ ရေချိုးချိန် |
| `eating` | ဇွန်းက ပါးစပ်ဆီ သွားတယ်။ ထမင်းစားချိန်၊ အစားအစာအသစ် စမ်းခြင်း |
| `peekaboo` | လက်နောက်မှာ ပုန်းပြီး ပြန်ကြည့်တယ်။ တူတူရေဝါး၊ အံ့သြစရာ |
| `clapping` | စည်းချက်နဲ့ လက်ခုပ်တီးတယ်။ သီချင်း၊ တော်လိုက်တာ |
| `hug` | ကလေးနဲ့ ဝက်ဝံ ဖက်တယ်။ ချစ်ခြင်း၊ တောင်းပန်ခြင်း၊ မျှဝေခြင်း |
| `birthday` | ဖယောင်းတိုင် မှုတ်တယ်။ မွေးနေ့၊ ပါတီ |

**တောတိရစ္ဆာန်၊ ခြံမွေးတိရစ္ဆာန်နဲ့ ငှက်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `goat` | ဆိတ်က ဝါးနေတယ်။ တိရစ္ဆာန်၊ ခြံ |
| `zebra` | မြင်းကျားက နားရွက်လှုပ်တယ်။ တိရစ္ဆာန် |
| `snake` | မြွေက လျှာထုတ်တယ်။ တိရစ္ဆာန် |
| `bird` | ငှက်က တောင်ပံခတ်တယ်။ တိရစ္ဆာန် |
| `dinosaur` | ဒိုင်နိုဆောက ခေါင်းညိတ်ပြီး အမြီးယမ်းတယ်။ တိရစ္ဆာန်၊ ရှေးရှေးတုန်းက |
| `dragon` | နဂါးက တောင်ပံခတ်တယ်။ ပုံပြင်၊ နှစ်သစ်ကူး |
| `wolf` | ဝံပုလွေမီးခိုးရောင်က နားရွက်လှုပ်တယ်။ တိရစ္ဆာန်၊ တော |
| `deer` | ဦးချိုပါတဲ့ သမင်။ တိရစ္ဆာန်၊ တော |
| `camel` | ဘို့နှစ်ခုပါတဲ့ ကုလားအုတ်။ တိရစ္ဆာန်၊ သဲကန္တာရ |
| `kangaroo` | သားပိုက်ကောင်က ကလေးနဲ့ ခုန်တယ်။ တိရစ္ဆာန်၊ သြစတြေးလျ |
| `koala` | ကိုအာလာ။ တိရစ္ဆာန်၊ သြစတြေးလျ |
| `hippo` | ရေမြင်း။ တိရစ္ဆာန်၊ မြစ် |
| `rhino` | ချိုပါတဲ့ ကြံ့။ တိရစ္ဆာန် |
| `hedgehog` | ဆူးတွေပါတဲ့ ဖြူကောင်လေး။ တိရစ္ဆာန်၊ တော |
| `bat` | လင်းနို့က တောင်ပံခတ်တယ်။ တိရစ္ဆာန်၊ ည |
| `buffalo` | ကျွဲ။ တိရစ္ဆာန်၊ ခြံ၊ လယ်ကွင်း |
| `donkey` | နားရွက်ရှည်တဲ့ မြည်း။ တိရစ္ဆာန်၊ ခြံ |
| `raccoon` | မျက်နှာဖုံးမည်းနဲ့ ရက်ကွန်း။ တိရစ္ဆာန်၊ ည |
| `hamster` | ဟမ်စတာ စားနေတယ်။ တိရစ္ဆာန်၊ အိမ်မွေး |
| `lizard` | ပုတ်သင်က အမြီးလှုပ်တယ်။ တိရစ္ဆာန် |
| `parrot` | သစ်ကိုင်းပေါ်က ရောင်စုံကြက်တူရွေး။ ငှက်၊ အိမ်မွေး |
| `peacock` | ဒေါင်းက အမြီးဖြန့်ပြတယ်။ ငှက်၊ အလှအပ၊ မြန်မာ |
| `flamingo` | ခြေတစ်ချောင်းနဲ့ ရပ်နေတဲ့ ဖလမင်ဂိုပန်းရောင်။ ငှက် |
| `swan` | ရေပေါ်က ငန်း။ ငှက်၊ ရေကန် |
| `eagle` | လင်းယုန် ပျံတယ်။ ငှက်၊ အာဏာ၊ အမြင် |

**အင်းဆက်နဲ့ သတ္တဝါလေးများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `bee` | ပျားက တောင်ပံခတ်တယ်။ တိရစ္ဆာန်၊ ပျားရည် |
| `ant` | ပုရွက်ဆိတ် လျှောက်တယ်။ တိရစ္ဆာန်၊ အလုပ်ကြိုးစားခြင်း |
| `ladybug` | လေဒီဘတ်ပိုးက တောင်ပံဖွင့်တယ်။ တိရစ္ဆာန်၊ ဥယျာဉ် |
| `snail` | ခရု ဖြည်းဖြည်းသွားတယ်။ တိရစ္ဆာန်၊ နှေးခြင်း |
| `spider` | ပင့်ကူက ကြိုးမှာ တွဲလောင်းခိုတယ်။ အင်းဆက်နဲ့ သတ္တဝါလေးများ၊ ပင့်ကူအိမ် |
| `scorpion` | ကင်းမြီးကောက်က အမြီးလှုပ်တယ်။ အန္တရာယ်၊ သတ္တဝါလေးများ |
| `caterpillar` | ခူကောင် တွားသွားတယ်။ အင်းဆက်၊ ကြီးထွားခြင်း၊ ပြောင်းလဲမှု |
| `dragonfly` | ပုစဉ်းက တောင်ပံခတ်တယ်။ အင်းဆက်၊ ရေကန် |
| `grasshopper` | နှံကောင် ခုန်တယ်။ အင်းဆက်၊ ဥယျာဉ် |

**ငါးနဲ့ ပင်လယ်သတ္တဝါများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `whale` | ဝေလငါးက ရေမှုတ်တယ်။ တိရစ္ဆာန်၊ ပင်လယ် |
| `shark` | ငါးမန်း ကူးတယ်။ တိရစ္ဆာန်၊ အန္တရာယ် |
| `octopus` | ရေဘဝဲက လက်တွေ လှုပ်တယ်။ တိရစ္ဆာန်၊ ပင်လယ်၊ အလုပ်များစွာ |
| `crab` | ဂဏန်းက လက်မလှုပ်တယ်။ တိရစ္ဆာန်၊ ကမ်းခြေ |
| `goldfish` | ရွှေငါး ကူးတယ်။ ငါး၊ အိမ်မွေး |
| `clownfish` | အဖြူစင်းပါတဲ့ လိမ္မော်ရောင်ငါး။ ငါး၊ သန္တာကျောက်တန်း |
| `angelfish` | အပြာစင်းပါတဲ့ အဝါရောင်ငါး။ ငါး၊ ငါးပြတိုက် |
| `pufferfish` | ငါးပူတင်း ဖောင်းလာတယ်။ ငါး၊ အန္တရာယ် |
| `tuna` | တူနာငါး ကူးတယ်။ ငါး၊ အစားအစာ |
| `catfish` | နှုတ်ခမ်းမွေးပါတဲ့ ငါးခူ။ ငါး၊ မြစ်၊ အစားအစာ |
| `swordfish` | ဓားရှည်ပါတဲ့ ငါး။ ငါး၊ အမြန်နှုန်း |
| `dolphin` | လင်းပိုင် ကူးတယ်။ ပင်လယ်၊ ဉာဏ်ကောင်းတဲ့ သတ္တဝါ |
| `seahorse` | ရေနဂါး မျောနေတယ်။ ပင်လယ် |
| `jellyfish` | ရေခူ အတက်အကျ လှုပ်တယ်။ ပင်လယ် |
| `starfish` | ပြုံးနေတဲ့ ကြယ်ငါး။ ပင်လယ်၊ ကမ်းခြေ |
| `shrimp` | ပုစွန်။ ပင်လယ်၊ အစားအစာ |
| `lobster` | ပုစွန်ထုပ်ကြီးက လက်မလှုပ်တယ်။ ပင်လယ်၊ အစားအစာ |
| `squid` | ပြည်ကြီးငါးက လက်တွေ လှုပ်တယ်။ ပင်လယ်၊ အစားအစာ |
| `stingray` | လိပ်ကျောက်ငါး လျှောကူးတယ်။ ပင်လယ် |
| `seal` | ပင်လယ်ဖျံက ဘောလုံးကစားတယ်။ ပင်လယ်၊ ဖျော်ဖြေပွဲ |
| `seashell` | ကမ်းခြေက ခရုခွံ။ ပင်လယ်၊ အားလပ်ရက် |

**သစ်သီးများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `orange` | အရွက်ပါတဲ့ လိမ္မော်သီး။ သစ်သီး၊ ဖျော်ရည် |
| `apple` | ပန်းသီးနီ။ သစ်သီး၊ ကျန်းမာရေး |
| `banana` | ငှက်ပျောသီးဝါ။ သစ်သီး |
| `lemon` | သံပုရာသီးဝါ (lemon)။ သစ်သီး၊ အချဉ် |
| `grapes` | စပျစ်သီးခိုင်။ သစ်သီး |
| `mango` | သရက်သီးမှည့်။ သစ်သီး၊ နွေရာသီ |
| `watermelon` | ဖရဲသီးစိတ်။ သစ်သီး၊ နွေရာသီ |
| `strawberry` | စတော်ဘယ်ရီသီး။ သစ်သီး၊ အချို |
| `pineapple` | နာနတ်သီး။ သစ်သီး |
| `pear` | သစ်တော်သီးစိမ်း။ သစ်သီး |
| `peach` | မက်မွန်သီးနုနု။ သစ်သီး |
| `cherry` | ချယ်ရီသီးနှစ်လုံး။ သစ်သီး |
| `kiwi` | ကီဝီသီးတစ်ခြမ်း။ သစ်သီး |
| `coconut` | ပိုက်ပါတဲ့ အုန်းသီး။ သစ်သီး၊ အဖျော်ယမကာ၊ ကမ်းခြေ |
| `papaya` | သင်္ဘောသီးတစ်ခြမ်း။ သစ်သီး |
| `durian` | ဆူးပါတဲ့ ဒူးရင်းသီး။ သစ်သီး |
| `dragonfruit` | နဂါးမောက်သီးတစ်ခြမ်း။ သစ်သီး |
| `avocado` | ထောပတ်သီးတစ်ခြမ်း။ သစ်သီး၊ ကျန်းမာရေး |
| `guava` | မာလကာသီးတစ်ခြမ်း။ သစ်သီး |
| `lime` | သံပုရာသီးစိမ်းတစ်ခြမ်း (lime)။ သစ်သီး၊ အချဉ် |
| `blueberry` | ဘလူးဘယ်ရီသီးသုံးလုံး။ သစ်သီး |
| `raspberry` | ရက်စ်ဘယ်ရီသီး။ သစ်သီး |
| `pomegranate` | ခွဲထားတဲ့ သလဲသီး။ သစ်သီး |
| `lychee` | လိုင်ချီးသီးများ၊ တစ်လုံးက အခွံခွာထားတယ်။ သစ်သီး |
| `mangosteen` | ခွဲထားတဲ့ မင်းဂွတ်သီး။ သစ်သီး |
| `rambutan` | အမွှေးပါတဲ့ ကြက်မောက်သီး။ သစ်သီး |
| `jackfruit` | ခွဲထားတဲ့ ပိန္နဲသီး။ သစ်သီး |
| `plum` | ခရမ်းရောင် ဆီးသီး (plum)။ သစ်သီး |

**ဟင်းသီးဟင်းရွက်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `tomato` | ခရမ်းချဉ်သီး။ ဟင်းသီးဟင်းရွက်၊ ချက်ပြုတ်ခြင်း |
| `carrot` | မုန်လာဥနီ။ ဟင်းသီးဟင်းရွက် |
| `mushroom` | ပြုံးနေတဲ့ မှို။ အစားအစာ၊ တော |
| `potato` | အာလူး။ ဟင်းသီးဟင်းရွက် |
| `onion` | ကြက်သွန်နီ။ ဟင်းသီးဟင်းရွက်၊ ချက်ပြုတ်ခြင်း |
| `garlic` | ကြက်သွန်ဖြူ။ ဟင်းသီးဟင်းရွက်၊ ချက်ပြုတ်ခြင်း |
| `corn` | ပြောင်းဖူး။ ဟင်းသီးဟင်းရွက်၊ ခြံ |
| `cabbage` | ဂေါ်ဖီထုပ်။ ဟင်းသီးဟင်းရွက် |
| `broccoli` | ပန်းဂေါ်ဖီစိမ်း။ ဟင်းသီးဟင်းရွက်၊ ကျန်းမာရေး |
| `cauliflower` | ပန်းဂေါ်ဖီ။ ဟင်းသီးဟင်းရွက် |
| `eggplant` | ခရမ်းသီး။ ဟင်းသီးဟင်းရွက် |
| `cucumber` | သခွားသီးနဲ့ အစိတ်တစ်စိတ်။ ဟင်းသီးဟင်းရွက်၊ အသုပ် |
| `pumpkin` | ရွှေဖရုံသီး။ ဟင်းသီးဟင်းရွက်၊ Halloween |
| `chili` | ငရုတ်သီးနီ။ ဟင်းသီးဟင်းရွက်၊ အစပ် |
| `bellpepper` | ငရုတ်ပွဝါ။ ဟင်းသီးဟင်းရွက် |
| `peas` | အတောင့်ထဲက ပဲစေ့များ။ ဟင်းသီးဟင်းရွက်၊ အဖွဲ့လိုက်အလုပ် |
| `greenbeans` | ပဲတောင့်စိမ်းသုံးတောင့်။ ဟင်းသီးဟင်းရွက် |
| `lettuce` | ဆလတ်ရွက်။ ဟင်းသီးဟင်းရွက်၊ အသုပ် |
| `radish` | အရွက်ပါတဲ့ မုန်လာဥ။ ဟင်းသီးဟင်းရွက် |
| `ginger` | ဂျင်း။ ဟင်းသီးဟင်းရွက်၊ ချက်ပြုတ်ခြင်း၊ ကျန်းမာရေး |
| `okra` | ရုံးပတီသီးနှစ်တောင့်။ ဟင်းသီးဟင်းရွက် |
| `beetroot` | မုန်လာဥနီလုံး (beetroot)။ ဟင်းသီးဟင်းရွက် |

**ယာဉ်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `taxi` | တက္ကစီဝါ မောင်းသွားတယ်။ ယာဉ်၊ မြို့ |
| `policecar` | မီးလင်းနေတဲ့ ရဲကား။ ယာဉ်၊ အကူအညီ |
| `racecar` | မြန်ဆန်တဲ့ ပြိုင်ကား။ ယာဉ်၊ အမြန်နှုန်း |
| `jeep` | ဂျစ်ကားစိမ်း။ ယာဉ်၊ ခရီး |
| `van` | ဗင်ကား မောင်းသွားတယ်။ ယာဉ်၊ မိသားစု၊ ပစ္စည်းပို့ |
| `schoolbus` | ကျောင်းကားဝါ။ ယာဉ်၊ ကျောင်း |
| `firetruck` | လှေကားပါတဲ့ မီးသတ်ကား။ ယာဉ်၊ အကူအညီ |
| `garbagetruck` | အမှိုက်ကား။ ယာဉ်၊ သန့်ရှင်းတဲ့မြို့ |
| `excavator` | မြေတူးစက် တူးနေတယ်။ ယာဉ်၊ ဆောက်လုပ်ခြင်း |
| `cementmixer` | ဘိလပ်မြေကားက စည်လှည့်တယ်။ ယာဉ်၊ ဆောက်လုပ်ခြင်း |
| `bicycle` | စီးသူမပါတဲ့ စက်ဘီး။ ယာဉ်၊ ကျန်းမာရေး |
| `scooter` | စကူတာဆိုင်ကယ်။ ယာဉ်၊ မြို့ |
| `trishaw` | ဘေးတွဲပါတဲ့ ဆိုက်ကား။ ယာဉ်၊ မြန်မာ |
| `threewheeler` | သုံးဘီးတက္ကစီ။ ယာဉ်၊ မြန်မာ၊ မြို့ |
| `oxcart` | နွားက လှည်းဆွဲတယ်။ ယာဉ်၊ ရွာ၊ ပုဂံ |
| `helicopter` | လေပေါ်က ရဟတ်ယာဉ်။ ယာဉ်၊ ကယ်ဆယ်ရေး |
| `spaceship` | မီးထွက်နေတဲ့ အာကာသဒုံးပျံ။ ယာဉ်၊ အာကာသ၊ အစပြုခြင်း |
| `hotairballoon` | မီးပုံးပျံ။ ယာဉ်၊ ပုဂံ၊ ခရီး |
| `ship` | ပင်လယ်ပေါ်က သင်္ဘောကြီး။ ယာဉ်၊ ခရီး |
| `submarine` | ရေအောက်က ရေငုပ်သင်္ဘော။ ယာဉ်၊ ပင်လယ် |
| `metro` | မြို့ထဲက ရထား။ ယာဉ်၊ မြို့ |

**ပုံသဏ္ဌာန်များ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `circle` | စက်ဝိုင်းနီ။ ပုံသဏ္ဌာန် |
| `square` | အနားလေးဖက်ညီ စတုရန်းပြာ။ ပုံသဏ္ဌာန် |
| `triangle` | အနားသုံးဖက်ပါတဲ့ တြိဂံဝါ။ ပုံသဏ္ဌာန် |
| `rectangle` | ထောင့်မှန်စတုဂံစိမ်း။ ပုံသဏ္ဌာန် |
| `oval` | ဘဲဥပုံ ခရမ်းရောင်။ ပုံသဏ္ဌာန် |
| `diamond` | ထောင့်ပေါ်မှာ ရပ်နေတဲ့ စိန်ပုံ။ ပုံသဏ္ဌာန် |
| `pentagon` | အနားငါးဖက်။ ပုံသဏ္ဌာန် |
| `hexagon` | အနားခြောက်ဖက်။ ပုံသဏ္ဌာန် |
| `octagon` | ရပ်ဆိုင်းဘုတ်လို အနားရှစ်ဖက်။ ပုံသဏ္ဌာန် |
| `trapezoid` | အနားလေးဖက်၊ နှစ်ဖက်က အပြိုင်။ ပုံသဏ္ဌာန် |
| `parallelogram` | စောင်းနေတဲ့ ထောင့်မှန်စတုဂံ။ ပုံသဏ္ဌာန် |
| `semicircle` | စက်ဝိုင်းတစ်ခြမ်း။ ပုံသဏ္ဌာန် |
| `heart` | အသည်းခုန်တယ်။ ပုံသဏ္ဌာန်၊ အချစ် |
| `crescent` | လပုံ။ ပုံသဏ္ဌာန်၊ ည |
| `cross` | အပေါင်းပုံ။ ပုံသဏ္ဌာန်၊ သင်္ချာ |
| `arrow` | ညာဘက်ညွှန်တဲ့ မြှား။ ပုံသဏ္ဌာန်၊ ဦးတည်ရာ |
| `cube` | ကုဗတုံး။ ထုထည်ပုံ |
| `sphere` | ဘောလုံးဝိုင်း။ ထုထည်ပုံ |
| `cone` | ကတော့ပုံ။ ထုထည်ပုံ |
| `cylinder` | ဆလင်ဒါပုံ။ ထုထည်ပုံ |
| `pyramid` | ပိရမစ်ပုံ။ ထုထည်ပုံ |

**A ကနေ Z အထိ စာလုံးများ:** `:letter-a:`, `:letter-b:`, `:letter-c:`, `:letter-d:`, `:letter-e:`, `:letter-f:`, `:letter-g:`, `:letter-h:`, `:letter-i:`, `:letter-j:`, `:letter-k:`, `:letter-l:`, `:letter-m:`, `:letter-n:`, `:letter-o:`, `:letter-p:`, `:letter-q:`, `:letter-r:`, `:letter-s:`, `:letter-t:`, `:letter-u:`, `:letter-v:`, `:letter-w:`, `:letter-x:`, `:letter-y:`, `:letter-z:`

**ဂဏန်းများ:** `:number-0:`, `:number-1:`, `:number-2:`, `:number-3:`, `:number-4:`, `:number-5:`, `:number-6:`, `:number-7:`, `:number-8:`, `:number-9:`, `:number-10:`, `:number-11:`, `:number-12:`, `:number-13:`, `:number-14:`, `:number-15:`, `:number-16:`, `:number-17:`, `:number-18:`, `:number-19:`, `:number-20:`, `:number-30:`, `:number-40:`, `:number-50:`, `:number-60:`, `:number-70:`, `:number-80:`, `:number-90:`, `:number-100:`

**မြန်မာအက္ခရာ က ကနေ အ:** `:myanmar-ka:`, `:myanmar-kha:`, `:myanmar-ga:`, `:myanmar-gha:`, `:myanmar-nga:`, `:myanmar-sa:`, `:myanmar-hsa:`, `:myanmar-za:`, `:myanmar-zha:`, `:myanmar-nya:`, `:myanmar-tta:`, `:myanmar-ttha:`, `:myanmar-dda:`, `:myanmar-ddha:`, `:myanmar-nna:`, `:myanmar-ta:`, `:myanmar-hta:`, `:myanmar-da:`, `:myanmar-dha:`, `:myanmar-na:`, `:myanmar-pa:`, `:myanmar-hpa:`, `:myanmar-ba:`, `:myanmar-bha:`, `:myanmar-ma:`, `:myanmar-ya:`, `:myanmar-ra:`, `:myanmar-la:`, `:myanmar-wa:`, `:myanmar-tha:`, `:myanmar-ha:`, `:myanmar-lla:`, `:myanmar-a:`

**မြန်မာဂဏန်းများ:** `:myanmar-0:`, `:myanmar-1:`, `:myanmar-2:`, `:myanmar-3:`, `:myanmar-4:`, `:myanmar-5:`, `:myanmar-6:`, `:myanmar-7:`, `:myanmar-8:`, `:myanmar-9:`, `:myanmar-10:`

**အစားအစာနဲ့ အိမ်သုံးပစ္စည်းများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `egg` | ကြက်ဥ။ မနက်စာ၊ ချက်ပြုတ်ခြင်း |
| `cup` | ကော်ဖီ ဒါမှမဟုတ် လက်ဖက်ရည်တစ်ခွက်။ အနားယူချိန်၊ မနက်ခင်း |
| `umbrella` | ထီး။ မိုး၊ ရာသီဥတု |
| `pencil` | ခဲတံ။ ကျောင်း၊ စာရေးခြင်း |
| `hat` | ကောက်ရိုးဦးထုပ်။ အဝတ်အစား၊ နေပူ |
| `chair` | ကုလားထိုင်။ ပရိဘောဂ၊ အခန်း |
| `water` | ပူဖောင်းပါတဲ့ ရေတစ်ခွက်။ အဖျော်ယမကာ၊ ကျန်းမာရေး |
| `milk` | နို့တစ်ဘူး။ အဖျော်ယမကာ၊ မနက်စာ |
| `bread` | ပေါင်မုန့်တစ်လုံး။ အစားအစာ၊ မနက်စာ |
| `burger` | ဘာဂါ။ အစားအစာ၊ နေ့လယ်စာ |
| `cactus` | အိုးထဲက ရှားစောင်းပင်။ အပင်၊ သဲကန္တာရ |
| `sofa` | ဆိုဖာ။ ပရိဘောဂ၊ အိမ် |
| `lamp` | မီးအိမ် လင်းနေတယ်။ ပရိဘောဂ၊ ညနေခင်း |

**စီးပွားရေးနဲ့ ဘဏ္ဍာရေး**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `bank` | ဒင်္ဂါးတွေ ဘဏ်ထဲ ကျတယ်။ ဘဏ်လုပ်ငန်း၊ ချေးငွေ |
| `stocks` | Candle တွေ တက်လိုက်ကျလိုက်။ စတော့ဈေးကွက်၊ ရင်းနှီးမြှုပ်နှံမှု၊ အန္တရာယ် |
| `savings` | ဒင်္ဂါးတွေ စုဘူးထဲ ဝင်တယ်။ ငွေစုခြင်း၊ budget |
| `contract` | စာရွက်ကို လက်မှတ်ထိုးပြီး အတည်ပြုတယ်။ စာချုပ်၊ သဘောတူညီချက်၊ မူဝါဒ |
| `invoice` | ပြေစာ ထုတ်တယ်။ ငွေတောင်းခံလွှာ၊ အခွန်၊ ကုန်ကျစရိတ် |
| `funnel` | အများကြီးဝင်ပြီး အနည်းငယ် ထွက်တယ်။ Marketing၊ အရောင်း၊ ဝန်ထမ်းခေါ်ခြင်း |
| `target` | မြှားက အလယ်ကို ထိတယ်။ ပန်းတိုင်၊ အာရုံစိုက်မှု၊ ပစ်မှတ်ဖောက်သည် |

**ကျန်းမာရေးနဲ့ ဆေးပညာ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `heartbeat` | နှလုံးခုန်ပြီး မျဉ်းဆွဲတယ်။ ကျန်းမာရေး၊ ကြံ့ခိုင်မှု |
| `medicine` | ပုလင်းထဲက ဆေးပြားတွေ ကျတယ်။ ဆေးဝါး၊ ဆေးဆိုင် |
| `syringe` | ဆေးထိုးအပ် ဖိထိုးတယ်။ ကာကွယ်ဆေး၊ ဆေးထိုးခြင်း၊ သွေးစစ်ခြင်း |
| `hospital` | ပြတင်းပေါက်တွေ လင်းတယ်။ ဆေးရုံ၊ ဆေးခန်း |
| `ambulance` | မီးဖွင့်ပြီး အမြန်မောင်းတယ်။ အရေးပေါ်၊ ရှေးဦးသူနာပြု |
| `dna` | DNA ကြိုးနှစ်မျှင် လည်တယ်။ ဇီဝဗေဒ၊ မျိုးရိုးလက္ခဏာ |
| `lungs` | အသက်ရှူသွင်း ရှူထုတ်။ အသက်ရှူခြင်း၊ ဆေးလိပ်၊ လေထုညစ်ညမ်းမှု |
| `virus` | ရောဂါပိုး လှုပ်နေတယ်။ ရောဂါ၊ သန့်ရှင်းရေး၊ ကွန်ပျူတာ virus |
| `tooth` | သွားကို တောက်ပတဲ့အထိ တိုက်တယ်။ သွားကျန်းမာရေး (အိမ်မှာ) |

**သိပ္ပံ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `atom` | Electron တွေ nucleus ကို ပတ်တယ်။ ရူပဗေဒ၊ ဓာတုဗေဒ |
| `magnet` | သံလုံးတွေ ဆွဲယူတယ်။ သံလိုက်ဓာတ်၊ ဖောက်သည်ဆွဲဆောင်ခြင်း |
| `planets` | ဂြိုဟ်တွေ နေကို ပတ်တယ်။ အာကာသ၊ နက္ခတ္တဗေဒ |
| `volcano` | ချော်ရည် ပန်းထွက်တယ်။ ပထဝီဝင်၊ သဘာဝဘေး |
| `microscope` | မှန်ဘီလူးအောက်မှာ ဆဲလ်တွေ လှုပ်တယ်။ ဇီဝဗေဒ၊ သုတေသန |
| `earth` | ကမ္ဘာ လည်တယ်။ ပထဝီဝင်၊ ပတ်ဝန်းကျင်၊ ကမ္ဘာ့သတင်း |
| `telescope` | ကြယ်တစ်ပွင့်ကို လိုက်ကြည့်တယ်။ နက္ခတ္တဗေဒ၊ ရှေ့ကို မျှော်ကြည့်ခြင်း |
| `circuit` | ခလုတ်ပိတ်ပြီး မီးသီးလင်းတယ်။ လျှပ်စစ်၊ electronics |
| `gravity` | ပန်းသီး ကျတယ်။ ရူပဗေဒ၊ အား |

**စက်မှုနဲ့ စွမ်းအင်**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `factory` | မီးခိုးခေါင်းတိုင် မီးခိုးထွက်ပြီး ဂီယာလည်တယ်။ ကုန်ထုတ်လုပ်မှု၊ ညစ်ညမ်းမှု |
| `crane` | အဆောက်အအုံပေါ် အတုံးတွေ မတင်တယ်။ ဆောက်လုပ်ရေး၊ project |
| `robotarm` | ပစ္စည်းကို ကောက်ပြီး ပြန်ချတယ်။ Automation၊ စက်ရုပ်ပညာ |
| `conveyor` | သေတ္တာတွေ ဖြတ်သွားပြီး တံဆိပ်တုံးထုတယ်။ ထုတ်လုပ်ရေးလိုင်း၊ အရည်အသွေးစစ်ဆေးခြင်း |
| `battery` | 100% အထိ အားသွင်းတယ်။ စွမ်းအင်၊ လျှပ်စစ်ကား၊ အနားယူခြင်း |
| `solar` | နေရောင်က မီးသီးကို လင်းစေတယ်။ နေစွမ်းအင်၊ သန့်ရှင်းတဲ့စွမ်းအင် |
| `turbine` | လေက တာဘိုင်နှစ်ခုကို လည်စေတယ်။ လေစွမ်းအင်၊ ရာသီဥတု |
| `repair` | ဂွက နတ်ကို လှည့်တယ်။ ပြုပြင်ရေး၊ ထိန်းသိမ်းရေး၊ support |

**စိုက်ပျိုးရေးနဲ့ အစားအစာ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `tractor` | လယ်ကွင်းထဲ မောင်းသွားတယ်။ စိုက်ပျိုးရေး၊ စက်ကိရိယာ |
| `harvest` | စပါး ရွှေရောင်ဖြစ်လာတယ်။ ရိတ်သိမ်းခြင်း၊ စိုက်ပျိုးရေး၊ ရလဒ် |
| `watering` | အပင်ကြီးလာပြီး ပန်းပွင့်တယ်။ ဥယျာဉ်စိုက်ခြင်း၊ ကြီးထွားမှု၊ ဂရုစိုက်မှု |
| `pizza` | အစိတ်တွေကို တစ်စိတ်ချင်း ယူတယ်။ အစားအစာ၊ မျှဝေခြင်း၊ အပိုင်းကိန်း |
| `noodles` | တူက ခေါက်ဆွဲပူပူကို မတယ်။ စားသောက်ဆိုင်၊ ဟင်းချက်နည်း |
| `icecream` | ရေခဲမုန့်သုံးလုံး ကတော့ပေါ် ကျတယ်။ အချိုပွဲ၊ နွေရာသီ |

**ခရီးသွားနဲ့ သယ်ယူပို့ဆောင်ရေး**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `plane` | တိမ်တွေဖြတ် ပျံတယ်။ လေယာဉ်ခရီး၊ ခရီးသွား၊ နိုင်ငံခြားသွားခြင်း |
| `bus` | လူတွေတင်ပြီး မောင်းတယ်။ အများသုံးယာဉ်၊ ကျောင်းခရီး |
| `motorcycle` | လမ်းပေါ်မှာ စီးသွားတယ်။ ဆိုင်ကယ်၊ လမ်းအန္တရာယ်ကင်းရှင်းရေး |
| `truck` | ကုန်တွေ သယ်တယ်။ ကုန်စည်ပို့ဆောင်ရေး၊ အိမ်ပြောင်းခြင်း |
| `traffic` | မီးနီကနေ မီးစိမ်း ပြောင်းတယ်။ လမ်းအန္တရာယ်ကင်းရှင်းရေး၊ စည်းကမ်း |
| `map` | နေရာအမှတ်အထိ လမ်းကြောင်းဆွဲတယ်။ လမ်းညွှန်၊ ခရီး၊ roadmap |
| `suitcase` | လှိမ့်သွားတယ်။ ခရီးသွား၊ အထုပ်ပြင်ခြင်း၊ နိုင်ငံခြားမှာ အလုပ်လုပ်ခြင်း |

**ဆိုင်နဲ့ ပစ္စည်းပို့ခြင်း**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `cart` | ပစ္စည်းတွေ လှည်းထဲ ကျတယ်။ Online ဆိုင်၊ checkout |
| `parcel` | သေတ္တာကို ပိတ်၊ တိပ်ကပ်ပြီး အတည်ပြုတယ်။ Order၊ ပစ္စည်းပို့ |
| `store` | ဆိုင်တံခါး ဖွင့်တယ်။ အသေးစားစီးပွားရေး၊ ဆိုင်ဖွင့်တဲ့နေ့ |
| `forklift` | သေတ္တာကို စင်ပေါ် တင်တယ်။ ဂိုဒေါင်၊ လက်ကျန်ပစ္စည်း |
| `discount` | ဈေးနှုန်းကတ်မှာ -50% ပြတယ်။ လျှော့ဈေး၊ promotion |
| `gift` | လက်ဆောင် ပွင့်တယ်။ လက်ဆောင်၊ ဆု၊ အံ့သြစရာ |

**အိမ်နဲ့ မြို့**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `house` | မီးတွေလင်းပြီး မီးခိုးတက်တယ်။ အိမ်၊ အိမ်ခြံမြေ၊ မိသားစု |
| `city` | မြင့်မားတဲ့ အဆောက်အအုံတွေမှာ ပြတင်းပေါက်တွေ လင်းတယ်။ မြို့၊ ကုမ္ပဏီ |
| `washer` | အဝတ်တွေ လည်တယ်။ အဝတ်လျှော်ခြင်း၊ အိမ်အလုပ် |
| `elevator` | အထပ်နံပါတ်တက်ပြီး တံခါးပွင့်တယ်။ အဆောက်အအုံ၊ အဆင့် |

**သဘာဝနဲ့ ရာသီဥတု**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `recycle` | အရွက်ပတ်လည်မှာ မြှားသုံးခု လည်တယ်။ ပြန်လည်အသုံးပြုခြင်း၊ ပတ်ဝန်းကျင် |
| `storm` | လျှပ်စီးလက်တယ်။ မုန်တိုင်း၊ ရာသီဥတု၊ ပြဿနာ |
| `snow` | နှင်းလူရုပ်ပေါ် နှင်းကျတယ်။ ဆောင်းရာသီ၊ အေးတဲ့နေရာ |
| `forest` | သစ်ပင်တွေယိမ်းပြီး ငှက်တွေပျံတယ်။ သဘာဝ၊ သစ်တော |
| `ocean` | လှိုင်းလိမ့်ပြီး လင်းပိုင်ခုန်တယ်။ ပင်လယ်၊ အားလပ်ရက် |
| `sunrise` | နေထွက်လာတယ်။ မနက်ခင်း၊ အစသစ် |

**ဥပဒေ၊ သတင်းနဲ့ လူမှုရေး**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `gavel` | တူ ထုချလိုက်တယ်။ တရားရုံး၊ ဆုံးဖြတ်ချက်၊ လေလံ |
| `justice` | ချိန်ခွင်က စောင်းပြီး မျှသွားတယ်။ ဥပဒေ၊ တရားမျှတမှု၊ နှိုင်းယှဉ်ခြင်း |
| `ballot` | မဲတစ်ပြား သေတ္တာထဲ ဝင်တယ်။ ရွေးကောက်ပွဲ၊ ရွေးချယ်မှု |
| `news` | ခေါင်းစဉ်ပါတဲ့ သတင်းအစီအစဉ်။ သတင်း၊ ကြေညာချက် |
| `flag` | အလံလွင့်တယ်။ နိုင်ငံ၊ အမျိုးသားနေ့ |
| `megaphone` | ကျယ်ကျယ်လောင်လောင် အော်ပြောတယ်။ ကြေညာချက်၊ ကြော်ငြာ |

**အားကစားနဲ့ ပွဲများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `trophy` | ဆုဖလား တောက်ပတယ်။ အနိုင်ရခြင်း၊ ဆုပေးပွဲ |
| `medal` | ဆုတံဆိပ် လှုပ်နေတယ်။ အားကစား၊ ဂုဏ်ပြုခြင်း |
| `fireworks` | မီးရှူးမီးပန်း ပွင့်တယ်။ နှစ်သစ်ကူး၊ ဂုဏ်ပြုပွဲ |
| `chess` | မြင်းရုပ်ရွှေ့ပြီး check ပေးတယ်။ ဗျူဟာ၊ ကြိုတွေးခြင်း |

**မြန်မာ့ယဉ်ကျေးမှု**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `pagoda` | ရွှေစေတီ တောက်ပတယ်။ မြန်မာ၊ ဘာသာတရား၊ လပြည့်နေ့ |
| `lantern` | မီးပုံးတွေ လွင့်တက်တယ်။ သီတင်းကျွတ်၊ တန်ဆောင်တိုင်၊ ဆုတောင်း |
| `waterfestival` | ငွေဖလားထဲက ရေပက်တယ်။ သင်္ကြန်၊ နှစ်သစ်ကူး |
| `lotus` | ရေပေါ်မှာ ကြာပန်းပွင့်တယ်။ ငြိမ်သက်မှု၊ ဘာသာတရား၊ အလှအပ |

**ဘောလုံးပွဲများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `scoreboard` | ကိုယ်ရေးတဲ့ ရမှတ်အထိ ဂိုးတွေ တက်လာတယ်၊ badge ၂ ခုနဲ့။ ပွဲရလဒ် |
| `formation` | ကစားသမား ၁၁ ယောက် ကိုယ့်နေရာဆီ ပြေးသွားတယ်။ နည်းဗျူဟာ |
| `stadium` | ပရိသတ်ပြည့်နေတဲ့ ကွင်းပေါ် မီးတွေ ထိုးထားတယ်။ ပွဲနေ့ |
| `footballgoal` | ဘောလုံးက ပိုက်ကို ထိတယ်။ ဂိုး |
| `soccerball` | ဘောလုံး ခုန်ပြီး လည်တယ်။ ဘောလုံးအကြောင်းအရာ |
| `footballshirt` | နံပါတ်ပါတဲ့ အသင်းအရောင် ဂျာစီ။ အပြောင်းအရွှေ့၊ ကစားသမား |
| `footballboots` | အောက်ခြေ သံမှိုပါတဲ့ ဘောလုံးဖိနပ် တစ်ရံ။ လေ့ကျင့်ရေး၊ ပစ္စည်း |
| `whistle` | ဒိုင်လူကြီးရဲ့ ခရာ မြည်တယ်။ အစနဲ့ အဆုံး |
| `yellowcard` | လက်တစ်ဖက်က အဝါကတ် ကိုင်ပြတယ်။ သတိပေးချက် |
| `redcard` | လက်တစ်ဖက်က အနီကတ် ကိုင်ပြတယ်။ ကွင်းထဲက ထုတ်ခြင်း |
| `cornerflag` | ကွင်းထောင့်မှာ အလံ လွင့်နေတယ်။ ထောင့်ကန်ဘော |
| `varcheck` | ဂိုးကို မျက်နှာပြင်မှာ ပြန်စစ်တယ်။ VAR |
| `substitution` | နံပါတ် ၂ ခုပါတဲ့ ဘုတ်။ လူစားထိုးခြင်း |
| `matchclock` | မိနစ်ပြတဲ့ နာရီ။ အချိန်၊ နာကျင်အချိန်ပို |
| `possession` | ဘောလုံးကို ဘယ်သူ ပိုပိုင်လဲ စက်ဝိုင်းနဲ့ ပြတယ်။ ပွဲရဲ့ ဂဏန်းများ |
| `leaguetable` | အသင်းတစ်သင်း ထိပ်ဆုံးကို တက်သွားတယ်။ ဇယား |
| `knockout` | အသင်း ၈ သင်း၊ ၄ သင်း၊ ၂ သင်း၊ ၁ သင်း။ ဖလားပွဲ |
| `offside` | ဘယ်သူ ကျော်နေလဲ မျဉ်းနဲ့ ပြတယ်။ စည်းမျဉ်း |
| `penaltyshootout` | တစ်သင်း ၅ ချက်စီ ကန်တယ်။ ဗိုလ်လုပွဲ |
| `club` | ကိုယ်ပိုင်စာလုံးပါတဲ့ badge။ ဘယ်အသင်းအတွက်မဆို |

**ဘောလုံးဖလားများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `leaguetrophy` | ကြယ်နဲ့ ဖဲကြိုးပါတဲ့ ငွေရောင်ဖလား။ လိဂ်ချန်ပီယံ |
| `europeancup` | ကြယ်ဝိုင်းထဲက ငွေရောင် ဖလားလုံး။ Champions League |
| `europatrophy` | လိမ္မော်ရောင် အစင်းပါတဲ့ ဖလားအမြင့်။ Europa League |
| `conferencetrophy` | အစိမ်းရောင် မျဉ်းတွေ ပတ်ထားတဲ့ ငွေရောင်ဖလား။ Conference League |
| `domesticcup` | အဖုံးပါတဲ့ ရှေးဟောင်း ငွေဖလား။ FA Cup နဲ့ တခြား နိုင်ငံတွင်းဖလား |
| `leaguecup` | အစိမ်းရောင် ဖဲကြိုးပါတဲ့ ဖလားသေး။ League Cup |
| `supercup` | ဘောလုံးပါတဲ့ ငွေရောင် ဒိုင်း။ Super Cup၊ Community Shield |
| `goldenboot` | ရွှေဖိနပ်။ ဂိုးသွင်းအများဆုံး |
| `goldenglove` | ရွှေလက်အိတ်။ အကောင်းဆုံး ဂိုးသမား |
| `bestplayer` | MVP လို့ရေးထားတဲ့ ရွှေကြယ်။ ပွဲရဲ့ အကောင်းဆုံးကစားသမား |

**ဘောလုံးအသင်းများ**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `arsenal` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `astonvilla` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `bournemouth` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `brentford` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `brighton` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `chelsea` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `coventry` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `crystalpalace` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `everton` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `fulham` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `hull` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `ipswich` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `leeds` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `liverpool` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `mancity` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `manunited` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `newcastle` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `nottinghamforest` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `sunderland` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `tottenham` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `burnley` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `westham` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `wolverhampton` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ အင်္ဂလန်ဘောလုံး |
| `realmadrid` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `barcelona` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `atletico` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `bayern` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `dortmund` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `leverkusen` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `psg` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `intermilan` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `acmilan` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `juventus` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `napoli` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `asroma` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `ajaxamsterdam` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `psv` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `benfica` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `fcporto` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `sportingcp` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `celtic` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `galatasaray` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |
| `fenerbahce` | အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge။ ဥရောပဘောလုံး |

**2D ပုံများ (v2)**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `bunny-v2` | လည်စည်းပတ်ထားတဲ့ 2D ကာတွန်း ယုန်လေးက ခုန်ပြီး မုန်လာဥနီ ကိုင်ထားတယ်။ ပုံပြင်၊ ကလေး |
| `person-v2` | Hoodie ဝတ်ထားတဲ့ 2D ကာတွန်း လူတစ်ယောက်က လက်ပြတယ်၊ ခေါင်းကနေ ခြေထောက်အထိ။ အသုံးပြုသူ၊ နှုတ်ဆက်ခြင်း |

**Anime ပုံများ (v3)**

| နာမည် | ဘာမြင်ရလဲ |
|---|---|
| `bunny-v3` | မျက်လုံးကြီးကြီး တောက်တောက်နဲ့ ဖဲကြိုးဝတ် anime ယုန်လေးက ပျော်ပြီး ခုန်တယ်။ ပုံပြင်၊ ကလေး |
| `person-v3` | Anime လူတစ်ယောက်က လက်ပြတယ်၊ ဆံပင်နဲ့ လည်စည်း လေထဲ လွင့်နေတယ်။ ပုံပြင်၊ နှုတ်ဆက်ခြင်း |

</details>

<a id="actions"></a>

## လုပ်ဆောင်ချက်များ

တစ်ယောက်ယောက်က တစ်ခုခု လုပ်နေတာပါ။ လူ ဒါမှမဟုတ် တိရစ္ဆာန်ကို ရှေ့မှာ ရေးပါ: `girl typing: Su`။ အောက်ပါ ဇာတ်ကောင်တိုင်းက လုပ်ဆောင်ချက်အားလုံး လုပ်နိုင်ပါတယ်: `man`, `woman`, `boy`, `girl`, `mother`, `father`, `grandma`, `grandpa`, `student`, `teacher`, `developer`, `boss`, `devopsengineer`, `sreengineer`, `platformengineer`, `sysadmin`, `baby`, `doctor`, `chef`, `farmer`, `police`, `hacker`, `hero`, `villain`, `king`, `queen`, `robot`, `ghost`, `cat`, `dog`, `nurse`, `firefighter`, `builder`, `scientist`, `astronaut`, `artist`, `singer`, `shopkeeper`, `monk`, `princess`, `fairy`, `wizard`, `pirate`, `clown`, `alien`, `judge`, `lawyer`, `pilot`, `reporter`, `dentist`, `mechanic`, `waiter`, `soldier`, `driver`, `courier`, `athlete`, `coach`, `tailor`, `barber`, `photographer`, `detective`, `electrician`, `plumber`, `gardener`, `fisherman`, `accountant`, `operator`, `patient`, `tourist`, `sailor`, `boxer`, `miner`, `dancer`, `bride`, `groom`, `footballer`, `goalkeeper`, `referee`, `footballmanager`, `footballfan`, `commentator`, `bunny`, `bear`, `duck`, `elephant`, `lion`, `monkey`, `pig`, `cow`, `frog`, `owl`, `tiger`, `panda`, `fox`, `mouse`, `sheep`, `horse`, `chicken`, `penguin`, `turtle`, `giraffe`, `crocodile`, `squirrel`။

**တိရစ္ဆာန်နဲ့ တခြားဇာတ်ကောင်များ (Animals and other characters)။** ဇာတ်ကောင်တိုင်းက လုပ်ဆောင်ချက်အားလုံး လုပ်နိုင်ပါတယ်။ တိရစ္ဆာန်၊ ရဲ၊ ဘုရင်၊ စက်ရုပ် စသဖြင့်ပါ။

````text
```motion
bear watching youtube: Toddy
cat using phone: Mimi
police drinking coffee: ဦးဘ
robot cooking: Robo
```
````

**မျက်နှာ၊ ဆံပင်နဲ့ ဦးထုပ်များ (Face, hair and hats)။** Label နောက်က ကွင်းထဲမှာ ရေးပါ။ မျက်နှာ: happy, sad, angry, surprised စသဖြင့်။ ဆံပင်: short hair, long hair, curly hair, spiky hair, bob, bun, pigtails, bald။ glasses, cap, hat, crown, helmet, headset လည်း ရပါတယ်။

````text
```motion
girl using phone: Su (happy, curly hair, glasses)
boy typing: Aung (serious, cap, red)
bear reading: Toddy (crown, slow)
```
````

**လုပ်ဆောင်ချက်နဲ့ စက်ပစ္စည်း (Action and device)။** လုပ်ဆောင်ချက်နောက်မှာ စက်နာမည် ရေးပါ: laptop, computer, tablet, phone ဒါမှမဟုတ် tv။ typing, watching, reading, studying, playing game နဲ့ video call တို့မှာ ရပါတယ်။

````text
```motion
boy typing on computer: မောင်မောင်
girl watching phone: မြမြ
father watching tv: ဖေဖေ
grandma video call on tablet: ဘွားဘွား
```
````

**တစ်ခုခု တီးပါ၊ ကစားပါ (Play something)။** ဂီတနဲ့ အားကစား: playing နောက်မှာ guitar, piano, drums, violin, flute, football, volleyball, basketball, tennis ဒါမှမဟုတ် chess ရေးပါ။

````text
```motion
boy playing football: ဘောလုံး
girl playing guitar: ဂစ်တာ
student playing piano: စန္ဒရား
```
````

**ဘယ်သူလုပ်လဲ ပြောပါ (Say who does it)။** လူကို အရင်ရေးပြီး လုပ်ဆောင်ချက်ကို နောက်မှာ ရေးပါ။ : နောက်က စာက နာမည်လို label ပါ။

````text
```motion
girl using phone: မြမြ
boy gaming: မောင်မောင်
grandpa watching youtube: ဘိုးဘိုး
mother cooking: မေမေ
```
````

**Scene တစ်ခုမှာ လုပ်ဆောင်ချက်တစ်ခု (One action in a scene)။** လုပ်ဆောင်ချက်တစ်ခုတည်းက scene တစ်ခုလုံး ပြည့်ပါတယ်။ အသံနဲ့ ပြောတဲ့ ဇာတ်လမ်းအတွက် ကောင်းပါတယ်။

````text
## ညနေခင်း

မြမြ Facebook ကြည့်နေပါတယ်။

```motion
girl watching facebook
```
````

**တစ်နေ့တာ အဆင့်ဆင့် (A day in steps)။** လူတစ်ယောက်တည်း၊ အဆင့်တစ်ဆင့် လုပ်ဆောင်ချက်တစ်ခု။

````text
```motion
man walking: မနက်
man typing: နေ့လယ်
man football: ညနေ
man reading: ည
```
````

<details>
<summary>လုပ်ဆောင်ချက် 140 ခုလုံး</summary>

`typing`, `using phone`, `calling`, `pointing`, `watching facebook`, `watching youtube`, `watching tv`, `gaming`, `reading`, `writing`, `cooking`, `drinking`, `shopping`, `sweeping`, `walking`, `running`, `cycling`, `driving`, `swimming`, `jumping`, `exercise`, `playing football`, `playing`, `playing guitar`, `singing`, `presenting`, `painting`, `planting tree`, `digging`, `fishing`, `meditating`, `praying`, `taking photo`, `paying`, `traveling`, `climbing`, `playing basketball`, `playing tennis`, `yoga`, `skating`, `sewing`, `ironing`, `carrying`, `waiting`, `celebrating`, `listening to music`, `donating`, `weighing`, `hammering`, `riding motorbike`, `watching football`, `playing piano`, `playing drums`, `playing violin`, `playing flute`, `playing volleyball`, `playing chess`, `reading newspaper`, `writing on whiteboard`, `recording video`, `taking photo with camera`, `recording podcast`, `listening to radio`, `riding horse`, `flying drone`, `brainstorming`, `signing contract`, `unboxing`, `going live`, `welcoming`, `packing order`, `helping customer`, `cutting ribbon`, `planning`, `posting online`, `hiring`, `answering pager`, `fixing server`, `watching dashboard`, `deploying app`, `plugging cable`, `building platform`, `raising hand`, `showing card`, `repeating words`, `shooting ball`, `dribbling`, `passing ball`, `heading ball`, `overhead kick`, `saving goal`, `taking penalty`, `taking free kick`, `tackling`, `throwing in`, `juggling ball`, `celebrating goal`, `lifting trophy`, `showing yellow card`, `showing red card`, `blowing whistle`, `waving scarf`, `watching laptop`, `watching computer`, `watching tablet`, `watching phone`, `typing computer`, `typing tablet`, `playing game on laptop`, `playing game on computer`, `playing game on tablet`, `playing game on phone`, `reading on laptop`, `reading on computer`, `reading on tablet`, `reading on phone`, `video call on laptop`, `video call on computer`, `video call on tablet`, `video call on phone`, `studying on laptop`, `studying on computer`, `studying on tablet`, `studying on phone`, `brushing teeth`, `washing hands`, `eating`, `peekaboo`, `clapping`, `dance`, `sleeping`, `happy`, `sad`, `angry`, `surprised`, `laughing`, `crying`, `thinking`, `confused`, `scared`

</details>

<a id="cartoons"></a>

## ကာတွန်းများ

Comic စာအုပ်ထဲကလို လူ၊ တိရစ္ဆာန်နဲ့ ပစ္စည်းများ: ကိုယ့် theme ရဲ့ အရောင်ပြား၊ အရိပ်ပြတ်ပြတ်နဲ့ လွတ်လပ်တဲ့ ဆံပင်။ Motion block၊ လုပ်ဆောင်ချက်၊ dialogue နဲ့ စာထဲမှာ ဘယ်နာမည်နောက်မှာမဆို -v4 ရေးပါ။

**ဇာတ်ကောင် နှစ်ယောက် (Two characters)။** ဘယ်ပုံ၊ ဘယ်ဇာတ်ကောင် နာမည်နောက်မှာမဆို -v4 ရေးပါ။

````text
```motion
boss-v4: ကိုအောင်
woman-v4: စုစု
```
````

**ကာတွန်းတွေ စကားပြောတယ် (Cartoons talk)။** ဇာတ်ကောင်နောက်မှာ -v4 ရေးပါ။ ခံစားချက်နဲ့ လုပ်ဆောင်ချက်တွေ ပုံမှန်အတိုင်း သုံးလို့ရတယ်။

````text
```dialogue
developer-v4 Aung (think): Deploy လုပ်ပြီးပြီလား?
woman-v4 Su (happy): ပြီးပြီ!
Aung (laugh): ကောင်းတယ်!
```
````

**ကာတွန်း လုပ်ဆောင်ချက်များ (Cartoon actions)။** ဇာတ်ကောင်နောက်မှာ ဒါမှမဟုတ် လုပ်ဆောင်ချက်နောက်မှာ။

````text
```motion
girl-v4 typing: စာရေး
man playing guitar-v4: ဂစ်တာ
```
````

**အလုပ်လုပ်နေတဲ့ အမျိုးသားနဲ့ အမျိုးသမီး (The man and the woman at work)။** man-v4 နဲ့ woman-v4 က လုပ်ဆောင်ချက် အများစုကို လက်နဲ့ဆွဲထားတဲ့ ပုံစံအတိုင်း လုပ်တယ်။ ပြေးတာလို တစ်ကိုယ်လုံးပါတဲ့ ပုံတွေ၊ ဆံပင်ပုံစံ ဒါမှမဟုတ် ဦးထုပ် ရွေးထားတဲ့ ပုံတွေမှာတော့ ပိုရိုးရှင်းတဲ့ လူပုံ သုံးတယ်။

````text
```motion
man-v4 typing: Code ရေး
woman-v4 calling: ဖုန်းပြော
man-v4 pointing: ရှင်းပြ
woman-v4 drinking: နားချိန်
```
````

**ကာတွန်း ခံစားချက်များ (Cartoon feelings)။** လူတစ်ယောက်နဲ့ ဇာတ်လမ်းတိုလေး။

````text
```motion
surprised-v4: အလို!
angry-v4: စိတ်ဆိုး
happy-v4: ပျော်ပြီ
```
````

**မြှားပါတဲ့ အဆင့်များ (Steps with arrows)။** လူနဲ့ ပစ္စည်းတွေ အတူတူ။

````text
```motion
man-v4 typing: User -> server-v4: API
server-v4: API -> database-v4: Data
```
````

**ကာတွန်း တိရစ္ဆာန်များ (Cartoon animals)။** တိရစ္ဆာန်အားလုံးမှာလည်း ဒီဒီဇိုင်း ရှိတယ်။

````text
```motion
dog-v4: ခွေးလေး
cat-v4: ကြောင်လေး
lion-v4: ခြင်္သေ့
```
````

**စာရင်းထဲက ကာတွန်းများ (Cartoons in a list)။** ဘယ်စာထဲမှာမဆို colon နှစ်ခုကြားမှာ ရေးပါ။

````text
## မနက်ခင်း

- :mug-v4: ကော်ဖီ
- :bus-v4: ဘတ်စ်ကား
- :laptop-v4: အလုပ်
````

<a id="dialogue"></a>

## စကားပြောခန်း

ဇာတ်ကောင်တွေက `dialogue` block ထဲမှာ `character Name (feeling, action): words` ပုံစံနဲ့ စကားပြောပါတယ်။

**တိရစ္ဆာန်တွေက ကလေးငယ်တွေကို စကားပြောတယ် (Animals talk to toddlers)။** စကားလုံးတိုတို သုံးပါ၊ စာကြောင်းတစ်ကြောင်းမှာ အကြောင်းအရာတစ်ခုပဲ ရေးပါ၊ အရေးကြီးတဲ့ စကားလုံးတွေကို ထပ်ပြောပါ။

````text
```dialogue
bunny ယုန်လေး (happy): ဘောလုံးလေး! ဘောလုံးလေး!
bear ဝက်ဝံလေး: အတူတူ ကစားမယ်နော်
```
````

**လူနှစ်ယောက် စကားပြောတယ် (Two people talk)။** စာကြောင်းတိုင်းက ဇာတ်ကောင်၊ နာမည်၊ colon၊ စကား ဖြစ်ပါတယ်။ ပထမတစ်ခါပြီးရင် နာမည် ဒါမှမဟုတ် ဇာတ်ကောင် တစ်ခုတည်း ရေးရင် ရပါပြီ။

````text
```dialogue
boy မောင်မောင်: ဆရာမ၊ API ဆိုတာ ဘာလဲ?
teacher ဆရာမ: App နှစ်ခု စကားပြောတဲ့ နည်းပါ
boy: အော်၊ နားလည်ပြီ!
```
````

**ခံစားချက်များ (Feelings)။** Colon ရှေ့က ( ) ထဲမှာ ခံစားချက် ရေးပါ။ မျက်နှာ ပြောင်းသွားပါတယ်။

````text
```dialogue
developer ကိုကို (scared): Production ကျသွားပြီ!
boss မန်နေဂျာ (angry): ဘယ်သူ deploy လုပ်တာလဲ?
```
````

**စကားပြောရင်း တစ်ခုခု လုပ်ပါ (Do something while talking)။** ( ) ထဲမှာ လုပ်ဆောင်ချက်ကို တစ်ခုတည်း ဒါမှမဟုတ် ခံစားချက်နောက်မှာ ရေးပါ။ အဲဒီဇာတ်ကောင် တခြားလုပ်ဆောင်ချက် မရမချင်း ဆက်လုပ်နေပါတယ်။ (standing) က ရပ်စေပါတယ်။

````text
```dialogue
woman Mya May (happy, using phone): ဖုန်းအသစ် ကြည့်ပါဦး!
man Ko Ko (drinking coffee): လှလိုက်တာ
woman Mya May (standing): နင်လည်း ဝယ်မလား?
```
````

**Scene စကတည်းက အလုပ်လုပ်နေတယ် (Already busy when the scene starts)။** စကားမပါတဲ့ စာကြောင်းက ဇာတ်ကောင်ရဲ့ လုပ်ဆောင်ချက်ကို သတ်မှတ်ပါတယ်။ အပေါ်ဆုံးမှာ ရေးရင် အစကတည်းက လုပ်နေပါတယ်။

````text
```dialogue
man Ko Ko (typing):
man Soe Thu: ဘာလုပ်နေတာလဲ?
man Ko Ko: Code ရေးနေတာ
man Ko Ko (surprised, calling): ဟာ! Server ကျသွားပြီ
```
````

**ဇာတ်ကြောင်းပြောသူနဲ့ စကားမပြောတဲ့ ဇာတ်ကောင် (A narrator and a silent character)။** စာပိုဒ်ကို ဇာတ်ကြောင်းပြောသူက အရင်ဖတ်ပါတယ်။ စကားမပါတဲ့ ဇာတ်ကောင်က ပုံထဲမှာပဲ ပါပါတယ်။

````text
## အိမ်မှာ

ညနေစောင်းမှာ မြမြ အိမ်ပြန်ရောက်လာတယ်။

```dialogue
cat ဖိုးဝ:
girl မြမြ (happy): ဖိုးဝရေ၊ ပြန်လာပြီ!
```
````

**ဇာတ်ကောင်များ:** `man`, `woman`, `boy`, `girl`, `mother`, `father`, `grandma`, `grandpa`, `baby`, `student`, `teacher`, `boss`, `developer`, `doctor`, `chef`, `farmer`, `police`, `hacker`, `hero`, `villain`, `king`, `queen`, `robot`, `ghost`, `cat`, `dog`, `bunny`, `bear`, `duck`, `elephant`, `lion`, `monkey`, `pig`, `cow`, `frog`, `owl`, `nurse`, `firefighter`, `builder`, `scientist`, `astronaut`, `artist`, `singer`, `shopkeeper`, `monk`, `princess`, `fairy`, `wizard`, `pirate`, `clown`, `alien`, `tiger`, `panda`, `fox`, `mouse`, `sheep`, `horse`, `chicken`, `penguin`, `turtle`, `giraffe`, `crocodile`, `squirrel`, `judge`, `lawyer`, `pilot`, `reporter`, `dentist`, `mechanic`, `waiter`, `soldier`, `driver`, `courier`, `athlete`, `coach`, `tailor`, `barber`, `photographer`, `detective`, `electrician`, `plumber`, `gardener`, `fisherman`, `accountant`, `operator`, `patient`, `tourist`, `sailor`, `boxer`, `miner`, `dancer`, `bride`, `groom`, `footballer`, `goalkeeper`, `referee`, `footballmanager`, `footballfan`, `commentator`, `devopsengineer`, `sreengineer`, `platformengineer`, `sysadmin`

**ခံစားချက်များ:** `calm`, `happy`, `sad`, `angry`, `surprised`, `laughing`, `crying`, `thinking`, `confused`, `scared`, `sleeping`, `romance`

<a id="diagrams"></a>

## ပုံကြမ်းများ (diagram)

**Flow (အကွက်နဲ့ မြှား)။** A -\> B: label။ မြှားတစ်ခုက အဆင့်တစ်ဆင့်ပါ၊ မြှားတွေ နောက်ပြန်လည်း သွားနိုင်ပါတယ်။

````text
```flow
:browser: Client -> :api: API: request
API -> :cache: Cache: get
API -> :database: DB: query
API -> Client: response
```
````

**Sequence (အစဉ်လိုက်)။** အစဉ်လိုက် message များ။ မျဉ်းပြတ်နဲ့ ပြန်ဖြေဖို့ --\> သုံးပါ။

````text
```sequence
Client -> Server: SYN
Server --> Client: SYN-ACK
Client -> Server: ACK
```
````

**အကွက်နဲ့ မြှားတွေရဲ့ အရောင် (Colors of boxes and arrows)။** အကွက်နာမည်နောက်က ( ) ထဲမှာ အရောင်ရေးရင် အကွက်ကို အရောင်ဆိုးပြီး၊ မြှားရဲ့ စာနောက်မှာ ရေးရင် မြှားကို အရောင်ဆိုးပါတယ်။ red, orange, yellow, green, blue, purple, pink, gray ဒါမှမဟုတ် #2f7fd6 လို ကိုယ်ပိုင်အရောင် သုံးပါ။

````text
```flow
Client (blue) -> Server (purple): request (blue)
Server -> Database (green): query (green)
Server -> Client: response (orange)
```
````

**စာမပါတဲ့ မြှား (An arrow without words)။** မြှားထဲမှာ အရောင်ရေးပါ: -(red)-\> ဒါမှမဟုတ် မျဉ်းပြတ် -(red)--\>။ Motion block ထဲက ပုံတွေကြားမှာလည်း ရပါတယ်။

````text
```flow
:users: Users (pink) -(red)-> :user: Engineer (blue)
```
````

**အားလုံးအတွက် အရောင်တစ်ရောင် (One color for all)။** flow ဒါမှမဟုတ် sequence နောက်က boxes{ } နဲ့ arrows{ } က ကိုယ်ပိုင်အရောင်မရှိတဲ့ အရာအားလုံးကို အရောင်ဆိုးပါတယ်။

````text
```flow boxes{blue} arrows{orange}
Client -> Server: request
Server -> Database (red): query
```
````

**Array (အကွက်တန်း)။** စာကြောင်းတစ်ကြောင်းက အခြေအနေတစ်ခုပါ။ [ ] က အကွက်ကို highlight လုပ်ပြီး ရွေ့သွားတဲ့ တန်ဖိုးတွေက လျှောသွားပါတယ်။

````text
```array
[5] [2] 9 : :search: compare
[2] [5] 9 : :sync: swap
```
````

**Mermaid ပုံကြမ်း။** ရိုးရှင်းတဲ့ flowchart နဲ့ sequence diagram တွေကို ဒီအတိုင်း paste လုပ်နိုင်ပါတယ်။

````text
```mermaid
graph TD
  A[Login] -->|ok| B[Home]
  A -->|error| C[Retry]
```
````

<a id="pictures"></a>

## ဓာတ်ပုံများ

ဓာတ်ပုံထည့်ဖို့ **Picture** ကို နှိပ်ပါ။ `picture` block ထဲမှာ စာကြောင်းတစ်ကြောင်းကို ပုံနာမည်တစ်ခု ရေးပါ။ ကြိုက်ရင် colon နောက်မှာ caption ထည့်ပါ။ ပုံစံကို `picture` နောက်မှာ ရေးပါ: ` ```picture grid `။ **Picture → Insert all** က block ကို ရေးပေးပါတယ်။

| ပုံစံ | ဘာလုပ်ပေးလဲ |
|---|---|
| (မရေးရင်) | တစ်ပုံပြီး တစ်ပုံ၊ ဖြည်းဖြည်း zoom နဲ့ |
| `carousel` | ပုံတစ်ပုံကနေ နောက်တစ်ပုံကို ဘေးတိုက်လျှောတယ် |
| `still` | Zoom မပါ၊ screenshot တွေအတွက် |
| `full` | Screen တစ်ခုလုံး ပြည့်ပြီး ခေါင်းစဉ်ရဲ့ နောက်မှာ ရှိတယ် |
| `polaroid` | ဘောင်ဖြူပါတဲ့ ဓာတ်ပုံတွေ ထပ်ကျလာတယ် |
| `grid` | ပုံအားလုံးကို အတန်းလိုက်၊ အရွယ်တူ |
| `gallery` | ပုံကြီးတစ်ပုံ၊ အောက်မှာ ပုံသေးများ |
| `mosaic` | ပထမပုံက ကြီးပြီး တခြားပုံတွေက ဘေးပတ်လည်မှာ |
| `circle` | လူတွေအတွက် နာမည်ပါတဲ့ ဓာတ်ပုံဝိုင်းများ |
| `list` | တစ်တန်းမှာ ဓာတ်ပုံတစ်ပုံနဲ့ သူ့စာ |
| `compare` | အရင်နဲ့ အခု၊ ဘေးချင်းယှဉ် |
| `zoom-in` | အလယ်ဆီ ပိုနီးကပ်သွားတယ် |
| `zoom-out` | အနီးကပ်ကနေ စပြီး အားလုံးကို ပြတယ် |
| `pan` | ဘယ်ကနေ ညာကို ဖြည်းဖြည်းရွေ့တယ် |
| `phone` | ဖုန်းထဲက screenshot |
| `browser` | Browser window ထဲက screenshot |

`grid` ဒါမှမဟုတ် `circle` မှာ 9 ပုံထက်များရင်၊ `mosaic` ဒါမှမဟုတ် `list` မှာ 5 ပုံထက်များရင် video က နောက်ပုံတွေဆီ အလိုလို scroll လုပ်ပြပါတယ်။ `gallery` မှာ 7 ပုံထက်များရင် ပုံသေးတွေ ဘေးတိုက်လျှောပါတယ်။ အချိန်ပိုလိုရင် block အောက်မှာ `@time 30` ရေးပါ။

**ကိုယ့်ဓာတ်ပုံ (Your own picture)။** Picture ခလုတ်နဲ့ ထည့်ပါ၊ ဒါမှမဟုတ် script ထဲ ဆွဲထည့် ဒါမှမဟုတ် paste လုပ်ပါ။ သူ့နာမည်ကို ရေးပြီး ကြိုက်ရင် colon နောက်မှာ caption ထည့်ပါ။ ဖြည်းဖြည်း zoom ဝင်ပါတယ်။

````text
## ဆိုင်အသစ်

```picture
shop: ဆိုင်ခွဲအသစ် ဖွင့်ပါပြီ
```
````

**ပုံ အများအပြား (Several pictures)။** စာကြောင်းတစ်ကြောင်းကို နာမည်တစ်ခု။ တစ်ဆင့်မှာ တစ်ပုံ ဆက်တိုက်ပြပါတယ်။

````text
```picture
before: အရင်က
after: အခု
```
````

**Screen အပြည့် (The whole screen)။** picture နောက်မှာ full ရေးပါ။ ပုံက screen အပြည့်ဖြစ်ပြီး ခေါင်းစဉ်နဲ့ caption ရဲ့ နောက်မှာ ရှိလို့ ဘေးစွန်းတွေ ပြတ်သွားနိုင်ပါတယ်။

````text
## ပင်လယ်ကမ်းခြေ

```picture full
beach
```
````

### ပုံများစွာ အတူတူ

**Grid ပုံစံ။** picture နောက်မှာ grid ရေးပါ။ ပုံတွေ တစ်ပုံချင်း ပေါ်လာပြီး ကျန်နေပါတယ်၊ အားလုံး အရွယ်တူပါ။ 4, 6 ဒါမှမဟုတ် 9 ပုံက အကောင်းဆုံးပါ။

````text
## ထုတ်ကုန်များ

```picture grid
bag: အိတ်
shoes: ဖိနပ်
watch: နာရီ
hat: ဦးထုပ်
```
````

**Gallery ပုံစံ။** ပုံကြီးတစ်ပုံနဲ့ အောက်မှာ ပုံအားလုံးကို သေးသေးလေး ပြပါတယ်။ ပြနေတဲ့ပုံဆီ ဘောင်က ရွေ့သွားပါတယ်။

````text
## ခရီးသွား ဓာတ်ပုံများ

```picture gallery
beach: ပင်လယ်
forest: သစ်တော
city: မြို့
sunrise: နေထွက်ချိန်
```
````

**Mosaic ပုံစံ။** ပထမပုံက ကြီးပြီး ကျန်တာတွေက ကျန်တဲ့နေရာကို ခွဲယူပါတယ်။ နေရာ ဒါမှမဟုတ် ပွဲအတွက် 3 ကနေ 5 ပုံက ကောင်းပါတယ်။

````text
```picture mosaic
beach: ခရီးစဉ်
city
forest
```
````

**ပုံ အရမ်းများရင် (Many pictures)။** Grid ဒါမှမဟုတ် circle မှာ 9 ပုံထက်များရင်၊ mosaic ဒါမှမဟုတ် list မှာ 5 ပုံထက်များရင် အားလုံးမြင်ရအောင် video က အောက်ကို အလိုလို scroll လုပ်ပါတယ်။ ဘေးက bar က ဘယ်လောက်ရောက်ပြီလဲ ပြပါတယ်။

````text
## ဓာတ်ပုံ အားလုံး

```picture mosaic
beach: ပင်လယ်
city
forest
sunrise
coffee
shop: ဈေးဝယ်
burger
cake
hat
watch
```
````

**Carousel ပုံစံ။** ပုံတွေက carousel post လို ဘေးတိုက်လျှောသွားပါတယ်။ တစ်ဆင့်မှာ တစ်ပုံ၊ နောက်ပုံက ဘေးမှာ နည်းနည်း မြင်ရပါတယ်။ ပစ္စည်း၊ menu နဲ့ အဆင့်တွေအတွက် ကောင်းပါတယ်။

````text
## ထုတ်ကုန်အသစ်များ

```picture carousel
bag: လက်ကိုင်အိတ်
shoes: ဖိနပ်
watch: နာရီ
```
````

**ဓာတ်ပုံပါတဲ့ စာရင်း (List with photos)။** တစ်တန်းမှာ ဓာတ်ပုံတစ်ပုံနဲ့ သူ့စာပါ။ Menu၊ ဈေးနှုန်းစာရင်း ဒါမှမဟုတ် အဆင့်တွေအတွက် ကောင်းပါတယ်။

````text
## မီနူး

```picture list
coffee: **ကော်ဖီ** 3,000 ကျပ်
burger: **ဘာဂါ** 6,500 ကျပ်
cake: **ကိတ်** 4,000 ကျပ်
```
````

**စက်ဝိုင်းထဲက လူများ (People in circles)။** အောက်မှာ နာမည်ပါတဲ့ ဓာတ်ပုံဝိုင်းများ။ အဖွဲ့၊ ဟောပြောသူ ဒါမှမဟုတ် ဖောက်သည်တွေအတွက်ပါ။

````text
## ကျွန်တော်တို့ အဖွဲ့

```picture circle
su: Su, Designer
aung: Aung, Developer
mya: Mya, Writer
ko: Ko Ko, Manager
```
````

**အရင်နဲ့ အခု (Before and after)။** နေရာတစ်ခုတည်းမှာ ပုံနှစ်ပုံ။ မျဉ်းက ဖြတ်သွားပြီး အလယ်မှာ ရပ်ပါတယ်။ အရွယ်တူ ဓာတ်ပုံနှစ်ပုံ သုံးပါ။

````text
## ပြုပြင်ပြီး

```picture compare
before: အရင်က
after: အခု
```
````

**Polaroid ပုံစံ။** ဘောင်ဖြူပါတဲ့ ဓာတ်ပုံတွေ တစ်ဆင့်မှာ တစ်ပုံ ထပ်ကျလာပါတယ်။ Colon နောက်က စာကို ဘောင်ပေါ်မှာ ရေးပေးပါတယ်။

````text
```picture polaroid
beach: မနက်ခင်း
city: သူငယ်ချင်းများ
forest: ခရီး
```
````

### ကင်မရာ ရွေ့လျားမှု

**Zoom in (နီးကပ်)။** ပုံရဲ့ အလယ်ဆီ ပိုနီးကပ်သွားပါတယ်။ အရေးကြီးတာကို ဓာတ်ပုံအလယ်မှာ ထားပါ။

````text
```picture zoom-in
shop: အထဲ ဝင်ကြည့်ရအောင်
```
````

**Zoom out (ဝေးကွာ)။** အနီးကပ်ကနေ စပြီး အားလုံးကို ပြပါတယ်။ အံ့သြစေဖို့ ကောင်းပါတယ်။

````text
```picture zoom-out
city: မြို့တစ်မြို့လုံး
```
````

**Pan (ဘေးတိုက်)။** ဘယ်ကနေ ညာကို ဖြည်းဖြည်းရွေ့ပါတယ်။ ရှုခင်းလို ဓာတ်ပုံကျယ်နဲ့ အကောင်းဆုံးပါ။

````text
```picture pan
beach: ပင်လယ်ကမ်းခြေ
```
````

### Screenshot များ

**Screenshot တစ်ပုံ (A screenshot)။** Zoom မလုပ်ဘဲ ဘေးစွန်းအားလုံး မြင်ရအောင် picture နောက်မှာ still ရေးပါ။

````text
```picture still
web-screen: Dashboard အသစ်
```
````

**ဖုန်းထဲမှာ (In a phone)။** ဖုန်းထဲမှာ app ရဲ့ screenshot။ ရှည်တဲ့ပုံက အပေါ်ဆုံးကနေ စပါတယ်။

````text
## App အသစ်

```picture phone
app-screen: ဖုန်းနဲ့ မှာလို့ရပြီ
```
````

**Browser ထဲမှာ (In a browser)။** Browser window ထဲမှာ website ရဲ့ screenshot။

````text
## Website အသစ်

```picture browser
web-screen: Dashboard အသစ်
```
````

<a id="business-and-trends"></a>

## စီးပွားရေးနဲ့ trend များ

### စီးပွားရေး

**ဂဏန်းကြီးများ (Big numbers)။** stats က ဂဏန်းတစ်ခုစီအထိ ရေတွက်တက်ပါတယ်။ စာကြောင်းတစ်ကြောင်းမှာ နာမည်၊ colon၊ တန်ဖိုး။ Icon ကို ရှေ့ဆုံးမှာ ထည့်နိုင်ပါတယ်။

````text
## ဒီနှစ် ရလဒ်

```stats
:users: Customers: 12,500+
:trending: Growth: +38%
:star: Rating: 4.8
```
````

**Bar chart (အလျားလိုက်)။** chart က ကိုယ့်ဂဏန်းတွေကို ပုံဆွဲပေးပါတယ်။ 1.2M, 85% ဒါမှမဟုတ် $900 လို တန်ဖိုးတွေ ရပါတယ်။

````text
## ရောင်းအား

```chart
Yangon: 420
Mandalay: 310
Naypyidaw: 180
Taunggyi: 95
```
````

**Column chart (ဒေါင်လိုက်)။** chart နောက်မှာ column ရေးပါ။ လအလိုက် ပြဖို့ ကောင်းပါတယ်။ သုညအောက် ဂဏန်းတွေက အောက်ကို ဆင်းပါတယ်။

````text
```chart column
Jan: 120
Feb: 180
Mar: 150
Apr: 260
```
````

**Line chart (မျဉ်း)။** chart line က အချိန်အလိုက် ပြောင်းလဲမှုကို ပြပါတယ်။

````text
```chart line
2022: 1.2M
2023: 1.9M
2024: 2.4M
2025: 3.8M
```
````

**Pie chart (စက်ဝိုင်း)။** chart pie က တစ်ခုလုံးရဲ့ အစိတ်အပိုင်းတွေကို ရာခိုင်နှုန်းနဲ့ ပြပါတယ်။

````text
```chart pie
Facebook: 55
TikTok: 30
YouTube: 15
```
````

**အချိန်စဉ် (Timeline)။** ရက်စွဲများ၊ အစီအစဉ်၊ roadmap ဒါမှမဟုတ် ကုမ္ပဏီရဲ့ သမိုင်း။

````text
```timeline
Q1: သုတေသန
Q2: Beta စမ်းသပ်
Q3: Launch
Q4: မြို့ ၁၀ မြို့
```
````

**အရင်နဲ့ အခု (Before and after)။** Colon ပါတဲ့ နာမည်နှစ်ခု၊ တစ်ခုစီမှာ စာရင်းပါ။ တစ်ဖက်လုံးကို အမှတ်အသားလုပ်ဖို့ နာမည်ရှေ့မှာ :x: ဒါမှမဟုတ် :check: ထည့်ပါ။ ကိုယ်နဲ့ တခြားသူ၊ လုပ်သင့်နဲ့ မလုပ်သင့် ပြဖို့လည်း ရပါတယ်။

````text
```compare
:x: Before:
- စာရွက်နဲ့ မှတ်
- ရက်ပေါင်းများစွာ စောင့်
:check: After:
- App နဲ့ မှတ်
- ၅ မိနစ်ပဲ ကြာ
```
````

**ဖောက်သည်ရဲ့ စကား (Customer quote)။** quote, name, role နဲ့ stars (1 ကနေ 5)။ Auto voice က quote ကို ဖတ်ပါတယ်။ တကယ့်ဖောက်သည်တွေရဲ့ တကယ့်စကားကိုပဲ သုံးပါ။

````text
```testimonial
quote: ဝန်ဆောင်မှု **မြန်ပြီး** အဆင်ပြေပါတယ်
name: ဖောက်သည် အမည်
role: ရာထူး၊ ကုမ္ပဏီ
stars: 5
```
````

**ဖိတ်ခေါ်ချက် (Call to action)။** နောက်ဆုံး scene: title, button, link နဲ့ note။ တစ်ခုပါရင် ရပါပြီ၊ ကျန်တာ မရေးလည်း ရပါတယ်။

````text
```cta
title: အခမဲ့ **စမ်းကြည့်ပါ**
button: Sign up
link: example.com
note: ၁၄ ရက် အခမဲ့
```
````

### အလုပ်အဆင့်ဆင့် (Workflow)

**အစဉ်လိုက် အဆင့်များ (Steps in order)။** process က အဆင့်တွေကို မြှားတွေနဲ့ ပြပါတယ်။ စာကြောင်းတစ်ကြောင်းမှာ နာမည်၊ colon၊ စကားနည်းနည်း။ စကားနဲ့ icon ကို မရေးလည်း ရပါတယ်။

````text
## အော်ဒါ တင်ပုံ

```process
:shopping-cart: Order: App ကနေ မှာပါ
:package: Pack: ထုပ်ပိုးပေးပါမယ်
:truck: Deliver: ၂ ရက်အတွင်း ပို့ပါမယ်
```
````

**ပြန်ကျော့တဲ့ အဆင့်များ (Steps that repeat)။** cycle က ပထမအဆင့်ကို ပြန်သွားပါတယ်။ 3 ကနေ 6 ဆင့်က အကောင်းဆုံးပါ။

````text
## အမြဲ တိုးတက်နေဖို့

```cycle
Plan: စီစဉ်
Do: လုပ်ဆောင်
Check: စစ်ဆေး
Improve: ပြင်ဆင်
```
````

**ဘယ်အဖွဲ့က ဘာလုပ်လဲ (Which team does what)။** lanes: အဖွဲ့၊ colon နဲ့ အလုပ်ကို လုပ်ရမယ့်အစဉ်အတိုင်း ရေးပါ။ အဖွဲ့တစ်ဖွဲ့ကို နောက်မှာ ထပ်ရေးနိုင်ပါတယ်။ အများဆုံး 4 ဖွဲ့ပါ။

````text
## အော်ဒါ တစ်ခုရဲ့ ခရီး

```lanes
Sales: အော်ဒါ လက်ခံ
Finance: ငွေ စစ်ဆေး
Warehouse: ထုပ်ပိုး
Sales: Customer ကို အကြောင်းကြား
```
````

**အလုပ် board (A task board)။** kanban: colon ပါတဲ့ နာမည် 2 ခုကနေ 4 ခု၊ တစ်ခုစီမှာ စာရင်းပါ။

````text
## ဒီအပတ် အလုပ်များ

```kanban
To do:
- Video ရိုက်
- Poster
Doing:
- Script ရေး
Done:
- Research
- Logo
```
````

**စစ်ဆေးစာရင်း (A checklist)။** အချက်တစ်ချက်စီမှာ အမှန်ခြစ် ပေါ်ပါတယ်။ မပြီးသေးတဲ့ အချက်ရှေ့မှာ [ ] ရေးပါ။

````text
## Launch မတိုင်ခင်

```checklist
- [x] Website စစ်ပြီး
- [x] Payment စမ်းပြီး
- [ ] Post တင်ရန်
```
````

### ဈေးကွက်ရှာဖွေရေး (Marketing)

**Marketing funnel (လမ်းကြောင်း)။** funnel က အဆင့်တိုင်းမှာ ကျဉ်းသွားပါတယ်။ ဂဏန်းပါရင် ဘယ်နှရာခိုင်နှုန်း ဆက်သွားလဲလည်း ပြပါတယ်။ ဂဏန်းမရေးလည်း ရပါတယ်။

````text
## Customer ဘယ်လို ရလာလဲ

```funnel
မြင်သူ: 10,000
စိတ်ဝင်စားသူ: 2,500
မေးမြန်းသူ: 800
ဝယ်သူ: 200
```
````

**လုပ်ဆောင်နိုင်မှုနဲ့ အကျိုးကျေးဇူး (Features and benefits)။** features က တစ်ခုစီကို icon နဲ့ ကတ်တစ်ကတ် ပြပါတယ်။

````text
## ဘာကြောင့် ရွေးသင့်လဲ

```features
:bolt: မြန်ဆန်: ၅ မိနစ်နဲ့ ပြီး
:shield: လုံခြုံ: Data ကို ကာကွယ်
:heart: လွယ်ကူ: သင်စရာ မလို
```
````

**Plan နဲ့ ဈေးနှုန်းများ (Plans and prices)။** pricing: plan တစ်ခုစီရဲ့ နာမည်နဲ့ ဈေး၊ အောက်မှာ စာရင်းပါ။ ကိုယ်အကြံပြုတဲ့ plan ရှေ့မှာ :star: ထည့်ပါ။ အများဆုံး 3 ခုပါ။

````text
## ဈေးနှုန်းများ

```pricing
Basic: $10
- User 1
- Email support
:star: Pro: $25
- User 10
- 24/7 support
- Reports
```
````

**အထူးလျှော့ဈေး (Special offer)။** offer: title, was, now, code, until နဲ့ note။ ဈေးဟောင်းကို ခြစ်ပြပြီး လျှော့ဈေးကို တွက်ပေးပါတယ်။

````text
## အထူးလျှော့စျေး

```offer
title: ပွဲတော် **အထူးစျေး**
was: 40,000 Ks
now: 30,000 Ks
code: SAVE25
until: ဒီလကုန်အထိ
```
````

**ကြေညာချက် (An announcement)။** announce: title, tag, text, date, time, place နဲ့ note။ title တစ်ခုပဲ လိုပါတယ်။

````text
```announce
tag: Announcement
title: ဆိုင်ခွဲသစ် **ဖွင့်ပါပြီ**
text: ပထမဆုံးနေ့မှာ လက်ဆောင် ပေးမယ်
date: ၁၅ မတ်လ
place: မန္တလေး
```
````

**ပွဲတစ်ခု (An event)။** event: title, date, time, place, host, price နဲ့ note။ 17 April လို ရက်စွဲကို ပြက္ခဒိန်စာမျက်နှာနဲ့ ပြပါတယ်။

````text
```event
title: အခမဲ့ **Workshop**
date: 17 April
time: 2:00 PM
place: Yangon
price: Free
```
````

**ကိုယ့်ဓာတ်ပုံနဲ့ ပစ္စည်း (A product with your photo)။** product: photo, icon, width, height, name, text, now, was, badge နဲ့ အချက်စာရင်း။ Picture ခလုတ်နဲ့ ဓာတ်ပုံထည့်ပြီး photo: laptop လို နာမည်ရေးပါ။ အရွယ်အစားအတွက် photo: laptop 600x400 ရေးပါ၊ ဓာတ်ပုံတစ်ပုံလုံး မြင်ချင်ရင် width: 600 ပဲ ရေးပါ။ ဓာတ်ပုံမရှိရင် နာမည်နဲ့ လိုက်ဖက်တဲ့ icon ကို ပြပါတယ်။ တခြား icon ကို icon: laptop နဲ့ ရွေးပါ။ ဈေးဟောင်းနဲ့ ဈေးသစ်ပါရင် လျှော့ဈေးကို တွက်ပေးပါတယ်။

````text
```product
name: လက်လုပ် အိတ်
text: ပေါ့ပါးပြီး ခိုင်ခံ့
was: 40,000 Ks
now: 30,000 Ks
- အရောင် ၅ မျိုး
- အိမ်အရောက် ပို့
```
````

**Season effect တစ်ခု (A season effect)။** @season က scene တစ်ခုရဲ့ နောက်မှာ လှုပ်ရှားနေတဲ့ အရာလေးတွေ ပြပါတယ်။ Video တစ်ခုလုံးအတွက် Design → Season effect ကို သုံးပါ။

````text
## သင်္ကြန် အထူးစျေး
@season thingyan
@theme ocean

```offer
title: ရေပက်ရင်း **စျေးဝယ်**
was: 20,000 Ks
now: 15,000 Ks
```
````

**SWOT ဇယား။** swot: colon ပါတဲ့ နာမည်လေးခု၊ တစ်ခုစီမှာ စာရင်းတိုတို။

````text
## SWOT

```swot
Strengths:
- အဖွဲ့ ကောင်း
Weaknesses:
- Budget နည်း
Opportunities:
- Online ဈေးကွက်
Threats:
- ပြိုင်ဘက် များ
```
````

### TikTok နဲ့ Facebook

**ဆွဲဆောင်တဲ့ အဖွင့် (A hook)။** hook: အရမ်းတိုတဲ့ စာကြောင်း 1 ကနေ 3 ကြောင်း။ တစ်ကြောင်းစီ ခုန်ဝင်လာပါတယ်။ လူတွေက ပထမစက္ကန့်တွေမှာ ဆုံးဖြတ်တတ်လို့ ပထမ scene မှာ သုံးပါ။

````text
```hook
ရပ်လိုက်ပါ!
ဒါကို **မသိသေးဘူး**လား
```
````

**မဲပေးခိုင်းခြင်း (A poll)။** poll: မေးခွန်းတစ်ခုနဲ့ - ပါတဲ့ အဖြေ 2 ခုကနေ 4 ခု။ လူတွေက comment မှာ ရွေးပါတယ်။ - Coffee: 62 လို ဂဏန်းပါရင် ရလဒ်ကို ပြပါတယ်။

````text
```poll
question: မနက်ဆို ဘာသောက်လဲ?
- ကော်ဖီ
- လက်ဖက်ရည်
note: Comment မှာ A လား B လား ရေးပါ
```
````

**Quiz မေးခွန်း (A quiz)။** quiz: အဖြေမှန်ရှေ့မှာ [x] ထည့်ပါ။ အချိန်မှတ်ပြီးမှ အဖြေကို ပြပါတယ်။ time: က 1 ကနေ 15 စက္ကန့်၊ အဲဒီအချိန်မှာ အသံ တိတ်နေပါတယ်။ answer: က ရှင်းပြပါတယ်။

````text
```quiz
question: မြန်မာနိုင်ငံရဲ့ မြို့တော်က?
- ရန်ကုန်
- [x] နေပြည်တော်
- မန္တလေး
time: 3
answer: ၂၀၀၆ ခုနှစ်ကတည်းကပါ
```
````

**Comment ကို ပြန်ဖြေပါ (Answer a comment)။** comment: name, text, reply နဲ့ likes။ text ပဲ လိုပါတယ်။ တကယ့် comment ကို သုံးပါ၊ လူတစ်ယောက်ရဲ့ နာမည် မပြခင် ခွင့်တောင်းပါ။

````text
```comment
name: Customer
text: နယ်ကို ပို့ပေးလား?
reply: **ပို့ပေးပါတယ်!** ၃ ရက်အတွင်း ရောက်မယ်
```
````

**Messenger ပုံစံ chat (A chat like Messenger)။** chat နောက်မှာ app နာမည် ရေးပါ: messenger, viber, whatsapp, telegram, instagram, sms ဒါမှမဟုတ် imessage။ အမှောင်ပုံစံအတွက် dark ထည့်ပါ။ time: က ပထမ message ရဲ့ အချိန်၊ status: က နာမည်အောက်က စာသေးပါ။ | :heart: နဲ့ ဆုံးတဲ့ message က အသည်းရပါတယ်။

````text
```chat messenger
title: Customer
time: 9:41 AM
Customer: ဒီအိတ်လေး ရှိသေးလား?
Me: ရှိပါသေးတယ်
Customer: ယူမယ်! | :heart:
Me: ကျေးဇူးပါ
```
````

**Chat ထဲက ဓာတ်ပုံ (A photo in a chat)။** photo: နဲ့ Picture ခလုတ်ထဲက ပုံနာမည်ကို ရေးပါ။ | နောက်က စာက ဓာတ်ပုံအောက်မှာ ပါပါတယ်။ Cursor ကို chat ထဲ အရင်ထားရင် Picture ခလုတ်က ဓာတ်ပုံကို အဲဒီကို ပို့ပေးပါတယ်။ ဓာတ်ပုံမရှိသေးရင် photo: :gift: က icon ပြပါတယ်။

````text
```chat messenger
title: Customer
Customer: ဒီပုံထဲက ဟာ ရှိလား?
Customer: photo: :gift:
Me: ရှိပါတယ်
Me: photo: :shopping-cart: | အရောင်သစ်ပါ
```
````

**Viber ပုံစံ chat (A chat like Viber)။** chat viber, whatsapp နဲ့ telegram တို့က message ထဲမှာ အချိန်နဲ့ အမှန်ခြစ်တွေ ပြပါတယ်။ Message ကို မြင်ပြီးရင် အမှန်ခြစ်တွေ ပြောင်းပါတယ်။

````text
```chat viber
title: Online Shop
time: 10:15
Me: ဘယ်တော့ ရမလဲ?
Shop: မနက်ဖြန် ရောက်ပါမယ်
Me: ကျေးဇူးပါ
```
````

**Chat တစ်ခု (A chat)။** chat: စာကြောင်းတိုင်းက နာမည်၊ colon နဲ့ message ပါ။ Me: က ညာဘက်မှာပါ။ တစ်ဖက်လူက ခဏ စာရိုက်ပြီးမှ ပို့ပါတယ်။ title: က အပေါ်က နာမည်ပါ။ App နာမည် မရေးရင် video ရဲ့ အရောင်တွေ ယူပါတယ်။ ဥပမာအတွက်ပဲ သုံးပါ၊ တကယ့် chat အဖြစ် မပြပါနဲ့။

````text
```chat
title: Online Shop
Customer: အိတ်လေး ရှိသေးလား?
Me: ရှိပါသေးတယ်
Customer: ဘယ်လောက်လဲ?
Me: 30,000 Ks ပါ။ **ပို့ခ အခမဲ့**
```
````

**Like, share နဲ့ follow (Like, share and follow)။** follow: title, name, button နဲ့ note။ ခလုတ်က အလိုလို နှိပ်သွားပါတယ်။ နောက်ဆုံး scene အတွက် ကောင်းပါတယ်။

````text
```follow
title: နောက်ထပ် **ကြည့်ချင်လား?**
name: My Page
button: Follow
```
````

**ထိပ်တန်း 5 ခု (Top 5)။** top က ပြောင်းပြန် ရေတွက်ပါတယ်။ အကောင်းဆုံးကို နောက်ဆုံးမှာ ရေးပါ၊ ဒါမှမဟုတ် စာကြောင်းတွေကို နံပါတ်တပ်ပါ။ Colon နောက်မှာ စကားနည်းနည်း ထည့်နိုင်ပါတယ်။

````text
## ရောင်းအား အကောင်းဆုံး

```top
5. ထီး
4. ဦးထုပ်
3. ဖိနပ်
2. အိတ်
1. အင်္ကျီ: အရောင် ၁၀ မျိုး
```
````

### Instagram

**တစ်နှစ်တာ ဒါမှမဟုတ် တစ်လတာ ပြန်ကြည့်ခြင်း (A year or month recap)။** recap: title တစ်ခု၊ ပြီးရင် လ ဒါမှမဟုတ် ရက်တစ်ခုစီအတွက် စာကြောင်းတစ်ကြောင်း။ စာမျက်နှာတစ်ခုစီ ထပ်ကျလာပါတယ်။ ဓာတ်ပုံထည့်ဖို့ recap ထဲ click နှိပ်၊ Picture ကို နှိပ်၊ ဓာတ်ပုံတွေ ထည့်ပြီး Put photos in the recap ကို နှိပ်ပါ။ January: The start | shop လို စာကြောင်းအဆုံးမှာ | နဲ့ ဓာတ်ပုံနာမည်လည်း ရေးနိုင်ပါတယ်။ စကားတွေ မရေးလည်း ရပါတယ်။

````text
```recap
title: ငါတို့ရဲ့ **တစ်နှစ်တာ**
January: Page စဖွင့်
June: အဖွဲ့ဝင် အသစ်
December: ကျေးဇူးတင်ပါတယ်!
```
````

**ဓာတ်ပုံအစုအပုံ (A photo dump)။** picture polaroid: ဘောင်ဖြူထဲက ကိုယ့်ဓာတ်ပုံတွေ တစ်ဆင့်မှာ တစ်ပုံ ထပ်ကျလာပါတယ်။ Colon နောက်က စာကို ဘောင်ပေါ်မှာ ရေးပေးပါတယ်။

````text
```picture polaroid
photo1: မနက်ခင်း
photo2: သူငယ်ချင်းများ
photo3: ခရီး
```
````

**မေးခွန်း sticker (A question sticker)။** ask: title, question နဲ့ answer။ မေးခွန်းကို ရိုက်ပြပြီးမှ ကိုယ့်အဖြေ ပေါ်လာပါတယ်။

````text
```ask
title: ဘာမေးချင်လဲ?
question: ဘယ်လို စခဲ့တာလဲ?
answer: ဖုန်း **တစ်လုံးတည်းနဲ့ပါ**
```
````

**Slider sticker တစ်ခု (A slider sticker)။** slider: question, icon, value (0 ကနေ 100) နဲ့ note။ Video ထဲမှာ သူ့ဘာသာပဲ ရွေ့တာမို့ လူတွေကို comment မှာ ဖြေခိုင်းပါ။

````text
```slider
question: ဘယ်လောက် **ကြိုက်လဲ?**
icon: flame
value: 90
```
````

**သိမ်းပြီး ပို့ခိုင်းပါ (Ask to save and send)။** follow block ထဲက icons: က ပုံလေးတွေကို ရွေးပါတယ်: like, comment, share, send, save။

````text
```follow
title: နောက်မှ ကြည့်ဖို့ **Save ထားပါ**
name: My Page
button: Save
icons: like, send, save
```
````

### ကိုယ်ပိုင် trend စပါ

**စိန်ခေါ်မှု (A challenge)။** challenge: title၊ - ပါတဲ့ စည်းမျဉ်း 2 ခုကနေ 5 ခု၊ hashtag အတွက် tag နဲ့ note။ ဘယ်သူမဆို လိုက်လုပ်နိုင်အောင် ရိုးရှင်းပြီး ဘေးကင်းတဲ့ စည်းမျဉ်းတွေ ရေးပါ။

````text
```challenge
title: **၇ ရက်** စာဖတ် Challenge
- တစ်နေ့ ၁၀ မျက်နှာ ဖတ်
- ဓာတ်ပုံ ရိုက်
- သူငယ်ချင်း ၃ ယောက် tag
tag: #ChitSarPhat7
```
````

**Video တစ်ခုအတွက် အဖွင့်များစွာ (Several openings for one video)။** Hook ရဲ့ အဖွင့်တွေကြားမှာ or: ရေးပါ။ Preview အပေါ်က ခလုတ်တွေက အဖွင့်ကို ပြောင်းပေးပြီး Export all openings က တစ်ခုစီအတွက် MP4 တစ်ခု လုပ်ပေးပါတယ်။ ရက်မတူဘဲ တင်ပြီး ဘယ်ဟာကို လူတွေ ပိုကြာကြာ ကြည့်လဲ စစ်ကြည့်ပါ။

````text
```hook
ရပ်လိုက်ပါ!
**ဒါကို ကြည့်**
or:
ဘယ်သူမှ
**မပြောပြဘူး**
or:
၁၀ စက္ကန့်ပဲ
**စောင့်ကြည့်**
```
````

**ကွက်လပ်ဖြည့်ပါ (Fill in the blank)။** blank: ကွက်လပ်အတွက် \_\_\_\_ ပါတဲ့ text။ answer: ပါရင် ခဏကြာမှ ဖြည့်ပေးပါတယ်။ မပါရင် လူတွေက comment မှာ ဖြည့်ပါတယ်။ note: က အောက်မှာ ပါပါတယ်။

````text
```blank
text: ငါ့ဖုန်းထဲမှာ ____ အများဆုံး ရှိတယ်
answer: ကြောင်ပုံ
```
````

**ကံစမ်းဘီး လှည့်ပါ (Spin the wheel)။** spin: မေးခွန်းတစ်ခုနဲ့ ရွေးစရာ 2 ခုကနေ 8 ခု။ ဘီးက [x] ပါတဲ့ တစ်ခုမှာ ရပ်ပါတယ်။ wait: 3 က မလှည့်ခင် လူတွေ 3 စက္ကန့် ခန့်မှန်းနိုင်အောင် စောင့်ပေးပါတယ် (0.5 ကနေ 15)။ ရလဒ်ကို ကြိုဆုံးဖြတ်ထားတာမို့ တကယ့်ဆုရှင် ရွေးဖို့ မသုံးပါနဲ့။

````text
```spin
question: ဘာစားမလဲ?
wait: 3
- မုန့်ဟင်းခါး
- [x] ရှမ်းခေါက်ဆွဲ
- ထမင်းကြော်
- ဒံပေါက်
```
````

**အဆင့်ခွဲစာရင်း (A tier list)။** tier: အဆင့်တစ်ဆင့်ကို စာကြောင်းတစ်ကြောင်း၊ နာမည်တွေကြားမှာ comma။ ရေးထားတဲ့ အစဉ်အတိုင်း နာမည်တွေ တစ်ခုချင်း ပျံဝင်လာပါတယ်။

````text
```tier
S: မုန့်ဟင်းခါး
A: ရှမ်းခေါက်ဆွဲ, အီကြာကွေး
B: ထမင်းကြော်
C: ပေါင်မုန့်
```
````

<a id="topics"></a>

## ခေါင်းစဉ်များ

### Software

| ခေါင်းစဉ် | Theme | လှုပ်ရှားတဲ့ပုံများ | New video ထဲက script များ |
|---|---|---|---|
| Go | `go` | goroutines, channel, compiler, api | Go: goroutines |
| PHP | `php` | rendering, server, database, orm | PHP: how a page is made |
| Laravel (PHP) | `laravel` | mvc, middleware, orm, queue | Laravel: from route to page |
| Goravel (Laravel style in Go) | `go` | mvc, goroutines, middleware, orm | Goravel: Laravel style in Go |
| JavaScript | `javascript` | eventloop, promise, stack, loop | JavaScript: the event loop |
| TypeScript | `typescript` | typecheck, compiler, bug, shield | TypeScript: catch bugs early |
| React | `react` | components, virtualdom, reactive, loop | React: state and render |
| Vue | `vue` | reactive, binding, components, virtualdom | Vue: data that updates itself |
| Angular | `angular` | inject, components, binding, typecheck | Angular: services and injection |
| Node.js | `nodejs` | eventloop, server, package, terminal | Node.js: a small server |
| Python | `python` | indent, loop, chart, robot | Python: first steps |
| Web applications | `ocean` | responsive, api, middleware, cache | Web app: behind a login |
| Building software | `blueprint` | lifecycle, wireframe, codereview, pipeline | How software is built |
| Daily life of an engineer | `coffee` | workday, codereview, developer typing, meeting | A day of a software engineer, What I learned today |

### DevOps, SRE နဲ့ platform

| ခေါင်းစဉ် | Theme | လှုပ်ရှားတဲ့ပုံများ | New video ထဲက script များ |
|---|---|---|---|
| DevOps basics | `devops` | devops, devopsengineer, devopsengineer deploying, automation | DevOps: what is it? |
| CI/CD | `devops` | pipeline, gitops, deploy, rollback | CI/CD: from push to production |
| Safe releases | `devops` | canary, bluegreen, rollback, gitops | Canary or blue-green? |
| Docker | `docker` | container, layers, virtualmachines, devopsengineer typing | Docker: image and container |
| Kubernetes | `kubernetes` | cluster, scaling, balancer, gitops | Kubernetes: it heals itself |
| Infrastructure as code | `terraform` | iac, automation, config, platformengineer typing | Infrastructure as code |
| Cloud | `cloud` | cloud, scaling, balancer, failover | Cloud: how a site stays up |
| Linux and system engineering | `linux` | boot, sysadmin, virtualmachines, sysadmin fixing server | Linux: when a server is slow |
| Networking | `ocean` | dns, network, firewall, sysadmin plugging cable | DNS: from a name to a number |
| Monitoring and observability | `observability` | monitoring, tracing, logs, sreengineer watching dashboard | Logs, metrics and traces |
| SRE: SLO and error budget | `observability` | slo, errorbudget, sreengineer, chaos | SRE: the error budget |
| Incidents and on call | `incident` | alert, sreengineer pager, sreengineer watching dashboard, rollback | Incident at 2 AM, Postmortem without blame |
| Platform engineering | `platform` | selfservice, platformengineer, platformengineer building platform, automation | Platform engineering: the golden path |
| DevSecOps and backups | `black` | vault, backups, shield, sysadmin watching dashboard | Backups: 3-2-1 |

**စားပွဲကနေ production အထိ (From the desk to production)။** လူက အလုပ်လုပ်ပြီးရင် စက်တွေက ဆက်လုပ်ပါတယ်။

````text
## Code ကနေ Production အထိ

```motion
developer typing: Code -> pipeline: CI/CD
pipeline: CI/CD -> cluster: Kubernetes
```
````

**Alert က on-call engineer ကို နှိုးတယ် (An alert wakes the on-call engineer)။** Incident တစ်ခုရဲ့ အစီအစဉ်။

````text
## Alert တက်လာရင်

```motion
monitoring: Monitoring -> alert: Alert
alert: Alert -> sre answering pager: On call
sre answering pager: On call -> rollback: Rollback
```
````

**လက်နဲ့ release လုပ်ခြင်း (A release by hand)။** Engineer က ခလုတ်နှိပ်ပြီး user အနည်းငယ်က အရင်မြင်ရပါတယ်။

````text
## Release ထုတ်မယ်

```motion
devops engineer deploying: Deploy -> canary: 10% အရင်
canary: 10% အရင် -> sre watching dashboard: စောင့်ကြည့်
```
````

**Platform အဖွဲ့က developer တွေကို ကူညီတယ် (The platform team helps developers)။** အဖွဲ့တစ်ဖွဲ့ ဆောက်တာကို တခြားအဖွဲ့က သုံးပါတယ်။

````text
## Platform ဘယ်လို ကူညီလဲ

```motion
platform engineer building platform: Platform -> selfservice: Portal
selfservice: Portal <-> developer typing: Developer
```
````

**Server ပြင်တယ် (A server is repaired)။** System engineer က server ခန်းကို သွားပါတယ်။

````text
## Server ပျက်သွားရင်

```motion
alert: Alert -> sysadmin fixing server: ပြင်
sysadmin fixing server: ပြင် -> sysadmin plugging cable: ကြိုးတပ်
sysadmin plugging cable: ကြိုးတပ် -> boot: ပြန်တက်
```
````

**အလုပ်မှာ စကားပြောခန်း (A dialogue at work)။** ခံစားချက်နောက်က ကွင်းထဲမှာ လုပ်ဆောင်ချက်ကို ရေးပါ။

````text
## Team ထဲမှာ

```dialogue
platform engineer အောင်အောင် (building platform): Template အသစ် ရပြီ
devops engineer ကိုကို (deploying): ချက်ချင်း စမ်းလိုက်မယ်
sysadmin ဦးမင်း (happy, fixing server): Server လည်း အဆင်သင့်ပဲ
```
````

**အဖွဲ့ (The team)။** ဇာတ်ကောင်လေးယောက်။ တစ်ယောက်စီက dialogue ထဲမှာလည်း စကားပြောနိုင်ပါတယ်။

````text
## Ops team ကို မိတ်ဆက်မယ်

```motion
devops engineer: DevOps
sre engineer: SRE
platform engineer: Platform
sysadmin: System
```
````

### အင်္ဂလိပ်စာ သင်ခြင်း

| ခေါင်းစဉ် | Theme | လှုပ်ရှားတဲ့ပုံများ | New video ထဲက script များ |
|---|---|---|---|
| Alphabet and phonics | `kids` | blocks, pronunciation, spelling, teacher showing card | ABC for beginners |
| Vocabulary | `vocabulary` | vocabulary, flashcard, opposites, girl reading | Word of the day |
| Grammar basics | `english` | sentence, plural, correction, teacher presenting | How an English sentence is built |
| Tenses | `english` | tenses, clock, sunrise, student writing | Past, present and future |
| Articles and prepositions | `paper` | prepositions, correction, opposites, girl raising hand | In, on or at? |
| Pronunciation | `speaking` | pronunciation, stress, microphone, student repeating words | Ship or sheep?, Words that people say wrong |
| Everyday speaking | `speaking` | conversation, student repeating words, girl calling, friends | Greetings: listen and repeat, At a coffee shop |
| Idioms and phrasal verbs | `tangerine` | cake, rain, idea, conversation | Idiom: a piece of cake |
| Common mistakes | `crimson` | correction, confused, teacher whiteboard, boy raising hand | 3 mistakes Burmese speakers make |
| Listening | `night` | headphones, girl listening, student repeating words, streak | Listening: what did they say? |
| Reading and writing | `paper` | student writing, girl reading, spelling, correction | Write a better paragraph |
| English for work | `black` | interview, email, meeting, handshake | Job interview: tell me about yourself |
| Travel English | `sky` | plane, suitcase, map, tourist | Travel: at the airport |
| Exams and study tips | `exam` | levels, streak, student studying on laptop, certificate | Learn English in 15 minutes a day |

**စကားလုံးအသစ် (A new word)။** word: စကားလုံး၊ အသံထွက်၊ အဓိပ္ပာယ်နဲ့ ဥပမာ။ အင်္ဂလိပ်လိုကို အင်္ဂလိပ်အသံက ဖတ်ပြီး ကျန်တာကို ကိုယ့်အသံက ဖတ်ပါတယ်။ note: က ဥပမာရဲ့ မြန်မာလိုပါ။ icon: က ပုံလေးပါ။

````text
```word
word: Curious
say: /ˈkjʊəriəs/
type: adjective
meaning: သိချင်စိတ်ပြင်းထန်တဲ့
example: She is **curious** about space.
note: သူမက အာကာသအကြောင်း သိချင်နေတယ်
icon: idea
```
````

**နားထောင်ပြီး လိုက်ဆိုပါ (Listen and repeat)။** phrases: တစ်ကြောင်းမှာ အင်္ဂလိပ်၊ colon၊ ပြီးရင် မြန်မာ။ repeat: က လူတွေ လိုက်ဆိုနိုင်အောင် စကားစုတိုင်းနောက်မှာ တိတ်ပေးတဲ့ အချိန်ပါ။ 1 ကနေ 10 စက္ကန့်အထိပါ။

````text
## လိုက်ဆိုကြည့်ပါ

```phrases
How are you?: နေကောင်းလား?
Nice to meet you.: တွေ့ရတာ ဝမ်းသာပါတယ်
See you tomorrow!: မနက်ဖြန် တွေ့မယ်!
repeat: 2
```
````

**အမှားနဲ့ အမှန် (A mistake and the right way)။** mistake: အမှားဝါကျကို မျဉ်းခြစ်ပြီး အမှန် ပေါ်လာပါတယ်၊ ပြီးမှ ဘာကြောင့်လဲ ပြပါတယ်။

````text
```mistake
wrong: I am agree.
right: I **agree**.
why: agree က verb ဖြစ်လို့ am မလိုပါဘူး
```
````

**အင်္ဂလိပ်အသံနဲ့ စကားပြောခန်း (A conversation with English voices)။** dialogue english: အင်္ဂလိပ်စာကြောင်းတွေကို အင်္ဂလိပ်အသံက ဖတ်ပါတယ်။ english လို့ မရေးရင် ကိုယ့်မြန်မာအသံတွေက ဖတ်ပါတယ်။

````text
## ကော်ဖီဆိုင်မှာ

```dialogue english
waiter: Hi! What can I get you?
girl Su (happy): Can I have a coffee, please?
waiter (happy): Sure! Anything else?
girl Su: No, thank you.
```
````

**ကိုယ့်ဝါကျ (Your own sentence)။** အပိုင်းတွေကြားမှာ | ထည့်ပြီး အပိုင်းရဲ့ နာမည်ကို ( ) ထဲမှာ ရေးပါ။

````text
```motion
sentence: She (subject) | is reading (verb) | a book (object)
```
````

**Tense နဲ့ verb (A tense and a verb)။** Tense 12 မျိုးလုံး ရပါတယ်။ ဥပမာ past simple, present continuous ဒါမှမဟုတ် future perfect။

````text
```motion
tenses: past simple, present perfect, future simple write
```
````

**ကိုယ့် phonetics (Your own phonetics)။** အသံတွေကို / / ကြားမှာ ရေးပြီး နောက်မှာ စကားလုံး ရေးပါ။ ပါးစပ်က အသံတစ်ခုစီကို လိုက်ပါတယ်။

````text
```motion
pronunciation: /ʃɪp/ ship, /ʃiːp/ sheep
```
````

**ပစ္စည်းများရဲ့ flashcard (Flashcards of things)။** ပုံပါတဲ့ အရာတွေ လှန်သွားပါတယ်။ = က အဓိပ္ပာယ် ထည့်ပေးပါတယ်။

````text
```motion
flashcard: orange = လိမ္မော်သီး, cat = ကြောင်, umbrella = ထီး
```
````

**ကိုယ့်ဝါကျကို ပြင်ပါ (Correct your own sentence)။** အမှားဝါကျ၊ | နဲ့ အမှန်ဝါကျ။ ဘောပင်က ကွာခြားချက်ကို ရှာပေးပါတယ်။

````text
```motion
correction: He is teacher | He is a teacher
```
````

**အရောင်နဲ့ အမြန်နှုန်း (A color and a speed)။** အဆုံးက ( ) ထဲမှာ အရောင်နာမည်နဲ့ slow ဒါမှမဟုတ် fast။

````text
```motion
stress: com-PU-ter, PHO-to-graph (purple, slow)
```
````

**သင်ခန်းစာတစ်ခု (A lesson)။** ဆရာက ပြပြီး ကျောင်းသားက လိုက်ဆိုပါတယ်။

````text
## ဒီလို သင်ကြမယ်

```motion
teacher showing card: Look -> student repeating words: Repeat
student repeating words: Repeat -> vocabulary: Remember
```
````

**နားထောင်ခြင်းကနေ စကားပြောခြင်းအထိ (From listening to speaking)။** ဘာသာစကားကို လေ့လာတဲ့ အစဉ်။

````text
## ဘာသာစကား လေ့လာပုံ

```motion
girl listening: Listen -> girl repeating words: Speak
girl repeating words: Speak -> girl reading: Read
girl reading: Read -> girl writing: Write
```
````

**အတန်းထဲက မေးခွန်း (A question in class)။** တစ်ယောက်က မေး၊ ဆရာက ရှင်းပြပါတယ်။

````text
## မေးရဲပါ

```motion
boy raising hand: Question -> teacher whiteboard: Explain
teacher whiteboard: Explain -> happy: I see!
```
````

**နေ့တိုင်း နည်းနည်းစီ (Every day a little)။** လေ့ကျင့်မှုက အဆင့်သစ် ဖြစ်လာပါတယ်။

````text
## နေ့တိုင်း နည်းနည်း

```motion
student studying on phone: 15 min -> streak: Every day
streak: Every day -> levels: Next level
```
````

<a id="football"></a>

## ဘောလုံး

Premier League နဲ့ ဥရောပဖလားတွေအတွက်: ပွဲရလဒ်၊ ဇယား၊ လူစာရင်း၊ ကစားသမားနဲ့ စည်းမျဉ်းများ။

Badge နဲ့ ဖလားတွေက အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတာပါ။ တကယ့်ဟာတွေက ကုန်အမှတ်တံဆိပ် ဖြစ်လို့ပါ။ သုံးခွင့်ရှိတဲ့ badge ပုံကို ပြချင်ရင် file ကို `arsenal-badge.png` လို အသင်းနာမည်ပေးပြီး Picture နဲ့ ထည့်ပါ။ အဲဒီ video ထဲက ကိုယ်တိုင်ဆွဲ badge နေရာအားလုံးမှာ အစားထိုးသွားပါမယ်။

**ပွဲရလဒ် (Match result)။** ဂိုးအားလုံး ရေးထားရင် ရမှတ်က ဂိုးနဲ့အတူ တက်သွားတယ်။ ကွင်းထဲမှာ: penalty, own goal, miss, yellow, red, sub ဒါမှမဟုတ် var။

````text
```match
title: Premier League
Arsenal 2 - 1 Chelsea
time: FT
place: ဥပမာ ပွဲ
- 23' Arsenal: ကစားသမား ၇
- 40' Chelsea: ကစားသမား ၄ (yellow)
- 51' Chelsea: ကစားသမား ၉ (penalty)
- 78' Arsenal: ကစားသမား ၁၁
```
````

**ပွဲကြိုတင်မိတ်ဆက် (Match preview)။** ရမှတ် မရေးရင် VS လို့ ပြတယ်။

````text
```match
title: Champions League
Real Madrid vs Man City
time: ဗုဒ္ဓဟူး 1:30 AM
place: Madrid
```
````

**အမှတ်ပေးဇယား (League table)။** အသင်းတစ်သင်းကို တစ်ကြောင်း: နာမည်၊ colon နဲ့ ဂဏန်းများ။ top နဲ့ bottom က ထိပ်ဆုံးနဲ့ အောက်ဆုံးအသင်းတွေကို အရောင်ခြယ်တယ်။ အသင်း ၂၀ အထိ။

````text
```league
title: ဇယား (ဥပမာ)
Arsenal: 10 7 2 1 23
Liverpool: 10 6 3 1 21
Man City: 10 6 2 2 20
Chelsea: 10 5 3 2 18
Everton: 10 2 3 5 9
Leeds: 10 1 3 6 6
top: 4
bottom: 1
```
````

**ကိုယ်ပိုင် column ပါတဲ့ ဇယား (Table with your own columns)။** columns က ဂဏန်းတွေကို နာမည်ပေးတယ်။ ဂိုးသွင်းအများဆုံး၊ ရမှတ် ဒါမှမဟုတ် တခြားဟာတွေအတွက်။

````text
```league
title: ဂိုးသွင်းအများဆုံး (ဥပမာ)
columns: ပွဲ ဂိုး
:footballer: ကစားသမား ၉: 10 11
:footballer: ကစားသမား ၁၀: 10 8
:footballer: ကစားသမား ၇: 9 7
```
````

**နာမည်ပါတဲ့ လူစာရင်း (Line-up with names)။** ပထမတစ်ကြောင်းက ဂိုးသမား၊ ပြီးရင် ကစားသမားတန်း တစ်တန်းကို တစ်ကြောင်း။ နာမည်ရှေ့က နံပါတ်က မရေးလည်းရတယ်။

````text
```lineup
team: Liverpool
coach: နည်းပြ
1 အောင်
2 ကိုကို, 4 မင်းမင်း, 5 ဇော်, 3 ထွန်း
8 ဟိန်း, 6 နေ, 10 ဖြိုး
7 ကျော်, 9 လင်း, 11 စိုး
```
````

**Formation ကနေ လူစာရင်း (Line-up from a formation)။** ၁ ကနေ ၁၁ အထိ နံပါတ်ပဲ ပြတယ်။

````text
```lineup
team: Barcelona
formation: 4-2-3-1
```
````

**ပွဲစဉ်နဲ့ ရလဒ်များ (Fixtures and results)။** Colon နောက်မှာ အချိန်၊ ဒါမှမဟုတ် အသင်း ၂ သင်းကြားမှာ ရမှတ်။

````text
```fixtures
title: ဒီအပတ် ပွဲစဉ် (ဥပမာ)
Arsenal - Chelsea: စနေ 19:30
Liverpool - Everton: တနင်္ဂနွေ 21:00
Newcastle 2 - 2 Tottenham: FT
```
````

**ကိုယ့်အသင်း (Your own team)။** ဘယ်အသင်းနာမည်မဆို ရှေ့ဆုံးစာလုံးတွေနဲ့ ကိုယ်ပိုင်အရောင်ပါတဲ့ badge ရတယ်။

````text
```fixtures
title: ရပ်ကွက်ဖလား
Yangon Stars - Mandalay Boys: စနေ ညနေ ၄ နာရီ
Bago FC - Pathein Lions: တနင်္ဂနွေ
```
````

**အသင်းဂျာစီနဲ့ ကစားသမား (A player in the shirt of a club)။** အသင်း၊ နံပါတ် ဒါမှမဟုတ် နှစ်ခုလုံး ရေးပါ၊ ပြီးရင် = နဲ့ နာမည်။

````text
```motion
footballer: Arsenal 7 = ကစားသမား ၇
girl shooting ball: Barcelona = စုစု
goalkeeper: Chelsea 1 = ဂိုးသမား
```
````

**စာထဲက badge များ (Badges in any text)။** အသင်းနာမည်ကို colon ၂ ခုကြားမှာ ရေးပါ။ အသင်းအရောင်နဲ့ ကိုယ်တိုင်ဆွဲထားတဲ့ badge ဖြစ်ပြီး တကယ့် badge မဟုတ်ပါဘူး။

````text
## ဘယ်အသင်း အားပေးလဲ?

- :arsenal: Arsenal
- :liverpool: Liverpool
- :real-madrid: Real Madrid
````

**ကိုယ့်အသင်းအတွက် badge (A badge for your team)။** စာလုံး ၂ လုံးကနေ ၄ လုံး၊ အရောင်ကို အဆုံးမှာ ကွင်းနဲ့ ရေးပါ။

````text
```motion
club: YGN = Yangon (green)
club: MDY = Mandalay (orange)
```
````

**ရမှတ်ပြဘုတ်၊ formation နဲ့ ဘောလုံးပိုင်ဆိုင်မှု (Scoreboard, formation and possession)။** ကိုယ့်ဂဏန်းတွေ ထည့်လို့ရတဲ့ ပုံများ။

````text
```motion
scoreboard: Arsenal 2 - 1 Chelsea
formation: 4-4-2 = 4-4-2
possession: 58% = ဘောလုံးပိုင်ဆိုင်မှု
```
````

| ခေါင်းစဉ် | Theme | လှုပ်ရှားတဲ့ပုံများ | New video ထဲက script များ |
|---|---|---|---|
| Match day | `epl` | stadium, scoreboard, footballer shootingball, footballer celebratinggoal | Match result, Match preview |
| League table | `epl` | leaguetable, leaguetrophy, footballfan, club | League table of the week |
| European nights | `uefa` | europeancup, europatrophy, conferencetrophy, knockout | Champions League: how it works |
| Player profile | `champions` | footballer, goalkeeper, footballer dribbling, bestplayer | Player profile |
| Tactics | `matchday` | formation, footballmanager, possession, footballer passingball | Tactics: 4-3-3 |
| Rules for beginners | `skyblue` | offside, varcheck, referee showingyellowcard, footballer takingpenalty | Offside in 30 seconds, Yellow and red cards |
| Trophies and awards | `champions` | leaguetrophy, domesticcup, goldenboot, footballer liftingtrophy | The champions |
| Transfers and news | `europa` | footballshirt, commentator, footballmanager signingcontract, substitution | Transfer news |
| Quiz for fans | `derby` | footballfan, footballfan wavingscarf, penaltyshootout, goalkeeper savinggoal | Football quiz |

<a id="backgrounds"></a>

## နောက်ခံများ

Scene တွေရဲ့ နောက်က ပန်းချီနေရာများ၊ ကိုယ့် theme အရောင်တွေနဲ့။ ဗီဒီယိုတစ်ခုလုံးအတွက် Design ထဲက Place ကို ရွေးပါ။ Scene တစ်ခုတည်းအတွက် ခေါင်းစဉ်အောက်မှာ @place ရေးပါ။ Pattern အစား နေရာကို သုံးတယ်။

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `none` | None | Pattern ပဲ |
| `classroom` | Classroom | သင်ခန်းစာ၊ ကျောင်း၊ အင်္ဂလိပ်စာသင်ခြင်း |
| `office` | Office | အလုပ်၊ အစည်းအဝေး၊ စီးပွားရေး |
| `home` | Living room | နေ့စဉ်ဘဝ၊ မိသားစု၊ အနားယူခြင်း |
| `bedroom` | Bedroom | အိပ်စက်ခြင်း၊ မနက်နဲ့ ည အလေ့အကျင့် |
| `kitchen` | Kitchen | ချက်ပြုတ်ခြင်း၊ အစားအသောက်၊ မိသားစု |
| `cafe` | Café | သူငယ်ချင်းစကားဝိုင်း၊ နားချိန် |
| `coffee-shop` | Coffee shop | လမ်းဘက်က မြင်ရတဲ့ ကော်ဖီဆိုင် |
| `tea-shop` | Tea shop | လမ်းဘေး လက်ဖက်ရည်ဝိုင်း |
| `restaurant` | Restaurant | ညစာ၊ မီနူး၊ ချိန်းတွေ့ခြင်း |
| `bar` | Bar | ညနေခင်း၊ ဂီတ၊ သူငယ်ချင်းတွေ့ဆုံခြင်း |
| `shopping-center` | Shopping center | ဆိုင်များ၊ လျှော့စျေး၊ ပစ္စည်းအသစ် |
| `supermarket` | Supermarket | ဈေးနှုန်း၊ ဝယ်စရာစာရင်း၊ ကုန်ပစ္စည်း |
| `market` | Market | အသီးအရွက်၊ လုပ်ငန်းငယ် |
| `library` | Library | စာအုပ်၊ လေ့လာခြင်း၊ အဓိပ္ပာယ်ရှင်းချက် |
| `hospital` | Hospital | ကျန်းမာရေး၊ ဆရာဝန်၊ စောင့်ရှောက်မှု |
| `gym` | Gym | အားကစား၊ လေ့ကျင့်ခန်း၊ အလေ့အကျင့် |
| `airport` | Airport | ခရီးသွား၊ လေယာဉ်၊ နှုတ်ဆက်ခြင်း |
| `street` | Street | အလုပ်သွားလမ်း၊ မြို့၊ သတင်း |
| `park` | Park | ကျန်းမာရေး၊ ပိတ်ရက်၊ ကလေး |
| `beach` | Beach | အားလပ်ရက်၊ ခရီးသွား၊ နွေရာသီ |
| `server-room` | Server room | Server၊ DevOps၊ on-call |
| `stadium` | Stadium | ပွဲနေ့နဲ့ ရလဒ်များ |

**စာသင်ခန်းထဲက သင်ခန်းစာ (A lesson in a classroom)။** ခေါင်းစဉ်အောက်မှာ @place ရေးပါ။ အရောင်တွေက ကိုယ့် theme အရောင်တွေပါ။

````text
## စာသင်ချိန်
@place classroom

```motion
man-v4: ဆရာ
woman-v4: ဆရာမ
```
````

**ကော်ဖီဆိုင်က စကားဝိုင်း (A talk in a café)။** ကာတွန်းနဲ့ နေရာ တွဲသုံးရင် ဇာတ်လမ်းဖြစ်တယ်။

````text
## နားချိန်
@place cafe

```dialogue
man-v4 Aung (think): ကော်ဖီ သောက်မလား?
woman-v4 Su (happy): သောက်မယ်!
```
````

**ရှော့ပင်းစင်တာက လျှော့စျေး (A sale in the shopping center)။** ဆိုင်နဲ့ ပရိုမိုးရှင်းအတွက်။ @place mall လို့လည်း ရေးလို့ရတယ်။

````text
## ၅၀% လျှော့စျေး
@place shopping-center

```motion
woman-v4: ဈေးဝယ်မယ်! (happy)
```
````

**Server ခန်းထဲက on-call (On-call in the server room)။** တခြား theme နဲ့ဆို ခံစားချက် ပြောင်းသွားတယ်။

````text
## ည ၂ နာရီ
@place server-room
@theme night

```motion
man-v4: Server ကျပြီ! (scared)
```
````

<a id="themes-patterns-styles-and-fonts"></a>

## Theme, pattern, style နဲ့ font များ

Video တစ်ခုလုံးအတွက် **Design** မှာ ရွေးပါ၊ ဒါမှမဟုတ် scene တစ်ခုအတွက် ခေါင်းစဉ်အောက်မှာ ရေးပါ။

### Theme များ: `@theme`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `blueprint` | Blueprint | Architecture၊ system design |
| `night` | Night | Code နဲ့ terminal ခေါင်းစဉ်များ |
| `paper` | Paper | အဓိပ္ပာယ်ဖွင့်ဆိုချက်၊ ရှင်းပြချက်ရှည် |
| `black` | Black | အရောင်ကွဲပြားမှုပြင်း၊ အချက်တိုများ |
| `chalkboard` | Chalkboard | Algorithm၊ သင်္ချာ၊ သင်ခန်းစာ |
| `forest` | Forest | DevOps၊ အောင်မြင်မှုဇာတ်လမ်း |
| `ocean` | Ocean | API၊ networking၊ cloud |
| `plum` | Plum | Protocol၊ အဆင့်မြင့်ခေါင်းစဉ် |
| `crimson` | Crimson | အမှားများ၊ လုံခြုံရေးသတိပေးချက် |
| `coffee` | Coffee | Java၊ ဇာတ်လမ်း၊ သမိုင်း |
| `tangerine` | Tangerine | ကြေညာချက်၊ tip များ |
| `lemon` | Lemon | အင်တာဗျူးမေးခွန်း၊ quiz |
| `mint` | Mint | စစ်ဆေးစာရင်း၊ အလေ့အကျင့်ကောင်း |
| `sky` | Sky | နှိုင်းယှဉ်ချက်၊ စတင်လေ့လာသူ |
| `rose` | Rose | Soft skill၊ အသက်မွေးဝမ်းကျောင်း |
| `go` | Go | Go၊ Goravel၊ concurrency |
| `php` | PHP | PHP၊ back end |
| `laravel` | Laravel | Laravel၊ လင်းပြီး နွေးထွေး |
| `javascript` | JavaScript | JavaScript၊ browser |
| `react` | React | React၊ component |
| `typescript` | TypeScript | TypeScript၊ type |
| `vue` | Vue | Vue၊ front end |
| `angular` | Angular | Angular၊ app ကြီးများ |
| `nodejs` | Node.js | Node.js၊ server၊ npm |
| `python` | Python | Python၊ data၊ AI |
| `devops` | DevOps | DevOps၊ CI/CD နဲ့ release |
| `docker` | Docker | Docker နဲ့ container |
| `kubernetes` | Kubernetes | Kubernetes နဲ့ cluster |
| `terraform` | Terraform | Infrastructure as code၊ Terraform |
| `cloud` | Cloud | Cloud service။ လင်းပြီး ရှင်း |
| `linux` | Linux | Linux၊ server နဲ့ terminal |
| `observability` | Observability | Monitoring၊ dashboard နဲ့ SRE |
| `incident` | Incident | Incident၊ on call နဲ့ outage |
| `platform` | Platform | Platform engineering၊ developer tool |
| `english` | English | အင်္ဂလိပ်သင်ခန်းစာ၊ grammar |
| `vocabulary` | Vocabulary | စကားလုံးအသစ်၊ တစ်နေ့တစ်လုံး |
| `speaking` | Speaking | စကားပြောနဲ့ အသံထွက် |
| `exam` | Exam | စာမေးပွဲ၊ စာကျက်နည်း။ လင်းပြီး ငြိမ်း |
| `kids` | Kids | ကလေးငယ်သင်ခန်းစာ။ လင်းပြီး တောက်ပ |
| `epl` | EPL | Premier League၊ ဇယားနဲ့ ရလဒ်များ |
| `uefa` | UEFA nights | Champions League ညများ |
| `europa` | Europa | Europa League၊ အပြောင်းအရွှေ့နဲ့ သတင်း |
| `matchday` | Matchday | ပွဲနေ့၊ နည်းဗျူဟာ။ ကွင်းလို အစိမ်းရောင် |
| `derby` | Derby | ဒါဘီပွဲ၊ ပရိသတ်အတွက် quiz |
| `skyblue` | Sky blue | စည်းမျဉ်း၊ အစပြုသူအတွက် ဘောလုံး။ အလင်းရောင် |
| `champions` | Champions | ဖလား၊ ဗိုလ်လုပွဲ၊ ကစားသမား။ အနက်နဲ့ ရွှေရောင် |

### Pattern များ: `@pattern`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `grid` | Grid | Design နဲ့ diagram |
| `dots` | Dots | ရိုးရှင်း၊ ဘာနဲ့မဆို လိုက်ဖက် |
| `lines` | Lines | မှတ်စုနဲ့ စာရင်း |
| `diagonal` | Diagonal | ခေါင်းစဉ်နဲ့ မေးခွန်း |
| `circuit` | Circuit | Hardware နဲ့ system |
| `binary` | Binary | လုံခြုံရေးနဲ့ data |
| `gradient` | Gradient | ရိုးရှင်းပြီး ခေတ်မီ |
| `plain` | Plain | Code၊ ဖတ်ရအလွယ်ဆုံး |
| `notebook` | Notebook | မျဉ်းပါတဲ့ စာရွက်။ handwritten style နဲ့ တွဲသုံးပါ |
| `pitch` | Pitch | အပေါ်ကမြင်ရတဲ့ ဘောလုံးကွင်း။ နည်းဗျူဟာနဲ့ ပွဲများ |
| `stars` | Stars | အရွယ်စုံ ကြယ်များ။ ချန်ပီယံ၊ ဗိုလ်လုပွဲနဲ့ ဆုများ |

### Style များ: `@style`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `clean` | Clean | နေ့စဉ်သုံး ပုံမှန် |
| `bold` | Bold | ထင်ရှားရမယ့် ခေါင်းစဉ်များ |
| `soft` | Soft | ဖော်ရွေ၊ စတင်လေ့လာသူများအတွက် |
| `terminal` | Terminal | Code နဲ့ command line |
| `handwritten` | Handwritten | ဘောပင်နဲ့ ရေးထားသလို။ မှတ်စု၊ စာ၊ သင်ခန်းစာ |

### Font များ: `@font`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `sans` | Sans | ရှင်းလင်း၊ အားလုံးအတွက် |
| `serif` | Serif | စာအုပ်လို ဂန္ထဝင်။ သတင်း၊ quote၊ သမိုင်း |
| `rounded` | Rounded | နူးညံ့ဖော်ရွေ။ ကလေး၊ အစားအစာ၊ ကျန်းမာရေး |
| `narrow` | Narrow | မြင့်ပြီး အားပါ။ ခေါင်းစဉ်ကြီး၊ အားကစား၊ အရောင်း |
| `handwriting` | Handwriting | မှတ်စုလို ကိုယ်ပိုင်ဆန်။ ဇာတ်လမ်း၊ ဟင်းချက်နည်း။ စာတိုအတွက် အကောင်းဆုံး |
| `mono` | Code | စာလုံးတိုင်း အကျယ်တူ။ Code၊ နည်းပညာခေါင်းစဉ် |

<a id="transitions-and-seasons"></a>

## Transition နဲ့ season များ

### Transition များ: `@transition`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `rise` | Rise (usual) | ပုံမှန်သုံးတာ။ အပေါ်ရွေ့ပြီး မှိန်သွားတယ် |
| `none` | None | နောက် scene ကို တန်းသွားတယ် |
| `fade` | Fade | ငြိမ်သက်၊ ဇာတ်လမ်းနဲ့ ဓာတ်ပုံအတွက် |
| `slide` | Slide left | နောက်တစ်ဆင့်၊ စာရင်းနဲ့ လိုက်လံပြသခြင်း |
| `up` | Slide up | Feed ကို scroll လုပ်သလို |
| `cover` | Cover | Scene အသစ်က အဟောင်းပေါ် လျှောတက်တယ် |
| `wipe` | Wipe | အရောင်မျဉ်း ဖြတ်သွားတယ်။ အရင်နဲ့ အခု |
| `circle` | Circle | အလယ်ကနေ ပွင့်တယ်။ ဖွင့်ပြခြင်း |
| `blinds` | Blinds | အစင်းတွေ ပွင့်တယ်။ သတင်းနဲ့ အားကစား |
| `zoom` | Zoom | Scene ထဲ တိုးဝင်သွားတယ်။ အားအင် |
| `flash` | Flash | အဖြူရောင် လင်းလက်တယ်။ ဓာတ်ပုံ၊ မြန်တဲ့ video |

### ရာသီနဲ့ ပွဲတော် effect များ: `@season`

| နာမည် | ပုံပန်း | ဘယ်အတွက် ကောင်းလဲ |
|---|---|---|
| `none` | None | ဒီ scene မှာ effect မပါ |
| `sale` | Any sale | % ပါတဲ့ ဈေးကတ်များ။ ဘယ်လျှော့ဈေးမဆို၊ လက်ကျန်ရှင်း |
| `party` | Party, anniversary, birthday | Confetti နဲ့ ပူဖောင်း။ မွေးနေ့၊ နှစ်ပတ်လည် |
| `newyear` | New Year (fireworks) | မီးရှူးမီးပန်းနဲ့ ကြယ် |
| `lunar` | Chinese New Year | မီးပုံးနီနဲ့ ရွှေဒင်္ဂါး |
| `valentine` | Valentine's Day | အသည်းတွေ တက်လာတယ် |
| `flowers` | Mother's Day, spring, flowers | ပန်းနဲ့ ပွင့်ချပ်များ။ အမေများနေ့၊ နွေဦး |
| `school` | Back to school | စာနဲ့ စက္ကူလေယာဉ် |
| `christmas` | Christmas | နှင်းနဲ့ ရောင်စုံမီး |
| `thingyan` | Thingyan (water festival) | ရေစက်၊ ပိတောက်ပန်းနဲ့ လှိုင်း |
| `thadingyut` | Thadingyut (lights) | ဆီမီးတွေအပေါ် မီးပုံးပျံတွေ တက်တယ် |
| `rainy` | Rainy season | မိုးနဲ့ မြေပေါ်က ရေဝိုင်းများ |
| `snow` | Snow | နှင်းတစ်မျိုးတည်း |
| `9.9` | 9.9 sale | 9.9 ကတ်များ။ စက်တင်ဘာ 9 |
| `10.10` | 10.10 sale | 10.10 ကတ်များ။ အောက်တိုဘာ 10 |
| `11.11` | 11.11 sale, Singles' Day | 11.11 ကတ်များ။ နိုဝင်ဘာ 11 |
| `12.12` | 12.12 sale | 12.12 ကတ်နဲ့ နှင်း။ ဒီဇင်ဘာ 12 |
| `blackfriday` | Black Friday | အနက်နဲ့ ရွှေရောင်ကတ်၊ လျှပ်စီး။ နိုဝင်ဘာ စတုတ္ထမြောက် ကြာသပတေးနေ့ပြီး သောကြာနေ့ |
| `cybermonday` | Cyber Monday | သုည၊ တစ်နဲ့ screen များ။ Black Friday ပြီး တနင်္လာနေ့ |
| `flashsale` | Flash sale | လျှပ်စီး။ နာရီအနည်းငယ်ပဲ ကြာတဲ့ လျှော့ဈေး |
| `yearend` | Year-end sale | ဈေးကတ်၊ လက်ဆောင်နဲ့ မီးများ။ ဒီဇင်ဘာ |
| `womensday` | Women's Day | မီမိုဆာနဲ့ ခရမ်းရောင်ပန်း။ မတ် 8 |
| `stpatrick` | St. Patrick's Day | Clover ရွက်နဲ့ ရွှေဒင်္ဂါး။ မတ် 17 |
| `easter` | Easter | မြက်ထဲက ဆေးခြယ်ဥများ။ မတ် ဒါမှမဟုတ် ဧပြီ တနင်္ဂနွေတစ်ရက် |
| `earthday` | Earth Day, environment | အရွက်စိမ်းနဲ့ သစ်ပင်။ ဧပြီ 22၊ ဇွန် 5 ပတ်ဝန်းကျင်နေ့ |
| `labourday` | Labour Day | ကိရိယာနဲ့ ဂီယာ။ မေ 1 |
| `fathersday` | Father's Day | လည်စည်းနဲ့ အသည်း။ ဇွန် တတိယ တနင်္ဂနွေ |
| `childrensday` | Children's Day | ပူဖောင်း၊ ကြယ်နဲ့ စွန်။ နိုဝင်ဘာ 20၊ မြန်မာမှာ ဖေဖော်ဝါရီ 13 |
| `friendship` | Friendship Day | ရောင်စုံ အသည်းနဲ့ အပြုံး။ ဇူလိုင် 30 ဒါမှမဟုတ် ဩဂုတ် ပထမ တနင်္ဂနွေ |
| `teachersday` | Teachers' Day | စာအုပ်၊ ခဲတံနဲ့ ပန်း။ အောက်တိုဘာ 5 |
| `halloween` | Halloween | ရွှေဖရုံသီး၊ လင်းနို့နဲ့ လကြီး။ အောက်တိုဘာ 31 |
| `thanksgiving` | Thanksgiving | ဆောင်းဦးရွက်၊ ဂျုံနဲ့ ရွှေဖရုံသီး။ နိုဝင်ဘာ စတုတ္ထမြောက် ကြာသပတေးနေ့ |
| `ramadan` | Ramadan | လဆန်း၊ ကြယ်နဲ့ ချိတ်မီးအိမ်။ နှစ်တိုင်း ရက်ပြောင်းပါတယ် |
| `eid` | Eid | လဆန်း၊ မီးအိမ်နဲ့ ကျဆင်းနေတဲ့ ရွှေ။ နှစ်တိုင်း ရက်ပြောင်းပါတယ် |
| `diwali` | Diwali | မီးခွက်တန်း၊ မီးပွားနဲ့ ထပ်တစ်ရာပန်း။ အောက်တိုဘာ ဒါမှမဟုတ် နိုဝင်ဘာ |
| `holi` | Holi | ရောင်စုံအမှုန့်တိမ်။ မတ် |
| `hanukkah` | Hanukkah | ဖယောင်းတိုင်နဲ့ ကြယ်။ နိုဝင်ဘာ ဒါမှမဟုတ် ဒီဇင်ဘာ |
| `midautumn` | Mid-Autumn Festival | လပြည့်၊ မီးပုံးနဲ့ အရွက်။ စက်တင်ဘာ ဒါမှမဟုတ် အောက်တိုဘာ |
| `health` | Health days | အသည်းနဲ့ အပေါင်းလက္ခဏာ။ ဧပြီ 7 ကမ္ဘာ့ကျန်းမာရေးနေ့၊ သွေးလှူခြင်း၊ ဆေးခန်း |
| `pride` | Pride | သက်တံရောင် အသည်းနဲ့ confetti။ ဇွန် |
| `sports` | Sports, World Cup, SEA Games | ဘောလုံး၊ အလံနဲ့ confetti |
| `music` | Music, concert | ဂီတသင်္ကေတနဲ့ လှုပ်နေတဲ့ အသံတိုင်။ ဇွန် 21 ကမ္ဘာ့ဂီတနေ့ |
| `graduation` | Graduation | ဘွဲ့ဦးထုပ်၊ ကြယ်နဲ့ confetti |
| `wedding` | Wedding | လက်စွပ်၊ အသည်းနဲ့ ပွင့်ချပ်ဖြူ |
| `summer` | Summer | နေ၊ ပင်လယ်နဲ့ ကမ်းခြေဘောလုံး။ အားလပ်ရက်၊ ခရီးသွား |
| `autumn` | Autumn | အနီနဲ့ ရွှေရောင် ကြွေကျနေတဲ့ သစ်ရွက် |
| `independence` | Independence Day | အဝါ၊ အစိမ်း၊ အနီ အလံနဲ့ ကြယ်။ ဇန်နဝါရီ 4 |
| `pyatho` | Pyatho, pagoda festival | မနက်ခင်း မြူထဲက စေတီများ။ ဒီဇင်ဘာ ဒါမှမဟုတ် ဇန်နဝါရီ |
| `htamane` | Htamane festival | မီးဖိုပေါ်က ထမနဲအိုး၊ မြေပဲနဲ့ နှမ်း။ တပို့တွဲ၊ ဇန်နဝါရီ ဒါမှမဟုတ် ဖေဖော်ဝါရီ |
| `unionday` | Union Day | အဝါ၊ အစိမ်း၊ အနီ အလံနဲ့ အသည်း။ ဖေဖော်ဝါရီ 12 |
| `peasants` | Peasants' Day | လယ်ကွင်းထဲက စပါးပင်။ မတ် 2 |
| `tabaung` | Tabaung, sand pagodas | စေတီနဲ့ ပန်းနီ။ တပေါင်း၊ ဖေဖော်ဝါရီ ဒါမှမဟုတ် မတ် |
| `myanmarnewyear` | Myanmar New Year | ပိတောက်ပန်းနဲ့ စေတီ။ ဧပြီ 17၊ သင်္ကြန်ပြီး |
| `kason` | Kason, watering the Bodhi tree | ဗောဓိရွက်၊ ရေနဲ့ လပြည့်။ ကဆုန်လပြည့်၊ ဧပြီ ဒါမှမဟုတ် မေ |
| `nayon` | Nayon | စာအုပ်နဲ့ မိုး။ စာပြန်ပွဲတော်လ (နယုန်)၊ မေ ဒါမှမဟုတ် ဇွန် |
| `waso` | Waso, robe offering | သင်္ကန်း၊ ကြာပန်းနဲ့ မိုး။ ဝါဆိုလပြည့်၊ ဇွန် ဒါမှမဟုတ် ဇူလိုင် |
| `martyrs` | Martyrs' Day | ဖယောင်းတိုင်နဲ့ ဖြည်းဖြည်းကျတဲ့ နှင်းဆီအနည်းငယ်၊ အလွန်ငြိမ်သက်။ ဇူလိုင် 19။ အမှတ်တရအတွက်ပါ၊ အရောင်းအတွက် မဟုတ်ပါ |
| `wagaung` | Wagaung, alms giving | သပိတ်နဲ့ ပန်း။ ဝါခေါင်၊ ဇူလိုင် ဒါမှမဟုတ် ဩဂုတ် |
| `tawthalin` | Tawthalin, boat races | မြစ်ထဲမှာ လှေပြိုင်ပွဲ။ တော်သလင်း၊ ဩဂုတ် ဒါမှမဟုတ် စက်တင်ဘာ |
| `tazaungdaing` | Tazaungdaing, hot air balloons | မီးပုံးပျံ၊ ကြယ်နဲ့ ဖယောင်းတိုင်။ တန်ဆောင်မုန်းလပြည့်၊ အောက်တိုဘာ ဒါမှမဟုတ် နိုဝင်ဘာ |
| `kathina` | Kathina, robe offering | သင်္ကန်း၊ လှူဖွယ်နဲ့ စေတီ။ သီတင်းကျွတ်ကနေ တန်ဆောင်တိုင်အထိ |
| `nationalday` | National Day | အလံ၊ စာအုပ်နဲ့ ကြယ်။ တန်ဆောင်မုန်းလ၊ နိုဝင်ဘာ ဒါမှမဟုတ် ဒီဇင်ဘာ |
| `sarsodaw` | Writers' Day (Sarsodaw) | ကလောင်၊ စာအုပ်နဲ့ မြန်မာစာလုံး။ နတ်တော်၊ နိုဝင်ဘာ ဒါမှမဟုတ် ဒီဇင်ဘာ |
| `kayinnewyear` | Kayin New Year | အနီ၊ အဖြူ၊ အပြာ အလှစင်းနဲ့ ပန်း။ ပြာသိုလဆန်း 1 ရက်၊ ဒီဇင်ဘာ ဒါမှမဟုတ် ဇန်နဝါရီ |
| `kachin` | Kachin State Day, Manaw | အနီ၊ အနက်၊ ငွေရောင် အလှစင်းနဲ့ ဗုံ။ ဇန်နဝါရီ 10 |
| `kayah` | Kayah State Day | အနီ၊ အဝါ၊ အစိမ်း အလှစင်းနဲ့ ပန်း။ ဇန်နဝါရီ 15 |
| `chin` | Chin National Day | အနီ၊ အစိမ်း၊ ရွှေရောင် အလှစင်းနဲ့ ပန်း။ ဖေဖော်ဝါရီ 20 |
| `mon` | Mon National Day | အနီ၊ အဖြူ အလှစင်းနဲ့ ရွှေရောင်ပန်း။ တပို့တွဲ၊ ဇန်နဝါရီ ဒါမှမဟုတ် ဖေဖော်ဝါရီ |
| `shan` | Shan New Year | အဝါ၊ အစိမ်း၊ အနီ အလှစင်းနဲ့ ပန်း။ နတ်တော်လဆန်း 1 ရက်၊ နိုဝင်ဘာ ဒါမှမဟုတ် ဒီဇင်ဘာ |
| `rakhine` | Rakhine State Day | အပြာ၊ အဖြူ၊ အနီ အလှစင်းနဲ့ ပန်းလှိုင်း။ ဒီဇင်ဘာ 15 |

<a id="templates"></a>

## Template များ

**New video** မှာ စတင်ဖို့ ဒီ script တွေ ရှိပါတယ်။

| အုပ်စု | Script များ |
|---|---|
| Start here | Blank |
| For toddlers | Bunny goes to sleep, Sharing the ball, Animal sounds, Count to five, Clean and shiny, Rain and rainbow |
| Software and programming | Go: goroutines, PHP: how a page is made, Laravel: from route to page, Goravel: Laravel style in Go, JavaScript: the event loop, TypeScript: catch bugs early, React: state and render, Vue: data that updates itself, Angular: services and injection, Node.js: a small server, Python: first steps, Web app: behind a login, How software is built, A day of a software engineer, What I learned today |
| DevOps, SRE and platform | DevOps: what is it?, CI/CD: from push to production, Canary or blue-green?, Docker: image and container, Kubernetes: it heals itself, Infrastructure as code, Cloud: how a site stays up, Linux: when a server is slow, DNS: from a name to a number, Logs, metrics and traces, SRE: the error budget, Incident at 2 AM, Postmortem without blame, Platform engineering: the golden path, Backups: 3-2-1 |
| Football | Match result, Match preview, League table of the week, Champions League: how it works, Player profile, Tactics: 4-3-3, Offside in 30 seconds, Yellow and red cards, The champions, Transfer news, Football quiz |
| English lessons | Word of the day, Greetings: listen and repeat, At a coffee shop, How an English sentence is built, Past, present and future, In, on or at?, Ship or sheep?, Words that people say wrong, 3 mistakes Burmese speakers make, Idiom: a piece of cake, Listening: what did they say?, Write a better paragraph, Job interview: tell me about yourself, Travel: at the airport, ABC for beginners, Learn English in 15 minutes a day |
| TikTok and Facebook trends | 3 mistakes, Top 5, Quiz: guess the answer, This or that, POV story, Day in my life, Myth or fact, Before and after, Wait for the end, Pack an order, Answer a comment, Customer chat |
| Phone chats | Messenger order, Viber customer service, WhatsApp appointment, SMS warning, Group chat story, Instagram DM, dark |
| Instagram trends | Year recap, Photo dump, Tips to save, Ask me anything, In and out, Rate it |
| Start your own trend | Challenge, 30 days series, 3 openings, Fill in the blank, Spin the wheel, Tier list |
| Handwriting | Handwritten note, Chalkboard lesson, Recipe card, Thank-you letter, Plan of the day |
| Business and marketing | Product launch, Business results, We are hiring, Customer story, Webinar invitation, Social media tips, How we work, Marketing promotion |
| Seasons and sales | Thingyan sale, Thadingyut gifts, Christmas sale, New Year greeting, Valentine's gifts, Mother's Day, Back to school, 11.11 sale, Black Friday, 12.12 sale, Tazaungdaing, Shop anniversary, New shop opening, Holiday notice |
| Work and daily life | Save money, Healthy habits, Start a small business, Road safety, Care for the Earth, Thingyan |
| With moving drawings | How a website opens, Git workflow, CI/CD pipeline, Docker and Kubernetes, Why caching is fast, Handle an incident, Scale a system, Security basics, Data structures tour, Two algorithms, Inside a computer, Monolith or microservices, Find and fix a bug, Make your first video |
| Stories | Too much phone, Characters talk |
| Explain | Explain a concept, Word of the day, Tool introduction, Learning roadmap |
| Compare | Compare two things, Myth and fact, Status codes |
| Algorithms and data | Algorithm steps, Sorting, Data structure |
| Code | Code walkthrough, Mistake and fix, Refactor, Useful commands |
| Systems | System design, Protocol messages, Login flow |
| Quizzes and tips | Interview question, Quick tips, Code quiz, Career advice |

<a id="keyboard"></a>

## ကီးဘုတ်

| ခလုတ် | ဘာလုပ်ပေးလဲ |
|---|---|
| Space | ဖွင့်ပါ ဒါမှမဟုတ် ခဏရပ်ပါ။ အသံသွင်းနေရင် နောက်တစ်ခုကို ပြပါတယ် |
| R | ရွေးထားတဲ့ scene ကို အသံသွင်း စပါ ဒါမှမဟုတ် ရပ်ပါ |
| / | စာကြောင်းအစမှာ: block အားလုံး။ \`\`\`motion, \`\`\`dialogue ဒါမှမဟုတ် \`\`\`picture block ထဲမှာ: ပုံများ၊ ဇာတ်ကောင်များ ဒါမှမဟုတ် ကိုယ့်ဓာတ်ပုံများ။ Script အပေါ်က / ခလုတ်လည်း အတူတူပါပဲ |
| @ | စာကြောင်းအစမှာ: @theme နဲ့ @time လို scene ရဲ့ setting များ။ ဒါအတွက်လည်း ခလုတ်ရှိပါတယ် |
| : and { | ဘယ်စာထဲမှာမဆို: : နောက်မှာ icon နဲ့ ပုံများ၊ { နောက်မှာ အရောင်များ |
| ↑ ↓ Enter Tab | အကြံပြုချက်ကို ရွေးပြီး ထည့်ပါ။ Esc က ပိတ်ပါတယ် |
| Ctrl+F | Script ထဲမှာ ရှာပါ။ Enter က နောက်တစ်ခု၊ Shift+Enter က အရင်တစ်ခုကို သွားပါတယ် |
| Ctrl+H | ရှာပြီး အစားထိုးပါ |
| Ctrl+Z | Script ထဲမှာ နောက်ပြန်ဆုတ်ပါ၊ Replace all ပြီးရင်လည်း ရပါတယ် |

<a id="if-something-goes-wrong"></a>

## တစ်ခုခု မှားသွားရင်

| ပြဿနာ | ဘာလုပ်ရမလဲ |
|---|---|
| Auto voice က အလုပ်မလုပ်ဘူး | Internet လိုပါတယ်။ App ကို update လုပ်ထားရင် Ctrl+C နဲ့ ရပ်၊ npm start ကို ပြန် run ပြီး စာမျက်နှာကို reload လုပ်ပါ။ |
| သွင်းထားတဲ့ အသံကို မကြိုက်ဘူး | သူ့ scene ကို နှိပ်ပြီး Voice အောက်မှာ Voice color နဲ့ Tone ကို ရွေးပါ။ Listen က ဖွင့်ပြပါတယ်။ Original voice က မူလအသံကို ပြန်ယူပေးပါတယ်။ |
| စကားလုံးတစ်လုံး အသံထွက် မှားနေတယ် | Sound ကို ဖွင့်၊ Pronunciation ကို နှိပ်ပြီး ဘယ်လိုထွက်ရမလဲ ရေးပါ။ |
| Scene တစ်ခုမှာ အနီရောင် အမှတ်အသား ရှိတယ် | အသံလုပ်ပြီးမှ စာပြောင်းသွားလို့ပါ။ Auto voice for all scenes ကို ပြန်နှိပ်ပါ။ အဲဒီ scene တွေကိုပဲ ပြန်လုပ်ပါတယ်။ Sound အောက်က Auto sync ဖွင့်ထားရင် အလိုလို လုပ်ပေးပါတယ်။ |
| ပုံတစ်ပုံ မပေါ်ဘူး | သူ့ scene ကို နှိပ်ပြီး ညာဘက်က အနီရောင်စာကို ဖတ်ပါ။ နာမည်က Format guide ထဲမှာ မရှိတာ ဖြစ်နိုင်ပါတယ်။ |
| ဓာတ်ပုံ မပေါ်ဘူး | Picture ကို နှိပ်၊ ဓာတ်ပုံ ထည့်ပြီး အဲဒီမှာ ပြထားတဲ့အတိုင်း နာမည်ကို အတိအကျ ရေးပါ။ |
