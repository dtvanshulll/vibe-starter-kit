---
version: alpha
name: Project name
description: One sentence about the look
colors:
  primary: "#1F5FBF"
  primary-hover: "#1A4F9F"
  primary-pressed: "#154080"
  primary-soft: "#E6EEFA"
  on-primary: "#FFFFFF"
  background: "#F7F8F9"
  surface: "#FFFFFF"
  text: "#16191D"
  text-quiet: "#4D5661"
  line: "#D9DDE2"
  field-line: "#6B7480"
  danger: "#B3261E"
  success: "#1B6B3A"
  warning: "#7A5200"
  disabled: "#E3E6EA"
  on-disabled: "#4D5661"
typography:
  display:
    fontFamily: IBM Plex Sans
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline:
    fontFamily: IBM Plex Sans
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: IBM Plex Sans
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.3
  subtitle:
    fontFamily: IBM Plex Sans
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.25
  caption:
    fontFamily: IBM Plex Sans
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.4
  number:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum"'
rounded:
  control: 8px
  card: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: 24px
  card-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-quiet}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
  button-primary-focus:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.disabled}"
    textColor: "{colors.on-disabled}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 16px
  button-secondary-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: 44px
    padding: 12px
  input-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
  toast:
    backgroundColor: "{colors.text}"
    textColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: 16px
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    height: 44px
  button-ghost-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
  list-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    padding: 12px
  list-item-hover:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
  chip-success:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.success}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px
  chip-warning:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    rounded: "{rounded.full}"
  chip-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    rounded: "{rounded.full}"
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    size: 20px
  checkbox:
    backgroundColor: "{colors.surface}"
    size: 20px
  field-edge:
    backgroundColor: "{colors.field-line}"
    height: 1px
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
  tooltip:
    backgroundColor: "{colors.text}"
    textColor: "{colors.surface}"
    typography: "{typography.caption}"
    rounded: "{rounded.control}"
    padding: 8px
  skeleton:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.control}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: 24px
  banner:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
    padding: 12px
---

## Overview
Who uses this and where. Then one **specific** reference, a real object, place or tradition rather than adjectives, and what that thing would never do. Say the main journey and what must stand out.

## Colors
What each color is for. `primary` marks the main action and the current place, nothing else. `line` divides; `field-line` outlines inputs.

## Typography
| Role | Used for |
|---|---|
| `display` | The one number or heading that matters most |
| `headline` | Page title |
| `title` | Section title |
| `subtitle` | Card or group title |
| `body` | Normal text. Never smaller than 16px for reading |
| `body-small` | Secondary details |
| `label` | Buttons, field labels, table headers |
| `caption` | Hints and dates |
| `number` | Amounts: equal-width digits, aligned right |

Lines of reading text stay between 45 and 75 characters. Headings shrink one step on narrow screens.

## Layout
Spacing steps, page width, grid, and how screens change on phones. Anything you tap is at least 44px.

## Elevation & Depth
How things sit above each other: borders, surface steps or soft shadows, and which things get which.

## Shapes
`control` for buttons and inputs, `card` for panels, `full` for status chips only.

## Motion & Micro-interaction
| Moment | Token | What moves |
|---|---|---|
| Hover, press | `state-change` | Color; pressing moves down 1px |
| Dialog, toast, menu appears | `surface-enter` | Fades in and moves 8px |
| It leaves | `surface-exit` | Fades out |

Rows and tables don't animate. Nothing loops except a loading indicator. With reduced motion, changes are instant.

## Voice & Content Strategy
- Tone: three words
- Capitals: sentence case everywhere
- Words: the app's names for its things, and words to avoid
- Buttons: a verb and the result, such as "Record payment"
- Empty, loading and error: what each says, and the next step an error offers
- Numbers and dates: how they are written

## Components
- **Buttons:** primary (one per screen), secondary, danger. One height. Focus is a 2px `primary` outline, 2px away. Disabled and loading keep their width; loading shows a spinner beside the words
- **Inputs:** label above, hint below, error below in `danger` with words. Focus changes the edge to `primary`
- **Status chips:** a word plus an icon, never color alone
- **Lists and tables:** rows highlight on hover and focus
- **Checkboxes and radios:** at least 20px, the whole label clickable
- **Dialog:** only for things that can't be undone; names the thing; Escape closes
- **Banner:** a problem affecting the whole page, such as being offline
- **Toast:** bottom corner, 4 seconds, with Undo when something can be undone. Errors stay until closed
- **Loading:** a skeleton for content that takes more than half a second
- **Tooltip:** only for extra detail, never for needed information
- **Empty list:** what belongs here, and one button
- **Icons:** one set, one size and line weight

## Background and icons
The chosen background (surfaces down the page, gradient stops, pattern, ambient movement and its timing) and the icon set (name, size, stroke), as agreed with the person.

## Do's and Don'ts
- Do keep one main action per screen
- Do label every input
- Don't add colors that aren't listed
- Don't use sizes that aren't listed
- Don't use color as the only way to show an error
