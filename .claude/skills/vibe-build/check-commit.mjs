#!/usr/bin/env node
// Run before every task commit, with the files staged (git add -A).
//   node .claude/skills/vibe-build/check-commit.mjs
// Exit code 1 and a list of reasons when the commit should not be made.
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).split("\n").map((line) => line.trim()).filter(Boolean);
const staged = git("diff", "--cached", "--name-only");
const problems = [];

if (!staged.length) problems.push("Nothing is staged. Run `git add -A` first.");

const junk = staged.filter((name) => /(^|\/)\.[\w.-]*\.log$|(^|\/)[\w.-]+\.log$|\.tmp$|\.bak$|^\.shots\/|^test-results\/|^playwright-report\/|(^|\/)dbg[-\w]*\.(m?[jt]s|cjs)$/i.test(name));
if (junk.length) problems.push(`Do not commit these (logs, pictures, debug files). Delete them or add them to .gitignore: ${junk.slice(0, 8).join(", ")}`);

const touchesCode = staged.some((name) => /^(src|app|tests?|lib|components|pages|supabase|server)\//.test(name) || /\.(tsx?|jsx?|py|dart|vue|svelte)$/.test(name));
const need = ["docs/progress.md", "docs/log.md"].filter((name) => !staged.includes(name));
if (touchesCode && need.length) problems.push(`The documents go in the same commit as the code. Not staged: ${need.join(", ")}`);

const addsFiles = git("diff", "--cached", "--name-only", "--diff-filter=ADR").some((name) => /^src\//.test(name));
if (addsFiles && !staged.includes("docs/structure.md")) problems.push("Files were added, moved or removed under src/ but docs/structure.md is not staged");

for (const secret of staged.filter((name) => /(^|\/)\.env($|\.)/.test(name) && !name.endsWith(".example"))) problems.push(`Secret file staged: ${secret}`);

try {
  execFileSync("npm", ["run", "test", "--silent"], { stdio: "pipe", shell: true });
} catch (error) {
  problems.push("The test command fails. A task is done only when its tests pass. First lines: " + String(error.stdout || error.stderr || "").split("\n").filter(Boolean).slice(0, 4).join(" | "));
}

if (problems.length) {
  console.log("DO NOT COMMIT YET:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log("OK to commit: " + staged.length + " files staged.");
