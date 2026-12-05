# How to suggest fonts

Don't offer the same safe font every time. Work it out:

1. **Ask or read:** how it should feel (two words), what fills the screen (numbers, long reading, short labels), which languages, and whether it must work offline.
2. **Search wide:** the [74 pairings](fonts/pairings.md) by mood or use, then the full list of 1,976 families below for anything special, such as a script (search "devanagari") or a handwriting style.
3. **Pick three that are far apart**, for example one serif, one rounded, one sharp. Not three similar sans fonts, and not the same three as last time.
4. **Show them** in [font-picker.html](assets/font-picker.html): copy it to `docs/`, replace `SAMPLE` with this project's real words and `LOOKS` with your three, each with its own layout, shape and colors. The page warns when two looks are too alike.
5. **Check** in that page: `1 l I` and `0 O` look different, numbers line up, the currency sign and other languages show in the chosen font.
6. **Set sizes and line heights** for every text role in `docs/design/DESIGN.md`, following [type sizes](type-sizes.md).
7. **In the real app**, keep the font files with the app (from Fontsource, version pinned, after a yes) so it works offline and under strict security headers.

Want to see more? Offer three new ones, as often as they like.

## Every family

| Kind | Count |
|---|---|
| [sans-serif](fonts/all-sans-serif.md) | 732 |
| [serif](fonts/all-serif.md) | 354 |
| [display](fonts/all-display.md) | 478 |
| [handwriting](fonts/all-handwriting.md) | 360 |
| [monospace](fonts/all-monospace.md) | 52 |

*Taken from published lists. The pairings are suggestions, not test results.*
