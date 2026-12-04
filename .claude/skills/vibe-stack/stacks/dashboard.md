# Internal dashboard or admin panel

Tables, charts and forms for a team.

**Pick:** **React + shadcn/ui + TanStack Table + Recharts**

**Alternative:** Refine or React-admin to build the screens faster.

## Folders

```text
src/
  pages/
  features/
  components/
  data/
```

## Start

```bash
npm create vite@latest
npm install @tanstack/react-table recharts
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Components | MIT | 2026-12-04 |
| [TanStack/table](https://github.com/TanStack/table) | Tables | MIT | 2026-12-04 |
| [recharts/recharts](https://github.com/recharts/recharts) | Charts | MIT | 2026-12-04 |
| [apache/echarts](https://github.com/apache/echarts) | Heavier charts | Apache-2.0 | 2026-12-04 |
| [refinedev/refine](https://github.com/refinedev/refine) | Admin framework | MIT | 2026-09-10 |
| [marmelab/react-admin](https://github.com/marmelab/react-admin) | Admin framework | MIT | 2026-12-04 |

## Do

- Check each person's role on the server
- Split large lists into pages
- Record who changed what
- Show when data was last updated

## Don't

- Hide a button and call it security
- Load every row at once
- Put a chart where a number would do

## Cost

Mostly hosting and database costs.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
