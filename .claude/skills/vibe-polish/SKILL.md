---
name: vibe-polish
description: Reviews screens for missing loading, empty, error, toast, tooltip and animation pieces, suggests which to use with preview and repo links, and adds the ones the person picks.
disable-model-invocation: true
---

# Make it feel finished

1. Read [ui-rules.md](ui-rules.md), `docs/design/DESIGN.md` and `docs/words.md` if present.
2. Picture each screen and run the six questions in [screen-patterns.md](screen-patterns.md). List the screens. For each, note what is missing: loading, empty, error, success, hints, confirmations, motion, wording.
3. Report as a table: screen, what's missing, suggested piece (code like `T3`), why.
4. For each suggestion give the person two ways to see it: the code in [assets/preview.html](assets/preview.html) (they open the file in a browser) and the repo or demo link from [patterns.md](patterns.md).
5. **Add micro-interactions and small animations directly** ([animation rules](../../../rules/animation.md)). Ask only about larger pieces or anything that needs a paid item or a new install. Add one shared version of each and reuse it everywhere. Never two toast systems.
6. Check each in the running app: slow network, empty data, a forced failure, keyboard only, phone width.

**Gate:** the screens pass the list at the end of ui-rules.md.

Locked colors stay as they are; see [color lock](../vibe-design/color-lock.md). Check [micro-interactions](micro-interactions.md) on copy, save, delete and switches. Run the two passes in [slop-checks.md](slop-checks.md). Check screens against [signs of generic design](../vibe-design/design-rules/unslop/signs.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing, sharing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
