// Composes the v2 front page (1024x1024): title bar, UTC timeline, day in numbers, 3 large and 10 small story
// cards with status chips, a world map with pins 1-13, an "also on" list, a date check and the chip legend.

import * as S from './stories.mjs';
import { cardArt } from './art.mjs';
import { mapPanel } from './map.mjs';
import { line, block, width } from './text.mjs';

const W = 1024;
const H = 1024;
const INK = '#15171c';
const SUB = '#383b43';
const SRC = '#6b6f78';
const PAPER = '#efe9dd';
const CARD = '#fffdf8';
const EDGE = '#d4c9b4';
const NAVY = '#13203a';
const GOLD = '#f6c344';
const RED = '#b3261e';

export const STATUS = {
  CONFIRMED: { fill: '#2e7d32', text: 'CONFIRMED', key: '2+ outlets' },
  REPORTED: { fill: '#546e7a', text: 'REPORTED', key: 'one outlet' },
  OFFICIAL: { fill: '#1557a8', text: 'OFFICIAL', key: 'government, agency or data' },
  CLAIM: { fill: '#d35400', text: 'CLAIM', key: 'one side, unverified' },
  TODAY: { fill: '#6a1b9a', text: 'TODAY', key: 'scheduled for 4 Dec' },
};

function chip(xr, yb, status, size = 10.5) {
  const s = STATUS[status];
  const w = width(s.text, size, 'sans') + 12;
  return `<rect x="${xr - w}" y="${yb - size - 5}" width="${w}" height="${size + 8}" rx="3" fill="${s.fill}"/>` +
    line(xr - w / 2, yb, s.text, { size, weight: 'bold', fill: '#fff', anchor: 'middle' });
}

function pin(x, y, n, r = 11) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}" stroke="#fff" stroke-width="2"/>` +
    line(x, y + r * 0.42, String(n), { size: r * 1.15, weight: 'bold', fill: '#fff', anchor: 'middle' });
}

function titleBar() {
  const m = S.meta;
  return [
    `<rect width="${W}" height="96" fill="${NAVY}"/>`,
    line(16, 21, 'THE WORLD IN ONE DAY', { size: 13, weight: 'bold', fill: GOLD, spacing: 3 }),
    line(1008, 21, m.counts, { size: 12.5, weight: 'bold', fill: '#dfe6f3', anchor: 'end', spacing: 0.8 }),
    line(14, 68, m.date, { size: 50, weight: 'bold', face: 'serif', fill: '#fff' }),
    line(1008, 52, m.edition, { size: 15, weight: 'bold', fill: GOLD, anchor: 'end' }),
    line(1008, 72, m.editionSub, { size: 12.5, fill: '#c9d3e6', anchor: 'end' }),
    line(16, 88, m.subline, { size: 13, weight: 'bold', fill: '#e8edf6', maxW: 990 }),
  ].join('');
}

function timeline(y) {
  const out = [`<rect y="${y}" width="${W}" height="26" fill="#0c1628"/>`];
  out.push(line(16, y + 17.5, 'THE DAY IN UTC', { size: 11.5, weight: 'bold', fill: GOLD, spacing: 1 }));
  const x0 = 128;
  const step = (W - x0 - 8) / S.timeline.length;
  S.timeline.forEach(([t, text], i) => {
    const x = x0 + i * step;
    out.push(`<circle cx="${x + 4}" cy="${y + 13}" r="3.5" fill="${GOLD}"/>`);
    out.push(line(x + 12, y + 17.5, t, { size: 11.5, weight: 'bold', fill: '#fff' }));
    out.push(line(x + (t.startsWith('~') ? 58 : 50), y + 17.5, text, { size: 11, fill: '#d5dcea', maxW: step - 60 }));
  });
  return out.join('');
}

