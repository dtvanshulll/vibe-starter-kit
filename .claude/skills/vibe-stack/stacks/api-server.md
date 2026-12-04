# Server or API

Other programs talk to it; maybe no screens.

**Pick:** **FastAPI + PostgreSQL** (Python)

**Alternative:** Hono for small JavaScript services; NestJS for large structured ones.

## Folders

```text
app/
  routes/
  services/
  models/
tests/
```

## Start

```bash
pip install "fastapi[standard]"
fastapi dev main.py
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [fastapi/fastapi](https://github.com/fastapi/fastapi) | Python API with automatic documentation | MIT | 2026-12-03 |
| [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) | Official full example | MIT | 2026-12-04 |
| [sqlalchemy/sqlalchemy](https://github.com/sqlalchemy/sqlalchemy) | Database access | MIT | 2026-12-04 |
| [honojs/hono](https://github.com/honojs/hono) | Small JavaScript option | MIT | 2026-12-04 |
| [nestjs/nest](https://github.com/nestjs/nest) | Structured JavaScript option | MIT | 2026-12-04 |
| [pytest-dev/pytest](https://github.com/pytest-dev/pytest) | Tests | MIT | 2026-12-02 |

## Do

- Check every input
- Require login before private routes
- Return simple errors and log details
- Limit repeated requests

## Don't

- Glue user text into database queries
- Return stack traces
- Allow every website to call a private API
- Use Python pickle on data from users

## Cost

Needs a server and a database; free tiers are limited.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
