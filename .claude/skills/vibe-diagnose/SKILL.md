---
name: vibe-diagnose
description: Finds out why a work session went wrong, such as repeated work, ignored plans, slowness or high cost, with evidence.
disable-model-invocation: true
---

# Why did that go wrong?

1. Ask what happened and what was expected.
2. Follow [diagnosing a session](superpowers/diagnosing-superpowers/guide.md). It was written for Superpowers; use its method for this kit's sessions too.
3. Session records can hold private information. Say which files you will read and get a yes. Don't copy secrets into a report.
4. Nothing is exported or posted anywhere, including a GitHub issue, without the person reading the exact text and agreeing.
5. Suggest one change to the project's rules or skills that would stop it happening again.

**Gate:** a short report where each finding points to evidence.

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where a file says to invoke one, suggest the matching `/vibe-` command and wait
- Helper agents cost extra. Use them only after the person says yes
- The plan is `docs/tasks.md` and the design is in `docs/`. Don't use `docs/superpowers/`
- Use plain words
- Supporting files mentioned but not in this folder were not copied

The files in `superpowers/` come from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, under the [MIT license](superpowers/LICENSE.txt). Their text is unchanged; each `SKILL.md` is renamed `guide.md`.

## Keep it lean
For an unknown cause, [investigate first](../vibe-lean/caveman/investigate-first.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't offer a choice that the project's rules forbid.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, merging, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
