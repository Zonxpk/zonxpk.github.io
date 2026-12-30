# The hero's project frames slide down into the work grid: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions, including the character and dot morph.

## What the owner decided

- The character does not change or travel. The company works do not change into each other.
- The project frames in the hero move down to the section below.
- Company work comes back, and motion is not jumpy.

## The movement

![Frames](2026-12-30-playful-company-work/frames.jpg)

- As the visitor scrolls, the framed project pictures slide from the hero into their own cards under "Go on, press something."
- They move together, straighten and grow to the size of their card. The movement follows the scroll, slows as it lands, and reverses when scrolling back.
- "I'm Xon", the character and the stickers scroll away as they do today. Frames pass behind the character.
- Each card shows an empty slot until its picture lands. The heading fades in once the frames have passed it.
- On laptops all four frames move. On phones only the two beside the grid move, because the top two would cross the text.
- The hero frames change places so each starts above its card: When? top left, EduSight top right, Space Twin bottom left, Shelf Ready bottom right. On phones, When? and EduSight sit at the bottom.
- There is no travel with reduced motion, or when the window is tall enough to show the cards at once.

## Company work

Three still cards join the Digital Mall card in the same grid and under the "Company work" filter:

| Card | Line below | Picture |
|---|---|---|
| Is it really me? | Identity checks for banks and lenders, blockfint | A face check |
| 2,000+ branches. One report. | Automated reporting, CP ORIGIN | A map of Thailand and a finished count |
| Nobody forgets to call back. | Lead tracking with LINE reminders, CP ORIGIN | A customer card, a reminder and a reply |

Each opens the same kind of dialog as the other cards, with the picture, two short sentences, and "Rebuilt with invented names and numbers." The draft does not have these dialogs yet.

## Build

- `index.html` gets the cards, dialogs, frame positions and a short script. Pictures go in `assets/work/`.
- The browser's own scroll-driven animation moves the frames. Browsers without it get the same movement from a scroll listener.
- Clicking a hero frame still opens its project. The visitor statistics script stays.

## Checks

- Chromium and WebKit at 320, 390, 768, 1024 and 1440 px, scrolling slowly, fast and backward with real scroll input.
- Each frame lands within 2 px of its card and returns to its starting place.
- No frame reverses more than once on the way down, and frame times stay steady.
- Resizing mid-way, filters, dialogs, keyboard use, reduced motion and no-script all work, with no page errors or sideways scroll.
- A real phone has not been tested. The owner's phone is the final check.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
