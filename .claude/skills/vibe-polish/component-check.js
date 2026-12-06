// Finds glitches in the RUNNING page that a design skill or a code read will not see:
// icons sitting outside their control, text cut off, things sticking out of their box,
// raw library or validation text shown to people, tiny tap targets, side-scroll, broken images.
// Use: open the page, run this whole file as one expression (Playwright evaluate, DevTools console).
// Run it at 390 wide AND 1366 wide, and run it again after every state you open or trigger:
// dropdown open, form sent empty, form sent with wrong values, dialog open, menu open.
(async () => {
  const visible = (element) => {
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return box.width > 2 && box.height > 2 && style.visibility !== "hidden" && style.display !== "none" && Number(style.opacity) > 0;
  };
  const label = (element) => {
    const text = (element.getAttribute("aria-label") || element.textContent || element.name || element.id || "").trim().replace(/\s+/g, " ").slice(0, 28);
    return `${element.tagName.toLowerCase()}${element.className && typeof element.className === "string" ? "." + element.className.split(" ")[0] : ""} "${text}"`;
  };
  const outside = (inner, outer, slack = 1.5) =>
    inner.left < outer.left - slack || inner.right > outer.right + slack || inner.top < outer.top - slack || inner.bottom > outer.bottom + slack;
  const problems = [];
  const add = (kind, element, detail) => problems.push({ kind, where: label(element), detail });

  // 1. Icons and arrows that sit outside the control they belong to (a select arrow in the margin)
  for (const icon of document.querySelectorAll("svg, img[alt=''], [data-icon]")) {
    if (!visible(icon)) continue;
    const control = icon.closest("button, select, input, a, [role=button], [role=combobox], summary, label, li, td");
    const holder = control || icon.parentElement;
    if (!holder) continue;
    const box = icon.getBoundingClientRect();
    const holderBox = holder.getBoundingClientRect();
    if (outside(box, holderBox)) add("icon-outside-its-box", icon, `icon is ${Math.round(box.right - holderBox.right)}px past the right edge and ${Math.round(box.bottom - holderBox.bottom)}px past the bottom of ${label(holder)}`);
  }
  // A select or dropdown that hides its native arrow must show one of its own, inside its box
  for (const select of document.querySelectorAll("select")) {
    if (!visible(select)) continue;
    const style = getComputedStyle(select);
    const hidesArrow = style.appearance === "none" || style.webkitAppearance === "none";
    const wrapper = select.parentElement;
    const hasOwnArrow = wrapper && [...wrapper.querySelectorAll("svg, [data-icon]")].some((icon) => visible(icon) && !outside(icon.getBoundingClientRect(), select.getBoundingClientRect()));
    if (hidesArrow && !hasOwnArrow && !style.backgroundImage.includes("url")) add("select-without-arrow", select, "native arrow hidden and no arrow is drawn inside the box (it is missing or sits outside it)");
  }

  // 2. Text cut off, and children sticking out of their parent
  for (const element of document.querySelectorAll("body *")) {
    if (!visible(element)) continue;
    const style = getComputedStyle(element);
    const clips = ["hidden", "clip"].includes(style.overflowX);
    const hasText = [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim());
    if (hasText && clips && element.scrollWidth > element.clientWidth + 2 && style.textOverflow !== "ellipsis") add("text-cut-off", element, `${element.scrollWidth}px of text in ${element.clientWidth}px`);
    if (style.position === "static" || style.position === "relative") {
      const parent = element.parentElement;
      if (!parent || parent === document.body || parent === document.documentElement) continue;
      const parentStyle = getComputedStyle(parent);
      if (["hidden", "clip", "auto", "scroll"].includes(parentStyle.overflowX)) continue;
      if (element.getBoundingClientRect().right > parent.getBoundingClientRect().right + 2 && parent.getBoundingClientRect().width > 0 && element.tagName !== "BR") add("sticks-out-of-parent", element, `${Math.round(element.getBoundingClientRect().right - parent.getBoundingClientRect().right)}px past ${label(parent)}`);
    }
  }
  const viewWidth = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > viewWidth + 1) {
    const culprit = [...document.querySelectorAll("body *")].find((element) => visible(element) && element.getBoundingClientRect().right > viewWidth + 1);
    add("page-scrolls-sideways", document.body, `page is ${document.documentElement.scrollWidth}px in a ${viewWidth}px window${culprit ? "; first wide thing: " + label(culprit) : ""}`);
  }

  // 3. Raw library, validation or code text shown to people
  const leak = /\b(too small|too big|expected (string|number|object|array)|invalid_type|invalid input|zod|string must|number must|required at|at least \d+ character|>=\s?\d|<=\s?\d|undefined|\[object|NaN|null\b|stack|exception|ECONN|ENOENT|SQLSTATE|violates|syntax error|TypeError|ReferenceError|Unexpected token|Cannot read|NEXT_|supabase|postgres)\b/i;
  const shown = document.body.innerText.split("\n").map((line) => line.trim()).filter(Boolean);
  for (const line of shown) {
    if (leak.test(line) && line.length < 220) problems.push({ kind: "raw-text-shown", where: "page text", detail: line });
  }

  // 4. Tap and click targets, labels, broken images
  const touch = viewWidth < 700;
  const minimum = touch ? 44 : 24;
  for (const control of document.querySelectorAll("a[href], button, [role=button], input:not([type=hidden]), select, textarea, summary")) {
    if (!visible(control)) continue;
    const box = control.getBoundingClientRect();
    const inline = control.tagName === "A" && getComputedStyle(control).display === "inline" && control.closest("p, li");
    if (!inline && (box.height < minimum - 1 || box.width < minimum - 1) && control.type !== "checkbox" && control.type !== "radio") add("target-too-small", control, `${Math.round(box.width)}x${Math.round(box.height)}px, needs ${minimum}`);
    if (/input|select|textarea/i.test(control.tagName) && !control.labels?.length && !control.getAttribute("aria-label") && !control.getAttribute("aria-labelledby")) add("field-without-label", control, "no label tied to it");
    if (control.tagName === "BUTTON" && !control.textContent.trim() && !control.getAttribute("aria-label") && !control.getAttribute("aria-labelledby") && !control.title) add("icon-button-without-name", control, "no text and no aria-label");
  }
  const wordOnly = [...document.querySelectorAll("a[href], button")].filter((control) => visible(control) && control.textContent.trim() && !control.querySelector("svg, img") && (control.className + "").match(/btn|button|cta|rounded-full|bg-/i));
  if (wordOnly.length) problems.push({ kind: "buttons-without-icon", where: "page", detail: `${wordOnly.length} styled buttons have words only: ${wordOnly.slice(0, 6).map((control) => '"' + control.textContent.trim().slice(0, 20) + '"').join(", ")}. If the design has icons, main buttons get one beside the words.` });
  for (const picture of document.querySelectorAll("img")) {
    if (visible(picture) && picture.complete && picture.naturalWidth === 0) add("broken-image", picture, picture.currentSrc);
  }
  // 5. Two clickable things on top of each other
  const clickable = [...document.querySelectorAll("a[href], button, [role=button]")].filter(visible);
  for (let first = 0; first < clickable.length; first++) {
    for (let second = first + 1; second < clickable.length; second++) {
      const a = clickable[first], b = clickable[second];
      if (a.contains(b) || b.contains(a)) continue;
      const boxA = a.getBoundingClientRect(), boxB = b.getBoundingClientRect();
      const overlapX = Math.min(boxA.right, boxB.right) - Math.max(boxA.left, boxB.left);
      const overlapY = Math.min(boxA.bottom, boxB.bottom) - Math.max(boxA.top, boxB.top);
      if (overlapX > 6 && overlapY > 6) add("clickables-overlap", a, `covers ${label(b)} by ${Math.round(overlapX)}x${Math.round(overlapY)}px`);
    }
  }

  // 6. Open parts: a menu or dialog that is open must be inside the screen
  for (const open of document.querySelectorAll("[role=listbox], [role=menu], [role=dialog], [data-state=open], [open]")) {
    if (!visible(open)) continue;
    const box = open.getBoundingClientRect();
    if (box.left < -1 || box.right > viewWidth + 1) add("open-part-off-screen", open, `${Math.round(box.left)} to ${Math.round(box.right)} in a ${viewWidth}px window`);
  }

  const unique = [...new Map(problems.map((item) => [item.kind + item.where + item.detail, item])).values()];
  return JSON.stringify({ width: viewWidth, problems: unique.slice(0, 40), count: unique.length, result: unique.length ? "FIX" : "OK", note: "Run again after each opened or triggered state. Open every dropdown, press every submit empty and with wrong values, and look at the picture too: this script cannot judge looks." }, null, 1);
})()
