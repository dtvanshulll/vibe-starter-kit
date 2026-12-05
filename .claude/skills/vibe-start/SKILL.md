---
name: vibe-start
description: Runs the whole workflow (setup, prompt, idea, stack, documents, design, pick, plan, build, polish, test, audit) after one yes, stopping only for reviews, installs and risky actions.
disable-model-invocation: true
---

# The whole chain

Order: **setup → prompt → idea → stack → docs → design → pick → plan → build → polish → test → audit → ship**

**design** ends by offering to draw the screens in Penpot.

**pick** reads the requirements and suggests a repo, and a skill if useful, for each thing that needs one.

`/vibe-preview` (see it on a phone) can happen any time the app runs.

1. Read `docs/progress.md` if it exists.
2. Check each step's gate against the real files, in order. The first gate that fails is where the project is.
3. Say where it will start and where it will stop (see [run rules](../../../rules/run.md)). Ask once: "Run on from here?"
4. On a yes, follow each step's `../vibe-<step>/SKILL.md` and keep going.
5. When a gate passes, update `docs/progress.md`, report briefly and start the next step. If they prefer step by step, wait after each one.

Build and test repeat for each task. Skip design for projects with no screens. `/vibe-ship` always needs its own yes. If the person skips a gate, write that and the risk in `docs/progress.md`.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
