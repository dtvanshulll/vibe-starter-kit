# Backend: design it before you write it

Read this when a task adds a route, a table, a login, a form that saves, a payment, an email or any job that runs on the server. It is written in plain words from the sources below. The audit later runs [the live probes](../vibe-audit/backend-probes.md) against what you build.

## Before the code (put the answers in `docs/architecture.md`)
1. **Who can call each route?** Anyone, a signed-in person, only the owner of the item, only an admin. Write it next to the route
2. **What goes in, what comes out?** The fields, their types and limits, and the exact replies for success, wrong input, no login, not yours, too many tries and server failure
3. **Where does it live?** One row per fact in the database, with types, lengths, `NOT NULL`, `CHECK` and unique rules that match the form, so bad data cannot get in even if the form is skipped
4. **What can fail halfway?** Saved but the email failed; paid but the save failed; sent twice. Say what the person sees and what is retried or logged
5. **What can be abused?** A public form, a search, a login, an export. Say the limit and what it is keyed by

## While building
| Area | Do |
|---|---|
| Input | Check type, length and format on the server with a schema; reject unknown fields; never copy a whole request body into the database (mass assignment) |
| Output | Return only the fields the screen needs; our sentences for errors; the same shape every time; the right status code (400, 401, 403, 404, 405, 409, 429) |
| Login | Use the platform's or a standard library's login; never build your own tokens or password storage; limit failed tries; cookies `httpOnly`, `secure`, `sameSite` |
| Access | Check "who are you" first, then "is this yours" on every route that takes an id. Prefer `/me/orders` over `/users/123/orders`. Use random ids (UUID), not counting numbers |
| Database | Run a schema file as a whole with the database's own script runner; never cut it into statements by splitting on `;` (a comment or a string with a semicolon breaks it). Row Level Security or an equivalent on every table, deny by default; parameterized queries only; the service key stays on the server |
| Money and events | Verify signatures on webhooks, store processed event ids, handle failed and cancelled events too |
| Time and retries | Network calls have a timeout; the request answers fast and slow work goes to a background job; a retry never creates a second row (idempotency key or unique rule) |
| Files | Check the real type, rename to a random name, store away from the app, limit the size |
| Fetching a link the person gave | Block private addresses and non-web schemes before the request |
| Secrets | Only in server environment variables; `.env` ignored; `.env.example` with placeholders |
| Logs | Log what happened, who and why, with an id per request; never log passwords, tokens or card data; errors in full only in logs |
| Headers and CORS | One place sets the security headers on every reply, including the API; an allow-list for origins, never `*` with cookies; hide `X-Powered-By`. A strict script policy breaks the dev server (React's dev tools use `eval`): allow `'unsafe-eval'` only when `NODE_ENV` is development, never in production |
| Dependencies | Exact versions, lock file, `npm audit` clean or each item explained |

## Tests the task needs before it is done
- A test for success, for each kind of bad input, for no login, for someone else's item and for repeat sends
- Run the route with a real request, not only the function

## Before shipping
Debug mode off, database backups on and restore tried once, a rollback plan, alerts for errors and for spikes, the limits and headers tested on the real address.

## Sources (read on 2026-12-06; open the one that matches the task)
| Source | Use it for | License |
|---|---|---|
| [OWASP Cheat Sheet Series](https://github.com/OWASP/CheatSheetSeries) | One short sheet per topic: [REST security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html), authentication, session management, authorization, input validation, mass assignment, error handling, logging, database security, secrets management, file upload, SSRF, denial of service, password storage, HTTP headers | CC BY-SA 4.0 |
| [Shieldfy API Security Checklist](https://github.com/shieldfy/API-Security-Checklist) | A tick-box list by area: authentication, access, input, processing, output, CI/CD, monitoring | MIT |
| [OWASP ASVS](https://github.com/OWASP/ASVS) | A numbered list of what a secure app must do, in three levels; use it when a project needs to prove it | CC BY-SA 4.0 |
| [OWASP API Security Top 10](https://github.com/OWASP/API-Security) | The ten mistakes that break APIs most often (broken object access, broken login, too much data returned, no limits) | No license in GitHub's data; link only |
| [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices) | Structure, errors, testing and production for Node servers | CC BY-SA 4.0 |
| [Zalando REST API guidelines](https://github.com/zalando/restful-api-guidelines) | Naming, status codes, errors, pagination and versioning for a clean API | CC BY-4.0 |

A long checklist is not a to-do list. Take the rows that fit the task, say which you left out and why, and keep each item you take visible in `docs/architecture.md` or a test.
