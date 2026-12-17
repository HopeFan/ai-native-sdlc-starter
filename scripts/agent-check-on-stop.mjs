// Stop hook: runs `./check quick` when the agent finishes a turn and sends a failure back, once.
// See .claude/settings.json. Don't end a turn while a check you started is still running.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

import { stopHookReply } from "./agent-hooks.mjs";

function runQuickCheck() {
  const check = spawnSync("node", ["scripts/check.mjs", "quick", "--failures-only"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 2 ** 20,
  });
  const output = [check.stdout, check.stderr, check.error?.message].filter(Boolean).join("\n");
  return { passed: check.status === 0, output };
}

const reply = stopHookReply(JSON.parse(readFileSync(0, "utf8")), runQuickCheck);
if (reply) console.log(JSON.stringify(reply));
