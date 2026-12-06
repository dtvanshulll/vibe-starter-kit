# Vibe Starter Kit

*Start a project with your AI without the usual "which app? what folders? why is it on fire?"*

## Start

1. Click **Use this template** at the top of this page and create your repository.
2. Open it in your AI coding tool.
3. Type `/vibe-setup`. It asks a few questions first.

Already have a project? Install only the commands:

```bash
npx skills add dtvanshulll/vibe-starter-kit
```

**Nothing starts by itself.** The AI may suggest a command; it runs when you type it or say yes.

## Commands

**Most people only need `/vibe-start`.** It runs the steps one after another and stops when it needs you.

| Command | What it does |
|---|---|
| `/vibe-setup` | Asks about you and your project, suggests what you need |
| `/vibe-start` | Runs the whole chain after one yes; stops for screen review, installs and risky actions |
| `/vibe-prompt` | Finds out what you really want from a short message, using the Superpowers brainstorming skill |
| `/vibe-build-all` | Builds the whole plan, testing and saving each task |
| `/vibe-test` | Proves it works |
| `/vibe-audit` | Finds problems without changing code |
| `/vibe-ship` | Puts it online |

<details>
<summary>Every other command, to use one step on its own</summary>

| Command | What it does |
|---|---|
| `/vibe-idea` | Makes the idea clear |
| `/vibe-stack` | Suggests tools for your kind of app |
| `/vibe-docs` | Writes goal, requirements and other notes |
| `/vibe-design` | Suggests designs from the collections, writes `docs/design/DESIGN.md` |
| `/vibe-plan` | Splits the work into small tasks |
| `/vibe-build` | Builds one task |
| `/vibe-polish` | Adds missing loaders, toasts, hints and motion, the same way everywhere |
| `/vibe-preview` | Opens your running app on a phone through a temporary Cloudflare link |
| `/vibe-review` | Reviews changes and handles review comments |
| `/vibe-branch` | Keeps risky work apart, then merges or keeps it |
| `/vibe-write-skill` | Helps you make your own command |
| `/vibe-diagnose` | Finds why a session went wrong |
| `/vibe-pick` | Reads your requirements and suggests repos and skills for each, and searches GitHub for what isn't listed |
| `/vibe-find-skill` | Finds or builds an extra skill |

</details>

The `/` names work in Claude Code. Elsewhere, ask by name: "use the vibe-setup skill".

## What's inside

