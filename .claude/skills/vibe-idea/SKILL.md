---
name: vibe-idea
description: Understands a project idea before any code, the way Superpowers brainstorming does, asking one specific question at a time about what happens next, then writes docs/goal.md.
disable-model-invocation: true
---

# Stage 1: understand the idea

Write no code in this stage. **Talk to the person the way [Superpowers brainstorming](../vibe-prompt/superpowers-brainstorming.md) does, and read that file first** (MIT, by Jesse Vincent; same kit rules as in [/vibe-prompt](../vibe-prompt/SKILL.md)).

How it works here:
1. **Look first.** Scan the workspace and the request. Never ask what they already answer
2. **First message (about 150 words):** say the idea back in your own words, add anything you found that changes it (a conflict, a cheaper way, something already solved), and ask the one open question that matters most: why they want it, or what a person does when they open it. No example answers on that one
3. **Then exactly one question per message** (never two in one) (as clickable choices when the answers can be named, see [work rules](../../../rules/work.md)), each built on their last answer and specific to this idea. Walk the flow screen by screen or command by command and ask what happens at each gap: after this action, on failure, when empty, what is kept, who sees it, what the first version leaves out. About four questions is normal; stop as soon as you could write every task. Decide small things yourself and list them
4. **Play back in chunks** of 150 to 250 words as each part becomes clear: only what they said counts as theirs, what you filled in is marked as your proposal with the reason. End each chunk with "what's wrong or missing?"
5. If the way to build it matters, give two or three approaches with the trade-off and your pick. If they talk only about results, choose and say so in a line
6. If they only said "just guess", propose something concrete
7. If similar products exist and you can search, report only what you found
8. Say honestly if the idea is unclear, too big for a first version, or already solved
9. Write `docs/goal.md`: the idea in one sentence, who it's for, the problem, how we know it works, the flows with what happens at each step, and what is not in the first version

**Gate:** the person has read `docs/goal.md` and agreed with it.

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
