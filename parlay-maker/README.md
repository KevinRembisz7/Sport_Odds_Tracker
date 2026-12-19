# ⚡ Edge Lab

Daily +EV sports picks, **player props** and parlays. Every price is checked against the sharp no-vig line and backed by injuries, hit rates and matchup stats. A GitHub Action rebuilds the card every morning and publishes it to GitHub Pages.

## What's on the card
- **Game lines** (ML, spreads, totals): NFL, NBA, NHL, NCAAF, NCAAB, MLB, EPL, Champions League, Europa League, MMA, plus any live ATP/WTA tournament. La Liga, Serie A, Bundesliga, Ligue 1 and MLS also get player props (anytime goalscorer, shots on target, shots, assists) when the budget allows. Free lines via ESPN also cover the Conference League, the FA Cup and the EFL Cup. The fair price is Pinnacle's line with the vig removed (power de-vig).
- **Player props**: points, rebounds, assists, threes and PRA in basketball; passing, rushing and receiving yards plus receptions in football; shots, points and assists in hockey. The fair price is Pinnacle's no-vig line when Pinnacle offers the prop, otherwise the median no-vig line across 3+ books.
- **Hit rates**: each player's recent ESPN game log compared to tonight's line.
- **Vibe score**: ESPN's win model vs the market, injuries (whose absence opens up whose matchup), teammates out (who picks up the extra usage), form and a scoring projection.
- **Auto-built parlays**: Safe-ish, Value and Lotto, max one leg per game, no 🔴 fades. There's also a build-your-own tab.
- **⭐ Pick of the Day**: the single best bet. It needs a 1.5–12% edge and matchup backing, and is ranked by edge × √(win chance), boosted by vibe and hit rate.
- **🎯 Parlay of the Day**: the +EV parlay most likely to hit. Every leg is ≥50% to win on its own, with one leg per game.
- **📈 Track record**: both picks are saved to `data/history.js` and graded from the ESPN final box scores on the next morning's run. The record shows W-L, units (1u flat) and actual vs expected hit rate.
- **🪜 Alt props (ladders)**: rungs like 10+ PTS, 3+ AST and 7+ REB. Books post these Over-only, so each rung is priced from the player's main line (no-vig) through a fitted distribution: normal for points and yards, negative binomial for small counts. When 3+ books post the same rung, that's blended with their vig-adjusted median. Model-only rungs must be 10–85% to hit and need a 5% edge; blended rungs need 3%. Checked against 107 multi-book rungs, the model sits within ~3 points of the market and leans slightly conservative.
- **📰 News**: filter by sport with the chips (plus day, time, team and search). It has two views.
  - **📋 Lineups & injuries** (one card per game): confirmed soccer XIs once posted (about an hour before kickoff), otherwise projected starters from each team's last game (NBA, soccer), likely NHL goalies and the full injury report. When a projected starter is on the report as out or doubtful, a ⚠️ box flags it: teammates' props and the team total are where the books can lag.
  - **📰 Headlines**: ESPN stories for every sport on the card, with an 🚑 injury-only toggle.
  - **Cost and freshness**: all free. It updates every time the card refreshes, 7 times a day.
- **🚑 Injury plays** (News tab, the default view): for each starter who's out or questionable, the app checks which teammates pick up his role.
  - **With/without split**: each teammate's game log is split into games WITH and WITHOUT the starter. ✅ Good bet = he cleared this line in most games without him, and the price hasn't caught up. ❌ Bad bet = his numbers didn't rise, so take the Under.
  - **New injuries (no without-him games yet)**: ✅ when the backup already clears the line and now gets more volume. ⚠️ when the line already jumped above his average.
  - **QB out**: pass catchers lean Under.
  - **Questionable starters**: everything is capped at ⚠️ Risky, and their own Overs get 🚫 Avoid.
