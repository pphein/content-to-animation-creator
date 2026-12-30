// Letters and numbers as pictures, in English and in Burmese: "letter A", "number 7",
// "letter က" and "number ၇". In text they are ":letter-a:", ":number-7:" and ":myanmar-ka:".
import { box, dot, wave, words } from './motion-parts.js';

const TONES = ['#D9363E', '#2468C4', '#2B8A45', '#7A48D6', '#C93A7C', '#C2610C', '#157F8C'];
const DIGITS = '၀၁၂၃၄၅၆၇၈၉';
const ENGLISH = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
const TENS = { 30: 'Thirty', 40: 'Forty', 50: 'Fifty', 60: 'Sixty', 70: 'Seventy', 80: 'Eighty', 90: 'Ninety', 100: 'One hundred' };
const COUNT = ['သုည', 'တစ်', 'နှစ်', 'သုံး', 'လေး', 'ငါး', 'ခြောက်', 'ခုနစ်', 'ရှစ်', 'ကိုး', 'တစ်ဆယ်'];
const LETTERS = 'က ka ကကြီး|ခ kha ခခွေး|ဂ ga ဂငယ်|ဃ gha ဃကြီး|င nga င|စ sa စလုံး|ဆ hsa ဆလိမ်|ဇ za ဇကွဲ|ဈ zha ဈမျဉ်းဆွဲ|ည nya ညကြီး|ဋ tta ဋသန်လျင်းချိတ်|ဌ ttha ဌဝမ်းဘဲ|ဍ dda ဍရင်ကောက်|ဎ ddha ဎရေမှုတ်|ဏ nna ဏကြီး|တ ta တဝမ်းပူ|ထ hta ထဆင်ထူး|ဒ da ဒထွေး|ဓ dha ဓအောက်ခြိုက်|န na နငယ်|ပ pa ပစောက်|ဖ hpa ဖဦးထုပ်|ဗ ba ဗထက်ခြိုက်|ဘ bha ဘကုန်း|မ ma မ|ယ ya ယပက်လက်|ရ ra ရကောက်|လ la လ|ဝ wa ဝ|သ tha သ|ဟ ha ဟ|ဠ lla ဠကြီး|အ a အ'.split('|').map((x) => x.split(' '));

// name: [what is on the tile, how it is written in a motion block, its name in words]
const A_TO_Z = [...'abcdefghijklmnopqrstuvwxyz'].map((x) => [`letter${x}`, [`${x.toUpperCase()}${x}`, `letter ${x.toUpperCase()}`, x.toUpperCase()]]);
const NUMBERS = [...ENGLISH.entries(), ...Object.entries(TENS)].map(([n, said]) => [`number${n}`, [String(n), `number ${n}`, said]]);
const KA_TO_A = LETTERS.map(([sign, name, said]) => [`myanmar${name}`, [sign, `letter ${sign}`, said]]);
const BURMESE = COUNT.map((said, n) => { const sign = [...String(n)].map((d) => DIGITS[d]).join(''); return [`myanmar${n}`, [sign, `number ${sign}`, said]]; });
const ALL = Object.fromEntries([...A_TO_Z, ...NUMBERS, ...KA_TO_A, ...BURMESE]);

// A tile with the sign, and as many dots as the number for 1 to 10.
const tile = ([sign], i, count) => (ctx, t, c, family) => {
  const tone = TONES[i % TONES.length];
  const y = wave(t, 2.6) * 3;
  const dots = count > 0 && count <= 10 ? count : 0;
  ctx.save();
  ctx.rotate(wave(t, 3.4) * 0.03);
  box(ctx, -80, -74 + y, 160, 160, 30, '#00000033');
  box(ctx, -80, -82 + y, 160, 160, 30, tone);
  box(ctx, -70, -72 + y, 140, 140, 22, '#FFFFFF1F');
  // In the middle of the room that the sign really takes, because Burmese letters are low.
  // It gets smaller when it is too wide, or so tall that it would touch the dots.
  ctx.font = `700 100px ${family}`;
  const m = ctx.measureText(sign);
  const [high, low] = [m.actualBoundingBoxAscent ?? 70, m.actualBoundingBoxDescent ?? 0];
  const size = 100 * Math.min(1.08, 126 / m.width, (dots ? 84 : 122) / (high + low));
  const [up, down] = [(high * size) / 100, (low * size) / 100];
  words(ctx, sign, 0, (dots ? -22 : -2) + y + (up - down) / 2, size, '#FFFFFF', family);
  for (let k = 0; k < dots; k++) { const row = k < 5 ? 0 : 1; const n = row ? dots - 5 : Math.min(5, dots); dot(ctx, ((k % 5) - (n - 1) / 2) * 21, (dots > 5 ? 40 : 48) + row * 17 + y, 6.5, '#FFE066'); }
  ctx.restore();
};
const drawn = (list, counted) => Object.fromEntries(list.map(([name, sign], i) => [name, tile(sign, i, counted ? Number(name.replace(/\D/g, '')) : 0)]));
export const SIGN_GROUPS = {
  'Letters A to Z': drawn(A_TO_Z), 'Numbers': drawn(NUMBERS, true), 'Myanmar letters က to အ': drawn(KA_TO_A), 'Myanmar numbers': drawn(BURMESE, true),
};
export const isSign = (name) => Object.hasOwn(ALL, name);
export const SIGN_SAY = Object.fromEntries(Object.entries(ALL).map(([name, [, say]]) => [name, say]));
export const SIGN_TITLES = Object.fromEntries(Object.entries(ALL).map(([name, [, , said]]) => [name, said]));
export const SIGN_USE = Object.fromEntries(Object.entries(ALL).map(([name, [sign, , said]]) => [name, `${/^myanmar\d/.test(name) ? 'Myanmar number' : /^myanmar/.test(name) ? 'Myanmar letter' : /^number/.test(name) ? 'The number' : 'The letter'} ${sign}${said === sign || /^letter/.test(name) ? '' : `, ${said}`}. ${/\d$/.test(name) ? 'Counting, math' : 'Alphabet, spelling'}`]));
// How a drawing is written between colons: "lettera" is ":letter-a:".
export const markFor = (name) => (isSign(name) ? name.replace(/^(letter|number|myanmar)/, '$1-') : name.replace(/(v[23])$/, '-$1'));

const BY_SIGN = new Map(Object.entries(ALL).flatMap(([name, [sign]]) => [[/^letter/.test(name) ? sign[1] : sign, name]]));
// The drawing for "A", "7", "က", "၇", "letter က" or "number ၇", or undefined.
export const signFor = (text) => BY_SIGN.get(text.trim().toLowerCase().replace(/^(letter|number)\s*/, ''));
// "letter က: ..." and "A: ..." with the name of the drawing in front. Without the word
// "letter" or "number" a sign needs its ":", so "script: a -> b" stays a label.
export const withSign = (text) => {
  const [all, , sign] = /^:?(?:(letter|number)\s+)?([a-z]|\d{1,3}|[က-အ]|[၀-၉]{1,2})(?=\s*:|\s*\(|\s*$)/i.exec(text) ?? [];
  const name = sign && (/^:?(letter|number)\s/i.test(all) || /^\s*:/.test(text.slice(all.length))) && signFor(sign);
  return name ? name + text.slice(all.length) : text;
};
