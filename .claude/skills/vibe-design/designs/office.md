---
name: Plain office
colors:
  background: "#F7F8F9"
  surface: "#FFFFFF"
  text: "#16191D"
  text-quiet: "#4D5661"
  primary: "#1F5FBF"
  on-primary: "#FFFFFF"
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
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-quiet}"
    rounded: "{rounded.card}"
    padding: 24px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: 12px
---

## Overview
Plain office: for business tools, dashboards.

## Colors
Use the primary color only for the main button, links and the current selection. Contrast: text 16.6:1, quiet text 7.0:1, button 6.1:1. Add error and success colors only after checking their contrast.

## Typography
IBM Plex Sans for headings, IBM Plex Sans for everything else (both on Google Fonts). Two weights: regular and semibold. Keep lines of reading text under about 75 characters.

## Layout
Use the spacing steps above. One main action per screen. Use cards only where they group something.

## Motion & Micro-interaction
150 to 250 milliseconds, ease-out, only to explain a change. Respect reduced motion.

## Components
Buttons and inputs share one corner size and height. Every input has a visible label. Focus is clearly outlined in the primary color. Design loading, empty, error and success for every screen that fetches or saves.

## Do's and Don'ts
- Do keep to the listed colors
- Don't add gradients, glows or emoji icons
