---
version: alpha
name: Project name
description: One sentence about the look
colors:
  primary: "#1F5FBF"
  on-primary: "#FFFFFF"
  background: "#F7F8F9"
  surface: "#FFFFFF"
  text: "#16191D"
  text-quiet: "#4D5661"
typography:
  heading:
    fontFamily: IBM Plex Sans
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 6px
  md: 10px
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
    rounded: "{rounded.md}"
    padding: 24px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 12px
---

## Overview
Who uses this, where, and how it should feel. Two or three sentences.

## Colors
What each color is for. The primary color marks the main action and the current selection, nothing else.

## Typography
Which font for headings and body, and when to use each size.

## Layout
Spacing steps, page width, how screens change on phones.

## Elevation & Depth
How things sit above each other: borders, surface steps or soft shadows.

## Shapes
Corner sizes, and which things get which.

## Motion & Micro-interaction
What moves, how long (for example 150ms, ease-out), and what happens with reduced motion.

## Voice & Content Strategy
How buttons, errors and empty screens talk.

## Components
Buttons, inputs, cards, navigation, and their hover, focus, disabled, loading and error states.

## Do's and Don'ts
- Do keep one main action per screen
- Do label every input
- Don't add colors that aren't listed
- Don't use color as the only way to show an error
