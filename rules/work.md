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

**Choice questions:** when the answers can be named, first check whether your AI tool has a choice question feature (clickable options, a picker, a form) among the tools you were given, and use it if it does. Claude Code's is `AskUserQuestion`. Put your pick first, marked "(Recommended)", give each option a one-line meaning, and ask up to four questions together. If the tool has no such feature, give lettered options in text. Questions that need their own words, such as why they want it, stay open with no options. Keep the message short: the feature shows the question, so don't repeat it in text. One decision per question: never fold two approvals, or an approval and an offer, into one. Keep option labels under 40 characters, with the longer meaning in the note, and put your pick first.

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
- Scaffold commands (`create-next-app`, `npm create`, `cargo new`) refuse a folder that already has files. Run them in a **named subfolder** of `.scaffold-tmp/` inside the project (`create-next-app .scaffold-tmp/app`: a package name cannot start with a dot), move the files up, delete `.scaffold-tmp`. Never create folders outside the project
- Stop only a process you started, by its port or process id. Never kill by program name (`taskkill /IM node.exe`, `pkill node`): that ends the person's other work
- After a scaffold, delete the sample files it leaves (default images, starter text) and keep pictures, test folders and `.shots/` out of Git
- Install tools, servers and skills **for this project only**, in the project's own config. Never change global settings. Say where each went
- Changing a rule of the plan while building (a limit, a name, a behaviour) is a decision for the person: say it before you do it, and update the plan in the same commit

## Test and save
- Every requirement has a check; try normal, empty, wrong and huge input
- Tests and trial runs use temporary copies. Never write to the person's real data files or real accounts
- A bug gets a failing test before the fix. Never weaken a test to make it pass
- Never say it works without running it. Say plainly what was not tested
- Commit small changes with clear messages. One commit per task, **including its documents**; no separate "docs" commit
- Helper agents that build or review cost extra: only after a yes
- Never ask for passwords or secret keys in the chat. Don't offer a choice the project's rules forbid

## Keep a log
Add a short entry **at the top** of `docs/log.md` (insert it under the title, never append at the bottom) after each step or task. Get the real date and time from the computer (`date`), never invent them:

```markdown
## 2026-01-31 14:05 - design: drew the home screen
- Asked: / Did: / Changed: / Checked: / Problems or next:
```
Log failures too. Never write passwords, keys or real people's details.

*Combines the [Karpathy-inspired guidelines](https://github.com/multica-ai/andrej-karpathy-skills) (MIT per its README) and ideas from [ponytail](https://github.com/DietrichGebert/ponytail) (MIT).*
