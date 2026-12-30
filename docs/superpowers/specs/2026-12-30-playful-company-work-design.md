# A showcase above the work grid, with a quick frame exit: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## What the owner decided

- The hero frames fly off the left and right sides, faster than the last draft, and jump back when their section is reached.
- The company showcase sits above the grid, as in the earlier draft.
- Space Twin moves into the showcase, and visitors can use it on the profile.
- The character and the works do not morph. Nothing follows the scrollbar, because that caused dizziness.

The motion terms are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## Page order

![Showcase and grid](2026-12-30-playful-company-work/showcase.jpg)

1. **Hero.** Same content. When? and EduSight are at the top and Space Twin and Shelf Ready at the bottom on laptops. On phones the pairs swap.
2. **Showcase.** Space Twin, then three company stories.
3. **Grid.** When?, EduSight, Shelf Ready, Pay Reason and the Digital Mall. Space Twin leaves the grid.
4. Experience, skills and contact do not change.

## Frame movement

- **Exit:** 0.15 seconds, starting after about 2.5% of a screen of scrolling. Scrolling back to the top returns the frames.
- **Entrance:** under 0.5 seconds, from the nearest side, when the card is 20% up the screen. Space Twin's frame returns as the showcase plan. The other three return as grid cards.
- Movement is only sideways, with no bounce, growing or turning.

## Space Twin: "One shop pays too little. Find it."

- A colored plan of an invented mall. Tapping a shop shows the space it uses, the space it pays for and two bars.
- Lumen Optical uses 91.9 sqm and pays for 80.6. Finding it shows that ฿15,255 a month may be missing.
- "Show me" reveals the answer. "How I built it" opens the existing dialog. "Open the full demo" goes to the live site.
- The plan and results come from Space Twin's own sample and rules, saved as a small drawing. Nothing loads from the live site.
- Every shop works with a mouse, touch or keyboard. On the narrowest phones the smallest shop is 20 px wide, so "Show me" is the easy way to the answer there.

## Company stories

| Story | Employer | What plays |
|---|---|---|
| Is it really me? | blockfint | A line scans the character's face, points appear, "It's me" |
| 2,000+ branches. One report. | CP ORIGIN | Six open branches are fixed and the count reaches 2,016 |
| Nobody forgets to call back. | CP ORIGIN | A waiting customer gets close to "Boss", LINE reminds, "I called" |

- Each has its own frame, plays once in about three seconds when it is in view, and stops on the finished picture. "Play again" replays it.
- Below them: "Rebuilt with invented names and numbers."

## Build

- `index.html` gets the section and styles. The script goes in `assets/showcase.js`.
- With reduced motion, nothing flies or plays and the finished pictures show. Space Twin still works. Without scripts, the finished pictures and all cards still show.
- The visitor statistics script stays.

## Checks

- Chromium and WebKit at 320, 390, 768, 1024 and 1440 px, and on a tall window, scrolling slowly, fast and backward.
- No card or plan in view is missing or out of place. No reversals, slow frames, sideways scroll or page errors.
- The game, replay, filters, dialogs, direct links, keyboard, resizing, reduced motion and no-script all work.
- A real phone has not been tested. The owner's phone is the final check, including whether it still feels dizzy.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished page. Undo is a revert of the merge.
