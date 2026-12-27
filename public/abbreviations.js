// Built-in pronunciations for the Burmese voices. Entries in the user's own
// list always win. { word, say, exact } - exact ones only match as written,
// because "acid" or "rest" in small letters are ordinary words.

const LETTERS = {
  A: 'အေ', B: 'ဘီ', C: 'စီ', D: 'ဒီ', E: 'အီး', F: 'အက်ဖ်', G: 'ဂျီ', H: 'အိတ်ချ်', I: 'အိုင်', J: 'ဂျေ', K: 'ကေ', L: 'အယ်လ်', M: 'အမ်',
  N: 'အန်', O: 'အို', P: 'ဖီ', Q: 'ကျူ', R: 'အာ', S: 'အက်စ်', T: 'ထီ', U: 'ယူ', V: 'ဗီ', W: 'ဒဗလျူ', X: 'အိတ်စ်', Y: 'ဝိုင်', Z: 'ဇက်',
};
export const spell = (word) => [...word.toUpperCase()].map((l) => LETTERS[l] ?? l).join(' ');

const SPELLED = {
  Web: 'HTML CSS JS TS XML URL URI HTTP HTTPS DOM SEO CDN UI UX PHP SSR CSR SPA PWA CMS',
  Network: 'IP TCP UDP DNS DHCP SSH SSL TLS FTP SFTP VPN NAT ISP LB QUIC IOT',
  'Data': 'DB SQL RDBMS CSV PDF UTF TTL LRU LFU WAL AOF RDB ETL ORM KV',
  Software: 'API SDK IDE CLI CI CD PR QA OOP TDD DDD MVC OS VM AWS GCP K8S SLA MVP',
  Hardware: 'CPU GPU SSD HDD USB PC KB MB GB TB',
  Security: 'JWT OTP MFA CSRF XSS DDOS RSA AES MD PIN',
  'AI': 'AI ML LLM NLP GPT',
};

const SAID_AS_WORDS = {
  ACID: 'အက်ဆစ်', JSON: 'ဂျေဆွန်', REST: 'ရက်စ်', RAM: 'ရမ်', ROM: 'ရွမ်', CRUD: 'ခရက်ဒ်', CORS: 'ကော်စ်', YAML: 'ယမ်မယ်', SOLID: 'ဆောလစ်',
  DRY: 'ဒရိုင်', KISS: 'ကစ်စ်', LIFO: 'လိုင်ဖို', FIFO: 'ဖိုင်ဖို', BASE: 'ဘေ့စ်', CAP: 'ကက်ပ်', LAN: 'လန်', WAN: 'ဝမ်', BIOS: 'ဘိုင်အိုစ်',
  AJAX: 'အေဂျက်စ်', ASCII: 'အက်စကီး', RAID: 'ရိတ်ဒ်', SaaS: 'ဆားစ်', PaaS: 'ပါးစ်', NoSQL: 'နိုး အက်စ် ကျူ အယ်လ်', MySQL: 'မိုင် အက်စ် ကျူ အယ်လ်',
  PostgreSQL: 'ပို့စ်ဂရက်စ်', OAuth: 'အိုအော့သ်', gRPC: 'ဂျီ အာ ဖီ စီ', GraphQL: 'ဂရပ်ဖ် ကျူ အယ်လ်',
};

export const GROUPS = {
  ...Object.fromEntries(Object.entries(SPELLED).map(([g, list]) => [g, list.split(' ').map((word) => ({ word, say: spell(word) }))])),
  'Said as words': Object.entries(SAID_AS_WORDS).map(([word, say]) => ({ word, say, exact: true })),
};
export const ABBREVIATIONS = Object.values(GROUPS).flat();

// Capital words that are ordinary words or commands, not abbreviations.
const NOT_ABBREVIATIONS = new Set(('A I AM AN AND ARE AS AT BE BY DO FOR FROM GO HAS IF IN IS IT NO NOT OF OFF ON OR OUT SO THE TO UP US VS WE YES YOU ALL ANY NEW OLD END '
  + 'GET POST PUT PATCH DELETE HEAD SELECT INSERT UPDATE INTO VALUES SET WHERE JOIN LEFT RIGHT INNER OUTER GROUP ORDER LIMIT TABLE CREATE DROP ALTER INDEX VIEW '
  + 'PRIMARY KEY NULL INT CHAR CHECK BEGIN COMMIT TRUE FALSE TODO NOTE ERROR FAILED OK WARN INFO DEBUG FATAL SYN ACK FIN EX STOP START OPEN CLOSE READ WRITE').split(' '));

// Abbreviations in the text that neither list knows.
export function unlisted(text, words) {
  const known = new Set([...words, ...ABBREVIATIONS].map((w) => w.word.toUpperCase()));
  const found = [...text.matchAll(/(?<![A-Za-z0-9_-])[A-Z]{2,6}(?![A-Za-z_-])/g)].map((m) => m[0]);
  return [...new Set(found)].filter((w) => !known.has(w) && !NOT_ABBREVIATIONS.has(w));
}
