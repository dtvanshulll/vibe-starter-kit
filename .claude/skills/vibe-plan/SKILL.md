---
name: vibe-plan
description: Splits agreed requirements into small ordered tasks in docs/tasks.md.
disable-model-invocation: true
---

# Stage 3: write the plan

The plan is `docs/tasks.md`. Make it detailed enough that a **cheaper model that knows nothing about the project** could build any one task from it.

1. **Read [superpowers-writing-plans.md](superpowers-writing-plans.md) in full, now, before writing anything.** Not optional, and not from memory. It is from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](superpowers-LICENSE.txt).
2. Read `docs/requirements.md` (or `PRD.md`), `docs/stack.md`, `docs/architecture.md` and `docs/structure.md`. If `structure.md` is missing, write it first (see `/vibe-docs`). If no ready-made pieces are chosen in `stack.md`, do `/vibe-pick` first.
3. Write the plan in the shape of [the template](../vibe-docs/templates/tasks.md): header, global constraints, review focus, then a `### Task N: name` section for every task with files, interfaces and checkable steps.
4. Order: an empty app that runs with one test, then the main feature from screen to saved data, then everything around it. Each task ends with something that can be tested on its own.
5. Run the guide's self-review, then check yourself: every task has **Files, Interfaces, a named test with its assertions, a command with the expected result, and a commit**; every first-version requirement has a task; no "TBD" or "handle errors". Fix what fails.
6. Show a short summary (task names, review focus), not the whole file.

## Then ask how to build it
Ask **once**, together with the install list:

| Way | What happens | Good when | Cost |
|---|---|---|---|
| **Here** | This AI builds every task, then one fresh reviewer checks everything | Small apps, or tasks that depend on each other | Lowest |
| **With helpers** | A fresh helper builds each task and another reviews it, **cheaper models for simple, fully written tasks** | Many tasks, or where a mistake is expensive | Usually higher in total |

Recommend one in a sentence, based on the number of tasks, how they depend on each other and what a mistake would cost. A yes to helpers is the permission to start them. Record the choice at the top of `docs/tasks.md`, then build with [/vibe-build-all](../vibe-build-all/SKILL.md).

## Where this kit differs, the kit wins
- Nothing else starts by itself; outside a running chain, suggest the next command and wait
- Save in `docs/`, not `docs/superpowers/`
- Use plain words in what the person reads
- Supporting files it mentions that aren't in this folder were not copied

**Gate:** the self-check passes, and the person agreed to the plan and chose how to build.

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
