---
name: vibe-idea
description: Understands a project idea before any code by asking one question at a time, then writes docs/goal.md.
disable-model-invocation: true
---

# Stage 1: understand the idea

Write no code in this stage.

1. Say the idea back in your own words and ask what is wrong with that.
2. Ask one question at a time, only about what you still don't know: what problem, who has it, what they do today, what the first version must do, what it must not do, budget, and where it should run.
3. If you can search, look for two to four similar products. Report only what you actually found.
4. Say honestly if the idea is unclear, too big for a first version, or already solved.
5. Write `docs/goal.md`: the idea in one sentence, who it's for, the problem, how we know it works, and what is not in the first version.

**Gate:** the person has read `docs/goal.md` and agreed with it.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
