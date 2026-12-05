# Use the documents, every time

The documents are the project's memory. Chat is forgotten; files are not.

| When | Do |
|---|---|
| Starting a session | Read `docs/progress.md`, `goal.md` and `structure.md`; of the others, only what comes next |
| Before **each** task | Read the parts that task touches, in: `requirements.md`, `architecture.md`, `stack.md`, and `design/DESIGN.md` for any screen |
| During the task | If a request or the code disagrees with a document, say so before going on |
| After **each** task | Update `progress.md` and `log.md`, plus `structure.md` if files changed |
| Audits and tests | Save reports in `audits/` and `testing/` |

- Re-read the part you need when the task changes or the session was compacted. Don't work from memory
- A document that contradicts the code gets fixed in the same change, or deleted
- All documents live in `docs/`. One `DESIGN.md` only: `docs/design/DESIGN.md` is the look; `docs/architecture.md` is how it is built

## Every AI tool follows these
These rules, and all of `rules/` (including [thinking.md](thinking.md), first written as a `CLAUDE.md`), apply to **whatever agent works here**: Claude, Codex, Cursor, Gemini, Copilot or another. The file name the tool reads doesn't change the rules. `AGENTS.md` is the shared one and `CLAUDE.md` points to it. If your tool reads a different file, make that file point to `AGENTS.md`.
