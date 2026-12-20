# Abyssal Whale: DeepSeek Harness theme

[![CI](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/TheStreamCode/deepseek-harness-theme-abyssal-whale?display_name=tag)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-4d6bfe.svg)](LICENSE)

![Abyssal Whale cover: a pixel-art whale beneath a bright moon and aurora, with manta rays](assets/cover.webp)

**Abyssal Whale is an unofficial DeepSeek Harness plugin and theme: a static, OLED-first pixel-art dark theme for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH).** It ships as an installable DeepSeek Harness theme plugin bundle with true-black surfaces, deep cobalt light, original pixel-art whale artwork on the blank home screen, a whale-tail and manta backdrop behind active chats, a soft composer halo, and matching Free Search settings surfaces.

![Abyssal Whale applied to the DeepSeek Harness home screen](docs/preview.webp)

![Abyssal Whale active chat preview with sample English content and a soft halo around the composer](docs/chat-preview.webp)

The home and chat previews are illustrative screenshots with sample English content. No personal session names or messages are shown.

Nothing moves on its own. No canvas or WebGL loop runs, and the theme makes no network requests. The artwork is embedded directly in the client bundle as optimized image data.

## At a glance

| | |
| --- | --- |
| Package | `@thestreamcode/dsh-abyssal-whale` 1.7.0 |
| Distribution | npm (`@thestreamcode/dsh-abyssal-whale`), with GitHub and tarball fallbacks |
| Type | DeepSeek Harness theme plugin bundle (Client UI + no-op Host seat) |
| Style | Dark only, static, OLED-first, original pixel art |
| Compatibility audited | DSH `0.3.0-rc.4` Desktop on Windows 11 (static contract audit; live visual review pending) |
| Optional UI bridge | Free Search plugin `1.2.2` settings page |
| Runtime dependencies | None |
| Network calls | None |

## What it changes

- A true-black `#000000` base, pure-black sidebar and OLED-friendly blue-black raised surfaces.
- A complete dark semantic palette for DSH: text, borders, buttons, inputs, sidebar, onboarding, settings cards, menus, bubbles, code, diffs, JSON tree, charts, tooltips, scrollbars, focus ring, Shiki syntax colors and the sidebar glass tokens used on macOS.
- An original pixel-art whale, star field and pixel moon on the blank home, with a matching compact whale mark before the headline and a matching plugin icon.
- A second original pixel-art layer in active Chat views: two manta rays on the left, a whale's fluke entering from the bottom right, bubbles and sparse stars. It is dimmed, static and anchored behind the transcript and composer.
- Container-aware placement for the chat artwork: a full Chat pane keeps the side composition, while a narrower or split pane moves a lower-opacity version above the composer. Reduced-transparency preferences hide it, and increased-contrast preferences soften it. The stock bottom fade is removed while this layer is active, so the artwork reaches the composer edge; the composer card stays opaque.
- A soft, static blue halo around the composer on the blank new-session screen and active Chat views only; standalone non-chat views and embedded conversations keep the host composer surface. It follows the card, brightens slightly when the field has focus, and is hidden for reduced transparency. Increased contrast replaces it with a solid outline. No animation or extra script is used.
- Cobalt caret and text selection, plus visible focus rings and a subtle hover brightening for composer controls.
- A scoped palette bridge for the optional **Free Search** settings page (`dsh-free-search` 1.2.2): its cards, inputs, pills, buttons, badges, dropdowns, tooltips, activity rows and compact navigation use the same navy and cobalt palette instead of the plugin's hard-coded neutral grays. Its layout, controls and own motion are unchanged.
- Native DSH typography, spacing and control placement are left intact. The theme changes color, adds its illustrations and a small composer halo, and strengthens composer focus states.

![The transparent chat artwork shown on pure black](docs/seabed-preview.webp)

The stock click-triggered home whale is replaced by the theme's static scene while Abyssal Whale is active, so there is no second animation or overlapping artwork. The whale scene is shown on the blank standalone home. Active Chat views get the separate whale-tail artwork, with the rays and bubbles kept to the outer margins and transparency across the center so text stays legible. On full panes it sits along the bottom edge; on narrower and split panes the full image appears as a dim band above the composer. Other views and embedded conversations stay on pure black.

## Requirements and compatibility

