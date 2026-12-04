#!/usr/bin/env python3
"""Compose an ARU Soft dual-phone game card (800x800 PNG).

Layout matches Perfect Stack / Blur Reveal / Flag Scratcher:
  - left phone  = home / menu screenshot
  - right phone = gameplay screenshot
  - background  = blurred gameplay shot + dark veil
  - white rounded frames + soft drop shadows

Requires: Pillow
  pip install Pillow

Examples:
  python3 scripts/make_game_card.py \\
    --home path/to/home.png \\
    --play path/to/gameplay.png \\
    --out public/things-imgs/my-game.png

  # Crop a wide browser screenshot to a phone frame first:
  python3 scripts/make_game_card.py --crop-phone shot-wide.png shot-phone.png --prefer-left
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageOps

DEFAULT_SIZE = 800
PHONE_RATIO = 390 / 844  # ~iPhone logical


def crop_letterbox(path: Path, dest: Path | None = None) -> Image.Image:
    """Strip black letterbox bars from a centered phone recording/screenshot."""
    raw = Image.open(path).convert("RGB")
    w, h = raw.size
    px = raw.load()
    mid = h // 2
    xs = [x for x in range(w) if px[x, mid] != (0, 0, 0)]
    if not xs:
        if dest:
            raw.save(dest)
        return raw

    def row_black(y: int) -> bool:
        return all(px[x, y] == (0, 0, 0) for x in range(xs[0], xs[-1] + 1, 4))

    top = 0
    while top < h and row_black(top):
        top += 1
    bot = h - 1
    while bot > top and row_black(bot):
        bot -= 1
    phone = raw.crop((xs[0], top, xs[-1] + 1, bot + 1))
    if dest:
        phone.save(dest)
    return phone


def phone_from_wide(
    path: Path,
    dest: Path | None = None,
    *,
    prefer_left: bool = True,
    width: int = 390,
    height: int = 844,
) -> Image.Image:
    """Crop a wide (desktop/browser) screenshot into a portrait phone frame."""
    im = Image.open(path).convert("RGB")
    w, h = im.size
    pw = int(h * PHONE_RATIO)
    if pw > w:
        pw = w
        ph = int(w / PHONE_RATIO)
        top = (h - ph) // 2
        crop = im.crop((0, top, w, top + ph))
    else:
        left = 0 if prefer_left else (w - pw) // 2
        crop = im.crop((left, 0, left + pw, h))
    crop = crop.resize((width, height), Image.LANCZOS)
    if dest:
        crop.save(dest)
    return crop


def rounded(im: Image.Image, radius: int) -> Image.Image:
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, im.width - 1, im.height - 1], radius, fill=255
    )
    out = im.convert("RGBA")
    out.putalpha(mask)
    return out


def make_card(
    home: Image.Image,
    play: Image.Image,
    out_path: Path,
    *,
    size: int = DEFAULT_SIZE,
) -> Path:
    """Write the dual-phone 800x800 card. Left=home, right=play."""
    bg = ImageOps.fit(play.convert("RGB"), (size, size), Image.LANCZOS)
    bg = bg.filter(ImageFilter.GaussianBlur(42)).convert("RGBA")
    bg = Image.alpha_composite(bg, Image.new("RGBA", (size, size), (0, 0, 0, 70)))

    ph = int(size * 0.72)
    pw = int(ph * home.width / home.height)
    gap = int(size * 0.04)
    x0 = (size - (pw * 2 + gap)) // 2
    y0 = (size - ph) // 2

    canvas = bg
    for i, shot in enumerate([home, play]):
        x = x0 + i * (pw + gap)
        phone = rounded(shot.resize((pw, ph), Image.LANCZOS), int(pw * 0.12))
        pad = 8
        frame = Image.new("RGBA", (pw + pad * 2, ph + pad * 2), (0, 0, 0, 0))
        ImageDraw.Draw(frame).rounded_rectangle(
            [0, 0, frame.width - 1, frame.height - 1],
            int(pw * 0.12) + pad,
            fill=(255, 255, 255, 240),
        )
        frame.alpha_composite(phone, (pad, pad))

        shadow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle(
            [
                x - pad - 4,
                y0 - pad + 10,
                x - pad + frame.width + 4,
                y0 - pad + frame.height + 14,
            ],
            int(pw * 0.12) + pad,
            fill=(0, 0, 0, 120),
        )
        canvas = Image.alpha_composite(
            canvas, shadow.filter(ImageFilter.GaussianBlur(18))
        )
        canvas.alpha_composite(frame, (x - pad, y0 - pad))

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out_path, format="PNG")
    return out_path


def _load(path: Path) -> Image.Image:
    return Image.open(path).convert("RGB")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Compose an ARU Soft dual-phone game card (800x800)."
    )
    sub = parser.add_subparsers(dest="cmd")

    # Default compose mode (also works without subcommand via --home/--play)
    parser.add_argument("--home", type=Path, help="Home / menu screenshot")
    parser.add_argument("--play", type=Path, help="Gameplay screenshot")
    parser.add_argument(
        "--out",
        type=Path,
        help="Output PNG path (e.g. public/things-imgs/my-game.png)",
    )
    parser.add_argument("--size", type=int, default=DEFAULT_SIZE)

    crop = sub.add_parser(
        "crop-phone", help="Crop a wide screenshot into a portrait phone frame"
    )
    crop.add_argument("src", type=Path)
    crop.add_argument("dest", type=Path)
    crop.add_argument(
        "--prefer-left",
        action="store_true",
        help="Keep the left side of a wide shot (default: center)",
    )
    crop.add_argument("--letterbox", action="store_true", help="Strip black bars only")

    # Flat alias: --crop-phone SRC DEST (matches docstring example)
    parser.add_argument(
        "--crop-phone",
        nargs=2,
        metavar=("SRC", "DEST"),
        help="Crop SRC to DEST as a phone frame, then exit",
    )
    parser.add_argument(
        "--prefer-left",
        action="store_true",
        help="With --crop-phone: keep the left side",
    )
    parser.add_argument(
        "--letterbox",
        action="store_true",
        help="With --crop-phone: strip black bars only",
    )

    args = parser.parse_args(argv)

    if args.cmd == "crop-phone":
        if args.letterbox:
            crop_letterbox(args.src, args.dest)
        else:
            phone_from_wide(args.src, args.dest, prefer_left=args.prefer_left)
        print(args.dest)
        return 0

    if args.crop_phone:
        src, dest = map(Path, args.crop_phone)
        if args.letterbox:
            crop_letterbox(src, dest)
        else:
            phone_from_wide(src, dest, prefer_left=args.prefer_left)
        print(dest)
        return 0

    if not (args.home and args.play and args.out):
        parser.error("--home, --play and --out are required to compose a card")

    out = make_card(_load(args.home), _load(args.play), args.out, size=args.size)
    im = Image.open(out)
    print(f"wrote {out} {im.size[0]}x{im.size[1]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
