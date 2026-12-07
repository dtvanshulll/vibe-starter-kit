---
name: vibe-plan
description: Splits agreed requirements into small ordered tasks in docs/tasks.md.
disable-model-invocation: true
---

# Stage 3: write the plan

The plan is `docs/tasks.md`. Make it detailed enough that a **cheaper model that knows nothing about the project** could build any one task from it.

1. **Read [superpowers-writing-plans.md](superpowers-writing-plans.md) in full, now, before writing anything.** Not optional, and not from memory. It is from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](../../../licenses/superpowers-LICENSE.txt).
2. Read `docs/requirements.md` (or `PRD.md`), `docs/stack.md`, `docs/architecture.md` and `docs/structure.md`. If `structure.md` is missing, write it first (see `/vibe-docs`). If no ready-made pieces are chosen in `stack.md`, do `/vibe-pick` first.
3. Write the plan in the shape of [the template](../vibe-docs/templates/tasks.md): header, global constraints, review focus, then a `### Task N: name` section for every task with files, interfaces and checkable steps.
4. Order: an empty app that runs with one test, then the main feature from screen to saved data, then everything around it. Each task ends with something that can be tested on its own. If the stack starts with a scaffold command, task 1 says how to run it in a non-empty folder ([work rules](../../../rules/work.md)).
   **Screens:** the first screen task builds the first screen as `docs/design/screens.md` describes it (not a bare title), then runs the [screenshot review](../vibe-polish/screenshot-review.md) at 390 and 1366 wide. Every later screen task ends with it too. Copy the named movement effects of `docs/design/screens.md` into those tasks as steps to build, not as a hope for the polish step. Add one task near the end, "Alive pass": living background, hover lift, header reaction, counters and pointer response from [movement rules](../../../rules/animation.md), checked with [motion-check.js](../vibe-polish/motion-check.js). Icons chosen in the design step are part of the first screen task.
   **Rules become tasks:** read `rules/security.md` and `rules/web.md`. Every rule that applies (security headers, rate limits, database access rules, error messages, validation) is a task or a "rule for every task". The audit must not be where they are first thought of.
4a. **Backend design:** if any task has a server part, `docs/backend.md` must exist and answer the five questions of [backend-checklist.md](../vibe-build/backend-checklist.md); every route in the tasks is in it, with who may call it. Show the person its summary; do not wait for an answer.
4b. **Ready parts (required):** Search the catalogs ([search first](../vibe-pick/components.md)) for every screen part, icon set, background and animation effect. Write a table in `docs/tasks.md`: part, source, exact `add` command, license. A part with no row is hand-written, and needs a reason. **The table must also have a row for the background and for every named movement effect in `docs/design/screens.md`**, found by searching the effect catalogs, not only base components and packages. Include the `shadcn init`. Get one yes for the whole list; after it, fetch without asking again.
5. Run the guide's self-review, then check yourself: every task has **Files, Interfaces, a named test with its assertions, a command with the expected result, and a commit**; every first-version requirement has a task; the Ready parts table exists; no "TBD" or "handle errors"; no two lines contradict each other; every applicable security rule has a task. Fix what fails.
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

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
