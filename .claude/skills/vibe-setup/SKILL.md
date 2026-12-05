---
name: vibe-setup
description: First-time setup. Asks a few questions about the person and project, checks the computer, and proposes a stack, skills and MCP servers without installing anything until agreed.
disable-model-invocation: true
---

# Setup

Ask only what the documents don't already answer, **together in one message**, each with choices and your suggestion:

1. Have you built software before? (never / a little / a lot)
2. What are you making, in one sentence?
3. Who uses it, and on what? (web, phone, computer, terminal, browser add-on)
4. Does it need logins, saved information, payments or AI?
5. Do you already prefer any language or tool?
6. What can you spend per month?
7. Which AI tool are you using?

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
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
