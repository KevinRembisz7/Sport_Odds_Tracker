#!/usr/bin/env python3
"""Pull NBA player game logs with nba_api (stats.nba.com) into parlay-maker/data/nba_logs.json.

Fail-soft by design: if stats.nba.com is unreachable or anything errors, no file is written
and the script still exits 0, so the daily build just keeps using its ESPN data.
"""
import json, os, sys, time, datetime

OUT = os.path.join(os.path.dirname(__file__), '..', 'data', 'nba_logs.json')
TIMEOUT = 20      # seconds per request
RETRIES = 2       # extra attempts per request
BUDGET_S = 180    # total time we're willing to spend

def season_str(today):
    # NBA season starts in October: Oct 2026 -> "2026-27"
    y = today.year if today.month >= 10 else today.year - 1
    return f"{y}-{str(y + 1)[-2:]}"

def main():
    start = time.time()
    try:
        from nba_api.stats.endpoints import leaguegamelog
    except Exception as e:
        print(f"nba_api not available: {e}"); return 0
    season = season_str(datetime.date.today())
    df = None
    for attempt in range(RETRIES + 1):
        if time.time() - start > BUDGET_S: break
        try:
            # one call returns every player's game log for the season
            res = leaguegamelog.LeagueGameLog(season=season, player_or_team_abbreviation='P',
                                              season_type_all_star='Regular Season', timeout=TIMEOUT)
            df = res.get_data_frames()[0]
            break
        except Exception as e:
            print(f"attempt {attempt + 1} failed: {type(e).__name__}: {e}")
            time.sleep(3)
    if df is None or len(df) == 0:
        print("no NBA game logs fetched; ESPN data will be used as before"); return 0

    by = {}
    for _, r in df.iterrows():
        name = str(r.get('PLAYER_NAME', '')).strip()
        if not name: continue
        key = ''.join(ch for ch in name.lower() if ch.isalnum() or ch == ' ').strip()
        by.setdefault(key, []).append({
            'date': str(r.get('GAME_DATE', '')), 'min': float(r.get('MIN') or 0),
            'pts': int(r.get('PTS') or 0), 'reb': int(r.get('REB') or 0),
            'ast': int(r.get('AST') or 0), 'fg3m': int(r.get('FG3M') or 0),
        })
    for k in by: by[k].sort(key=lambda g: g['date'], reverse=True)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w') as f:
        json.dump({'season': season, 'players': by}, f)
    print(f"wrote {len(by)} players for {season} to {OUT}")
    return 0

if __name__ == '__main__':
    sys.exit(main())
