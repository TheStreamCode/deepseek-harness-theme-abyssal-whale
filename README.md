# Abyssal Whale: DeepSeek Harness theme

[![CI](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/TheStreamCode/deepseek-harness-theme-abyssal-whale?display_name=tag)](https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-4d6bfe.svg)](LICENSE)

![Abyssal Whale cover: a pixel-art whale beneath a bright moon and aurora, with manta rays](assets/cover.webp)

**Abyssal Whale is an unofficial DeepSeek Harness theme: a static pixel-art dark and light theme with original whale artwork.** It follows the DSH Appearance setting, with an OLED-true black dark scheme and a warm-paper light scheme. The bundle adds original whale artwork to the blank home screen, a whale-tail and manta backdrop behind active chats, a soft composer halo and a complete semantic palette for both schemes.

Nothing moves on its own: no canvas or WebGL loop runs, and the theme makes no network requests. It is not affiliated with or endorsed by DeepSeek; see [TRADEMARKS.md](TRADEMARKS.md).

## Install

1. Open **Plugins** in the DSH sidebar.
2. Choose **Add plugin**.
3. Enter the package name and start the installation:

   ```text
   @thestreamcode/dsh-abyssal-whale
   ```

4. Keep the installed bundle switched on.

The earlier unscoped name `dsh-abyssal-whale` is deprecated and stops at 1.6.2; remove that bundle and install `@thestreamcode/dsh-abyssal-whale` to keep receiving updates.

Opening **Plugins > Abyssal Whale** asks DSH to check the registry for newer compatible versions; the bundle page has a **Versions** section with **Check again** and **Update**. Update replaces the installed version in place. This is an on-demand registry check, not a background auto-install. pnpm's configured release-age policy can delay a just-published version; it becomes available when that window passes.

For a pinned Git commit, a release tarball or a local folder, follow [the install fallbacks](docs/GUIDE.md#install). Local and Git installs are not updatable through the **Versions** section. There are no runtime dependencies and no build step.

## Quick start

1. Install and enable the bundle. If the page was already open and the theme has not appeared, reload it once.
2. Choose **Light**, **Dark** or **System** in **Settings > General > Appearance**. The theme follows that choice immediately.
3. Open a blank new session to see the home scene, then open a chat to see the whale-tail backdrop and composer halo.
4. To remove the theme, uninstall the bundle; the stock palette returns with your Appearance preference untouched.

The full guide, previews, palette tables and design notes are in [docs/GUIDE.md](docs/GUIDE.md).

## Features

- Two complete palettes for the public DSH token contract: OLED-true black dark and warm-paper light with no pure white and no glow.
- Semantic colors in both schemes for text, borders, buttons, inputs, sidebar, settings cards, menus, bubbles, code, diffs, JSON tree, charts, tooltips, scrollbars, focus ring and Shiki syntax.
- Original pixel-art whale, star field and pixel moon on the blank home, with a matching compact whale mark and plugin icon.
- A second original pixel-art layer in active Chat views with manta rays, a whale fluke, bubbles and sparse stars, anchored behind the transcript and composer.
- Container-aware placement: a full chat pane keeps the side composition, while narrower and split panes move a lower-opacity band above the composer.
- A soft static halo around the composer on the blank new-session screen and active Chat views, with reduced-transparency and increased-contrast fallbacks.
- A universal token layer, so plugins that consume DSH tokens follow the theme; no per-plugin bridge is needed.
- Native DSH typography and spacing largely untouched, with chat prose capped at `78ch` and a faint header band on Markdown tables.

## Requirements and compatibility

- DeepSeek Harness `0.4.0-rc.1` (0.4.x); the package declares `engines.dsh: "^0.4.0-rc.1"`.
- Node.js 24 or newer for development only; there are no runtime dependencies and no build step.
- Compatibility target: DSH `0.4.0-rc.1` Web on Windows 11. Other hosts and platforms have not been verified.
- The palette uses the documented `ctx.theme.overrideTokens(source, { light, dark })` contract and reads no theme state.
- The theme occupies the single `conversation.hero.brand.mark` slot; enable one full theme at a time to avoid a single-slot conflict.

## Configuration

The theme has no settings page and no configuration keys. It follows DSH's own Appearance setting and never writes it.

| Setting | Default | Meaning |
| --- | --- | --- |
| Appearance | System | DSH resolves Light, Dark or System; the theme follows it immediately. |
| Bundle state | Enabled after install | Disabling removes palette overrides, styles and artwork immediately. |
| Ultrawide thresholds | Container-driven | Wide landscape panes switch to the full-width composition as described in [`docs/ultrawide.md`](docs/ultrawide.md). |

## Privacy and security

The theme makes no network requests, collects no telemetry and stores no data. Both artwork sets are embedded in the client bundle as optimized image data; there are no external images, fonts or scripts. The theme only sets color tokens, styles and host defaults and never changes the Appearance preference. See [SECURITY.md](SECURITY.md) for private vulnerability reporting.

## Troubleshooting

- **The theme did not apply after install.** Reload the page once; later enable and disable changes follow DSH's live plugin updates.
- **A plugin page shows its own colors.** Plugin CSS that hardcodes colors is not recolored; only tokens consumed from DSH follow the theme.
- **The chat artwork is missing.** Reduced-transparency preferences hide it, and narrow or split panes use the compact band. Check **Settings > General > Appearance** and accessibility preferences.
- **The theme looks like the stock palette.** Confirm the bundle is enabled and no older `dsh-abyssal-whale` install is active; the two bundles do not stack.

## Development

Requires Node.js 24. There are no dependencies to install.

```sh
node scripts/check.mjs
node --test
```

`npm run validate` runs both. The tests load the real `client.js` through the DSH module-loader contract and cover registration, the absence of a forced Appearance write, both palettes, artwork sets, container rules, scoping, cleanup and reapply, token coverage and contrast. See [docs/GUIDE.md](docs/GUIDE.md) for artwork refresh steps, [`docs/artwork.md`](docs/artwork.md) for provenance, [`docs/ultrawide.md`](docs/ultrawide.md) for layout thresholds and [docs/visual-qa.md](docs/visual-qa.md) for the visual review checklist.

## Support

Usage questions belong in GitHub Discussions; defects belong in GitHub Issues. See [SUPPORT.md](SUPPORT.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for scope, checks and artwork rules. Release history is in [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © 2026 Michael Gasperini. Code, documentation and original artwork are released under MIT; see [docs/artwork.md](docs/artwork.md) for artwork provenance and the AI-generation note.

Maintained by Michael Gasperini (Mikesoft).
