// news-image-20261205 entry (Node 22, standard library only).
//
// The entry is the poster in entry.png beside this file: one image summing
// up the world's news of Saturday 5 December 2026. This program copies it
// to the grader's output directory, so both runs write the same bytes.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync, openSync, readSync, closeSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);

// The gate refuses a picture past 1 MiB or 1024x1024: check here first so a
// bad poster fails loudly in a local run instead of silently at grading.
const bytes = statSync(src).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, over the 1048576 byte cap`);
  process.exit(1);
}
const fd = openSync(src, "r");
const head = Buffer.alloc(24);
readSync(fd, head, 0, 24, 0);
closeSync(fd);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSig.every((v, i) => head[i] === v)) {
  console.error("entry.png is not a PNG");
  process.exit(1);
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
  process.exit(1);
}

copyFileSync(src, join(outDir, "entry.png"));