- **🧗 12-Day Ladder**: one bet a day paying about 2x (−125 to +110). It's a single, or 2 likely legs (60%+ each) stacked, ranked by chance to hit. Roll the winnings onto the next day; 12 straight wins finishes the ladder, and a loss sends you back to Day 1. The tab tracks the current day, the amount riding, attempts, ladders completed, best run, the W-L record and a day-by-day log. The starting amount ($10 by default) can be changed on the tab.
- **🔒 Every posted pick is tracked**: each Pick and Parlay of the Day the site ever posts goes on the record, and a posted pick is never changed. When a refresh finds a better one, it's added on top (Pick #2, #3…). The earlier ones stay on the Top Picks page under "Earlier picks today", with live results, and get graded too. The 🧗 ladder bet is one per day. The ↻ Live refresh re-prices lines but always shows the tracked picks.
- **🇨🇦 Canadian books (default)**: the daily card, Pick of the Day, parlays and ladder are priced at books licensed in Canada that are in the odds feed: FanDuel, DraftKings, BetMGM, Caesars, BetRivers, theScore Bet and Pinnacle. Switch to 🇺🇸 US or 🌍 all books in ⚙️ → Where I bet. That costs no credits, because every line carries the best Canadian and US price. PROLINE+, NorthStar, TonyBet, PowerPlay, Betway and others aren't in The Odds API,. Choose one under My sportsbook and it works like bet365 mode: fair odds, a target price, and you type in their price. The build script takes `--books ca|us|all` (or the `BOOKS_REGION` env var).
- **🚀 Boost Builder**: pick a game and your profit boost, and it builds the best same-game parlay under your book's rules (one game, 3–4 legs, a minimum total price such as +100, every leg −500 or longer, never spread + ML together). It ranks slips by true chance × boosted payout and shows three: 💎 best value, 🔒 most likely to hit, 🔥 bigger payout. Legs without a sportsbook price use Kalshi / fair odds minus a typical margin. Type your book's real SGP price for the exact boosted edge.
- **🔁 Swap a leg / 🎰 Lotto mode** (Boost Builder): tap 🔁 on a leg you don't like and the slip rebuilds without it. Presets: 🎯 Normal (+100, 3 legs), 🎰 Lotto (+1000, 4 legs), 💀 Moonshot (+2500, 5 legs). Players listed out are left out automatically.
- **⏰ Pre-game recheck**: open bets in 📒 My Bets (and a banner on Top Picks) flag any player on the injury report, from the card plus a live ESPN check for games in the next 12 hours, so you can fix the slip before kickoff.
- **⬆️ No unders / 🎯 Props only**: one-tap filters in the filter bar that apply across the whole site, including the Boost Builder.
- **✅ Sources agree**: every bet shows how many independent sources back it: 📈 books (a book pays more than fair), 🎰 Kalshi traders, 🧮 ESPN's model, 🔥 recent form, 🧠 matchup, 📣 experts. You can sort by it.
- **📣 Expert picks**: each morning (8:41 AM ET, plus a 12:47 PM sweep for late articles) the helper session searches the big betting sites (Covers, FTN, Action Network, VSiN, BettingPros, SportsLine, RotoWire, FanDuel Research…) for today's best bets and saves them to `data/experts.js` with a link to each source (`scripts/today-games.js` lists the games; `scripts/save-experts.js` checks and saves the picks). The site matches them to the board, so a bet several experts back shows 📣.
- **☀️ Morning brief** (Top Picks): today's expert-pick count, starters who are out (with the best injury play), and the latest injury headlines.
- **📒 My Bets**: log the slips you actually place: from the 🧾 slip, from any 🚀 Boost Builder slip, or typed in (for example from another chat). Legs picked from the board grade themselves from ESPN box scores in the browser (no credits). Typed-in legs get a ✅ / ❌ / ➖ from you. It handles profit boosts and bonus bets, shows profit, ROI and W-L overall and by source (📊 Edge Lab, 💬 other chat, 🧠 your own picks), and draws a running-profit chart. Bets are saved in your browser; Export / Import moves them to another device.
- **bet365 lines (MoviOdds)**: with a free MoviOdds key (GitHub secret `MOVIODDS_KEY`), every build and refresh pulls bet365's moneyline, spread and total (soccer: 3-way result) for NFL, NCAAF, NBA, NCAAB, NHL, MLB and the big soccer leagues. That's one request per sport, well inside the free 5,000 a month. bet365 counts as a book in both the Canadian and US regions, so it can win best price. In bet365 mode the site uses bet365's real price automatically (you can still type one in), and shows bet365's own number when its line differs from ours. Free keys only cover main lines; bet365 player props need a paid MoviOdds plan.
- **🔍 Line Shop**: every book side by side, bet365 included:
  - **🎯 Middles**: bet both sides at two different numbers and win both if the score lands in the gap. Half middles, where one side pushes, are included. Each one comes with its EV.
  - **📏 Better number at bet365**: the same side at a better number, and which price is worth more.
  - **⚖️ Arbs**: both sides priced under 100%.
  - **📈 bet365 moves today**: changes since bet365's first number of the day.
  - **💸 Price board**: every book per line, with the best one starred.
  - **How landing chances are estimated**: NFL margins use a normal curve with historical key-number bumps (3, 7, 10, 6, 4, 14), other spreads and football/basketball totals use a normal curve, and soccer and hockey totals use Poisson. All estimates, so check prices in the app.
