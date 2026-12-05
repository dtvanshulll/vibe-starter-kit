---
name: vibe-lean
description: Fewer tokens and less code, using the caveman and ponytail guides. Sets how short the replies are, reviews or audits for bloat, and lists shortcuts taken.
disable-model-invocation: true
---

# Lean mode

Ask what they want, or take it from their words. Open **only** that guide.

| Want | Guide |
|---|---|
| Install caveman's full program, which also shrinks what is read | [caveman-full](caveman-full.md) |
| Very short replies ("caveman") | [caveman](caveman/caveman.md); shorter still: [ultracave](caveman/ultracave.md) |
| Smallest code that fully works ("ponytail") | [ponytail](ponytail/ponytail.md) |
| Review a change | [ponytail-review](ponytail/ponytail-review.md); one line per finding: [caveman-review](caveman/caveman-review.md) |
| Audit the whole project | [ponytail-audit](ponytail/ponytail-audit.md) |
| List shortcuts left in the code | [ponytail-debt](ponytail/ponytail-debt.md) |
| Short commit message | [caveman-commit](caveman/caveman-commit.md) |
| Unknown cause | [investigate-first](caveman/investigate-first.md) |
| Small fix | [surgical-patch](caveman/surgical-patch.md) |
| Feature likely to be overbuilt | [lean-build](caveman/lean-build.md) |
| Restructure code | [safe-refactor](caveman/safe-refactor.md) |
| Move data or change formats | [migration](caveman/migration.md) |
| Only check that it's done | [verify-and-stop](caveman/verify-and-stop.md) |

**Always on, without this command:** short forms of caveman ([talk rules](../../../rules/tokens.md)) and ponytail ([work rules](../../../rules/work.md)). "Normal mode" ends the short talk for the session.

## Where this kit differs, the kit wins
- Plain, simple words for the person, whatever the guide says
- The owner's rules for commit messages and credits apply
- Nothing is published, deleted or installed without a yes

## Credits
Copied unchanged: [caveman](https://github.com/JuliusBrussee/caveman) by Julius Brussee ([Apache-2.0](caveman/LICENSE.txt), [notice](caveman/NOTICE.txt)) and [ponytail](https://github.com/DietrichGebert/ponytail) by DietrichGebert ([MIT](ponytail/LICENSE.txt)). "Caveman" is its author's trademark.

**Not bundled:** caveman's program ([optional install](caveman-full.md)), its cloud service and the guides that need them, and ponytail's hook scripts (the rule files make its guide always active instead). Token savings were not measured by this kit.
