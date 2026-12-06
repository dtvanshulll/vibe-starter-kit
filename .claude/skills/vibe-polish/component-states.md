# Parts are not trusted until they have been seen in every state

A part fetched from a library, or written by hand, can look right at rest and be broken when it opens, fails or fills. Design skills and code reads do not catch this. Opening it does.

## For every kind of part on the page
Find each kind once (dropdown, text field, checkbox, button, accordion, tab, menu, dialog, toast, card with a pointer effect, counter, form) and put it through these states, at **390** and **1366** wide:

| Part | States to open and look at |
|---|---|
| Dropdown or select | Closed, open, an option chosen, focused with the keyboard, disabled; the arrow sits **inside** the box; the list stays on screen |
| Field | Empty, filled, focused, wrong value (message under it, in our words), disabled, very long text |
| Button | Rest, hover, pressed, focused, working (keeps its width), disabled |
| Accordion, tab, menu | Closed, open, open with long text, keyboard only |
| Dialog, toast | Open, close with the keyboard, long text, two at once |
| Form | Sent empty, sent with wrong values, sent right, sent while offline |
| Pointer card, counter | Pointer on and off, reduced motion on, page loaded already scrolled down |

## How
1. Run [component-check.js](component-check.js) in each state (it reads the running page) and fix every line until it says `OK`. It finds icons and arrows outside their box, cut-off text, things sticking out, raw library text, tiny tap targets, side-scroll, unlabelled fields and overlapping buttons.
2. Take a picture of each state and look at it. The script cannot judge looks.
3. **A fetched part is also compared with its source:** render it once as the library's own example shows it (`npx shadcn view <name>` prints the usage). If the part needs a wrapper, class or CSS variable that the example has and ours does not, that is the glitch.
4. Fix it where the part is **shared**, once, so every use gets the fix. Do not patch one screen.
5. List the states you opened, with the picture file, in the review file. A kind of part with no row was not checked.

Locked colors never change while fixing a glitch.
