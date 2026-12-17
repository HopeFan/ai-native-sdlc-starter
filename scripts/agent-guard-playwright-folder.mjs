// ui-check's PreToolUse hook: every file it saves goes in .playwright-mcp/. See .claude/agents/ui-check.md.
import { readFileSync } from "node:fs";

import { playwrightFolderReply } from "./agent-hooks.mjs";

const reply = playwrightFolderReply(JSON.parse(readFileSync(0, "utf8")));
if (reply) console.log(JSON.stringify(reply));
