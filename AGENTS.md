# Agent instructions

Repository: deepseek-harness-theme-abyssal-whale
Maintainer: Michael Gasperini (Mikesoft)

Abyssal Whale is an unofficial DeepSeek Harness theme plugin: a static pixel-art theme with an
OLED-true black dark scheme and a warm-paper light scheme. The Host half is a no-op seat; the
Client half registers the theme tokens and embeds all artwork.

## Layout

- `index.js` - Host seat required by the bundle contract.
- `client.js` - generated bundle: palette overrides, styles and embedded artwork data URLs. Never
  edit the embedded payloads by hand; regenerate them with `node scripts/embed-art.mjs`.
- `art/` - source artwork for both schemes; `docs/` - previews and reference documentation.
- `scripts/check.mjs` - manifest, docs, assets and embedded-payload checks.
- `scripts/light-art.py`, `scripts/embed-art.mjs` - artwork derivation and embedding.
- `tests/` - `node:test` suite; new behavior needs a test.
- `.github/workflows/` - CI and trusted publishing; do not weaken checks or permissions.

## Commands

```sh
node scripts/check.mjs
node --test
```

`npm run validate` runs both. Requires Node.js 24; there are no dependencies to install.

## Constraints

- Keep changes focused; no runtime dependencies, no network requests, no timers or animation loops.
- The theme must follow DSH's Appearance setting and never write the user's preference (`setTheme`).
- Every overridden token needs both a light and a dark value.
- Both schemes ship their own artwork; do not invert dark art with runtime CSS filters.
- Embedded payloads in `client.js` must match the files under `art/` and the icon files.
- Public documentation, comments and commit messages are in English (US). Internal process
  narration and dated QA status logs are not published; keep `docs/visual-qa.md` timeless.
- Do not publish previews containing personal session names or messages.
- Update `CHANGELOG.md` for user-facing changes. Releases are tag-driven; do not create tags or
  publish packages. Run the checks above before proposing a change.
