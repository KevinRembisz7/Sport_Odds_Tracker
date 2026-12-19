// Lists today's games (Eastern time) from ESPN's free scoreboards, one per line, for the morning expert-picks search.
//   node scripts/today-games.js            → "NBA | Portland Trail Blazers @ Charlotte Hornets | 7:10 PM"
const LEAGUES = [['NFL', 'football/nfl'], ['NBA', 'basketball/nba'], ['NHL', 'hockey/nhl'], ['NCAAF', 'football/college-football', '&groups=80'],
  ['EPL', 'soccer/eng.1'], ['LaLiga', 'soccer/esp.1'], ['SerieA', 'soccer/ita.1'], ['Bundesliga', 'soccer/ger.1'], ['UCL', 'soccer/uefa.champions'], ['MLB', 'baseball/mlb']];
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date()).replace(/-/g, '');
(async () => {
  for (const [lg, path, q = ''] of LEAGUES) {
    try {
      const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/${path}/scoreboard?dates=${day}${q}`);
      const j = await r.json();
      for (const e of j.events || []) {
        if (e.status?.type?.state === 'post') continue;
        const t = new Date(e.date).toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' });
        console.log(`${lg} | ${e.name.replace(' at ', ' @ ')} | ${t} ET`);
      }
    } catch (err) { /* skip a league that doesn't answer */ }
  }
})();
