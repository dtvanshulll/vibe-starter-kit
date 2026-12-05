# Micro-interactions

The small answer to an action: Copy turning into a tick, a button sinking when pressed, a switch sliding. **Don't write these from scratch, and don't keep a list of them here.** Fetch from the sources below.

**Choose and apply them yourself, without asking**, following [what looks good](../../../rules/animation.md).

## Fetch the effect
[transitions.dev](https://github.com/Jakubantalik/transitions.dev) has ready CSS for icon swap (copy to tick), success check, checkbox, toggle, toast, tooltip, error shake, skeleton and many more, with no framework needed ([see them](https://transitions.dev)).

```bash
npx transitions-dev@0.3.0 list
npx transitions-dev@0.3.0 add icon-swap
```

It saves a note with the code into `transitions/`. The free ones may be used in your projects; the license forbids republishing the collection, so fetch per project. Some effects are paid. Keep the credit comment in the code.

## Get a skill that knows the rest
Install only after a yes. Installed skills may start by themselves.

| Skill | Good for | Add |
|---|---|---|
| [transitions.dev](https://github.com/Jakubantalik/transitions.dev) | Picking and applying the right effect | `npx skills add Jakubantalik/transitions.dev` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT) | "What is this effect called?", where to animate and where not, reviews | `npx skills@latest add emilkowalski/skills` |
| [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) (MIT) | Hover, press, icon states, small details | See its page |

React, Vue or Svelte: your component library already has most states. More sources: [libraries by part](../vibe-pick/components.md).

## Two checks that stay
- Show success only after it really happened
- Timings follow `DESIGN.md`, and reduced motion is honored

*Checked 2026-12-05: one `add icon-swap` fetch worked; the skills were read, not installed.*
