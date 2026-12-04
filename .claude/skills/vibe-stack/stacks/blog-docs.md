# Blog or documentation site

Mostly writing, kept in text files.

**Pick:** **Astro** (with **Starlight** for documentation)

**Alternative:** Docusaurus if your team already works in React.

## Folders

```text
src/
  content/
  pages/
  components/
public/
```

## Start

```bash
npm create astro@latest -- --template starlight
npm run dev
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [withastro/astro](https://github.com/withastro/astro) | Content sites | check license | 2026-12-04 |
| [withastro/starlight](https://github.com/withastro/starlight) | Ready documentation layout | MIT | 2026-12-04 |
| [meta/docusaurus](https://github.com/meta/docusaurus) | React alternative | MIT | 2026-12-04 |

## Do

- Keep writing in Markdown files
- Give every page a clear title
- Check links before publishing
- Add search once there are many pages

## Don't

- Build your own editor first
- Publish drafts by accident
- Move addresses without redirects

## Cost

Static hosting often has a free tier.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
