#!/usr/bin/env node
// Claude Code PreToolUse hook: refuse package installs that would land outside the project.
// npm, pnpm, yarn and bun walk up to a parent folder when the current one has no package.json.
import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";

const request = JSON.parse(readFileSync(0, "utf8"));
const command = request.tool_input?.command;
if (typeof command !== "string") process.exit(0);

const root = resolve(process.env.CLAUDE_PROJECT_DIR || request.cwd || process.cwd());
const toNative = path => path.replace(/^\/([a-zA-Z])\//, "$1:/");
const inside = folder => {
  const path = relative(root, folder);
  return path === "" || (!path.startsWith("..") && !isAbsolute(path));
};

let folder = resolve(request.cwd || root);
for (const part of command.split(/&&|\|\||;|\n|\|/).map(text => text.trim())) {
  const move = part.match(/^(?:cd|pushd|Set-Location)\s+(?:"([^"]+)"|'([^']+)'|(\S+))/);
  if (move) {
    folder = resolve(folder, toNative(move[1] ?? move[2] ?? move[3]));
    continue;
  }
  const words = part.split(/\s+/);
  const tool = words[0]?.replace(/\.(cmd|exe)$/, "");
  if (["npm", "pnpm", "yarn", "bun"].includes(tool) && ["install", "i", "add", "ci", "uninstall", "remove", "rm", "update", "up", "dedupe", "prune", "link"].includes(words[1])) {
    if (words.some(word => word === "-g" || word === "--global" || word === "--location=global")) refuse("it installs for the whole computer");
    const prefix = part.match(/--prefix[= ](?:"([^"]+)"|'([^']+)'|(\S+))/);
    const target = prefix ? resolve(folder, toNative(prefix[1] ?? prefix[2] ?? prefix[3])) : folder;
    if (!inside(target)) refuse(`it would run in ${target}, outside this project`);
    if (!existsSync(join(target, "package.json"))) refuse(`${target} has no package.json, so the tool would change a parent folder instead. Create one there first`);
  }
  const pip = part.match(/^(\S*?)(?:pip3?(?:\.exe)?|python[\d.]*(?:\.exe)?\s+-m\s+pip)\s+(?:install|uninstall)\b/);
  if (pip && !/venv/i.test(pip[1])) refuse("pip outside a virtual environment changes the whole computer. Use the project's .venv, for example .venv/Scripts/python -m pip");
}

function refuse(reason) {
  console.error(`Blocked: ${reason}.\nInstall only inside this project. If an outside install is really needed, tell the person and let them run it.`);
  process.exit(2);
}
