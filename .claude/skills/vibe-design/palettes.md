# Colors

## Google's references

| Read | For |
|---|---|
| [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) | How to write colors into your design file |
| [Material color overview](https://m3.material.io/styles/color/system/overview) | How Google builds a color system |
| [Material color roles](https://m3.material.io/styles/color/roles) | What each color's job is |
| [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) | Make a full theme from a starting color |
| [web.dev color](https://web.dev/learn/css/color) and [contrast](https://web.dev/articles/color-and-contrast-accessibility) | Color on the web, readably |

## How to write it in docs/design/DESIGN.md

```yaml
colors:
  primary: "#1F5FBF"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#16191D"
  outline: "#4D5661"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

Name colors by job, not by shade. `on-primary` means "text that sits on primary".

## Collections

- [Color collection](color-collection.md): 373 light and dark schemes with contrast shown
- [Design file collections](collections.md): colors of well-known sites and styles
- [Google's examples](google-examples/README.md): complete color systems

## Repos

| Repo | What you get | License |
|---|---|---|
| [tinted-theming/schemes](https://github.com/tinted-theming/schemes) | 373 sixteen-color schemes and 254 twenty-four-color ones, as text files | MIT |
| [mbadolato/iTerm2-Color-Schemes](https://github.com/mbadolato/iTerm2-Color-Schemes) | Over a thousand terminal schemes; good dark themes | check license |
| [mattdesl/dictionary-of-colour-combinations](https://github.com/mattdesl/dictionary-of-colour-combinations) | 348 combinations from Sanzo Wada's color book | MIT |
| [Experience-Monks/nice-color-palettes](https://github.com/Experience-Monks/nice-color-palettes) | Popular five-color sets as JSON, up to 1000 | MIT |
| [radix-ui/colors](https://github.com/radix-ui/colors) | Full scales made for interfaces, light and dark | MIT |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | The Tailwind color scales | MIT |
| [yeun/open-color](https://github.com/yeun/open-color) | Simple ready scales | MIT |
| [catppuccin/palette](https://github.com/catppuccin/palette) | Soft themes, four flavors | MIT |
| [dracula/dracula-theme](https://github.com/dracula/dracula-theme) | Well-known dark theme | MIT |
| [nordtheme/nord](https://github.com/nordtheme/nord) | Cool bluish theme (not updated lately) | MIT |
| [meodai/color-names](https://github.com/meodai/color-names) | Thousands of color names | MIT |

## Tools that make or test palettes

| Tool | Does |
|---|---|
| [adobe/leonardo](https://github.com/adobe/leonardo) | Builds colors to a chosen contrast |
| [material-foundation/material-color-utilities](https://github.com/material-foundation/material-color-utilities) | Builds a theme from one color |
| [evilmartians/oklch-picker](https://github.com/evilmartians/oklch-picker) | Picks colors in OKLCH |
| [jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn) | Visual theme editor for shadcn/ui ([site](https://tweakcn.com)) |

## Websites

[Realtime Colors](https://www.realtimecolors.com) · [Happy Hues](https://www.happyhues.co) · [Color Hunt](https://colorhunt.co) · [Huemint](https://huemint.com) · [UI Colors](https://uicolors.app) · [Radix Colors](https://www.radix-ui.com/colors) · [shadcn themes](https://ui.shadcn.com/create)

## Skills

| Skill | Good for | Install |
|---|---|---|
| [color-palette](https://github.com/jezweb/claude-skills) | A full palette from one brand color | `npx skills add jezweb/claude-skills --skill color-palette` |
| [color-system](https://github.com/Owl-Listener/designer-skills) | Planning color roles | `npx skills add Owl-Listener/designer-skills --skill color-system` |
| [color-expert](https://github.com/meodai/skill.color-expert) | Deep color knowledge: theory, spaces, mixing. Large; check source rights | read its README |
| [better-colors](https://github.com/jakubkrehel/skills) | Checking and fixing color use | `npx skills add jakubkrehel/skills --skill better-colors` |

Ask before installing, and read the `SKILL.md` first.

## Do and don't

| Do | Don't |
|---|---|
| Pick background, text, quiet text and one main color first | Start with eight accents |
| Check contrast: 4.5 to 1 for normal text | Judge it on your own bright screen |
| Use the main color for the main action | Paint everything with it |
| Design dark mode separately if you offer it | Just flip the colors |
| Add icons or words next to status colors | Use color alone to show meaning |
| Check every pair after borrowing a theme | Paste a code editor theme onto an app |

*Repos checked on 2026-12-05. Counts are file counts on that day.*
