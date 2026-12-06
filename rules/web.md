# Web pages

- Works at 360 pixels wide and on a large screen.
- Everything clickable works with a keyboard and shows where focus is.
- Use real buttons, links and labels, not clickable boxes.
- Every wait has a loading state; every list has an empty state; every failure says what to do next.
- Forms keep what was typed when something goes wrong.
- The back button does what people expect.
- Images have a size set and a text description when they matter.
- Each page has its own title and description, link-preview tags (Open Graph) and a favicon.
- A page has a header, a main area and a footer; a business page has its name, address and hours as structured data (`LocalBusiness`) and a skip-to-content link.
- A field that fails is marked `aria-invalid` and tied to its message.

## Parts most apps need
A general guide, no need to ask. Add each **where the screen has that situation**; a simple landing page needs few. Say in a line what you left out. Keyboard focus and reduced motion always apply.

| Part | When |
|---|---|
| Loading skeleton shaped like the content | A page or list takes more than half a second |
| Button that shows it is working and keeps its width | Anything that saves or sends |
| Tooltip on hover **and** keyboard focus | Every button that is only an icon |
| Toast, with Undo where possible | Something happened that the screen doesn't show |
| Empty, no-results and failed screens, each with a next step | Every list |
| Message under the field | Every field that can be wrong |
| Confirm dialog naming the thing | Anything that can't be undone |
| Hover, pressed, focus and disabled looks | Every button, link, row and field |
| A small answer to the action, such as a copy icon turning into a tick ([micro-interactions](../.claude/skills/vibe-polish/micro-interactions.md)) | Where someone might wonder whether it worked |
| No movement when the device asks for reduced motion | Always |

Looks and timings come from `docs/design/DESIGN.md`; which one to use is in [interface rules](../.claude/skills/vibe-polish/ui-rules.md).

## Follow the published guidelines
Every web screen is checked against [Vercel's web interface guidelines](../.claude/skills/vibe-polish/web-interface-guidelines.md) and Google's [speed targets](../.claude/skills/vibe-polish/web-vitals.md) before it counts as done.

## Read more

- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines)
- [web.dev Learn](https://web.dev/learn)
- [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist)
- [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/)
