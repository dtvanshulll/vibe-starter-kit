# How the kit should run, step by step

This is the flow a run is compared against. After a test, run `node .claude/skills/vibe-start/flow-check.mjs` in the project and read the table: **same** means the step left its files, **different** means something was skipped or done out of order. Write differences in `docs/log.md` and fix the kit or the run.

**Asked** means the person decides. **Told** means the AI decides, says it in plain words, and carries on; the person changes whatever feels off.

| # | Step | The AI does | Files it leaves | Asked or told | Proof it passed |
|---|---|---|---|---|---|
| 1 | setup | Checks tools, installs the guard, writes the first progress line | `docs/progress.md`, `CLAUDE.md`, `.claude/settings.json` | told | Node and Git found, lock hook installed |
| 2 | prompt | Turns a vague idea into a brief | `docs/brief.md` (only if the idea was vague) | asked once | Person approved the brief |
| 3 | idea | Settles what is being built and who for | `docs/goal.md` | asked, few questions | Person agreed with the goal |
| 4 | stack | Recommends tools **including every backend part** (server, database, login, rate limits, outside services, jobs, logging, hosting), pins exact versions; backend tool names live only here | `docs/stack.md` | asked once (keep or change) | Versions read from the registry |
| 5 | docs | Writes the project documents from templates | `docs/requirements.md`, `docs/architecture.md`, `docs/backend.md`, `docs/structure.md`, `docs/testing/plan.md`, `docs/log.md` | **told** (summary, no wait) | No empty sections |
| 6 | design | Colors, fonts, icons, background, text, buttons, movement, screens, pictures, frame | `docs/design/DESIGN.md`, `design-lock.json`, `screens.md`, `images.md` | asked once for the look | Colors locked, nothing missing |
| 7 | pick | Searches catalogs, writes the Ready parts table | `docs/tasks.md` (Ready parts table) | told | Every requirement has a source or "nothing extra" |
| 8 | plan | Splits work into small tasks with "done when" | `docs/tasks.md` | **asked once** (the plan and how to build) | Self-check passes |
| 9 | build | One task at a time: fetch, write, test, document, commit | one commit per task, `docs/progress.md`, `docs/log.md` | told | Task's "done when" shown true |
| 10 | polish | Pictures at 390 and 1366, parts in every state, motion, console | `docs/design/review-*.md` | told | motion-check and component-check say OK, empty-form test passed, terminal clean |
| 11 | test | Runs tests, tries it for real | `docs/testing/*-report.md` | told | Tests pass, untested things listed |
| 12 | audit | Probes the running backend, reads code, checks rules and structure | `docs/audits/*-audit.md` | told | No "must fix" open |
| 13 | ship | Deploys | nothing new | **asked every time** | Live app tried, way back written |

## Always true during a run
- Only two stops for the person in the middle of the chain: the look (step 6) and the plan (step 8). Everything else is told, not asked. Spending, deleting, publishing and secrets always stop.
- One commit per task, with its documents in the same commit.
- The locked colors never change; outside design skills are checked with the color check after every run.
- A step with no proof is not passed: "not looked at" and "not run" are written as such.

## Comparing runs
Keep the table `flow-check.mjs` prints for each run in `pi-test-notes.md` or `docs/log.md`. Same table, same flow. A missing file or a step that needed extra prompting from the person is a kit problem to fix, not a one-off.
