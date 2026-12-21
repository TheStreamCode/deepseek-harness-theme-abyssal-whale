# Visual QA

Automated checks prove the manifest contract, token coverage, contrast ratios, static behavior and embedded assets. They cannot judge whether artwork competes with text, whether a plugin surface still has an off-palette panel, or how a layout behaves inside a split pane. This checklist records those manual reviews.

## Last review

- **Date:** 2026-12-15
- **Theme:** Abyssal Whale 1.3.1
- **Host:** DeepSeek Harness `0.3.0-rc.2` Desktop, Windows 11, 150% display scaling
- **Optional UI observed in profile:** Free Search plugin `1.2.2`

## Status

| Surface | Status | Notes |
| --- | --- | --- |
| Blank standalone home | Verified in 1.1.0; render path unchanged | Whale scene, moon, hero mark and plugin icon render on true black. 1.3.0 keeps the same frame branch and tests it. |
| Active Chat, full pane | Verified in 1.3.0 live and in the local render harness | The 1983 × 793 seabed was reviewed in DSH Desktop at 2525 × 1225 and in the local render harness at 1906 × 1225: bubbles, kelp, manta, coral, jellyfish and the seabed clear the transcript column; the composer sits over the bottom edge. |
| Active Chat, split/narrow pane | Layout verified in 1.2.0; 1.3.0 artwork reviewed in the local render harness | In a 2618 × 1225 desktop window with the browser pane open, the compact seabed appeared above the composer at reduced opacity. The new artwork was also reviewed at 1100 × 900; message text remained readable. |
| Free Search settings, main page | Verified in 1.2.0 | Engine pills, summary panel, inputs, badges, footer buttons and the section rail matched the navy/cobalt palette instead of neutral gray. |
| Free Search dropdowns, tooltips, activity rows | Styles bridged and unit-checked; states not all opened manually | Covers `.dshfs-*` controls and `.dsfs-act-*` rows in the color bridge. Review again after upgrading Free Search. |
| Plugins list and plugin detail | Verified in 1.1.0; not rechecked in 1.3.0 | Icon, metadata, README preview and tuned palette rendered correctly. |
| Reduced transparency / increased contrast | CSS paths present; not manually toggled | `prefers-reduced-transparency: reduce` hides the seabed; `prefers-contrast: more` lowers its opacity. |
| Seabed alpha asset | Verified in 1.3.0 | 1983 × 793 VP8X/ALPH WebP, 191,654 bytes; transparent background and anti-aliased edges were checked against the supplied PNG. |
| Code blocks, diffs, JSON tree, charts | Automated token and contrast checks only | Not manually reviewed in 1.3.0. |
| Onboarding, general settings, hovercards, dialogs | Token coverage only | Not manually reviewed in 1.3.0. |
| Embedded conversations and non-Chat views | Hidden by CSS; not exhaustively reviewed | Nearest Chat flow is the target; embedded variants explicitly hide the backdrop. |
| macOS, Linux, DSH Web | Not verified | macOS glass tokens are covered by tests but not visually reviewed. |

## Chat artwork refresh (1.5.0)

- **Date:** 2026-12-16
- **Theme:** Abyssal Whale 1.5.0
- **Host:** DeepSeek Harness `0.3.0-rc.2` Desktop, Windows 11, 150% display scaling
- **Window:** maximized 3840 × 2160 physical px, about 2560 × 1440 CSS px

| Surface | Status | Notes |
| --- | --- | --- |
| Active Chat, full window | Verified live in 1.5.0 | Two manta rays sit on the left, the whale fluke enters from the bottom right, and bubbles and sparse stars frame the scene. White transcript text remains readable. The opaque composer sits over the lower center while the artwork continues visibly to the bottom and side edges. |
| Active Chat, narrow and split widths | Not re-captured with this artwork | The container rules are unchanged from the 1.4.0 geometry matrix above; the new artwork has not been visually reviewed at every compact width. |
| Bottom fade removal | Verified live in 1.5.0 | The stock composer-seat gradient no longer darkens the artwork across the bottom. The override is scoped to the themed active Chat and leaves the composer card opaque. |
| Chat artwork asset | Verified in 1.5.0 | 1983 × 793 WebP with alpha, 108,206 bytes; transparency and edges were checked against the supplied regenerated PNG. The previous 1.3.0 image was 191,654 bytes. |

The rows in the status table above document earlier reviews. This section records the 1.5.0 visual refresh and supersedes its chat-artwork rows. Width geometry for the unchanged container rules remains in [`ultrawide.md`](ultrawide.md).

