---
name: vibe-test
description: Tests what was just built, including empty and wrong input and other users' data, and fixes bugs with a failing test first.
disable-model-invocation: true
---

# Stage 5: prove it works

For a new project, build the plan from the matching type in [test plans](https://github.com/dtvanshulll/vibe-coding-handbook/blob/main/resources/guides/test-plans.md) and save it in `docs/testing/plan.md`.

1. Read `docs/testing/plan.md`. Run the project's test command. Paste the real result.
2. Try: the normal case, empty input, wrong input, very long input, double click, slow or no internet, logged out, and one user reaching another user's data. Skip what can't apply and say so.
3. For a screen, open it and use it. If you can't, give the person exact steps and wait for what they saw.
4. For each bug: write how to reproduce it, add a failing test, find the cause, fix it, run all tests again.
5. Never weaken or delete a test to make it pass.

6. Save the results in `docs/testing/YYYY-MM-DD-report.md`: what ran, what passed, what failed, what wasn't tested.

**Gate:** tests pass, and anything not tested is listed plainly.

## Old-style code
Also offer the checks in [modern-code.md](modern-code.md) and report what they find.

## Unfinished screens
Check screens against [the interface rules](../vibe-polish/ui-rules.md). If pieces are missing, suggest `/vibe-polish`.

Testing tools and skills: [quality.md](../vibe-pick/quality.md).

## Is the project map right?

List the project's real files and compare them with `docs/structure.md` both ways: a file missing from the map, and a map row with no file. Fix the map and say what was wrong.

## Design checks

If `docs/design/design-lock.json` exists, run the [color check](../vibe-design/color-lock.md) and show the output. Design checks may add things; they never change locked colors.

## Before saying it works

Follow [superpowers-verification.md](superpowers-verification.md): run the proof, read the output, then claim it. It is from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](superpowers-LICENSE.txt).

## Default parts
Check each screen against the six questions in [screen patterns](../vibe-polish/screen-patterns.md).
For screens, go through "Parts most apps need" in `rules/web.md`. One that applies and is missing means the task isn't done.

## Keep it lean
When only proof is wanted, [verify and stop](../vibe-lean/caveman/verify-and-stop.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
