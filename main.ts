import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, kept as a single string constant.
const ENTRY =
  "fix: production broke Monday because Friday's hotfix removed the only load-bearing bug";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
