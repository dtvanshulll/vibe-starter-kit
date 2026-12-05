---
name: vibe-prompt
description: Turns a short or vague request such as 'make me an invoice app' into a clear brief by asking a few simple questions, and waits for approval before any building.
disable-model-invocation: true
---

# Short message in, clear plan out

1. Take the person's message as it is. Read `docs/` and the code first so you don't ask what is already answered.
2. Say back in one sentence what you think they want.
3. Ask **only** questions whose answer changes what gets built. Usually 3 to 6, **one at a time**, each with two to four choices and your suggestion. Typical ones:
   - Who uses it, and on what (computer, phone, both)?
   - What is the one job it must do first?
   - What information is saved, and who may see it?
   - Money involved?
   - Must it work without internet?
   - What is not needed now?
4. "I don't know" is fine: choose a sensible default and list it under guesses.
5. Write the brief using [brief-template.md](brief-template.md), short and in their words. Don't add features they didn't ask for; offer them separately as "could add later".
6. Show it and ask: "Is this right?" Change until yes. Only then save it as `docs/brief.md`.
7. Suggest `/vibe-stack` and wait. Don't start building.

For a small request (a fix or one button), skip the file: restate it in two lines, ask at most one question, wait for a yes.

Other tools for this: [repos.md](repos.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing, sharing or spending money.
- Never ask for passwords or secret keys in the chat.
- When done, suggest the next step and wait.
