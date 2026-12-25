# Visual QA checklist

Automated checks prove the manifest contract, token coverage, contrast ratios, static behavior and
embedded assets. They cannot judge whether artwork competes with text, whether a plugin surface has
an off-palette panel, or how a layout behaves inside a split pane. This checklist covers those manual
reviews. Record results in the pull request that changes the theme; do not publish dated status logs
in this file.

## Before reviewing

- Install the candidate build in a clean DSH profile.
- Note the DSH version, operating system, window size and display scaling in the pull request.
- Use sample content only. Remove personal session names, messages, paths and tokens from captures.

## Surfaces to check

For each surface, confirm the behavior in both Dark and Light unless noted otherwise.

- **Blank standalone home.** The whale scene, moon, hero mark and plugin icon render on the scheme's
  base surface. No stock animated whale appears while the theme is active.
- **Active Chat, full pane.** Manta rays, whale fluke, bubbles and stars sit at the outer margins and
  clear the transcript column. The composer card stays opaque, and text remains readable.
- **Active Chat, split and narrow panes.** The compact artwork appears as a dim band above the
  composer at reduced opacity. Lower the window until the compact rules apply, then resize back.
- **Composer halo.** Present on the blank new-session screen and active Chat views only; absent from
  standalone non-chat views and embedded conversations. It brightens slightly on focus.
- **Reduced transparency.** `prefers-reduced-transparency: reduce` hides the seabed artwork and the
  halo.
- **Increased contrast.** `prefers-contrast: more` softens the artwork and replaces the halo with a
  solid outline.
- **Appearance preference.** Switching Light, Dark and System updates the theme immediately; turning
  the theme off restores the stock palette without changing the saved preference.
- **Plugin pages consuming DSH tokens.** Settings cards, inputs, menus, pills, badges and dialogs
  follow the palette. Plugin CSS that hardcodes its own colors is out of scope.
- **Code blocks, diffs, JSON tree and charts.** Syntax colors, backgrounds, borders and labels are
  legible in both schemes.
- **Onboarding, dialogs, tooltips, scrollbars and hovercards.** Borders, focus rings and text meet
  the palette and remain readable.
- **Ultrawide panes.** At the thresholds documented in [`ultrawide.md`](ultrawide.md), chat artwork
  spans the pane and the hero switches to its wide derivative. Panes outside the aspect window keep
  the original layout.
- **Non-chat and embedded conversation views.** Artwork and halo stay hidden; the host base surface
  remains.

## Recording a review

Include the DSH version, operating system, window sizes, schemes tested, any surface not reviewed
and the reason, and screenshots with sample content only. Keep this file as a timeless checklist.
