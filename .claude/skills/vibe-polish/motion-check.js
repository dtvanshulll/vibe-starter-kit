// Measures movement in the RUNNING page, not in the source code.
// Use: open the page at 1366 wide, run this whole file as one expression in any browser tool
// (Playwright evaluate, agent-browser eval, DevTools console) RIGHT AFTER LOAD, before scrolling:
// scroll-reveal sections only show as "waiting" until they have been scrolled into view.
(async () => {
  const visible = (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== "hidden";
  const clickable = [...document.querySelectorAll("a[href], button, summary, input:not([type=hidden]), select, textarea, [role=button], [role=tab]")].filter(visible);
  const seconds = (value) => value.split(",").some((part) => parseFloat(part) > 0);
  const withTransition = clickable.filter((element) => seconds(getComputedStyle(element).transitionDuration));
  const usesAll = withTransition.filter((element) => getComputedStyle(element).transitionProperty.split(",").map((part) => part.trim()).includes("all"));
  const missing = clickable
    .filter((element) => !withTransition.includes(element))
    .map((element) => `${element.tagName.toLowerCase()} "${(element.textContent || element.name || "").trim().slice(0, 24)}"`);

  const flatten = (rules) => [...rules].flatMap((rule) => (rule.cssRules ? [rule, ...flatten(rule.cssRules)] : [rule]));
  const rules = flatten([...document.styleSheets].flatMap((sheet) => {
    try { return [...sheet.cssRules]; } catch { return []; }
  }));
  const keyframes = rules.filter((rule) => rule.type === CSSRule.KEYFRAMES_RULE).length;
  const reducedMotion = rules.filter((rule) => rule.media && /prefers-reduced-motion/.test(rule.media.mediaText)).length;
  const ambientLoops = document.getAnimations().filter((animation) => animation.effect && animation.effect.getTiming().iterations === Infinity).length;

  const firstScreen = window.innerHeight;
  const waitingToReveal = [...document.querySelectorAll("body *")].filter((element) => {
    const box = element.getBoundingClientRect();
    return box.height > 0 && box.top + window.scrollY > firstScreen && Number(getComputedStyle(element).opacity) < 0.05;
  }).length;
  const sections = document.querySelectorAll("section, main > div > div").length;

  const problems = [];
  const share = clickable.length ? Math.round((100 * withTransition.length) / clickable.length) : 100;
  if (share < 90) problems.push(`Only ${withTransition.length} of ${clickable.length} visible clickable things have a transition time above 0 (${share}%). Missing: ${missing.slice(0, 8).join("; ")}`);
  if (usesAll.length) problems.push(`${usesAll.length} clickable things use "transition: all". Name the properties (color, background-color, transform, box-shadow)`);
  if (!keyframes && !waitingToReveal) problems.push("No entrance animation and nothing waits to reveal on scroll (was this run before scrolling?)");
  if (sections > 2 && waitingToReveal < Math.min(sections - 1, 3)) problems.push(`Only ${waitingToReveal} elements below the first screen wait to reveal; the page has about ${sections} sections (was this run before scrolling?)`);
  if (!reducedMotion) problems.push("No prefers-reduced-motion rule found (a JavaScript motion library with its own reduced-motion setting is fine: say so in the review)");

  return JSON.stringify({ clickable: clickable.length, withTransition: withTransition.length, keyframes, waitingToReveal, ambientLoops, reducedMotion, problems, result: problems.length ? "FIX" : "OK", note: "Hover, press, header reaction, counters and pointer response are checked by hand; this script cannot see them." }, null, 1);
})()
