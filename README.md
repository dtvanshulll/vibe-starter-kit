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

| Command | What it does |
|---|---|
| `/vibe-setup` | Asks about you and your project, suggests what you need |
| `/vibe-start` | Walks the whole chain, asking before each step |
| `/vibe-idea` | Makes the idea clear |
| `/vibe-stack` | Suggests tools for your kind of app |
| `/vibe-docs` | Writes goal, requirements and other notes |
| `/vibe-design` | Suggests colors and fonts, writes `DESIGN.md` |
| `/vibe-plan` | Splits the work into small tasks |
| `/vibe-build` | Builds one task |
| `/vibe-test` | Proves it works |
| `/vibe-audit` | Finds problems without changing code |
| `/vibe-ship` | Puts it online |
| `/vibe-find-skill` | Finds or builds an extra skill |

The `/` names work in Claude Code. Elsewhere, ask by name: "use the vibe-setup skill".

## What's inside

| Part | Contains |
|---|---|
| [Stacks](.claude/skills/vibe-stack/stacks/README.md) | Suggested tools, best repos, folders, do and don't for 12 kinds of app |
| [Designs](.claude/skills/vibe-design/designs/) | Five ready `DESIGN.md` files, plus [font pairs](.claude/skills/vibe-design/typography.md) |
| [Demo](.claude/skills/vibe-design/assets/demo.html) | Download and open in a browser to compare looks |
| [Do and don't](rules/do-and-dont.md) | The short list the AI reads every time |
| [Rules](rules/) | Code, testing, safety, web, design, animation |
| [Prompts](prompts/README.md) | Ready messages to copy |
| [MCP](mcp/README.md) | Extra connections, all off by default |
| [Example](example/README.md) | Filled-in notes |

`CLAUDE.md` loads the rules automatically. `AGENTS.md` tells other tools to read them.

> Skills and rules are instructions your AI will follow. Read them before you use them.

Learn the why in the [Vibe Coding Handbook](https://github.com/dtvanshulll/vibe-coding-handbook).

## License

[MIT](LICENSE)
