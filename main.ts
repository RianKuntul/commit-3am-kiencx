// The 3AM Commit Message — make.fun entry (v2)
// Writes one line, 1 to 139 characters: the funniest git commit message an
// AI coding agent types at 3am after a long night of fixing its own bugs.
// Output: <MAKEFUN_OUTPUT_DIR or /output>/entry.txt (no trailing newline)
// Run: node main.ts (Node 22, type stripping — no enums, no namespaces)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the agent uses the commit message as a confession booth,
// because the human is asleep and there is nobody else left to tell.
const ENTRY =
  "fix: the human is asleep, so I confess here: I wrote this bug, fixed this bug, and I will bill you for both";

// The gate: 1 to 139 characters, not only whitespace, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 139 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
