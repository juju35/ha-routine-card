# Changelog

## 1.3.4 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.3 - 2026-12-27

### Fixes
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.3.2 - 2026-12-27

### Performance
- The card is no longer written again when an update changes nothing it shows, such as a sensor's last decimals.

## 1.3.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.3.0 - 2026-12-24

### Features

- The header has a plain wall behind the steps of the routine, beige in the morning and blue in the evening, instead of a bedroom.

## 1.2.0 - 2026-12-24

### Features

- The header shows the steps of the routine, with their icons: ticked once done, the one in progress larger in a ring that
  fills with its timer, red when the routine is late. It was a bedroom with a window and an alarm clock.

### Fixes

- The picture fades where the text begins, so that a long title or status stays readable over it.

## 1.1.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a bedroom, day and night: a window, an alarm clock, a checklist and the toothbrushes on a chest of drawers. The compact mini card shows it too.
- Through the window, the sun rises with the routine in the morning and the moon among the stars in the evening; the checklist is ticked with the progress, and sparkles twinkle once everything is done.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.0.3 - 2026-12-13

### Fixes
- Mini card: `illustration: false` now applies to the collapsed view too. Only the expanded view honoured it: the collapsed card kept the illustrated header. It now shows the plain compact header — the progress ring with the count as its badge, the routine's title, the status and the step in progress with its timer — and the zoom button works as before.

## 1.0.2 - 2026-12-10

### Fixes
- Translations: a card built before its language had loaded — masonry view, a view kept in cache, a cold start of the mobile app — is now redrawn in that language once it is in, attached to the page or not; a language file that fails to load is fetched again (after 1, 2, 4, 8 then 16 s); the language picked in Home Assistant is fetched at start-up as well as the page's. The visual editor's labels follow too.
- Buttons follow the ha-* charter: *Mark as done* is outlined (accent outline and icon, 18 px radius, no fill); the stars block and the large tiles use the 10 px tile radius.

## 1.0.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title cut by less than a pixel is now seen — its whole width is measured from its text (fractional), not from the whole-pixel scroll and client widths.

## 1.0.0 - 2026-11-27

### Features
- First version: `routine-card` and `routine-mini-card`. A routine's steps as tiles (done with the time, in progress with a timer, to do with the duration), the step in progress with a progress ring and what comes next, a status pill (*3 / 6 · 9 min*, *Not started*, *All done*, *Late*), the week's stars with a goal and a reward, and a button to mark the step done.
- Illustrated header: a house on a hill, the morning sun rising with the progress, the evening windows going dark step by step, sparkles once done; day and night themes, 22 languages, visual editor.
