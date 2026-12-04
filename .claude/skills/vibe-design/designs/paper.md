---
name: Paper and red pen
colors:
  background: "#F2EEE4"
  surface: "#FFFDF8"
  text: "#1D1B17"
  text-quiet: "#57524A"
  accent: "#A82F1B"
  on-accent: "#FFFFFF"
typography:
  heading:
    fontFamily: Source Serif 4
    fontSize: 2rem
  body:
    fontFamily: Source Sans 3
    fontSize: 1rem
  small:
    fontFamily: Source Sans 3
    fontSize: 0.875rem
rounded:
  control: 4px
  card: 8px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
---

# Paper and red pen

For notes, writing, docs.

## Colors
Use the accent only for the main button, links and the current selection. Contrast: text 14.8:1, quiet text 6.7:1, button 6.8:1. Add error and success colors only after checking their contrast.

## Typography
Source Serif 4 for headings, Source Sans 3 for everything else (both on Google Fonts). Two weights: regular and semibold. Keep lines of reading text under about 75 characters.

## Layout
Use the spacing steps above. One main action per screen. Use cards only where they group something.

## Components
Buttons and inputs share one corner size and height. Every input has a visible label. Focus is clearly outlined in the accent color.

## States
Design loading, empty, error and success for every screen that fetches or saves.

## Motion
150 to 250 milliseconds, ease-out, only to explain a change. Respect reduced motion.

## Don't
No extra colors, gradients, glows or emoji icons.
