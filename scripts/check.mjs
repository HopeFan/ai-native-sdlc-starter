// Runs the checks listed in checks.config.json. Stack-neutral: you edit the list, not this file.
//   node scripts/check.mjs quick            checks as you go (no slow end-to-end tests)
//   node scripts/check.mjs full             everything: the gate before work is called finished
//   add --failures-only to print only what failed (the Stop hook does)
// Every check runs even if an earlier one fails, then a summary lists them, and the exit code is 1
// if any failed.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const [mode = "quick", ...flags] = process.argv.slice(2);
const failuresOnly = flags.includes("--failures-only");
const config = JSON.parse(readFileSync(new URL("../checks.config.json", import.meta.url), "utf8"));
const checks = [...config.quick, ...(mode === "full" ? config.full : [])];

const results = checks.map(({ name, run }) => {
  const started = Date.now();
  const result = spawnSync(run, { shell: true, encoding: "utf8", maxBuffer: 64 * 2 ** 20 });
  const passed = result.status === 0;
  const seconds = Math.round((Date.now() - started) / 1000);
  if (!passed || !failuresOnly) {
    console.log(`\n=== ${name} (${passed ? "passed" : "FAILED"}, ${seconds}s) ===`);
    if (!passed || !failuresOnly) console.log([result.stdout, result.stderr].filter(Boolean).join("\n"));
  }
  return { name, passed, seconds };
});

console.log("\n--- Summary ---");
for (const { name, passed, seconds } of results) console.log(`${passed ? "PASS" : "FAIL"}  ${name} (${seconds}s)`);
const failed = results.filter((r) => !r.passed);
console.log(failed.length ? `\n${failed.length} of ${results.length} checks failed.` : "\nAll checks passed.");
process.exit(failed.length ? 1 : 0);