function numbers(y, h) {
  const out = [`<rect x="12" y="${y}" width="${W - 24}" height="${h}" rx="6" fill="${CARD}" stroke="${EDGE}"/>`];
  out.push(line(24, y + 22, 'FRIDAY IN', { size: 12, weight: 'bold', fill: RED, spacing: 0.6 }));
  out.push(line(24, y + 38, 'NUMBERS', { size: 12, weight: 'bold', fill: RED, spacing: 0.6 }));
  const x0 = 112;
  const step = (W - 24 - x0) / S.numbers.length;
  S.numbers.forEach(([n, label], i) => {
    const x = x0 + i * step;
    if (i) out.push(`<line x1="${x - 6}" y1="${y + 8}" x2="${x - 6}" y2="${y + h - 8}" stroke="${EDGE}"/>`);
    out.push(line(x, y + 26, n, { size: 23, weight: 'bold', face: 'serif', fill: INK, maxW: step - 10 }));
    out.push(line(x, y + 42, label, { size: 11, fill: SUB, maxW: step - 10 }));
  });
  return out.join('');
}

function bigCard(x, y, w, h, c) {
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${CARD}" stroke="${EDGE}"/>`];
  const ah = 96;
  out.push(`<svg x="${x}" y="${y}" width="${w}" height="${ah}" viewBox="0 0 ${w} ${ah}"><clipPath id="cb${c.n}"><rect width="${w}" height="${ah + 8}" rx="6"/></clipPath><g clip-path="url(#cb${c.n})">${cardArt(c, w, ah)}</g></svg>`);
  out.push(pin(x + 18, y + 18, c.n, 12));
  let ty = y + ah + 17;
  out.push(line(x + 12, ty, `${c.place} · ${c.topic}`.toUpperCase(), { size: 11.5, weight: 'bold', fill: RED, spacing: 0.8, maxW: w - 24 }));
  out.push(block(x + 12, ty + 25, c.head, { size: 23, lead: 1.04, weight: 'bold', face: 'serif', fill: INK, maxW: w - 24 }));
  out.push(block(x + 12, ty + 71, c.sum, { size: 12.5, lead: 1.22, fill: SUB, maxW: w - 24 }));
  const wy = ty + 71 + c.sum.length * 15.5 + 2;
  out.push(`<rect x="${x + 10}" y="${wy - 11}" width="${w - 20}" height="${c.why.length * 14.5 + 8}" fill="#f6efe2"/><rect x="${x + 10}" y="${wy - 11}" width="3" height="${c.why.length * 14.5 + 8}" fill="${RED}"/>`);
  c.why.forEach((t, i) => {
    const lead = i === 0 ? 'WHY IT MATTERS  ' : '';
    if (lead) out.push(line(x + 18, wy + 2, lead, { size: 11, weight: 'bold', fill: RED }));
    out.push(line(x + 18 + (lead ? width(lead, 11) + 2 : 0), wy + 2 + i * 14.5, t, { size: 11.5, fill: INK }));
  });
  out.push(line(x + 12, y + h - 9, c.src, { size: 10.5, fill: SRC, maxW: w - 120 }));
  out.push(chip(x + w - 10, y + h - 8, c.status));
  return out.join('');
}

function smallCard(x, y, w, h, c) {
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${CARD}" stroke="${EDGE}"/>`];
  const ah = 52;
  out.push(`<svg x="${x}" y="${y}" width="${w}" height="${ah}" viewBox="0 0 ${w} ${ah}"><clipPath id="cs${c.n}"><rect width="${w}" height="${ah + 6}" rx="5"/></clipPath><g clip-path="url(#cs${c.n})">${cardArt(c, w, ah)}</g></svg>`);
  out.push(pin(x + 13, y + 13, c.n, 9.5));
  out.push(line(x + 8, y + ah + 13, `${c.place} · ${c.topic}`.toUpperCase(), { size: 9.5, weight: 'bold', fill: RED, spacing: 0.4, maxW: w - 14 }));
  out.push(block(x + 8, y + ah + 31, c.head, { size: 16.5, lead: 1.04, weight: 'bold', face: 'serif', fill: INK, maxW: w - 14 }));
  out.push(block(x + 8, y + ah + 66, c.sum, { size: 10.8, lead: 1.2, fill: SUB, maxW: w - 14 }));
  out.push(line(x + 8, y + h - 7, c.src, { size: 9, fill: SRC, maxW: w - 100 }));
  out.push(chip(x + w - 6, y + h - 6, c.status, 9));
  return out.join('');
}

