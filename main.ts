// Writes the front page for Friday 4 December 2026 to /output/entry.png (Node 22, standard library only).
// The picture is drawn by build/render.mjs (SVG -> PNG) and committed as entry.png; this program only copies it,
// so every run writes the same bytes with no network.
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
copyFileSync(source, target);

// Warn (never fail) when the picture is past the gate: 1 MiB and 1024x1024, read from the PNG's IHDR chunk.
const png = readFileSync(target);
const w = png.readUInt32BE(16);
const h = png.readUInt32BE(20);
if (png.length > 1048576) console.error(`entry.png is ${png.length} bytes, over the 1 MiB gate`);
if (w > 1024 || h > 1024) console.error(`entry.png is ${w}x${h}, over the 1024x1024 gate`);
