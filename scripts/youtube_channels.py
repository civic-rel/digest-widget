"""Rank the channels in your own YouTube watch history (Google Takeout, JSON).
Usage: python3 scripts/youtube_channels.py path/to/watch-history.json [min_views] [keyword-regex]
Writes youtube-channels.csv (gitignored) and prints the matches. Nothing leaves your computer."""
import collections, csv, json, re, sys

path = sys.argv[1]
min_views = int(sys.argv[2]) if len(sys.argv) > 2 else 2
niche = re.compile(sys.argv[3] if len(sys.argv) > 3 else r"polic|institute|center|council|defen[cs]e|security|congress|senate|gov|federal|national|army|navy|air force|foreign|affairs|tech|venture|cyber|space", re.I)

views, last, chan = collections.Counter(), {}, {}
for item in json.load(open(path)):
    for sub in item.get("subtitles") or []:
        n = sub["name"]; views[n] += 1
        last[n] = max(last.get(n, ""), item["time"][:10])
        chan[n] = sub.get("url", "").rsplit("/", 1)[-1]

rows = [(n, k, last[n], chan[n]) for n, k in views.most_common() if k >= min_views]
with open("youtube-channels.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["channel", "views", "last_watched", "channel_id"]); w.writerows(rows)
for n, k, d, c in rows:
    if niche.search(n): print(k, d, n, c)
