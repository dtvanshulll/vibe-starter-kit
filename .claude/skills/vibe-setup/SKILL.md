---
name: vibe-setup
description: First-time setup. Reads the request and scans the workspace and computer without asking questions, then records what it found.
disable-model-invocation: true
---

# Setup

**Ask nothing.** Work it out yourself:
- From the request: what is being made, for whom, where it runs
- From the workspace: scan the folder for a README, `package.json`, `requirements.txt` or similar, existing code, `docs/`, the Git history and the installed tools (Git, Node.js, Python: run their version commands)
- Don't ask how experienced they are. Use simple words and explain a term the first time

Write what you understood in three lines and carry on. **Ask one question only if you still can't tell what is being made**, and give your best guess with it. If the request is very short or vague, suggest `/vibe-prompt`.

Then:
1. Report what is missing on the computer. Don't install it
2. Make sure `.gitignore` contains `.env` before any secret file exists
3. Write what you found to `docs/progress.md`
4. If their AI tool doesn't read `AGENTS.md` or `CLAUDE.md`, create the file it does read with a line pointing to `AGENTS.md` (Gemini CLI: `GEMINI.md` containing `@AGENTS.md`). Check the tool's current documentation first
5. Don't offer tools, MCP servers, skills, testing helpers or phone preview now. Each comes at its own step, when the project needs it

## Optional token saver
Mention once, in a line, with the install list: [caveman's full program](../vibe-lean/caveman-full.md) can shrink what the AI reads. Say that messages pass through it and it changes every project on the computer. Install only if the person clearly asks; "no" or silence means no.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
