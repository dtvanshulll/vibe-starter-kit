#!/usr/bin/env node
// Keeps the agreed colors from changing once DESIGN.md is final.
//   node design-lock.mjs lock    save the colors in DESIGN.md
//   node design-lock.mjs check   report changed colors and colors written outside the palette
//   node design-lock.mjs complete  list text roles, button states, movement and sections missing from DESIGN.md
//   node design-lock.mjs hook    Claude Code PreToolUse hook: refuse edits that change a locked color
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";

const root = resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());
const designFile = join(root, "docs", "design", "DESIGN.md");
const lockFile = join(root, "docs", "design", "design-lock.json");
const styleTypes = new Set([".css", ".scss", ".less", ".html", ".jsx", ".tsx", ".vue", ".svelte", ".js", ".ts", ".py", ".dart"]);
const skippedFolders = new Set(["node_modules", ".git", ".venv", "venv", "dist", "build", ".next", "target", ".claude", "docs", "example", "data", "__pycache__"]);

const normalise = color => {
  const value = color.trim().replace(/^["']|["']$/g, "").toLowerCase().replace(/\s+/g, "");
  return /^#[0-9a-f]{3}$/.test(value) ? "#" + [...value.slice(1)].map(digit => digit + digit).join("") : value;
};

function paletteOf(markdown) {
  const front = markdown.replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---/);
  const colors = {};
  let insideColors = false;
  for (const line of front ? front[1].split("\n") : []) {
    if (/^\S/.test(line)) insideColors = /^colors:\s*$/.test(line);
    else if (insideColors) {
      const entry = line.match(/^\s+([\w.-]+):\s*(["']?(?:#[0-9a-fA-F]{3,8}|(?:rgb|hsl|oklch)a?\([^)]*\))["']?)/);
      if (entry) colors[entry[1]] = normalise(entry[2]);
    }
  }
  return colors;
}

const readLock = () => JSON.parse(readFileSync(lockFile, "utf8"));

function brokenColors(markdown, locked) {
  const now = paletteOf(markdown);
  return Object.entries(locked)
    .filter(([name, value]) => now[name] !== value)
    .map(([name, value]) => `${name}: locked ${value}, would become ${now[name] ?? "removed"}`);
}

function variableColors(text) {
  const found = new Map();
  for (const match of text.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8}\b|(?:rgb|hsl|oklch)a?\([^)]*\))/g)) {
    if (!found.has(match[1])) found.set(match[1], []);
    found.get(match[1]).push(normalise(match[2]));
  }
  return found;
}

function changedVariables(before, after, locked) {
  const allowed = new Set(Object.values(locked));
  const next = variableColors(after);
  const problems = [];
  for (const [name, values] of variableColors(before)) {
    for (const value of values) {
      if (allowed.has(value) && !(next.get(name) ?? []).includes(value)) problems.push(`${name}: locked color ${value} would change or disappear`);
    }
  }
  return problems;
}

function* sourceFiles(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      if (!skippedFolders.has(entry.name)) yield* sourceFiles(path);
    } else if (styleTypes.has(extname(entry.name))) yield path;
  }
}

function complete() {
  const markdown = readFileSync(designFile, "utf8").replace(/\r/g, "");
  const front = markdown.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const groups = {};
  let group;
  for (const line of front.split("\n")) {
    const top = line.match(/^([\w-]+):/);
    if (top) groups[(group = top[1])] = [];
    else {
      const child = line.match(/^  ([\w.-]+):/);
      if (group && child) groups[group].push(child[1]);
    }
  }
  const missing = [];
  // A part the app truly lacks can be listed under `omitted:` with a reason
  const omitted = front.match(/^omitted:\n((?:[ \t]+.*\n?)*)/m)?.[1] ?? "";
  const need = (name, wanted) => wanted.filter(item => !groups[name]?.includes(item) && !new RegExp(`(?<![\\w-])${item}(?![\\w-])`).test(omitted)).forEach(item => missing.push(`${name}: ${item}`));
  const textRoles = groups.typography?.length ?? 0;
  if (textRoles < 8) missing.push(`typography: ${textRoles} text roles, at least 8 expected`);
  need("typography", ["body", "label", "caption"]);
  need("motion", ["state-change", "surface-enter", "surface-exit"]);
  need("components", ["button-primary", "button-primary-hover", "button-primary-pressed", "button-primary-focus", "button-primary-disabled", "button-secondary", "button-ghost", "input", "input-focus", "input-error", "list-item", "list-item-hover", "chip-success", "chip-warning", "chip-danger", "checkbox", "checkbox-checked", "tooltip", "toast", "skeleton", "dialog", "banner"]);
  for (const name of ["rounded", "spacing"]) if (!groups[name]?.length) missing.push(`${name}: no values`);
  for (const title of ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion & Micro-interaction", "Voice & Content Strategy", "Components", "Background and icons", "Do's and Don'ts"]) {
    if (!markdown.includes(`\n## ${title}`)) missing.push(`section: ${title}`);
  }
  console.log(`Missing from DESIGN.md: ${missing.length}${missing.map(item => "\n  " + item).join("")}`);
  if (missing.length) process.exitCode = 1;
}

