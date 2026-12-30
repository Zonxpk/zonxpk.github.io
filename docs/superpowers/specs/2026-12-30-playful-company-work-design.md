# The hero becomes the company work: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the earlier versions.

## Goal

One continuous movement carries the visitor from the hero through three company stories. Nothing bounces, pops or cuts.

## What the owner decided

- Company work comes back, playful, with the old job stories and facts.
- Space Twin style, small, and the projects demo themselves while the visitor scrolls the profile.
- It morphs from the hero into the section below, and the motion must not be jumpy.

The terms used here are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## The movement

![Stages](2026-12-30-playful-company-work/stages.jpg)

1. **Hero to section.** The character and its coloured tile travel down and grow into the stage, tied to the scroll. The rest of the hero fades.
2. **"Is it really me?"** (blockfint). A line scans the character's face, points appear, and "It's me" is confirmed.
3. **"2,000+ branches. One report."** (CP ORIGIN). The character turns into 2,016 dots. The dots flow into a map of Thailand. Six open branches are fixed and the count climbs from 2,010 to 2,016.
4. **"Nobody forgets to call back."** (CP ORIGIN). The same dots flow into a customer card and a line of days. The card slides toward "Boss", LINE sends a reminder, "I called" is the reply, and the card slides back to today.

The page then continues to "Go on, press something."

## Motion rules

- One number, from 0 to 3, describes the whole story. Every picture is worked out from that number, so it can stop, continue or reverse anywhere.
- The trip from the hero follows the scroll. Each story starts when its text arrives and plays in about four seconds.
- Movement speeds up and slows down gently and never passes its target. It moves faster to catch up with a fast visitor, but never skips.
- On screen, the character moves in one direction only and never shrinks on its way to the stage. The hero text fades before the character can cover it.
- No bounce, flash, hop or hard swap. Small labels fade in with a 10 px rise.
- Scrolling is never locked or slowed.
- With reduced motion, the hero keeps its character and the stage shows each finished picture without movement.
- Without scripts, the hero looks as it does today and the stories show as text.

## Page

- The section comes directly after the hero. The project cards move below it. This is needed for the morph.
- On laptops the stage stays on the right while the text scrolls on the left. On phones the stage stays at the top and the text scrolls below.
- Each story has a headline, at most two short sentences, the employer and "Play again". A small line says names and numbers are invented.
- The hero looks the same until the visitor scrolls. Project cards, dialogs, `work/floor.html`, experience and skills keep their content.

## Build

- `index.html` gets the section and its styles. The motion goes in `assets/story.js` and the map points in `assets/thailand.js`. The outline is Natural Earth, public domain.
- The dots are drawn on a canvas, and labels are SVG. The character image is the one already in the hero.
- No removed tool is restored.

## Checks

- Chromium and WebKit at 320, 390, 768, 1024 and 1440 px, scrolling slowly, fast and backward.
- Measured on every run: frame times, no backward movement while playing forward, no change of direction on the way from the hero, and no sudden change in speed.
- Resizing and rotating in the middle of the story keeps everything in place.
- Reduced motion and no-script both show the full story.
- No sideways scrolling and no page errors. The visitor statistics script is still there. Existing cards and dialogs still work.
- A real phone has not been tested yet. The owner's phone is the final check.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished section. Undo is a revert of the merge.
