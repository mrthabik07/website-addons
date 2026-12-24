# Design notes / UI

## UX laws
1. **Closure:** show half a card at the edge so people know to swipe.
2. **Figure-ground:** dim the background behind a modal or menu.
3. **Parkinson's law:** shrink the task: fewer fields, short steps, autofill.
4. **Connectedness:** lines that join items make them read as one group.
5. **Choice overload:** fewer choices, more "yes". Show 3 options, hide the rest.

## Design laws (more)
| Law | Meaning | Use it |
|---|---|---|
| Aesthetic-usability effect | People see good-looking design as easier to use. | Polish the look, but still test it. |
| Law of proximity | Things close together look related. | Keep a label near its field. |
| Von Restorff effect | The one different item is remembered. | Highlight only the main button. |
| Zeigarnik effect | Unfinished tasks stay in mind. | Show "2 of 4 steps done". |
| Tesler's law | Some complexity cannot be removed, only moved. | Let the system do the hard part. |
| Law of Prägnanz | People read shapes in the simplest way. | Use simple icons and layouts. |
| Serial position effect | First and last items are remembered best. | Put key menu items at the ends. |
| Progressive disclosure | Show details only when needed. | Hide advanced settings. |
| Law of common region | Items inside one border look grouped. | Put related things in a card. |
| Goal-gradient effect | Effort rises as the goal gets closer. | Show a progress bar. |
| Law of similarity | Similar-looking things seem related. | Style all links the same way. |
| Recognition over recall | Seeing is easier than remembering. | Show recent searches. |
| Pareto principle | A small part gives most of the value. | Perfect the most used actions first. |
| Occam's razor | Prefer the simplest solution that works. | Remove extra elements. |
| Parkinson's law | A task fills the time given. | Shrink the task: autofill, fewer fields. |
| Uniform connectedness | Joined items look grouped. | Connect steps with a line. |
| Paradox of the active user | People start using without reading instructions. | Teach inside the screen. |
| Cognitive load | The mind can handle only so much. | Cut clutter; chunk content. |
| Default effect | People usually keep the default. | Pick safe, fair defaults; never pre-tick consent. |
| Peak-end rule | People judge by the best or worst moment and the end. | Make success screens pleasant. |

Also keep from above: closure, figure-ground, choice overload.

## Favourite colours
| Name | CSS variable | Hex (suggested) |
|---|---|---|
| Carbon black | --carbon | #0E0E10 |
| Pearl white | --pearl | #F2EFE6 |
| Rosso corsa | --rosso | #D40000 |
| Forged carbon | --forged | #2B2D2F (class `ui-forged` adds the texture) |
| Titanium silver | --titanium | #A7A9AC |
| Modena yellow | --modena | #FFCC00 |
| Lemon | --lemon | #FFF44F |
| Charcoal black | --charcoal | #23262A |
| Crimson red | --crimson | #DC143C |
| 10th colour | | owner will add |

Use one dark, one light and one accent per page. Do not put yellow or lemon text on pearl white.

## Components (add ui.css and ui.js)
- Inputs: `data-ui="..."` float-label, password, search, validation, code, stepper, tags, date-mask
- Transitions: `data-tr="..."` slide, fade, zoom, shared, modal, flip, circle, stack
- Loaders: `data-load="..."` spinner, dots, progress, skeleton, shimmer, ring, pull, morph
- Notifications: `data-note="..."` toast, push, live, badge, inline, dialog, stacked, progress
- Text: `<h2 data-text="...">Your words</h2>` typewriter, fade-up, blur-in, tracking, marker, stagger, countup, scramble, glitch, flip, wave, split, extrude, liquid, decode, blur-bounce, shake, strike, squiggle, outline

Preview: open ui.html. Demos do not send or save anything. Connect them to real actions, and show success only when it really happened.
