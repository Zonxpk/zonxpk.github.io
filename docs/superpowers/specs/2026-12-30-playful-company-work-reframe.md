# Words for "morph from hero to below, and not jumpy"

> The owner later chose a simpler version: only the hero's project frames move. Terms 1, 6, 9 and 10 still apply; the container and halftone ideas are no longer used.

Every link was opened on 30 December 2026 and uses the term this way. The earlier word list, about demos that play themselves, is in this file's git history.

## Which problem is it?

"Morph from hero to below" could be:

| Term | The sign that tells it apart |
|---|---|
| **Shared element transition** | One thing you already see travels down and becomes the next section |
| Match cut | The next section only has the same shape in the same place. Nothing travels. |
| Page transition | The whole screen changes at once |

"Jumpy" could be:

| Term | The sign that tells it apart |
|---|---|
| **Overshoot and hard swaps** | It looks wrong even on a fast computer: things bounce, pop in or vanish |
| Jank | Frames are dropped, so even a simple slide stutters |

The first of each fits best. The last draft had bouncy easing, a hopping card, a white flash and three separate pictures. In the new draft, frames measured a steady 16.7 ms, so slowness is not the cause.

## The words, most useful first

1. **Shared element transition**: one element moves from its old place to its new one, so both places feel connected.
   - Names: "morph from hero to below section".
   - Used by: [Android](https://developer.android.com/develop/ui/compose/animation/shared-elements).
   - Ask for: "Make my hero character the shared element."
2. **Object constancy**: the same thing stays trackable while it changes.
   - Names: why three separate pictures felt like jumps.
   - Used by: [Mike Bostock](https://bost.ocks.org/mike/constancy/).
   - Ask for: "The same 2,016 dots make every picture."
3. **Critically damped**: reaches the target quickly without passing it.
   - Names: "not jumpy".
   - Used by: [physics](https://en.wikipedia.org/wiki/Damping).
   - Ask for: "Critically damped. No bounce."
4. **Overshoot**: going past the target and coming back.
   - Names: the bounce you saw.
   - Used by: [Unity's SmoothDamp](https://docs.unity3d.com/ScriptReference/Vector3.SmoothDamp.html), which promises none.
   - Ask for: "Zero overshoot anywhere."
5. **Inbetweening**: creating the frames between two key frames.
   - Names: "morph".
   - Used by: [animation](https://en.wikipedia.org/wiki/Inbetweening).
   - Ask for: "Show every in-between. Do not fade one picture into another."
6. **Scrub**: scroll position controls the animation, like dragging a video's progress bar.
   - Names: the trip from the hero to the section.
   - Used by: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).
   - Ask for: "Scrub the trip. Let each story play by itself."
7. **Container transform**: a box changes size and shape to become the next box.
   - Names: the coloured tile that grows into the stage.
   - Used by: [Material motion](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md).
   - Ask for: "The hero tile is the container."
8. **Halftone**: a picture made of dots.
   - Names: how the character can become a map.
   - Used by: [printing](https://en.wikipedia.org/wiki/Halftone).
   - Ask for: "Turn the character into halftone, then move the dots."
9. **Interruptible motion**: movement that can change direction at any moment.
   - Names: scrolling back up in the middle.
   - Used by: [Apple's Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/).
   - Ask for: "If I scroll back, reverse from where it is."
10. **Jank**: stutter from slow frames.
    - Names: the other kind of "jumpy", on an old phone.
    - Used by: [MDN](https://developer.mozilla.org/en-US/docs/Glossary/Jank).
    - Ask for: "Measure frame times on both sizes."

## Fields that solved this already

- **Film editing.** Carries over: a [match cut](https://en.wikipedia.org/wiki/Match_cut) keeps the eye in one place. Breaks: viewers cannot scroll backward. Returns: object constancy.
- **Game cameras.** Carries over: follow a target with damping instead of snapping. Breaks: a game controls its own pace, while a visitor may scroll past in a second. Returns: critically damped, overshoot.
- **Print.** Carries over: dots can hold any picture. Breaks: print dots never move. Returns: halftone.

## What you did not mention

- **Order.** For the hero to flow into this section, it must come right after the hero. Your project cards move below it.
- **Fast scrollers.** The motion must catch up smoothly instead of skipping.
- **People who turn motion off.** They see finished pictures with no travel.
- **Old phones.** Moving 2,016 dots needs a check on a real device.

## Your request, rewritten

> Make my hero character a **shared element**. As I scroll, **scrub** its tile down into the section as a **container transform**. Then turn it into **halftone** dots that become each company story, so there is **object constancy** from start to end. All motion is **critically damped**, with no **overshoot**, and **interruptible**.
