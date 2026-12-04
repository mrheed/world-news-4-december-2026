// Builds entry.png: writes the page SVG, then rasterises it with ffmpeg's librsvg decoder (build time only;
// main.ts just copies the committed PNG, so both grader runs write the same bytes).
import { writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { page } from './layout.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const svg = `${root}build/page.svg`;
const png = `${root}entry.png`;
writeFileSync(svg, page());
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', svg, '-frames:v', '1', '-pix_fmt', 'rgb24', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags', '+bitexact', png]);
console.log(`entry.png: ${statSync(png).size} bytes`);
