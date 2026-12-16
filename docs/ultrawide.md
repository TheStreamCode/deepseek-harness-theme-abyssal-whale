# Ultrawide layouts

Abyssal Whale now adapts its two decorative layers to 3440 × 1440-class ultrawide displays. On those screens they use the available width instead of sitting inside centered, width-capped boxes with large black gutters. On standard displays nothing changes: the original hero, original breakpoints, palette, typography and controls remain as shipped in 1.3.1.

The change is static CSS and embedded artwork only. It adds no runtime dependency, network request, animation, timer, canvas, or DSH API.

## Reference screen

- Display: 3440 × 1440 (21:9) ultrawide on Windows 11.
- Host: DeepSeek Harness `0.3.0-rc.2` Desktop at 125% display scaling.
- Observed window: maximized 3440 × 1380 physical px (the Windows work area under the taskbar), about 2752 × 1104 CSS px at DPR 1.25.
- Chat pane: about 2484 CSS px wide and 1104 CSS px high after the ~268 CSS px sidebar.

The 3440 × 1440 display at 100% scaling gives a 3440 × 1440 CSS viewport, and at 150% about 2293 × 960 CSS px. Those sizes also fall inside the ranges below; visual capture was performed at the 125% reference screen only. At 100% and 150% the same rules match and the hero covers the pane with `object-fit: cover`, trimming only the added star-field margins or a few pixels at the top.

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

`.dsh-aw-chat-scene` is the inline-size query container. On a wide pane the 1680 px cap leaves equal black gutters on both sides: at the reference width of 2484 CSS px the seabed is only 1680 px wide, leaving 402 CSS px on each side.

This pull request adds:

```css
@container (min-width: 1867px) {
  .dsh-aw-seabed {
    width: 100%;
  }
}
```

The threshold follows directly from the upstream rule: `1680 / 0.9 = 1866.67`, so 1867 CSS px is the first integer pane width where `min(90%, 1680px)` reaches its 1680 px ceiling and starts leaving gutters. Below that width the original 90% width, the compact `<= 920px` / `<= 520px` rules and mobile rules still decide the layout.

At the reference pane the seabed grows from 1680 to 2484 CSS px wide (about +48%). It stays bottom-anchored, keeps its 0.8 opacity and scales uniformly to roughly 2484 × 993 CSS px. The opaque pixels of the 1983 × 793 source reach both canvas edges, so the side clusters (kelp, coral, jellyfish, bubbles) meet the pane boundary at the sidebar and the outer window edge. `overflow: hidden` on the scene clips anything beyond, and the transparent centre keeps the transcript readable. The `prefers-reduced-transparency` and `prefers-contrast` rules remain after this query and are unaffected.

## New-session hero

Upstream, `.dsh-aw-art` is `width: min(96%, 1320px)`, centered at the bottom of `.dsh-aw-scene`, with `art/hero.webp` (1672 × 941) as the scene. At the reference pane that leaves 582 CSS px of black on each side of the hero.

Two additions handle the ultrawide screen.

### Wider artwork

[`art/hero-wide.webp`](../art/hero-wide.webp) is a 3104 × 1380 WebP (283,080 bytes) derived from `art/hero.webp` under the project's MIT license (see [`docs/artwork.md`](artwork.md)):

- The original scene (whale, moon, bubbles and its stars) is scaled uniformly by `1380 / 941 ≈ 1.466` to 2452 × 1380 px and placed in the center. Nothing is stretched or cut.
- The canvas is widened symmetrically to 3104 px, adding a 326 px margin on each side.
- Each margin receives 16 sprites copied from the original artwork's own star components: one of its two large four-point sparkles and 15 small stars. No new illustration or third-party image is introduced.
- The result stays below the same 300 KiB per-hero guard as the original asset in `scripts/check.mjs`.

At the reference pane, `width: 100%` is 2484 CSS px. The wide asset's aspect ratio (2.249) then matches the pane's (2.25) almost exactly, so the scene fills the pane from top to bottom; at DPR 1.25 the 3104 px artwork maps to the 3104 physical px of the pane.

