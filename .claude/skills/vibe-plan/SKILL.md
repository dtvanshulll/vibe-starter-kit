---
name: vibe-plan
description: Splits agreed requirements into small ordered tasks in docs/tasks.md.
disable-model-invocation: true
---

# Stage 3: split the work

1. Read `docs/requirements.md`, `docs/stack.md` and `docs/architecture.md`.
   If requirements have no choice under "Ready-made pieces" in `docs/stack.md`, suggest `/vibe-pick` first.
2. Write `docs/tasks.md` using `../vibe-docs/templates/tasks.md` for the shape.
3. Order: an empty app that runs and has one test, then the main feature from screen to saved data, then everything around it.
4. Each task states: what to do, done when, may change, must not change, and which requirement it serves.
5. A task too big to finish and check in one sitting gets split.
6. Give each task a `### Task N: name` heading so `/vibe-build-all` can read it.

## How detailed

Use [superpowers-writing-plans.md](superpowers-writing-plans.md) for how to cut tasks and what each one must pin down (files, names, tests). It is from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](superpowers-LICENSE.txt).

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where the file says to invoke one, suggest the matching `/vibe-` command and wait
- Save in this project's `docs/` folder, not `docs/superpowers/`
- Use plain words
- Supporting files it mentions that aren't in this folder were not copied
- Starting helper agents costs extra; do it only if the person asks
- The plan is `docs/tasks.md`
- For its choice of how to run the plan, offer `/vibe-build` (one task at a time) or `/vibe-build-all` (the whole plan)

Every task names the files it creates or changes, placed as `docs/structure.md` says. If that file is missing, write it first (see `/vibe-docs`) and get a yes.

**Gate:** every first-version requirement has at least one task, and the person agreed with the order.

## Ready parts
List every screen part and animation, and which will be fetched, using [libraries by part](../vibe-pick/components.md). Get one yes for the list.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
