# Words for the moving dash and the section sounds

Date: 2 January 2027. This list replaces the earlier ones, which stay in the git history. Every link was opened and checked for the use described here.

## Which problem is it?

**"Too solid" dash**

| It could be | Term | Sign that it is this one |
|---|---|---|
| The end is cut straight | **Line cap** | You say "end of dash should be rounded" |
| It jumps to its new length | **Easing** | You say "I want dash to have animation" |
| It is too dark or thick | Visual weight | It still feels heavy when it is round and moving |

The first two fit, and both changed. The color stayed.

**"Annoying" sound**

| It could be | Term | Sign that it is this one |
|---|---|---|
| It plays too often | **Alarm fatigue** | You say "if it sound out everytime it too annoy" |
| The sounds are unpleasant | Timbre | You dislike even the first one |

Frequency fits, because you asked for the playful sounds back.

## Terms, most useful first

| # | Term and plain meaning | The part of your words it names | Used this way in | What to ask an agent for |
|---|---|---|---|---|
| 1 | **Step enter**: the moment a part of a scrolling story arrives. | "just when enter each section" | [Scrollama](https://github.com/russellsamora/scrollama) | "Play on step enter only." |
| 2 | **Earcon**: a brief, distinctive sound that stands for one event. | "playful sound" | [Earcon](https://en.wikipedia.org/wiki/Earcon) | "One earcon per section, under one second." |
| 3 | **Auditory icon**: an everyday sound used the same way. | The paper, the camera, the shop bell | [Auditory icon](https://en.wikipedia.org/wiki/Auditory_icon) | "Use auditory icons that match the story." |
| 4 | **Step indicator**: a bar in segments that shows where you are. | "dash on bottom" | [US Web Design System](https://designsystem.digital.gov/components/step-indicator/) | "Animate the current segment of the step indicator." |
| 5 | **Round line cap**: a line that ends in a half circle. | "end of dash should be rounded" | [MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/stroke-linecap) | "Keep a round cap on the moving end." |
| 6 | **Ease-out**: a movement that starts fast and slows to a stop. | "have animation" | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function) | "Fill the dash with an ease-out, about 0.65 seconds." |
| 7 | **Debounce**: ignore events that come too close together. | Hurrying past several sections | [MDN](https://developer.mozilla.org/en-US/docs/Glossary/Debounce) | "Debounce the sounds, so only the section I stop at plays." |
| 8 | **User activation**: the press a browser wants before some features work. | Why there is a Sound button | [MDN](https://developer.mozilla.org/en-US/docs/Web/Security/User_activation) | "Start audio from the button press." |

## Neighboring fields

**Hospitals.** Staff who hear too many alarms stop reacting to them, which is called [alarm fatigue](https://en.wikipedia.org/wiki/Alarm_fatigue). The lesson carries over: fewer sounds mean more. It breaks on stakes, because nobody is harmed by a missed sound here. Terms that return: debounce.

**Opera and film.** A [leitmotif](https://en.wikipedia.org/wiki/Leitmotif) is a short musical phrase tied to one person, place or idea. Each section now has its own in the same way. It breaks on length: an opera has hours to teach the phrase, so here the sound must explain itself. Terms that return: auditory icon.

## What you did not mention

- **Recruiters at work.** Sounds stay off until the visitor presses Sound. [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) also discourages sound that starts by itself.
- **Going back.** Entering a section from below plays its sound too.
- **Reduced motion.** The dash changes without movement for visitors who ask for that.

## Your description, rewritten

> The step indicator under the company stories fills with an ease-out and keeps a round cap while it moves: half for Before, full for After. On step enter, each company story and Space Twin plays one playful earcon of its own. Everything else is silent, and hurrying past sections plays only the one where the visitor stops.