function lock() {
  if (existsSync(lockFile)) return fail("Colors are already locked. Only the person may unlock them, by deleting docs/design/design-lock.json.");
  const colors = paletteOf(readFileSync(designFile, "utf8"));
  if (!Object.keys(colors).length) return fail("No colors found in the block at the top of DESIGN.md.");
  mkdirSync(dirname(lockFile), { recursive: true });
  writeFileSync(lockFile, JSON.stringify({ lockedOn: new Date().toISOString().slice(0, 10), colors }, null, 2) + "\n");
  console.log(`Locked ${Object.keys(colors).length} colors.`);
}

function check() {
  if (!existsSync(lockFile)) return fail("Colors are not locked yet. Run: lock");
  const { colors } = readLock();
  const broken = brokenColors(readFileSync(designFile, "utf8"), colors);
  const allowed = new Set(Object.values(colors));
  const strays = [];
  const scattered = [];
  for (const path of sourceFiles(root)) {
    const content = readFileSync(path, "utf8");
    // A generated token file defines the full color ramps, so its shades are the source and not strays
    if (content.startsWith("/* acp:tokens")) continue;
    content.split("\n").forEach((line, index) => {
      for (const match of line.matchAll(/(?<![&\w])#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
        const where = `${relative(root, path)}:${index + 1} ${match[0]}`;
        if (!allowed.has(normalise(match[0]))) strays.push(where);
        else if (!/^\s*--[\w-]+\s*:/.test(line)) scattered.push(where);
      }
    });
  }
  const show = (title, list) => console.log(`${title}: ${list.length}${list.slice(0, 40).map(item => "\n  " + item).join("")}`);
  show("Locked colors changed in DESIGN.md", broken);
  show("Colors that are not in DESIGN.md", strays);
  show("Palette colors typed directly instead of through a shared variable", scattered);
  if (broken.length) process.exitCode = 1;
}

function hook() {
  if (!existsSync(lockFile)) return;
  const request = JSON.parse(readFileSync(0, "utf8"));
  const input = request.tool_input ?? {};
  const { colors } = readLock();
  if (typeof input.command === "string") {
    const guarded = String.raw`["']?[^\s"';|&]*(?:design-lock\.json|\bDESIGN\.md|docs[\\/]design[\\/]?(?=["\'\s;|&]|$))`;
    const redirected = new RegExp(String.raw`>\s*` + guarded);
    const writer = /^(?:rm|mv|cp|del|tee|truncate|sed\s+(?:\S+\s+)*-i\S*|Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Copy-Item|Clear-Content)\b/;
    const named = new RegExp(guarded);
    // Judged one command at a time, so naming the file in a commit message is not mistaken for writing to it
    const writes = input.command.split(/&&|\|\||;|\n|\|/).map(part => part.trim())
      .some(part => redirected.test(part) || (writer.test(part) && named.test(part)));
    if (writes) refuse(["a command would write to or remove DESIGN.md or the color lock"]);
    const handoff = input.command.split(/&&|\|\||;|\n|\|/).some(part => /^\S*(?:python[\d.]*|py)(?:\.exe)?\b.*handoff\.py/.test(part.trim()) && !part.includes("--dry-run"));
    if (handoff) refuse(["the palette hand-off would rewrite the colors in DESIGN.md. Use --dry-run to see what would differ"]);
    return;
  }
  if (!input.file_path) return;
  const target = resolve(root, input.file_path);
  const same = other => target.toLowerCase() === other.toLowerCase();
  if (same(lockFile)) return refuse(["the color lock itself may only be removed by the person"]);
  const before = existsSync(target) ? readFileSync(target, "utf8").replace(/\r/g, "") : "";
  let after = before;
  if (typeof input.content === "string") after = input.content;
  for (const edit of input.edits ?? (typeof input.old_string === "string" ? [input] : [])) {
    after = edit.replace_all ? after.split(edit.old_string).join(edit.new_string) : after.replace(edit.old_string, () => edit.new_string);
  }
  const problems = same(designFile) ? brokenColors(after, colors) : styleTypes.has(extname(target)) ? changedVariables(before, after, colors) : [];
  if (problems.length) refuse(problems);
}

function refuse(problems) {
  console.error("Blocked: the colors are final.\n" + problems.map(problem => "- " + problem).join("\n") +
    "\nTell the person what you wanted to change and why. Adding new things is fine. Only they can unlock, by deleting docs/design/design-lock.json.");
  process.exit(2);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

const action = { lock, check, complete, hook }[process.argv[2]];
if (action) action();
else fail("Use: lock, check, complete or hook");
