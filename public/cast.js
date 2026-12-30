// Who speaks in ```dialogue blocks: their drawing, name and voice. The same
// character keeps the same look and voice in every scene of a script.
import { plain } from './markup.js';
import { MOTION_GROUPS, doerAt, motionFor, designOf } from './motion.js';

// Drawings that can speak: [woman's voice, pitch in Hz, speed in %].
const F = true;
const M = false;
export const SPEAKERS = {
  man: [M, 14, 0], woman: [F, 14, 0],
  boy: [M, 42, 6], girl: [F, 34, 4], mother: [F, -14, 0], father: [M, -14, 0], grandma: [F, -30, -12], grandpa: [M, -26, -14], baby: [F, 64, 0],
  student: [M, 28, 4], teacher: [F, 14, -4], boss: [M, -20, 0], developer: [M, 14, 0], doctor: [M, -14, -4], chef: [M, 20, 4], farmer: [M, -14, -8],
  police: [M, -20, 4], hacker: [M, -32, -6], hero: [M, 14, 6], villain: [M, -36, -10], king: [M, -28, -8], queen: [F, -20, -6],
  robot: [M, 34, -8], ghost: [F, -36, -16], cat: [F, 52, 6], dog: [M, 54, 8],
  bunny: [F, 46, 2], bear: [M, -24, -10], duck: [F, 60, 4], elephant: [M, -34, -12], lion: [M, -30, -6], monkey: [M, 48, 8],
  pig: [M, 34, 0], cow: [F, -24, -10], frog: [M, 62, 2], owl: [F, -32, -12],
  nurse: [F, 18, 0], firefighter: [M, -16, 6], builder: [M, -22, 0], scientist: [M, 24, 6], astronaut: [M, 14, -4], artist: [F, 22, -4], singer: [F, 26, 4], shopkeeper: [M, 16, 6],
  monk: [M, -18, -14], princess: [F, 32, 0], fairy: [F, 50, 6], wizard: [M, -30, -14], pirate: [M, -34, 0], clown: [M, 40, 10], alien: [M, 58, -6],
  tiger: [M, -32, -4], panda: [M, 26, -12], fox: [F, 24, 6], mouse: [F, 68, 10], sheep: [F, 36, -6], horse: [M, -20, 4], chicken: [F, 54, 12], penguin: [M, 44, 4], turtle: [M, -26, -20],
  giraffe: [F, 14, -10], crocodile: [M, -36, -8], squirrel: [F, 62, 12],
  judge: [M, -34, -12], lawyer: [M, -12, 2], pilot: [M, -18, -2], reporter: [F, 20, 8], dentist: [F, 16, -2], mechanic: [M, -24, 2], waiter: [M, 22, 4], soldier: [M, -28, 4], driver: [M, -14, 4],
  courier: [M, 26, 8], athlete: [M, 18, 6], coach: [M, -22, 8], tailor: [F, -16, -6], barber: [M, 20, 2], photographer: [F, 24, 2], detective: [M, -30, -8], electrician: [M, 16, 0], plumber: [M, -26, 2],
  gardener: [F, 18, -6], fisherman: [M, -24, -10], accountant: [M, 14, -6], operator: [F, 28, 2], patient: [M, 14, -14], tourist: [F, 26, 6], sailor: [M, -18, 4], boxer: [M, -32, 2], miner: [M, -28, -2], dancer: [F, 34, -2],
  bride: [F, 30, -4], groom: [M, 18, -2],
  footballer: [M, 24, 10], goalkeeper: [M, -10, 6], referee: [M, -26, 10], footballmanager: [M, -34, 4], footballfan: [M, 44, 12], commentator: [M, 12, 14],
  devopsengineer: [M, 22, 4], sreengineer: [F, 16, 2], platformengineer: [M, -16, 0], sysadmin: [M, -28, -4],
};

// What a feeling does to the face.
export const FEELINGS = {
  calm: 'smile', happy: 'laugh', sad: 'sad', angry: 'angry', surprised: 'surprised', laughing: 'laugh', crying: 'cry', thinking: 'think',
  confused: 'confused', scared: 'scared', sleeping: 'sleep', romance: 'smile',
};
const feelingFor = (word) => {
  const name = word.trim().toLowerCase();
  if (Object.hasOwn(FEELINGS, name)) return name;
  const other = motionFor(name);
  return MOTION_GROUPS.Feelings.includes(other) ? other : undefined;
};

