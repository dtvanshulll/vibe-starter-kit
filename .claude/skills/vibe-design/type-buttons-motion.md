# Agree the text, buttons and movement

Colors are only part of a look. After colors are picked, **choose all three yourself** to suit the people and the app, show text and buttons together on [parts.html](assets/parts.html) or one Penpot board, say why in a line each, and ask once: "Keep these, or change any?" Movement and micro-interactions you decide and apply ([animation rules](../../../rules/animation.md)); just say what you chose.

## 1. Text
| Choice | Body | Page title | Fits |
|---|---|---|---|
| Compact | 15px | 24px | Lists and tables used all day |
| Comfortable | 16px | 28px | Most apps |
| Large | 18px | 32px | Older eyes, phones in sunlight, few things per screen |

Then fonts, as in [font-choosing.md](font-choosing.md). Sizes and line heights: [type-sizes.md](type-sizes.md).

## 2. Buttons and fields
| Choice | Height | Corners | Main button |
|---|---|---|---|
| Crisp | 40px | 6px | Filled |
| Soft | 44px | 12px | Filled |
| Round | 48px | fully rounded | Filled, with a tinted second button |

Show normal, hover, pressed, focus, disabled and loading, plus a field with an error. On touch screens use at least 44px.

## 3. Movement
| Choice | Press | Appear | Feel |
|---|---|---|---|
| Still | 80ms | 120ms, fade only | Work tools |
| Smooth | 120ms | 220ms, fade and 8px | Most apps |
| Lively | 150ms | 300ms, slight overshoot | Playful apps, used rarely |

Skeletons, tooltips, toasts, empty screens and button states need **no question**: add them where the screen calls for them ([the list](../../../rules/web.md)). Only how they look and move is chosen. Show them: [which one to use](../vibe-polish/ui-rules.md).

## 4. Fonts (always shown, never skipped)
Run [font-choosing.md](font-choosing.md): **three pairings that are far apart in character** (for example a serif display, a rounded grotesk, a sharp condensed face), each with a display font, a body font and, where numbers or times matter, a mono. Show them with this project's real words. Inter, Roboto, Arial or the system font as the **only** font is not a choice; use one only as a body font next to a display font with character, and only if the person picks it. A pairing taken from a previous project is not allowed. Say the **text hierarchy** in `DESIGN.md`: display, headline, title, label, body, caption, each with size, weight and where it is used.

## 5. Icons (always chosen, then used)
Follow "Choose for each project" in [icons.md](icons.md): one set, fetched not drawn. A site with a feature list, contact details, prices or steps uses icons there; text-only lists are a failure of the review. Record the set in a "Background and icons" section of the text part of `DESIGN.md`.

## 6. Background and atmosphere (always chosen)
A flat single colour page reads as dead. Pick one and write it in the same "Background and icons" section of `DESIGN.md` with exact values (gradient stops, pattern size, timing):

| Choice | What it is |
|---|---|
| **Layered** | Two or three surfaces that alternate down the page (tint, white, dark band), a soft gradient in the first screen, a faint grain or dot pattern |
| **Shapes** | Large soft blobs, rings or diagonal cuts behind the first screen and between sections, partly off the edge |
| **Dark and lit** | Dark base with one or two glows or lines of the accent colour, light cards on top |

Build it with [backgrounds.md](backgrounds.md) (plain CSS first, then ready animated ones). Whatever is picked, the background has a slow ambient movement (drift, shimmer, or a glow that follows the pointer) that stops under reduced motion. Locked colors stay; tints and gradients are made from them.

## 7. Color roles
Write which color does which job: primary action, secondary action, text, quiet text, surfaces, lines, success, warning, danger, each button state (hover, pressed, focus, disabled). One accent does the action jobs only.

## Then write it all down
Use every part of [DESIGN.template.md](DESIGN.template.md), which follows [Google's format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md), and run both checks:

```bash
node .claude/skills/vibe-design/design-lock.mjs complete
npx -p @google/design.md@0.4.0 designmd lint docs/design/DESIGN.md
```

The first lists what is missing. Google's tool checks references and contrast, but **passes files with no button states or movement at all**, so don't rely on it alone. Fix, then [lock the colors](color-lock.md).
