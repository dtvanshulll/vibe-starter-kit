---
name: vibe-stack
description: Recommends tools for the project's needs from ready stack templates, with an alternative, folder layout, setup commands and what to watch out for.
disable-model-invocation: true
---

# Choose the tools

1. If `docs/stack.md` already exists, show it in two lines, ask "keep or change?" once, and stop here if they keep it. Otherwise read `docs/goal.md` and `docs/requirements.md`. Ask only for what is missing: platform, logins, saved data, payments, AI, budget, what the person already knows.
2. Open [stacks/README.md](stacks/README.md), then only the one or two matching files.
3. Recommend one stack and one alternative in plain words. Say why, for this person.
4. Check current official docs for setup commands, versions and pricing. If you can't, say the information may be out of date.
5. On agreement, write `docs/stack.md` and the folder plan in `docs/architecture.md`. Run setup commands only after a yes, and pin the versions installed.

Pick what the person can maintain, not what is fashionable.

**Gate:** the person agreed with `docs/stack.md`.

For comparing tools or looking beyond these pages: [repos.md](repos.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
