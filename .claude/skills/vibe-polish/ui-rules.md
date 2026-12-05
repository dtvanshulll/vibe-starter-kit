# Interface rules: pick the same thing every time

Use these for every screen. If the project's `docs/design/DESIGN.md` says otherwise, it wins. Codes like `T2` match the preview page.

## Micro-interactions
Copy to tick, save to done, press and hover: [micro-interactions.md](micro-interactions.md), with a page to try them.

## Layout and controls
Before drawing or building a screen, follow [screen-patterns.md](screen-patterns.md): merge related details into one column, put extra row actions in a three-dot menu, use the right control (dropdown, tabs, chips, switch), add icons where they help, and run its six questions on a picture before showing it. Use each where needed, not everywhere.

## Feedback: which one?

| Situation | Use | Never |
|---|---|---|
| A field is wrong | Message under that field (**F1**) | A toast |
| It worked and the screen shows it | Nothing more | A "Success!" toast |
| It worked but nothing visible changed | Success toast (**T1**) | A popup to close |
| Removed something that can be restored | Toast with Undo (**T3**) | "Are you sure?" |
| Removed something forever | Confirm dialog naming it (**D1**) | A toast only |
| An action failed | Error toast with Try again that stays (**T2**) | A message that vanishes |
| Something is wrong for the whole page, like offline | Banner (**B1**) | Repeating toasts |
| Long job | Progress where it happens (**L3**), toast when done | A frozen screen |

## Toasts
- One place for the whole app: bottom right on computers, top or bottom full width on phones
- Success and info leave after about 4 seconds, Undo after about 8, errors stay until closed
- Timers pause while the pointer or keyboard is on the toast
- At most three at once; merge repeats
- Screen readers: success and info use `role="status"`, errors use `role="alert"`
- A toast is never the only place to find something important

## Loading
| Wait | Show |
|---|---|
| Under 1 second | Disable the button and keep its width; small spinner if needed (**L1**) |
| 1 to 10 seconds, whole page or list | Skeleton shaped like the real content (**L2**) |
| 1 to 10 seconds, one small area | Spinner with words |
| Over 10 seconds | Progress bar with amount or steps (**L3**), and a way to leave |

Don't flash a skeleton for something instant. Don't swap the skeleton for a different layout.

## Tooltips and hints
| Need | Use |
|---|---|
| Name an icon-only button | Short tooltip on hover **and** keyboard focus, plus an accessible name (**H1**) |
| Explain a form field | Visible text under the field (**H2**) |
| More detail, links or buttons | Popover opened by click (**H3**) |
| Say why something is disabled | Visible text next to it (**H4**) |

Phones have no hover: nothing essential may live only in a tooltip.

## Empty and error screens
Three different screens: **first time** (say what goes here, one button to add it, **E1**), **no results** (repeat the search, offer to clear it, **E2**), **failed to load** (say so, Try again, **E3**).

## Motion
- Press feedback 100 to 150 ms, opening 150 to 250 ms, closing a little faster
- Move and fade (`transform`, `opacity`); don't animate width or height without a reason
- Motion shows where something came from or that it worked. Decoration gets none
- Respect reduced motion

## Words
Follow [wording.md](wording.md).

## Icons
Follow [icons](../vibe-design/icons.md).

## Before calling a screen done
- [ ] Loading, empty, error and success all exist
- [ ] Same toast place, button order and words as other screens
- [ ] Works with keyboard only, focus visible
- [ ] Works on a narrow phone screen
- [ ] Reduced motion checked
