# Welcome to my page

![screenshot of the home page](https://github.com/arusoft/personal-website-1/blob/master/public/img/output.PNG)

## Keeping game entries in sync

Each mobile game is listed in `components/projects/projects.json` (section `mobileDevelopment`) with a card image in `public/things-imgs/`. When a game's **logo, icon, mascot or screenshots change**, update its entry here and keep both sides in sync:

| Game | Entry (`title`) | Card image | Game repo (has `docs/DESIGN_SYNC.md`) |
| --- | --- | --- | --- |
| Flag Scratcher | "Flag Scratcher" | `public/things-imgs/flag-scratcher.png` | `mustafaberat/flag-scratcher` |
| Perfect Stack | "Perfect Stack" | `public/things-imgs/perfect-stack.png` | `mustafaberat/perfect-stack` |
| Blur Reveal | "Blur Reveal" | `public/things-imgs/blur-reveal.png` | `mustafaberat/blur-reveal` |

Card images are square (800×800) dual-phone PNGs: left = home/menu, right = gameplay, over a blurred gameplay background. Build or refresh them with:

```bash
python3 scripts/make_game_card.py --home home.png --play gameplay.png --out public/things-imgs/<slug>.png
```

Agent workflow lives in `.cursor/skills/arusoft-game-card/SKILL.md` — show a preview for approval before overwriting `public/things-imgs/`. Until a game is published its entry has `"comingSoon": true` and the Play link sits in `playUrl` (no link is rendered, the card shows "Yakında"). When the game is live on Google Play, rename `playUrl` to `url` and remove `comingSoon` / `comingSoonLabel`.

Privacy pages (linked from each app's Settings) are `/privacy/flagscratcher`, `/privacy/perfectstack` and `/privacy/blurreveal`, defined in `data/privacies.js`. Update them if a game's data collection changes. Do the update on a feature branch and open a PR; never push straight to `main`.