- **📋 bet365 sheet**: The Odds API doesn't carry bet365, so the card ships fair odds for every line and prop. You type in bet365's price and the app computes your edge.

## Files
| File | What it does |
|---|---|
| `index.html` + `app.js` | The UI. Works on GitHub Pages or straight from disk. |
| `engine.js` | Shared odds math, ESPN analysis and the `buildCard` pipeline (runs in Node and the browser). |
| `scripts/build.js` | Daily build → `data/latest.js` |
| `data/latest.js` | Today's card (committed by the daily job) |
| `data/history.js` | Every Pick/Parlay of the Day and its graded result |
| `../.github/workflows/daily-card.yml` | Every morning at 8:23 AM ET: build, commit, deploy to Pages |

## Setup (one time)
1. **Add the key:** repo **Settings → Secrets and variables → Actions → New repository secret**, name `ODDS_API_KEY`.
2. **Turn on Pages:** **Settings → Pages → Source: GitHub Actions**.
3. Merge to `main`. GitHub only runs scheduled workflows from the default branch.
4. Optional: run it now from **Actions → Daily Edge Card → Run workflow**.
5. Optional: set a repo variable `DAILY_BUDGET` to fix the credits spent per day.
6. Optional: `API_FOOTBALL_KEY` (from api-football.com) adds soccer injury lists. **The free plan only covers seasons 2022–2024**, so it does nothing for the current season and switches itself off on the first plan error. It's only worth adding with a paid plan. Soccer hit rates (goals, assists, shots, shots on target) already come free from ESPN game logs.

## Credit budget (built to last the whole month)
| Step | What it does |
|---|---|
| **Free schedule check first** | The Odds API's `/events` endpoint costs **0 credits**, so each run checks which sports actually have games in the next 30h and only buys odds for those. |
| **Pace** | `(credits left − reserve) ÷ days left in the month`, re-calculated every run, so unused credits roll forward automatically. |
| **Weekday weighting** | Sun ×1.4 (NFL) · Sat ×1.4 (college football) · Thu ×1.0 · Fri ×0.9 · Mon/Wed ×0.8 · Tue ×0.7. It averages out to the pace. |
| **Reserve** | About 8% (max 40) is held back for your manual ↻ Live refreshes, so the daily build never takes the last credits. |
| **Props fit the budget** | If a game's full prop menu doesn't fit, it buys the most popular markets first (points, rebounds, assists…). |
| **Evening top-up for late games** | The first run after 5 PM ET buys props (2–3 credits per game, about half a day's pace in total) only for games tipping in the next 7 hours that have none yet. Latest tips go first, so 10 PM ET NBA and West Coast NHL games get covered. It runs once per day. |
| **Leftovers** | Any credits left after props go to lines for the next sports with games. |

| Cost | |
|---|---|
| Lines, per sport | ~3 credits (Pinnacle + 9 US books = one region) |
| Props, per game | ~2–5 credits |
| Live tracker | **0** (ESPN) |
| Grading | **0** (ESPN) |

**Free tier (500/mo):** about 13 credits a day. Weekdays get lines for 2 sports plus props for a game; NFL Sundays get more.

**$30/mo tier (20K):** everything, every day.

The ↻ Live refresh budget defaults to 8 credits; you can change it in ⚙️ Settings.

## Local
```bash
ODDS_API_KEY=xxx node scripts/build.js --budget 40   # spend 40 credits
node scripts/build.js --reanalyze                    # refresh ESPN analysis only (free)
open index.html
```
The in-app **↻ Live refresh** runs the same pipeline in your browser with your key, saved only in that browser.

Not betting advice. Edges are small, variance is huge, and books limit winners. 1-800-GAMBLER.
