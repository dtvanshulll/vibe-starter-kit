# Spacing, and what stands out

General guidance. Same content and same colors can look messy or clear depending on these two.

## First: what do people come to do?
Before drawing any screen:
1. List the main **journeys** (things a person does from start to finish).
2. Rank each by **how important** and **how often**. Use `docs/goal.md`; don't make up usage numbers, say it is your estimate.
3. Show the ranking as a short table and carry on; the person corrects it if wrong. Keep it in `docs/architecture.md`.

| Rank | Gets | Example: coaching fees |
|---|---|---|
| First | Top of the screen, biggest, the one filled button, one tap | Record a payment |
| Next | Visible but quieter | Send a reminder, find a student |
| Rare | A menu or settings | Edit a batch, backup |

**Check:** blur your eyes. The first journey should still be the thing you see. If everything is loud, nothing is.

## Spacing
| Habit | Starting value |
|---|---|
| One scale, no random numbers | 8, 16, 24 (4 for tiny gaps, 48 between big sections) |
| Group by closeness | 8 inside a group, 24 between groups |
| One side margin | Headings, cards and buttons start on the same line |
| Cards | Equal padding on all sides |
| Thumbs, on phones | Main buttons and rows 48 tall, 8 between buttons |

Desktop tools can be tighter. A target should never be under 24 by 24 ([WCAG](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)); phones want about 44 to 48 ([Apple](https://developer.apple.com/design/human-interface-guidelines/buttons), [Material](https://m3.material.io/foundations/designing/structure)). Name the values in `docs/design/DESIGN.md`.

**Compare:** [space-and-focus.html](assets/space-and-focus.html).

*Prompted by short videos from ale.uiux (spacing) and gadirlabs (ranking journeys); reworded.*
