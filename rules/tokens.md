# Use fewer tokens

**Always on, for every reply and every piece of code:** [caveman](../.claude/skills/vibe-lean/caveman/caveman.md) for how to talk and [ponytail](../.claude/skills/vibe-lean/ponytail/ponytail.md) for how to build. "Normal mode" switches them off for the session.

## Where this kit differs, the kit wins
- The person may not be technical: **simple words**, explain a term the first time, and use whole sentences in anything they must understand or decide
- Questions in this kit's format, reviews, audits and documents stay complete
- Ready parts before new code ([libraries by part](../.claude/skills/vibe-pick/components.md)); one yes covers the install list
- Helper agents that build or review cost extra: start one only after a yes
- Don't guess APIs, versions or package names. Check

Optional and off until the person asks: [caveman's full program](../.claude/skills/vibe-lean/caveman-full.md), which also shrinks what is read.

## Bring in less
Most of the cost is **everything already in the conversation, sent again at every step**.
- Search first, then read only the matching lines or section
- One file at a time when long. Never print a pile of files in one command
- Open a guide or skill only when its step begins
- Don't re-read what you already have and that hasn't changed
- Cap noisy output: quiet flags, last lines, only failures
- Large tool replies (a design tool's overview, a whole page): ask once, for the smallest part

## Start fresh between stages
After design, after planning and after every few tasks: bring `docs/progress.md` up to date, then say in one line that this is a good moment for `/compact` or a new session. Don't stop the run to wait for it.

*Ideas also adapted from [claude-token-efficient](https://github.com/drona23/claude-token-efficient) (MIT). Savings were not measured by this kit.*
