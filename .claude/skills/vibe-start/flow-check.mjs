#!/usr/bin/env node
// Compares a project with the kit's expected flow (docs/flow.md in the kit): which step left its files.
//   node .claude/skills/vibe-start/flow-check.mjs        run from the project root
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const has = (path) => existsSync(join(root, path));
const folderHas = (folder, pattern) => has(folder) && readdirSync(join(root, folder)).some((name) => pattern.test(name));
const text = (path) => (has(path) ? readFileSync(join(root, path), "utf8") : "");
const designLocked = has("docs/design/design-lock.json");
const hasServer = /api\/|route\.|server|database|supabase|email/i.test(text("docs/requirements.md") + text("docs/stack.md"));

let commits = [];
try { commits = execFileSync("git", ["log", "--pretty=%s"], { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean); } catch { /* not a git folder */ }

const steps = [
  ["setup", has("docs/progress.md") && has("CLAUDE.md")],
  ["idea", has("docs/goal.md")],
  ["stack", has("docs/stack.md")],
  ["docs", has("docs/requirements.md") && has("docs/architecture.md") && has("docs/structure.md") && has("docs/log.md") && has("docs/testing/plan.md")],
  ["docs: backend plan", !hasServer || has("docs/backend.md")],
  ["design", has("docs/design/DESIGN.md") && has("docs/design/screens.md") && designLocked],
  ["design: pictures source", has("docs/design/images.md") || !has("docs/design/screens.md")],
  ["pick", /Ready parts/i.test(text("docs/tasks.md"))],
  ["plan", has("docs/tasks.md")],
  ["build: one commit per task", commits.filter((subject) => /^(feat|fix|chore)/.test(subject)).length >= 3],
  ["polish", folderHas("docs/design", /^review-.*\.md$/)],
  ["test", folderHas("docs/testing", /report.*\.md$/i)],
  ["audit", folderHas("docs/audits", /audit\.md$/)],
];
const rows = steps.map(([name, done]) => `${done ? "same     " : "DIFFERENT"}  ${name}`);
console.log(rows.join("\n"));
console.log(`\ncommits: ${commits.length}. Each step above shows whether it left its files; see docs/flow.md in the kit for the expected flow.`);
