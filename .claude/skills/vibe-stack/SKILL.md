---
name: vibe-stack
description: Recommends tools for the project's needs from ready stack templates, with an alternative, folder layout, setup commands and what to watch out for.
disable-model-invocation: true
---

# Choose the tools

1. If `docs/stack.md` already exists, show it in two lines, ask "keep or change?" once, and stop here if they keep it. Otherwise read `docs/goal.md` and `docs/requirements.md`. Ask only for what is missing **and would change the choice**; take the rest from the idea.
2. Open [stacks/README.md](stacks/README.md), then only the one or two matching files.
3. Recommend one stack and one alternative in plain words. Say why, for this person. **Count what the person must set up themselves** (accounts, keys, databases, hosting) and prefer the option with the least: a form that emails the owner may need only one email service, not a database too. Write these under "You will need to set up" in `docs/stack.md`.
4. Check current official docs for setup commands, versions and pricing. If you can't, say the information may be out of date.
3b. **Decide the backend stack too, in the same pass, if the project has any server part** (saving data, login, email, payments, files, background jobs). Choose each of these yourself, with one alternative and a reason in plain words: server or runtime, database, login method, where rate limits are counted (memory is fine for one server, a shared store for several), outside services (email, payments, storage), background jobs, logging and error reporting, hosting. Prefer what the person already has or can run for free, and what [backend-checklist.md](../vibe-build/backend-checklist.md) needs (row-level rules, secrets on the server, exact versions). Do not ask which database to use; say what you chose and why.
3d. **Check the choice against the owner's own words** before writing it: reread `docs/goal.md` and the first message for limits such as "no paid or online accounts", "runs on my computer", a budget or a tool they already use. A stack that breaks one is wrong, however well it fits otherwise; change it before it is written, never after code exists.
3c. **One home for tool choices: `docs/stack.md`.** Every backend tool, version, command and account lives only there. `docs/backend.md` and `docs/architecture.md` name the part ("the database") and link to the row in `docs/stack.md`; they never repeat the tool name or version, so a change is made in one place.
5. On agreement, write `docs/stack.md` (including the backend rows) and the folder plan in `docs/architecture.md`. Run setup commands only after a yes, and pin the versions installed.

Pick what the person can maintain, not what is fashionable.

**Gate:** the person agreed with `docs/stack.md`.

For comparing tools or looking beyond these pages: [repos.md](repos.md).

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
