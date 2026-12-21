#!/usr/bin/env python3
"""The sidebar shelf headers' bar (Working, Open, Snoozed, Settled): a brown leather bar with a dark
rim and small scrolls at its four corners, as in a header bar Simon picked from a screenshot.

There is no such bar in 1.12, and no single texture for it in the later game either, so it is put
together from two of the game's own textures (fetched from wago.tools by FileDataID, as
tools/fetch-art-hud.py does, and cached in assets/raw/hud/casc, which is not in git):

- the leather: the Garrison landing page's header bar (garrlanding-headerbar, in
  Interface/Garrison/GarrLanding.BLP, FileDataID 982840), its grain kept and its colour laid on the
  rounded light-in-the-middle profile of the picked bar;
- the scrolls: the guild achievement banner's left filigree (ui-achievement-guild-filigree-left, in
  Interface/AchievementFrame/AchievementToast.BLP, FileDataID 4035524), made the picked bar's pale tan,
  shrunk and turned for each corner.

Run from the repo root:
    uv run --with pillow python -I tools/make-shelf-bar.py

Writes assets/sprites/made/shelf-bar.png at twice the CSS size (scale 2 in assets/manifest/made.json).
"""
import io
import struct
import sys
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CASC = ROOT / "assets" / "raw" / "hud" / "casc"
OUT = ROOT / "assets" / "sprites" / "made" / "shelf-bar.png"
UA = "Mozilla/5.0 (X11; Linux x86_64) asset-fetch/1.0"

W, H = 560, 44  # device pixels: 280 x 22 CSS
R = 7  # corner radius
RIM = 2  # dark rim
# the picked bar's colour from top to bottom (its middle column, 20 rows), light in the middle
PROFILE = ["383029", "22170c", "322215", "443122", "4a3420", "4b3522", "49301b", "45301b", "45301e",
           "452e1c", "432d1b", "3f2c1a", "3a2717", "352415", "322214", "2c1e10", "281a0e", "1d1610",
           "15120e", "0e0b09"]
CURL = (158, 141, 124)  # the picked bar's scrolls: pale tan, not gold


def fetch(fid):
    p = CASC / f"{fid}.blp"
    if not (p.exists() and p.stat().st_size):
        p.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(f"https://wago.tools/api/casc/{fid}", headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            p.write_bytes(r.read())
        time.sleep(0.4)
    b = p.read_bytes()
    if b[:4] == b"BLP2" and b[8] == 3:
        w, h = struct.unpack_from("<II", b, 12)
        off = struct.unpack_from("<16I", b, 20)[0]
        return Image.frombytes("RGBA", (w, h), b[off:off + w * h * 4], "raw", "BGRA")
    return Image.open(io.BytesIO(b)).convert("RGBA")


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def profile(y, n):
    t = y * (len(PROFILE) - 1) / (n - 1)
    i = min(int(t), len(PROFILE) - 2)
    f = t - i
    a, b = rgb(PROFILE[i]), rgb(PROFILE[i + 1])
    return tuple(a[k] + (b[k] - a[k]) * f for k in range(3))


def main():
    leather = fetch(982840).crop((886, 1, 886 + 772, 1 + 57)).crop((40, 9, 732, 48))
    grain = leather.convert("L").resize((W, H), Image.LANCZOS)
    gpx = grain.load()
    mean = sum(grain.tobytes()) / (W * H)

    ih = H - 2 * RIM
    fill = Image.new("RGB", (W, H))
    fpx = fill.load()
    for y in range(H):
        base = profile(min(max(y - RIM, 0), ih - 1), ih)
        for x in range(W):
            g = 1 + 0.55 * (gpx[x, y] / mean - 1)
            # the ends darken into the rim, as the picked bar's do
            e = min(x, W - 1 - x)
            d = 0.9 * (0.55 + 0.45 * min(1, e / 22))
            fpx[x, y] = tuple(max(0, min(255, round(c * g * d))) for c in base)

    bar = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    outer = Image.new("L", (W, H), 0)
    ImageDraw.Draw(outer).rounded_rectangle((0, 0, W - 1, H - 1), R, fill=255)
    inner = Image.new("L", (W, H), 0)
    ImageDraw.Draw(inner).rounded_rectangle((RIM, RIM, W - 1 - RIM, H - 1 - RIM), R - RIM, fill=255)
    bar.paste((10, 6, 3, 255), (0, 0), outer)
    bar.paste(fill, (0, 0), inner)
    # a faint bronze edge just inside the dark rim
    ring = ImageChops.subtract(inner, inner.filter(ImageFilter.MinFilter(3)))
    bar.paste((78, 58, 40, 255), (0, 0), ring.point(lambda v: v * 0.5))

    curl = fetch(4035524).crop((110, 883, 160, 936))
    a = curl.getchannel("A")
    lum = curl.convert("L")
    alpha = ImageChops.multiply(a, lum.point(lambda v: min(255, v * 1.6)))
    alpha = alpha.filter(ImageFilter.MaxFilter(3))  # the scrolls' strokes thickened, to read when shrunk
    tan = Image.new("RGBA", curl.size, CURL + (255,))
    tan.putalpha(alpha)
    tan = tan.crop(tan.getbbox())
    ch = 21
    tan = tan.resize((round(tan.width * ch / tan.height), ch), Image.LANCZOS)
    m = 3
    bar.alpha_composite(tan, (m, m - 1))
    bar.alpha_composite(ImageOps.flip(tan), (m, H - ch - m + 1))
    bar.alpha_composite(ImageOps.mirror(tan), (W - tan.width - m, m - 1))
    bar.alpha_composite(ImageOps.flip(ImageOps.mirror(tan)), (W - tan.width - m, H - ch - m + 1))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    bar.save(OUT, optimize=True)
    print(f"{OUT.relative_to(ROOT)} {W}x{H}, scrolls {tan.width}x{ch}")


if __name__ == "__main__":
    sys.exit(main())
