---
name: vibe-find-skill
description: Finds an extra skill for a job this kit doesn't cover, checks who made it and what it does, and installs only after approval. Also helps create a new skill.
disable-model-invocation: true
---

# Find a skill

1. Ask what job the skill should do.
2. Look in [known-skills.md](known-skills.md) first.
3. Otherwise search: `npx skills find <words>`.
4. Before suggesting one, check: who made it, when it last changed, its license, and read its `SKILL.md` and any scripts. Install counts show popularity, not safety.
5. Offer at most two. For each: what it does, what it can access, and the install command `npx skills add <owner/repo> --skill <name>`.
6. Install only after a yes.
7. If nothing fits, offer to make one with Anthropic's skill-creator: `npx skills add anthropics/skills --skill skill-creator`. A good skill has a clear name, a description saying when to use it, short steps, and a way to check the result. Add `disable-model-invocation: true` if it should start only on command.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
