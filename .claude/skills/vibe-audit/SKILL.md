---
name: vibe-audit
description: Reviews a project for security, data privacy, code quality, accessibility, speed and out-of-date documents, and writes a report without changing code.
disable-model-invocation: true
---

# Stage 6: audit

Look, don't touch. Change no code during the audit.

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

Write `docs/audit.md`: each finding with how serious (must fix, should fix, nice to have), where, why it matters, and the fix. List what you could not check. Then ask which to fix, and fix one at a time.

This is a first look, not a professional security test. Say that in the report.

**Gate:** no "must fix" finding is open.

Scanners and safety skills: [quality.md](../vibe-pick/quality.md).

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing or spending money.
- Never ask for passwords or secret keys in the chat.
- When this step is finished, suggest the next one and wait.
