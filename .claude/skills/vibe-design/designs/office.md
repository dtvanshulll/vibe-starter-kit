---
name: Plain office
colors:
  background: "#F7F8F9"
  surface: "#FFFFFF"
  text: "#16191D"
  text-quiet: "#4D5661"
  accent: "#1F5FBF"
  on-accent: "#FFFFFF"
typography:
  heading:
    fontFamily: IBM Plex Sans
    fontSize: 2rem
  body:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
  small:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
rounded:
  control: 6px
  card: 10px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
---

# Plain office

For business tools, dashboards.

## Colors
Use the accent only for the main button, links and the current selection. Contrast: text 16.6:1, quiet text 7.0:1, button 6.1:1. Add error and success colors only after checking their contrast.

## Typography
IBM Plex Sans for headings, IBM Plex Sans for everything else (both on Google Fonts). Two weights: regular and semibold. Keep lines of reading text under about 75 characters.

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
