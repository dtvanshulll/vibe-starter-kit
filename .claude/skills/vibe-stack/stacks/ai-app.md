# App that uses AI

Chat, summaries, search over your documents.

**Pick:** **Next.js + AI SDK**, with the model provider's key kept on the server

**Alternative:** Python with the provider's own SDK. Add pgvector when you need search over your documents.

## Folders

```text
src/
  app/
  ai/          prompts and model calls
  features/
evals/         example inputs you rerun
```

## Start

```bash
npx create-next-app@latest
npm install ai
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [vercel/ai](https://github.com/vercel/ai) | Connect to AI models from JavaScript | check license | 2026-12-04 |
| [anthropics/anthropic-sdk-typescript](https://github.com/anthropics/anthropic-sdk-typescript) | Claude from JavaScript | Apache-2.0 | 2026-12-03 |
| [anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Claude from Python | Apache-2.0 | 2026-12-03 |
| [pgvector/pgvector](https://github.com/pgvector/pgvector) | Meaning-based search in PostgreSQL | check license | 2026-12-04 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Test prompts | MIT | 2026-12-04 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | See what the AI did and what it cost | check license | 2026-12-04 |

## Do

- Keep keys on the server
- Set usage limits per user and a spending cap
- Keep a set of test questions
- Show people that answers may be wrong

## Don't

- Let model output run commands or queries unchecked
- Send private data without telling people
- Assume the model follows instructions every time

## Cost

Model calls cost money per use. Check the provider's pricing.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
