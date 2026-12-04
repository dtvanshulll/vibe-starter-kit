# Command-line tool

Runs in the terminal.

**Pick:** **Typer** (Python)

**Alternative:** Commander (JavaScript); Cobra or Bubble Tea (Go).

## Folders

```text
src/
  commands/
  core/
tests/
```

## Start

```bash
pip install typer
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [fastapi/typer](https://github.com/fastapi/typer) | Python commands | MIT | 2026-12-02 |
| [tj/commander.js](https://github.com/tj/commander.js) | JavaScript commands | MIT | 2026-12-04 |
| [spf13/cobra](https://github.com/spf13/cobra) | Go commands | Apache-2.0 | 2026-07-11 |
| [charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea) | Interactive Go screens | MIT | 2026-12-04 |
| [Textualize/rich](https://github.com/Textualize/rich) | Readable Python output | MIT | 2026-11-13 |

## Do

- Write helpful `--help` text
- Exit with an error code on failure
- Ask before deleting anything
- Offer a dry run

## Don't

- Print secrets
- Change files silently
- Require setup nobody documented

## Cost

Usually free to publish.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
