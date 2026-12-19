// Checks a JSON list of expert picks and writes data/experts.js for the site (📣 in the "sources agree" chips).
//   node scripts/save-experts.js /path/picks.json
// Input: [{ "sport": "NBA", "game": "Blazers @ Hornets", "player": "LaMelo Ball" (or null for team bets),
//           "team": null (or "Charlotte Hornets" for ML / spread), "market": "points", "side": "over"|"under"|null,
//           "line": 24.5 (or null), "pick": "LaMelo Ball over 24.5 points", "source": "FTN", "url": "https://..." }]
const fs = require('fs'), path = require('path');
const src = process.argv[2];
if (!src) { console.error('usage: node scripts/save-experts.js picks.json'); process.exit(1); }
let raw = JSON.parse(fs.readFileSync(src, 'utf8'));
if (!Array.isArray(raw)) raw = raw.picks || [];
const str = (v, n) => (v == null || v === '') ? null : String(v).replace(/[<>]/g, '').trim().slice(0, n);
const seen = new Set(), picks = [];
for (const p of raw) {
  const pick = str(p.pick, 140), source = str(p.source, 40), url = str(p.url, 400);
  if (!pick || !source || !url || !/^https:\/\//.test(url)) continue;
  const line = p.line == null || p.line === '' || isNaN(+p.line) ? null : +p.line;
  const side = /^(over|under|yes|no)$/i.test(p.side || '') ? String(p.side).toLowerCase() : null;
  const o = { sport: str(p.sport, 12), game: str(p.game, 80), player: str(p.player, 60), team: str(p.team, 60), market: str(p.market, 40), side, line, pick, source, url };
  const k = [o.player || o.team, o.market, o.side, o.line, o.source].join('|').toLowerCase();
  if (seen.has(k)) continue; seen.add(k); picks.push(o);
  if (picks.length >= 80) break;
}
const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
const out = path.join(__dirname, '..', 'data', 'experts.js');
fs.writeFileSync(out, 'window.EDGE_EXPERTS = ' + JSON.stringify({ date, generatedAt: new Date().toISOString(), picks }) + ';\n');
console.log(`saved ${picks.length} expert picks from ${new Set(picks.map(p => p.source)).size} sources → data/experts.js`);
