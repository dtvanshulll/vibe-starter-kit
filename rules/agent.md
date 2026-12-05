# How the AI should work

- State assumptions. If there are two readings of a request, ask which.
- Choose the simplest solution that meets the requirement.
- Change only what the task needs. Mention other problems; don't fix them unasked.
- Turn a request into something checkable before starting.
- Search for existing code before writing new code.
- After two failed fixes, stop guessing: reproduce, read the error, find the cause.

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
