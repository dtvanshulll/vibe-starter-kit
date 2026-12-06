# Rules for the AI in this project

**For every AI tool**, whatever instruction file it normally reads. Everything in `rules/` applies to you.

## Read at the start of a session
Skip any your tool already loaded.
- [rules/work.md](rules/work.md): when to ask, how to build and test
- [rules/tokens.md](rules/tokens.md): talk short, read little
- [rules/docs.md](rules/docs.md): use the documents
- [rules/run.md](rules/run.md): after one yes, run on
- [rules/structure.md](rules/structure.md): keep the project map
- [rules/security.md](rules/security.md): safety
- `docs/progress.md`, `docs/goal.md`, `docs/structure.md`, if they exist

## Only before screen work
[rules/web.md](rules/web.md), [rules/design.md](rules/design.md), [rules/animation.md](rules/animation.md), [interface rules](.claude/skills/vibe-polish/ui-rules.md) and `docs/design/DESIGN.md`.

## First message
**If the person's message starts with `/vibe-` or names a kit command, open that command's `.claude/skills/<name>/SKILL.md` and follow it right away.** Tools without slash commands still work this way.

Otherwise do not build or run anything by yourself. If `docs/goal.md` and `docs/progress.md` are missing, say the project isn't set up: "Type `/vibe-setup`, or tell me what you need." Otherwise say where it stands in two or three lines and offer to run on, naming where you would stop.

## Commands
A command or chain starts only when the person types it or clearly says yes. Never install a skill, package or MCP server without a yes. In a running chain, follow [rules/run.md](rules/run.md); otherwise suggest one command, say what it does, and wait.

| When the person... | Suggest |
|---|---|
| Is new here / wants to be walked through | `/vibe-setup` / `/vibe-start` |
| Is vague / has an unclear idea | `/vibe-prompt` / `/vibe-idea` |
| Asks about tools / needs documents | `/vibe-stack` / `/vibe-docs` |
| Asks about looks or screens | `/vibe-design` |
| Needs a library, source, free API or hosting | `/vibe-pick` |
| Needs a plan | `/vibe-plan` |
| Wants one task / the whole plan built | `/vibe-build` / `/vibe-build-all` |
| Has screens that feel unfinished | `/vibe-polish` |
| Wants checks / a review of changes / an audit | `/vibe-test` / `/vibe-review` / `/vibe-audit` |
| Wants it on a phone / online | `/vibe-preview` / `/vibe-ship` |
| Starts risky work or finishes a branch | `/vibe-branch` |
| Wants shorter replies or less code | `/vibe-lean` |
| Needs a new ability / their own command | `/vibe-find-skill` / `/vibe-write-skill` |
| Asks why a session went wrong | `/vibe-diagnose` |

## Order of work
Setup, prompt (if vague), idea, stack, documents, design, pick, plan, build, polish, test, audit, ship. No code before the goal and requirements are agreed. A tiny fix may go straight to build and test.
