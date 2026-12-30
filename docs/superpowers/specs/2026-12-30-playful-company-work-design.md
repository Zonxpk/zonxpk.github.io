# The hero's project frames fly out and return in the work grid: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The frames fly quickly off the left and right sides, then jump back when the visitor reaches their section.
- They do not need to morph exactly. The version tied to scrolling caused dizziness.
- The character and the company works do not morph. Company work comes back.

The terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## The movement

![Frames](2026-12-30-playful-company-work/frames.jpg)

- **Exit.** After about 9% of a screen of scrolling, the four frames fly off their nearest side in 0.3 seconds. Scrolling back to the top returns them.
- **Entrance.** When one of those four cards is 20% up the screen, it flies in from its side in 0.45 seconds. It starts fast and lands softly, without a bounce.
- Movement is only left and right. Nothing grows, turns or follows the scrollbar during the trip.
- The trip replays only after a card has gone below the screen.
- "I'm Xon", the character, the stickers, the heading and all other cards stay still.
- With reduced motion or without scripts, nothing flies and every card is visible.

## Order

- Laptop hero: When? top left, EduSight top right, Space Twin bottom left, Shelf Ready bottom right.
- Phone hero: Shelf Ready and Space Twin at the top, When? and EduSight at the bottom.
- In the grid, Space Twin moves ahead of Pay Reason. Every frame then leaves and returns on the same side.

## Company work

Three still cards join the Digital Mall card in the same grid and under the "Company work" filter:

| Card | Line below | Picture |
|---|---|---|
| Is it really me? | Identity checks for banks and lenders, blockfint | A face check |
| 2,000+ branches. One report. | Automated reporting, CP ORIGIN | A map of Thailand and a finished count |
| Nobody forgets to call back. | Lead tracking with LINE reminders, CP ORIGIN | A customer card, a reminder and a reply |

Each opens the same kind of dialog as the other cards, with the picture, two short sentences, and "Rebuilt with invented names and numbers." The draft does not have these dialogs yet.

## Build

- `index.html` gets the cards, dialogs, frame positions, a few styles and a short script. Pictures go in `assets/work/`.
- Clicking a hero frame still opens its project. The visitor statistics script stays.

## Checks

- Chromium and WebKit at 320, 390, 768, 1024 and 1440 px, and on a tall window, scrolling slowly, fast and backward.
- No card in view is ever missing or out of place after its entrance. No reversals, slow frames, sideways scroll or page errors.
- Resizing, filters, dialogs, direct links, keyboard use, reduced motion and no-script all work.
- A real phone has not been tested. The owner's phone is the final check, including whether it still feels dizzy.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