// What someone does while they talk, as in "using phone". Null ends it.
const STOP = /^(stop|stops|stopped|standing|stand|nothing|none)$/i;
const deedFor = (words) => (STOP.test(words) ? null : motionFor(`man ${designOf(words)[0]}`)?.split(' ')[1]);
// Reads "(happy, using phone)": a feeling, an action, or both.
function manner(text = '') {
  const out = { wrong: [] };
  for (const part of text.split(/[,;၊+&]|\s+and\s+/).map((w) => w.trim()).filter(Boolean)) {
    const feeling = feelingFor(part);
    if (feeling) { out.feeling = feeling; continue; }
    const deed = deedFor(part);
    if (deed === undefined) out.wrong.push(part);
    else out.deed = deed;
  }
  return out;
}

const PEOPLE = { man: 'man', woman: 'woman', lady: 'woman', person: 'man', guy: 'man', gentleman: 'man' };
const kindFor = (word) => {
  const name = word.toLowerCase();
  if (Object.hasOwn(PEOPLE, name)) return PEOPLE[name];
  const other = motionFor(name);
  return Object.hasOwn(SPEAKERS, other) ? other : undefined;
};

// Two voices closer than this sound like the same person. The narrator is at 0.
const APART = 12;
function add(cast, kind, name) {
  const [female, base, rate] = SPEAKERS[kind];
  const used = [0, ...cast.filter((s) => s.female === female).map((s) => s.pitch)];
  const free = (p) => Math.abs(p) <= 76 && used.every((u) => Math.abs(u - p) >= APART);
  const steps = Array.from({ length: 40 }, (_, i) => base + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 4);
  const speaker = { kind, name, female, pitch: steps.find(free) ?? base, rate, twin: cast.filter((s) => s.kind === kind).length };
  cast.push(speaker);
  return speaker;
}

// "boy Aung", "boy" or "Aung". New characters are added to `cast`.
function find(cast, head) {
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  const known = cast.find((s) => same(s.name, head));
  if (known) return known;
  const said = head.split(/\s+/);
  // A name of two or three words, as in "platform engineer Aung".
  const long = doerAt(said);
  const kind = long.length > 1 || said[0].toLowerCase() === 'sre' ? long.who : kindFor(said[0]);
  const name = said.slice(long.length > 1 ? long.length : 1).join(' ');
  if (!kind) return add(cast, cast.filter((s) => s.kind === 'man' || s.kind === 'woman').length % 2 ? 'woman' : 'man', head);
  return cast.find((s) => s.kind === kind && (!name || same(s.name, name))) ?? add(cast, kind, name || head);
}

const LINE = /^(?:[-*•]\s+)?([^:：]+?)\s*(?:[(（]([^)）]*)[)）])?\s*[:：]\s*(.*)$/;

// Each line is "character name (feeling, action): words". Without words the
// character is there but silent. `clean` tidies the words. An action goes on until
// that character gets another one. `deeds` says from which line: { who, deed, step },
// where step -1 is from the start.
export function dialogueVisual(lines, cast, clean) {
  const warnings = [];
  const here = [];
  const said = [];
  const deeds = [];
  for (const line of lines.map((l) => l.trim()).filter(Boolean)) {
    const m = line.match(LINE);
    const head = m && plain(m[1]).trim();
    if (!head) { warnings.push(`Write each line as "boy Aung: words". This one has no speaker: "${line.slice(0, 40)}"`); continue; }
    // "girl-v2 Su" is in the 2D design, and "girl-v3 Su" in the anime one, and -v4 in the comic one. They stay in it.
    const m2 = /^(.*?[^\s-])[\s-]+(v[234])(?=\s|$)(.*)$/i.exec(head);
    const speaker = find(cast, m2 ? (m2[1] + m2[3]).trim() : head);
    if (m2) speaker.design = m2[2].toLowerCase();
    const who = here.includes(speaker) ? here.indexOf(speaker) : here.push(speaker) - 1;
    const { feeling = 'calm', deed, wrong } = manner(m[2]);
    for (const word of wrong) warnings.push(`No feeling or action is called "${word}". Feelings: ${Object.keys(FEELINGS).join(', ')}. For actions, see Actions in the format guide.`);
    const text = clean(m[3]);
    if (deed !== undefined) deeds.push({ who, deed, step: text || said.length ? said.length : -1 });
    if (!text) continue;
    if (text.length > 160) warnings.push(`This line is long for a speech bubble. Split it in two: "${text.slice(0, 30)}…"`);
    said.push({ who, text, feeling });
  }
  if (!said.length && !warnings.length) warnings.push('Write who speaks and what they say, such as "boy Aung: Hello!".');
  if (here.length > 4) warnings.push('More than 4 characters in one dialogue will look small.');
  if (said.length > 8) warnings.push('More than 8 lines in one scene feels slow. Start a new scene.');
  for (const d of deeds) d.step = Math.min(d.step, said.length - 1); // written after the last words
  return [{ type: 'dialogue', cast: here.map((s) => ({ ...s })), said, ...(deeds.length && { deeds }), warnings }];
}
