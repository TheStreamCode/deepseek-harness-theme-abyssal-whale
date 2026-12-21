# Abyssal Whale: DeepSeek Harness theme

[![CI](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/TheStreamCode/deepseek-harness-theme-abyssal-whale?display_name=tag)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-4d6bfe.svg)](LICENSE)

![Abyssal Whale cover: a pixel-art whale beneath a bright moon and aurora, with manta rays](assets/cover.webp)

**Abyssal Whale is an unofficial DeepSeek Harness plugin and theme: a static pixel-art theme that follows the Appearance setting, with an OLED-true black dark scheme and a warm paper light scheme.** It ships as an installable DeepSeek Harness theme plugin bundle with original pixel-art whale artwork on the blank home screen, a whale-tail and manta backdrop behind active chats, a soft composer halo, and a complete semantic palette for both schemes.

![Abyssal Whale applied to the DeepSeek Harness home screen](docs/preview.webp)

![Abyssal Whale active chat preview with sample English content and a soft halo around the composer](docs/chat-preview.webp)

The same two surfaces in the light scheme:

![Abyssal Whale applied to the DeepSeek Harness home screen in the light scheme](docs/preview-light.webp)

![Abyssal Whale light scheme in an active chat, with sea-glass artwork under the transcript](docs/chat-preview-light.webp)

All four previews are illustrative renders with sample English content. No personal session names or messages are shown.

Nothing moves on its own. No canvas or WebGL loop runs, and the theme makes no network requests. Both artwork sets are embedded directly in the client bundle as optimized image data.

## At a glance

| | |
| --- | --- |
| Package | `@thestreamcode/dsh-abyssal-whale` 1.8.1 |
| Distribution | npm (`@thestreamcode/dsh-abyssal-whale`), with GitHub and tarball fallbacks |
| Type | DeepSeek Harness theme plugin bundle (Client UI + no-op Host seat) |
| Style | Static pixel art, Light and Dark, follows the DSH Appearance setting |
| Dark scheme | True black `#000000`, OLED-first, cobalt glow |
| Light scheme | Warm paper surfaces, sea-glass ink, no pure white, no glow |
| Compatibility audited | DSH `0.3.0-rc.4` on Windows 11: static contract audit and a live Web review at 1024–2860 px; Desktop visual review pending |
| Runtime dependencies | None |
| Network calls | None |

## What it changes

- **Two complete palettes for the public DSH token contract.** Every overridden token carries a light and a dark value, so Light, Dark and System all work and the bundle never writes your preference. The dark half is the original true-black palette; the light half is a warm paper palette with sea-glass teal ink, sand highlights and no glow.
- **Light is designed for a screen, not for a printout.** Surfaces stay below full-white luminance (`#f6f1e8` base, `#fbf7ef` raised, `#fffdf9` at most), every surface is warm rather than neutral grey, and light chrome uses ink and low-alpha cobalt instead of glow, so large areas never glare on an OLED panel in a dark room.
- A complete semantic palette in both schemes for DSH: text, borders, buttons, inputs, sidebar, onboarding, settings cards, menus, bubbles, code, diffs, JSON tree, charts, tooltips, scrollbars, focus ring, Shiki syntax colors and the sidebar glass tokens used on macOS.
- An original pixel-art whale, star field and pixel moon on the blank home, with a matching compact whale mark before the headline and a matching plugin icon. The light scheme ships its own derivations of the same artwork instead of inverting the dark one with filters at runtime.
- A second original pixel-art layer in active Chat views: two manta rays on the left, a whale's fluke entering from the bottom right, bubbles and sparse stars. It is dimmed, static and anchored behind the transcript and composer, in both schemes.
- Container-aware placement for the chat artwork: a full Chat pane keeps the side composition, while a narrower or split pane moves a lower-opacity version above the composer. Reduced-transparency preferences hide it, and increased-contrast preferences soften it. The stock bottom fade is removed while this layer is active, so the artwork reaches the composer edge; the composer card stays opaque.
- A soft, static halo around the composer on the blank new-session screen and active Chat views only; standalone non-chat views and embedded conversations keep the host composer surface. It follows the card, brightens slightly when the field has focus, and is hidden for reduced transparency. Increased contrast replaces it with a solid outline. The halo, caret, selection and focus ring read scheme-scoped variables, so the light scheme gets a quiet warm-cobalt outline instead of a dark-room glow.
- A universal compatibility layer instead of a per-plugin bridge: every `--dsw-*` token is complete in both schemes, so any plugin that consumes DSH tokens follows the theme, and the theme only sets host defaults a plugin page would inherit anyway (`accent-color` for native controls, `dialog::backdrop`, `mark`). Plugin CSS that hardcodes its own colors is not recolored by magic; there is no selector that can reach it.
- Native DSH typography, spacing and control placement are mostly left intact. The theme changes color, adds its illustrations and a small composer halo, caps chat prose at `78ch`, gives Markdown tables a header band, and strengthens composer focus states.

