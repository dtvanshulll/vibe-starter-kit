---
name: vibe-build
description: Builds the next single task from docs/tasks.md, shows the plan first and keeps changes small.
disable-model-invocation: true
---

# Stage 4: build one task

1. Take the first unticked task in `docs/tasks.md`. Only that one.
2. Say your plan and which files you will touch. Wait for a yes on anything big.
3. Search for existing code that already does the job before writing new code.
4. Write the test or check first where you can, then the code.
5. Change nothing unrelated. Put new ideas under "Later" in `docs/tasks.md`.
6. Run it. Show the real output.
7. Save with one commit and a clear message, if the person uses Git and allows it.
8. Tick the task and update `docs/progress.md`.

**Gate:** the task's "done when" is shown to be true. Then suggest `/vibe-test`.

## While building screens
- Follow [the interface rules](../vibe-polish/ui-rules.md). When a screen needs a piece, say which one and why, with its preview code and repo link from [patterns](../vibe-polish/patterns.md), for example: "Use T3 (undo toast) here". Wait for the choice if it isn't settled yet.
- Before writing a web screen piece, offer to look up the current way with [modern-code.md](../vibe-test/modern-code.md).
- Once the app runs, mention `/vibe-preview` to try it on a phone.

When a task needs a ready-made piece (QR codes, PDF, charts and so on), use the choice recorded in `docs/stack.md`. If there is none, or a new requirement appeared, suggest one from [the list](../vibe-pick/by-need.md) with an alternative and wait.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When this step is finished, suggest the next one and wait.
