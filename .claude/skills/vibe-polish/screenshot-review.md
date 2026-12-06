# Look at it, then fix what you see

Code that passes tests can still look average. This review is **required** after every screen is built, and again before the audit. It has an output file, so skipping it shows.

## 1. Take the pictures
Start a **fresh** build of the app and confirm the page is the current one (a heading you just wrote is on it); a server left from earlier shows old pages. Save pictures in `.shots/` (git-ignored, never committed). Stop only the server you started, by its port or process id; never kill programs by name.

**Scroll the whole page slowly first** (a few steps down, then back up) so reveal-on-scroll sections have appeared; a full-page picture taken without scrolling shows them blank. Take the 1366 picture with the pointer still, then look at the first screen again for the hover and ambient effects.

Run the app. For every screen take a full-page picture at **390 wide** (phone) and **1366 wide** (laptop), with whatever browser tool you have. No browser tool: say so in one line, then ask the person to send pictures, or to run one command you give them.

## 2. Open and look at every picture
Do not judge from code. Open the image files and look. **If you cannot see pictures** (the image tool fails): say so, do the measurements, mark the review "not looked at", and show the pictures to the person for a yes. It does not count as passed until a picture has been looked at.

Answer in this order:
1. **Five seconds:** from the first screen alone, can a stranger tell what this is, who it is for and what to do next? If not, the first screen is wrong
2. **Use of width:** on the laptop picture, is more than half the width empty, or is it the phone layout stretched? Prices, features, steps and timetables sit side by side on a laptop; text blocks stay narrow
3. **One strong idea at the top:** a first screen with only a title, one line and a button is a failure. It needs a big visual idea from `docs/design/screens.md`: large type, a photo or picture area, a bold shape, a product view
4. **Rhythm:** do sections look different from each other (background, width, density, alignment), or is it one card style repeated down the page?
5. **Hierarchy and space:** [visual hierarchy](visual-hierarchy.md) and [space and focus](space-and-focus.md)
6. **Generic signs:** go through [the signs of generic design](../vibe-design/design-rules/unslop/signs.md). Open it; list every sign that appears
7. **Strict checklist:** open [Hallmark's gates](../vibe-design/design-rules/hallmark/gates.md), read only the headings for colour, type, layout and motion, and check the ones that apply
8. **Matches the design file:** colors, fonts, shapes from `docs/design/DESIGN.md`. For `docs/design/screens.md`, make a table with **one row per line of the plan** (first-screen idea, laptop layout, rhythm, pictures, movement, the words) and mark each *met* or *not met* against the picture. Every *not met* is a defect to fix, not a note
9. **Web guidelines:** go through [Vercel's web interface guidelines](web-interface-guidelines.md) (keyboard, forms, focus, animation, layout, content, performance) and list every rule broken. Then measure with [web-vitals.md](web-vitals.md)
10. **Frame and pictures:** the header, the call-to-action band and the footer exist as planned and are complete (links, contact, hours, repeat button). Every picture is real (own photo or licensed stock from [images.md](../vibe-design/images.md)), sharp, not stretched, and no grey placeholder is left
11. **Type for impact:** big and small sizes clearly apart, an accent word styled the same way each time, no timid headline
12. **Details:** cut-off tags, overlapping text, tiny tap targets (under 44 px on a phone), unreadable contrast, placeholder pictures that look broken instead of intended

## 2b. Parts, states and errors (required)
Follow [component-states.md](component-states.md): open every kind of part in every state, run [component-check.js](component-check.js) in each, send every form empty and with wrong values, and read the screen. Then read the **dev server output and the browser console** for each page and fix every warning and error. Add a row for each to the review.

## 3. Write the review
Save `docs/design/review-YYYY-MM-DD-N.md` (N counts reviews that day). Every row cites the picture file it came from, and "not looked at" is a failing row, not a pass: a table of screen, width, defect and fix. Say "none" only after you looked at each picture. Include the results of [component-check.js](component-check.js), the empty-form test, the terminal and console reading, and [motion-check.js](motion-check.js) (see [movement rules](../../../rules/animation.md)).

## 4. Fix, shoot again, look again
Fix the defects, take the pictures again and repeat, up to three rounds. Defects left after round three go in the review file and in your message to the person; ask what to do. Name the file `review-YYYY-MM-DD-N.md` (N counts reviews that day). Locked colors never change; fix with layout, type, spacing, imagery and motion.

## 5. Show the person
Show the final phone and laptop pictures and the list of what was fixed.
