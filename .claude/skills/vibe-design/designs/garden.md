---
name: Garden
colors:
  background: "#F4F7F2"
  surface: "#FFFFFF"
  text: "#18211B"
  text-quiet: "#4A5A4F"
  accent: "#1F6B43"
  on-accent: "#FFFFFF"
typography:
  heading:
    fontFamily: Nunito
    fontSize: 2rem
  body:
    fontFamily: Nunito Sans
    fontSize: 1rem
  small:
    fontFamily: Nunito Sans
    fontSize: 0.875rem
rounded:
  control: 12px
  card: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
---

# Garden

For health, food, learning.

## Colors
Use the accent only for the main button, links and the current selection. Contrast: text 15.3:1, quiet text 6.8:1, button 6.5:1. Add error and success colors only after checking their contrast.

## Typography
Nunito for headings, Nunito Sans for everything else (both on Google Fonts). Two weights: regular and semibold. Keep lines of reading text under about 75 characters.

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
