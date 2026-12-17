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
- **Theme:** Abyssal Whale 1.6.0 working preview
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
4. Open **Free Search** with plugin version 1.2.2. Check the engine page, a collapsed section, an expanded tool row, a dropdown, a focused input and a save/discard boundary.
5. Review code blocks, diffs, settings, onboarding and dialogs. Report any off-palette surface with a screenshot that has private titles and paths removed.
6. To test accessibility fallbacks, use an operating-system or browser setting that reduces transparency or increases contrast, or emulate the media features in DevTools.
7. On an ultrawide display (for example 3440 × 1440), confirm that the Chat seabed meets both pane edges and that a blank new session shows the wide hero edge to edge without hiding the whale, moon or title. Check a standard-width window as well, where the original centered hero must remain.

The bridge targets Free Search 1.2.2's namespaced classes. If a later Free Search release changes its markup or adds new surfaces, repeat this checklist and update the bridge rather than editing the installed plugin.
