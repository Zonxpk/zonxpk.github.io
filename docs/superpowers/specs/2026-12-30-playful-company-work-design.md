# Old way above new way, one deck: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The Thai Nippon Seiki slide is removed.
- New tenants now shows the owner's idea: one QR center where each branch comes, downloads and prints, instead of signs made one by one. A map of Thailand shows the reach.
- The map is one flat color with a hand-drawn line. Dots and low poly triangles were both rejected.
- Each company slide takes two scrolls: the first shows Before, all at once, and the second shows After. Steps show key words. Pointing at a step shows its full sentence and details. This replaces the timed playback and its pause button.
- The Space Twin diagram slide is removed. The interactive plan is the next showcase after the big picture, with an ease-out transition from company work to the owner's project.
- Still valid: old way above new way, sample data set in Thailand, quick hero frames that return at their section, no motion tied to scroll distance, and the showcase above the grid.
- The owner's presentation is the reference for the workflows. It contains client material, so it stays out of this repository.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![Each story at its Before stop and its After stop, then the big picture](2026-12-30-playful-company-work/showcase.jpg)

1. **Profile hero.** Same content.
2. **One deck.** Four company stories and the big picture, then Space Twin as its own section.
3. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall.
4. Experience, skills and contact do not change. Thai Nippon Seiki stays in Experience.

## Company stories

- The title says what changed. It stays on screen.
- **Before** is a row of icons. A red mark shows where it gets stuck. **After** is a row of cards with small pieces of interface.
- On a computer the deck stays in place while the visitor scrolls. There are nine stops: Before and After for each of four stories, then the big picture. One scroll gesture moves one stop, however hard the push, and the page scrolls normally before and after the deck.
- At **Before**, the whole old row and its red mark appear together. The After cards are faint, at 22%, and cannot be used yet.
- At **After**, the cards appear from left to right in about 0.7 seconds and a colored note says what the team stopped doing. The Before row turns gray at 65% strength. Half strength was tried, but its text contrast is about 3.2 to 1, below the 4.5 to 1 that WCAG AA asks for.
- Pointing at a step, focusing it with the keyboard or pressing it shows its full sentence. Scrolling moves the page under a still mouse, so nothing opens until the mouse itself moves.
- The bar shows half a mark at Before and a full mark at After. Chapter buttons, Next, Back and the arrow keys go to the same stops, with nothing flashing past in between.
- The deck stays in place only with a mouse, a window at least 981 by 600 pixels, and motion allowed. Phones, tablets and smaller windows stack the slides and scroll normally: Before is at the top of each slide, and After lights up when it is reached. There, pressing a step shows its details, and an old step shows its sentence under the title. A few small labels inside the cards are left out.

| Slide | Before gets stuck at | After | The visitor can |
|---|---|---|---|
| Reports | Copy numbers by hand | Template, tracking, rules, report | Fix the number |
| Mall photos | Photos pour in | LINE bot, form, label, gallery | Send a photo |
| QR center | Make each QR by hand | Come, download, print | Download a sign |
| Floor plans | Match files by eye | One live plan, answer, decision | Color the plan four ways |
| Big picture | | The same move in every team | Email, open the resume |

On the QR center slide, Download prints the sign, then a flat Thailand with a hand-drawn outline turns from gray to gold. Three lines lead from Chiang Mai, Khon Kaen and Hat Yai to one form. The Reports slide uses the same drawing, small and green. The outline comes from Natural Earth, which is public domain. On a phone this waits until the map is in view. The QR code is a drawing and opens nothing.

## Space Twin

- It is its own section under the deck, not one of the stops. The button after the big picture says "My own project" and goes there. The card comes in once from the right and slows to a stop in 0.8 seconds.
- The section holds the actual `PlanHunt.vue` component with its own tour.
- The hero's Space Twin frame goes straight to this section.
- It loads shortly before it is reached: 44 KB of compressed script and a 245 KB picture. The build files are saved in `tools/space-twin-hero/`.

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
- With reduced motion, the slides stack and all sentences show. Without scripts, all slides show in a column in their finished state.
- The visitor statistics script stays.

## Checks

- Chromium and WebKit from 320 to 1920 px wide, and on a short phone screen.
- Every slide, control, link, window and filter works by mouse, touch and keyboard. No sideways scroll, cut-off content or page errors.
- The draft has passed these checks in Chrome only. WebKit and a real phone have not been tested.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
