# Abyssal Whale guide

Detailed reference for the Abyssal Whale theme: previews, what it changes, usage, palette, design
notes and layout rules. For install and troubleshooting, see the [README](../README.md).

## Previews

![Abyssal Whale applied to the DeepSeek Harness home screen](preview.webp)

![Abyssal Whale active chat preview with sample English content and a soft halo around the composer](chat-preview.webp)

The same two surfaces in the light scheme:

![Abyssal Whale applied to the DeepSeek Harness home screen in the light scheme](preview-light.webp)

![Abyssal Whale light scheme in an active chat, with sea-glass artwork under the transcript](chat-preview-light.webp)

All four previews are illustrative renders with sample English content. No personal session names or messages are shown.

![The transparent chat artwork shown on pure black](seabed-preview.webp)

![The light scene: the same whale and moon printed as ink on warm paper](../art/hero-light.webp)

## At a glance

| | |
| --- | --- |
| Package | `@thestreamcode/dsh-abyssal-whale` 1.8.1 |
| Type | DeepSeek Harness theme plugin bundle (Client UI + no-op Host seat) |
| Style | Static pixel art, Light and Dark, follows the DSH Appearance setting |
| Dark scheme | True black `#000000`, OLED-first, cobalt glow |
| Light scheme | Warm paper surfaces, sea-glass ink, no pure white, no glow |
| Compatibility | DSH `0.3.0-rc.4`, audited against packaged sources; visual review tracked in [`visual-qa.md`](visual-qa.md) |
| Runtime dependencies | None |
| Network calls | None |

Nothing moves on its own. No canvas or WebGL loop runs, and the theme makes no network requests. Both artwork sets are embedded directly in the client bundle as optimized image data.

## What it changes

- **Two complete palettes for the public DSH token contract.** Every overridden token carries a light and a dark value, so Light, Dark and System all work and the bundle never writes your preference.
- **Light is designed for a screen, not for a printout.** Surfaces stay below full-white luminance (`#f6f1e8` base, `#fbf7ef` raised, `#fffdf9` at most), every surface is warm rather than neutral grey, and light chrome uses ink and low-alpha cobalt instead of glow.
- A complete semantic palette in both schemes for text, borders, buttons, inputs, sidebar, onboarding, settings cards, menus, bubbles, code, diffs, JSON tree, charts, tooltips, scrollbars, focus ring, Shiki syntax colors and the sidebar glass tokens used on macOS.
- An original pixel-art whale, star field and pixel moon on the blank home, with a matching compact whale mark before the headline and a matching plugin icon. The light scheme ships its own derivations of the same artwork.
- A second original pixel-art layer in active Chat views: two manta rays on the left, a whale's fluke entering from the bottom right, bubbles and sparse stars, dimmed, static and anchored behind the transcript and composer in both schemes.
- Container-aware placement for the chat artwork: a full Chat pane keeps the side composition, while a narrower or split pane moves a lower-opacity version above the composer. Reduced-transparency preferences hide it, and increased-contrast preferences soften it.
- A soft, static halo around the composer on the blank new-session screen and active Chat views only; it follows the card, brightens slightly when the field has focus and is hidden for reduced transparency. Increased contrast replaces it with a solid outline.
- A universal compatibility layer: every `--dsw-*` token is complete in both schemes, so any plugin that consumes DSH tokens follows the theme. Plugin CSS that hardcodes its own colors is not recolored.
- Native DSH typography, spacing and control placement are mostly left intact. The theme changes color, adds its illustrations and a small composer halo, caps chat prose at `78ch`, gives Markdown tables a header band and strengthens composer focus states.

The stock click-triggered home whale is replaced by the theme's static scene while Abyssal Whale is active. The whale scene is shown on the blank standalone home; active Chat views get the separate whale-tail artwork, with rays and bubbles kept to the outer margins. Other views and embedded conversations stay on the host base surface.

## Using the theme

Enabling the bundle activates Abyssal Whale in both schemes. Choose **Light**, **Dark** or **System** in **Settings > General > Appearance** and the theme follows that choice immediately, including an operating-system scheme change while **System** is selected. The bundle never changes the Appearance preference, so switching the theme off returns DSH to its stock palette with your choice untouched.

Disabling the bundle removes the palette overrides, styles and artwork immediately. Re-enabling it restores exactly one palette layer and one artwork pair.

### Ultrawide layouts

On wide landscape panes, such as a 3440 × 1440 display, both decorative layers use the available width instead of sitting inside large gutters. The thresholds are identical in both schemes: chat artwork spans the full pane from 1867 CSS px within an aspect window, and the new-session hero switches to its wide derivative from 1269 CSS px. Narrower and compact panes keep the original layout. See [`ultrawide.md`](ultrawide.md) for thresholds, the width matrix and bundle-size impact.

## Palette

Dark: large surfaces are true black or very low luminance; bright pixels are reserved for text, state indicators and the small parts of the illustration that earn them.

| Role | Color |
| --- | --- |
| Base, sidebar, presentation stage | `#000000` |
| Raised surfaces | `#050d18`, `#081422`, `#0d2033` |
| Primary, secondary, tertiary text | `#eaf3ff`, `#b4c6dc`, `#8ca3bd` |
| DeepSeek-inspired cobalt, links, cyan highlight | `#4d6bfe`, `#78b7ff`, `#6ee7e3` |
| Success, warning, error, done | `#56d9a0`, `#efc46b`, `#ff7e8c`, `#b9a2ff` |

