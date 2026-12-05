# Fonts and text

## Google's references

| Read | For |
|---|---|
| [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) | How to write fonts into your design file |
| [Material type overview](https://m3.material.io/styles/typography/overview) | How Google organizes text roles |
| [Material type scale](https://m3.material.io/styles/typography/type-scale-tokens) | Ready sizes for each role |
| [Fonts Knowledge](https://fonts.google.com/knowledge) | Lessons on choosing and pairing |
| [web.dev typography](https://web.dev/learn/design/typography) | Text on real screens |

## How to write it in docs/design/DESIGN.md

```yaml
typography:
  heading:
    fontFamily: IBM Plex Sans
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
```

Name text by its job: display, heading, body, label, code. The `## Typography` section then says when to use each.

## Collections

[Font collection](font-collection.md): pairs taken from complete design files.

Quick pairs:

| Headings | Body | Feels | Good for |
|---|---|---|---|
| Source Serif 4 | Source Sans 3 | Calm, bookish | Writing, docs |
| IBM Plex Sans | IBM Plex Sans (code: IBM Plex Mono) | Exact | Tools, dashboards |
| Nunito | Nunito Sans | Friendly | Learning, health |
| Fraunces | Karla | Warm | Shops, food |
| Space Grotesk | DM Sans | Technical | Developer products |
| Newsreader | Libre Franklin | Editorial | Magazines, blogs |
| System fonts | System fonts | Native, fast | Anything where speed matters |

## Repos

| Repo | What you get | License |
|---|---|---|
| [google/fonts](https://github.com/google/fonts) | The Google Fonts files | per font |
| [fontsource/fontsource](https://github.com/fontsource/fontsource) | Host open fonts yourself with npm | MIT |
| [system-fonts/modern-font-stacks](https://github.com/system-fonts/modern-font-stacks) | Good fonts already on people's devices | CC0 |
| [rsms/inter](https://github.com/rsms/inter) | Interface sans | OFL |
| [IBM/plex](https://github.com/IBM/plex) | Sans, serif and code family | OFL |
| [vercel/geist-font](https://github.com/vercel/geist-font) | Sans and code family | OFL |
| [adobe-fonts/source-sans](https://github.com/adobe-fonts/source-sans) | Interface sans | OFL |
| [adobe-fonts/source-serif](https://github.com/adobe-fonts/source-serif) | Reading serif | OFL |
| [JetBrains/JetBrainsMono](https://github.com/JetBrains/JetBrainsMono) | Code font | OFL |
| [tonsky/FiraCode](https://github.com/tonsky/FiraCode) | Code font with joined symbols | OFL |
| [Jolg42/awesome-typography](https://github.com/Jolg42/awesome-typography) | Big list about type | CC0 |
| [brabadu/awesome-fonts](https://github.com/brabadu/awesome-fonts) | Big list of fonts | none stated |

## Websites

[Type Scale](https://typescale.com) · [Utopia](https://utopia.fyi) (sizes that grow with the screen) · [Modern Font Stacks](https://modernfontstacks.com) · [Fontshare](https://www.fontshare.com) · [Fonts In Use](https://fontsinuse.com)

## Skills

| Skill | Good for | Install |
|---|---|---|
| [better-typography](https://github.com/jakubkrehel/skills) | Setting and reviewing text | `npx skills add jakubkrehel/skills --skill better-typography` |
| [typography-scale](https://github.com/Owl-Listener/designer-skills) | Building a size scale | `npx skills add Owl-Listener/designer-skills --skill typography-scale` |
| [web-typography](https://github.com/wondelai/skills) | Reading comfort on the web | `npx skills add wondelai/skills --skill web-typography` |

Ask before installing, and read the `SKILL.md` first.

## Do and don't

| Do | Don't |
|---|---|
| Two families at most, plus one for code | Collect fonts |
| Body text at least 16px | Tiny grey text |
| Line height about 1.5 for reading, 1.2 for headings | One line height for everything |
| Show importance with size and space | Use five weights |
| Keep lines under about 75 characters | Let text run across a wide screen |
| Load only the weights you use | Load the whole family |
| Check the license | Copy a brand's private font |

*Repos checked on 2026-12-05.*
