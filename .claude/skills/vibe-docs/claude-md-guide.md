# A good CLAUDE.md or AGENTS.md

This kit already loads the thinking, safety, design and interface rules in `rules/`. **After the documents and design are agreed, propose adding the project's own lines** (commands, choices, limits) and wait for a yes.

These files are read with **every message**. Each line costs tokens (the units you pay for) all session long, so a line must earn its place.

## Worth adding
| Line about | Example | Why it saves work |
|---|---|---|
| Commands | `Test: .venv/Scripts/python -m pytest -q` | No hunting each session |
| Where things are | `File map: docs/structure.md` | Fewer files opened |
| Choices already made | `Python and SQLite. No new packages without a yes` | No re-arguing |
| Hard limits | `Never change locked colors` | Prevents rework |
| Mistakes made twice | `Money is whole rupees, never decimals` | Stops the third time |
| Reading habits | `Read a file before writing it. Don't re-read unchanged files` | Less repeated reading |
| Guessing | `Don't guess package names, flags or APIs. Check` | Fewer wrong turns |
| Replies | `Short. No flattery or closing filler` | Less output |

## Leave out
- Things the code already shows
- Long explanations, tutorials, history
- The same rule in two files
- Rules for rare jobs: put them in a separate file and name when to open it

## Saving tokens, honestly
- `@file` lines load that whole file every time. They organize; they **don't** save
- A plain "read X before screen work" loads it only when needed
- Short answers save output; a long instruction file spends input. Keep the file under about 100 lines
- No promised percentage: it depends on the project

## How to suggest changes
Look at what went wrong or was repeated, propose the exact lines, say why, and wait for a yes. Remove lines that no longer matter.

## Well-known files to read
- [claude-token-efficient](https://github.com/drona23/claude-token-efficient) (MIT): a very short file about reading and reply habits. Its own notes say it can cost more than it saves in light use
- [Karpathy-inspired rules](https://github.com/multica-ai/andrej-karpathy-skills): the most famous one. Think first, keep it simple, change only what's needed, check against a goal. Its README states MIT, and this kit includes it as `rules/thinking.md`
- [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- [Writing a good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md)
