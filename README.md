# digest-widget

A custom morning newsfeed for your iPhone Home Screen, built with Claude.
Every morning a scheduled Claude task reads the newsletters you already get plus a few public pages,
picks the top stories for **your niche**, and a Home Screen widget shows them.

> Requires: a Claude account, the Claude app on iPhone (iOS 26.4+), and the Gmail connector enabled in Claude.
> This repo is a recipe: you paste the prompts into your own Claude. Nothing here touches your inbox on its own.

## Step 0: define your niche (do this first)

A digest is only useful if it is narrow. Before anything else, write 1 to 3 sentences:
what is this feed *for*? (Example: "US policy and gov-tech: procurement, defense tech, federal AI.")
Put it in `config/sources.yml` under `niche:`. Everything the digest picks is scored against it.
Start with a handful of sources. Phase 4 learns from what you tap and suggests more.

## Setup (MVP, ~15 minutes)

1. Copy `config/sources.example.yml` to `config/sources.yml` and fill it in. It is gitignored: your list stays private.
2. Run `prompts/01-discover-sources.md` in Gemini (or any assistant) to find publications worth adding. Optional. Also optional: `prompts/02-youtube-takeout.md` finds sources in your YouTube history.
3. In Claude, create a scheduled task from `prompts/03-daily-digest-task.md` (suggested: 5:30 am daily).
4. Add the widget: ask Claude to build it from `widget/` (see `widget/README.md`).

## What it will and will not do

- Reads only senders you allowlist, only the last 24 hours, and never changes your mail.
- Links to the original article. It does not bypass paywalls: paywalled items are flagged, not circumvented.
- Summaries are short and in Claude's own words; the publisher's text is not republished.

## Roadmap (one tagged release per phase)

| Tag | Phase |
|---|---|
| v1-mvp | Daily top-3 digest in the widget |
| v2-planner | Tell it your weekly reading hours; it plans a playlist |
| v3-timely | Tunes to what you are working on; first-run asks 1 to 3 niche questions; opt-in prompts appear on the widget after 14 days |
| v4-interests | Learns your interests from what you tap and suggests new sources |
| v5-garden | Each day's digest becomes a note in a private digital garden (audit log) |

## License

MIT