## Composer glow refresh (1.6.0)

- **Date:** 2026-12-17
- **Theme:** Abyssal Whale 1.6.0
- **Host:** DeepSeek Harness `0.3.0-rc.2` Desktop, Windows 11, 150% display scaling
- **Window:** maximized 3840 × 2160 physical px, about 2560 × 1440 CSS px

| Surface | Status | Notes |
| --- | --- | --- |
| Active Chat and blank new session | Verified live in the local preview build | The same static cobalt halo surrounds the composer in both standalone views. The embedded-conversation variant is excluded. The halo is deliberately light at rest and brightens slightly when the composer has focus. |
| Caret, selection, focus and hover | CSS specified and unit-checked; not every pointer state was captured | Cobalt caret and text selection; composer buttons get a visible focus ring and a subtle hover brightening. |
| Reduced transparency and increased contrast | CSS paths tested; not manually toggled | Reduced transparency hides the halo. Increased contrast hides it and replaces it with a 1 px solid outline. |
| Compact artwork | Verified in the local 1100 × 900 Chromium render; layout geometry unchanged | The tail and manta rays remain visible at the raised compact opacity: 0.48 at 920 px and below, and 0.42 at 520 px and below. |
| README previews | Refreshed illustrative screenshots | The home and chat previews are 1600 × 1000 renders with sample English text and fictional sample sessions only. No personal session names or messages are shown. |

The home and chat previews are there to show the visual direction, not as live captures of a user's profile. The 1.6.0 live review used the locally installed preview build.

The 1.6.0 halo rule matched any standalone conversation body containing the frame. The rc.4 audit below narrows it to the hero phase and a live Chat flow.

## DSH 0.3.0-rc.4 compatibility audit (2026-12-20)

- **Theme:** Abyssal Whale 1.6.1 working tree (unreleased QA changes)
- **Host:** DeepSeek Harness `0.3.0-rc.4` Desktop, packaged `app.asar`, Windows 11
- **Method:** read-only contract inspection (`cordis_inspect`) and installed package source; an isolated headless Chromium fixture for CSS cascade checks. No profile files were changed.
- **Status:** static contract audit complete; live UI capture has not been repeated for rc.4.

### Verified against installed 0.3.0-rc.4

- `Runtime.getVersion` returns `0.3.0-rc.4` and the installed `@deepseek-ai/dsh` manifest names the same version. The package engine range `^0.3.0-rc.4` accepts it.
- `Theme.listTokens` lists 176 names. All 163 `--dsw-alias-*` / `--dsw-specific-*` names in `tests/upstream-theme-tokens.json` plus the 12 Shiki/focus tokens and `--dsw-menu-surface-fill` are overridden by the palette layer. No token was added or removed from the rc.2 snapshot.
- `Slots.listSubTree` for `conversation.hero.frame` shows the plugin's `pixel-whale` occupant at priority -1 as active and the shipped occupant at priority 0 as inactive. `conversation.hero.brand.mark` has one live occupant at priority 0; the shipped fish is a slot fallback, not a competing registration.
- The `theme` service contract used by the plugin (`getTheme().preference`, `setTheme('dark')`, `overrideTokens(source, { light, dark })`, `theme/change`) matches 0.3.0-rc.4. The theme manifest's `dsh.client` fields and injected package names resolve to installed 0.3.0-rc.4 packages.
- The rc.4 sources of `dsh-client-ui-theme`, `dsh-client-ui-conversation`, `dsh-client-ui-chat`, `dsh-client-ui-slots`, `dsh-client-ui-renderer` and `dsh-client-modules` were compared with the published rc.2 packages: `src/` is byte-identical apart from removed `.d.ts` files and `package.json` version metadata. The DOM hooks the theme uses (`data-conversation-content`, `data-conversation-variant`, `data-chat-flow`, `data-conversation-scroll`, `data-composer-seat`, `data-conversation-region="composer"`, `data-composer-card`, `data-composer-input`) still exist in rc.4.
- The optional Free Search `1.2.2` tarball from npm was checked without installing it: every Free Search rule that sets a literal color has a matching bridge selector, and the bridge restates only color, background, border-color and box-shadow declarations. It is not installed in the reviewed profile.
- The host uses `--dsw-alias-label-dimmed` for input placeholders (sidebar Files search/add-rule fields and the experimental review composer), not only for disabled content. The token now meets 4.5:1 on the theme's main surfaces.
- The isolated Chromium fixture re-measured the container boundaries: the hero switches at 1269.3 px (base width 1039.8 px at 1268 px), the seabed switches at 1867.3 px, the compact rules apply at 832 px (width 100%, bottom 150 px, opacity 0.48) and 520 px (bottom 148 px, opacity 0.42), and 16:9 / 32:9 panes keep the centered 1320 px hero and 1680 px seabed cap. The results match [`ultrawide.md`](ultrawide.md).

