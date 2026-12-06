// Measures movement in the RUNNING page, not in the source code.
// Use: open the page at 1366 wide, run this whole file as one expression in any browser tool
// (Playwright evaluate, agent-browser eval, DevTools console). It returns a plain report.
(async () => {
  const clickable = [...document.querySelectorAll("a, button, summary, input, select, textarea, [role=button], [role=tab]")];
  const seconds = (value) => value.split(",").some((part) => parseFloat(part) > 0);
  const withTransition = clickable.filter((element) => seconds(getComputedStyle(element).transitionDuration));
  const usesAll = clickable.filter((element) => getComputedStyle(element).transitionProperty === "all");
  const missing = clickable
    .filter((element) => !withTransition.includes(element))
    .map((element) => `${element.tagName.toLowerCase()} "${(element.textContent || element.name || "").trim().slice(0, 24)}"`);

  const rules = [...document.styleSheets].flatMap((sheet) => {
    try { return [...sheet.cssRules]; } catch { return []; }
  });
  const flat = rules.flatMap((rule) => (rule.cssRules ? [rule, ...rule.cssRules] : [rule]));
  const keyframes = flat.filter((rule) => rule.type === CSSRule.KEYFRAMES_RULE).length;
  const reducedMotion = flat.filter((rule) => rule.media && /prefers-reduced-motion/.test(rule.media.mediaText)).length;

  const firstScreen = window.innerHeight;
  const waitingToReveal = [...document.querySelectorAll("main *, section")].filter((element) => {
    const box = element.getBoundingClientRect();
    return box.top + window.scrollY > firstScreen && Number(getComputedStyle(element).opacity) < 0.99;
  }).length;
  const sections = document.querySelectorAll("main section, main > div > div").length;

  const problems = [];
  const share = clickable.length ? Math.round((100 * withTransition.length) / clickable.length) : 100;
  if (share < 90) problems.push(`Only ${withTransition.length} of ${clickable.length} clickable things have a transition time above 0 (${share}%). Missing: ${missing.slice(0, 8).join("; ")}`);
  if (usesAll.length) problems.push(`${usesAll.length} clickable things use "transition: all". Name the properties (color, background-color, transform, box-shadow)`);
  if (!keyframes && !waitingToReveal) problems.push("No entrance animation and nothing waits to reveal on scroll");
  if (sections > 2 && waitingToReveal < Math.min(sections - 1, 3)) problems.push(`Only ${waitingToReveal} elements below the first screen wait to reveal; the page has about ${sections} sections. Reveal each one`);
  if (!reducedMotion) problems.push("No prefers-reduced-motion rule");

  return JSON.stringify({ clickable: clickable.length, withTransition: withTransition.length, keyframes, waitingToReveal, reducedMotion, problems, result: problems.length ? "FIX" : "OK" }, null, 1);
})()
