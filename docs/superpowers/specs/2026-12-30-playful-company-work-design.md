# The real Space Twin hero and a company pitch deck: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The profile gets exactly the Space Twin hero interaction, not a simplified copy.
- Company work was "too less or too much (boring)". It becomes a pitch deck that shows storytelling and business understanding, not only development.
- Still valid: hero frames leave quickly to the sides and return at their section, nothing follows the scrollbar, and the showcase sits above the grid.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![Space Twin hero and the ten slides](2026-12-30-playful-company-work/showcase.jpg)

1. **Profile hero.** Same content. Its frames leave in 0.15 seconds.
2. **Space Twin.** The real hero, full width.
3. **Pitch deck.** Ten slides.
4. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall. Three of the hero frames return here.
5. Experience, skills and contact do not change.

## Space Twin

- This is the actual `PlanHunt.vue` component and its sample plan, packaged as one file. The Space Twin repository does not change.
- It keeps the self-playing tour, "Your turn", the five problems, splitting a shop, moving walls, the three color views and the phone zoom.
- It has the site's own heading, text, "Try the demo" button and note. "Space Twin, my own product" and "How I built it" are added.
- It uses the profile's font. It loads only when it is close: 44 KB of compressed script and a 209 KB picture.
- When Space Twin's hero changes later, the package must be built again. The build files and the source commit are saved in `tools/space-twin-hero/`.

## The deck

| Slide | Title | Visitor does | Business idea |
|---|---|---|---|
| 1 | Four places where work got stuck. | Picks a business | |
| 2 | Every check stops some fraud. It also stops some customers. | Changes how strict sign-up is | Risk against conversion |
| 3 | So clients could try the flow before choosing one. | Watches the face check | Test the decision before building it |
| 4 | One swapped digit can hide among 2,000 branches. | Finds the wrong number | The cost of a bad number |
| 5 | Rules check every branch. People check the exceptions. | Watches the report finish | Management by exception |
| 6 | Nobody decides to lose a customer. They just wait. | Lets days pass | Follow-up time |
| 7 | Give every wait an owner, a limit and a reminder. | Watches the reminder | Escalation |
| 8 | Nobody can rent yesterday's empty shop. | Keeps a shop empty | Perishable inventory |
| 9 | Put the money on the floor plan. | Opens the demo | One view for one decision |
| 10 | Before I build, I ask three questions. | Emails or opens the resume | |

- The visitor controls it with Next, Back, chapter buttons, arrow keys or a swipe. It never advances by itself. Slides change with a 0.2 second fade, without sliding.
- Problem slides are one full color with something to try. Answer slides have a picture on one side.
- On phones and tablets the controls stay at the bottom of the screen while the deck is in view.
- The last slide adds the Softnix data privacy project, which the owner led as product owner.
- Pressing Next or swiping always brings the new title into view on a phone.
- The deck says that names and example numbers are invented.

### For the owner to confirm

- Work facts come from the current site and earlier case texts. The business ideas and the three questions are new wording and must be true to the owner's own thinking.
- Naming blockfint and CP ORIGIN beside these problems is acceptable.

## Build

- `index.html` gets the two sections and styles. The deck script goes in `assets/deck.js` and the hero package in `assets/space-twin/`.
- With reduced motion, nothing plays by itself and slides change without a fade. Without scripts, all ten slides show in a column and the scanned plan replaces the Space Twin hero.
- The visitor statistics script stays.

## Checks

- Chromium and WebKit at 320 to 1920 px wide, and on a short phone screen.
- The hero gives the same results as the live site for the same actions.
- Every deck control, slide interaction, link, dialog and grid filter works by mouse, touch and keyboard. No sideways scroll, cut-off content, slow frames or page errors.
- A real phone has not been tested. The owner's phone is the final check.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