### Fixed in the working tree

- The composer-seat fade removal and scroll-box `position: relative` rule matched any conversation body containing the frame's chat scene, including embedded conversations and non-chat views where the scene is `display: none`. Both rules now also require a live `[data-chat-flow]` and a non-embedded conversation. An isolated Chromium fixture reproduced the host gradient disappearing in the embedded and non-chat variants before the fix and retained it afterwards; the active Chat variant still removes the fade.
- The composer glow had the same leak: its elevation tint, halo, focus brightening, hover filter and focus-visible ring selected `[data-composer-card]` under any standalone body containing the frame. `ConversationContent` mounts `data-composer-seat` and the InputBar in every phase, so a standalone trajectory/review view (`data-content-phase="active"`, no `[data-chat-flow]`) lit the halo around a composer sitting on plain black while the chat scene stayed `display: none`. The glow now requires either `[data-content-phase="hero"]`, where the whale hero artwork is actually rendered, or a live `[data-chat-flow]` for the transcript composer; embedded conversations stay excluded. The `prefers-reduced-transparency` and `prefers-contrast` fallbacks use the same scopes. The isolated Chromium fixture measured a generated halo (`content: ""`, opacity 0.74, 0.88 with focus) on the hero and active Chat only; the active non-chat, `settling` and embedded bodies had no halo and no theme elevation tint, and the increased-contrast 1 px outline applied only to the hero and active Chat composers. Keyboard `:focus-visible` still paints the 2 px ring and pointer hover still applies `brightness(1.08)` to composer buttons.
- `--dsw-alias-label-dimmed` was raised from `#50657d` (2.66 to 3.50:1 on the main surfaces) to `#768ea8` (4.72 to 6.20:1) while remaining the dimmest label role.
- Regression coverage now asserts the chat-only selector gates (including every `[data-composer-card]` glow rule), exactly one live style/palette/slot registration after dispose and reapply, and `label-dimmed` contrast.

### Live UI evidence still needed

These rc.4 scenarios were not re-captured and must be checked by the live reviewer:

1. Blank standalone home: one whale scene, moon, brand mark and plugin icon; no stock whale animation or seabed; no overflow at wide, 16:9 and very tall windows.
2. Active Chat at a full pane, a split/narrow pane (920 px and 520 px container thresholds) and the 3440 × 1440 ultrawide reference: seabed visible only here, transcript readable, composer opaque and bottom fade still removed.
3. Embedded conversation (subagent sidebar chat and experimental review chat) and a non-chat conversation view (trajectory): no seabed, stock composer-seat fade restored, no composer glow or elevation tint, no horizontal overflow.
4. Composer in the home hero and active Chat: halo at rest and on focus, `:focus-visible` ring on composer buttons, hover brightening, cobalt caret and selection readability. A settling blank session shows neither the halo nor the artwork.
5. Emulated `prefers-reduced-transparency: reduce` (seabed and halo hidden; composer-seat gradient intact) and `prefers-contrast: more` (halo hidden, 1 px composer outline, seabed at 0.45).
6. Appearance switched to Light, Dark and System while enabled (the theme follows and never rewrites the preference); disabling the bundle immediately removes styles and tokens while the preference stays as chosen; re-enabling restores exactly one layer.
7. Slots and HMR after an enable/disable cycle: exactly one whale scene and brand mark, no duplicate style element, no console error.
8. Plugins list/detail metadata, preview images and icon; code blocks, diffs, JSON tree, charts, settings, onboarding, tooltips and dialogs.

Existing rows above remain records of the earlier rc.2 reviews; they do not establish rc.4 visual results.

## Ultrawide review (3440 × 1440)

- **Date:** 2026-12-16
- **Theme:** Abyssal Whale 1.4.0
- **Host:** DeepSeek Harness `0.3.0-rc.2` Desktop, Windows 11, 125% display scaling
- **Display and window:** 3440 × 1440 ultrawide display; maximized window 3440 × 1380 (Windows work area); CSS viewport ≈ 2752 × 1104 with a Chat pane ≈ 2484 CSS px wide