![The transparent chat artwork shown on pure black](docs/seabed-preview.webp)

![The light scene: the same whale and moon printed as ink on warm paper](art/hero-light.webp)

The stock click-triggered home whale is replaced by the theme's static scene while Abyssal Whale is active, so there is no second animation or overlapping artwork. The whale scene is shown on the blank standalone home. Active Chat views get the separate whale-tail artwork, with the rays and bubbles kept to the outer margins and transparency across the center so text stays legible. On full panes it sits along the bottom edge; on narrower and split panes the full image appears as a dim band above the composer. Other views and embedded conversations stay on the host base surface.

## Requirements and compatibility

- DeepSeek Harness `0.3.0-rc.4` Desktop on Windows 11 is the compatibility target. The manifest, installed client services, slots, token set and CSS hooks were audited against the packaged 0.3.0-rc.4 sources; the live visual review for this release is tracked in [`docs/visual-qa.md`](docs/visual-qa.md).
- The package declares `engines.dsh: "^0.3.0-rc.4"`.
- The palette layer uses the documented `ctx.theme.overrideTokens(source, { light, dark })` contract and reads no theme state. DSH resolves Light, Dark and System itself, sets `body[data-ds-dark-theme]` from the result, and the stylesheet switches artwork and chrome on that attribute.
- Earlier visual reviews used DSH `0.3.0-rc.2` Desktop on Windows 11. Other hosts and platforms have not been verified.
- Ultrawide layouts use pane container queries for wide landscape panes as described in [`docs/ultrawide.md`](docs/ultrawide.md); other pane shapes keep the original composition.

## Install

The package is published under the `@thestreamcode` npm scope. The earlier unscoped name
`dsh-abyssal-whale` is deprecated and stops at 1.6.2: an existing install should remove that bundle and
install `@thestreamcode/dsh-abyssal-whale` from npm to keep receiving updates.

### From npm (recommended)

1. Open **Plugins** in the DSH sidebar.
2. Choose **Add plugin**.
3. Enter the package name and start the installation:

   ```text
   @thestreamcode/dsh-abyssal-whale
   ```

4. Keep the installed bundle switched on.

The npm install is the updatable distribution. Opening **Plugins > Abyssal Whale** asks DSH to check the registry for newer compatible versions; the bundle page has a **Versions** section with **Check again** and **Update**. Update replaces the installed version in place, without a manual uninstall. DSH reports when a reload or restart is needed. This is an on-demand registry check, not a background auto-install. pnpm's configured release-age policy can delay a just-published version; it becomes available when that window passes.

### From a pinned Git commit (fallback)

1. Open **Plugins** in the DSH sidebar.
2. Choose **Add plugin**.
3. Paste the commit-pinned Git package spec for this release and start the installation:

   ```text
   github:TheStreamCode/deepseek-harness-theme-abyssal-whale#010121125e458fb674fc7492d71c2b45062b5006
   ```

4. Keep the installed bundle switched on.

Pinning the full 40-character commit makes the installation reproducible, but Git installs do not show the npm **Versions** section. To move to registry updates, remove the Git bundle and install `@thestreamcode/dsh-abyssal-whale` from npm. DSH's Discover view can update a Git bundle only through a configured plugin index that lists the newer commit.

### From a release

Download `thestreamcode-dsh-abyssal-whale-1.8.1.tgz` from [Releases](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases), extract it, and point **Add plugin** at the extracted `package` folder. A local clone of this repository can be selected the same way. Tarball and local-folder installs are not updatable through the Versions section.

The bundle has no runtime dependencies and no build step. It is installed and enabled by DSH but remains a normal third-party theme plugin: it makes no calls to any external service.

If the page was already open when the bundle was first installed and the theme has not appeared, reload it once. Later enable/disable changes follow DSH's live plugin updates.

## Using the theme

