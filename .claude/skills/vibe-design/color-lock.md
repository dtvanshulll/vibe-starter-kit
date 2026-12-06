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

## Outside design skills and tools never recolor
Skills like impeccable, hallmark, taste, unslop, awwwards-style builders, frontend-design and color-palette helpers like to "improve" the palette. The rule for all of them:

| They want to | Allowed? |
|---|---|
| Change a locked color token, add a new palette, swap the accent, redo the dark mode | **Never**, however good the reason sounds |
| Add one new variable that is a tint, shade or transparency **of a locked color** (a hover shade, a soft background wash), named in `DESIGN.md` | Yes, small |
| Change layout, type, spacing, shapes, imagery, motion, copy | Yes |

Say this in the first line when you hand work to one of these skills: "Do not change the color tokens in `docs/design/DESIGN.md` or the shared color variables." **After every run of one of them**, run `node .claude/skills/vibe-design/design-lock.mjs check` and read `git diff` of the color files. A changed token is undone at once (`git checkout -- <file>` for that file, or put the old value back) and the skill is told why. The hook only guards edits made through Claude Code; a skill run in another tool, or a script, bypasses it, so this check is the real guard.

**Check the whole project:**

```bash
node .claude/skills/vibe-design/design-lock.mjs check
```

It lists locked colors that changed, colors that aren't in `docs/design/DESIGN.md`, and palette colors typed directly into files instead of through a shared variable.

**Limits:** needs Node.js. The hook is a guard rail, not a vault: it reads edits and obvious commands, so also run the check during `/vibe-test` and `/vibe-audit`. If you installed only the skills, copy the `hooks` part of the kit's `.claude/settings.json` into yours, after a yes.
