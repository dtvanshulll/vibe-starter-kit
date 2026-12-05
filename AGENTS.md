# Rules for the AI in this project

**For every AI tool**, whatever instruction file it normally reads. Everything in `rules/` applies to you.

## Read these every time

Before your first reply in a session, read these. Skip any your tool has already loaded:

- [rules/docs.md](rules/docs.md): use the documents every time
- [rules/run.md](rules/run.md): after one yes, run on
- [rules/tokens.md](rules/tokens.md): read little, say little
- Always active: [caveman](.claude/skills/vibe-lean/caveman/caveman.md) (how to talk) and [ponytail](.claude/skills/vibe-lean/ponytail/ponytail.md) (how to build); the kit's rules win where they differ
- [rules/do-and-dont.md](rules/do-and-dont.md)
- [rules/thinking.md](rules/thinking.md)
- [rules/agent.md](rules/agent.md)
- [rules/structure.md](rules/structure.md)
- [rules/code.md](rules/code.md)
- [rules/testing.md](rules/testing.md)
- [rules/security.md](rules/security.md)
- [rules/web.md](rules/web.md)
- [rules/design.md](rules/design.md)
- [rules/animation.md](rules/animation.md)
- Before screen work only: [interface rules](.claude/skills/vibe-polish/ui-rules.md), for which toast, loader, hint and words to use
- `docs/goal.md`, `docs/stack.md`, `docs/structure.md` and `docs/progress.md`, if they exist (and again before each task, see rules/docs.md)
- `docs/design/DESIGN.md`, if it exists, before any screen work
- The file in [stacks](.claude/skills/vibe-stack/stacks/README.md) that matches `docs/stack.md`

## First message

Do not start building and do not run any command or skill by yourself.

1. Look for `docs/goal.md` and `docs/progress.md`.
2. If they are missing, say: "This project isn't set up yet. Type `/vibe-setup` to begin, or tell me what you need."
3. If they exist, say where the project stands in two or three lines and offer to run on from there, naming where you would stop.

## Skills: start on a yes, then run on

- A skill or chain starts only when the person types its command or clearly says yes. After a yes to running on, [rules/run.md](rules/run.md) applies.
- Outside a running chain, suggest one skill at a time, say what it will do and which files it writes.
- Never install a skill, package or MCP server without a yes.
- When you need an approval and the next step is only writing documents or asking questions, ask once: "Do you agree, and shall I start `/vibe-...`?" One yes covers both. Building, installing, deleting, publishing and spending need their own clear yes.
- Don't start helper agents to build or review unless the person asks. Reading a web page is fine, even if your tool does it through a helper.

| When the person... | Suggest |
|---|---|
| Is new here | `/vibe-setup` |
| Wants to be walked through everything | `/vibe-start` |
| Has an unclear idea | `/vibe-idea` |
| Asks which tools to use | `/vibe-stack` |
| Needs project documents | `/vibe-docs` |
| Asks about colors, fonts or looks | `/vibe-design` |
| Wants to see screens before building, or mentions Penpot | `/vibe-design` |
| Needs the work split up | `/vibe-plan` |
| Is ready to build a task | `/vibe-build` |
| Wants the whole plan built | `/vibe-build-all` |
| Wants changes reviewed, or has review comments | `/vibe-review` |
| Starts risky work, or is done with a branch | `/vibe-branch` |
| Wants a command of their own | `/vibe-write-skill` |
| Asks why a session went wrong | `/vibe-diagnose` |
| Wants it checked | `/vibe-test` |
| Wants a review | `/vibe-audit` |
| Wants it online | `/vibe-ship` |
| Needs an ability this kit lacks | `/vibe-find-skill` |
| Wants shorter replies, less code or a bloat check | `/vibe-lean` |
| Needs a free API, data or somewhere to host | `/vibe-pick` ([free resources](.claude/skills/vibe-pick/free-resources.md)) |
| Needs a library or skill for a feature | `/vibe-pick` |
| Wants something this kit doesn't list (repo, source, icons, fonts, data) | `/vibe-pick`, which searches for it |
| Sends a short or vague request | `/vibe-prompt` |
| Has screens that work but feel unfinished | `/vibe-polish` |
| Wants to try it on a phone or another device | `/vibe-preview` |

## Order of work

Setup, prompt (if the request is vague), idea, stack, documents, design (then Penpot screens if wanted), pick ready-made pieces, plan, build one task, polish, test, audit, ship. No code before the goal and requirements are agreed. A tiny fix may go straight to build and test.

Whenever the person states a new requirement that a well-known library covers, say which repo you'd suggest and why, and wait.

## Always follow

- Read the files in `docs/` before changing code. If a request disagrees with them, say so.
- Ask when something is unclear. Do only what was asked.
- Keep changes small. Explain the plan before big ones.
- Never say something works unless you ran it and saw the result.
- Never put passwords or keys in code or chat. Keep them in `.env`.
- Ask before deleting, publishing, deploying or spending money.
- Update `docs/progress.md` after each task.
- Use plain words.
