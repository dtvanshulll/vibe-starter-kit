# <Name> plan

**Goal:** one sentence
**Approach:** two or three sentences
**Tools:** from `stack.md`
**Requirements:** `requirements.md` or `PRD.md`
**How to build:** here, or with helpers (the person's choice)

## Ready parts
| Part | Source | Add command | License |
|---|---|---|---|

## Rules for every task
One line each, with exact values copied from the documents: versions, limits, names, wording, safety rules.

## Review focus
Up to five inputs or failures most likely to hurt the person using it, and what should happen. Each gets a test in the task that owns it.

## Progress
- [ ] Task 1: name

---

### Task 1: name
**Serves requirement:**
**Files (placed as `structure.md` says):**
- Create: `exact/path`
- Change: `exact/path`
- Test: `exact/path`

**Interfaces:**
- Uses: exact names and inputs from earlier tasks
- Gives: exact names, inputs and results later tasks rely on

**Must not change:**

- [ ] Step 1: write the test (name, and its checks as code with exact values)
- [ ] Step 2: run it, expect it to fail (command and message)
- [ ] Step 3: write the code (exact signature and file)
- [ ] Step 4: run the test, expect a pass (command)
- [ ] Step 4b (screen tasks only): build the movement lines of `docs/design/screens.md` for this screen (every named effect), then run `motion-check.js` in the open page until it says OK
- [ ] Step 5 (screen tasks only): screenshot review at 390 and 1366 wide against `docs/design/screens.md`, fix what it finds
- [ ] Step 6: update `progress.md`, `log.md` and `structure.md`, then one commit with the task and its documents (message)

## Later (not now)
-
