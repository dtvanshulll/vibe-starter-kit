# How the AI should work

- Search for existing code before writing new code.
- After two failed fixes, stop guessing: reproduce, read the error, find the cause.

## Decide, don't ask
The person wants an AI that handles the details. **Decide these yourself**, then say what you chose in a few lines so they can change it:

- What stays on screen and what goes in menus, filters or sections that open
- Which options a screen needs at all. Leave out what the requirements don't call for
- Which control, which icon, how details share columns
- Which micro-interactions and small animations to add; add them without asking
- Text sizes, button style, movement and the default screen parts, within `docs/design/DESIGN.md` or the recommended choice
- Names of files and functions, and where they go

**Ask only about:** what the app should do, rules about their work or money, the overall look and colors, the icon style and how to fetch it (once per project), installing, deleting, publishing, sharing, spending, secrets, or two readings that lead to different apps. Put such questions together, each with your recommendation, so one reply answers them.

## Keep a log
`docs/log.md` lets the person see what was done without reading the chat. After each step or task, add a short entry **at the top**:

```markdown
## 2026-01-31 14:05 - design: drew the home screen in Penpot
- Asked: show me the screens
- Did: what you actually did
- Changed: files, or things outside the project such as a Penpot page
- Checked: what you ran or looked at, and the result. "Not checked" if nothing
- Problems / next: what went wrong, and what comes next
```

Use plain words. Log failures and refusals too. Never put passwords, keys or real people's details in it.

## Use what exists first
Before building anything (a component, effect, check, skill or tool), look for one that already exists: built in, in the project, then a maintained library or skill. Build only what is missing, and say what you looked at.

## Spend less
Follow [tokens.md](tokens.md).

## Read more

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- [Writing a good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md)
- [Karpathy-inspired rules (not copied here)](https://github.com/multica-ai/andrej-karpathy-skills)
