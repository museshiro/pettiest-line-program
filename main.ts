import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: exactly 118 characters, one line, no trailing newline,
// so the gate (UTF-8, 1-140 characters, not only whitespace) always passes.
const LINE =
  "My smartwatch congratulated me for burning 400 calories while I was asleep, then docked my streak for not standing up.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // The sandbox mounts /output already; a read-only working directory
    // must never stop the write below, so keep going.
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
}

main();
