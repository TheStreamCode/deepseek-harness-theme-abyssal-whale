# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses [Semantic Versioning](https://semver.org/).

## [1.9.1] - 2026-12-29

### Changed

- Removed the unnecessary `dsh.client.immediately` stage-one prefetch so the client bundle can run under DSH script isolation.
- The npm package now includes the repository documents its validation requires (`.github`, `.editorconfig`, `screenshots.json`, `AGENTS.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `TRADEMARKS.md`), so `npm run validate` passes from the unpacked tarball. README notes that the theme occupies the single `conversation.hero.brand.mark` slot.

## [1.9.0] - 2026-12-28

### Changed

- DSH `0.4.0-rc.1` compatibility: `engines.dsh` is now `^0.4.0-rc.1`, the upstream semantic-token snapshot is refreshed from DSH 0.4's theme stylesheet, and documentation targets the 0.4 Web UI.
- CI workflows use `actions/checkout@v7` and `actions/setup-node@v7`.

## [1.8.1] - 2026-12-21

### Fixed

- Light scheme user messages: the bubble fill moved from `#e7efec` to `#dce9e3` and the highlight to `#c6dbd3`, plus a hairline outline. The bubble edge is now visible on the warm paper without changing its box.
- Light scheme code: the code block and Shiki background moved from `#f4eee2` to `#efe8da`, and the banner to `#e7decd`. The code surface is now distinct from the `#f6f1e8` page instead of blending into it.
- Compact chat artwork in Light: below 920 px the seabed now sits at `bottom: 118px` with `opacity: 0.32` (116 px and 0.30 below 520 px), so it stays behind the transcript and action row instead of under them. Dark keeps the previous 0.48/150 px treatment.
- Idle send button in Dark: `[data-composer-card] button[aria-busy="false"]:disabled` now uses the neutral interactive fill and the dimmed label instead of a saturated blue at 40% opacity.

### Changed

- Chat Markdown tables get a faint header band through `--dsw-alias-interactive-bg-hover`, which keeps the header scannable over the artwork.
- Chat prose is capped at `78ch` for paragraphs and list items; tables, code blocks and images keep the full transcript column.
- Settings section headers use `--dsw-alias-label-secondary` instead of the dimmer tertiary label.

## [1.8.0] - 2026-12-20

### Added

- Light scheme: a complete warm-paper palette for every overridden token (base `#f6f1e8`, raised surfaces up to `#fffdf9`, sea-glass teal ink, sand highlights). No light surface reaches pure white, so large areas keep a low glare level on an OLED panel, and the whole ramp stays warm instead of drifting to neutral grey.
- Light artwork set: the hero and the transparent chat layer are re-rendered authoring passes on the dark composition (ComfyUI, MiniMax-H3-Image edit), painted as sea-glass ink on warm paper with a sand rim light and a gold moon. `scripts/light-art.py` derives the ultrawide companion and the re-inked emblem from them, so the set stays reproducible.
- Light preview screenshots for the README: `docs/preview-light.webp` and `docs/chat-preview-light.webp`, 1600 × 1000 renders with sample English text, next to the existing dark pair.
- `scripts/embed-art.mjs`, the single supported way to write the eight data URLs into `client.js`; `scripts/check.mjs` now verifies all eight embedded payloads against their files.
- A universal compatibility layer in place of the per-plugin bridge: `accent-color`, `dialog::backdrop` and `mark` for any plugin surface, on top of a token set that is complete in both schemes.

### Changed

- The theme follows the DSH Appearance setting. It no longer forces and persists the Dark preference, no longer reacts to `theme/change`, and no longer writes the preference at all; Light, Dark and System now resolve through the host.
- The palette layer still uses one `overrideTokens` call, but each token now carries a real light value instead of mirroring its dark value.
- The composer halo, caret, text selection and focus ring read scheme-scoped custom properties, so the light scheme gets a sea-glass edge instead of a dark-room glow. The focused caret and selection in light use `#24565a` and low-alpha teal.
- The artwork switch is CSS-only: both sets stay mounted and the `body[data-ds-dark-theme]` attribute the host maintains decides which one paints, so no extra render or listener is added.

### Fixed

- Light-scheme readability: label, syntax, diff, tooltip and toast pairs are asserted against WCAG AA in both palettes rather than only in the dark one.

### Removed

- The Free Search `1.2.2` palette bridge. It was scoped to one plugin's class names and could not follow a second scheme; plugin CSS that hardcodes colors is not recolored by the theme, and the README now says so.

## [1.7.2] - 2026-12-20

### Fixed

- README version references and the release tarball name match 1.7.2. No code change.

## [1.7.1] - 2026-12-20

### Fixed

- `cordis.patch.yml` declared the theme row name at the wrong indentation, so the bundle installed but its plugin entry failed validation with `name is required` and did not mount. The row is correctly nested again, and the manifest check now asserts the exact patch structure instead of accepting any indented name line.

## [1.7.0] - 2026-12-20

### Changed

- Package renamed from `dsh-abyssal-whale` to `@thestreamcode/dsh-abyssal-whale` so the theme shares the scope of the other TheStreamCode DSH plugins. The published code is the 1.6.2 code; only the package name, the Cordis module name and the Client module id changed. The unscoped package is deprecated and no longer receives updates.
- The publish workflow reads the package name from `package.json` instead of hardcoding it.

## [1.6.2] - 2026-12-20

### Fixed

- Scoped the composer-seat fade removal and scroll-box positioning to standalone Chat views that actually show the seabed. Embedded conversations and non-chat conversation views again keep DSH's stock composer-seat gradient.
- Scoped the composer glow to the home hero phase and to Chat views with a live chat flow. Standalone trajectory/review views and the transient settling phase no longer show a halo or theme elevation tint around a composer with no artwork behind it. Reduced-transparency and increased-contrast fallbacks follow the same scopes.
- Raised `--dsw-alias-label-dimmed` from `#50657d` to `#768ea8` so input placeholders that DSH 0.3.0-rc.4 colors with that token meet WCAG AA on the theme's main surfaces. It remains the dimmest label token.

### Changed

- Compatibility audited against DSH `0.3.0-rc.4`; `engines.dsh` is now `^0.3.0-rc.4`. The token snapshot was relabelled for rc.4 with no token additions or removals.
- Added regression tests for chat-only scoping (including every composer glow selector), theme reapply after disposal and `label-dimmed` contrast.

## [1.6.1] - 2026-12-19

### Added

- Original pixel-art cover artwork at the top of the README (`assets/cover.webp`), included in the npm package.

## [1.6.0] - 2026-12-17

### Added

- Static cobalt glow around the composer on both the blank new-session screen and active Chat views. The halo brightens slightly on focus, respects reduced-transparency and increased-contrast preferences, and uses no animation or script.
- Cobalt caret and text selection, visible focus rings for composer controls, and a subtle hover brightening.
- A neutral English chat preview for the README. The existing home preview was refreshed with the composer halo; both are illustrative renders with sample content and no personal session data.

### Changed

- Raised compact chat-artwork opacity from 0.34 to 0.48 at 920 px and below, and from 0.30 to 0.42 at 520 px and below.

## [1.5.1] - 2026-12-16

### Changed

- npm releases are now published by GitHub Actions through OIDC trusted publishing. Pushing a `v*` tag validates the tagged tree and publishes it to npm, with provenance and without a stored npm token or an interactive OTP. The workflow is `.github/workflows/publish.yml`.

## [1.5.0] - 2026-12-16

### Changed

- Replaced the chat backdrop with a new 1983 × 793 pixel-art illustration: two manta rays on the left, a whale's fluke entering from the bottom right, bubbles and sparse stars around a transparent center. The embedded WebP is 108,206 bytes, down from 191,654 bytes.
- Removed the stock composer-seat fade across the chat artwork while Abyssal Whale's chat layer is active. The fade override is scoped to `[data-composer-seat][data-conversation-region="composer"]` inside the themed chat; the opaque composer card and all text styles are unchanged.
- Updated the README preview and the artwork provenance wording.

## [1.4.1] - 2026-12-16

### Changed

- Published the bundle on npm as `dsh-abyssal-whale`. Install it from the registry to let DSH's built-in **Versions** section check for newer compatible releases and update in place.
- README install steps now recommend npm and explain the DSH update flow. The commit-pinned Git and tarball installs remain available as fallbacks, but they do not get the registry version list.

## [1.4.0] - 2026-12-16

### Added

- Ultrawide layout support for wide landscape panes. When the actual Chat pane is at least 1867 CSS px wide with an aspect ratio from 1.95 to 2.5, the seabed spans the whole pane, so the side kelp, coral and jellyfish meet the pane edges instead of leaving wide black gutters. A container query switches the new-session hero from the standard 1672 × 941 image to `art/hero-wide.webp` (3104 × 1380) once the scene box reaches 1269 CSS px inside the same aspect window. The star-field derivative keeps the whale, moon and bubbles undistorted. Both layers use their own scene-box width caps; narrower, compact, 16:9 and 32:9 panes keep the original layout. The width matrix, thresholds and bundle-size impact are documented in `docs/ultrawide.md`; validation and the visual review in `docs/visual-qa.md` were updated accordingly.

## [1.3.1] - 2026-12-15

### Added

- Explicit artwork provenance and licensing note in `docs/artwork.md`: images were generated by the maintainer with AI tools, then prepared for the theme, and are offered under the project's MIT terms to the extent rights subsist.
- README and contribution guidance now link the artwork note and welcome artwork improvements under the same license.

## [1.3.0] - 2026-12-15

### Changed

- Replaced the procedural chat seabed with supplied pixel-art artwork: richer coral fans, kelp, a manta ray, jellyfish, sea grass, starfish, shells and rippled seabed, still transparent across the center.
- Kept the 1983 × 793 canvas and its alpha channel, optimized to a 191.7 KB WebP data URL embedded in the client bundle.
- Updated the README seabed preview and validation so the VP8X/ALPH container and canvas size are checked explicitly.

## [1.2.0] - 2026-12-15

### Added

- Palette bridge for the optional Free Search settings UI (`dsh-free-search` 1.2.2): navy surfaces, cobalt controls, focus rings, badges, activity rows and compact navigation now match the theme instead of using hard-coded neutral grays.
- Container queries for the seabed: full Chat panes keep the corner panorama, while narrower and split panes move a dimmer seabed above the composer.
- Accessibility fallbacks that hide the decorative seabed when reduced transparency is requested and soften it for increased contrast.
- Visual QA checklist in `docs/visual-qa.md`.

### Changed

- Moved the manta ray further into the outer margin to clear the transcript column.
- Regenerated the embedded seabed artwork and README preview.

## [1.1.0] - 2026-12-15

### Added

- Transparent, static 1800 × 720 pixel-art seabed behind active Chat views, with kelp, coral, jellyfish, a manta ray, starfish and rippled sand kept to the outer margins and bottom edge.
- Responsive crop for narrower windows and reduced opacity so the transcript stays readable.

### Changed

- Extended the plugin description and README with the chat backdrop and a preview of the artwork.
- Added validation and tests for the embedded seabed asset and its static presentation.

## [1.0.0] - 2026-12-15

### Added

- Initial public release of Abyssal Whale, a static OLED-first pixel-art theme plugin for DeepSeek Harness `0.3.0-rc.2`.
- True-black surfaces and a full dark semantic palette covering DSH UI, syntax, onboarding, settings and sidebar glass tokens.
- Original static whale scene on the blank home, matching hero mark and transparent plugin icon, embedded in the bundle with no runtime requests.
- Node test suite, manifest and asset checks, GitHub Actions CI, screenshots and installation documentation.

[1.6.2]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/compare/v1.6.1...v1.6.2
[1.6.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.6.0
[1.5.1]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.5.1
[1.5.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.5.0
[1.4.1]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.4.1
[1.4.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.4.0
[1.3.1]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.3.1
[1.3.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.3.0
[1.2.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.2.0
[1.1.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.1.0
[1.0.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.0.0
