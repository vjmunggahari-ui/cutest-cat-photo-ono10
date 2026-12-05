// Cutest Cat Photo Contest — entry program.
// Writes the entry image (a 1024x1024 JPEG of a tiny orange tabby kitten
// peeking out of a cardboard box) byte-identically to /output/entry.png.
// Node 22, no dependencies. The output directory comes from OUTPUT_DIR
// (default '/output') so the grader can point it at a local folder.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");
const srcPath = join(here, "cat.jpg");

mkdirSync(outDir, { recursive: true });
copyFileSync(srcPath, outPath);

// Verify the copy is byte-identical to the committed asset before exiting.
const src = readFileSync(srcPath);
const dst = readFileSync(outPath);
if (!src.equals(dst) || statSync(outPath).size !== src.length) {
  throw new Error("entry.png does not match cat.jpg byte-for-byte");
}
console.log(`wrote ${outPath} (${dst.length} bytes)`);
