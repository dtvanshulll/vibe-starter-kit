# Live app (chat, shared editing)

People see changes instantly.

**Pick:** **Supabase Realtime** if you already use Supabase

**Alternative:** Socket.IO to run it yourself; Yjs for editing one document together; Liveblocks as a hosted service.

## Folders

```text
src/
  features/
  realtime/     channels and events
  server/
```

## Start

```bash
npm install socket.io socket.io-client
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [supabase/realtime](https://github.com/supabase/realtime) | Live updates with Supabase | Apache-2.0 | 2026-12-04 |
| [socketio/socket.io](https://github.com/socketio/socket.io) | Run your own live server | MIT | 2026-12-03 |
| [yjs/yjs](https://github.com/yjs/yjs) | Shared editing | check license | 2026-11-23 |
| [liveblocks/liveblocks](https://github.com/liveblocks/liveblocks) | Hosted collaboration | check license | 2026-12-04 |

## Do

- Check who may join each channel
- Handle disconnect and reconnect
- Limit how fast people can send

## Don't

- Broadcast private data to everyone
- Assume messages arrive once and in order
- Add live features nobody asked for

## Cost

Costs grow with connected users.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
