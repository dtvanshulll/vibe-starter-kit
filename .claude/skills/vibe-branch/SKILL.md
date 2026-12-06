---
name: vibe-branch
description: Sets up a separate working copy for risky or large work, and afterwards helps merge it, open a pull request or keep it.
disable-model-invocation: true
---

# Work apart, then bring it back

- **Starting:** follow [separate working copies](superpowers/using-git-worktrees/guide.md). Explain first: a *branch* is a separate line of saved work, a *worktree* is a second folder for it. For a beginner on a small change, a branch alone is enough.
- **Finishing:** follow [finishing a branch](superpowers/finishing-a-development-branch/guide.md): tests pass, then the person chooses merge, pull request or keep.

Throwing work away needs the person to ask for it and confirm.

**Gate:** the person chose what happens to the work, and it was done and checked.

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where a file says to invoke one, suggest the matching `/vibe-` command and wait
- Helper agents cost extra. Use them only after the person says yes
- The plan is `docs/tasks.md` and the design is in `docs/`. Don't use `docs/superpowers/`
- Use plain words
- Supporting files mentioned but not in this folder were not copied

The files in `superpowers/` come from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, under the [MIT license](../../../licenses/superpowers-LICENSE.txt). Their text is unchanged; each `SKILL.md` is renamed `guide.md`.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
