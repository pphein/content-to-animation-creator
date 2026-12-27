# **Cache** ဆိုတာ ဘာလဲ?

Website တစ်ခုက ဘာကြောင့် မြန်တာလဲ။ အဖြေတစ်ခုကတော့ cache ပါ။

## Cache မရှိရင်

Client က request ပို့တိုင်း server က database ကို သွားမေးရပါတယ်။ User များလာရင် database က နှေးလာပါတယ်။

```sequence
Client -> Server: GET /users/1
Server -> Database: SELECT
Database --> Server: 200 ms
Server --> Client: response
```

## Cache ထည့်လိုက်ရင်

Server က cache ကို အရင်ကြည့်ပါတယ်။ Data ရှိရင် ချက်ချင်း ပြန်ပေးပါတယ်။ မရှိမှ database ကို သွားမေးပါတယ်။

```flow
Client -> Server: request
Server -> Cache: ၁။ အရင်ကြည့်
Server -> Database: ၂။ မရှိမှ မေး
```

## Code နဲ့ ကြည့်ရအောင်

ပထမဆုံး cache ထဲမှာ ရှာပါတယ်။ တွေ့ရင် ပြန်ပေးပါတယ်။ မတွေ့ရင် database က ယူပြီး cache ထဲမှာ သိမ်းထားပါတယ်။

```js {2,3,4-6}
async function getUser(id) {
  const hit = await cache.get(id);
  if (hit) return hit;
  const user = await db.find(id);
  await cache.set(id, user);
  return user;
}
```

## LRU cache

Cache ပြည့်သွားရင် အသုံးမပြုတာ အကြာဆုံး data ကို ဖယ်ပါတယ်။

```array
A B C D : Cache ပြည့်နေပြီ
[A] B C D : `A` က အသုံးမပြုတာ အကြာဆုံး
B C D [E] : `A` ကို ဖယ်ပြီး `E` ကို ထည့်
```

## ဘာကွာလဲ

Cache က မြန်ပေမယ့် data က ခဏပဲ ရှိပါတယ်။

| Cache | Database |
|---|---|
| Memory ထဲမှာ သိမ်း | Disk ထဲမှာ သိမ်း |
| အရမ်းမြန် | ပိုနှေး |
| ခဏပဲ သိမ်း | အမြဲ သိမ်း |

## မှတ်ထားရန်

ဒီသုံးချက်ကို မှတ်ထားပါ။

- မကြာခဏ ဖတ်တဲ့ data ကို cache လုပ်ပါ
- `TTL` သတ်မှတ်ပါ
- Data ပြောင်းရင် cache ကို ဖျက်ပါ

---

> Cache က မြန်စေတယ်၊ ဒါပေမယ့် **data ဟောင်း** ကို သတိထားပါ။
