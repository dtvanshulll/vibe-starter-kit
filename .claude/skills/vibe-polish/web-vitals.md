# Speed and page health (Google)

Google's targets for a good experience, from [web.dev Core Web Vitals](https://web.dev/articles/vitals) (read 2026-12-06):

| Measure | What it is | Good |
|---|---|---|
| **LCP** | When the biggest thing on the first screen has appeared | 2.5 seconds or less |
| **INP** | How fast the page answers a tap or click | 200 milliseconds or less |
| **CLS** | How much things jump while loading | 0.1 or less |

## How to check
- Browser tool with Lighthouse (Chrome DevTools MCP has `lighthouse_audit`): run it on the built app (`npm run build`, then start), at phone size, and record the four Lighthouse category scores (performance, accessibility, best practices, SEO) plus LCP and CLS. INP needs real interaction and is not measured by Lighthouse: test it by hand.
- No such tool: `npx lighthouse <address> --only-categories=performance,accessibility,best-practices,seo` after a yes (it downloads a package).
- Fix anything under 90. Typical causes: big images without sizes, fonts that block text, scripts that are not needed on this page, no `alt` text, low contrast.

Put the scores in `docs/design/review-YYYY-MM-DD.md`. Say "not measured" if you could not run it.
