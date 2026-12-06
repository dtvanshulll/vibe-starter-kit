---
name: vibe-design
description: Suggests colors, fonts, components and motion for the project, offers a demo page, writes docs/design/DESIGN.md after the person picks, then offers to draw the screens in Penpot.
disable-model-invocation: true
---

# Choose the look

1. Read the documents in `docs/` to learn who uses it and where. Don't ask which apps or websites they like, and don't ask what the documents already answer: work out layout and feel from the app's main tasks.
2. Suggest **three** design files from [collections.md](collections.md) (by brand or by style) that fit, and say why. Link each so the person can look. For something with no network or no preference, offer the starters in `designs/` or the demo `assets/demo.html`.
3. Every `docs/design/DESIGN.md` follows Google's format in [structure.md](structure.md). Use [Google's examples](google-examples/README.md) as the reference for how detailed to be. For a custom look, start from [DESIGN.template.md](DESIGN.template.md). If a picked file uses another structure, convert it.
4. Colors: for each new project, follow [artistic-palettes](artistic-palettes/guide.md): it searches real artists' palettes by mood, shows them applied in light and dark, checks contrast and builds the full set. Read [color-taste.md](color-taste.md) and [ready palettes](palettes-ready.md) ([gallery](assets/palette-gallery.html) to show them); more in [palettes.md](palettes.md) and [color-collection.md](color-collection.md). Fonts: follow [font-choosing.md](font-choosing.md), with [typography.md](typography.md) and [font-collection.md](font-collection.md) for more. Offer three choices of each, not one, and recheck contrast. Components: the [component libraries guide](https://github.com/dtvanshulll/vibe-coding-handbook/blob/main/resources/guides/component-libraries.md).
5. If a dedicated skill would help, suggest one from [design-skills.md](design-skills.md) and wait for a yes.
6. Colors alone are not a design: set **text, buttons, fonts, icons, background and movement** with [type-buttons-motion.md](type-buttons-motion.md): your picks, shown together, one question. Then write `docs/design/screens.md` with [screens-plan.md](screens-plan.md) (layout for phone and laptop, a strong first-screen idea, rhythm, pictures, movement) and show it in the same question.
7. On a choice, save it as `docs/design/DESIGN.md`. Remove brand names, logos and paid fonts, adjust it to this project, and recheck contrast.
8. Run `design-lock.mjs complete` and fix what is missing (list every part this site doesn't have under `omitted:` in one go; components are mappings such as `button-primary: {backgroundColor: ..., textColor: ..., rounded: ...}`, not sentences: copy the shape from [DESIGN.template.md](DESIGN.template.md)), then offer to check it with the command in [structure.md](structure.md), and review screens against [checklists.md](checklists.md).

If there is already a brand or a `docs/design/DESIGN.md`, keep it and only point out problems.

**Gate:** `docs/design/DESIGN.md` exists, nothing is reported missing, `docs/design/screens.md` exists, and the person agreed with the colors, fonts, icons, background, text, buttons, movement and screens. Fonts, icons and background are asked in **every** project, even when colors or a look file were supplied.

Icons: [icons.md](icons.md), "Choose for each project": ask which style and how to fetch, then record them.

## What stands out
Plan with [visual hierarchy](../vibe-polish/visual-hierarchy.md): a specific reference rather than adjectives, a job for every color, clear text levels.
Before drawing screens, rank the main journeys and set spacing with [space and focus](../vibe-polish/space-and-focus.md).

## See the screens first
For a project with screens, once the colors are locked, offer to preview the screens before building. Options, from the lightest: **CodePen** (its connector builds a real HTML preview you can open; free tier limits not verified, see [previews.md](previews.md)), **Penpot** ([penpot.md](penpot.md), a drawing board), or no tool, where `docs/design/screens.md` and the demo page are the preview. Say what each needs, let the person pick. A no is fine.

## Rules to design by
[Design rules](design-rules/README.md) (generic-design signs, strict checks, type rules). Read the one the job needs.

## Lock the colors
When the person approves `docs/design/DESIGN.md`, follow [color-lock.md](color-lock.md) and lock them. After that, add freely but never change a color: say what you would change and why.

## Make the choices really different
- Any two of the three must differ in **layout, heading font, corner shape, background and accent color**. Compare 1 with 2, 2 with 3 and 1 with 3
- Vary spacing and density too: for example one dense, one roomy
- When they name an app or site they like, look for it in [collections.md](collections.md) first. If it isn't there, say so
- Start the preview from [font-picker.html](assets/font-picker.html), which switches font, color, shape and layout
- Open or picture your preview and check it before asking them to choose, if you can
- Nothing fits what they want? Search as in [search.md](../vibe-pick/search.md)

## Always
- Follow the shared rules in `rules/` (plain words, ask before installing, deleting, publishing, sharing or spending, no secrets in chat, never claim untested things work). When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
- Follow `rules/design.md` and `rules/animation.md` if the project has them.
- When done, suggest `/vibe-pick` and wait.
