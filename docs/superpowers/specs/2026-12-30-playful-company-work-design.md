# Self-playing company work: design

Date: 30 December 2026
Status: waiting for the owner's approval. This replaces the two earlier versions, which rebuilt the full tools.

## Goal

Company work returns as three short scenes inside the home page. A visitor scrolls, each scene plays by itself, and the project is clear without opening anything.

## What the owner decided

- Company work comes back, playful, with the old job stories and facts.
- It follows the Space Twin style.
- Full tool screens are too much. The projects should demo themselves while the visitor scrolls the profile.

The terms used here are explained in the [word list](2026-12-30-playful-company-work-reframe.md).

## The section

It sits after the project cards and before Experience. The heading is "At work, I make the boring parts disappear."

| Scene | Employer | What plays | Last frame |
|---|---|---|---|
| "2,000+ branches. One report." | CP ORIGIN | Six pins drop on a map of Thailand. One wrong number is fixed, the pins turn green and the count climbs from 2,010 to 2,016. | Full count, "Report sent" |
| "Nobody forgets to call back." | CP ORIGIN | A customer card hops from day to day toward "Boss". LINE sends a reminder, "I called" is the reply, and the card jumps back to today. | Green card at today |
| "Is it really you?" | blockfint | A line wipes from ID card to selfie. Red points do not match. A new photo is taken and the points line up. | "It's them" |

Each scene has a headline, at most two short sentences, the employer and "Play again". On laptops the text is on the left and the picture on the right. On phones the text comes first, then the picture.

Pictures of the last frames: [one](2026-12-30-playful-company-work/scene-1.jpg), [two](2026-12-30-playful-company-work/scene-2.jpg), [three](2026-12-30-playful-company-work/scene-3.jpg).

## Look

The section uses the home page font. The pictures take Space Twin's ink `#17172b`, blue `#2b4dff`, dark outlines, "?" pins and candy colours (mint, yellow, pink, lilac) on a pale lilac panel. There are no tool bars, tables, menus or panels inside panels.

## Behaviour

- A scene starts when 65% of its picture is visible, plays once in under five seconds, and stops on its last frame.
- Scrolling is never locked, slowed or used to drive the animation.
- With reduced motion, or without scripts, the last frame is shown.
- The pictures are hidden from screen readers, because the text beside them tells the same story.

## Build

- `index.html` gets the section, its styles and a short script. The styles describe the last frame, and the animations only describe how to reach it.
- The map of 2,016 dots is a separate file that loads when needed, so the first screen does not get heavier. Its outline is Natural Earth, public domain.
- No removed tool is restored. The hero, project cards, dialogs, `work/floor.html`, experience and skills do not change.
- Claims stay within what the site or its earlier versions already said. A small line says names and numbers are invented.

## Checks

- Chromium and WebKit at 320, 390, 768, 1024 and 1440 px: every scene plays once, ends on the right frame and replays.
- Reduced motion and no-script show the last frame.
- Fast scrolling past the section leaves no scene broken or half finished.
- No sideways scrolling and no page errors. The visitor statistics script is still there. Existing cards and dialogs still work.

## Release

Work stays on this branch. Merging to `main` publishes the site, so it needs the owner's yes after they see the finished section. Undo is a revert of the merge.
