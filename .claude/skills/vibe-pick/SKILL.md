---
name: vibe-pick
description: Reads the project's requirements and suggests ready repos and skills for each, or for whatever the person asks for, such as QR codes, payments, PDF receipts, charts, login, desktop features or testing.
disable-model-invocation: true
---

# Pick a repo and a skill

1. Find out what is needed:
   - **They asked for something:** use that.
   - **Otherwise, from the requirements:** read `docs/requirements.md` (or `docs/brief.md`), `docs/stack.md` and `docs/architecture.md`. List every requirement and the ready-made pieces it implies, including hidden ones. "Give each member a card" means QR or barcode and printing; "remind them before expiry" means dates and email.
   - No requirements written yet: ask what they need, or suggest `/vibe-docs`.
2. Look it up:
   - Earlier finds for this project: `docs/finds.md`
   - Features (forms, tables, charts, login, payments, PDF, QR, email and more): [by-need.md](by-need.md)
   - Desktop apps: [desktop.md](desktop.md)
   - Testing, quality and safety: [quality.md](quality.md)
   - Framework skills and big lists: [frameworks.md](frameworks.md)
3. For each need, suggest **one** repo and, if useful, one skill, plus one alternative. Say why it fits **their** requirement, the license, cost if any, and the "watch out" note. Give the link. Show them together:

| Requirement | Needs | Suggested repo | Alternative | Skill | Watch out |
|---|---|---|---|---|---|

   Write "nothing extra" where the stack already covers it. Suggest at most the skills they will really use.
4. Before installing, check the repo is still maintained and, for a skill, read its `SKILL.md` and scripts. Pin exact package versions.
5. Ask which rows they accept. Record them under "Ready-made pieces" in `docs/stack.md`. Install only what was agreed, when the task that needs it is built.

Don't add a library for something a few lines of code or the platform already does.

**Nothing here fits?** Don't stop and don't guess: follow [search.md](search.md) to search GitHub and the web, check what you find, and save the good ones in `docs/finds.md`. Say that it isn't from this kit's lists.

**Gate:** every first-version requirement has an agreed choice or "nothing extra" in `docs/stack.md`. Then suggest `/vibe-plan`.

## Tools for this project
When goal, requirements and stack are agreed, suggest skills and MCP servers for this project with [project-tools.md](project-tools.md).

## Free APIs and hosting
For outside data, a service or somewhere to run the app, use [free-resources.md](free-resources.md).

## Screen parts
For every part the screens need (dropdown, menu, date, table, dialog, toast, chart and so on), use [components.md](components.md). List them in one table with your pick and an alternative.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
