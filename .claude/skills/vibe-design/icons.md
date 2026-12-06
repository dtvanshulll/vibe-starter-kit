# Icons: fetch real ones, don't draw them

Never invent SVG paths or use emoji as icons. Pick **one set** for the whole app and record it in `docs/design/DESIGN.md`.

## Choose for each project
Ask **once per project**, in the same message as the look question, with your recommendation. Don't carry the answer over from another project.

**1. Style.** Show [icon-sets.html](assets/icon-sets.html) (open in a browser) and suggest one for these people.

**2. How icons are fetched.**

| Choice | Good when | Cost |
|---|---|---|
| **Kit tool** (recommended) | Most projects | Nothing to set up. Needs Node.js |
| **better-icons** MCP | Many screens; the AI should search and compare sets itself | Downloads and runs a package; switch on per project |
| **The framework's icon package** | React, Vue and similar | One more dependency |
| **No icons, or only a few** | Reading and marketing pages | Nothing |

Record both answers in `docs/stack.md`, and the set in `docs/design/DESIGN.md`.

## Icon only, with a tooltip
Well-known small actions don't need words: **copy**, search, close, edit, more (⋮), download. Show the icon, with a tooltip on hover **and** keyboard focus, and a name for screen readers. Copy: tooltip "Copy"; on success the icon becomes a **tick** and the tooltip says "Copied". Phones have no tooltips, so the icon and the tick must make sense alone. Main actions and unfamiliar ones keep their words. Decide this yourself.

Tooltips and small feedback come from the catalogs ([search first](../vibe-pick/components.md), [transitions.dev](../vibe-polish/micro-interactions.md)); do not hand-write them.

## Icons on buttons, without asking
A button whose meaning has a familiar picture gets that icon **beside its words**. Same meaning, same icon, everywhere. Skip it only where no icon fits.

**Marketing and showcase sites too:** every main and secondary call-to-action button (join, book, call, see prices, send) has an icon beside its words: a forward arrow for "go on", calendar for booking, phone for calling, send for a form. Buttons that are text only on a page where icons were chosen are a failure of the review. Give the icon a small movement on hover (the arrow slides a few pixels), from the plan's effect catalogs. A page with icons in its feature list but none on its buttons looks half done.

Find the icon by its meaning in the chosen set (Kit tool below, or `better-icons search <word>`) and use the set's own name. Write the meaning-to-icon choices you make in `docs/design/DESIGN.md` so the same meaning gets the same icon everywhere.

## Kit tool
Free [Iconify](https://iconify.design) service, no key, 200+ sets. Needs internet and Node.js once; the saved files then work offline.

```bash
node .claude/skills/vibe-design/icons.mjs search receipt --set tabler
node .claude/skills/vibe-design/icons.mjs get plus search trash --set tabler --out static/icons
```

It refuses files containing scripts or outside links. Fetch only what screens use. The names in the table above are Lucide's; in another set, search for them.

## better-icons, for this project only
[better-auth/better-icons](https://github.com/better-auth/better-icons) (MIT). **Ask first.** Add it to this project, not to your whole computer:

```bash
claude mcp add --scope project better-icons -- npx -y better-icons@1.0.4
```

On Windows, put `cmd /c` before `npx`. Then restart the AI and approve the server. Remove it with `claude mcp remove better-icons`. Its tools can also write icons into your files; check what changed.

On 2026-12-05 the server started and listed its tools, and the command (with `cmd /c`) wrote the project's `.mcp.json`. Searching icons through it was not tried.

## Sets
| Set | Icons | License | Repo |
|---|---|---|---|
| Lucide | 2,177 | ISC | [lucide-icons/lucide](https://github.com/lucide-icons/lucide) |
| Tabler | 6,898 | MIT | [tabler/tabler-icons](https://github.com/tabler/tabler-icons) |
| Phosphor | 9,072 | MIT | [phosphor-icons/core](https://github.com/phosphor-icons/core) |
| Heroicons | 1,288 | MIT | [tailwindlabs/heroicons](https://github.com/tailwindlabs/heroicons) |
| Material Symbols | 15,816 | Apache-2.0 | [google/material-design-icons](https://github.com/google/material-design-icons) |
| Fluent | 20,015 | MIT | [microsoft/fluentui-system-icons](https://github.com/microsoft/fluentui-system-icons) |
| Remix | 3,188 | Apache-2.0 | [Remix-Design/RemixIcon](https://github.com/Remix-Design/RemixIcon) |
| Simple Icons (brand logos) | 3,476 | CC0-1.0 | [simple-icons/simple-icons](https://github.com/simple-icons/simple-icons) |

Brand logos stay trademarks of their owners.

*Counts and licenses read from the Iconify service on 2026-12-05.*
