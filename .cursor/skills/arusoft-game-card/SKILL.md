---
name: arusoft-game-card
description: >-
  Build or refresh ARU Soft website game cards as 800x800 dual-phone PNGs
  (home + gameplay over a blurred background). Use when adding a new game
  to arusoft-website, regenerating a things-imgs card, or when the user
  asks for Perfect Stack / Blur Reveal style game cards.
---

# ARU Soft dual-phone game cards

## Format (do not invent a new look)

- **Canvas**: square **800×800** PNG in `public/things-imgs/<slug>.png`
- **Composition**: two phones side by side
  - **Left** = home / menu / title screen
  - **Right** = in-game / gameplay screen
- **Background**: gameplay shot, heavily blurred, with a dark veil
- **Phones**: rounded corners, thin white frame, soft drop shadow
- Reference cards already on the site: `perfect-stack.png`, `blur-reveal.png`, `flag-scratcher.png`

Never use inset hero cards, collage grids, floating badges, or logo-only tiles for these game entries.

## Workflow

1. Capture (or export) two real screenshots from the game: home + gameplay.
   Prefer portrait phone frames (~390×844). If the shot is a wide browser
   capture or has black letterbox bars, crop first with the script.
2. Compose with the repo script (Pillow required: `pip install Pillow`):

```bash
python3 scripts/make_game_card.py \
  --home path/to/home.png \
  --play path/to/gameplay.png \
  --out public/things-imgs/<slug>.png
```

Crop helpers:

```bash
# Wide browser screenshot → portrait phone
python3 scripts/make_game_card.py --crop-phone wide.png phone.png --prefer-left

# Strip black letterbox bars only
python3 scripts/make_game_card.py --crop-phone raw.png phone.png --letterbox
```

3. **Show the PNG for approval** (open the file / Finder) before replacing
   production assets. Do not silently overwrite `public/things-imgs/`.
4. After approval:
   - Write/overwrite `public/things-imgs/<slug>.png`
   - Point `components/projects/projects.json` → `"image": "/things-imgs/<slug>.png"`
   - Prefer `.png` over `.jpg` for these cards
   - Update the sync table in `README.md` if it is a tracked game
5. Ship on a **feature branch + PR**. Never push straight to `main`.

## Preview staging

Use `tmp-card-previews/` for unapproved drafts (gitignored). Only copy into
`public/things-imgs/` after the user confirms.

## Checklist before PR

- [ ] Output is exactly 800×800
- [ ] Left = home, right = gameplay
- [ ] `projects.json` image path matches the new file
- [ ] Old unused extension (e.g. `.jpg`) removed if replaced
- [ ] User approved the preview
