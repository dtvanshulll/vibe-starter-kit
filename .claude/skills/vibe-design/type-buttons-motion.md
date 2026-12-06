# Agree the text, buttons and movement

Colors are only part of a look. After colors are picked, **choose all three yourself** to suit the people and the app, show text and buttons together on [parts.html](assets/parts.html) or one Penpot board, say why in a line each, and ask once: "Keep these, or change any?" Movement and micro-interactions you decide and apply ([animation rules](../../../rules/animation.md)); just say what you chose.

## 1 to 3. Text sizes, buttons and movement: take them from a source
Do not invent option rows. Take the values from, in this order:
1. The design file the person picked from [collections.md](collections.md): its type scale, button shapes and states, and motion
2. The component library's own defaults when the stack uses one (shadcn and its registries ship sized, stated buttons and fields)
3. [type-sizes.md](type-sizes.md) for sizes and line heights, and the effect catalogs in [movement rules](../../../rules/animation.md) for motion

Show the result on [parts.html](assets/parts.html) (text, buttons in every state, a field with an error), say why in a line each, and ask once: "Keep these, or change any?" Touch screens: buttons at least 44px. Skeletons, tooltips, toasts and empty screens need no question ([the list](../../../rules/web.md)).

## 4. Fonts (always shown, never skipped)
Run [font-choosing.md](font-choosing.md): **three pairings that are far apart in character** (for example a serif display, a rounded grotesk, a sharp condensed face), each with a display font, a body font and, where numbers or times matter, a mono. Show them with this project's real words. Inter, Roboto, Arial or the system font as the **only** font is not a choice; use one only as a body font next to a display font with character, and only if the person picks it. Do not offer a pairing that appears twice in your three. Say the **text hierarchy** in `DESIGN.md`: display, headline, title, label, body, caption, each with size, weight and where it is used.

### Type for impact
Size and style do the work, not only color. In `DESIGN.md` and the screens, use:
- **Big against small:** the main headline several times larger than the body, and small quiet labels beside it. Two sizes close together look like a mistake
- **One accent word per headline** in italic or the accent color, or with an underline or a drawn line under it, chosen once and reused the same way everywhere
- **Weight contrast:** heavy display next to light body; load the italic and the weights the design uses
- Numbers large (prices, counts, times), their units small
- Line length 45 to 75 characters; headlines tight, body relaxed
Use the one chosen display font, with its italic, before adding another font.

## 5. Icons (always chosen, then used)
Follow "Choose for each project" in [icons.md](icons.md): one set, fetched not drawn. A site with a feature list, contact details, prices or steps uses icons there, **and every main call-to-action button has an icon beside its words** ([icons.md](icons.md)); text-only lists are a failure of the review. Record the set in a "Background and icons" section of the text part of `DESIGN.md`.

## 6. Background and atmosphere (always chosen)
A flat single colour page reads as dead. Pick one and write it in the same "Background and icons" section of `DESIGN.md` with exact values (gradient stops, pattern size, timing):

Choose the direction by looking at what the catalogs offer for this mood (layered surfaces, shapes, dark with glow, patterns): run the searches in [backgrounds.md](backgrounds.md) and show two or three real candidates, not descriptions.

Build it with [backgrounds.md](backgrounds.md) (catalog search first, plain CSS only if nothing fits). Whatever is picked, the background has a slow ambient movement (drift, shimmer, or a glow that follows the pointer) that stops under reduced motion. Locked colors stay; tints and gradients are made from them.

## 7. Color roles
Write which color does which job: primary action, secondary action, text, quiet text, surfaces, lines, success, warning, danger, each button state (hover, pressed, focus, disabled). One accent does the action jobs only.

## Then write it all down
Use every part of [DESIGN.template.md](DESIGN.template.md), which follows [Google's format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md), and run both checks:

```bash
node .claude/skills/vibe-design/design-lock.mjs complete
npx -p @google/design.md@0.4.0 designmd lint docs/design/DESIGN.md
```

The first lists what is missing. Google's tool checks references and contrast, but **passes files with no button states or movement at all**, so don't rely on it alone. Fix, then [lock the colors](color-lock.md).
