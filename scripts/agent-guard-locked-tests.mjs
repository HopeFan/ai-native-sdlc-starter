// PreToolUse hook: stops edits to the tests listed in locked-tests.txt. See guide/HARNESS.md.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { LOCKED_LIST, lockedTestsReply } from "./agent-hooks.mjs";

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const listPath = join(projectDir, LOCKED_LIST);
const lines = existsSync(listPath) ? readFileSync(listPath, "utf8").split(/\r?\n/) : [];
const reply = lockedTestsReply(JSON.parse(readFileSync(0, "utf8")), lines, projectDir);
if (reply) console.log(JSON.stringify(reply));
