# Words for "fly out left and right, jump back at the section, no dizziness"

Every link was opened on 30 December 2026 and uses the term this way. Earlier word lists are in this file's git history.

## Which problem is it?

"It makes me dizzy" could be:

| Term | The sign that tells it apart |
|---|---|
| **Scroll-linked motion** | Dizzy while scrolling, because pictures move, grow and turn in a different direction from the page |
| Too much scaling | Dizzy only when one picture grows very large |
| Jank | Uneven stutter, worse on a slow device |

The first fits best. In the last draft, four pictures moved for the whole scroll while the page moved the other way. One also grew to about three times its size. Frame times were steady, so it was not jank.

## The words, most useful first

1. **Scroll-triggered**: scrolling past a point starts a short animation, which then plays by itself. The opposite is scrubbing, where the scrollbar drags the animation.
   - Names: "jump back when scrolled to its section".
   - Used by: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), which offers both.
   - Ask for: "Trigger it once. Do not scrub it."
2. **Exit and entrance**: two separate animations, one for leaving and one for arriving.
   - Names: "fly out of screen" and "jump back".
   - Used by: [Animate.css](https://animate.style/), which sorts its effects into entrances and exits.
   - Ask for: "Exit to the nearest side. Enter from the same side."
3. **Vestibular trigger**: movement that upsets the inner ear's sense of balance.
   - Names: "it make me dizzy".
   - Used by: [W3C accessibility guidance](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html), which names dizziness and scroll effects.
   - Ask for: "Remove vestibular triggers: long travel, growing and turning."
4. **Duration**: how long one animation lasts.
   - Names: "faster".
   - Used by: [Nielsen Norman Group](https://www.nngroup.com/articles/animation-duration/), which recommends 100 to 500 ms for most.
   - Ask for: "Exit in 150 ms, enter in 450 ms."
5. **Ease-out**: starts fast and slows at the end.
   - Names: a jump back that lands softly.
   - Used by: [web.dev](https://web.dev/articles/the-basics-of-easing).
   - Ask for: "Ease out on entrance."
6. **Threshold**: the exact point that starts the animation.
   - Names: "when scrolled to it section".
   - Used by: [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).
   - Ask for: "Enter when the card is 20% up the screen."
7. **Hysteresis**: using different points for on and off, so it does not flicker between them.
   - Names: what stops frames flying in and out if you scroll a little.
   - Used by: [thermostats](https://en.wikipedia.org/wiki/Hysteresis).
   - Ask for: "Add hysteresis to the exit."
8. **Overshoot**: passing the target and coming back.
   - Names: the kind of "jump" you did not like before.
   - Used by: [Unity's SmoothDamp](https://docs.unity3d.com/ScriptReference/Vector3.SmoothDamp.html), which avoids it.
   - Ask for: "Fast, with no overshoot."
9. **Stagger**: a small delay between items.
   - Names: whether cards arrive together or one by one.
   - Used by: [GSAP](https://gsap.com/resources/getting-started/Staggers).
   - Ask for: "No stagger. Each row arrives when I reach it."
10. **Reduced motion**: a device setting that asks for less movement.
    - Names: visitors who feel dizzy like you did.
    - Used by: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
    - Ask for: "With reduced motion, nothing flies."

## Fields that solved this already

- **Virtual reality.** Carries over: [teleporting](https://en.wikipedia.org/wiki/Virtual_reality_sickness) instead of gliding reduces sickness, so a short jump can feel better than a long smooth trip. Breaks: a web page fills much less of your view. Returns: vestibular trigger, duration.
- **Theatre.** Carries over: performers wait in the [wings](https://en.wikipedia.org/wiki/Theater_drapes_and_stage_curtains), out of sight at the sides, then enter. Breaks: a visitor can scroll backward, but a play cannot. Returns: exit and entrance, threshold.
- **Research on self-motion.** Carries over: large moving surroundings can make you feel that [you are moving](https://en.wikipedia.org/wiki/Illusions_of_self-motion). Breaks: those studies use much larger displays. Returns: scroll-linked motion.

## What you did not mention

- **Scrolling back up.** The frames should fly back into the hero.
- **Fast scrolling.** A card must never stay missing.
- **Phones.** Left and right are close, so the same trip is much shorter.

## Your request, rewritten

> Make the hero frames **exit** to the nearest side in about 150 ms once I start scrolling. When I reach the work section, **trigger** a fast **entrance** from the same side, with **ease-out** and no **overshoot**. Do not **scrub**, grow or turn anything. Turn it all off with **reduced motion**.
