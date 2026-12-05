# Icons: fetch real ones, don't draw them

Never invent SVG paths or use emoji as icons. Pick **one set** for the whole app and record it in `DESIGN.md`.

## Icons on buttons, without asking
General guidance: it helps most in apps and tools. Marketing and reading pages often do better with words.

A button whose meaning has a familiar picture gets that icon **beside its words**. Same meaning, same icon, everywhere. Skip it where no icon fits better than the word.

| Meaning | Lucide name | Meaning | Lucide name |
|---|---|---|---|
| Add, create | `plus` | History | `history` |
| Add a person | `user-plus` | Date | `calendar` |
| Search | `search` | Phone | `phone` |
| Filter | `list-filter` | People | `users` |
| Edit | `pencil` | Groups | `layers` |
| Remove | `trash-2` | Home | `house` |
| Save | `save` | Settings | `settings` |
| Done, confirm | `check` | Back | `arrow-left` |
| Close, cancel | `x` | Undo | `undo-2` |
| More actions | `ellipsis-vertical` | Refresh | `refresh-cw` |
| Send | `send` | Open elsewhere | `external-link` |
| Message, reminder | `message-circle` | Share | `share-2` |
| Copy | `copy` | Show | `eye` |
| Download | `download` | Hide | `eye-off` |
| Upload | `upload` | Sign in | `log-in` |
| Backup | `hard-drive-download` | Sign out | `log-out` |
| Print | `printer` | Information | `info` |
| Receipt | `receipt` | Warning | `triangle-alert` |
| Money in rupees | `indian-rupee` | Success | `circle-check` |

## Get the files
Free [Iconify](https://iconify.design) service, no key, 200+ sets. Needs internet and Node.js once; the saved files then work offline.

```bash
node .claude/skills/vibe-design/icons.mjs search receipt
node .claude/skills/vibe-design/icons.mjs get plus search trash-2 --out static/icons
```

It refuses files containing scripts or outside links. Fetch only what screens use. Prefer a tool your AI can call? The [better-icons](https://github.com/better-auth/better-icons) MCP server is in `.mcp.json.example` (switch on only after a yes).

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

## Fetch automatically

The free [Iconify](https://icon-sets.iconify.design) service searches 200+ sets:

```bash
curl "https://api.iconify.design/search?query=user&prefixes=lucide"
curl -o user.svg "https://api.iconify.design/lucide/user.svg"
```

Set names for `prefixes`: `lucide`, `tabler`, `ph`, `heroicons`, `material-symbols`, `fluent`, `ri`, `simple-icons`. License for any set: `https://api.iconify.design/collections`.

Steps for the AI:
1. Search, show the person two or three names if the choice isn't obvious.
2. Prefer the set's own package for your framework (check the current version with `npm view <package> version` and pin it). Otherwise download the SVG into the project; don't link to the service from the live app.
3. Open a downloaded SVG and make sure it holds only shapes: no scripts, event handlers or outside links.
4. Keep one size and line weight. Icon-only buttons get an accessible name and a tooltip.

## As a skill or MCP

[better-auth/better-icons](https://github.com/better-auth/better-icons) (MIT): `npx skills add better-auth/better-icons`. Ask first; not tested here.

*Counts and licenses read from the Iconify service on 2026-12-05; the two commands above were run.*