| Surface | Status | Notes |
| --- | --- | --- |
| Active Chat, ultrawide full pane | Verified in the real client | The seabed runs from the sidebar edge to the window's right edge. Left kelp starts at the pane's left boundary, right kelp reaches the outer edge, and the transcript and composer remain clear. |
| Blank new session, ultrawide | Verified in the real client and in an independent UX review | The wide hero fills the pane from the sidebar edge to the right edge and from top to bottom. Whale, moon, bubbles and stars keep their pixel-art proportions; the title and composer remain legible over the artwork. |
| Standard and compact layouts | Geometry verified in the local width harness; full-shell capture not repeated | At 1100 × 900 the compact seabed kept its 100% width, 150 px bottom offset and 0.48 opacity. At 1280 × 800 and 1600 × 900 the hero used 96%, the seabed 90%, and neither wide rule matched. At 3840 × 2160 (16:9) both kept the original 1320 px and 1680 px caps. |
| Other ultrawide ratios and scaling factors | Geometry verified in the local width harness; full-shell screenshots not repeated | The harness covered 1536/1537 × 650, 1643 × 704, 1720 × 720 (3440 × 1440 at 200%), 2000 × 850, 2134/2135 × 900, 2293 × 960 (150%), 2560 × 1080, 2752 × 1104 (125% reference), 3440 × 1440 (100%) and 3840 × 1600. The full measurements are in [`ultrawide.md`](ultrawide.md). At 5120 × 1440 (32:9) the aspect guard kept both layers on their original caps. |

The first two rows were captured by the contributor in the real DSH client on the reference screen. The remaining rows were measured on 2026-12-16 in a local Chromium 159 harness that loaded the final stylesheet and embedded assets with a 268 px sidebar. The harness measured rendered boxes and rule selection; it did not reproduce the complete DSH shell. The container-query revision switches the hero at its own 1269 px cap and the seabed at 1867 px, inside a shared 1.95 to 2.5 pane aspect window. It was checked at both sides of each boundary; the two layers intentionally do not switch together.

The ultrawide rows were added with the ultrawide-support pull request; the rows above document the 1.3.1 review.

## Review procedure

1. Enable Abyssal Whale in **Plugins** and reload once if the updated client was already open before installation.
2. Confirm the blank home still shows one whale, the moon, the brand mark and no seabed.
3. Open a populated Chat. Check the full pane, then open the browser side pane to exercise the compact container layout. Confirm the composer stays opaque and text remains easy to read.
4. Switch **Settings > General > Appearance** through Light, Dark and System. Repeat steps 2 and 3 in both schemes and confirm the whale scene, the chat artwork, the emblem and the composer halo each switch once, with no dark artwork left on the light paper or the reverse.
5. Review code blocks, diffs, settings, onboarding and dialogs. Report any off-palette surface with a screenshot that has private titles and paths removed.
6. To test accessibility fallbacks, use an operating-system or browser setting that reduces transparency or increases contrast, or emulate the media features in DevTools.
7. On an ultrawide display (for example 3440 × 1440), confirm that the Chat seabed meets both pane edges and that a blank new session shows the wide hero edge to edge without hiding the whale, moon or title. Check a standard-width window as well, where the original centered hero must remain.

The theme ships no per-plugin color bridge. A third-party page that renders in an off-palette surface is expected to be bridgeable only by that plugin reading the `--dsw-*` tokens, and should be reported upstream rather than patched here.

## Light scheme review (1.8.0)

- **Date:** 2026-12-20
- **Theme:** Abyssal Whale 1.8.0
- **Host:** DeepSeek Harness `0.3.0-rc.4` Desktop, packaged `app.asar`, Windows 11
- **Method:** palette and contrast verified by the automated suite; artwork derived and inspected as images. The live shell review has not been repeated for this release.

