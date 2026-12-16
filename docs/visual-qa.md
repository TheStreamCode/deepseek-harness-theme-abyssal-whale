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

## Ultrawide review (3440 × 1440)

- **Date:** 2026-12-16
- **Theme:** Abyssal Whale 1.3.1 plus the ultrawide-support change
- **Host:** DeepSeek Harness `0.3.0-rc.2` Desktop, Windows 11, 125% display scaling
- **Display and window:** 3440 × 1440 ultrawide display; maximized window 3440 × 1380 (Windows work area); CSS viewport ≈ 2752 × 1104 with a Chat pane ≈ 2484 CSS px wide

| Surface | Status | Notes |
| --- | --- | --- |
| Active Chat, ultrawide full pane | Verified in the real client | The seabed runs from the sidebar edge to the window's right edge. Left kelp starts at the pane's left boundary, right kelp reaches the outer edge, and the transcript and composer remain clear. |
| Blank new session, ultrawide | Verified in the real client and in an independent UX review | The wide hero fills the pane from the sidebar edge to the right edge and from top to bottom. Whale, moon, bubbles and stars keep their pixel-art proportions; the title and composer remain legible over the artwork. |
| Standard, compact and split layouts | Not re-captured in this review | Their rules are unchanged and no new rule matches below the 1867 px thresholds or outside the 21:9–5:2 viewport range. The standard hero remains the fallback and its structure is covered by unit tests. |
| Other ultrawide ratios, scaling factors or DPRs | Not verified | Only the reference screen above was captured. Viewports outside the aspect range keep the original centered layout; scaling factors that fall inside the ranges use the same CSS rules as the reference. |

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
