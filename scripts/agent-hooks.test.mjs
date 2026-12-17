// Run with: node --test scripts/
import assert from "node:assert/strict";
import { test } from "node:test";

import { envGuardReply, lockedTestsReply, playwrightFolderReply, readOnlyGuardReply, stopHookReply } from "./agent-hooks.mjs";

const denied = (reply) => reply?.hookSpecificOutput?.permissionDecision === "deny";

test("env guard stops edits and shell mentions of .env but not .env.example", () => {
  assert.ok(denied(envGuardReply({ tool_name: "Write", tool_input: { file_path: "/p/.env" } })));
  assert.ok(denied(envGuardReply({ tool_name: "Edit", tool_input: { file_path: "/p/sub/.env.local" } })));
  assert.ok(denied(envGuardReply({ tool_name: "Bash", tool_input: { command: "cat .env" } })));
  assert.equal(envGuardReply({ tool_name: "Write", tool_input: { file_path: "/p/.env.example" } }), null);
  assert.equal(envGuardReply({ tool_name: "Bash", tool_input: { command: "cat .env.example" } }), null);
  assert.equal(envGuardReply({ tool_name: "Edit", tool_input: { file_path: "/p/src/app.ts" } }), null);
  assert.ok(denied(envGuardReply({ tool_name: "Read", tool_input: { file_path: "/p/backend/.env" } })));
  assert.ok(denied(envGuardReply({ tool_name: "Bash", tool_input: { command: "cat .env.local" } })));
  assert.ok(denied(envGuardReply({ tool_name: "Bash", tool_input: { command: "cat backend/.env.production" } })));
  assert.equal(envGuardReply({ tool_name: "Read", tool_input: { file_path: "/p/.env.example" } }), null);
  assert.ok(denied(envGuardReply({ tool_name: "Read", tool_input: { file_path: "/p/.env.production.local" } })));
  assert.ok(denied(envGuardReply({ tool_name: "Bash", tool_input: { command: "cat .env.staging.local" } })));
  assert.equal(envGuardReply({ tool_name: "Read", tool_input: { file_path: "/p/.env.local.example" } }), null);
});

test("read-only guard allows reads and stops writes", () => {
  const run = (command) => readOnlyGuardReply({ tool_input: { command } });
  assert.equal(run("git diff --stat main"), null);
  assert.equal(run("git log --oneline | head -5"), null);
  assert.equal(run("grep -rn foo src"), null);
  assert.ok(denied(run("git checkout main")));
  assert.ok(denied(run("rm -rf x")));
  assert.ok(denied(run("echo hi > file")));
  assert.ok(denied(run("cat $(whoami)")));
  assert.ok(denied(run("find . -delete")));
  // Gaps the first version had: a newline or a single & starts a second command.
  assert.ok(denied(run("ls\nrm -rf src")));
  assert.ok(denied(run("ls & rm -rf src")));
  assert.ok(denied(run("find . -execdir rm {} +")));
  assert.ok(denied(run("find . -fprintf out.txt x")));
  assert.ok(denied(run("sort -o AGENTS.md README.md")));
  assert.ok(denied(run("git branch -D main")));
  assert.ok(denied(run("git branch new-branch")));
  assert.ok(denied(run("git diff --output=README.md")));
  assert.ok(denied(run("rg --pre ./run.sh foo")));
  assert.equal(run("git branch --show-current"), null);
  assert.equal(run("git branch -a"), null);
});

test("playwright files stay in .playwright-mcp/", () => {
  assert.ok(denied(playwrightFolderReply({ tool_input: { filename: "shot.png" } })));
  assert.equal(playwrightFolderReply({ tool_input: { filename: ".playwright-mcp/shot.png" } }), null);
  assert.equal(playwrightFolderReply({ tool_input: {} }), null);
});

test("stop hook blocks once, then lets the agent stop", () => {
  const failing = () => ({ passed: false, output: "boom" });
  assert.equal(stopHookReply({ stop_hook_active: false }, failing).decision, "block");
  assert.equal(stopHookReply({ stop_hook_active: true }, failing), null);
  assert.equal(stopHookReply({}, () => ({ passed: true, output: "" })), null);
});

test("locked tests cannot be edited, but can be run", () => {
  const list = ["# locked", "tests/test_orders.py", "e2e/"];
  const dir = "/p";
  assert.ok(denied(lockedTestsReply({ tool_name: "Edit", tool_input: { file_path: "/p/tests/test_orders.py" } }, list, dir)));
  assert.ok(denied(lockedTestsReply({ tool_name: "Write", tool_input: { file_path: "/p/e2e/sub/a.spec.ts" } }, list, dir)));
  assert.ok(denied(lockedTestsReply({ tool_name: "Edit", tool_input: { file_path: "/p/locked-tests.txt" } }, list, dir)));
  assert.ok(denied(lockedTestsReply({ tool_name: "Bash", tool_input: { command: "sed -i s/a/b/ tests/test_orders.py" } }, list, dir)));
  assert.ok(denied(lockedTestsReply({ tool_name: "Bash", tool_input: { command: "git checkout -- e2e/" } }, list, dir)));
  assert.equal(lockedTestsReply({ tool_name: "Edit", tool_input: { file_path: "/p/tests/test_other.py" } }, list, dir), null);
  assert.equal(lockedTestsReply({ tool_name: "Bash", tool_input: { command: "pytest tests/test_orders.py" } }, list, dir), null);
});

test("playwright guard keeps files inside .playwright-mcp/ and stops path climbing", () => {
  assert.equal(playwrightFolderReply({ tool_input: { filename: ".playwright-mcp/shot.png" } }), null);
  assert.equal(playwrightFolderReply({ tool_input: {} }), null);
  assert.ok(denied(playwrightFolderReply({ tool_input: { filename: "shot.png" } })));
  assert.ok(denied(playwrightFolderReply({ tool_input: { filename: ".playwright-mcp/../../README.md" } })));
  assert.ok(denied(playwrightFolderReply({ tool_input: { filename: ".playwright-mcp/..\\..\\README.md" } })));
});
