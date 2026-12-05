# Does it look machine-made?

**General guidance, not law.** A habit below is a problem when it was reached for without thinking. If the brief asks for it, keep it. `docs/design/DESIGN.md` and the person's choices come first.

## Start from the kind of site
| Kind | Usually fits | Usually doesn't |
|---|---|---|
| Business tool, dashboard | Dense rows, search, filters, row menus, skeletons, toasts | Big hero, decoration, entrance effects |
| Landing or company page | One clear message per section, real pictures, one main button | Tables, filter bars, row menus, icons on every line |
| Shop | Pictures first, filters, price and stock, a short path to buy | Hiding price, effects that slow buying |
| Blog, docs | Readable column, search, contents list | Cards around every paragraph, toasts |
| Portfolio, showpiece | A strong idea, large work, a memorable moment | Looking like an admin screen |
| Phone app | Bottom navigation, large touch areas, sheets | Hover-only hints, wide tables |

## Four questions, before showing
1. **Swap:** put in a default font and a template layout. If nothing feels lost, nothing was decided.
2. **Squint:** blur your eyes. Is the order of importance still clear?
3. **Signature:** point to specific things that belong to this product. "The overall feel" doesn't count.
4. **Names:** read the color and token names. Could they belong to any project?

## Automatic-looking habits
- Same-size cards of icon, heading and text as the whole page
- A giant number with a small label, repeated, standing in for content
- A small label above every heading; 01, 02, 03 where order means nothing
- A pop-up for something that could sit in the page
- Colored bar down one side of a rounded box; colored glow; gradient text
- Bouncy movement; the same entrance on every section
- Emoji or text symbols standing in for icons
- The first font that came to mind; gray text on a colored background

## Details people skip
- Text selection, cursor and focus ring use the palette
- Number columns line up (`tabular-nums`); dates and money use the visitor's format
- Filters, tabs and page number live in the address, so Back and sharing work
- Very long names, empty values and zero don't break the layout
- Zoom stays allowed; paste is never blocked; no `transition: all`

## Check in two passes
1. **Judgment:** look at a picture of the screen and answer the questions above.
2. **Mechanical:** run a checker, or go through the lists by hand.

Report them separately and say what wasn't run.

## Optional checker
[Impeccable](https://github.com/pbakaus/impeccable) can scan files or a running page. It downloads and runs a program, so **ask first**:

```bash
npx -y impeccable@4.13.2 detect path/to/pages
npx -y impeccable@4.13.2 detect http://localhost:3000 --viewport 390x844
```

Tried on 2026-12-05 on two sample files: 10 findings on a deliberately bad page, none on [our example](assets/screen-patterns.html). Scanning a running page was not tried. It has opinions (it flags popular fonts such as Inter): treat findings as suggestions.

## Where these ideas come from
Reworded from [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), [interface-design](https://github.com/Dammyjay93/interface-design) (MIT) and [Vercel's Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT). Earlier borrowings: [Unslop, Hallmark and Meng To](../vibe-design/design-rules/README.md).
