---
name: vibe-polish
description: Makes screens feel finished and look designed. Takes pictures at phone and laptop width, reviews them against the design rules, checks movement, and fixes what it finds.
disable-model-invocation: true
---

# Make it feel finished

1. Read [ui-rules.md](ui-rules.md), `docs/design/DESIGN.md`, `docs/design/screens.md` and `docs/words.md` if present.
2. **Screenshot review (required):** follow [screenshot-review.md](screenshot-review.md). It takes pictures at 390 and 1366 wide, checks them against the generic-design signs and Hallmark's checklist, and writes `docs/design/review-YYYY-MM-DD.md`. Fix, shoot again, up to three rounds.
3. **Movement (required):** run [motion-check.js](motion-check.js) in the open page (laptop width) and fix every line under `problems` until it says `OK`; meet the minimum in [movement rules](../../../rules/animation.md). Add micro-interactions yourself ([micro-interactions](micro-interactions.md)); ask only about paid items or new installs. One shared version of each, reused everywhere. Never two toast systems.
3b. **Parts and states (required):** follow [component-states.md](component-states.md). Run [component-check.js](component-check.js) in every open state until it says `OK`, and clean the terminal and console.
4. Picture each screen and run the six questions in [screen-patterns.md](screen-patterns.md) and the two passes in [slop-checks.md](slop-checks.md). Note what is missing: loading, empty, error, success, hints, confirmations, wording. Suggest pieces with code from [patterns.md](patterns.md) and [assets/preview.html](assets/preview.html).
5. Check each in the running app: slow network, empty data, a forced failure, keyboard only, phone width.

Locked colors stay as they are; see [color lock](../vibe-design/color-lock.md). Design skills you run (impeccable, hallmark, taste, unslop, frontend-design and the like) follow the same rule: they may change layout, type, spacing, imagery and motion, never the color tokens.

**Gate:** `docs/design/review-*.md` exists with every defect fixed, motion-check and component-check say `OK`, every form survives the empty and wrong-value test, the terminal and console are clean, and the screens pass the list at the end of ui-rules.md.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
