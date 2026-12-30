# Old way above new way, one deck: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- Space Twin looked out of place. It must use the same format as the other stories.
- Floor plans come before Space Twin.
- The slides must show how the owner improved the business and its workflow, not what a product does. They should be simple diagrams with icons and some interface, where an old pipeline turns into a good flow.
- The owner's presentation is the reference for the workflows. It contains client material, so it stays out of this repository.
- Sample data is set in Thailand.
- Still valid: quick hero frames that return at their section, nothing that follows the scrollbar, the showcase above the grid, and no Start or Banks slides.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![All seven slides](2026-12-30-playful-company-work/showcase.jpg)

1. **Profile hero.** Same content.
2. **One deck of seven slides.**
3. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall.
4. Experience, skills and contact do not change.

## One slide format

- The title says what changed. A colored note says what the team stopped doing.
- **Before** is a row of four icons. A red mark shows where it gets stuck.
- **After** is a row of cards with small pieces of interface.
- When a slide opens, one job runs through the old row and gets stuck, then runs through the new row. This takes about three seconds and uses fades only. "Play it again" repeats it.
- Three company stories and the factory story leave one step for a person. The visitor does that step, and the last cards change.

| Slide | Before gets stuck at | After | The visitor can |
|---|---|---|---|
| Reports | Copy numbers by hand | Template, tracking, rules, report | Fix the number |
| Mall photos | Photos pour in | LINE bot, form, label, gallery | Send a photo |
| New tenants | Posted in a group chat | One form, one owner, reminder, supervisor | Say "I called" |
| Floor plans | Match files by eye | One live plan, answer, decision | Color the plan four ways |
| Space Twin | Compare with bills | Upload, measure, check the bill, price | Open the real plan |
| Documents | Wait for sign-off | Online, right desk, each level, status | Sign |
| Big picture | | The same move in every team | Email, open the resume |

## Space Twin

- Its slide uses the same format. "Try the real one" opens the actual `PlanHunt.vue` component in a large window, with its own tour.
- The component does not sit inside the slide. It needs the full screen width, and on a phone it is taller than the screen, so it would make this slide different again.
- It loads only when the window opens: 44 KB of compressed script and a 209 KB picture. The picture is also used on the slide.
- The Space Twin repository does not change. The build files are saved in `tools/space-twin-hero/`.

## Sample data

- Branches use real Thai places: Chiang Mai, Khon Kaen and Hat Yai. Their figures are invented.
- People, shops and events have invented Thai names, such as Siriporn's khanom shop, Waen Dee Optical and a durian fair. The LINE bots greet in Thai.
- The floor plan demo in `work/floor.js` gets the same shop names, so the slide and the demo agree. Its pictures in the grid must be taken again.
- The Space Twin window shows Rim Klong Mall with Thai shop names. Only names change; sizes, rents and findings stay as they are in the product. The public Space Twin demo still shows its own names.

## For the owner to confirm before publishing

- The old steps for mall photos, new tenants, floor plans and documents are partly inferred, because the reference mostly shows the new flows.
- "Temperature checks took the same path" comes from the reference.
- Shops, people, figures and chats are invented, and the deck says so.
- Naming CP ORIGIN, Thai Nippon Seiki and Softnix beside this work is acceptable.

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
