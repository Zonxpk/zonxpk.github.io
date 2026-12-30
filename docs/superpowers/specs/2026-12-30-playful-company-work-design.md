# Old way above new way, one deck: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The Thai Nippon Seiki slide is removed.
- New tenants now shows the owner's idea: one QR center where each branch comes, downloads and prints, instead of signs made one by one. A map of Thailand shows the reach.
- The Space Twin diagram slide is removed. The interactive plan is the next showcase after the big picture, with an ease-out transition from company work to the owner's project.
- Still valid: old way above new way, sample data set in Thailand, quick hero frames that return at their section, nothing that follows the scrollbar, and the showcase above the grid.
- The owner's presentation is the reference for the workflows. It contains client material, so it stays out of this repository.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![All six slides, and the QR center after Download](2026-12-30-playful-company-work/showcase.jpg)

1. **Profile hero.** Same content.
2. **One deck.** Four company stories, the big picture, then Space Twin.
3. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall.
4. Experience, skills and contact do not change. Thai Nippon Seiki stays in Experience.

## Company stories

- The title says what changed. A colored note says what the team stopped doing.
- **Before** is a row of icons. A red mark shows where it gets stuck. **After** is a row of cards with small pieces of interface.
- When a slide opens, one job runs through the old row and gets stuck, then runs through the new row. This takes about three seconds and uses fades only. "Play it again" repeats it.

| Slide | Before gets stuck at | After | The visitor can |
|---|---|---|---|
| Reports | Copy numbers by hand | Template, tracking, rules, report | Fix the number |
| Mall photos | Photos pour in | LINE bot, form, label, gallery | Send a photo |
| QR center | Make each QR by hand | Come, download, print | Download a sign |
| Floor plans | Match files by eye | One live plan, answer, decision | Color the plan four ways |
| Big picture | | The same move in every team | Email, open the resume |

On the QR center slide, Download prints the sign, then a low poly Thailand of 50 flat triangles turns gold from Bangkok outward. Three lines lead from Chiang Mai, Khon Kaen and Hat Yai to one form. The Reports slide uses the same shape, small and green. The outline comes from Natural Earth, which is public domain. On a phone this waits until the map is in view. The QR code is a drawing and opens nothing.

## Space Twin

- The button after the big picture says "My own project". Pressing it slides the company card out to the left while Space Twin comes in from the right, slowing to a stop in 0.75 seconds. Going back uses the normal short fade.
- The slide holds the actual `PlanHunt.vue` component with its own tour. Arrow keys and swipes inside the plan do not change the slide.
- The hero's Space Twin frame opens this slide directly.
- It loads at the big picture: 44 KB of compressed script and a 245 KB picture. The build files are saved in `tools/space-twin-hero/`.

## Sample data

- Branches use real Thai places: Chiang Mai, Khon Kaen and Hat Yai. Their figures are invented.
- People, shops and events have invented Thai names, such as Khanom Wan, Waen Dee Optical and a durian fair. The LINE bot and the QR sign use Thai.
- The floor plan demo in `work/floor.js` gets the same shop names, so the slide and the demo agree. Its pictures in the grid must be taken again.
- The Space Twin slide shows Rim Klong Mall with Thai shop names. Only names change; sizes, rents and findings stay as they are in the product. The public Space Twin demo still shows its own names.

## For the owner to confirm before publishing

- The old steps for mall photos, the QR center and floor plans are partly inferred.
- Whether the QR center was built and used, and whether it served all 2,000+ branches. The slide says "my idea" and "I suggested".
- A real scan or customer count, if one can be public. The slide shows no traffic number.
- "Temperature checks took the same path" comes from the reference.
- Shops, people, figures and chats are invented, and the deck says so.
- Naming CP ORIGIN and Softnix beside this work is acceptable.

## Build

- `index.html` gets the deck and its styles. The script goes in `assets/deck.js` and the Space Twin package in `assets/space-twin/`.
- With reduced motion, nothing plays by itself. Without scripts, all slides show in a column in their finished state.
- The visitor statistics script stays.

## Checks

- Chromium and WebKit from 320 to 1920 px wide, and on a short phone screen.
- Every slide, control, link, window and filter works by mouse, touch and keyboard. No sideways scroll, cut-off content or page errors.
- The draft has passed these checks in Chrome only. WebKit and a real phone have not been tested.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
