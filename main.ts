import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;

const firstHalf =
  "$78 on a motel room for one night near the hospital, because my sister's in surgery at ";
const secondHalf = "6 a.m. and I refuse to sleep in the parking lot again.";
const entry = firstHalf + secondHalf;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
