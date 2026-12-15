# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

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

[Unreleased]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.3.0
[1.2.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.2.0
[1.1.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.1.0
[1.0.0]: https://github.com/TheStreamCode/deepseek-harness-theme-abyssal-whale/releases/tag/v1.0.0
