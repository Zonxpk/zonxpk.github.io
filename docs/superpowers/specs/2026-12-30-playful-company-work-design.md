# Habit first, then Space Twin, then company work with real context: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The Start and Banks slides are removed.
- Stores moves above Space Twin, to show the owner's background and habit of improving work.
- The other company projects need more context: more interface, and icons for Excel, documents and similar, as one big picture.
- Still valid: the real Space Twin hero, quick hero frames that return at their section, nothing that follows the scrollbar, and the showcase above the grid.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![All eight slides](2026-12-30-playful-company-work/showcase.jpg)

1. **Profile hero.** Same content.
2. **How I work.** Two Stores slides: before and after.
3. **Space Twin.** The real hero, labelled "Same habit, my own product".
4. **Company work.** Six slides: sales, malls, factory and the big picture.
5. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall.
6. Experience, skills and contact do not change. blockfint stays in Experience.

## Slides

| Slide | Screen the visitor uses | Icons | Business idea |
|---|---|---|---|
| My habit: find the copying, then remove it. | An Excel sheet with one wrong number | Branch files, copy by hand, one report | |
| Rules check every branch. People check the exceptions. | A monthly report that clears its exceptions | Files, rules, people, report | Management by exception |
| In a busy chat, a customer can scroll away. | A team chat where days pass | Team chat, who calls back? | Follow-up time |
| Give every customer an owner and a reminder. | A lead list and a LINE bot to answer | LINE, ERP, lead list, manager | Escalation |
| Nobody can rent yesterday's empty shop. | A floor plan and weeks of lost rent | Empty shop, time, lost rent | Perishable inventory |
| Put the money on the floor plan. | A plan colored by leases, sales, rent or events | Floor plan, revenue, events, one view | One view for one decision |
| A document should say whose desk it is on. | A request to sign, level by level | Request, sign-off, live status | One clear owner at each step |
| What I know, and what I do with it. | All five kinds of work in one table | Excel, chat and ERP, floor plans, documents, privacy rules | |

- Screens are rebuilt from the earlier portfolio demos in the profile's own style. The floor plan uses the data of the existing demo.
- Facts come from the current site and earlier case texts. Names, figures and chats are invented, and each deck says so.
- Slides change only when the visitor presses, swipes or uses arrow keys.
- The last Stores button leads to Space Twin, so the two parts read as one story.

### For the owner to confirm

- "My habit" and "same habit" are new wording.
- At Thai Nippon Seiki the site says electronic submission, several sign-off levels and live status. The job titles and the request are invented.
- Naming CP ORIGIN, Thai Nippon Seiki and Softnix beside this work is acceptable.

## Space Twin

- This is the actual `PlanHunt.vue` component and its sample plan, packaged as one file: 44 KB of compressed script and a 209 KB picture, loaded when it is close. It uses the profile's font.
- The Space Twin repository does not change. When its hero changes later, the package must be built again. The build files and the source commit are saved in `tools/space-twin-hero/`.

## Build

- `index.html` gets the sections and styles. The deck script goes in `assets/deck.js` and the hero package in `assets/space-twin/`.
- With reduced motion, nothing plays by itself. Without scripts, all slides show in a column in their finished state and the scanned plan replaces the Space Twin hero.
- The visitor statistics script stays.

## Checks

- Chromium and WebKit from 320 to 1920 px wide, and on a short phone screen.
- Every slide, screen, link, dialog and filter works by mouse, touch and keyboard. No sideways scroll, cut-off content, slow frames or page errors.
- The Space Twin hero gives the same results as the live site.
- A real phone has not been tested. The owner's phone is the final check.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
