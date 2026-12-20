# Contributing to Abyssal Whale

Thanks for helping improve the theme. Bug reports, compatibility updates and focused palette refinements are welcome.

## Scope

Abyssal Whale is intentionally a static DSH theme with both palettes and no appearance override. Changes should preserve that scope:

- no animations, timers, canvas/WebGL layers, pointer tracking or wallpaper mode;
- no runtime dependencies, remote assets, custom fonts or network requests;
- no modifications to DSH core files or private DOM selectors;
- no copied official DeepSeek artwork or third-party theme assets.

Every palette token needs a light and a dark value, and light values must stay warm and below full-white luminance. Palette, accessibility, DSH token compatibility, documentation and test improvements are in scope. Per-plugin color bridges are not: a plugin follows the theme when it reads the `--dsw-*` tokens, and hardcoded plugin CSS is that plugin's concern.

## Development

Use Node.js 24. There is nothing to install.

```sh
node scripts/check.mjs
node --test
```

`npm run validate` runs both checks. Please also check any visual change in the real DSH Desktop or Web client with the theme enabled, following [`docs/visual-qa.md`](docs/visual-qa.md). Include the DSH version, operating system and window size in the pull request description.

When a DSH update adds semantic theme tokens, update [`tests/upstream-theme-tokens.json`](tests/upstream-theme-tokens.json) from the target version's installed theme stylesheets, add the matching palette entries in `client.js`, and update the compatibility section of the README.

## Pull requests

- Open an issue before larger palette or behavior changes.
- Keep a pull request focused on one concern.
- Update `CHANGELOG.md` for user-facing changes.
- Screenshots must use neutral content and must not include private session titles, paths or other personal data.
- Do not weaken tests or validation to make a change pass.

## Releases

Update the version and changelog, run `npm run validate`, push the release commit and tag. A pushed `v*` tag runs `.github/workflows/publish.yml`, which validates the tagged tree and publishes it to npm through GitHub Actions OIDC trusted publishing. No npm token is stored in the repository. Configure the package's trusted publisher for workflow `publish.yml` in repository `TheStreamCode/deepseek-harness-theme-abyssal-whale`; use `npm trust github` or the package settings on npmjs.com if the workflow filename changes. The workflow can also be dispatched with an existing tag. After npm accepts the version, create the GitHub release with its tarball and notes. DSH users installed from npm get the new version through the built-in **Versions** section.

## License

By contributing code, documentation or artwork, you agree that your contributions are licensed under the [MIT License](LICENSE). See [`docs/artwork.md`](docs/artwork.md) for artwork provenance and scope.
