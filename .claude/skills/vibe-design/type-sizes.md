# Text sizes, line height and length

A starting scale for apps. Put the chosen numbers in `docs/design/DESIGN.md` and in **one** place in the code.

| Role | Used for | Size | Line height | Weight |
|---|---|---|---|---|
| Display | The one big number or hero line | 2.25rem (36px) | 1.1 | 600 |
| Title | Page name | 1.5rem (24px) | 1.2 | 600 |
| Heading | Section name | 1.125rem (18px) | 1.3 | 600 |
| Body | Reading and tables | 1rem (16px) | 1.5 | 400 |
| Label | Buttons, inputs, menus | 0.875rem (14px) | 1.4 | 500 |
| Caption | Dates, hints | 0.8125rem (13px) | 1.4 | 400 |

- Landing pages may go much bigger for display text; dense dashboards slightly smaller
- Text that wraps to three or more lines needs line height 1.4 or more
- Keep reading text to about 60 to 75 characters a line
- Inputs on phones: 16px, or iPhones zoom in
- Rarely below 12px. Use `rem`, so the reader's text size setting works
- Number columns: `font-variant-numeric: tabular-nums`

More: [typography rules](typography-rules/guide.md).
