// Approximate scan of how much movement a web project has. Usage: node motion-scan.mjs [folder, default src]
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.argv[2] ?? "src";
const codeExtensions = new Set([".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".astro", ".html", ".css"]);

function listFiles(folder) {
  return readdirSync(folder).flatMap((name) => {
    if (name === "node_modules" || name.startsWith(".")) return [];
    const path = join(folder, name);
    return statSync(path).isDirectory() ? listFiles(path) : codeExtensions.has(extname(path)) ? [path] : [];
  });
}

const text = listFiles(root).map((path) => readFileSync(path, "utf8")).join("\n");

const interactiveStart = /<(button|a|Link|input|select|textarea|summary)\b/g;
const feedback = /hover:|:hover|active:|:active|transition|animate-|animation/;
let interactive = 0;
let withFeedback = 0;
for (const match of text.matchAll(interactiveStart)) {
  interactive += 1;
  const region = text.slice(match.index, match.index + 700).split(/\n\s*<(?!\/)/)[0];
  if (feedback.test(region)) withFeedback += 1;
}

const checks = {
  "keyframes or animate classes": (text.match(/@keyframes|animate-\[|animate-[a-z]|animation:/g) ?? []).length,
  "scroll reveal (IntersectionObserver, view timeline or an animation library)": (text.match(/IntersectionObserver|animation-timeline|framer-motion|from ["']motion|from ["']gsap|auto-animate|from ["']aos/g) ?? []).length,
  "reduced motion respected": (text.match(/prefers-reduced-motion|motion-reduce|motion-safe/g) ?? []).length,
  "open/close of panels (details, dialog, menus) with transition": (text.match(/<details|<dialog|aria-expanded/g) ?? []).length,
};

const coverage = interactive ? Math.round((100 * withFeedback) / interactive) : 100;
const problems = [];
if (coverage < 80) problems.push(`Only ${withFeedback} of ${interactive} clickable things show hover, press or transition feedback (${coverage}%). Aim for every one.`);
if (!checks["keyframes or animate classes"]) problems.push("No entrance or appear animation anywhere.");
if (!checks["scroll reveal (IntersectionObserver, view timeline or an animation library)"]) problems.push("Nothing reveals as you scroll. Long pages feel flat without it.");
if (!checks["reduced motion respected"]) problems.push("Reduced-motion setting is not respected.");

console.log(`Clickable elements: ${interactive}, with feedback: ${withFeedback} (${coverage}%)`);
for (const [name, count] of Object.entries(checks)) console.log(`${name}: ${count}`);
console.log(problems.length ? `\nTo fix:\n- ${problems.join("\n- ")}` : "\nMovement looks adequate. Still check it by hand: hover, press, scroll.");
process.exit(problems.length ? 1 : 0);
