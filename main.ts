import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

const motelPart =
  "$78 on a motel room for one night near the hospital, because my ";
const surgeryPart =
  "sister's in surgery at 6 a.m. and I refuse to sleep ";
const parkingPart = "in the parking lot again.";
const line = motelPart + surgeryPart + parkingPart;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
