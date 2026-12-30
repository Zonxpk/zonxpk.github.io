# Words for "scroll, and they demo themselves"

Every link was opened on 30 December 2026 and uses the term this way.

## Which problem is it?

| It could be | Term | The sign that tells it apart |
|---|---|---|
| Each demo starts when it comes into view, then plays by itself | **Scroll-triggered animation** | It keeps moving when you stop scrolling |
| Your finger moves the demo forward and back | Scroll-driven animation | It stops when you stop, and rewinds when you scroll up |
| A demo you must click through | Stepper | Nothing happens until you press Next |

The first one fits best, because you said the demos should "demo themselves".

## The words, most useful first

1. **Scroll-triggered animation**: an animation that starts at a scroll position and then runs on its own time.
   - Names: "scroll and demo themselves".
   - Used by: [Chrome for Developers](https://developer.chrome.com/blog/scroll-triggered-animations), next to the older scroll-driven kind.
   - Ask for: "Trigger it when it is 65% visible. Do not tie it to scroll position."
2. **Attract mode**: a machine that plays itself to draw in people walking past.
   - Names: "demo themselves".
   - Used by: [arcade games](https://en.wikipedia.org/wiki/Attract_mode). Space Twin's own hero code is in a file called `attract.js`.
   - Ask for: "Give each project an attract mode under five seconds."
3. **Simplified user interface**: a drawing of a screen that turns unimportant parts into plain shapes and keeps the one part that matters.
   - Names: "still too much".
   - Used by: [software guides and marketing](https://en.wikipedia.org/wiki/Simplified_user_interface).
   - Ask for: "Show a simplified UI, not the full screen."
4. **Minimalist design**: every extra piece of information competes with the important ones.
   - Names: "too much".
   - Used by: [Nielsen Norman Group](https://www.nngroup.com/articles/aesthetic-minimalist-design/).
   - Ask for: "Remove everything the story still works without."
5. **Scrollytelling**: a story that moves forward as the reader scrolls.
   - Names: "scroll ... in my profile".
   - Used by: [The Pudding](https://pudding.cool/process/introducing-scrollama/).
   - Ask for: "One scene per project, in reading order."
6. **Step**: one block of the page that fires an event when it crosses a line on the screen.
   - Names: the moment each demo starts.
   - Used by: [Scrollama](https://github.com/russellsamora/scrollama).
   - Ask for: "Three steps. Each one plays once."
7. **Staging**: directing attention so that one idea is clear.
   - Names: what the eye should follow in each scene.
   - Used by: [the twelve principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation).
   - Ask for: "Move one thing at a time."
8. **Object constancy**: the same thing stays trackable while it changes.
   - Names: why a customer card should travel instead of vanishing and reappearing.
   - Used by: [Mike Bostock](https://bost.ocks.org/mike/constancy/).
   - Ask for: "Move the card. Do not cut to a new one."
9. **Key frame**: a drawing that defines where a movement starts or ends.
   - Names: what people see after the demo stops.
   - Used by: [animation and film](https://en.wikipedia.org/wiki/Key_frame).
   - Ask for: "The last key frame must explain the project without motion."
10. **Scrolljacking**: changing the normal speed or direction of scrolling.
    - Names: the thing to avoid.
    - Used by: [Nielsen Norman Group](https://www.nngroup.com/articles/scrolljacking-101/), which tested it with users.
    - Ask for: "Never lock or slow my scroll."

## Fields that solved this already

- **Arcades.** Carries over: a short loop that sells without instructions. Breaks: a cabinet loops forever in a noisy room, but a loop beside text distracts. Returns: attract mode.
- **Data journalism.** Carries over: one point per step, and designing for phones first. Breaks: readers came for the story, while recruiters skim. Returns: scrollytelling, step, [stepper](https://pudding.cool/process/responsive-scrollytelling/).
- **Animated film.** Carries over: one clear action, then a strong final pose. Breaks: the audience cannot scroll away. Returns: staging, key frame.

## What you did not mention

- **The five second rule.** Movement that starts by itself, lasts over five seconds and sits beside other content needs [a way to pause, stop or hide it](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). Keep each scene under five seconds.
- **People who turn motion off.** They should see the finished picture.
- **Fast scrollers.** Someone who never stops must still understand it from the headline and one frame.
- **Replay.** People look up late, so each scene needs "Play again".

## Your request, rewritten

> Replace the company tools with three **scroll-triggered** scenes inside my home page. Each project gets an **attract mode** under five seconds, drawn as a **simplified UI** with one idea and one moving object. No **scrolljacking**. Each scene ends on a **key frame** that explains the project without motion.
