# Micro-interactions

The small answer a screen gives to what you just did: a **Copy** button turning into a tick that says **Copied**, a button sinking when pressed, a switch sliding. Also called *micro-animations* when they move.

**Try them:** [micro-interactions.html](assets/micro-interactions.html).

## Which one
Add them where a person might wonder "did that work?". General guidance; not every site needs all.

| You do | The screen answers | Lasts |
|---|---|---|
| Point at something clickable | Slight color or lift | While pointing |
| Press it | Sinks a little | 100 to 150 ms |
| **Copy** | Icon becomes a tick, words say "Copied", then back | About 2 s |
| Save or send | Spinner, button keeps its width, then tick | Until done, tick 1.5 s |
| Delete | Row leaves, toast offers Undo | Toast 5 s or more |
| Flip a switch or checkbox | Slides or ticks at once | 120 ms |
| Type something wrong | Message under the field, field outlined | Until fixed |
| Add to a list | New row fades in, briefly highlighted | About 1 s |

## Rules of thumb
- **Show success only after it really happened.** If copying or saving fails, say so
- Say it in words or an icon too, not by color or movement alone, and announce it to screen readers (`aria-live`)
- Phones have no hover: nothing may depend on it
- Timings come from the `motion` values in `DESIGN.md`; honor reduced motion
- Same action, same answer, on every screen. One shared component each
- Animate `transform` and `opacity`; never `transition: all`

## Ready-made
Plain CSS and a few lines of script cover most of these. For more: [libraries by part](../vibe-pick/components.md), under "Ready-made animations".
