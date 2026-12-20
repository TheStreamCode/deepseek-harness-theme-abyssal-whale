#!/usr/bin/env python3
"""Derive the two computed light assets from the authored light artwork.

``art/hero-light.webp`` and ``art/seabed-light.webp`` are authored renders (see
``docs/artwork.md``); they are not produced here. This script builds the pieces
that follow from them, deterministically:

``art/hero-wide-light.webp``
    3104 x 1380 ultrawide companion: the scene is scaled to the pane height and
    centred, and the new side margins are filled with the artwork's own paper
    colour plus a sample of its own star sprites, so nothing is distorted.

``icon-light.png``
    The committed emblem re-inked in the sea-glass palette: a luminance ramp
    from deep teal ink through sea glass to a warm sand belly, with the alpha
    channel preserved.

Run it after replacing either authored file, then ``node scripts/embed-art.mjs``
to refresh the payloads in ``client.js``. Pillow is the only requirement.
"""

from __future__ import annotations

import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PAPER = np.array([0xF6, 0xF1, 0xE8], float) / 255
WIDE_SIZE = (3104, 1380)
ICON_RAMP = [
    (0.00, (0x1C, 0x3B, 0x3D)),
    (0.22, (0x2A, 0x5E, 0x61)),
    (0.45, (0x45, 0x82, 0x84)),
    (0.68, (0x74, 0xA8, 0xA3)),
    (0.84, (0xA9, 0xC8, 0xBE)),
    (0.95, (0xE4, 0xD7, 0xBC)),
    (1.00, (0xFB, 0xEF, 0xD5)),
]


def save(image: Image.Image, path: Path, **kwargs) -> None:
    image.save(path, **kwargs)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size} bytes  {image.size[0]}x{image.size[1]}")


def star_patches(rgb: np.ndarray, size: int = 14, limit: int = 24) -> list[np.ndarray]:
    """Small all-paper patches that contain exactly one bright star sprite."""
    height, width = rgb.shape[:2]
    patches: list[np.ndarray] = []
    rng = random.Random(20261220)
    for _ in range(4000):
        x = rng.randrange(0, width - size)
        y = rng.randrange(0, int(height * 0.62) - size)
        patch = rgb[y:y + size, x:x + size]
        bright = int((patch.mean(axis=2) > 0.86).sum())
        chroma = float((patch[..., 2] - patch[..., 0]).max())
        if 1 <= bright <= 12 and chroma < 0.04:
            patches.append(patch.copy())
            if len(patches) >= limit:
                break
    return patches


def derive_wide() -> None:
    hero = Image.open(ROOT / "art" / "hero-light.webp").convert("RGB")
    target_w, target_h = WIDE_SIZE
    scaled_w = round(hero.width * target_h / hero.height)
    scaled = hero.resize((scaled_w, target_h), Image.LANCZOS)
    canvas = Image.new("RGB", WIDE_SIZE, tuple((PAPER * 255).round().astype(int)))
    offset = (target_w - scaled_w) // 2
    canvas.paste(scaled, (offset, 0))

    rgb = np.asarray(canvas, float) / 255
    patches = star_patches(np.asarray(scaled, float) / 255)
    rng = random.Random(77)
    for margin in (range(0, offset), range(target_w - offset, target_w)):
        for _ in range(10):
            patch = rng.choice(patches)
            if rng.random() < 0.5:
                patch = np.fliplr(patch)
            x = rng.randrange(margin.start, margin.stop - patch.shape[1])
            y = rng.randrange(40, int(target_h * 0.55))
            rgb[y:y + patch.shape[0], x:x + patch.shape[1]] = patch

    image = Image.fromarray((np.clip(rgb, 0, 1) * 255 + 0.5).astype(np.uint8), "RGB")
    save(image, ROOT / "art" / "hero-wide-light.webp", format="WEBP", quality=88, method=6)


def ink_ramp(luminance: np.ndarray) -> np.ndarray:
    out = np.zeros(luminance.shape[:2] + (3,))
    for (v0, c0), (v1, c1) in zip(ICON_RAMP, ICON_RAMP[1:]):
        mask = (luminance >= v0) & (luminance <= v1)
        t = np.clip((luminance[mask] - v0) / (v1 - v0), 0, 1)[..., None]
        out[mask] = np.array(c0) / 255 * (1 - t) + np.array(c1) / 255 * t
    out[luminance < ICON_RAMP[0][0]] = np.array(ICON_RAMP[0][1]) / 255
    out[luminance > ICON_RAMP[-1][0]] = np.array(ICON_RAMP[-1][1]) / 255
    return out


def derive_icon() -> None:
    rgba = np.asarray(Image.open(ROOT / "icon.png").convert("RGBA"), float) / 255
    rgb, alpha = rgba[..., :3], rgba[..., 3]
    luminance = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    out = np.concatenate([ink_ramp(luminance), alpha[..., None]], axis=-1)
    image = Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA")
    save(image, ROOT / "icon-light.png", format="PNG", optimize=True)


def main() -> int:
    derive_wide()
    derive_icon()
    return 0


if __name__ == "__main__":
    sys.exit(main())
