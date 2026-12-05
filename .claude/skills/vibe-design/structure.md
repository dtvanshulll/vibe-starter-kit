# How a DESIGN.md is built

This is **Google's DESIGN.md format**, the one this kit follows. In this kit the file lives at `docs/design/DESIGN.md`. Two parts: **values** at the top (between the `---` lines) and **reasons** below. The AI takes exact numbers from the top and judgment from the text.

## Google's references

| Read | For |
|---|---|
| [Specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) | Every key and section |
| [Why it works this way](https://github.com/google-labs-code/design.md/blob/main/PHILOSOPHY.md) | Writing a file the AI actually follows |
| [Three examples](google-examples/README.md) | Complete files, included in this kit |
| [Stitch overview](https://stitch.withgoogle.com/docs/design-md/overview) | Google's design tool that uses the format |

The format is still marked alpha, so check for changes. Blank file to copy: [DESIGN.template.md](DESIGN.template.md).

## Top part

| Key | Holds |
|---|---|
| `name`, `description` | What this look is |
| `colors` | Named colors; include `primary` |
| `typography` | Font, size, weight, line height per role |
| `rounded` | Corner sizes |
| `spacing` | Space steps |
| `components` | Which values each component uses, like `{colors.primary}` |

The spec also has a `motion` key. Google's checking tool (0.4.0) ignores it, so this kit also explains motion in the text and checks the key itself with `design-lock.mjs complete`.

## Sections, in this order

You may skip one. The ones you keep stay in order.

| # | Section | Answers |
|---|---|---|
| 1 | Overview | Who is it for, what should it feel like? |
| 2 | Colors | What is each color for? |
| 3 | Typography | Which text looks how? |
| 4 | Layout | How is space used? |
| 5 | Elevation & Depth | What sits above what? |
| 6 | Shapes | What are the corners like? |
| 7 | Motion & Micro-interaction | What moves, and why? |
| 8 | Voice & Content Strategy | How does it talk? |
| 9 | Components | How do buttons, inputs and the rest behave? |
| 10 | Do's and Don'ts | What is allowed and what isn't? |

## Write it Google's way
- **The writing matters most.** Values support it; they don't replace it
- **Name something specific.** "A stamped fee card from a neighbourhood coaching centre" tells more than "clean and friendly"
- **Say what it never does.** A good reference suggests the list
- **Aim for 9 to 15 text levels** where the app needs them
- **Show the pieces.** Keep small example files in `docs/design/components/` and point to them from the Components section as `@components/buttons.html`, so every screen copies the same button

## Check your file

```bash
npx -p @google/design.md@0.4.0 designmd lint docs/design/DESIGN.md
```

It reports broken references, low contrast and sections out of order. `designmd` is the same tool as `design.md`, under a name Windows doesn't confuse with a document.
