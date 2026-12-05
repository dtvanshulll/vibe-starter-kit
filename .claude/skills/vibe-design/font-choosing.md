# How to suggest fonts

Don't offer the same safe font every time. Work it out:

1. **Ask or read:** how it should feel (two words), what fills the screen (numbers, long reading, short labels), which languages, and whether it must work offline.
2. **Pick three from different groups** below, never three from one group.
3. **Show them** in [font-picker.html](assets/font-picker.html): copy it to `docs/`, replace `SAMPLE` with this project's real words and `LOOKS` with your three, and give them different layouts, shapes and colors too.
4. **Check** in that page: `1 l I` and `0 O` look different, numbers line up, the currency sign and any other language show in the chosen font.
5. **After they choose:** record it in `DESIGN.md`. In the real app, keep the font files with the app (from [Fontsource](https://fontsource.org/), version pinned, after a yes) so it works offline and under strict security headers.

## Groups

| Group | Headings + body | Feels | Good for |
|---|---|---|---|
| Businesslike | IBM Plex Sans + IBM Plex Sans | Precise | Records, dashboards |
| Clean and neutral | Inter + Inter | Quiet | Tools, settings |
| Friendly round | Quicksand + Nunito Sans | Gentle | Schools, clinics, families |
| Modern geometric | Space Grotesk + DM Sans | Sharp | Tech products |
| Warm modern | Plus Jakarta Sans + Plus Jakarta Sans | Open | Services, shops |
| Bold character | Bricolage Grotesque + Work Sans | Confident | Events, brands |
| Bookish | Fraunces + Source Sans 3 | Warm, crafted | Food, writing |
| Editorial | Instrument Serif + Manrope | Elegant | Portfolios, studios |
| Long reading | Lora + Source Sans 3 | Calm | Blogs, courses |
| Easy to read | Atkinson Hyperlegible + Atkinson Hyperlegible | Very clear | Older readers, low vision |
| Hindi and English | Mukta + Mukta, or Hind + Noto Sans Devanagari | Plain | Indian audiences |
| Numbers or code | JetBrains Mono beside any of the above | Exact | Amounts, IDs, code |

Need something else? Search [Google Fonts](https://fonts.google.com/) or ask Fontsource, for example `https://api.fontsource.org/v1/fonts?category=handwriting`. Check the font's license and that it exists before suggesting it.

*Names were checked to exist on Google Fonts on 2026-12-05. The pairings are suggestions, not test results.*
