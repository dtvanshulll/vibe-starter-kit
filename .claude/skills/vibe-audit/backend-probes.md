# Backend: run it, don't just read it

Reading code finds some problems. Sending bad requests to the running app finds the ones that matter. Start the app, then run each probe and write the reply (trimmed) in the audit report.

Replace `URL` with the running app and `/api/x` with each route in `docs/structure.md`.

| # | Probe | Command | Pass when |
|---|---|---|---|
| 1 | Empty body | `curl -s -i -X POST URL/api/x -H "content-type: application/json" -d "{}"` | 400, a short sentence in our words per field. No library text, no field paths, no stack |
| 2 | Wrong types | same with `{"name":123,"email":["a"]}` | same as above |
| 3 | Not JSON | `-d "not json"` | 400, generic message, not a parse error from the runtime |
| 4 | Huge body | a 2 MB string in one field | Refused (413 or 400), server stays up |
| 5 | Script text | `{"name":"<script>alert(1)</script>"}` | Stored as text and shown escaped; never run |
| 6 | Wrong method | `curl -i -X DELETE URL/api/x` | 405, nothing happens |
| 7 | Repeat | the same good request 20 times fast | Gets blocked (429) after the limit; the limit is keyed by something the sender cannot fake |
| 8 | No login | each private route without a cookie or token | 401. Another person's id on a route that takes an id: 403 or 404 |
| 9 | Headers | `curl -s -I URL/` | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy present on pages **and** API replies |
| 10 | CORS | `curl -s -i -H "Origin: https://evil.example" URL/api/x` | No `access-control-allow-origin: *` and no echo of the evil origin |
| 11 | Errors | force a failure (stop the database, break a key in a copy) | The person sees "Something went wrong, try again"; the details are only in the server log |
| 12 | Duplicates | send the same lead or event twice | One row, or a clear second reply, not two silent copies |
| 13 | Side effects | send mail or a webhook with the service down | The request does not hang; the person is told what happens next; the failure is logged |

The design questions these probes check are in [backend-checklist.md](../vibe-build/backend-checklist.md), with its sources.

## Data
- Every table has Row Level Security on and a policy that is not `USING (true)`; read `docs/supabase.sql` or the real schema, and try a read with the public key
- Public keys only in browser code; the service key only on the server; `.env` ignored; `.env.example` has placeholders
- Columns have types, lengths, `NOT NULL` and `CHECK`s that match the form's rules, so bad data cannot get in even if the form is skipped
- Where anyone can write (a public form), there is a spam guard (limit, hidden field or a captcha) and the table cannot be read by the public

## Write what you ran
In the report, one row per probe: command, reply, pass or fail. A probe not run is listed as "not run" with the reason, never as passed.
