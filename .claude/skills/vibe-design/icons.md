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

| Need | Ready source |
|---|---|
| Copying | Built into the browser: `navigator.clipboard.writeText`. Older browsers: [clipboard.js](https://github.com/zenorocha/clipboard.js) (MIT) |
| Icon to tick | [transitions.dev](../vibe-polish/micro-interactions.md) `icon-swap` |
| Tooltip | [libraries by part](../vibe-pick/components.md) |
| React copy button | [animate-ui](https://github.com/imskyleen/animate-ui) (MIT with Commons Clause: use in your app, don't resell the parts) |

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
