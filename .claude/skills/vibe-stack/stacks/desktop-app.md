# Computer app

Windows, Mac or Linux.

**Pick:** **Tauri** (small apps; needs Rust installed)

**Alternative:** Electron if you want JavaScript only.

## Folders

```text
src/            screens
src-tauri/      computer-side code
tests/
```

## Start

```bash
npm create tauri-app@latest
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [tauri-apps/tauri](https://github.com/tauri-apps/tauri) | Small desktop apps | Apache-2.0 | 2026-12-04 |
| [electron/electron](https://github.com/electron/electron) | Mature alternative | MIT | 2026-12-04 |
| [electron/forge](https://github.com/electron/forge) | Package Electron apps | MIT | 2026-12-04 |

## Do

- Give the app only the permissions it needs
- Test on each system you support
- Plan updates

## Don't

- Let web content run computer commands
- Load remote pages with full access
- Forget that signing the app may cost money

## Cost

Code signing certificates can cost money.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*

More: [desktop repos and skills](../../vibe-pick/desktop.md).
