# Tools for this project

Every project gets **its own** skills and MCP servers (tools the AI can call), picked for what it actually does.

## When
Once the goal, requirements and stack are agreed. Look again only if they change much.

## Where to search
| For | Source |
|---|---|
| Skills | `npx skills find <words>` · [known skills](../vibe-find-skill/known-skills.md) · [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) · [awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) |
| MCP servers | [official registry](https://registry.modelcontextprotocol.io) · [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) · [remote ones](https://github.com/punkpeye/awesome-remote-mcp-servers) |
| Screens | [awesome-shadcn-ui](https://github.com/birobirobiro/awesome-shadcn-ui) (React) · [awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design) (design files) |

Search these for the project's needs; don't load whole lists. A listing is not a recommendation.

## Suggest
At most **five**, only where they clearly help. None is a fine answer.

| Tool | Why for this project | What it can reach | Cost, key needed | License, last change |
|---|---|---|---|---|

Before listing one: read its instructions and scripts, check who made it and that it is maintained.

## After one yes, install into this project only
```bash
npx skills add owner/repo --skill name -a claude-code     # no -g: stays in this project
claude mcp add --scope project name -- npx -y package@version
```
On Windows put `cmd /c` before `npx` in the second. Change `-a` for another AI tool. Restart the AI and approve new servers.

Record each in `docs/stack.md` under "Project tools": name, version, why, how to remove. Skills run with the AI's full permissions and may start by themselves.

*On 2026-12-05 a project-only skill install was tried in an empty folder; the lists were confirmed on GitHub.*
