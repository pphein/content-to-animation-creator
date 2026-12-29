// The blocks for football: a match, a league table, a line-up and the next matches. This file
// reads them and render-football.js draws them.
import { clubFor, pairOf } from './football-clubs.js';
import { plain } from './markup.js';

export const FOOTBALL_BLOCKS = ['match', 'league', 'lineup', 'fixtures'];
// What can follow a player in a match, in brackets.
export const MATCH_EVENTS = { goal: 'goal', penalty: 'goal', pen: 'goal', 'own goal': 'own', og: 'own', yellow: 'yellow', 'yellow card': 'yellow', red: 'red', 'red card': 'red', sub: 'sub', substitution: 'sub', miss: 'miss', missed: 'miss', var: 'var' };
// The columns of a table when none are written, by how many numbers there are.
const COLUMNS = { 1: 'Pts', 2: 'P Pts', 3: 'P GD Pts', 4: 'W D L Pts', 5: 'P W D L Pts', 6: 'P W D L GD Pts' };

const digits = (s) => s.replace(/[\u1040-\u1049]/g, (d) => d.charCodeAt(0) - 0x1040);
const PAIR = /^((?::[a-z][a-z0-9-]*:\s*)?[^:：]*?)\s*[:：]\s*(.*)$/i;
// "title: text" for one of these names, or null.
const setting = (row, names) => { const m = PAIR.exec(row); const name = m?.[1].toLowerCase(); return names.includes(name) ? [name, m[2]] : null; };

