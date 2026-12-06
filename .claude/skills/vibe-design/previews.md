# Preview screens before building

All of these are optional. Offer them once the colors are locked, and say what each needs.

| Option | What it gives | Needs | Checked |
|---|---|---|---|
| **CodePen** | The AI creates a Pen (HTML, CSS, JS) through its connector (`claude mcp add --transport http --scope project codepen https://mcp.codepen.io/mcp`, then sign in) | A CodePen account | **Tested 2026-12-06: the build works, but the full-page live preview link is a Pro feature.** Opened signed out, the link redirected to the editor with a "Live Preview URLs are a PRO feature" notice and showed a 404 page. Only the signed-in owner sees the Pen in the editor. Do not give the person the preview link as if it works; tell them to open it signed in, or skip CodePen |
| **Penpot** | A drawing board for screens; see [penpot.md](penpot.md) | A Penpot account; keep its tab open | Documentation read; not tested here |
| **Pencil** (pen.dev) | A desktop design tool with an MCP connection for outside agents | Its desktop app | Only its AI integration page was read. Not tested, pricing not checked |
| **Nothing extra** | `docs/design/screens.md` plus the demo page | Nothing | Always works |

For a website, the best preview is the real app running locally: the screenshot review and the dev server show real widths and motion. Offer CodePen only to a person who already has an account; Penpot is for layout talk.

Google Stitch also has community MCP servers. They are third-party and the "free" claim comes from their own pages, so do not recommend it before reading Google's terms.