- DeepSeek Harness `0.3.0-rc.4` Desktop on Windows 11 is the compatibility target. The manifest, installed client services, slots, token set and CSS hooks were audited against the packaged 0.3.0-rc.4 sources; the live visual review for this release is tracked in [`docs/visual-qa.md`](docs/visual-qa.md).
- The package declares `engines.dsh: "^0.3.0-rc.4"`.
- Optional compatibility bridge: Free Search plugin `1.2.2`. Its published package was checked against the bridge: every rule that sets a literal color has a matching bridge selector. It targets that version's namespaced classes and changes only colors. If Free Search changes its markup, the bridge may need an update; without Free Search the rest of the theme works unchanged.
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
   github:TheStreamCode/deepseek-harness-theme-abyssal-whale#c7ceb58ffca2714b7a1085ca5b09f837ac866a8f
   ```

4. Keep the installed bundle switched on.

Pinning the full 40-character commit makes the installation reproducible, but Git installs do not show the npm **Versions** section. To move to registry updates, remove the Git bundle and install `@thestreamcode/dsh-abyssal-whale` from npm. DSH's Discover view can update a Git bundle only through a configured plugin index that lists the newer commit.

### From a release

Download `thestreamcode-dsh-abyssal-whale-1.7.0.tgz` from [Releases](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases), extract it, and point **Add plugin** at the extracted `package` folder. A local clone of this repository can be selected the same way. Tarball and local-folder installs are not updatable through the Versions section.

The bundle has no runtime dependencies and no build step. It is installed and enabled by DSH but remains a normal third-party theme plugin: it makes no calls to any external service.

If the page was already open when the bundle was first installed and the theme has not appeared, reload it once. Later enable/disable changes follow DSH's live plugin updates.

## Using the theme

Enabling the bundle activates Abyssal Whale. Disabling it removes the palette overrides, styles and artwork immediately and returns DSH to its stock dark appearance, from which Appearance can be used normally again.

DSH's Appearance setting persists only its built-in `light`, `dark` and `system` choices; it does not store third-party theme IDs. For that reason Abyssal Whale is implemented as a palette override layer and **enforces dark while enabled**. It does not add a fourth card to Appearance. While enabled, DSH's built-in Dark preference is forced and persisted, and choosing Light or System is overridden until the bundle is switched off in **Plugins**. Disabling the bundle leaves the built-in preference on Dark; choose another option in Appearance if wanted.

### Ultrawide layouts

On wide landscape panes, such as a 3440 × 1440 display, both decorative layers use the available width instead of sitting inside large black gutters:

- **Chat artwork:** when the actual Chat pane is at least 1867 CSS px wide and its aspect ratio is between 1.95 and 2.5, `.dsh-aw-seabed` spans 100% of the pane instead of being capped at 1680 px and centered. The whale tail and manta rays at the sides then meet the sidebar edge and the outer edge of the window, while the transparent center keeps the transcript readable.
- **New-session hero:** when the scene box is at least 1269 CSS px wide in the same aspect window, a container query hides the original image and displays [`art/hero-wide.webp`](art/hero-wide.webp), which fills the pane. This 3104 × 1380 derivative of the original scene keeps the whale, moon and bubbles intact and extends the star field sideways with the artwork's own star sprites. The hero and chat artwork switch at their own width caps, so the two thresholds are intentionally different.

The queries use the actual scene box, so sidebar width, split panes and display scaling follow the available space. Narrower and compact panes, and 16:9, 16:10 or 32:9 panes outside the aspect window, keep the original layout and artwork. See [`docs/ultrawide.md`](docs/ultrawide.md) for the thresholds, the width matrix, bundle-size impact and verification notes.

## Palette

| Role | Color |
| --- | --- |
| Base, sidebar, presentation stage | `#000000` |
| Raised surfaces | `#050d18`, `#081422`, `#0d2033` |
| Primary, secondary, tertiary text | `#eaf3ff`, `#b4c6dc`, `#8ca3bd` |
| DeepSeek-inspired cobalt, links, cyan highlight | `#4d6bfe`, `#78b7ff`, `#6ee7e3` |
| Success, warning, error, done | `#56d9a0`, `#efc46b`, `#ff7e8c`, `#b9a2ff` |

Large surfaces are true black or very low luminance. Bright pixels are reserved for text, state indicators and the small parts of the illustration that earn them. Main semantic text/background, syntax and `label-dimmed` pairs are checked against WCAG AA in the test suite. In DSH 0.3.0-rc.4 the host also uses `label-dimmed` for input placeholders, so the token is the dimmest label role while still meeting 4.5:1 on the main surfaces.

## Design notes

- The whale, moon, stars, emblem and chat artwork are generated for this theme by its maintainer using AI image tools, then cropped, resized, alpha-processed and embedded. See [`docs/artwork.md`](docs/artwork.md) for provenance and licensing. No DeepSeek logo file, opencode asset or third-party image is bundled.
- The 1983 × 793 chat artwork is a second pixel-art layer with its own transparent alpha channel. It is embedded as a WebP data URL and kept in [`art/seabed.webp`](art/seabed.webp). The standard hero scene lives in [`art/hero.webp`](art/hero.webp); its ultrawide derivative lives in [`art/hero-wide.webp`](art/hero-wide.webp) and is used only by the ultrawide new-session source. The hero mark and plugin icon use the same transparent PNG data embedded in the bundle and exported as `icon.png`. There are no external image requests, fonts, scripts or filters.
- The Free Search palette bridge is part of the same self-contained stylesheet. It restates only color-bearing declarations under `body .dshfs-*` and `body .dsfs-act-*` selectors with stronger scoping than the plugin's own rules. It does not patch or copy the installed plugin, add dependencies, or introduce motion.
- The project was inspired by the pixel-art deep-sea direction shown in community themes and by [Harness Whale Wallpaper](https://github.com/HeShen-1/deepseek-whale-wallpaper), a separate live dot-matrix wallpaper plugin. That project is not a dependency and no code or assets from it are used here.
- The plugin icon is the whale emblem cropped, centered in a transparent square and sized to stay readable in Plugin Manager.

## Development

Requires Node.js 24. There are no dependencies to install. Scripts and tests are included in the published package, so the same checks run from an unpacked release tarball.

```sh
node scripts/check.mjs
node --test
```

`npm run validate` runs both. The tests load the real `client.js` through a small harness of the DSH module-loader contract and cover registration, theme enforcement, the static artwork, chat-art container rules, embedded and non-chat view scoping, the Free Search palette bridge, cleanup and reapply, token coverage, contrast and manifest constraints. CI runs the same checks on every push and pull request.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution scope and checks, [docs/visual-qa.md](docs/visual-qa.md) for the visual review checklist, and [CHANGELOG.md](CHANGELOG.md) for release history.

## Uninstall

Open **Plugins**, find **Abyssal Whale** and uninstall it. Removing the bundle restores the stock DSH palette and the stock home decoration. The built-in appearance preference remains dark; choose another option in Appearance if wanted.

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
