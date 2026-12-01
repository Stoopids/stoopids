# Copy this league

The live site does not change when you follow these steps in a new repo. Edit only `league.config.js`. Do not commit secrets.

1. Copy the repo and publish it as your own GitHub project.
2. Open `league.config.js`. Set the league name, season dates, owners (name, team name, emoji), sport, and ESPN feed URLs. Manager count is `owners.length`. Copy text such as "All Stoops" uses that count minus one (`site.copy`).
3. Point `site.pages_url`, `site.draft_url`, `site.urls`, and `shared_bets.url` at your own Pages site and data stores. `site.passcode_env` is only the environment variable name. Set that variable in the host that builds the site. Never commit the value.
4. Start from blank data: copy `data.template.json` over `data.json`. It has no owners' bets, records, or history. Run `python3 refresh.py` when your sheet and feeds are ready. That writes `data.js` for the page.
5. On GitHub, turn on Pages for the branch you publish (Settings, Pages, deploy from that branch, root folder). Open `site.pages_url` when the action finishes.
