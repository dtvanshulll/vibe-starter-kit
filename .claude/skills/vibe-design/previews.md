# Preview screens before building

All of these are optional. Offer them once the colors are locked, and say what each needs.

| Option | What it gives | Needs | Checked |
|---|---|---|---|
| **CodePen** | The AI creates a Pen (HTML, CSS, JS) and opens a live preview, so the person sees a working page, not a drawing | A CodePen account. Connect with `claude mcp add --transport http --scope user codepen https://mcp.codepen.io/mcp`, then sign in with the login step | Setup read on CodePen's [MCP page](https://codepen.io/features/mcp) through search. **Not tested here. Free plan limits not read** (the pricing page blocked our fetch). Check them before promising "free" |
| **Penpot** | A drawing board for screens; see [penpot.md](penpot.md) | A Penpot account; keep its tab open | Documentation read; not tested here |
| **Pencil** (pen.dev) | A desktop design tool with an MCP connection for outside agents | Its desktop app | Only its AI integration page was read. Not tested, pricing not checked |
| **Nothing extra** | `docs/design/screens.md` plus the demo page | Nothing | Always works |

Code previews (CodePen) show motion and real widths. Drawings (Penpot) are better for pure layout talk. For a website, prefer the code preview.

Google Stitch also has community MCP servers. They are third-party and the "free" claim comes from their own pages, so do not recommend it before reading Google's terms.
