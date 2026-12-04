# Web app with logins and saved data

Accounts, private data, forms and dashboards.

**Pick:** **Next.js + Supabase (database and login) + Tailwind CSS + shadcn/ui**

**Alternative:** Next.js + Better Auth + Drizzle + PostgreSQL if you want to own login and database.

## Folders

```text
src/
  app/          pages and routes
  features/     one folder per feature
  components/   shared screen pieces
  lib/          database and helpers
tests/
```

## Start

```bash
npx create-next-app@latest
npx shadcn@latest init
npm run dev
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [vercel/next.js](https://github.com/vercel/next.js) | Screens and server in one project | MIT | 2026-12-04 |
| [supabase/supabase](https://github.com/supabase/supabase) | Database, login, file storage | Apache-2.0 | 2026-12-04 |
| [better-auth/better-auth](https://github.com/better-auth/better-auth) | Login you host yourself | MIT | 2026-12-04 |
| [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm) | Talk to the database | Apache-2.0 | 2026-12-04 |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Components you copy and own | MIT | 2026-12-04 |
| [nextjs/saas-starter](https://github.com/nextjs/saas-starter) | Example to read before copying | MIT | 2025-12-11 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Test it like a user | Apache-2.0 | 2026-12-04 |

## Do

- Turn on Row Level Security on every Supabase table
- Check ownership on every request
- Keep secret keys on the server
- Test with two accounts

## Don't

- Put the Supabase service key in browser code
- Trust checks done only in the browser
- Write your own password system
- Edit the live database by hand

## Cost

Free tiers exist with limits. Check current pricing and set spending alerts.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
