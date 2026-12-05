# Visual and text hierarchy

Hierarchy means a person sees **the most important thing first**, the next thing second, without reading everything. General guidance; the kind of site decides how loud it is.

## Plan before drawing
1. Write one sentence naming a **specific** look: a real object, place or tradition ("a coaching centre's stamped fee card"), not adjectives like "friendly and modern". Add what that thing never does. (From [Google's design philosophy](https://github.com/google-labs-code/design.md/blob/main/PHILOSOPHY.md).)
2. Compact plan: 4 to 6 named colors, typefaces and their jobs, a rough layout sketch.
3. Would you produce the same plan for any similar app? Change what is generic, and say what changed. (From Anthropic's [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design).)

## Give every color a job
| Role | Job |
|---|---|
| Text | Reading |
| Background, subtle background | The page, and quiet grouping |
| Secondary | Lines and less important marks |
| Primary accent | The main action only |
| Other accents | States and shapes, never body text |

Pick text color from the background it sits on, and check contrast. Name a fallback font for each face.
(The role-based layout follows Anthropic's [brand-guidelines](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) skill. Its colors and fonts are Anthropic's own brand: don't copy them. It doesn't cover buttons.)

## Text levels
| Level | Typical app size | For |
|---|---|---|
| Display | 36 to 48 | The one number or headline that matters |
| Title | 24 to 28 | Page name |
| Heading | 18 to 20 | Section |
| Body | 16 | Reading; the usual floor on the web |
| Label | 14, heavier | Buttons, fields |
| Caption | 12 to 13, quieter | Small facts |

- Google notes most designs have **9 to 15** levels; add large, medium and small only where used
- Two levels 1 or 2 pixels apart need a clear difference in weight or color, or should be one
- Combine size, weight, space and tone; don't make size do everything
- Reading lines about 45 to 75 characters. Line height near 1.5 for body, 1.1 to 1.3 for headings
- Avoid by reflex: all-capital labels, a small label above every heading, one colored word in a headline

## Buttons
One filled button per view. Next actions outlined, rare ones text or in a menu. Sizes come from `DESIGN.md` ([spacing and touch sizes](space-and-focus.md)).

## Audit it
| Check | Pass means |
|---|---|
| Squint | The first and second most important things are still obvious |
| Journeys | The top journey's action is the strongest thing on screen |
| Roles | Heading, body, label and small text can be told apart at a glance |
| One accent | Only the main action uses it as a fill |
| Consistency | The same role looks the same on every screen |
| Stress | Long names, zoom and phone width keep the order |

Report each as pass or fail with the screen and the element.

**More eyes, if installed:** [Impeccable](https://github.com/pbakaus/impeccable) (its type and layout reviews, and [the scanner](slop-checks.md) with `--scope type,layout`), [taste-skill](https://github.com/Leonxlnx/taste-skill) (made for company websites; use its checklist ideas for other kinds with care) and [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design). Ask before installing.

*Reworded from those sources: Impeccable and Anthropic's skills are Apache-2.0, taste-skill is MIT.*
