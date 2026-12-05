# Catch old-style code

AI models learned from years of old code, so they happily write it. Check.

## Google's Modern Web Guidance (web screens)

[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) (Apache-2.0), run with the Chrome, Edge, Firefox and MDN teams. Needs Node 22 or newer and internet. It sends anonymous usage data unless `DISABLE_TELEMETRY=1` is set. Ask before the first run.

```bash
npx modern-web-guidance@1.0.3 search "tooltip on hover and focus"
npx modern-web-guidance@1.0.3 retrieve "<id from the search>"
npx modern-web-guidance@1.0.3 legacy-scan .
```

- **Before building** a web screen piece: `search`, then `retrieve`
- **During testing:** `legacy-scan`. Check each finding; some old code is a deliberate fallback. It covers only part of the guidance (about a fifth, by its own note), so a clean result isn't proof
- Newer version? `npm view modern-web-guidance version`, read what changed, then update the number here

As an installed skill: `npx skills add GoogleChrome/modern-web-guidance --skill modern-web-guidance`. Note that its own instructions tell the AI to use it automatically for web work.

## Libraries and everything else

| Check | How |
|---|---|
| Old packages | `npm outdated`, or `pip list --outdated` |
| Dropped packages | `npm view <package> deprecated`; look for archived repos |
| Old ways of calling a library | Read the docs for the **installed** version; [upstash/context7](https://github.com/upstash/context7) can feed current docs to the AI (see `mcp/`) |
| Warnings | Treat "deprecated" in build and test output as a finding |

Don't upgrade big versions during a test run. Report, and let the person decide.

*The search and legacy-scan commands were run on 2026-12-05.*
