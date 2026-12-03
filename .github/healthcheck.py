#!/usr/bin/env python3
"""Live health check for STOOPIDS. Uses the built-in gh token in Actions. No new secrets."""
import datetime, json, os, re, subprocess, sys, urllib.error, urllib.request
from zoneinfo import ZoneInfo

PAGE = "https://stoopids.github.io/stoopids/index.html"
TITLE = "STOOPIDS"
DATA_PATHS = ["data.js", "data.json"]
REFRESH_WORKFLOW = "refresh.yml"
MAX_AGE_H = 3
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
ET = ZoneInfo("America/New_York")
REPO = os.environ.get("GITHUB_REPOSITORY") or "Stoopids/stoopids"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Cache-Control": "no-cache", "Origin": "https://stoopids.github.io"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def gh(*args):
    return subprocess.check_output(["gh", *args], text=True)


def in_season(today):
    # Same window as league.config.js. The refresh cron runs every hour, all night, while this season is on.
    raw = open("league.config.js", encoding="utf-8").read()
    start = datetime.date.fromisoformat(re.search(r'"season_start":\s*"(\d{4}-\d{2}-\d{2})"', raw).group(1))
    end = datetime.date.fromisoformat(re.search(r'"season_end":\s*"(\d{4}-\d{2}-\d{2})"', raw).group(1))
    return start <= today <= end


def commit_age_hours(path):
    raw = gh("api", "repos/%s/commits?path=%s&per_page=1" % (REPO, path))
    commits = json.loads(raw)
    if not commits:
        return None
    stamp = commits[0]["commit"]["committer"]["date"]
    when = datetime.datetime.fromisoformat(stamp.replace("Z", "+00:00"))
    return (datetime.datetime.now(datetime.timezone.utc) - when).total_seconds() / 3600.0


def checks():
    bad = []
    status, body = fetch(PAGE)
    text = body.decode("utf-8", "replace")
    if status != 200:
        bad.append("Pages returned HTTP %s for %s" % (status, PAGE))
    elif "<title>%s" % TITLE not in text:
        bad.append("Pages loaded but the title is not %s" % TITLE)
    else:
        print("page ok", status)

    today = datetime.datetime.now(ET).date()
    if in_season(today):
        ages = []
        for path in DATA_PATHS:
            age = commit_age_hours(path)
            if age is None:
                bad.append("no commit found for %s" % path)
            else:
                ages.append((path, age))
        if ages:
            path, age = min(ages, key=lambda x: x[1])
            print("freshest %s %.2fh" % (path, age))
            if age >= MAX_AGE_H:
                bad.append("%s was last committed %.1f hours ago (limit %d during the season)" % (path, age, MAX_AGE_H))
    else:
        print("freshness skipped, out of season", today)

    day = datetime.datetime.now(ET).strftime("%Y%m%d")
    feeds = [
        ("NCAA scoreboard", "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?dates=%s&groups=50&limit=400" % day),
        ("NFL scoreboard", "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard"),
    ]
    for label, url in feeds:
        try:
            st, raw = fetch(url)
        except Exception as e:
            bad.append("%s request failed: %s" % (label, e))
            continue
        if st != 200:
            bad.append("%s returned HTTP %s" % (label, st))
            continue
        try:
            events = json.loads(raw).get("events")
        except Exception:
            bad.append("%s was not JSON" % label)
            continue
        if not isinstance(events, list):
            bad.append("%s JSON has no events list" % label)
            continue
        print("%s ok events=%d" % (label, len(events)))

    runs = json.loads(gh("run", "list", "--repo", REPO, "--workflow", REFRESH_WORKFLOW, "--limit", "15", "--json", "status,conclusion,createdAt,event,databaseId"))
    done = [r for r in runs if r.get("status") == "completed"]
    if not done:
        bad.append("no completed %s run" % REFRESH_WORKFLOW)
    elif done[0].get("conclusion") != "success":
        bad.append("latest %s run concluded %s (%s)" % (REFRESH_WORKFLOW, done[0].get("conclusion"), done[0].get("createdAt")))
    else:
        print("refresh ok", done[0].get("createdAt"), done[0].get("event"))
    return bad


def issue_numbers():
    items = json.loads(gh("issue", "list", "--repo", REPO, "--state", "open", "--limit", "50", "--json", "number,title"))
    return [it["number"] for it in items if it.get("title") == "Health check failed"]


def main():
    bad = checks()
    in_actions = os.environ.get("GITHUB_ACTIONS") == "true"
    if not bad:
        print("health check passed")
        if in_actions:
            for n in issue_numbers():
                subprocess.check_call(["gh", "issue", "close", str(n), "--repo", REPO, "--comment", "Health check passed."])
        return 0
    msg = "Health check failed:\n" + "\n".join("- " + b for b in bad)
    print(msg)
    if in_actions:
        nums = issue_numbers()
        if nums:
            subprocess.check_call(["gh", "issue", "comment", str(nums[0]), "--repo", REPO, "--body", msg])
        else:
            subprocess.check_call(["gh", "issue", "create", "--repo", REPO, "--title", "Health check failed", "--body", msg])
    return 1


if __name__ == "__main__":
    sys.exit(main())