Enabling the bundle activates Abyssal Whale in both schemes. Choose **Light**, **Dark** or **System** in **Settings > General > Appearance** and the theme follows that choice immediately, including an operating-system scheme change while **System** is selected. The bundle never changes the Appearance preference, so switching the theme off returns DSH to its stock palette with your choice untouched.

Disabling the bundle removes the palette overrides, styles and artwork immediately. Re-enabling it restores exactly one palette layer and one artwork pair.

### Ultrawide layouts

On wide landscape panes, such as a 3440 × 1440 display, both decorative layers use the available width instead of sitting inside large gutters. The thresholds are identical in both schemes:

- **Chat artwork:** when the actual Chat pane is at least 1867 CSS px wide and its aspect ratio is between 1.95 and 2.5, `.dsh-aw-seabed` spans 100% of the pane instead of being capped at 1680 px and centered. The whale tail and manta rays at the sides then meet the sidebar edge and the outer edge of the window, while the transparent center keeps the transcript readable.
- **New-session hero:** when the scene box is at least 1269 CSS px wide in the same aspect window, a container query hides the original image and displays the wide derivative, which fills the pane. Both schemes ship that derivative (3104 × 1380), built from the same scene with the star field extended sideways using the artwork's own star sprites. The hero and chat artwork switch at their own width caps, so the two thresholds are intentionally different.

The queries use the actual scene box, so sidebar width, split panes and display scaling follow the available space. Narrower and compact panes, and 16:9, 16:10 or 32:9 panes outside the aspect window, keep the original layout and artwork. See [`docs/ultrawide.md`](docs/ultrawide.md) for the thresholds, the width matrix, bundle-size impact and verification notes.

## Palette

Dark: large surfaces are true black or very low luminance; bright pixels are reserved for text, state indicators and the small parts of the illustration that earn them.

| Role | Color |
| --- | --- |
| Base, sidebar, presentation stage | `#000000` |
| Raised surfaces | `#050d18`, `#081422`, `#0d2033` |
| Primary, secondary, tertiary text | `#eaf3ff`, `#b4c6dc`, `#8ca3bd` |
| DeepSeek-inspired cobalt, links, cyan highlight | `#4d6bfe`, `#78b7ff`, `#6ee7e3` |
| Success, warning, error, done | `#56d9a0`, `#efc46b`, `#ff7e8c`, `#b9a2ff` |

Light: warm paper, ink text and low-glare highlights. No surface reaches `#ffffff`, and the raised steps stay warm instead of drifting to grey.

| Role | Color |
| --- | --- |
| Base, raised surfaces, sidebar | `#f6f1e8`, `#fbf7ef`/`#fdfaf4`/`#fffdf9`, `#f0e9da` |
| Inset fields and code | `#efe8da` for fields and code blocks, `#f1eadc` for inline code, `#e7decd` for the code banner |
| Primary, secondary, tertiary, dimmed text | `#1d2b30`, `#44536a`, `#55647a`, `#54636f` |
| Sea-glass accent, links, deep accents | `#2f6f72`, `#24565a`, `#1f5a5e` |
| Success, warning (sand/gold), error, done | `#1b7a4e`, `#8a5a12`, `#a72a3b`, `#6b4fc8` |

Main semantic text/background, syntax and `label-dimmed` pairs are checked against WCAG AA in both schemes by the test suite. In DSH 0.3.0-rc.4 the host also uses `label-dimmed` for input placeholders, so the token is the dimmest label role in each palette while still meeting 4.5:1 on the main surfaces.

## Design notes

