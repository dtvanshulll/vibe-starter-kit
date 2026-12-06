# Plan the screens before building them

Colors and fonts are not a design. Write `docs/design/screens.md` and show it with the look, before the plan. Most sites that read as average skipped this: they used the tokens but never decided what the page is.

For **each screen** (one short block each):

| Part | Write |
|---|---|
| **Job** | The one thing a person should do or know here |
| **First screen idea** | One strong, specific idea for the top: huge type over a picture area, a split with a product or place view, a bold shape or pattern, a big number. Never "title, line, button" alone |
| **Phone layout** | Order of sections, what is sticky, where the main button sits |
| **Laptop layout** | How the width is used: columns, side-by-side prices or steps, a split first screen, a top bar with the key action. Not the phone layout stretched |
| **Rhythm** | How sections differ from each other: background, width, density, alignment. At least three kinds down the page |
| **Pictures** | Where real pictures go, size and shape of each placeholder, how a missing one looks intended, not broken |
| **Frame** | The **header** (logo, links, one call-to-action button, how it behaves on scroll and on a phone), the **call-to-action band** before the footer (a bold line and one button, with the page's main picture or shape), and the **footer** (name, contact, hours, links, social, small print, a repeat of the main action). Each is named here with what it holds |
| **Pictures source** | Where each picture comes from: the person's photos or a stock photo with its link ([images.md](images.md)) |
| **Background** | The surfaces down the page and the ambient effect behind the first screen, from the "Background and icons" section of `DESIGN.md` |
| **Movement** | At least **five named effects** (see "A page that responds to the person" in [movement rules](../../../rules/animation.md)), each with the element, the trigger and the timing: on load, on scroll, hover and press of buttons, cards and rows, open and close, form sent. Not "subtle animations" |

**Vary the first screen.** Find the first-screen idea by searching the catalogs for hero, bento, marquee and background entries (`npx shadcn@4.24.1 search @magicui -q bento`, `@react-bits`; see [search first](../vibe-pick/components.md)). Choose a family different from the other options you showed, and read `docs/log.md` for ones already used here. Say which you chose and why.

Also write **the words**: real headlines and button text for the first screen, in the voice of the site.

Reference: the three chosen look files, [what stands out](../vibe-polish/visual-hierarchy.md) and [award-level sites](design-rules/award/guide.md) for showpiece pages only.

The person approves the look and `docs/design/screens.md` together, in one question. The plan's first screen task builds from it, and [the screenshot review](../vibe-polish/screenshot-review.md) checks the result against it.
