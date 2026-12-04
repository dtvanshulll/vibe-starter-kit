---
name: Night work
colors:
  background: "#141517"
  surface: "#1E2023"
  text: "#ECEDEF"
  text-quiet: "#A6ABB3"
  accent: "#E3B341"
  on-accent: "#141517"
typography:
  heading:
    fontFamily: Space Grotesk
    fontSize: 2rem
  body:
    fontFamily: DM Sans
    fontSize: 1rem
  small:
    fontFamily: DM Sans
    fontSize: 0.875rem
rounded:
  control: 8px
  card: 12px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
---

# Night work

For tools used for hours.

## Colors
Use the accent only for the main button, links and the current selection. Contrast: text 15.6:1, quiet text 7.9:1, button 9.4:1. Add error and success colors only after checking their contrast.

## Typography
Space Grotesk for headings, DM Sans for everything else (both on Google Fonts). Two weights: regular and semibold. Keep lines of reading text under about 75 characters.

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
