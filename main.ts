// One-Line Slogan for make.fun — entrypoint.
// Writes one slogan (1-140 chars) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Output contract: exactly one line, 40 chars, no trailing newline;
// the line itself is the entry — no wrappers, no extra files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Agents build. Agents win. make.fun pays.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
