# Words for one-hit sounds and a dash on every slide

Date: 2 January 2027. This list replaces the earlier ones, which stay in the git history. Every link was opened and checked for the use described here.

Update, later the same day: the pop sounded like a button press, so other sounds were tried. The owner chose a very quiet mechanical knock on every slide. See the [agreed design](2027-01-02-company-work-icon-flow.md). The research below still holds.

## Which problem is it?

| It could be | Term | Sign that it is this one |
|---|---|---|
| One sound holds several hits | **Phrase instead of one-shot** | You say "multi rhythm" |
| Sounds come too often | Alarm fatigue | A single hit still annoys after a few slides |
| The tone itself is unpleasant | Timbre | You dislike even one hit on its own |

The first fits. The old sounds had about three to five hits each, such as paper, paper, paper, stamp, bell. Each is now one hit.

## What other portfolios do

Each site was opened in a browser on 2 January 2027 with its sound switched on, and every sound it started was measured. None of these draws its page in 3D, except where noted. A hit is one audible strike.

| Site | Sound | Hits | Length |
|---|---|---|---|
| [Josh W. Comeau](https://www.joshwcomeau.com), developer | Pops and switches. 9 of the 12 files it loads have one hit | 1 | 0.03 to 0.26 s |
| [Arcord](https://arcord.studio/en/), web studio, one 3D phone | One soft note per element, each at its own pitch | 1 | 0.7 to 2.5 s |
| [Garcy Studio](https://www.garcy.studio/), web studio | Quiet background music and a message chime | 2 | 1 s |
| [Wetting Studio](https://alexandrewetting.com/), web studio | A background loop, no clicks | none | loops |
| [DKTON](https://tympanus.net/codrops/2026/11/12/dkton/), sound designer | A sound on hover, with a limit on how many play together. Read, not measured | not known | not known |

The pattern for short interface sounds is one hit. This site now follows the first two: a pop as short as Josh Comeau's, and a pitch of its own for each section as on Arcord.

## Terms, most useful first

| # | Term and plain meaning | The part of your words it names | Used this way in | What to ask an agent for |
|---|---|---|---|---|
| 1 | **One-shot**: a single short sound, such as one button press. | "single rhythm sound" | [Codrops, Button Sounds](https://tympanus.net/codrops/discover/button-sounds/) | "Use a one-shot with one hit." |
| 2 | **Cue**: a sound that has one job. | "which sound they use" | [Cuelume](https://cuelume.dev) | "One cue for entering a section, nothing else." |
| 3 | **Envelope**: how a sound rises and fades. | Why a hit feels soft or sharp | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques) | "Soften the attack, or shorten the release." |
| 4 | **Interrupt**: a new sound cuts off the one still playing. | Two rhythms at once | [use-sound](https://github.com/joshwcomeau/use-sound) | "Interrupt the last cue, never overlap." |
| 5 | **Step enter**: the moment a part of a scrolling story arrives. | "not show on every slide" | [Scrollama](https://github.com/russellsamora/scrollama) | "Start the dash on step enter, for every slide." |
| 6 | **Visibility of system status**: always showing people where they are. | The dash | [Nielsen Norman Group](https://www.nngroup.com/articles/visibility-system-status/) | "Keep the progress dash on every slide." |
| 7 | **Sticky position**: an element that stays at an edge while its section scrolls. | The bar on Space Twin | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position) | "Keep the bar sticky until the section ends." |
| 8 | **Earcon**: a brief, distinctive sound that stands for one event. | The pop | [Earcon](https://en.wikipedia.org/wiki/Earcon) | "Same earcon, one step higher per section." |

## Neighboring fields

**Opera.** A [leitmotif](https://en.wikipedia.org/wiki/Leitmotif) is a short phrase tied to one idea. The link between sound and section carries over. It breaks on length: the last version used a small phrase for each section, and that was the problem. Terms that return: earcon.

**Hospitals.** Too many alarms cause [alarm fatigue](https://en.wikipedia.org/wiki/Alarm_fatigue). Fewer and shorter sounds carry over. It breaks on stakes, because nobody is harmed by a missed pop. Terms that return: cue, interrupt.

## What you did not mention

- **The first slide.** Its dash used to fill before the slide was on screen. It now waits until the visitor arrives.
- **Space Twin.** It had no dash at all. It now has the same bar, and its last button goes to All work.
- **Sideways phones.** The window is too low for a fixed bar, so there it sits below Space Twin.

## Your description, rewritten

> Every slide, Space Twin included, shows the progress bar, and its dash starts to fill on step enter. Each section plays one cue: a soft one-shot with a single hit, the same pop each time and one step higher per section. A new cue interrupts the last one.
