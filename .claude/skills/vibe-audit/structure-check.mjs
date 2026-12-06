#!/usr/bin/env node
// Checks that the project layout is organised and that docs/structure.md matches it.
//   node .claude/skills/vibe-audit/structure-check.mjs        run from the project root
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";

const root = resolve(process.cwd());
const sourceTypes = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".vue", ".svelte", ".py", ".dart", ".css"]);
const skippedFolders = new Set(["node_modules", ".git", ".next", "dist", "build", ".venv", "venv", "target", "__pycache__", ".claude", "rules", "docs", "example", "mcp", "prompts", "licenses", ".shots", ".scaffold-tmp", "transitions", "coverage"]);
const longFile = 300;
const handWrittenLimit = 300;

function* walk(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      if (!skippedFolders.has(entry.name)) yield* walk(path);
    } else yield path;
  }
}


function* walk2(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) yield* walk2(path);
    else yield path;
  }
}
const files = [...walk(root)].map((path) => relative(root, path).replaceAll("\\", "/"));
const docFiles = existsSync(join(root, "docs")) ? [...walk2(join(root, "docs"))].map((path) => relative(root, path).replaceAll("\\", "/")) : [];
const source = files.filter((path) => sourceTypes.has(extname(path)));
const findings = [];
const note = (kind, detail) => findings.push({ kind, detail });

// 1. The map against the real files
const mapPath = join(root, "docs", "structure.md");
if (!existsSync(mapPath)) note("no-map", "docs/structure.md is missing");
else {
  const map = readFileSync(mapPath, "utf8");
  const mentioned = [...map.matchAll(/[\w@.\[\]()-]+(?:\/[\w@.\[\]()-]+)*\.(?:tsx?|jsx?|mjs|css|vue|svelte|py|dart|sql|json|md)\b/g)].map((match) => match[0]).filter((name) => !name.includes("*"));
  const named = new Set(mentioned);
  const configFiles = /^(eslint\.config|next-env|next\.config|vitest\.config|vite\.config|tailwind\.config|postcss\.config|tsconfig|package|package-lock|components)\b/;
  for (const path of source) {
    if (path.endsWith(".test.ts") || path.endsWith(".test.tsx") || path.includes("/ui/") || configFiles.test(basename(path))) continue;
    if (![...named].some((name) => path === name || path.endsWith("/" + name) || basename(path) === name)) note("file-not-in-map", `${path} is not in docs/structure.md`);
  }
  for (const name of named) {
    if (name.includes("/") && !name.includes("[") && ![...files, ...docFiles].some((path) => path === name || path.endsWith("/" + name))) note("map-points-nowhere", `docs/structure.md lists ${name}, which does not exist`);
  }
}

// 2. Long files and mixed jobs
for (const path of source) {
  const lines = readFileSync(join(root, path), "utf8").split("\n").length;
  if (lines > longFile) note("long-file", `${path}: ${lines} lines. Fetched library parts are fine if untouched; hand-written files over ${handWrittenLimit} lines should be split by job`);
}

// 3. Same name in two places, folders that hold one file, loose files at the top of src
const byName = new Map();
for (const path of source) {
  const name = basename(path).toLowerCase();
  byName.set(name, [...(byName.get(name) ?? []), path]);
}
for (const [name, paths] of byName) {
  if (paths.length > 1 && !/^(page|layout|route|index|globals|loading|error|not-found)\./.test(name)) note("same-name-twice", `${name}: ${paths.join(", ")}`);
}
const folders = new Map();
for (const path of source) {
  const folder = path.split("/").slice(0, -1).join("/");
  folders.set(folder, (folders.get(folder) ?? 0) + 1);
}
for (const [folder, count] of folders) {
  if (folder && count > 25) note("crowded-folder", `${folder} holds ${count} files; group them by screen or job`);
}

// 4. Things that should not be in the project folder
for (const path of files) {
  if (/\.(png|jpe?g|webp|gif)$/i.test(path) && !path.startsWith("public/") && !path.startsWith("src/") && !path.startsWith("docs/")) note("loose-picture", `${path} sits outside public/ or src/`);
  if (/(^|\/)(tmp|temp|copy|old|backup|new)[-_.]/i.test(path) || /\(\d+\)\./.test(path)) note("leftover-file", `${path} looks like a leftover`);
}
if (!existsSync(join(root, ".gitignore"))) note("no-gitignore", ".gitignore is missing");

console.log(JSON.stringify({ sourceFiles: source.length, findings, result: findings.length ? "REVIEW" : "OK" }, null, 1));
