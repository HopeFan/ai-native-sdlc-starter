// Summarises the coding agent's session logs for one branch, for docs/IMPROVE.md step 1.
//   node scripts/session-log-report.mjs <branch> [--project <folder>] [--exclude <session id>]
// Reads ~/.claude/projects/<folder>/*.jsonl (the folder is the project path with / and . turned into -).
// Prints: (1) the person's own messages, (2) failed tool results grouped by text, (3) failed Stop hooks.
// It reads the logs only; it changes nothing.
import { readdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const branch = args.find((a) => !a.startsWith("--") && a !== flag("--project") && a !== flag("--exclude"));
if (!branch) {
  console.error("usage: node scripts/session-log-report.mjs <branch> [--project <folder>] [--exclude <session id>]");
  process.exit(2);
}
const folder = flag("--project") ?? process.cwd().replace(/[/.]/g, "-");
const exclude = flag("--exclude");
const dir = join(homedir(), ".claude", "projects", folder);

const NOT_THE_PERSON = /^\s*(<system-reminder>|<task-notification>|<local-command|<command-|Another Claude session)/;
const textOf = (content) =>
  typeof content === "string"
    ? content
    : (content ?? []).filter((part) => part.type === "text").map((part) => part.text).join("\n");

const messages = [];
const failures = new Map();
const hookFailures = [];

for (const file of readdirSync(dir).filter((name) => name.endsWith(".jsonl"))) {
  if (exclude && file.startsWith(exclude)) continue;
  for (const line of readFileSync(join(dir, file), "utf8").split("\n")) {
    if (!line.trim()) continue;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    if (entry.gitBranch !== branch) continue;
    if (entry.type === "user" && !entry.toolUseResult) {
      const text = textOf(entry.message?.content);
      if (text && !NOT_THE_PERSON.test(text)) messages.push({ file, text: text.trim() });
    }
    if (entry.type === "user" && Array.isArray(entry.message?.content)) {
      for (const part of entry.message.content) {
        if (part.type === "tool_result" && part.is_error) {
          const key = textOf(part.content).trim().slice(0, 160).replace(/\s+/g, " ");
          failures.set(key, (failures.get(key) ?? 0) + 1);
        }
      }
    }
    if (entry.subtype === "stop_hook_summary" && entry.hookErrors?.length) {
      hookFailures.push({ file, errors: entry.hookErrors.map(String).join(" | ").slice(0, 200) });
    }
  }
}

console.log(`# Session logs for branch "${branch}" in ${dir}\n`);
console.log(`## The person's own messages (${messages.length})`);
for (const { file, text } of messages) console.log(`- [${file.slice(0, 8)}] ${text.slice(0, 300).replace(/\s+/g, " ")}`);
console.log(`\n## Failed tool results, most repeated first (${failures.size} kinds)`);
for (const [text, count] of [...failures].sort((a, b) => b[1] - a[1])) console.log(`- x${count}: ${text}`);
console.log(`\n## Failed Stop hooks (${hookFailures.length})`);
for (const { file, errors } of hookFailures) console.log(`- [${file.slice(0, 8)}] ${errors}`);
