# Online shop

Products, cart, orders and payments.

**Pick:** **A hosted shop service** if you only want to sell. To build your own: **Medusa** with a Next.js storefront and Stripe.

**Alternative:** Saleor if your team prefers Python on the server.

## Folders

```text
storefront/    what shoppers see
backend/       products and orders
docs/
```

## Start

```bash
npx create-medusa-app@latest
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [medusajs/medusa](https://github.com/medusajs/medusa) | Shop engine | check license | 2026-12-04 |
| [saleor/saleor](https://github.com/saleor/saleor) | Alternative shop engine | BSD-3-Clause | 2026-12-04 |
| [stripe/stripe-node](https://github.com/stripe/stripe-node) | Payments from JavaScript | MIT | 2026-12-04 |

## Do

- Use the payment company's own card form
- Verify every payment notice is genuine
- Ignore a notice you already handled
- Test refunds and failed payments
- Calculate prices on the server

## Don't

- Store card numbers
- Trust a price sent by the browser
- Test with real money
- Forget taxes, refunds and privacy rules

## Cost

Payment fees apply per sale. Hosting a shop engine costs money.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
