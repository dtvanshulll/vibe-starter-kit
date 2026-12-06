# Design skills worth installing

A **skill** is a set of instructions your AI follows. Install one or two, not all: they disagree with each other, loudly.

Ask the person before installing. Read the `SKILL.md` first. **None of them may change the locked color tokens** ([rule](color-lock.md)); run the color check after every use. Their own checks miss glitches in real parts (an arrow outside its box, library text in an error), so they never replace [component-states.md](../vibe-polish/component-states.md).

| Skill | Good for | Install | Heads-up |
|---|---|---|---|
| [frontend-design](https://github.com/anthropics/skills) | A distinctive look instead of the template one | `npx skills add anthropics/skills --skill frontend-design` | See its `LICENSE.txt` |
| [impeccable](https://github.com/pbakaus/impeccable) | Designing, critiquing and polishing screens | `npx skills add pbakaus/impeccable --skill impeccable` | Large, ships scripts; Apache-2.0 |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable styles, palettes, font pairs | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` | Runs Python scripts; MIT |
| [design-taste-frontend](https://github.com/Leonxlnx/taste-skill) | Company and landing sites that look less AI-made | `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` | Runs Node scripts, opinionated; MIT |
| [design-md (brands)](https://github.com/arumwu/design-md-skill) | "Make it feel like this brand" | `npx skills add arumwu/design-md-skill` | Few installs so far; MIT |
| [design-md (Stitch)](https://github.com/google-labs-code/stitch-skills) | Writing `docs/design/DESIGN.md` from Google Stitch screens | `npx skills add google-labs-code/stitch-skills --skill design-md` | Needs Stitch and its MCP server; Apache-2.0 |
| [color-palette](https://github.com/jezweb/claude-skills) | A full palette from one brand color | `npx skills add jezweb/claude-skills --skill color-palette` | Writes Tailwind v4 styles; MIT |
| [better-typography](https://github.com/jakubkrehel/skills) | Type scale, spacing, wrapping | `npx skills add jakubkrehel/skills --skill better-typography` | MIT |
| [emil-design-eng](https://github.com/emilkowalski/skills) | Animation and small interaction details | `npx skills add emilkowalski/skills --skill emil-design-eng` | MIT |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills) | Reviewing interface code | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` | Downloads its rules from GitHub when run |
| [checklist-design](https://github.com/checklist-design/skills) | Reviewing screens against ready checklists | `npx skills add checklist-design/skills --skill checklist-design` | Checklists are bundled; MIT |
| [design-qa-checklist](https://github.com/Owl-Listener/designer-skills) | Does the build match the design? | `npx skills add Owl-Listener/designer-skills --skill design-qa-checklist` | One of many designer skills there; MIT |

Material Design and Android skills, including Google's: see [current code](../vibe-test/modern-code.md).

Search for others: `npx skills find <words>`.

*Repos and skill files looked at on 2026-12-05; scripts were skimmed for, not audited, and none of these installs was tested here.*