### Responsive source and CSS

The media condition is defined once as `ULTRAWIDE_HERO_MEDIA` in `client.js` and shared by the markup and the stylesheet:

```text
(min-width: 1867px) and (min-aspect-ratio: 21/9) and (max-aspect-ratio: 5/2)
```

`AbyssalScene` wraps the existing `<img class="dsh-aw-art" src={HERO_IMAGE} width=1672 height=941>` in a `<picture>` with a `<source>` whose `srcSet` is the embedded wide data URL (`HERO_WIDE_IMAGE`, width 3104, height 1380). Browsers select the wide source only when the condition matches; other viewports keep the original image and centered layout.

The matching stylesheet rule is:

```css
@media (min-width: 1867px) and (min-aspect-ratio: 21/9) and (max-aspect-ratio: 5/2) {
  .dsh-aw-art {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center bottom;
  }
}
```

`object-fit: cover` keeps the whale and moon undistorted while filling the pane. Where the pane is slightly taller or wider than the asset inside this range, the small difference is absorbed by the added star-field margins or a few pixels at the top; the main scene is never stretched.

- **Why 1867 px as the lower bound:** it is the same threshold as the Chat seabed rule, so both ultrawide layers switch together on wide desktops. Below it the standard hero and compact/mobile rules are untouched.
- **Why 21:9 through 5:2:** the 3440 × 1440 display is 2.389:1 and the reference window (2752 × 1104 CSS px) is 2.493:1, both inside the range. 16:9 and 16:10 screens keep the original hero; viewports wider than 5:2 (for example 32:9) also keep the original centered layout rather than cropping the art excessively.

### Bundle-size trade-off

Both hero variants are embedded as data URLs so that standard viewports keep the untouched 1672 × 941 artwork. The wide WebP is 283,080 bytes and becomes 377,440 base64 characters in `client.js`; the client grows from about 620 KB to about 998 KB (approximately +378 KB) over 1.3.1. There are still no external requests or runtime dependencies. If the bundle budget becomes a concern, a follow-up could embed only the wide asset and show a centred `object-fit: cover` crop on standard viewports; this pull request keeps the original asset and layout intact to minimise the risk to existing users.

## Validation

```text
node scripts/check.mjs   # Manifest OK; 15 required files, 16 package entries
node --test              # 11 tests passing
```

- `scripts/check.mjs` now requires `art/hero-wide.webp`, validates its RIFF/WebP header and its size (< 300 KiB), and checks that its embedded base64 equals the file on disk. The original hero checks are unchanged.
- `tests/theme.test.mjs` asserts the `<picture>`/`<source>` structure and media condition, the 3104 × 1380 wide source, the matching CSS rule (width, height, `object-fit` and `object-position`), its ordering after the standard responsive rules, and that the wide hero is absent from Chat views. The original `img.dsh-aw-art` fallback keeps its 1672 × 941 attributes and data URL.
- The existing token, contrast, accessibility and disposal tests pass unchanged.

## Visual review

Reviewed in the real DSH Desktop client on the reference screen (3440 × 1440 display, 3440 × 1380 window, 125% scaling, DSH `0.3.0-rc.2`, Windows 11):

| Surface | Result |
| --- | --- |
| Active Chat, full ultrawide pane | The seabed runs from the sidebar edge to the right window edge. The left kelp starts at the pane's left boundary, the right kelp reaches the outer edge, and the transcript and composer stay clear. |
| Blank new session, ultrawide | The wide hero fills the pane from the sidebar edge to the right edge and from top to bottom. The whale, moon, bubbles and stars keep their pixel-art proportions; the title and the composer remain legible over the artwork. |
| Standard hero, compact/split layouts and other ratios or DPRs | Not re-captured in this review. Their CSS rules are unchanged and no new rule matches below the 1867 px thresholds or outside the 21:9–5:2 aspect range; fallback structure is covered by unit tests. Viewports outside the aspect range keep the original centered hero/layout. |

See [`docs/visual-qa.md`](visual-qa.md) for the full checklist.
