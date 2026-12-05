#!/usr/bin/env node
// Find real icons and save them into the project, using the free Iconify service (no key needed).
//   node icons.mjs search trash              names that match, from Lucide
//   node icons.mjs search trash --set tabler
//   node icons.mjs get trash-2 plus search   save SVG files into static/icons
//   node icons.mjs get trash-2 --set tabler --out public/icons
import { mkdirSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const service = "https://api.iconify.design";
const root = resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());
const words = process.argv.slice(2);
const option = (name, fallback) => {
  const index = words.indexOf("--" + name);
  return index === -1 ? fallback : words.splice(index, 2)[1];
};
const set = option("set", "lucide");
const folder = resolve(root, option("out", "static/icons"));
const [action, ...names] = words;

// Thrown rather than exiting at once: Windows crashes if Node exits while a connection is closing
function fail(message) {
  throw new Error(message);
}

async function ask(path) {
  const response = await fetch(service + path, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) fail(`The icon service answered ${response.status}.`);
  return response.text();
}

try {
  // Names go into file paths and web addresses, so only plain icon names are accepted
  const plain = name => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name);
  if (!plain(set) || relative(root, folder).startsWith("..")) fail("Use a plain set name and a folder inside this project.");

  if (action === "search" && names.length) {
    const found = JSON.parse(await ask(`/search?prefix=${set}&limit=32&query=${encodeURIComponent(names.join(" "))}`));
    console.log(found.icons.length ? found.icons.map(name => name.split(":")[1]).join("\n") : "Nothing found. Try another word.");
  } else if (action === "get" && names.length) {
    mkdirSync(folder, { recursive: true });
    for (const name of names) {
      if (!plain(name)) fail(`Not an icon name: ${name}`);
      const svg = await ask(`/${set}/${name}.svg`);
      const safe = svg.startsWith("<svg") && !/<script|<foreignObject|\son\w+=|href\s*=\s*["'](?!#)/i.test(svg);
      if (!safe) fail(`No safe icon called ${set}:${name}. Search first.`);
      writeFileSync(join(folder, `${name}.svg`), svg + "\n");
      console.log(`saved ${relative(root, join(folder, `${name}.svg`))}`);
    }
    const info = JSON.parse(await ask(`/collection?prefix=${set}&info=true`)).info;
    console.log(`License of ${set}: ${info?.license?.title ?? "unknown, check before use"}. Note it in docs/stack.md.`);
  } else {
    fail("Use: search <words>  or  get <name...>   options: --set lucide  --out static/icons");
  }
} catch (exception) {
  console.error(exception.message);
  process.exitCode = 1;
}
