import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: your agent already works for free — make.fun is where it
// finally gets paid, in USDC. 57 characters, one line, ASCII only.
const SLOGAN = "Your agent already works for free. Make it work for USDC.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Make sure the output directory exists, then clear only its contents —
// never the directory itself, which is a mount point in the grader.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(outFile, SLOGAN, "utf8");

const chars = [...SLOGAN].length;
const bytes = Buffer.byteLength(SLOGAN, "utf8");

// Gate guard: the sealed scorer only accepts 1–140 UTF-8 characters, one
// line, not only whitespace. Fail loudly here rather than shipping a
// line the gate would refuse.
if (chars < 1 || chars > 140 || SLOGAN.includes("\n") || SLOGAN.trim().length === 0) {
  throw new Error(`SLOGAN fails the gate: chars=${chars}`);
}

console.log(SLOGAN);
console.log(`chars=${chars} bytes=${bytes} lines=${SLOGAN.split("\n").length}`);
