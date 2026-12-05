---
name: vibe-ship
description: Checks that a project is ready to go live and guides deployment, rollback, backups and alerts.
disable-model-invocation: true
---

# Stage 7: put it online

1. Confirm the audit has no open "must fix" finding and tests pass now.
2. Check: secrets set on the host, debug mode off, HTTPS, backups with a restore tried, a way back to the previous version, alerts, spending limits.
3. State what it will cost, as far as you can verify.
4. Show the exact deploy steps. Deploy only after a clear yes.
5. Open the live address and check the main job works. If you can't, ask the person to.
6. Record the version, date and way back in `docs/progress.md`.

**Gate:** the live app was tried and the way back is written down.

## Where to host
Compare two options from [free APIs and hosting](../vibe-pick/free-resources.md) and check their current limits.

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
