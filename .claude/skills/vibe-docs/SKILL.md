---
name: vibe-docs
description: Creates a project's documents (goal, requirements, stack, architecture, tasks, rules, testing, progress) from ready templates.
disable-model-invocation: true
---

# Stage 2: write the documents

Templates are in `templates/` next to this file.

1. Read what the project already has. Never overwrite an existing document; show the change and ask.
2. Create these in the project's `docs/` folder, in this order, showing each before the next:
   - `goal.md`: what and why
   - `requirements.md`: what the first version must do, each item testable
   - `stack.md`: tools chosen, why, cost, and an alternative
   - `backend.md` (from [templates/backend.md](templates/backend.md)): the server in plain words, who gets in and out, the security measures, how it is organised, and every choice made without asking. Write it from the idea and requirements, **do not ask questions**; show the person a short plain-language summary and say "tell me what feels off". Skip when there is no server
   - `architecture.md`: folders, saved information, who may see it. How it **looks** is `docs/design/DESIGN.md`; never create a second design file
   - `structure.md`: the folder layout that suits **this** project, and what every file does. Start from the "Folders" part of the matching [stack page](../vibe-stack/stacks/README.md), keep only what this project needs, say why, name one alternative and get a yes. In a project that already has code, map what is there instead of rearranging it
   - `testing/plan.md` (from `templates/testing-plan.md`): how we know it works
   - `progress.md`: done, doing, next, stuck
   Every document goes inside `docs/`. Only `README.md`, `CLAUDE.md`, `AGENTS.md` and `LICENSE` stay at the top.
3. Add the rules from `templates/rules.md` to the project's `CLAUDE.md` or `AGENTS.md`, keeping what is already there. Then suggest a few project lines (test and run commands, hard limits) using the [guide](claude-md-guide.md), and wait for a yes.
4. Before choosing any tool or package, check it exists and is maintained. If you can't check, say so.
5. Fill documents from what the person said. Mark guesses as guesses and ask about them.
6. Make sure `.env` is listed in `.gitignore` before any secret file exists.

If the project has screens, suggest `/vibe-design` next for `docs/design/DESIGN.md`. If the tools aren't chosen yet, suggest `/vibe-stack` first.

After requirements and stack are agreed, `/vibe-pick` suggests repos for them.

`tasks.md` is written in the next stage.

**Gate:** all the files above exist, have no empty sections, and the person agreed with requirements and stack.

**Before finishing:** show the person the exact lines you propose adding to `CLAUDE.md` for this project, as in [claude-md-guide.md](claude-md-guide.md), and wait.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
