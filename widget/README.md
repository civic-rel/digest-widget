# Widget (v1-mvp)

Files: `widget.js` (the picture), `widget.json` (name, link hosts, update schedule), `look.json` (design brief), `task.example.txt` (what the daily task does).

Needs the newest Claude app on iPhone (iOS 26.4+).

How to use: in Claude, ask it to "build this Home Screen widget from the files in widget/". It publishes one private artifact and a scheduled task that writes `data.json` each morning. Replace the sender list in `task.example.txt` with your own from `config/sources.yml`. Do not commit your own `task.txt` or `data.json`.

Limits worth knowing:
- A widget can link to 8 websites at most (`hosts` in widget.json). Stories from other sites show without a link. The later newspaper-style page removes this limit.
- No sound and no video in a widget.
