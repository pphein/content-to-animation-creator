// Football clubs: names, colors and other spellings. The badges that are drawn from them are
// our own: one shield for all, in the colors of the club, with its short name. They are not the
// crests of the clubs, which are trademarks. People can add a real one as their own picture.

// name, short name, main color, second color, how the shirt looks, other names
const club = (name, short, main, second, kit = 'plain', also = '') => ({ name, short, main, second, kit, also: also.split(' ').filter(Boolean) });
const [RED, BLUE, SKY, CLARET, WHITE, BLACK] = ['#D9202E', '#1C4FB4', '#7DBDEB', '#7B1E3C', '#FFFFFF', '#1B1B20'];

// The Premier League in 2026-27, then the clubs that played there the season before.
export const ENGLISH_CLUBS = {
  arsenal: club('Arsenal', 'ARS', RED, WHITE, 'sleeves', 'gunners'),
  astonvilla: club('Aston Villa', 'AVL', CLARET, SKY, 'sleeves', 'villa'),
  bournemouth: club('Bournemouth', 'BOU', RED, BLACK, 'stripes'),
  brentford: club('Brentford', 'BRE', RED, WHITE, 'stripes'),
  brighton: club('Brighton', 'BHA', '#1F5FBF', WHITE, 'stripes', 'brightonhovealbion brightonandhovealbion'),
  chelsea: club('Chelsea', 'CHE', BLUE, WHITE),
  coventry: club('Coventry City', 'COV', '#6DBBEA', '#17305C', 'plain', 'coventrycity'),
  crystalpalace: club('Crystal Palace', 'CRY', BLUE, RED, 'stripes', 'palace'),
  everton: club('Everton', 'EVE', '#1E4FA8', WHITE),
  fulham: club('Fulham', 'FUL', WHITE, BLACK),
  hull: club('Hull City', 'HUL', '#F39A1E', BLACK, 'stripes', 'hullcity'),
  ipswich: club('Ipswich Town', 'IPS', '#2557B5', WHITE, 'sleeves', 'ipswichtown'),
  leeds: club('Leeds United', 'LEE', WHITE, '#1D428A', 'plain', 'leedsunited'),
  liverpool: club('Liverpool', 'LIV', '#C8102E', WHITE),
  mancity: club('Man City', 'MCI', '#73B7E6', WHITE, 'plain', 'manchestercity'),
  manunited: club('Man United', 'MUN', '#D81E2C', BLACK, 'plain', 'manchesterunited manutd manu'),
  newcastle: club('Newcastle', 'NEW', BLACK, WHITE, 'stripes', 'newcastleunited'),
  nottinghamforest: club('Nottingham Forest', 'NFO', '#D4192B', WHITE, 'plain', 'nottmforest nottsforest'),
  sunderland: club('Sunderland', 'SUN', '#DE2230', WHITE, 'stripes'),
  tottenham: club('Tottenham', 'TOT', WHITE, '#16204A', 'plain', 'spurs tottenhamhotspur'),
  burnley: club('Burnley', 'BUR', '#70193D', '#8FC6EA', 'sleeves'),
  westham: club('West Ham', 'WHU', '#7A263A', '#5FB4E5', 'sleeves', 'westhamunited'),
  wolverhampton: club('Wolves', 'WOL', '#F5AE1E', BLACK, 'plain', 'wolves wolverhamptonwanderers'),
};
export const EUROPEAN_CLUBS = {
  realmadrid: club('Real Madrid', 'RMA', WHITE, '#C9A227'),
  barcelona: club('Barcelona', 'BAR', '#17479E', '#A5123F', 'stripes', 'barca fcbarcelona'),
  atletico: club('Atlético Madrid', 'ATM', '#CE2430', WHITE, 'stripes', 'atleticomadrid atleti'),
  bayern: club('Bayern Munich', 'BAY', '#DC1435', WHITE, 'plain', 'bayernmunich bayernmunchen fcbayern'),
  dortmund: club('Dortmund', 'BVB', '#FBE122', BLACK, 'plain', 'borussiadortmund bvb'),
  leverkusen: club('Leverkusen', 'LEV', '#D51F26', BLACK, 'halves', 'bayerleverkusen'),
  psg: club('Paris', 'PSG', '#14285A', '#D42A3C', 'band', 'parissaintgermain parissg'),
  intermilan: club('Inter', 'INT', '#1658A8', BLACK, 'stripes', 'inter internazionale'),
  acmilan: club('AC Milan', 'MIL', '#C9182B', BLACK, 'stripes', 'milan'),
  juventus: club('Juventus', 'JUV', WHITE, BLACK, 'stripes', 'juve'),
  napoli: club('Napoli', 'NAP', '#2A9BDB', WHITE),
  asroma: club('Roma', 'ROM', '#8E1F2F', '#F0BC42', 'plain', 'roma'),
  ajaxamsterdam: club('Ajax', 'AJA', WHITE, '#D2122E', 'band', 'ajax'),
  psv: club('PSV', 'PSV', '#E3232E', WHITE, 'stripes', 'psveindhoven'),
  benfica: club('Benfica', 'BEN', '#E0202B', WHITE),
  fcporto: club('Porto', 'POR', '#1E62B8', WHITE, 'stripes', 'porto'),
  sportingcp: club('Sporting', 'SCP', '#0E8050', WHITE, 'hoops', 'sporting sportinglisbon'),
  celtic: club('Celtic', 'CEL', '#17914F', WHITE, 'hoops'),
  galatasaray: club('Galatasaray', 'GAL', '#A3192E', '#FBB52B', 'halves'),
  fenerbahce: club('Fenerbahçe', 'FEN', '#F8D92B', '#17306B', 'stripes'),
};
export const CLUBS = { ...ENGLISH_CLUBS, ...EUROPEAN_CLUBS };

