/* League settings. The page and refresh.py both read this file. Do not put secret values here. */
window.LEAGUE = {
  "_readme": "Edit me. Dates are YYYY-MM-DD (US Eastern game day, as ESPN buckets them). After editing, run: python3 refresh.py",
  "league_name": "NCAA Stoopids Pool",
  "app_name": "STOOPIDS",
  "season_label": "2026-27",
  "espn_season_year": 2027,
  "season_start": "2026-10-30",
  "season_end": "2027-04-12",
  "sheet_csv_url": "https://docs.google.com/spreadsheets/d/1LQKN3YAJdT3FoKDm7D21_0r7rmGVRhMyxdsBl__wC90/export?format=csv&gid=207957535",
  "owners": [
    {
      "name": "Dirty Draymond",
      "team_name": "Dirty Draymond's Poole Party",
      "emoji": "🍆🥊",
      "sheet_header_match": "DRAYMOND"
    },
    {
      "name": "Stock",
      "team_name": "Stock Rising",
      "emoji": "📈",
      "sheet_header_match": "STOCK RISING"
    },
    {
      "name": "Kurmoji",
      "team_name": "Kurmoji",
      "emoji": "🦠",
      "sheet_header_match": "KURMOJI"
    },
    {
      "name": "Kentut",
      "team_name": "Kentut",
      "emoji": "💨",
      "sheet_header_match": "KENTUT"
    },
    {
      "name": "Murf",
      "team_name": "Cockchalkrock",
      "emoji": "🪨",
      "sheet_header_match": "MURFCOCK"
    },
    {
      "name": "Paul",
      "team_name": "PAUL",
      "emoji": "💩",
      "sheet_header_match": "POO PARTY"
    },
    {
      "name": "Nasty",
      "team_name": "Peacock",
      "emoji": "🦚",
      "sheet_header_match": "PEACOCK"
    },
    {
      "name": "En Fuego",
      "team_name": "En Fuego",
      "emoji": "🔥",
      "sheet_header_match": "EN FUEGO"
    }
  ],
  "points": {
    "win": 1,
    "conf_reg": 4,
    "conf_tourn": 4,
    "ncaa_entry": 5,
    "playin_win": 1,
    "upset": 4,
    "ncaa_win": 2,
    "final4": 3,
    "champ": 4,
    "missed_dance": -1
  },
  "rules": {
    "upset_games": [
      "ncaa"
    ],
    "upset_games_help": "Which games can earn the +4 upset bonus. Default ['ncaa'] (the sheet says 'beats a higher seed in the NCAA tournament'). Add 'conf' (conference tournaments) and/or 'reg' (regular season) to widen it.",
    "tournament_upset_basis": "seed",
    "tournament_upset_basis_help": "NCAA tournament games: 'seed' (pool rule) = the lower-seeded team (higher seed number) beating a better seed is an upset; equal seeds = no upset. If seeds are missing it falls back to the Vegas underdog. 'vegas' = use the betting underdog for tournament games too.",
    "upset_basis": "vegas",
    "upset_basis_help": "'vegas' = winner was the betting underdog (ESPN/DraftKings closing line, stored per game). If a line is missing, falls back to NCAA seed (winner has a worse seed number) and is flagged. 'seed' = always use seeds.",
    "upset_first_four": false,
    "equal_seed_no_upset": true,
    "first_four_loser_penalty": false,
    "dropped_keep_points": true,
    "count_non_d1_wins": true,
    "field_locked_min_teams": 64
  },
  "redraft": {
    "date": "2027-01-20",
    "_help": "On this date each owner drops 2 and adds 2. Dropped teams stop earning for the old owner on this date (wins ON the date don't count). Added teams start earning on this date (wins before it don't count). Fill in 'drop' and 'add' with team names as they appear in the sheet / ESPN.",
    "moves": {
      "Dirty Draymond": {
        "drop": [],
        "add": []
      },
      "Stock": {
        "drop": [],
        "add": []
      },
      "Kurmoji": {
        "drop": [],
        "add": []
      },
      "Kentut": {
        "drop": [],
        "add": []
      },
      "Murf": {
        "drop": [],
        "add": []
      },
      "Paul": {
        "drop": [],
        "add": []
      },
      "Nasty": {
        "drop": [],
        "add": []
      },
      "En Fuego": {
        "drop": [],
        "add": []
      }
    }
  },
  "team_aliases": {
    "_help": "Sheet name (any case) -> ESPN team id. Only needed when the automatic name match fails.",
    "UCONN": "41",
    "ST. JOHN'S": "2599",
    "ST. MARY'S": "2608",
    "MIAMI": "2390",
    "MIAMI FL": "2390",
    "UNC": "153",
    "TENN ST.": "2634",
    "MCNEESE ST.": "2377",
    "GRAMBLING ST.": "2755",
    "BOISE ST.": "68",
    "UTAH ST": "328",
    "NC STATE": "152",
    "UNC WILMINGTON": "350"
  },
  "shared_bets": {
    "enabled": true,
    "kind": "textdb",
    "url": "https://textdb.dev/api/data/stoopids-ledger-df75dacf7b4d9c834621a36e",
    "_help": "Shared side-bets ledger for the hosted (static) site. Anonymous free JSON store (textdb.dev): anyone with this URL can read AND edit it - friends-pool grade, no auth, no secrets. refresh.py snapshots it to bets_shared_backup.json every run. kind: textdb (POST text/plain) | jsonblob (PUT json) | npoint (POST json). Optional: write_method, write_content_type. Set enabled=false to turn the shared ledger off (site falls back to read-only)."
  },
  "games_view": {
    "recent_days": 14,
    "upcoming_days": "season_end"
  },
  "refresh": {
    "live_interval_minutes": 10,
    "lookahead_days": 10,
    "near_days": [
      2,
      10
    ],
    "far_refresh_hours": 24,
    "far_max_fetch_per_run": 200,
    "fetch_workers": 6,
    "upcoming_line_ttl_minutes": 15,
    "odds_provider_preference": [
      "DraftKings",
      "ESPN BET"
    ]
  },
  "manager_count": 8,
  "espn": {
    "site": "https://site.api.espn.com/apis/site/v2/sports/",
    "site_root": "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball",
    "v2": "https://site.api.espn.com/apis/v2/sports/basketball/mens-college-basketball",
    "core": "https://sports.core.api.espn.com/v2/sports/basketball/leagues/mens-college-basketball",
    "ncaa_relay": "https://ncaa-api.henrygd.me",
    "sport": "basketball/mens-college-basketball",
    "box_page": "https://www.espn.com/mens-college-basketball/boxscore/_/gameId/",
    "team_page": "https://www.espn.com/mens-college-basketball/team/_/id/"
  },
  "display": {
    "Dirty Draymond": {
      "team": "Dirty Draymond",
      "person": "Mark"
    },
    "Stock": {
      "team": "Stock Rising",
      "person": "Jake"
    },
    "Kurmoji": {
      "team": "Kurmoji",
      "person": "Kurt"
    },
    "Kentut": {
      "team": "Kentut",
      "person": "Ken"
    },
    "Murf": {
      "team": "Cockchalkrock",
      "person": "Murf"
    },
    "Paul": {
      "team": "Party Paul",
      "person": "Paul"
    },
    "Nasty": {
      "team": "Nasty Peacock",
      "person": "Jim"
    },
    "En Fuego": {
      "team": "En Fuego",
      "person": "Scotty"
    }
  },
  "site": {
    "title": "STOOPIDS · NCAA Fantasy",
    "app_html": "STOOP<span>IDS</span>",
    "presents": "Stoopids presents",
    "hero_label": "The STOOPIDS crew. Tap to enlarge the photo.",
    "share_label": "Share STOOPIDS (view-only link to the whole site)",
    "pages_url": "https://stoopids.github.io/stoopids/",
    "draft_url": "https://stoopids.github.io/stoopids/draft2/",
    "repo_url": "https://github.com/Stoopids/stoopids",
    "logo": "assets/hero-wide.jpg?v=4",
    "logo_mobile": "assets/hero-mobile.jpg?v=4",
    "icon": "icon.svg",
    "colors": {
      "accent": "#FFD23F",
      "pill": "#FFD400"
    },
    "copy": {
      "manager": "Stoop",
      "managers": "Stoops",
      "all_managers": "All Stoops"
    },
    "passcode_env": "STOOPIDS_COMMISH_PASS",
    "commissioner": "Paul",
    "data_files": {
      "data_js": "data.js",
      "data_json": "data.json",
      "bets": "bets.json",
      "archive": "archive.js",
      "template": "data.template.json"
    },
    "urls": {
      "requests": "https://textdb.dev/api/data/stoopids-requests-2627-9eaa4f66",
      "commish": "https://textdb.dev/api/data/stoopids-commish-2627-9eaa4f66"
    }
  }
};
