#!/usr/bin/env python3
"""Derive the light-scheme artwork from the committed dark artwork.

The dark theme is a bright subject on black; the light theme is the same
subject printed as ink on warm paper. The transform is deterministic, so the
light assets can be regenerated whenever the dark assets change:

    python scripts/light-art.py

It reads ``art/hero.webp``, ``art/hero-wide.webp``, ``art/seabed.webp`` and
``icon.png`` and writes the ``-light`` companions next to them. Only the
standard library and Pillow are required.
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

# Warm paper field and ink ramp. The paper is exactly the light palette's
# `--dsw-alias-bg-base` (#f6f1e8), so the artwork sits on the page instead of
# inside a visible rectangle. No pure white: the brightest pixel stays below
# #FCF7EF, so large areas never glare on an OLED panel.
PAPER = np.array([0xF6, 0xF1, 0xE8], float) / 255
INK_COBALT = np.array([0x21, 0x40, 0x6B], float) / 255
INK_WARM = np.array([0x3B, 0x33, 0x2A], float) / 255
GOLD = np.array([0xBC, 0x86, 0x3C], float) / 255


def luminance(rgb: np.ndarray) -> np.ndarray:
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def hue(rgb: np.ndarray) -> np.ndarray:
    mx = rgb.max(axis=-1)
    mn = rgb.min(axis=-1)
    delta = np.maximum(mx - mn, 1e-9)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h = np.where(
        mx == r,
        ((g - b) / delta) % 6,
        np.where(mx == g, (b - r) / delta + 2, (r - g) / delta + 4),
    )
    return h / 6.0


def saturation(rgb: np.ndarray) -> np.ndarray:
    mx = rgb.max(axis=-1)
    mn = rgb.min(axis=-1)
    return np.where(mx > 1e-6, (mx - mn) / np.maximum(mx, 1e-6), 0.0)


def smoothstep(edge0: float, edge1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - edge0) / (edge1 - edge0), 0, 1)
    return t * t * (3 - 2 * t)


def paper_field(shape: tuple[int, ...]) -> np.ndarray:
    return np.broadcast_to(PAPER, shape[:2] + (3,)).copy()


def blue_weight(rgb: np.ndarray) -> np.ndarray:
    """1 for the source's cobalt family, 0 for neutral or warm pixels."""
    return np.clip(1 - np.abs(hue(rgb) - 0.61) / 0.22, 0, 1) * np.clip(
        saturation(rgb) * 2.0, 0, 1
    )


def to_paper(rgb: np.ndarray, gamma: float = 0.62) -> np.ndarray:
    """Full-scene conversion for the opaque hero artwork."""
    light = luminance(rgb)
    blue = blue_weight(rgb)
    density = np.clip((light - 0.012) / 0.988, 0, 1) ** gamma
    ink = INK_WARM * (1 - blue[..., None]) + INK_COBALT * blue[..., None]
    paper = paper_field(rgb.shape)
    out = paper * (1 - density[..., None]) + ink * density[..., None]
    # Warm the highlights so the moon and the rim light read as sunlit rather
    # than as a hole punched in the paper.
    glow = smoothstep(0.68, 0.99, light) * np.clip(saturation(rgb) * 2.5, 0, 1)
    out = out * (1 - glow[..., None] * 0.4) + GOLD * (glow[..., None] * 0.4)
    return out


def to_ink(rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """Conversion for transparent artwork: every visible pixel becomes ink.

    The chat layer and the emblem sit directly on the application surface, so
    their highlights have to darken instead of glow; otherwise they would
    disappear into the paper. Thin, faint strokes take more ink than broad
    areas so bubbles and star dots survive the switch.
    """
    light = np.clip(luminance(rgb), 0, 1)
    blue = blue_weight(rgb)
    ink = INK_COBALT * (1 - (1 - blue[..., None]) * 0.45) + INK_WARM * (
        (1 - blue[..., None]) * 0.45
    )
    prominence = np.maximum(light**0.6, 1 - np.clip(alpha, 0, 1))
    density = (0.42 + 0.58 * prominence)[..., None]
    paper = paper_field(rgb.shape)
    return paper * (1 - density) + ink * density


def load(path: Path, mode: str = "RGB") -> Image.Image:
    return Image.open(path).convert(mode)


def save(image: Image.Image, path: Path, **kwargs) -> None:
    image.save(path, **kwargs)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size} bytes  {image.size[0]}x{image.size[1]}")


def derive_hero() -> None:
    source = np.asarray(load(ROOT / "art" / "hero.webp"), float) / 255
    out = Image.fromarray((np.clip(to_paper(source), 0, 1) * 255 + 0.5).astype(np.uint8), "RGB")
    save(out, ROOT / "art" / "hero-light.webp", format="WEBP", quality=88, method=6)


def derive_hero_wide() -> None:
    source = np.asarray(load(ROOT / "art" / "hero-wide.webp"), float) / 255
    out = Image.fromarray((np.clip(to_paper(source), 0, 1) * 255 + 0.5).astype(np.uint8), "RGB")
    save(out, ROOT / "art" / "hero-wide-light.webp", format="WEBP", quality=88, method=6)


def derive_seabed() -> None:
    rgba = np.asarray(load(ROOT / "art" / "seabed.webp", "RGBA"), float) / 255
    rgb, alpha = rgba[..., :3], rgba[..., 3]
    converted = np.clip(to_ink(rgb, alpha), 0, 1)
    out = np.concatenate([converted, np.clip(alpha, 0, 1)[..., None]], axis=-1)
    image = Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA")
    save(image, ROOT / "art" / "seabed-light.webp", format="WEBP", quality=86, method=6)


def derive_icon() -> None:
    rgba = np.asarray(load(ROOT / "icon.png", "RGBA"), float) / 255
    rgb, alpha = rgba[..., :3], rgba[..., 3]
    light = np.clip(luminance(rgb), 0, 1)
    blue = blue_weight(rgb)
    ink = INK_COBALT * (1 - (1 - blue[..., None]) * 0.5) + INK_WARM * (
        (1 - blue[..., None]) * 0.5
    )
    density = (0.66 + 0.34 * light**0.5)[..., None]
    converted = paper_field(rgb.shape) * (1 - density) + ink * density
    # The emblem keeps its pale belly as warm paper so it still reads as a
    # whale rather than a solid silhouette.
    pale = smoothstep(0.74, 0.97, light)
    converted = converted * (1 - pale[..., None] * 0.88) + PAPER * (pale[..., None] * 0.88)
    out = np.concatenate([converted, np.clip(alpha, 0, 1)[..., None]], axis=-1)
    image = Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA")
    save(image, ROOT / "icon-light.png", format="PNG", optimize=True)


def main() -> int:
    derive_hero()
    derive_hero_wide()
    derive_seabed()
    derive_icon()
    return 0


if __name__ == "__main__":
    sys.exit(main())
