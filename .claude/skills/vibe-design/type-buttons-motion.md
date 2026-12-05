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

## Then write it all down
Use every part of [DESIGN.template.md](DESIGN.template.md), which follows [Google's format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md), and run both checks:

```bash
node .claude/skills/vibe-design/design-lock.mjs complete
npx -p @google/design.md@0.4.0 designmd lint docs/design/DESIGN.md
```

The first lists what is missing. Google's tool checks references and contrast, but **passes files with no button states or movement at all**, so don't rely on it alone. Fix, then [lock the colors](color-lock.md).
