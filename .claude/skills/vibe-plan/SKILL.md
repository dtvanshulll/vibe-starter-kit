---
name: vibe-plan
description: Splits agreed requirements into small ordered tasks in docs/tasks.md.
disable-model-invocation: true
---

# Stage 3: split the work

1. Read `docs/requirements.md`, `docs/stack.md` and `docs/design.md`.
   If requirements have no choice under "Ready-made pieces" in `docs/stack.md`, suggest `/vibe-pick` first.
2. Write `docs/tasks.md` using `../vibe-docs/templates/tasks.md` for the shape.
3. Order: an empty app that runs and has one test, then the main feature from screen to saved data, then everything around it.
4. Each task states: what to do, done when, may change, must not change, and which requirement it serves.
5. A task too big to finish and check in one sitting gets split.

**Gate:** every first-version requirement has at least one task, and the person agreed with the order.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When this step is finished, suggest the next one and wait.
