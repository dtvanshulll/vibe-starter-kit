# Run on, don't keep asking

Nothing starts by itself. Once the person types `/vibe-start`, or says yes to running on, **that is the one yes for the whole chain**. Never ask "run on?" again and never stop to wait for "run on". Move from step to step without asking "shall I start?".

Order: setup, prompt (if vague), idea, stack, documents, design and screens, pick (including [tools for this project](../.claude/skills/vibe-pick/project-tools.md)), plan, build every task (follow `vibe-build-all` in the way chosen), polish, test, audit. For each step read `.claude/skills/vibe-<step>/SKILL.md` and follow it. Where it says "suggest the next step and wait", a running chain means continue.

After each step: three to five lines on what you did and decided, update `docs/progress.md` and `docs/log.md`, carry on.

## Stop only for these
| Stop | How often |
|---|---|
| The stack: one recommendation and one alternative, or "keep or change?" if `docs/stack.md` exists | Once |
| The look and screens, for review | Once, before building. Again only if they change |
| **The plan, always, even for a small app:** task names in one line each, the install list if any (with versions and licenses), and how to build: here or with helpers ([choice](../.claude/skills/vibe-plan/SKILL.md)) | Once. Only a tiny fix to existing code skips it |
| Questions only the person can answer (what the app does, money or work rules) | Together, each with your recommendation |
| Deleting, publishing, deploying, pushing, merging, spending, secrets | Every time |
| A check still failing after two fixes, or a request that contradicts the documents | When it happens |

Small animations are never a reason to stop: apply them.

**Small shaping questions are decided, not asked:** where records come from, what happens when something is full, who the first owner is, which fields exist. Pick the simplest option, say so in one line, move on. Ask only what changes cost, accounts, privacy or what the person can do.

**The backend plan is told, not asked:** write `docs/backend.md`, say it in a few plain sentences (who gets in and out, what protects it, what you chose) and carry on; the person can change anything. **Your own documents are not a stop.** After the goal, requirements, structure and design documents are written, show a short summary (five lines) and carry on. The person can say "change X" at any time; silence is a yes. Stopping with "waiting for your ok" after a document is wrong inside a chain.

**Missing accounts, keys or the person's own setup** (a database, an email service): build and test everything else, mark those parts "not verified" in the report, and put the exact steps for the person in the final message. They are a reason to pause the live check, not the chain. After the build the chain goes on to polish, test and audit without waiting.

Everything else: take your recommendation and list it. Don't ask what the documents already answer.

- A task is done only when `docs/progress.md`, `docs/log.md` and, if files changed, `docs/structure.md` are updated **in the same commit**
- Never skip documents or the plan because the app is small: small apps get a short `docs/tasks.md` with a few tasks. Never build before the plan is agreed
- **Test comes before audit, always.** Check `docs/testing/` for a report before starting the audit; skipping it is the commonest way a chain goes wrong
- A step is passed only with proof. Running on never means skipping tests or reviews
- Never ship without a separate yes
- "Stop" stops at once. "Step by step" means wait after every step from then on
