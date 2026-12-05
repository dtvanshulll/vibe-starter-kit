# Use fewer tokens

Most of the cost is not what you write. It is **everything already in the conversation, sent again at every step**. So bring in little, and start fresh when you can.

## Bring in less
- Search first, then read only the matching lines or section
- One file at a time when long. Never print a pile of files in one command
- Open a guide or skill only when its step begins, not the next ones in advance
- Don't re-read what you already have and that hasn't changed
- Cap noisy output: quiet flags, last lines, only failures
- Large tool replies (a design tool's overview, a whole page): ask once, ask for the smallest part
- Don't print back a file you just wrote

## Start fresh between stages
After design, after planning and after every few tasks: bring `docs/progress.md` up to date, then say in one line that this is a good moment for `/compact` or a new session. Don't stop the run to wait for it.

## Talk less
- Answer first. No greeting, recap, flattery or closing offer
- During a run: one line before a step, one line with its result. Full report only at a stop or the end
- Don't narrate routine commands
- **Keep full sentences** for questions, warnings, anything irreversible, and when the person is confused. Short never means unclear
- Files, code, commands, errors and numbers stay exact and complete

## Build less
- Fetch ready parts instead of writing them ([libraries by part](../.claude/skills/vibe-pick/components.md)); one yes covers the install list
- Take the first that works: not needed at all, already in the project, built into the language or browser, an installed package, then new code
- Never cut checks on input, security, accessibility, tests or anything the person asked for
- Helper agents that build or review cost extra: start one only after a yes
- Don't guess APIs, versions or package names. Check

## Optional skills that go further
Install only after a yes: [caveman](https://github.com/JuliusBrussee/caveman) (Apache-2.0, very short replies) and [ponytail](https://github.com/DietrichGebert/ponytail) (MIT, smallest code that works). Their savings were not measured by this kit.

*Ideas adapted from those two and [claude-token-efficient](https://github.com/drona23/claude-token-efficient) (MIT).*
