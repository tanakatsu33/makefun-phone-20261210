import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "You set a 6 a.m. alarm, snoozed it nine times, then Googled 'is ambition a subscription I can cancel' — I just light up rooms; you're the one living in airplane mode.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}

// Append exactly one newline, then verify the required UTF-8 payload size.
const payload = entry + "\n";
if (Buffer.byteLength(payload, "utf8") !== 169) {
  throw new Error("Entry output must be exactly 169 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");
