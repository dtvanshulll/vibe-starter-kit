---
name: vibe-pick
description: Suggests ready repos and skills for whatever the person needs, such as QR codes, payments, PDF receipts, charts, login, desktop features or testing.
disable-model-invocation: true
---

# Pick a repo and a skill

1. Ask what they need, unless they already said. Read `docs/stack.md` so suggestions fit the stack.
2. Look it up:
   - Features (forms, tables, charts, login, payments, PDF, QR, email and more): [by-need.md](by-need.md)
   - Desktop apps: [desktop.md](desktop.md)
   - Testing, quality and safety: [quality.md](quality.md)
   - Framework skills and big lists: [frameworks.md](frameworks.md)
3. Suggest **one** repo and, if useful, one skill, plus one alternative. Say why, the license, cost if any, and the "watch out" note. Give the link.
4. Before installing, check the repo is still maintained and, for a skill, read its `SKILL.md` and scripts. Pin exact package versions.
5. Wait for a yes. Install only what was agreed, and note it in `docs/stack.md`.

Don't add a library for something a few lines of code or the platform already does.

Nothing here fits? Suggest `/vibe-find-skill`.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When done, suggest the next step and wait.
