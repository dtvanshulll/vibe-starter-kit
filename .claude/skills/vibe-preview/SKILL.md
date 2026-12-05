---
name: vibe-preview
description: Opens the app running on this computer on a phone or another device through a temporary Cloudflare link, after the person agrees.
disable-model-invocation: true
---

# See it on any device

A **tunnel** gives the app on your computer a temporary web address, so you can open it on a phone, tablet or another laptop. No Cloudflare account or domain needed.

1. Make sure the app runs locally and note its port, for example `http://localhost:3000`.
2. Tell the person: the link reaches their computer. They choose:
   - **Locked (suggest this):** only chosen email addresses can open it, using a one-time code
   - **Open:** anyone who has the link can open it
3. Wait for a yes. Check the app has no real customer data and no debug or admin page open to visitors.
4. Check `cloudflared --version`. If missing, offer to install it (Windows: `winget install --id Cloudflare.cloudflared`, macOS: `brew install cloudflared`, others: Cloudflare's docs). Email locking needs 2026.9.2 or newer.
5. Run it in the background:

```bash
cloudflared tunnel --url http://localhost:3000 --allowed-mail person@example.com
```

6. Give the person the `trycloudflare.com` address it prints.
7. Ask them to try it on a phone: layout, touch targets, keyboard covering inputs, slow network.
8. **Stop the tunnel** when they are done, and say that you stopped it.

## If it doesn't load
- **Vite** refuses unknown addresses. Add `server: { allowedHosts: ['.trycloudflare.com'] }` to the Vite config.
- The app calls `localhost` from the browser: that means the phone itself. Use relative addresses.
- Sign-in providers may need the temporary address added to allowed redirect addresses. It changes every run.

## Limits (from Cloudflare's docs)
Testing only, no uptime promise, 200 requests at once, no server-sent events, new address each run. Putting it online for real is `/vibe-ship`.

**Desktop apps:** a tunnel shows only the web screens. Features that need the desktop shell won't work in a phone browser.

Docs: [Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) · Repo: [cloudflare/cloudflared](https://github.com/cloudflare/cloudflared)

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing, sharing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