Light: warm paper, ink text and low-glare highlights. No surface reaches `#ffffff`.

| Role | Color |
| --- | --- |
| Base, raised surfaces, sidebar | `#f6f1e8`, `#fbf7ef`/`#fdfaf4`/`#fffdf9`, `#f0e9da` |
| Inset fields and code | `#efe8da` for fields and code blocks, `#f1eadc` for inline code, `#e7decd` for the code banner |
| Primary, secondary, tertiary, dimmed text | `#1d2b30`, `#44536a`, `#55647a`, `#54636f` |
| Sea-glass accent, links, deep accents | `#2f6f72`, `#24565a`, `#1f5a5e` |
| Success, warning (sand/gold), error, done | `#1b7a4e`, `#8a5a12`, `#a72a3b`, `#6b4fc8` |

Main semantic text/background, syntax and `label-dimmed` pairs are checked against WCAG AA in both schemes by the test suite. In DSH 0.3.0-rc.4 the host also uses `label-dimmed` for input placeholders, so the token is the dimmest label role in each palette while still meeting 4.5:1 on the main surfaces.

## Design notes

- The whale, moon, stars, emblem and chat artwork are generated for this theme by its maintainer using AI image tools, then cropped, resized, alpha-processed and embedded. See [`artwork.md`](artwork.md) for provenance and licensing. No DeepSeek logo file, opencode asset or third-party image is bundled.
- The light hero and light chat artwork are separate renders authored by the maintainer in ComfyUI with the MiniMax-H3-Image edit model. `scripts/light-art.py` derives the ultrawide companion and the light emblem deterministically.
- The 1983 × 793 chat artwork is a second pixel-art layer with its own transparent alpha channel. Both schemes are embedded as WebP data URLs and kept in `art/seabed.webp` and `art/seabed-light.webp`. The hero scene lives in `art/hero.webp` and `art/hero-light.webp`; the ultrawide derivatives live in `art/hero-wide*.webp`. There are no external image requests, fonts, scripts or filters.
- Both artwork sets are injected into the bundle by `scripts/embed-art.mjs`; `scripts/check.mjs` fails when an embedded payload stops matching its file.
- The compatibility layer is universal by construction: it publishes the palette and sets only host defaults. Plugin CSS that hardcodes colors cannot be recolored generically, so no per-plugin bridge is shipped.
- The project was inspired by the pixel-art deep-sea direction shown in community themes and by [Harness Whale Wallpaper](https://github.com/HeShen-1/deepseek-whale-wallpaper), a separate live dot-matrix wallpaper plugin. That project is not a dependency and no code or assets from it are used here.

## Refreshing the artwork

```sh
python scripts/light-art.py     # derive the light set from the dark set (Pillow)
node scripts/embed-art.mjs      # write all eight data URLs into client.js
node scripts/check.mjs          # verify the embedded payloads match the files
```

## Files

| File | Role |
| --- | --- |
| [`index.js`](../index.js) | No-op Host seat required by the bundle contract |
| [`client.js`](../client.js) | Generated theme bundle: tokens, styles and embedded artwork |
| [`art/`](../art) | Source artwork for both schemes |
| [`docs/artwork.md`](artwork.md) | Artwork provenance, generation and licensing |
| [`docs/ultrawide.md`](ultrawide.md) | Ultrawide layout thresholds and verification matrix |
| [`docs/visual-qa.md`](visual-qa.md) | Visual review checklist for contributors |

## Install fallbacks

### From a pinned Git commit

Paste the commit-pinned Git package spec for the release into **Add plugin** and keep the bundle
switched on:

```text
github:TheStreamCode/deepseek-harness-theme-abyssal-whale#010121125e458fb674fc7492d71c2b45062b5006
```

Pinning the full 40-character commit makes the installation reproducible, but Git installs do not
show the npm **Versions** section. To move to registry updates, remove the Git bundle and install
`@thestreamcode/dsh-abyssal-whale` from npm.

### From a release or local folder

Download the release `.tgz` from [Releases](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases),
extract it and point **Add plugin** at the extracted `package` folder. A local clone can be selected
the same way. Tarball and local-folder installs are not updatable through the **Versions** section.

## Related projects

Other unofficial DeepSeek Harness projects from the same author:

- [Translator](https://github.com/TheStreamCode/dsh-translator): translate between 187 languages with the active chat model.
- [Quick Search](https://github.com/TheStreamCode/dsh-search): free-first web search with optional keyed engines, weather and scholar tools.
- [Memory](https://github.com/TheStreamCode/dsh-memory): curated cross-session memory with automatic prompt recall.
- [Prompt Enhancer](https://github.com/TheStreamCode/dsh-prompt-enhancer): rewrite a composer draft with the chat model or a pinned model.
- [Pod](https://github.com/TheStreamCode/dsh-pod): a local crew of custom expert agents with direct chats and slash-command teams.
- [Muse Code for DeepSeek Harness](https://github.com/TheStreamCode/dsh-muse-code): Meta Muse Code subscription provider and device-code sign-in.
