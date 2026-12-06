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
3. In one line say where it will start and stop (see [run rules](../../../rules/run.md)). Typing `/vibe-start` is the yes: begin at once
4. On a yes, follow each step's `../vibe-<step>/SKILL.md` and keep going.
5. When a gate passes, update `docs/progress.md`, report briefly and start the next step. If they prefer step by step, wait after each one.

Build and test repeat for each task. Skip design for projects with no screens. Never skip the plan. `/vibe-ship` always needs its own yes. If the person skips a gate, write that and the risk in `docs/progress.md`.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
