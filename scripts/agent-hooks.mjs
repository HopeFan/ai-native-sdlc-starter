// Pure functions behind the coding agent's hooks, so they can be tested without a shell.
// Each guard returns a reply object to send to the agent, or null to let the call through.

import { isAbsolute, posix, relative, resolve } from "node:path";

const deny = (reason) => ({
  hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason },
});

// Files named `.env` or `.env.something` are secret. `.env.example`, `.env.sample` and `.env.template` are fine.
const ENV_TEMPLATES = new Set(["example", "sample", "template"]);
const ENV_IN_TEXT = /(^|[\s/"'=])\.env((?:\.[\w-]+)*)(?![\w.-])/g;
const ENV_AS_PATH = /(^|[\\/])\.env((?:\.[\w-]+)*)$/;

// The suffix is everything after `.env`, such as `.production.local`. Only a template word as the last part is safe.
const isSecretEnv = (suffix) => !ENV_TEMPLATES.has((suffix ?? "").split(".").pop());

export function envGuardReply({ tool_name: tool, tool_input: input = {} }) {
  const reason = "The .env file holds secrets, so the agent doesn't read or edit it. Ask the person to change it.";
  const path = input.file_path ?? input.notebook_path;
  const pathMatch = path ? ENV_AS_PATH.exec(path) : null;
  if (pathMatch && isSecretEnv(pathMatch[2])) return deny(reason);
  if (/^(Bash|PowerShell)$/.test(tool)) {
    for (const match of (input.command ?? "").matchAll(ENV_IN_TEXT)) {
      if (isSecretEnv(match[2])) return deny(reason);
    }
  }
  return null;
}

// Commands a read-only subagent (the reviewer) may run.
// This is a safety net, not a sandbox. It stops common writes, but a determined agent could find a gap.
// For strong isolation, run the reviewer somewhere that cannot change your files.
const READ_ONLY = new Set([
  "ls", "cat", "head", "tail", "wc", "grep", "rg", "find", "sort", "uniq", "diff", "file", "stat", "pwd", "echo", "jq",
]);
const READ_ONLY_GIT = new Set([
  "log", "diff", "show", "status", "branch", "ls-files", "rev-parse", "merge-base", "blame", "grep", "shortlog", "describe",
]);
// `git branch` is allowed only to list. Any other argument could create, rename or delete a branch.
const GIT_BRANCH_LIST_FLAGS = new Set(["-a", "-r", "-v", "-vv", "--all", "--remotes", "--list", "--show-current"]);

// Flags that make an otherwise-reading command write or run something.
const WRITING_FLAGS = /(^|\s)(-exec|-execdir|-ok|-okdir|-delete|-fprint\w*|-fls|--output(=|\s|$)|--pre(=|\s|$)|--ext-diff|--open-files-in-pager|-O\S*)/;

export function readOnlyGuardReply({ tool_input: input = {} }) {
  const command = input.command ?? "";
  const hint = "This subagent may only run commands that read: git log/diff/show/status/grep, ls, cat, grep, head, tail, wc, find.";
  if (/\$\(|`|>|<\(/.test(command)) return deny(`No command substitution or redirects. ${hint}`);
  if (WRITING_FLAGS.test(command)) return deny(`That flag can write or run a program. ${hint}`);
  for (const part of command.split(/&&|\|\||[;|&\r\n]/)) {
    const [program, sub, ...rest] = part.trim().split(/\s+/);
    if (!program) continue;
    const ok = program === "git" ? READ_ONLY_GIT.has(sub) : READ_ONLY.has(program);
    if (!ok) return deny(`"${part.trim()}" isn't read-only. ${hint}`);
    if (program === "sort" && [sub, ...rest].some((arg) => /^-[a-zA-Z]*o/.test(arg ?? ""))) {
      return deny(`sort may not write files. ${hint}`);
    }
    // `uniq in out` writes to out, so uniq may name one file at most.
    if (program === "uniq" && [sub, ...rest].filter((arg) => arg && !arg.startsWith("-")).length > 1) {
      return deny(`uniq may not write files. ${hint}`);
    }
    if (program === "git" && sub === "branch" && rest.some((arg) => !GIT_BRANCH_LIST_FLAGS.has(arg))) {
      return deny(`git branch may only list branches. ${hint}`);
    }
  }
  return null;
}

// ui-check must save every file under .playwright-mcp/ so git never sees screenshots.
export function playwrightFolderReply({ tool_input: input = {} }) {
  const name = input.filename;
  // Resolve the name first, so `.playwright-mcp/../README.md` cannot climb out of the folder.
  if (name && !posix.normalize(name.replaceAll("\\", "/")).startsWith(".playwright-mcp/")) {
    return deny("Save files in .playwright-mcp/, which git ignores. Start the filename with .playwright-mcp/.");
  }
  return null;
}

// Stop hook: run the quick check; if it fails, send it back once. `stop_hook_active` is true on
// the second stop, which lets the agent finish so the hook can never loop forever.
export function stopHookReply({ stop_hook_active: alreadyRetried }, runCheck) {
  if (alreadyRetried) return null;
  const { passed, output } = runCheck();
  if (passed) return null;
  return { decision: "block", reason: `The quick check failed. Fix the code, not the rules:\n\n${output.slice(-6000)}` };
}

// Locked tests: once a person has seen a test fail for the right reason, its path goes in locked-tests.txt
// (one path per line, `#` for comments, a folder locks everything inside it). The agent may run a locked
// test but may not edit it, or the list. This is a safety net, not a sandbox: it stops the edit tools and
// common shell writes, and a determined agent could find a gap. Review still reads every test change.
const SHELL_WRITES = /(\btee\b|\bsed\s+-\S*i|\bperl\s+-\S*i|\bmv\b|\brm\b|\bcp\b|\btruncate\b|\bpatch\b|\bgit\s+(checkout|restore|apply|stash|rm|mv)\b)/;
// A redirect writes only to the file after it. `2>&1` and `>&2` move output between streams and write no file,
// so running a locked test with `2>&1 | tail` stays allowed.
const REDIRECT_TARGET = /\d*>>?\|?\s*(?!&)["']?([^\s"';|&<>]+)/g;
export const LOCKED_LIST = "locked-tests.txt";

export function lockedTestsReply({ tool_name: tool, tool_input: input = {} }, lockedLines, projectDir) {
  const locked = [...lockedLines.map((line) => line.trim()).filter((line) => line && !line.startsWith("#")), LOCKED_LIST]
    .map((entry) => entry.replace(/^\.\//, "").replace(/\/+$/, ""));
  const reason = "This test is locked. A person saw it fail for the right reason and locked it. Change the code, not the test. Ask the person to unlock it if the test is wrong.";
  const isLocked = (path) => {
    const rel = relative(projectDir, isAbsolute(path) ? path : resolve(projectDir, path)).split("\\").join("/");
    return locked.some((entry) => rel === entry || rel.startsWith(`${entry}/`));
  };
  const path = input.file_path ?? input.notebook_path;
  if (path && isLocked(path)) return deny(reason);
  if (/^(Bash|PowerShell)$/.test(tool)) {
    const command = input.command ?? "";
    for (const [, target] of command.matchAll(REDIRECT_TARGET)) {
      if (isLocked(target)) return deny(reason);
    }
    if (SHELL_WRITES.test(command) && locked.some((entry) => command.includes(entry))) return deny(reason);
  }
  return null;
}
