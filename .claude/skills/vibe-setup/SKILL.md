---
name: vibe-setup
description: First-time setup. Asks a few questions about the person and project, checks the computer, and proposes a stack, skills and MCP servers without installing anything until agreed.
disable-model-invocation: true
---

# Setup

Ask **at most three** questions, together in one message, only if the request doesn't already answer them:
1. What are you making, in one sentence?
2. Who uses it, and where (web, phone, computer, terminal)?
3. Have you built software before (never, a little, a lot)? It sets how much you explain.

Take the rest from the idea: logins, saved data, payments and AI follow from what it does; budget is free unless a paid service is needed; the AI tool is the one running.

Then:

1. Check what is installed (Git, Node.js, Python) by running their version commands. Report what is missing; don't install it.
2. Suggest a stack using `../vibe-stack/stacks/`.
3. Don't offer testing or browser helpers now; that comes at testing. Offer other MCP servers from `.mcp.json.example` only where the project needs one now. Explain what each can access. On a yes, copy the chosen entries into `.mcp.json`, which Git ignores.
4. Offer extra skills only if there is a real gap.
5. Make sure `.gitignore` contains `.env` before any secret file exists.
6. Write the answers to `docs/progress.md`.
7. If their AI tool doesn't read `AGENTS.md` or `CLAUDE.md`, create the file it does read with a line pointing to `AGENTS.md` (Gemini CLI: `GEMINI.md` containing `@AGENTS.md`). Check the tool's current documentation first.

## Also
- If the answer to question 2 is short or vague, suggest `/vibe-prompt`.
- If the app has screens, ask whether they want to try it on a phone while building. If yes, check `cloudflared --version` and explain `/vibe-preview`.

## Optional token saver
Mention once, in a line, with the install list: [caveman's full program](../vibe-lean/caveman-full.md) can shrink what the AI reads. Say that messages pass through it and it changes every project on the computer. Install only if the person clearly asks; "no" or silence means no.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
