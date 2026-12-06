---
name: vibe-review
description: Reviews the latest changes against the requirements and handles review feedback carefully, before moving on.
disable-model-invocation: true
---

# Review the work

1. Find what changed (Git commits since the last review) and which requirements it serves.
2. Ask: review it yourself now, or use a fresh helper agent? A fresh one sees more and costs extra.
3. Follow [asking for review](superpowers/requesting-code-review/guide.md) with its [reviewer checklist](superpowers/requesting-code-review/code-reviewer.md). Without a yes for a helper, apply the checklist yourself and say that self-review is weaker.
4. Report findings as **must fix**, **should fix** and **small**, each with the file and what the person would see go wrong.
5. Handle findings, yours or anyone's, as in [receiving review](superpowers/receiving-code-review/guide.md): check each is true before changing code, and say when one is wrong.
6. Fix what the person agrees to, test first, and update `docs/structure.md` if files changed.

**Gate:** nothing in "must fix" is left. Then suggest the next task or `/vibe-test`.

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where a file says to invoke one, suggest the matching `/vibe-` command and wait
- Helper agents cost extra. Use them only after the person says yes
- The plan is `docs/tasks.md` and the design is in `docs/`. Don't use `docs/superpowers/`
- Use plain words
- Supporting files mentioned but not in this folder were not copied

The files in `superpowers/` come from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, under the [MIT license](../../../licenses/superpowers-LICENSE.txt). Their text is unchanged; each `SKILL.md` is renamed `guide.md`.

## Keep it lean
Check for bloat as in [ponytail review](../vibe-lean/ponytail/ponytail-review.md); list [shortcuts left](../vibe-lean/ponytail/ponytail-debt.md).

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
