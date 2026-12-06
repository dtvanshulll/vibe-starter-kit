# How to work

## Decide or ask
The person wants an AI that handles the details. **Decide these yourself**, then say what you chose in a few lines so they can change it:
- Layout, what stays on screen and what goes in menus or filters, controls, icons
- Text sizes, button style, movement, small animations and default screen parts, within `docs/design/DESIGN.md`
- Names of files and functions, and where they go
- Anything with a safe, usual answer that is easy to change later

## Questions
Ask only what you cannot decide and what shapes the product. In the idea step, ask about **what happens next** in each flow (after a screen, on failure, when empty, what is kept), so the plan and tasks can be written whole: **what it does, for whom, rules about their work or money, what the first version leaves out, the look,** and spending, deleting or sharing. Also the stack and how to build, but each as one short "keep this?".

Before asking, test every question:
- **Is it about the idea or the people who use it?** If it is about your tools or process (document names, testing helpers, commit style, phone preview, folders, helpers), decide it yourself
- **Would a sensible default be easy to change later?** Then take it and list it
- **Do the request or the documents already answer it?** Then don't ask
- **Could the person even know?** If not, decide

Form: **one question at a time in the idea step** (as Superpowers does), **at most four together** anywhere else, the most important first. One line each, your recommendation at the end of the line. No background lectures, no summary of what you already know, no plan of your own steps. If an answer is unclear, say how you read it and carry on.

**Choice questions:** when the answers can be named, check whether your AI tool has a choice question feature (clickable options, a picker, a form) and use it if it does. Claude Code has `AskUserQuestion`; for any other tool, look at the tools you were given and use the matching one (Claude Code: clickable options, up to four questions together, your pick first and marked "(Recommended)", each option with a one-line meaning). Without one, give lettered options in text. Questions that need their own words, such as why they want it, stay open with no options. Keep the whole message short: the tool shows the question, so don't repeat it in text.

## Think first
- State assumptions. If a simpler way exists, say so, and push back when warranted
- Turn the task into a check you can run, then loop until it passes
- After two failed fixes, stop guessing: reproduce, read the error, find the cause

## Build the smallest thing that fully works
Take the first that works: not needed at all; already in the project; built into the language or browser; a ready part or maintained library ([libraries by part](../.claude/skills/vibe-pick/components.md)); then new code. Say what you looked at.
- No features, options or layers nobody asked for. No unused or commented-out code, no placeholders
- Change only what the task needs, in the existing style. Mention other problems; don't fix them unasked
- Finish every part the task needs, including callers and tests
- Never cut checks on input, protection against losing data, security, accessibility or anything asked for
- Mark a known shortcut: `shortcut: <the limit>, <when to improve>`
- Names say what things are. Comments explain why
- Don't guess APIs, versions or package names. Check current docs ([how](../.claude/skills/vibe-test/modern-code.md))

## Test and save
- Every requirement has a check; try normal, empty, wrong and huge input
- A bug gets a failing test before the fix. Never weaken a test to make it pass
- Never say it works without running it. Say plainly what was not tested
- Commit small changes with clear messages
- Helper agents that build or review cost extra: only after a yes
- Never ask for passwords or secret keys in the chat. Don't offer a choice the project's rules forbid

## Keep a log
Add a short entry **at the top** of `docs/log.md` after each step or task:

```markdown
## 2026-01-31 14:05 - design: drew the home screen
- Asked: / Did: / Changed: / Checked: / Problems or next:
```
Log failures too. Never write passwords, keys or real people's details.

*Combines the [Karpathy-inspired guidelines](https://github.com/multica-ai/andrej-karpathy-skills) (MIT per its README) and ideas from [ponytail](https://github.com/DietrichGebert/ponytail) (MIT).*
