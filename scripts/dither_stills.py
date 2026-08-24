#!/usr/bin/env python3
"""Coarse newspaper halftone (A24-style) + ASCII print from Imagine stills."""

from __future__ import annotations

import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

ROOT = Path("/workspace")
RAW = ROOT / "public" / "raw-stills"
OUT = ROOT / "public" / "stills"
TEX = ROOT / "public" / "textures"
VID = ROOT / "public" / "video"

INK = (12, 12, 12)
PAPER = (255, 255, 255)

BAYER8 = (
    np.array(
        [
            [0, 32, 8, 40, 2, 34, 10, 42],
            [48, 16, 56, 24, 50, 18, 58, 26],
            [12, 44, 4, 36, 14, 46, 6, 38],
            [60, 28, 52, 20, 62, 30, 54, 22],
            [3, 35, 11, 43, 1, 33, 9, 41],
            [51, 19, 59, 27, 49, 17, 57, 25],
            [15, 47, 7, 39, 13, 45, 5, 37],
            [63, 31, 55, 23, 61, 29, 53, 21],
        ],
        dtype=np.float32,
    )
    / 64.0
)

STILLS: dict[str, tuple[str, float, tuple[int, int]]] = {
    "hero": ("dc454783-7622-4057-bde2-8c5b44ce525c.jpg", 0.0, (1920, 1080)),
    "xbox": ("fec4d829-7178-401e-b659-4ee520e39cfd.jpg", 0.0, (800, 1200)),
    "pizza": ("7fbd7641-4116-436b-8e18-dfed2887c994.jpg", 0.08, (800, 1200)),
    "chipotle": ("9e2047d4-d994-43b7-8b5d-0475c6008521.jpg", 0.0, (800, 1200)),
    "pokemon": ("5283091e-a30c-488e-a061-1805eea8720c.jpg", 0.0, (800, 1200)),
    "nightclubs": ("b5f771f2-d784-4e32-9fda-53eada7ebbee.jpg", 0.0, (800, 1200)),
    "bbq": ("179e909a-167c-4f71-90ae-afd52a5584b8.jpg", 0.0, (800, 1200)),
    "arcades": ("2f163165-6896-449e-a0f7-aca98b4685b3.jpg", 0.0, (800, 1200)),
    "barbers": ("8d691bee-24d9-4e41-902e-87ac719d3986.jpg", 0.0, (800, 1200)),
    "airlines": ("545fcf40-d6a0-4496-a18e-5eeff1548031.jpg", 0.0, (800, 1200)),
    "theaters": ("dc9aa23d-bc43-4f80-a85d-96120f872f2e.jpg", 0.0, (800, 1200)),
    "ev": ("719ece58-6fed-4f65-9657-2c952792ece8.jpg", 0.0, (800, 1200)),
    "rental": ("c8a47b06-1b76-4847-b427-80b859b2b7da.jpg", 0.0, (800, 1200)),
    "marijuana": ("f7fdd736-4be4-4b00-b94f-e67ccb416e8f.jpg", 0.0, (800, 1200)),
    "sneakers": ("2c6cc98d-88b8-4c8a-adda-dcee4f5711a9.jpg", 0.0, (800, 1200)),
    "boba": ("9b866865-09b2-4195-bf8c-f97f0b1eb1ce.jpg", 0.0, (800, 1200)),
    "omakase": ("e3441660-cf33-43ba-8b0f-53adc2e3133f.jpg", 0.0, (800, 1200)),
    "snacks": ("ca12014e-b3f9-4524-942e-48d37d9e01a5.jpg", 0.0, (800, 1200)),
    "openai": ("e1aab4d8-d300-4658-b878-2e6a94210289.jpg", 0.0, (800, 1200)),
    "mlm": ("c9ff90e6-a1d6-43fa-9a80-5c86a328bcd5.jpg", 0.0, (800, 1200)),
    "haunted": ("0bc6706f-6f08-4353-92f1-27129e5fd150.jpg", 0.0, (800, 1200)),
    "gopro": ("94ee88e2-1234-4edd-8f16-4ea467a2da51.jpg", 0.0, (800, 1200)),
    "transit": ("5ffd5eb5-4e88-446b-ab24-3af7a6e61721.jpg", 0.0, (800, 1200)),
    "smashburgers": ("b392a4ee-ca17-4f8a-a3ca-f3277e033788.jpg", 0.0, (800, 1200)),
}

