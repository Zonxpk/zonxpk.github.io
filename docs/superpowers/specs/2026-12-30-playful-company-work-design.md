# Playful company work: design

Date: 30 December 2026
Status: waiting for the owner's approval

## Goal

Bring the removed company demos back to the portfolio and make them fun to use, while each one still reads as a real internal tool. Visitors are hiring managers and technical leads who scan for one to three minutes.

It works if a visitor can say what the tool is for within a few seconds, finish one real task, and remember one moment from it.

## What the owner decided

- Bring the company work back, playful, with the old context (30 December).
- Put the fun inside the real tools. Do not limit it to the home page, and do not turn the tools into games (30 December).
- Earlier feedback still applies: no plain admin look, no unserious poster pages, many connected screens, practical UX, calm contrast, readable fonts, no cartoon characters, no faces on stickers, and no "floor plan expert" impression.

- Make it more compact and follow the style of Space Twin (30 December). This replaces an earlier EduSight-style mock.

## Assumptions to confirm

- "Old context" means the same job stories, facts and invented data. It does not mean the old look.
- The monthly report, identity case and check rules come back too, although they were discarded on 28 December.
- 1Moby stays in Experience only. It gets no work card.

## Scope

In scope:

- **Mall Ops** (CP ORIGIN): My work, Floor plan, Event bookings, Leads, Monthly report, Branches, Site visits, Approvals and Activity log.
- **Identity checks** (blockfint): Review queue, case, All cases, Customer capture, Check rules, Quality and Activity log.
- Home page: two cards and dialogs return, and the mall card gets a new picture and its fuller story.

Out of scope: hero layout, headline, bio, stickers, experience, skills, resume, the owner's own products, and new claims or numbers.

## Look

The target is the Space Twin demo tool, and denser. Both tools look like they come from the same maker as Space Twin.

- **Frame:** a 48 px bar across the top holds the sections. There is no side menu. The page is light grey `#f5f5f7` with white panels, 16 px corners, a soft violet shadow and 12 px gaps.
- **Type:** Inter only. Body text is 13 px, table headings 12 px, page titles 25 px. Nothing is smaller than 12 px. Phones use 15 px body text.
- **Colour:** ink `#17172b` and blue `#2b4dff` for selection and the main action. Candy colours appear only on data: pink `#ff8a9f` for failed, yellow `#ffd65c` for soon, mint `#a8e6cb` for fine, lilac `#e9e8f1` for board columns.
- **Details:** dark outlines on chips, round "?" pins with one square corner, dashed outlines for empty spaces.
- **Density:** at 1280 by 800 a key screen shows its list, the selected item and the action without scrolling. Table rows are about 34 px high on laptops. Every control is at least 44 px high on phones.

Text meets WCAG AA contrast, and status is never shown by colour alone.

Mock pictures: [monthly report](2026-12-30-playful-company-work/report.jpg), [leads](2026-12-30-playful-company-work/lead.jpg), [identity case](2026-12-30-playful-company-work/id.jpg). They set the direction. They are not finished screens.

## Where the fun is

Each key screen has one moment, and that moment explains the work.

| Screen | Moment | What it explains |
|---|---|---|
| Monthly report | Six late branches are pinned on a map of 2,016 dots. An approved fix turns its pin into a green dot. Publishing sends a wave from north to south. | Which branches still need a person |
| Leads | "Next day" moves each quiet customer one column toward the manager, and the LINE bot sends its reminder. | When a lead is escalated |
| Approvals | A stamp lands on the approved item. | A second person must agree |
| Identity case | A sliding line compares the card with the selfie. Points that disagree are red. | Why the check failed |
| Check rules | Moving the pass mark tips cases from pass to review immediately. | What a stricter rule costs |
| Customer capture | A ring fills around the face as each step is done. | What the bank's customer sees |

All other screens stay quiet: clear lists, tables and forms in the same style. Page titles may be light ("2,010 in. Six to chase."). Labels, buttons and errors stay literal. Titles come from the current data, so they never become wrong after an action.

## Structure

The site has no build step, and that does not change.

- `work/console.css` and `work/console.js`: shared frame. Restored from `12ec7bf`. The stylesheet is rewritten for the new look, and the script keeps its routing, focus and saved state.
- `work/mall.js` and `work/identity.js`: rules and data. Restored without rule changes, except that the floor plan's Events view moves in from `floor.js`.
- `work/mall-pages.js` and `work/identity-pages.js`: screens. Restored, then the six key screens are redrawn.
- `work/thailand.js`: the 2,016 dot positions. Restored from `72677b1`. The outline is Natural Earth, public domain.
- `work/floor.html`: becomes a redirect to the floor plan inside Mall Ops, so old links work and there is only one floor plan.

The removal commit is not reverted, because the home page changed after it. Files are restored one by one, and home page parts are added by hand.

Each action goes through the rules file, which returns the new state. The screen redraws from that state and then plays its moment. Animation never holds or changes data.

## Home page

- Eight cards. The owner's products stay first, then Digital Mall Management System, LINE lead assistant and Identity checks. The first card stays large, and the last one is two columns wide so the grid has no gap.
- The mall card uses the monthly report picture, not the floor plan.
- Dialog text returns from `12ec7bf`, including the "rebuilt with invented data" note. The only figures are those already used: 2,000+ branches, 200+ users and 10 modules.
- Card and dialog use the same picture, so the existing opening motion keeps working.

## Phones, keyboard and motion

- On phones the top bar scrolls sideways, the map sits above the list, and lead columns become tabs, as on the Space Twin board. The chat follows below.
- The comparison line and pass mark are native range inputs, so touch and arrow keys work.
- With reduced motion, every action goes straight to its result.
- No sound.

## Errors

- A rejected action keeps the form filled in and says what is missing next to the field.
- An unknown address opens the tool's first screen.
- Damaged saved state resets to the starting data.
- If the map file fails to load, the branch list still does the whole job.

## Checks

- Restored rule tests pass: `mall.test.js` and `identity.test.js`, with the event checks from `floor.test.js` moved into the mall test.
- Click-through in Chromium and WebKit at 320, 390, 768, 1024 and 1440 px: fix and approve a branch, publish, move a lead to the manager, decide an identity case, change the pass mark, and open every home card.
- No sideways scrolling, no page errors, and focus returns after each dialog.
- The analytics scripts on the home page are still present.
- The owner sees before and after pictures before anything is published.

## Release

Work stays on `t3/playful-company-work-context`. Merging to `main` publishes the site, so it needs the owner's yes after they have seen the finished screens. Undo is a revert of the merge.
