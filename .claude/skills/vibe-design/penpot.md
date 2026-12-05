# See your screens in Penpot

[Penpot](https://penpot.app) is an open-source design tool that runs in the browser. Connected through its **MCP server** (a plug that lets your AI use another tool), the AI can draw your screens there, so you can look and ask for changes *before* any code exists.

It's optional. Skip it for projects with no screens.

## When to suggest it
Right after `docs/design/DESIGN.md` is agreed and the colors are locked. Most people don't know the name, so **explain it first**, in words like these:

> **Penpot** is a free-to-start, open-source design tool that runs in your web browser, a bit like Figma. It's a drawing board for app screens. If you connect it, I can draw your screens there so you can look at them and ask for changes before I write any code. Changing a drawing is much cheaper than changing a built app. You'll need an account, and it's optional.
>
> Want to try it?

Then wait. If they ask what MCP is: it's the plug that lets me work inside another tool.

## Tell the person first
- They need a Penpot account. The hosted site listed a free plan when checked on 2026-12-05; current limits are on [the pricing page](https://penpot.app/pricing)
- A connected AI can create, change, move and delete things in the open file. **Use a new, empty file**
- Drawing screens uses more of their AI allowance

## Connect
These steps follow [Penpot's MCP help page](https://help.penpot.app/mcp/). If a screen looks different, trust that page.

1. In the project folder, after a yes:
   ```bash
   claude mcp add --transport http penpot https://design.penpot.app/mcp/stream
   ```
2. In Claude Code type `/mcp`, choose `penpot`, then **Authenticate**. The browser opens: sign in and choose **Allow access**. You may need to restart Claude Code before the server shows up.
3. In Penpot, open a new design file and choose **MCP → Connect** in the toolbar. Keep that tab open.
4. Test with a reading request first: "What is in the open Penpot file?"

Other AI tools and self-hosted Penpot: see the help page.

**Keys:** signing in this way needs no key. Penpot also offers an address with a key in it (`?userToken=...`). Treat that like a password: never paste it in the chat or save it in a file that goes to Git.

## How to work with its tools
Drawing is done by sending small pieces of code to Penpot. Do it carefully:
1. Call the server's **overview** tool **once** per session, before anything else. It is long; don't call it again
2. Look up only the types you need with its API lookup tool. Don't guess method names
3. Keep helper functions and shape IDs in `storage`, so later calls stay short
4. **One small part per call** (a header, one row, one dialog). Don't draw a whole screen in one go
5. Layout changes apply a moment later: read back in the next call, and don't return what you also log
6. Check with **one** picture export per finished screen
7. **After a timeout**, don't resend the drawing: part of it may exist. Make one tiny read. If that works, check what is there and continue in smaller parts. If it fails too, the connection is gone: ask the person to bring the Penpot tab forward and reconnect, record where you stopped, and carry on with other work

## Draw the screens
1. List the main screens from `docs/requirements.md` and agree which to draw. Start with **one**.
2. Add the colors, fonts, sizes, spacing and corner shapes from `docs/design/DESIGN.md` to the Penpot file as shared styles, then use only those.
3. First draw a **parts board**: every text role with its size, buttons in each state, a field with an error, status chips and a notice. Get it approved.
4. Draw the screen with realistic made-up content, at phone and desktop width. No real people's data.
Lay screens out with [screen patterns](../vibe-polish/screen-patterns.md) and [space and focus](../vibe-polish/space-and-focus.md).
5. Export a picture, look at it yourself, fix what is wrong, then ask the person.
6. After the first is approved, draw the rest.
7. Record in `docs/architecture.md` which screens were approved, and add a `docs/log.md` entry for each screen drawn.

## Colors stay locked
If someone changes a color in Penpot, **do not copy it** into `docs/design/DESIGN.md` or the code. Point out the difference and follow [color-lock.md](color-lock.md). The lock guards the project's files, not the Penpot file.

## When building
Read the approved screen from Penpot for layout and spacing. `docs/design/DESIGN.md` wins where they disagree.

## If it won't connect
- The Penpot file must be open with MCP connected, and the tab awake
- Run `/mcp` again and check that `penpot` says connected
- Still stuck? Carry on without it; the font page and demo page show the look too
