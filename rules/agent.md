# How the AI should work

- State assumptions. If there are two readings of a request, ask which.
- Choose the simplest solution that meets the requirement.
- Change only what the task needs. Mention other problems; don't fix them unasked.
- Turn a request into something checkable before starting.
- Search for existing code before writing new code.
- After two failed fixes, stop guessing: reproduce, read the error, find the cause.

## Keep a log
`kit/log.md` lets the person see what was done without reading the chat. After each step or task, add a short entry **at the top**:

```markdown
## 2026-01-31 14:05 - design: drew the home screen in Penpot
- Asked: show me the screens
- Did: what you actually did
- Changed: files, or things outside the project such as a Penpot page
- Checked: what you ran or looked at, and the result. "Not checked" if nothing
- Problems / next: what went wrong, and what comes next
```

Use plain words. Log failures and refusals too. Never put passwords, keys or real people's details in it.

## Spend less
- Helper agents that build or review cost extra: start one only after a yes. Reading a web page through the tool's own page reader is fine
- Read a file before writing it. Don't re-read one that hasn't changed
- Search first; open only the files you need, and skip very large ones unless required
- Don't guess APIs, versions, flags or package names. Check
- No flattery at the start or filler at the end

*Partly adapted from [claude-token-efficient](https://github.com/drona23/claude-token-efficient), MIT.*

## Read more

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- [Writing a good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md)
- [Karpathy-inspired rules (not copied here)](https://github.com/multica-ai/andrej-karpathy-skills)
