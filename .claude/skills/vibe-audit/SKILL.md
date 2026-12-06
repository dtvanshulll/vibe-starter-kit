---
name: vibe-audit
description: Reviews a project for security, data privacy, code quality, accessibility, speed and out-of-date documents, and writes a report without changing code.
disable-model-invocation: true
---

# Stage 6: audit

Look, don't touch. Change no code during the audit.

**No test report, no audit.** If `docs/testing/` has no `*-report.md`, stop and run [/vibe-test](../vibe-test/SKILL.md) first (a chain does this itself); an audit on an untested build only repeats what a test would have found.

**Start from what is already proven:** read the newest `docs/testing/*-report.md`. Don't repeat those checks; cite them, and spend the audit on what they did not cover.

If a deeper check is wanted, suggest one skill from [audits](https://github.com/dtvanshulll/vibe-coding-handbook/blob/main/resources/guides/audits.md). Don't install it without a yes.

Check, citing file and line for every finding:
- **Secrets:** keys or passwords in code, history or browser files; `.env` ignored.
- **Access:** every private action checks who you are and whether the item is yours.
- **Input:** checked on the server; database queries never built by gluing user text.
- **Limits:** login, sign-up and password reset block repeated tries.
- **Errors:** no stack traces or file paths shown to users.
- **Packages:** run the package manager's audit command; check unfamiliar packages exist.
- **Quality:** unused code, copied code, confusing names.
- **Access for everyone:** keyboard, text contrast, image descriptions, reduced motion.
- **Speed:** measured, not guessed.
- **Documents:** anything in `docs/` that no longer matches the code.
- **Structure:** run `node .claude/skills/vibe-audit/structure-check.mjs` from the project root. It lists files missing from `docs/structure.md`, map entries that point nowhere, very long files, same-named files, crowded folders, loose pictures and leftovers. Fix the map or the layout; report what is left.

**Backend and data (required if there is a server, form or database):** run the probes in [backend-probes.md](backend-probes.md) against the running app and report each reply. Reading the route code is not enough.

**Parts and states (required if there are screens):** run [component-check.js](../vibe-polish/component-check.js) in every state ([component-states.md](../vibe-polish/component-states.md)), send every form empty and wrong, and read the terminal and console. Report each glitch found.

Write `docs/audits/YYYY-MM-DD-audit.md` (a new file each time): each finding with how serious (must fix, should fix, nice to have), where, why it matters, and the fix. List what you could not check. Then ask which to fix, and fix one at a time.

This is a first look, not a professional security test. Say that in the report.

**Gate:** no "must fix" finding is open.

Scanners and safety skills: [quality.md](../vibe-pick/quality.md).

## Does the project follow its own rules?
Go through each of these and give a table: rule, followed or not, proof (file and line).

1. Every rule in `CLAUDE.md`, `AGENTS.md` and `rules/`, starting with `rules/security.md`: one row for each rule that applies
2. `docs/design/DESIGN.md` (including after any outside design skill ran): colors, fonts, text sizes, spacing, shapes, components, words. Run the [color check](../vibe-design/color-lock.md)
3. **One place for shared values:** colors, text sizes, spacing, corner shapes, button and input sizes. List every raw value or one-off size, and every piece copied instead of shared
4. Documents match the code: `docs/structure.md` against real files, and no outdated or contradicting lines in `docs/progress.md`
5. **Design:** open the newest `docs/design/review-*.md`. None, or older than the last screen change: do the [screenshot review](../vibe-polish/screenshot-review.md) now and report what it finds (reading code is not a review). Check the screens against [the web guidelines](../vibe-polish/web-interface-guidelines.md) and report Lighthouse scores ([web-vitals.md](../vibe-polish/web-vitals.md)). Also run [motion-check.js](../vibe-polish/motion-check.js) in the open page and report its result. A missing review file is a failed design item

Suggest fixes in order of how much they will hurt later. Report color problems; never recolor. If the same mistake keeps showing up, suggest one line for `CLAUDE.md` using the [guide](../vibe-docs/claude-md-guide.md).

## Is the order of importance right?
Audit every screen with the table in [visual hierarchy](../vibe-polish/visual-hierarchy.md), including text levels and buttons. Use installed design skills (impeccable, hallmark, taste, unslop and the like) as a second opinion, **review only**, with the line "Do not change the color tokens". Then run the [color check](../vibe-design/color-lock.md); a changed token is a must-fix. These skills do not see glitches in real parts: that is the job of the parts check above.

## Does it feel like real software?
Picture each screen and answer the six questions in [screen patterns](../vibe-polish/screen-patterns.md). Report each weak spot with a suggested fix. Then run the two passes in [slop checks](../vibe-polish/slop-checks.md), judging by the kind of site.

## Keep it lean
For code quality and what to delete, [ponytail audit](../vibe-lean/ponytail/ponytail-audit.md).

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