| Part | Contains |
|---|---|
| [Stacks](.claude/skills/vibe-stack/stacks/README.md) | Suggested tools, best repos, folders, do and don't for 12 kinds of app |
| [By need](.claude/skills/vibe-pick/by-need.md) | Repos and skills for forms, charts, payments, PDF, QR codes and more |
| [Desktop](.claude/skills/vibe-pick/desktop.md) | Repos and skills for desktop apps |
| [Testing and safety](.claude/skills/vibe-pick/quality.md) | Test tools, scanners and review skills |
| [Framework skills](.claude/skills/vibe-pick/frameworks.md) | React, FastAPI, Expo, Python, plus big lists |
| [Project map](.claude/skills/vibe-docs/templates/structure.md) | A layout chosen for your project, with what every file does, kept current |
| [Artistic palettes](.claude/skills/vibe-design/artistic-palettes/guide.md) | A palette made for each project from real artists' combinations, with contrast checked |
| [Text, buttons, movement](.claude/skills/vibe-design/type-buttons-motion.md) | Agreed one at a time, shown on a page, then written into `docs/design/DESIGN.md` |
| [Screen patterns](.claude/skills/vibe-polish/screen-patterns.md) | When to merge columns, use a menu, dropdown, tabs or icons, with a before and after page |
| [Libraries by part](.claude/skills/vibe-pick/components.md) | Fetch ready parts and animations instead of writing them: choices for each stack |
| [Icons for buttons](.claude/skills/vibe-design/icons.md) | Pick an icon style and fetch method per project; which icon means what |
| [Machine-made check](.claude/skills/vibe-polish/slop-checks.md) | What fits each kind of site, habits to catch, an optional checker |
| [Space and focus](.claude/skills/vibe-polish/space-and-focus.md) | Spacing scale, ranking what people do most, with a before and after phone screen |
| [Visual hierarchy](.claude/skills/vibe-polish/visual-hierarchy.md) | Text levels, color jobs, buttons, and how to audit them |
| [Color taste](.claude/skills/vibe-design/color-taste.md) | Rules for palettes that feel chosen, and [15 ready ones](.claude/skills/vibe-design/palettes-ready.md) with a gallery |
| [Font choosing](.claude/skills/vibe-design/font-choosing.md) | 74 pairings and 1,976 families, text sizes, and a page to compare looks |
| [Penpot screens](.claude/skills/vibe-design/penpot.md) | After the design is agreed, the AI can draw your screens for you to approve |
| [Your documents](docs/README.md) | Everything about your project, in `docs/`: design, audits, tests, progress and the AI's log |
| [Free APIs and hosting](.claude/skills/vibe-pick/free-resources.md) | Where to find free APIs and free tiers, and what to check first |
| [Micro-interactions](.claude/skills/vibe-polish/micro-interactions.md) | Ready sources and skills for copy-to-tick, press and hover effects |
| [Tools for this project](.claude/skills/vibe-pick/project-tools.md) | Finds skills and MCP servers that fit your project and installs them there only, after a yes |
| [Lean mode](.claude/skills/vibe-lean/SKILL.md) | Short forms of caveman and ponytail are always on; `/vibe-lean` for reviews, audits and more, plus an [optional install of caveman's full program](.claude/skills/vibe-lean/caveman-full.md) |
| [Fewer tokens](rules/tokens.md) | Read only what is needed, short updates, fresh sessions between stages |
| [Run on](rules/run.md) | One yes runs the steps; it stops for screen review, installs and risky actions |
| [Documents rule](rules/docs.md) | Every AI tool reads them before a task and updates them after |
| [Color lock](.claude/skills/vibe-design/color-lock.md) | Once agreed, colors can't be changed by accident |
| [Design rules](.claude/skills/vibe-design/design-rules/README.md) | Checks borrowed from Unslop, Hallmark and Meng To |
| [Good CLAUDE.md](.claude/skills/vibe-docs/claude-md-guide.md) | What to put in your AI's instruction file, and what it costs |
| [Search](.claude/skills/vibe-pick/search.md) | How the AI finds and checks things the kit doesn't list |
| [Interface rules](.claude/skills/vibe-polish/ui-rules.md) | Which toast, loader, tooltip and words to use |
| [Pieces and repos](.claude/skills/vibe-polish/patterns.md) | Libraries for each, plus a [preview page](.claude/skills/vibe-polish/assets/preview.html) to download and open |
| [Icons](.claude/skills/vibe-design/icons.md) | Where to fetch real icons |
| [Current code](.claude/skills/vibe-test/modern-code.md) | Catch old-style code, with Google's Modern Web Guidance |
| [Choosing a stack](.claude/skills/vibe-stack/repos.md) | What each tool is good and weak at |
| [Design collections](.claude/skills/vibe-design/collections.md) | 134 brand and 67 style `DESIGN.md` files |
| [DESIGN.md structure](.claude/skills/vibe-design/structure.md) | Google's format, a blank template and [Google's examples](.claude/skills/vibe-design/google-examples/README.md) |
| [Colors](.claude/skills/vibe-design/palettes.md) | Google's color references, [373 schemes](.claude/skills/vibe-design/color-collection.md), repos, skills, do and don't |
| [Fonts](.claude/skills/vibe-design/typography.md) | Google's type references, [font collection](.claude/skills/vibe-design/font-collection.md), repos, skills, do and don't |
| [Design skills](.claude/skills/vibe-design/design-skills.md) | Skills to install, with warnings |
| [Checklist repos](.claude/skills/vibe-design/checklists.md) | Do and don't lists for design, code and safety |
| [Starters](.claude/skills/vibe-design/designs/) | A few offline design files |
| [Demo](.claude/skills/vibe-design/assets/demo.html) | Download and open in a browser to compare looks |
| [How to work](rules/work.md) | When to ask, building the smallest thing, testing |
| [Rules](rules/) | Work, short talk, documents, safety, web, design, animation |
| [Prompts](prompts/README.md) | Ready messages to copy |
| [MCP](mcp/README.md) | Extra connections, all off by default |
| [Example](example/README.md) | Filled-in notes |

`CLAUDE.md` loads the rules automatically. `AGENTS.md` tells other tools to read them.

> Skills and rules are instructions your AI will follow. Read them before you use them.

Learn the why in the [Vibe Coding Handbook](https://github.com/dtvanshulll/vibe-coding-handbook).

## Credits

`/vibe-prompt`, `/vibe-plan`, `/vibe-build`, `/vibe-test`, `/vibe-build-all`, `/vibe-review`, `/vibe-branch`, `/vibe-write-skill` and `/vibe-diagnose` include 14 skills from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent (MIT), text unchanged. The one left out, `using-superpowers`, makes skills start by themselves. The license sits beside each copy.

## License

[MIT](LICENSE)
