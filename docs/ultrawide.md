# Ultrawide layouts

Abyssal Whale adapts its two decorative layers to wide landscape panes, such as a 3440 × 1440 display. On those screens they use the available width instead of sitting inside centered, width-capped boxes with large black gutters. Standard displays keep the original composition.

The change is static CSS and embedded artwork only. It adds no runtime dependency, network request, animation, timer, canvas, or DSH API.

## Reference screen

- Display: 3440 × 1440 (21:9) ultrawide on Windows 11.
- Host: DeepSeek Harness `0.3.0-rc.2` Desktop at 125% display scaling.
- Observed window: maximized 3440 × 1380 physical px (the Windows work area under the taskbar), about 2752 × 1104 CSS px at DPR 1.25.
- Chat pane: about 2484 CSS px wide and 1104 CSS px high after the ~268 CSS px sidebar.

## How the switch works

`.dsh-aw-scene` and `.dsh-aw-chat-scene` are CSS size containers. The wide rules query the actual scene box, not the window or the viewport. Resizing the sidebar, splitting the workspace or changing display scaling therefore moves the thresholds with the space the artwork really has.

A wide rule only applies inside a shared pane aspect window of 1.95 through 2.5 (`min-aspect-ratio: 195/100` and `max-aspect-ratio: 5/2`). The reference pane is 2484 / 1104 = 2.25. Tall 16:9 panes and very wide 32:9 panes stay on the original centered artwork.

| Layer | Standard width cap | First pane width above the cap | Wide treatment |
| --- | --- | --- | --- |
| New-session hero, heights above 760 px | `min(96%, 1320px)` | 1376 px, since 1320 / 0.96 = 1375 | Fills the pane |
| New-session hero, heights up to 760 px | `min(82%, 1040px)` | 1269 px, since 1040 / 0.82 = 1268.3 | Fills the pane |
| Chat seabed | `min(90%, 1680px)` | 1867 px, since 1680 / 0.9 = 1866.7 | `width: 100%` |

The two layers have different thresholds because their base caps are different. They are not expected to switch at the same pane width. The hero uses the single lower threshold of 1269 px; the 1.95 aspect minimum guarantees that it only matches a short pane at that width. At taller heights, a pane with that aspect ratio is necessarily wider than 1375 px.

## Chat seabed

The upstream rule in `client.js` is:

```css
.dsh-aw-seabed {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: min(90%, 1680px);
  transform: translateX(-50%);
  opacity: 0.8;
}
```

The new rule is:

```css
@container (min-width: 1867px) and (min-aspect-ratio: 195/100) and (max-aspect-ratio: 5/2) {
  .dsh-aw-seabed {
    width: 100%;
  }
}
```

At the reference pane the seabed grows from 1680 to 2484 CSS px wide (about +48%). It stays bottom-anchored, keeps its 0.8 opacity and scales uniformly to roughly 2484 × 993 CSS px. The opaque pixels of the 1983 × 793 source reach both canvas edges, so the side kelp, coral, jellyfish and bubbles meet the pane boundary. `overflow: hidden` on the scene clips the transparent margins, and the transparent centre keeps the transcript readable.

The compact rules at 920 px and below and the `prefers-reduced-transparency` / `prefers-contrast` fallbacks remain after this query. Adding the aspect window means a 5120 × 1440 pane no longer grows the seabed without limit: it keeps the 1680 px cap and the original layout.

## New-session hero

The original hero is 1672 × 941. At the reference pane its 1320 px cap leaves 582 CSS px of black on each side.

### Wider artwork

[`art/hero-wide.webp`](../art/hero-wide.webp) is a 3104 × 1380 WebP (283,080 bytes) derived from `art/hero.webp` under the project's MIT license (see [`docs/artwork.md`](artwork.md)):

- The original scene (whale, moon, bubbles and stars) is scaled uniformly by `1380 / 941 ≈ 1.466` to 2452 × 1380 px and placed in the center. Nothing is stretched or cut.
- The canvas is widened symmetrically to 3104 px, adding a 326 px margin on each side.
- Each margin receives 16 sprites copied from the original artwork's own star components: one of its two large four-point sparkles and 15 small stars. No new illustration or third-party image is introduced.
- The result stays below the same 300 KiB per-hero guard as the original asset in `scripts/check.mjs`.

At the reference pane, the wide artwork is displayed at 2484 × 1104 CSS px. Its aspect ratio (2.249) matches the pane (2.25) almost exactly, and at DPR 1.25 the 3104 px artwork maps to the 3104 physical px of the pane.

### Container-driven image selection

The hero scene contains both `<img>` elements: the original in `.dsh-aw-art-base` and the wide derivative in `.dsh-aw-art-wide`. The wide image is `display: none` by default. A container query hides the base image and displays the wide one with `object-fit: cover` and `object-position: center bottom`:

```css
.dsh-aw-art-wide {
  display: none;
}

@container (min-width: 1269px) and (min-aspect-ratio: 195/100) and (max-aspect-ratio: 5/2) {
  .dsh-aw-art-base {
    display: none;
  }
  .dsh-aw-art-wide {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center bottom;
  }
}
```

