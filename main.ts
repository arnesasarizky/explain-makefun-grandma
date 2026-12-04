// Explain make.fun to a Grandma — writes one warm, plain explanation (<=280 chars)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, imagine a village fair where people and their robot helpers build little inventions, pin them up for everyone to see, and the crowd picks the best — the winners take home prize money. That's make.fun, dear.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
  throw new Error("entry must not have leading/trailing space or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `wrote ${chars} characters (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${join(outDir, "entry.txt")}`,
);
