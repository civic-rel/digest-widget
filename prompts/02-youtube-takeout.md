# Find sources in your YouTube history (one-time)

1. takeout.google.com > deselect all > "YouTube and YouTube Music" > History only > format JSON > export.
2. Unzip. Run: `python3 scripts/youtube_channels.py "Takeout/YouTube and YouTube Music/history/watch-history.json"`
3. Paste the printed list into Claude with this prompt:

> Here are channels from my YouTube watch history, with views and last-watched dates. My niche is: <your niche from config/sources.yml>.
> Keep only channels that fit the niche. Rank by views and recency. For each, tell me if it also has a newsletter or RSS feed. Output YAML for the `youtube:` list in config/sources.yml. Do not add anything until I approve it.

Your history is personal: `watch-history.json` and `youtube-channels.csv` are gitignored. Never commit them.
