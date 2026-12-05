---
name: vibe-build-all
description: Builds every remaining task in docs/tasks.md without stopping between them, testing, saving and reviewing, with an optional helper agent per task.
disable-model-invocation: true
---

# Build the whole plan

1. Check `docs/tasks.md` exists and was agreed. If not, suggest `/vibe-plan`.
2. Use the way recorded at the top of `docs/tasks.md`. None recorded: ask once with the table in [/vibe-plan](../vibe-plan/SKILL.md). Also get one yes for the installs and saves in Git the run needs.
3. **Read the guide for that way before the first task:** [executing plans](superpowers/executing-plans/guide.md) for "here", or [helper-driven building](superpowers/subagent-driven-development/guide.md) for helpers. With helpers, follow its "Model Selection": name a model for every helper, cheap for simple fully written tasks, mid for joining parts and debugging, the strongest for design and the final review. For several unrelated failures, see [parallel helpers](superpowers/dispatching-parallel-agents/guide.md). If this AI tool can't start helpers or pick models, say so and build here.
4. For every task also do what `/vibe-build` asks: test first, update `docs/structure.md`, `docs/progress.md` and the tick in `docs/tasks.md`, one commit.
5. Work on a separate branch, never straight on `main` without a yes. See `/vibe-branch`.
6. Stop and ask before anything destructive, security-sensitive, costly or outside this project.
7. Finish with a review of all the changes, run all tests, open the app and try the main actions. Then list every decision you made for the person, and every small problem left.

If a script can't run on this computer, do its bookkeeping by hand and say so.

**Gate:** every task ticked with proof, tests passing, and the decision list shown. Then suggest `/vibe-audit`.

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where a file says to invoke one, suggest the matching `/vibe-` command and wait
- Helper agents cost extra. Use them only after the person says yes
- The plan is `docs/tasks.md` and the design is in `docs/`. Don't use `docs/superpowers/`
- Use plain words
- Supporting files mentioned but not in this folder were not copied

The files in `superpowers/` come from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, under the [MIT license](superpowers/LICENSE.txt). Their text is unchanged; each `SKILL.md` is renamed `guide.md`.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't offer a choice that the project's rules forbid.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, merging, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