This replaces the draft's `<picture><source media="...">` approach. A `<source media>` query can only see the viewport, so with a 268 px sidebar the hero switched on a different width than the chat seabed rule, which uses the container. With the container query both the image choice and its layout follow the actual pane. Standard viewports keep the original image and its capped, centered layout.

`object-fit: cover` keeps the whale and moon undistorted. Within the aspect window the extra width is taken from the added star-field margins or a few pixels at the top. The visible main scene stays inside the pane.

- **At 2752 × 1104 CSS px:** pane 2484 × 1104, wide hero fills the pane.
- **At 2293 × 960 CSS px (3440 × 1440 at 150% scaling):** pane 2025 × 960, wide hero fills the pane and trims a little of the added star margins.
- **At 1720 × 720 CSS px (3440 × 1440 at 200% scaling):** pane 1452 × 720, wide hero fills the pane. The hero switches on its own 1269 px threshold; the seabed remains on its 90% width because its 1867 px threshold has not been reached.
- **At 3840 × 2160 (16:9):** pane 3572 × 2160, aspect 1.654. The original 1320 px hero stays centered.
- **At 5120 × 1440 (32:9):** pane 4852 × 1440, aspect 3.369. The original hero and the 1680 px seabed cap stay in place.

### Bundle-size trade-off

Both hero variants are embedded as data URLs because the theme makes no external requests. The wide WebP is 283,080 bytes and becomes 377,440 base64 characters in `client.js`; the client grows from about 620 KB to about 998 KB (approximately +378 KB) over 1.3.1. Standard viewports use the original image and CSS.

## Validation

The unit suite runs against the real `client.js` module contract and asserts the container queries, the two-image structure, the wide asset's embedded bytes, the aspect window, rule order and the unchanged fallback. The viewport and pane measurements below come from a local Chromium 159 harness that loads the final stylesheet and embedded images, emulates a 268 px sidebar and measures the rendered boxes. This is a geometry check, not a substitute for viewing the complete DSH shell.

| Viewport | Pane | Aspect | Hero at this width | Seabed at this width |
| --- | --- | --- | --- | --- |
| 1100 × 900 | 832 × 900 | 0.924 | Base, 798.7 px | Compact: 100%, bottom 150 px, opacity 0.34 |
| 1280 × 800 | 1012 × 800 | 1.265 | Base, 971.5 px | Base, 90% (910.8 px) |
| 1536 × 650 | 1268 × 650 | 1.951 | Base, 1039.8 px (below 1269) | Base, 90% |
| 1537 × 650 | 1269.3 × 650 | 1.953 | Wide, fills the pane | Base, 90% |
| 1600 × 900 | 1332 × 900 | 1.48 | Base, 1278.7 px | Base, 90% (1198.8 px) |
| 1643 × 704 | 1375.3 × 704 | 1.954 | Wide, fills the pane | Base, 90% |
| 1720 × 720 | 1452 × 720 | 2.017 | Wide, fills the pane | Base, 90% |
| 2000 × 850 | 1732 × 850 | 2.038 | Wide, fills the pane | Base, 90% |
| 2134 × 900 | 1866 × 900 | 2.073 | Wide, fills the pane | Base, 1679.4 px (below 1867) |
| 2135 × 900 | 1867.3 × 900 | 2.075 | Wide, fills the pane | Wide, 1867.3 px (100%) |
| 2293 × 960 | 2025.3 × 960 | 2.11 | Wide, fills the pane | Wide, 100% |
| 2560 × 1080 | 2292 × 1080 | 2.122 | Wide, fills the pane | Wide, 100% |
| 2752 × 1104 | 2484 × 1104 | 2.25 | Wide, fills the pane | Wide, 100% |
| 3440 × 1440 | 3172 × 1440 | 2.203 | Wide, fills the pane | Wide, 100% |
| 3840 × 1600 | 3572 × 1600 | 2.233 | Wide, fills the pane | Wide, 100% |
| 3840 × 2160 | 3572 × 2160 | 1.654 | Base, 1320 px | Base, 1680 px (47%) |
| 5120 × 1440 | 4852 × 1440 | 3.369 | Base, 1320 px | Base, 1680 px (34.6%) |

The boundaries are deliberately included: 1536/1537 checks the 1269 px hero threshold, and 2134/2135 checks the 1867 px seabed threshold. The matrix also shows why the two layers do not switch together on short or split-like panes: each waits for its own cap to be exceeded.

## Visual review

The reference screen was reviewed in the real DSH Desktop client (3440 × 1440 display, 3440 × 1380 window, 125% scaling, DSH `0.3.0-rc.2`, Windows 11):

| Surface | Result |
| --- | --- |
| Active Chat, ultrawide full pane | The seabed runs from the sidebar edge to the window's right edge. Left kelp starts at the pane's left boundary, right kelp reaches the outer edge, and the transcript and composer remain clear. |
| Blank new session, ultrawide | The wide hero fills the pane from the sidebar edge to the right edge and from top to bottom. Whale, moon, bubbles and stars keep their proportions; the title and composer remain legible. |
| Other viewport and pane sizes | Geometry checked in the browser width matrix above. Full-shell screenshots were not captured at every width. |

See [`docs/visual-qa.md`](visual-qa.md) for the full checklist.
