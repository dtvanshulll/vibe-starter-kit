---
name: vibe-start
description: Walks through the whole workflow one step at a time (setup, prompt, idea, stack, documents, design, pick, plan, build, polish, test, audit, ship), asking before each step.
disable-model-invocation: true
---

# The whole chain

Order: **setup → prompt → idea → stack → docs → design → pick → plan → build → polish → test → audit → ship**

**design** ends by offering to draw the screens in Penpot.

**pick** reads the requirements and suggests a repo, and a skill if useful, for each thing that needs one.

`/vibe-preview` (see it on a phone) can happen any time the app runs.

1. Read `docs/progress.md` if it exists.
2. Check each step's gate against the real files, in order. The first gate that fails is where the project is.
3. Say which step is next, what it will do and what it writes. Ask: "Start it?"
4. On a yes, read `../vibe-<step>/SKILL.md` and follow it.
5. When its gate passes, update `docs/progress.md`, report briefly and go back to step 3.

Build and test repeat for each task. Skip design for projects with no screens. If the person skips a gate, write that and the risk in `docs/progress.md`.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When this step is finished, suggest the next one and wait.
