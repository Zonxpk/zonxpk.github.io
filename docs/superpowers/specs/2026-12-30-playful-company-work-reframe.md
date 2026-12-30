# Words for hiding Before and revealing After

Date: 31 December 2026. This list replaces the earlier ones, which stay in the git history. Every link was opened and checked for the use described here.

## Which problem is it?

| It could be | Term | Sign that it is this one |
|---|---|---|
| Two ideas share one stage | **Staging** | You say "it just look like one presentation that just highlight piece by piece" |
| The change happens, but nobody feels it | Transition | Before is already gone, and you still ask what changed |
| Both halves look alike | Contrast | They are separate, but a visitor cannot tell which is which |

Staging fits best. The last version kept Before and After on one page and only changed what was bright. Transition is the second half of your request, so the terms below cover both.

## Terms, most useful first

| # | Term and plain meaning | The part of your words it names | Used this way in | What to ask an agent for |
|---|---|---|---|---|
| 1 | **Staging**: present one idea at a time so the viewer knows where to look. | "before should hide when after it show" | [Twelve principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation) | "One idea on stage at a time." |
| 2 | **Scene**: one part of a story with its own place and action. | "better to split" | [Scene](https://en.wikipedia.org/wiki/Scene_(performing_arts)) | "Make Before and After two scenes, each with its own headline and picture." |
| 3 | **Fragment**: one piece of a slide that is highlighted or revealed step by step. | "highlight piece by piece" | [reveal.js fragments](https://revealjs.com/fragments/) | "No fragments here. Use separate slides." |
| 4 | **Wipe**: a new picture replaces the old one behind a moving edge. | "animate reveal hide" | [Wipe](https://en.wikipedia.org/wiki/Wipe_(transition)) | "Wipe After across Before from left to right." |
| 5 | **Stagger**: items enter one shortly after another, in one direction. | "use motion to present that" | [Material Design](https://m1.material.io/motion/choreography.html) | "Stagger the cards just behind the edge of the wipe." |
| 6 | **Assertion headline**: a title that states the takeaway, not the topic. | What each scene says | [Assertion-evidence approach](https://www.assertion-evidence.com/) | "Give Before a problem headline and After a result headline." |
| 7 | **Sticky graphic**: a picture that stays in place while scrolling changes it. | "2 scroll per showcase" | [The Pudding](https://pudding.cool/process/scrollytelling-sticky/) | "Keep the stage sticky and change scenes at each stop." |
| 8 | **Clip path**: the browser feature that shows only part of an element. | How the reveal is built | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path) | "Animate the clip path, so nothing slides or grows." |

## Neighboring fields

**Film.** A wipe tells the viewer that one situation replaced another. It breaks on control: a film plays once, while a visitor can scroll back, so the wipe also has to run in reverse. Terms that return: scene, wipe.

**Comics.** Readers connect two panels by themselves, which [Understanding Comics](https://en.wikipedia.org/wiki/Understanding_Comics) calls closure. So Before does not have to stay visible for After to make sense. It breaks on space: a comic shows both panels on one page, and here the first one is gone. That is why both scenes use the same place names and numbers. Terms that return: scene, staging.

## What you did not mention

- **Taking over the scroll.** Moving one stop per scroll is a form of [scrolljacking](https://www.nngroup.com/articles/scrolljacking-101/), and some visitors dislike it. The deck keeps normal scrolling on phones, and the chapter buttons jump to any story. Nine stops is close to the limit.
- **Motion sickness.** Motion that starts from an action [can make some people sick](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html). In a wipe only the edge moves, and visitors who ask for reduced motion see plain stacked slides.
- **Comparing.** With Before hidden, nobody can check one against the other at a glance. The big picture at the end still shows the pairs side by side.

## Your description, rewritten

> Each company story is two scenes on one sticky stage. The first scroll shows Before: a problem headline and a picture of the old steps, all at once. The second scroll wipes After across it in the story's own color, until Before is gone, and the new steps enter in a stagger behind the edge. Nothing is highlighted piece by piece. Pointing at a step shows its details.