| Surface | Status | Notes |
| --- | --- | --- |
| Token coverage and contrast, both schemes | Verified by `node --test` | 176 tokens, each with a light and a dark value; only the presentation stage stays black in both. Primary text pairs, state colours, Shiki tokens, diff markers, tooltips and toasts meet 4.5:1 in both palettes. |
| Light surfaces | Verified by test assertions | Base `#f6f1e8`, raised `#fbf7ef`/`#fdfaf4`/`#fffdf9`, sidebar `#f0e9da`; every surface stays warm (`r > b`) and below full-white luminance. |
| Light artwork | Authored renders, inspected | `art/hero-light.webp` and `art/seabed-light.webp` are ComfyUI MiniMax-H3-Image edit renders of the dark composition (sea-glass ink, warm paper, sand rim light, gold moon). `art/hero-wide-light.webp` and `icon-light.png` are computed from them by `scripts/light-art.py`. All four were reviewed as images: the hero paper matches `--dsw-alias-bg-base`, so it has no visible frame, the wide margins carry the artwork's own stars, and the re-inked emblem stays legible at 34 px. |
| Appearance handling | Verified by unit test | No `setTheme` call, no `theme/change` listener; Light, Dark and System all resolve through the host. |
| Light hero and chat layout | Verified in an isolated Chromium fixture | The fixture loads the real `client.js` through the module-loader contract, applies the light token half inline the way the DSH presenter does, and renders the hero, brand mark, composer halo, transcript and chat artwork at 1440 × 900. The artwork paper matches `--dsw-alias-bg-base` exactly, so the scene has no visible frame around it, and only the light artwork paints. The dark pair was re-rendered with the same fixture and is unchanged. |
| Light in the DSH shell | **Not reviewed live** | Needs the shell capture described in the procedure above. |
| README light previews | Rendered at 1600 × 1000 | `docs/preview-light.webp` and `docs/chat-preview-light.webp` come from the same local harness as the dark pair: the real `client.js`, a simulated shell, sample English text and no session data. They show the hero scene on warm paper and the chat layer under a full transcript with the composer at the bottom. |
| Halo, caret, selection and focus ring in Light | CSS verified; not captured | Scheme-scoped variables; light uses ink-cobalt edge, `#2f55cc` caret and low-alpha cobalt selection. |
| Code blocks, diffs, JSON tree, charts, settings, onboarding in Light | Contrast verified; not captured | Palette values are asserted, visual density is not. |
| macOS, Linux, DSH Web in Light | Not verified | The macOS glass tokens have light values but were not reviewed on macOS. |

## Light/dark review fixes (1.8.1)

- **Date:** 2026-12-21
- **Theme:** Abyssal Whale 1.8.1
- **Host:** DeepSeek Harness `0.3.0-rc.4` Web, isolated profile, Windows 11
- **Viewports:** 1024 × 768 for the refined surfaces; the 1.8.0 review also covered 1360 × 850 and 2860 × 1466
- **Method:** a local OpenAI-compatible mock model produced a controlled transcript with a heading, bold text, a list, inline code, a TypeScript block, a table, a quote and a long paragraph.

| Finding | Fix | Verification |
| --- | --- | --- |
| The light user bubble was too close to the paper. | Fill `#dce9e3`, highlight `#c6dbd3` and a hairline outline on `[data-message-bubble]`. | Light chat at 1024: the bubble edge is visible without changing its box. |
| The compact seabed sat under the last transcript lines in Light. | Below 920 px the light seabed uses `bottom: 118px` and `opacity: 0.32`; below 520 px, 116 px and 0.30. Dark keeps 0.48/150 px. | Light and dark chat at 1024: the art sits behind the composer, not the prose. |
| The light code block blended into the page. | Code block and Shiki background `#efe8da`, banner `#e7decd`. | Light chat at 1024: the block is distinct from `#f6f1e8`; syntax contrast passes. |
| The idle send button read as active in Dark. | `[data-composer-card] button[aria-busy="false"]:disabled` uses the neutral interactive fill and the dimmed label. | Dark composer at 1024 with an empty draft. |
| Table headers were plain text over the artwork. | `[data-chat-flow] table thead th` gets the interactive hover fill as a header band. | Table at 1024 in Light; the rule is scheme-agnostic. |
| Chat prose measured about 95 characters at 1360. | `[data-chat-flow] :is(p, li)` caps prose at `78ch`; tables, code and images keep the full column. | Long paragraph at 1024; the cap is width-independent. |
| Settings section headers were dim. | `[data-shortcut-modal="settings"] h3` uses the secondary label. | CSS and unit assertion; live capture of the settings dialog stalled in the CDP browser. |

The table, prose and settings rules read host data attributes and element selectors, not token names, so recheck them after a DSH upgrade. Not covered by this pass: tool cards, error, diff, JSON and terminal states; reduced-transparency and increased-contrast live toggles; macOS and Linux; the Desktop window. The automated suite still covers 19 tests, including both palettes' contrast and syntax pairs.
