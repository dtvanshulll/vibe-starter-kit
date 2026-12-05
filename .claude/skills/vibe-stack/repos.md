# Help choosing a stack

Start with the [stack pages](stacks/README.md). Use these to compare or look further.

| Repo or site | Good for | License |
|---|---|---|
| [nilbuild/developer-roadmap](https://github.com/nilbuild/developer-roadmap) ([roadmap.sh](https://roadmap.sh)) | What each technology is and what to learn | check license |
| [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev) | Services with free tiers | none stated |
| [awesome-selfhosted/awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) | Ready software you could run instead of building | check license |
| [t3-oss/create-t3-app](https://github.com/t3-oss/create-t3-app) | A typed Next.js starting point | MIT |
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | Includes `tech-stack-evaluator`, a comparing skill | MIT |
| [Thoughtworks Radar](https://www.thoughtworks.com/radar) | What experienced teams adopt or avoid | site |

Skill: `npx skills add alirezarezvani/claude-skills --skill tech-stack-evaluator` (ask first; not tested here).

## Which is good at what

| Tool | Good at | Weak at |
|---|---|---|
| Next.js | Web apps with screens and server together | Overkill for one static page |
| Astro | Fast content sites | Highly interactive apps |
| Vite with React | Dashboards and app screens without a built-in server | Needs a separate backend |
| Supabase | Login and database quickly | Rules must be set up carefully |
| FastAPI | Python services and data work | No screens of its own |
| Tauri | Small desktop apps | Needs Rust and system build tools |
| Electron | Desktop apps in JavaScript only | Large downloads |
| Expo | Phone apps from one codebase | Unusual phone features take extra work |
| SQLite | One computer, offline, no database server | Many people writing at once over a network |
| PostgreSQL | Shared data for many people | Needs hosting |

*Repos checked on 2026-12-05.*
