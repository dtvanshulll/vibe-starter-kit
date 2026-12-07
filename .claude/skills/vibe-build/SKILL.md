---
name: vibe-build
description: Builds the next single task from docs/tasks.md, shows the plan first and keeps changes small.
disable-model-invocation: true
---

# Stage 4: build one task

1. Take the first unticked task in `docs/tasks.md`. Only that one. Follow its steps, interfaces and tests as written; if the plan is wrong, say so and fix the plan first.
2. Say your plan and which files you will touch. Outside a running chain, wait for a yes on anything big.
3. Search for existing code that already does the job before writing new code.
4. Write the test or check first where you can, then the code.
5. Change nothing unrelated. Put new ideas under "Later" in `docs/tasks.md`.
6. Run it. Show the real output.
7. Do steps 8 and 9 first, then save **one commit with the task and its documents** and a clear message, if the person uses Git and allows it. No separate "docs" commit.
8. Update `docs/structure.md` for every file or folder added, renamed, moved or deleted, and for changed main functions, in the same commit ([rules](../../../rules/structure.md)).
9. Tick the task and update `docs/progress.md`: rewrite what changed and delete lines that are no longer true.

## Test first, and debugging

- For logic, follow [superpowers-test-driven-development.md](superpowers-test-driven-development.md): failing test, then code ([good tests](writing-good-tests.md))
- When something breaks, follow [superpowers-systematic-debugging.md](superpowers-systematic-debugging.md): find the cause before fixing

Both are from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](../../../licenses/superpowers-LICENSE.txt).

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where the file says to invoke one, suggest the matching `/vibe-` command and wait
- Save in this project's `docs/` folder, not `docs/superpowers/`
- Use plain words
- Supporting files it mentions that aren't in this folder were not copied
- Starting helper agents costs extra; do it only if the person asks
- Where it says to delete code written before its test, ask the person first

After a task that touches money, logins or personal details, suggest `/vibe-review`.

**Gate:** the task's "done when" is shown to be true. Then suggest `/vibe-test`.

## While building screens
- For a task with a route, table, login, saving form, payment, email or background job, read [backend-checklist.md](backend-checklist.md) first and write the answers into `docs/architecture.md`; the task is done only when its tests cover success, bad input, no login, someone else's item and repeats. **Before every task commit, run `git add -A` then `node .claude/skills/vibe-build/check-commit.mjs`** and fix everything it lists (it refuses logs, picture folders, debug files, secrets, missing documents and failing tests). Only commit when it says OK. **One task, one commit, with its documents:** `docs/progress.md`, `docs/log.md` and (if files changed) `docs/structure.md` go in the same commit as the code; do not commit code first and the notes later, and do not rewrite earlier commits. Never commit scaffold logs (`*.log`, tool error files) or leave them in the folder. Build every movement effect that `docs/design/screens.md` names for the screen, then run [motion-check.js](../vibe-polish/motion-check.js) and fix until it says OK. A screen task is done only after the [screenshot review](../vibe-polish/screenshot-review.md) at phone and laptop width, and the movement minimum in [movement rules](../../../rules/animation.md)
- Follow [the interface rules](../vibe-polish/ui-rules.md). When a screen needs a piece, say which one and why, with its preview code and repo link from [patterns](../vibe-polish/patterns.md), for example: "Use T3 (undo toast) here". Wait for the choice if it isn't settled yet.
- Before writing a web screen piece, offer to look up the current way with [modern-code.md](../vibe-test/modern-code.md).
- Once the app runs, mention `/vibe-preview` to try it on a phone.

When a task needs a ready-made piece (QR codes, PDF, charts and so on), use the choice recorded in `docs/stack.md`. If there is none, or a new requirement appeared, suggest one from [the list](../vibe-pick/by-need.md) with an alternative and wait.

## Ready parts
Before writing any visible part, background or animation, run the search ([search first](../vibe-pick/components.md)) and use the plan's table. Fetch it, then change colors and sizes through `DESIGN.md` names, then open it in every state ([component-states.md](../vibe-polish/component-states.md)): a fetched part is not done until it has been seen open, failing and filled. Every error shown to a person is our sentence, never library text ([web rules](../../../rules/web.md)). Hand-write only when the search found nothing, and put that in the task's log entry. The review checks the log: a screen built with no fetched parts needs an explanation.

## Default parts
Check each screen against the six questions in [screen patterns](../vibe-polish/screen-patterns.md).
For screens, go through "Parts most apps need" in `rules/web.md`. One that applies and is missing means the task isn't done.

## Keep it lean
Open only what fits: [ponytail](../vibe-lean/ponytail/ponytail.md) while writing code, [surgical-patch](../vibe-lean/caveman/surgical-patch.md) for fixes, [safe-refactor](../vibe-lean/caveman/safe-refactor.md) or [migration](../vibe-lean/caveman/migration.md) when restructuring or moving data.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