function alsoList(x, y, w, h) {
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${CARD}" stroke="${EDGE}"/>`];
  out.push(line(x + 10, y + 17, `ALSO ON FRIDAY 4 DECEMBER · ${S.also.length} MORE · ■ = STATUS`, { size: 11.5, weight: 'bold', fill: RED, spacing: 0.8 }));
  const cols = 2;
  const rows = Math.ceil(S.also.length / cols);
  const cw = (w - 20) / cols;
  const lh = (h - 28) / rows;
  // one size for every row: the largest at which the longest row fits
  let fs = 10.3;
  while (fs > 8 && S.also.some(([tag, text, src]) => width(`${text} — ${src}`, fs) > (cw - width(tag, 9.3) - 24) * 1.22)) fs -= 0.25;
  S.also.forEach(([tag, text, src, status], i) => {
    const cx = x + 10 + Math.floor(i / rows) * cw;
    const cy = y + 32 + (i % rows) * lh;
    out.push(`<rect x="${cx}" y="${cy - 8}" width="8" height="8" rx="1.5" fill="${STATUS[status].fill}"/>`);
    const tw = width(tag, 9.3) + 16;
    out.push(line(cx + 12, cy, tag, { size: 9.3, weight: 'bold', fill: RED }));
    out.push(line(cx + tw, cy, `${text} — ${src}`, { size: fs, fill: INK }));
  });
  return out.join('');
}

function footer(y) {
  const out = [`<rect y="${y}" width="${W}" height="${H - y}" fill="${NAVY}"/>`];
  out.push(line(12, y + 15, `DATE CHECK — not 4 December, so left out: ${S.dateCheck}`, { size: 10.6, weight: 'bold', fill: GOLD, maxW: W - 24 }));
  let x = 12;
  const ly = y + 33;
  for (const k of Object.keys(STATUS)) {
    const s = STATUS[k];
    const cw = width(s.text, 9.5) + 10;
    out.push(`<rect x="${x}" y="${ly - 11}" width="${cw}" height="15" rx="3" fill="${s.fill}"/>`);
    out.push(line(x + cw / 2, ly, s.text, { size: 9.5, weight: 'bold', fill: '#fff', anchor: 'middle' }));
    x += cw + 5;
    out.push(line(x, ly, s.key, { size: 10.5, fill: '#dfe6f3' }));
    x += width(s.key, 10.5) + 14;
  }
  out.push(line(1012, ly, S.meta.footnote, { size: 10, fill: '#aeb9cf', anchor: 'end', maxW: W - x - 20 }));
  return out.join('');
}

export function page() {
  const parts = [`<rect width="${W}" height="${H}" fill="${PAPER}"/>`, titleBar(), timeline(96), numbers(128, 50)];
  const g = 8;
  const bw = (W - 24 - 2 * g) / 3;
  const by = 184;
  const bh = 268;
  S.big.forEach((c, i) => parts.push(bigCard(12 + i * (bw + g), by, bw, bh, c)));
  const sw = (W - 24 - 4 * g) / 5;
  const sh = 154;
  S.small.forEach((c, i) => parts.push(smallCard(12 + (i % 5) * (sw + g), by + bh + g + Math.floor(i / 5) * (sh + g), sw, sh, c)));
  const my = by + bh + g + 2 * (sh + g);
  const mh = H - 46 - my - 6;
  parts.push(mapPanel(12, my, 300, mh, [...S.big, ...S.small], pin));
  parts.push(alsoList(320, my, W - 332, mh));
  parts.push(footer(H - 44));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
}