// Other spellings, for motionFor: { villa: 'astonvilla' }.
export const CLUB_NAMES = Object.fromEntries(Object.entries(CLUBS).flatMap(([id, c]) => c.also.map((name) => [name, id])));
const letters = (text) => text.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
const KNOWN = new Map(Object.entries(CLUBS).flatMap(([id, c]) => [id, c.name, c.short, ...c.also].map((name) => [letters(name), id])));

// The id for "Man Utd", "ARS" or ":arsenal: Arsenal FC", or null.
export function clubFor(text = '') {
  const said = letters(text.replace(/^:([a-z0-9-]+):\s*/, (_, icon) => (KNOWN.has(letters(icon)) && /:\s*$/.test(text) ? icon : '')));
  return KNOWN.get(said) ?? KNOWN.get(said.replace(/^fc|a?fc$/g, '')) ?? null;
}

// A picture of the user can be the badge of a team, by its name: "arsenal", "man-utd-logo" or
// "yangon-united-badge". Returns the club id or the letters of the other team, or null.
export function badgeFor(picture) {
  const base = picture.replace(/-\d+$/, '');
  const team = base.replace(/^(badge|logo|crest)-|-(badge|logo|crest)$/g, '');
  return clubFor(team) ?? (team !== base ? letters(team) || null : null);
}
export const teamKey = (team) => team.id ?? letters(team.name ?? '');

const OTHER = ['#1F6FD1', '#C8323C', '#1E8E5A', '#7A45B8', '#D9771A', '#0F8A98'];
// Any team: "Yangon United" gets its own colors, always the same, and the letters YU.
export function teamFor(text) {
  const id = clubFor(text);
  if (id) return { id, ...CLUBS[id] };
  const name = text.replace(/:[a-z0-9-]+:\s*/g, '').replace(/\*\*|==/g, '').trim();
  const parts = name.split(/\s+/).filter(Boolean);
  const first = (word, n) => [...new Intl.Segmenter('my', { granularity: 'grapheme' }).segment(word)].slice(0, n).map((s) => s.segment).join('');
  const short = parts.length > 1 ? parts.slice(0, 3).map((w) => first(w, 1)).join('') : first(name, /[\u1000-\u109f]/.test(name) ? 1 : 3);
  const n = [...name.toLowerCase()].reduce((sum, ch) => (sum * 31 + ch.codePointAt(0)) % 9973, 7);
  return { id: null, name, short: short.toUpperCase() || '?', main: OTHER[n % OTHER.length], second: WHITE, kit: 'plain' };
}

const DIGITS = (s) => s.replace(/[\u1040-\u1049]/g, (d) => d.charCodeAt(0) - 0x1040);
// "Arsenal 2 - 1 Chelsea", "Arsenal vs Chelsea" or "Arsenal - Chelsea", or null.
export function pairOf(text) {
  const said = DIGITS(text).trim();
  const played = /^(.+?)\s+(\d{1,2})\s*[-–−:]\s*(\d{1,2})\s+(.+)$/.exec(said);
  if (played) return { teams: [played[1].trim(), played[4].trim()], score: [+played[2], +played[3]] };
  const next = /^(.+?)\s+(?:vs?\.?|[-–−])\s+(.+)$/i.exec(said);
  return next ? { teams: [next[1].trim(), next[2].trim()] } : null;
}
