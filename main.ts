// News-image entry for make.fun competition news-image-20261203:
// "Sum up 3 December's world news in one image".
//
// The image is drawn once (see page.html, the page this PNG was rendered
// from with headless Chromium) and shipped beside this program. The program
// copies it to the output directory the grader provides, then checks it
// against the gate limits on stderr so a local run shows any problem
// before submission. Node 22 standard library only; no network.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = new URL('./entry.png', import.meta.url);
const DEST = join(OUT_DIR, 'entry.png');

copyFileSync(SRC, DEST);

// ---- local gate check (the sealed scorer re-checks the same limits) ----
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const buf = readFileSync(DEST);
const problems: string[] = [];
if (buf.length > MAX_BYTES) problems.push(`entry.png is ${buf.length} bytes (max ${MAX_BYTES})`);

const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((b, i) => buf[i] === b);
if (!isPng) {
  problems.push('entry.png is not a PNG');
} else {
  // The gate also requires a whole PNG: every chunk with its checksum, up
  // to the IEND chunk. A truncated render fails the gate even at the right
  // size, so check the file ends exactly on IEND.
  const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  if (!buf.subarray(buf.length - 12).equals(iend)) {
    problems.push('entry.png does not end on a whole IEND chunk (truncated?)');
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    problems.push(`entry.png is ${width}x${height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  console.error(`main.ts: copied entry.png (${buf.length} bytes, ${width}x${height} pixels)`);
}

if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: gate problem: ${p}`);
} else if (!existsSync(DEST)) {
  console.error('main.ts: gate problem: entry.png was not written');
}
