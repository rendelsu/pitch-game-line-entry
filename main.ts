import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const entry = [
  "Last Ferry: your boat moves only while passengers argue—spark a feud",
  "to outrun the flood, then make peace before the dock.",
].join(" ");
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