- The whale, moon, stars, emblem and chat artwork are generated for this theme by its maintainer using AI image tools, then cropped, resized, alpha-processed and embedded. See [`docs/artwork.md`](docs/artwork.md) for provenance and licensing. No DeepSeek logo file, opencode asset or third-party image is bundled.
- The light hero and the light chat artwork are separate renders authored by the maintainer in ComfyUI with the MiniMax-H3-Image edit model: the dark composition is repainted as sea-glass ink on warm paper, with a sand rim light and a gold moon. [`scripts/light-art.py`](scripts/light-art.py) then derives the two assets that follow from them, deterministically: the ultrawide companion (scene centred at pane height, margins filled with the artwork's own paper colour and star sprites) and the light emblem (the committed icon re-inked through a teal-to-sand luminance ramp, alpha preserved). No CSS filter is applied at runtime.
- The 1983 × 793 chat artwork is a second pixel-art layer with its own transparent alpha channel. Both schemes are embedded as WebP data URLs and kept in [`art/seabed.webp`](art/seabed.webp) and [`art/seabed-light.webp`](art/seabed-light.webp). The standard hero scene lives in [`art/hero.webp`](art/hero.webp) and [`art/hero-light.webp`](art/hero-light.webp); the ultrawide derivatives live in `art/hero-wide*.webp` and are used only by the ultrawide new-session source. The hero mark and plugin icon use the same transparent PNG data embedded in the bundle and exported as `icon.png` and `icon-light.png`. There are no external image requests, fonts, scripts or filters.
- Both artwork sets are injected into the bundle by [`scripts/embed-art.mjs`](scripts/embed-art.mjs); `scripts/check.mjs` fails when an embedded payload stops matching its file.
- The compatibility layer is universal by construction: it publishes the palette and sets only host defaults. The 1.7.x releases shipped a scoped bridge for the Free Search settings page; that bridge is gone, because plugin CSS that hardcodes colors cannot be recolored generically and a per-plugin bridge ages with every upstream release.
- The project was inspired by the pixel-art deep-sea direction shown in community themes and by [Harness Whale Wallpaper](https://github.com/HeShen-1/deepseek-whale-wallpaper), a separate live dot-matrix wallpaper plugin. That project is not a dependency and no code or assets from it are used here.
- The plugin icon is the whale emblem cropped, centered in a transparent square and sized to stay readable in Plugin Manager.

## Development

Requires Node.js 24. There are no dependencies to install. Scripts and tests are included in the published package, so the same checks run from an unpacked release tarball.

```sh
node scripts/check.mjs
node --test
```

`npm run validate` runs both. The tests load the real `client.js` through a small harness of the DSH module-loader contract and cover registration, the absence of a forced Appearance write, both palettes and their scheme-paired values, the two artwork sets, chat-art container rules, embedded and non-chat view scoping, the universal compatibility layer, cleanup and reapply, token coverage, and contrast in both schemes. CI runs the same checks on every push and pull request.

Refreshing the artwork:

```sh
python scripts/light-art.py     # derive the light set from the dark set (Pillow)
node scripts/embed-art.mjs      # write all eight data URLs into client.js
node scripts/check.mjs          # verify the embedded payloads match the files
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution scope and checks, [docs/visual-qa.md](docs/visual-qa.md) for the visual review checklist, and [CHANGELOG.md](CHANGELOG.md) for release history.

## Uninstall

Open **Plugins**, find **Abyssal Whale** and uninstall it. Removing the bundle restores the stock DSH palette and the stock home decoration, with the Appearance preference untouched.

## More DeepSeek Harness projects by TheStreamCode

Other unofficial projects from the same author:

- [Translator](https://github.com/TheStreamCode/dsh-translator) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-translator)): a Translator sidebar page that translates between 187 languages with the active chat model, streaming output and bounded rolling history.
- [Quick Search](https://github.com/TheStreamCode/dsh-search) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-search)): free-first web search with optional Exa, Tavily, Brave and Baidu Qianfan keys, keyless DuckDuckGo and Bing fallback, weather and scholar tools, and an API-key settings page.
- [Memory](https://github.com/TheStreamCode/dsh-memory) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-memory)): curated cross-session memory with one `memory` tool, automatic prompt recall and a sidebar page for editing notes.
- [Prompt Enhancer](https://github.com/TheStreamCode/dsh-prompt-enhancer) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-prompt-enhancer)): rewrites a composer draft with the chat model or a pinned model, using recent chat context, an editable system prompt and a sidebar page.
- [Pod](https://github.com/TheStreamCode/dsh-pod) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-pod)): a local crew of custom expert agents with direct chats, private memory, opt-in routines, Gaze 3D portraits, slash-command teams and native Agent Teams delegation.
- [Muse Code for DeepSeek Harness](https://github.com/TheStreamCode/dsh-muse-code) ([npm](https://www.npmjs.com/package/@thestreamcode/dsh-muse-code)): Meta Muse Code subscription provider and device-code sign-in for DeepSeek Harness.

## License

[MIT](LICENSE) © 2026 Michael Gasperini. Code, documentation and original artwork are released under MIT; see [`docs/artwork.md`](docs/artwork.md) for artwork provenance and the AI-generation note.

Security reports are handled privately as described in [SECURITY.md](SECURITY.md).

This is an unofficial community theme. It is not affiliated with or endorsed by DeepSeek. DeepSeek and DeepSeek Harness are trademarks of their respective owners.
