---
name: vibe-idea
description: Understands a project idea before any code by asking only what is still unknown, then writes docs/goal.md.
disable-model-invocation: true
---

# Stage 1: understand the idea

Write no code in this stage.

1. Say the idea back in your own words and ask what is wrong with that.
2. Walk through the app in your head, screen by screen or command by command, until you could write every task. Wherever the flow has a gap, ask about **what happens**: what comes after this screen or action, what a person sees when it fails or is empty, what is kept and for how long, who can see or change it, what happens to old data, what the first version leaves out.
   Ask **at most four** of these together, the ones that would change the plan most, one line each with your suggestion. Questions must be specific to this idea, never generic (not "what is the budget?" but "when an expense has no category, should it be refused or filed as 'other'?"). Decide the rest and list it.
3. If you can search, look for two to four similar products. Report only what you actually found.
4. Say honestly if the idea is unclear, too big for a first version, or already solved.
5. Write `docs/goal.md`: the idea in one sentence, who it's for, the problem, how we know it works, and what is not in the first version.

**Gate:** the person has read `docs/goal.md` and agreed with it.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
