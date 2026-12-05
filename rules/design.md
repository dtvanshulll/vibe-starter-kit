# Looks

- Follow `docs/design/DESIGN.md`. If it is missing, suggest `/vibe-design`.
- Use only the colors and sizes named there.
- One accent color, used rarely.
- Normal text has at least 4.5:1 contrast.
- Spacing from one scale, usually 8, 16, 24 (4 for tiny gaps). Closer inside a group than between groups.
- Text levels must be distinct at a glance: [visual hierarchy](../.claude/skills/vibe-polish/visual-hierarchy.md).
- What people do most stands out most: [space and focus](../.claude/skills/vibe-polish/space-and-focus.md).
- No emoji used as icons; use one icon set.
- No purple-to-blue gradients, random glows or fake numbers and reviews.

## Layout (general guidance)
Not every site needs all of this. Use what suits [this kind of site](../.claude/skills/vibe-polish/slop-checks.md).

Decide layout, hidden options, controls and button icons yourself; don't ask the person each time.
Don't put everything on show: what is used constantly stays open, the rest goes in dropdowns, menus or sections that open. Fixed sets of values become filters.
Related details share a column. Extra row actions go in a three-dot menu. Pick the control that fits the number of choices. Add icons where they help. Details: [screen patterns](../.claude/skills/vibe-polish/screen-patterns.md), to read before any screen.

## Read more

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Material Design](https://m3.material.io)
- [GOV.UK Design System](https://design-system.service.gov.uk)
- [DESIGN.md format](https://github.com/google-labs-code/design.md)

## One place for shared values
- Colors, text sizes, spacing, corner shapes and shadows are named variables in **one** theme file. Screens use the names, never raw values
- Buttons and inputs come in a few named sizes, defined once. No one-off heights
- A piece used twice (button, card, status label, empty state) becomes one shared component
- Once `docs/design/design-lock.json` exists, colors don't change. Say what you would change and why
