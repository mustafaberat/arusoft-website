# Welcome to my page

![screenshot of the home page](https://github.com/arusoft/personal-website-1/blob/master/public/img/output.PNG)

## Keeping game entries in sync

Each mobile game is listed in `components/projects/projects.json` (section `mobileDevelopment`) with a card image in `public/things-imgs/`. When a game's **logo, icon, mascot or screenshots change**, update its entry here and keep both sides in sync:

| Game | Entry (`title`) | Card image | Game repo (has `docs/DESIGN_SYNC.md`) |
| --- | --- | --- | --- |
| Flag Scratcher | "Flag Scratcher" | `public/things-imgs/flag-scratcher.png` | `mustafaberat/flag-scratcher` |
| Perfect Stack | "Perfect Stack" | `public/things-imgs/perfect-stack.png` | `mustafaberat/perfect-stack` |
| Blur Reveal | "Blur Reveal" | `public/things-imgs/blur-reveal.png` | `mustafaberat/blur-reveal` |

Card images are square (800x800), built from real app screenshots (home and gameplay screens of the game, over a blurred background); regenerate them in the same style. The `url` must be the live Google Play link once the game is published. Do the update on a feature branch and open a PR; never push straight to `main`.