export function footballVisual(type, rows, clean) {
  const warnings = [];
  const found = {};
  const items = [];
  const take = (row, names) => { const s = setting(row, names); if (s && s[1]) found[s[0]] = clean(s[1]); return !!s; };
  const done = (visual) => {
    if (!rows.length) warnings.push(`This ${type} block is empty. See Football in the format guide.`);
    return [{ type, ...visual, warnings }];
  };

  if (type === 'match') {
    for (const row of rows) {
      if (take(row, ['title', 'time', 'place', 'note'])) continue;
      const point = /^[-*+•](?:\s+(.*))?$/.exec(row);
      if (!point) {
        const pair = pairOf(row);
        if (pair && !found.teams) Object.assign(found, { teams: pair.teams.map(clean), score: pair.score });
        else warnings.push(found.teams ? `"${row}" needs a - in front, such as - 23' ${plain(found.teams[0])}: Name` : `Write the two teams first, such as Arsenal 2 - 1 Chelsea`);
        continue;
      }
      if (!point[1]) continue; // still being written
      // "23' Arsenal: Name (penalty)"
      const m = /^([\d\u1040-\u1049]{1,3}(?:\s*\+\s*[\d\u1040-\u1049]{1,2})?)\s*['’′]?\s+(.+?)\s*[:：]\s*(.*?)(?:\s*\(([a-z ]+)\))?$/i.exec(point[1]);
      const side = m && found.teams ? found.teams.findIndex((team) => same(team, m[2])) : -1;
      if (!m || side < 0) { warnings.push(`Could not read "${point[1]}". Write the minute, the team and the player, such as - 23' ${plain(found.teams?.[0] ?? 'Arsenal')}: Name (penalty)`); continue; }
      const kind = m[4] ? MATCH_EVENTS[m[4].toLowerCase()] : 'goal';
      if (!kind) warnings.push(`Unknown event "${m[4]}". Choose from: goal, penalty, own goal, miss, yellow, red, sub, var.`);
      if (!m[3]) continue;
      items.push({ minute: `${digits(m[1]).replace(/\s/g, '')}'`, side, label: clean(m[3]), kind: kind ?? 'goal', ...(/^pen/i.test(m[4] ?? '') && { penalty: true }) });
    }
    if (rows.length && !found.teams && !warnings.length) warnings.push('Write the two teams, such as Arsenal 2 - 1 Chelsea');
    if (items.length > 8) warnings.push('More than 8 events will look small.');
    // The score goes up with the goals, when all of them are there.
    if (found.score) {
      const goals = [0, 0];
      const steps = items.map((x) => { if (x.kind === 'goal') goals[x.side]++; if (x.kind === 'own') goals[1 - x.side]++; return [...goals]; });
      if (goals.join() === found.score.join() && items.length) found.steps = steps;
    }
    return done({ ...found, items });
  }

  if (type === 'league') {
    const wanted = {};
    let columns;
    for (const row of rows) {
      if (take(row, ['title', 'note'])) continue;
      const s = setting(row, ['top', 'bottom', 'columns']);
      if (s) {
        if (s[0] === 'columns') columns = s[1].split(/[\s,|]+/).filter(Boolean).map(clean);
        else if (/^\d{1,2}$/.test(digits(s[1]))) wanted[s[0]] = +digits(s[1]);
        else if (s[1]) warnings.push(`Write how many teams, such as ${s[0]}: ${s[0] === 'top' ? 4 : 3}`);
        continue;
      }
      const m = PAIR.exec(row.replace(/^(?:[-*+•]|[\d\u1040-\u1049]{1,2}[.)။])\s+/, ''));
      const values = m?.[2].trim().split(/[\s,|]+/).filter(Boolean) ?? [];
      if (!m?.[1] || !values.length) { if (!m?.[1] || m[2]) warnings.push(`"${row}" needs a team, a colon and numbers, such as Arsenal: 20 14 4 2 46`); continue; }
      items.push({ label: clean(m[1]), values });
    }
    const most = Math.max(0, ...items.map((i) => i.values.length));
    const names = columns ?? (COLUMNS[most] ?? COLUMNS[6]).split(' ');
    for (const i of items) if (i.values.length !== names.length) warnings.push(`"${plain(i.label)}" has ${i.values.length} numbers for ${names.length} columns: ${names.join(', ')}`);
    if (names.length > 6) warnings.push('More than 6 columns will look small.');
    if (items.length > 20) warnings.push('At most 20 teams fit. The others are left out.');
    return done({ ...found, ...wanted, columns: names, items: items.slice(0, 20) });
  }

  if (type === 'lineup') {
    let shape;
    for (const row of rows) {
      if (take(row, ['team', 'coach', 'title', 'note'])) continue;
      const s = setting(row, ['formation']);
      if (s) {
        const numbers = digits(s[1]).split(/[-–−\s]+/).filter(Boolean).map(Number);
        if (numbers.length >= 2 && numbers.length <= 5 && numbers.every((n) => n >= 1 && n <= 6)) shape = numbers;
        else if (s[1]) warnings.push('Write a formation such as formation: 4-3-3');
        continue;
      }
      const players = row.replace(/^[-*+•]\s+/, '').split(/\s*[,၊]\s*/).filter(Boolean).map((text) => {
        const m = /^([\d\u1040-\u1049]{1,2})(?:[.)]?\s+(.+))?$/.exec(text);
        return m ? { number: digits(m[1]), label: clean(m[2] ?? '') } : { number: '', label: clean(text) };
      });
      if (players.length > 6) warnings.push('At most 6 players fit in one line. The others are left out.');
      if (players.length) items.push({ players: players.slice(0, 6) });
    }
    if (!items.length && shape) {
      let n = 1;
      for (const count of [1, ...shape]) items.push({ players: Array.from({ length: count }, () => ({ number: String(n++), label: '' })) });
    }
    const all = items.reduce((sum, i) => sum + i.players.length, 0);
    if (rows.length && !items.length && !warnings.length) warnings.push('Write the goalkeeper on the first line, then one line for each row of players, such as 2 Aung, 4 Min, 5 Zaw, 3 Tun');
    if (items.length > 1 && all > 11) warnings.push(`A team has 11 players. There are ${all}.`);
    if (items.length > 6) warnings.push('At most 6 rows of players fit.');
    if (shape && items.length > 1 && items.slice(1).map((i) => i.players.length).join('-') !== shape.join('-')) warnings.push(`The players stand ${items.slice(1).map((i) => i.players.length).join('-')}, not ${shape.join('-')}.`);
    return done({ ...found, items: items.slice(0, 6) });
  }

  // fixtures: "Arsenal - Chelsea: Sat 19:30" or "Arsenal 2 - 1 Chelsea: FT"
  for (const row of rows) {
    if (take(row, ['title', 'note'])) continue;
    const text = row.replace(/^[-*+•]\s+/, '');
    const result = pairOf(text);
    const m = /^(.+?)\s*[:：]\s+(.*)$/.exec(text);
    const pair = (m && pairOf(m[1])) ?? result;
    if (!pair) { warnings.push(`Could not read "${row}". Write two teams and a time, such as Arsenal - Chelsea: Sat 19:30`); continue; }
    items.push({ teams: pair.teams.map(clean), ...(pair.score && { score: pair.score }), value: m && pairOf(m[1]) ? clean(m[2]) : '' });
  }
  if (items.length > 8) warnings.push('More than 8 matches will look small.');
  return done({ ...found, items });
}
const same = (a, b) => { const [x, y] = [plain(a), plain(b)].map((s) => s.trim().toLowerCase()); return x === y || (!!clubFor(a) && clubFor(a) === clubFor(b)); };

const SAID = { goal: 'goal', own: 'own goal', yellow: 'yellow card', red: 'red card', sub: 'change', miss: 'missed', var: 'VAR' };
// What is read when there is no script: one text for each step.
export function footballTexts(v) {
  if (v.type === 'match') return v.items.map((i) => `${i.minute.replace("'", '')}၊ ${i.label}${i.kind === 'goal' ? '' : `၊ ${SAID[i.kind]}`}`);
  if (v.type === 'league') return v.items.map((i) => `${i.label}၊ ${i.values.at(-1)}`);
  if (v.type === 'lineup') return v.items.map((i) => i.players.map((p) => p.label || p.number).filter(Boolean).join('၊ '));
  return v.items.map((i) => [i.score ? `${i.teams[0]} ${i.score[0]}, ${i.teams[1]} ${i.score[1]}` : i.teams.join('၊ '), i.value].filter(Boolean).join('၊ '));
}
// Said before the first step.
export const footballFirst = (v) => (v.type === 'match' && v.teams ? [v.title, v.score ? `${v.teams[0]} ${v.score[0]}, ${v.teams[1]} ${v.score[1]}` : v.teams.join('၊ '), !v.items.length && v.time].filter(Boolean) : [v.title ?? v.team].filter(Boolean));
