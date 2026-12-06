---
name: vibe-write-skill
description: Helps write or improve a skill of your own, testing that it changes what the AI does.
disable-model-invocation: true
---

# Make your own command

1. Ask what keeps going wrong or being repeated. If a rule in `rules/` would solve it, suggest that instead of a skill.
2. Follow [writing skills](superpowers/writing-skills/guide.md).
3. Skills made in this kit are started only by the person: include `disable-model-invocation: true`.
4. Save in `.claude/skills/<name>/SKILL.md` and add it to the tables in `AGENTS.md` and `README.md`.

**Gate:** the skill was tried on a real request and the result shown. If it wasn't tried, say so.

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where a file says to invoke one, suggest the matching `/vibe-` command and wait
- Helper agents cost extra. Use them only after the person says yes
- The plan is `docs/tasks.md` and the design is in `docs/`. Don't use `docs/superpowers/`
- Use plain words
- Supporting files mentioned but not in this folder were not copied

The files in `superpowers/` come from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, under the [MIT license](../../../licenses/superpowers-LICENSE.txt). Their text is unchanged; each `SKILL.md` is renamed `guide.md`.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
