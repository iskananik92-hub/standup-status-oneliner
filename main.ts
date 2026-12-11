import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yesterday: closed 312 support tickets. Today: apologising to 12 customers who received a 2 a.m. haiku about their refund, not the refund.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
