# MCP servers

An **MCP server** lets your AI use something outside the chat. None is switched on by default.

To switch one on, copy `.mcp.json.example` to `.mcp.json`, keep only what you want, restart your AI tool and approve it. This file format is Claude Code's; other tools have their own settings.

| Server | Gives your AI | Use when | Careful |
|---|---|---|---|
| [Penpot](https://help.penpot.app/mcp/) | Your open design file | [Seeing screens before building](../.claude/skills/vibe-design/penpot.md) | It can change and delete things in that file |
| [better-icons](https://github.com/better-auth/better-icons) | Search and fetch icons | Many screens need icons | Downloads and runs a package |
| [shadcn](https://ui.shadcn.com/docs/mcp) | Search and add ready components | React, Vue or Svelte projects using it | Downloads and runs a package |
| [Playwright](https://github.com/microsoft/playwright-mcp) | A web browser | Testing screens | It can click anything on sites you let it open |
| [Context7](https://github.com/upstash/context7) | Current library documentation | Setup commands look outdated | Sends your lookups to an online service |
| [GitHub](https://github.com/github/github-mcp-server) | Your repositories and issues | Managing the project | Give the narrowest access token possible |
| [Supabase](https://github.com/supabase-community/supabase-mcp) | Your database | Building with Supabase | Never point it at real user data |

More: [official registry](https://registry.modelcontextprotocol.io) and [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers).
