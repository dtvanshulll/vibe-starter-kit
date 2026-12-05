# Colors are final once agreed

After the person approves `docs/design/DESIGN.md`, lock the colors:

```bash
node .claude/skills/vibe-design/design-lock.mjs lock
```

This saves them in `docs/design/design-lock.json`.

| After locking | |
|---|---|
| Add motion, states, components, notes | Fine |
| Add a **new** color name | Ask first |
| Change or remove a locked color, in `docs/design/DESIGN.md` or a shared color variable | **Refused** by the hook in `.claude/settings.json` |
| Unlock | Only the person, by deleting `docs/design/design-lock.json` themselves |

If a check, review or design rule wants a color changed, say which, why (for example, text too faint to read, with the measured contrast) and what it would become. Then leave it alone.

**Check the whole project:**

```bash
node .claude/skills/vibe-design/design-lock.mjs check
```

It lists locked colors that changed, colors that aren't in `docs/design/DESIGN.md`, and palette colors typed directly into files instead of through a shared variable.

**Limits:** needs Node.js. The hook is a guard rail, not a vault: it reads edits and obvious commands, so also run the check during `/vibe-test` and `/vibe-audit`. If you installed only the skills, copy the `hooks` part of the kit's `.claude/settings.json` into yours, after a yes.
