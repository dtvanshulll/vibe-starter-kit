# Movement

- Move something only when it explains what happened.
- Feedback takes about 100 to 200 milliseconds; menus and pop-ups about 150 to 250.
- Ease out when things appear. Avoid bouncing in work tools.
- Animate position, size (`transform`) and see-through level (`opacity`). Avoid animating width, height or margins.
- Never use `transition: all`.
- The person can click or type without waiting for it to end.
- Respect `prefers-reduced-motion`.

## Apply small animations without asking
Choose and add micro-interactions yourself, wherever they fit, and say in a line what you added. A person who wants a different one will ask. This includes fetching free effects from [the ready sources](../.claude/skills/vibe-polish/micro-interactions.md). Paid items and installing skills need a yes. Fetching a part that is on the plan's "Ready parts" table is covered by the plan's one yes; a new part not on it is not.

## What looks good
- **Answer something the person did.** No movement just to decorate
- The more often an action happens, the quieter and faster it is; keyboard actions barely move
- Press feedback about 100 to 150 ms, opening 150 to 250 ms, closing faster. Use the `motion` values in `DESIGN.md`
- Things appear from where they came: a menu from its button, a panel from its side
- One character across the app; the same action always gets the same effect
- Work tools stay calm: no bounce, tilt, particles or shimmering headings. Playful or showpiece sites may, in a few places
- Never make someone wait for an animation, or move what they are about to click
- Unsure? Use less
- Nothing loops forever without a reason.
- Actions repeated all day get little or no movement.

## Minimum movement for any site or app with screens
A screen with none of these is not finished. Keep each small.
- **Clickable things:** every button, link, tab, card that opens something and form field has a visible hover, press and keyboard-focus change
- **First screen:** the main content enters on load (fade and a small rise, in order, within about 600 ms)
- **Scrolling pages:** each section appears as it enters the view, once, quietly
- **Open and close:** menus, accordions, dialogs, drawers and sticky bars fade or slide, not jump
- **After an action:** sending shows a working state, then a clear success or error; copy, save and delete confirm in place
- **Reduced motion:** all of the above stop when the person asks for less movement
Never `transition: all`; name the properties, and give every clickable thing a duration above 0 (hover that jumps is not movement). Measure the running page with [motion-check.js](../.claude/skills/vibe-polish/motion-check.js), then by hand: hover, press, scroll, open, send. Reading the source proves nothing. Fetch ready effects from [ready sources](../.claude/skills/vibe-polish/micro-interactions.md) first.

## A page that responds to the person
**For marketing and showcase sites** (not work tools or dashboards, which stay calm). A site that only sits there is not finished, and the effects are **fetched, not hand-written**. Search the catalogs first ([how](../.claude/skills/vibe-pick/components.md)): React Bits (backgrounds, text, cursor and pointer effects), Magic UI (cards, counters, grids), the shadcn registry (open and close), transitions.dev (small feedback). Use at least five, none of them only a colour change. Glows and shapes are fine as part of the chosen background; random decoration is not. Cover these needs:
- a living background with slow ambient movement ([backgrounds](../.claude/skills/vibe-design/backgrounds.md))
- cards and rows that answer the pointer
- a header that reacts to scrolling
- figures that count or fill when they appear
- a main visual that answers the pointer on a laptop (off for touch and reduced motion)

Name each chosen effect, its source and where it goes in `docs/design/screens.md`.

## Read more

- [Vercel guidelines, animation section](https://vercel.com/design/guidelines)
- [Apple: motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [web.dev: fast animations](https://web.dev/articles/animations-guide)
- [Emil Kowalski's skills](https://github.com/emilkowalski/skills)
