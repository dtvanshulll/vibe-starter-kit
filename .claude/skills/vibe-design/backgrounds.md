# Backgrounds that are not flat

Pick from the background choices in [type-buttons-motion.md](type-buttons-motion.md), then **search the catalogs first** (`npx shadcn@4.24.1 search @react-bits -q aurora`, also `@magicui`; see [search first](../vibe-pick/components.md)). Use the plain CSS below only when nothing found fits or the page must stay tiny.

## 1. Plain CSS (no install, best for most pages)
Made from the locked colors, so nothing new to approve.

```css
/* soft glow behind the first screen, tinted with the accent */
.hero { background:
  radial-gradient(60% 50% at 80% 0%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%),
  radial-gradient(40% 40% at 0% 100%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%),
  var(--background); }

/* dot grid */
.dots { background-image: radial-gradient(color-mix(in srgb, var(--text) 14%, transparent) 1px, transparent 1px); background-size: 22px 22px; }

/* slow drift: move a big blurred shape; stop it for reduced motion */
/* the parent needs overflow:hidden so the blob never makes the page scroll sideways */
.blob { position:absolute; pointer-events:none; filter: blur(60px); animation: drift 22s ease-in-out infinite alternate; }
@keyframes drift { to { transform: translate(6%, -4%) scale(1.12); } }
@media (prefers-reduced-motion: reduce) { .blob { animation: none; } }
```

Grain: an inline SVG `feTurbulence` as a data-URL background at 4 to 6% opacity. Alternate section surfaces (tint, white, dark band) so the page has rhythm.

## 2. Ready animated backgrounds (copied into the project, after a yes)
| Source | What it has | Cost and license (checked 2026-12-06) |
|---|---|---|
| [React Bits](https://github.com/DavidHDev/react-bits) (53k stars on GitHub, active) | Aurora, particles, grid, waves, beams and many more; Tailwind versions; installs with the shadcn CLI or jsrepo | Free. License is MIT with Commons Clause: fine inside a website or product, not for reselling the components |
| [Aceternity UI](https://ui.aceternity.com/categories/background) | Aurora background, ripple grid and others | Free plan has 100+ components; paid plan for the rest. Check each is on the free list |
| [Animate UI](https://github.com/imskyleen/animate-ui) (about 5k stars) | Animated components for React, Tailwind and Motion, copied in like shadcn/ui | Repo reports no license in GitHub's data: read it before use |
| [21st.dev](https://21st.dev/community/components/s/background.md) | Community backgrounds | Each author sets their own license: read each |

Rules for any of them:
- Copy one background, not a library. Read the code it adds and check its license and size
- Colors come from `DESIGN.md`; change theirs to match, never the other way round
- It must stop under reduced motion, pause when the tab is hidden, and not make scrolling stutter (check with [web-vitals.md](../vibe-polish/web-vitals.md))
- Text on top must still pass contrast