ASCII_CHARS = " .:-=+*#%@"


def prepare(im: Image.Image, crop_top: float, size: tuple[int, int]) -> Image.Image:
    im = im.convert("RGB")
    if crop_top:
        w, h = im.size
        im = im.crop((0, int(h * crop_top), w, h))
    im = ImageOps.fit(im, size, Image.Resampling.LANCZOS, centering=(0.5, 0.45))
    g = ImageOps.grayscale(im)
    g = ImageOps.autocontrast(g, cutoff=2)
    g = ImageEnhance.Contrast(g).enhance(1.4)
    return g


def bayer_dither(gray: Image.Image, ink=INK, paper=PAPER, chunk: int = 3) -> Image.Image:
    if chunk > 1:
        w, h = gray.size
        gray = gray.resize((max(1, w // chunk), max(1, h // chunk)), Image.Resampling.LANCZOS)
    arr = np.asarray(gray, dtype=np.float32) / 255.0
    h, w = arr.shape
    tiled = np.tile(BAYER8, (h // 8 + 1, w // 8 + 1))[:h, :w]
    mask = arr >= tiled
    out = np.zeros((h, w, 3), dtype=np.uint8)
    out[:, :] = ink
    out[mask] = paper
    img = Image.fromarray(out, "RGB")
    if chunk > 1:
        img = img.resize((w * chunk, h * chunk), Image.Resampling.NEAREST)
    return img


def ascii_render(gray: Image.Image, cols: int = 148, rows: int = 42) -> Image.Image:
    small = gray.resize((cols, rows), Image.Resampling.LANCZOS)
    px = np.asarray(small, dtype=np.float32) / 255.0
    n = len(ASCII_CHARS) - 1
    lines = ["".join(ASCII_CHARS[int(px[y, x] * n)] for x in range(cols)) for y in range(rows)]
    text = "\n".join(lines)
    font_paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
    ]
    font = ImageFont.load_default()
    for p in font_paths:
        if os.path.exists(p):
            font = ImageFont.truetype(p, 11)
            break
    tmp = Image.new("RGB", (10, 10), INK)
    draw = ImageDraw.Draw(tmp)
    bbox = draw.multiline_textbbox((0, 0), text, font=font, spacing=0)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    canvas = Image.new("RGB", (tw + 40, th + 40), INK)
    draw = ImageDraw.Draw(canvas)
    draw.multiline_text((20, 16), text, font=font, fill=PAPER, spacing=0)
    return canvas


def save_jpeg(im: Image.Image, path: Path, quality: int = 86) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(path, "JPEG", quality=quality, optimize=True, progressive=True)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    TEX.mkdir(parents=True, exist_ok=True)

    for slug, (name, crop, size) in STILLS.items():
        src = RAW / name
        if not src.exists():
            print("missing", src)
            continue
        gray = prepare(Image.open(src), crop, size)
        save_jpeg(bayer_dither(gray, chunk=3), OUT / f"{slug}.jpg", 86)
        if slug == "hero":
            ascii = ascii_render(gray)
            ascii = ImageOps.fit(ascii, (1920, 1080), Image.Resampling.NEAREST)
            save_jpeg(ascii, OUT / "hero-ascii.jpg", 84)
        print(slug)

    tile = bayer_dither(Image.new("L", (32, 32), 140), chunk=2)
    tile.save(TEX / "bayer.png")
    rng = np.random.default_rng(7)
    noise = (rng.random((256, 256)) * 255).astype(np.uint8)
    Image.fromarray(noise, "L").save(TEX / "grain.png")
    print("done")


if __name__ == "__main__":
    main()
