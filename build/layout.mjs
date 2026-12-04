// Composes the front page as one 1024x1024 SVG.

import { DATE_LINE, lead, second, third, cards, also, sources, pins } from './stories.mjs';
import { kyivScene, hormuzScene, chipIcon, ICONS } from './icons.mjs';
import { dotMap, projection } from './map.mjs';
import { line, block } from './text.mjs';

const W = 1024;
const H = 1024;
const INK = '#16181d';
const SUB = '#3d4048';
const PAPER = '#f3ede2';
const CARD = '#fffdf8';
const EDGE = '#d6ccb8';
const NAVY = '#14213d';

const frame = (x, y, w, h, color) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${CARD}" stroke="${EDGE}" stroke-width="1.5"/>` +
  `<path d="M${x} ${y + 30} V${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 30} Z" fill="${color}"/>`;

const tag = (x, y, text) => line(x + 12, y + 21, text, { size: 15, weight: 'bold', fill: '#fff', spacing: 0.6 });

function masthead() {
  return [
    `<rect width="${W}" height="104" fill="${NAVY}"/><rect y="104" width="${W}" height="5" fill="#c62828"/>`,
    line(24, 34, 'THE WORLD IN ONE PAGE', { size: 19, weight: 'bold', fill: '#ffc93c', spacing: 2 }),
    line(22, 88, DATE_LINE, { size: 52, weight: 'bold', fill: '#fff', face: 'sans', maxW: 700 }),
    line(1002, 44, 'WORLD NEWS', { size: 22, weight: 'bold', fill: '#cfd8ea', anchor: 'end', spacing: 1 }),
    line(1002, 72, 'OF THE DAY', { size: 22, weight: 'bold', fill: '#cfd8ea', anchor: 'end', spacing: 1 }),
    line(1002, 94, '14 STORIES · 5 CONTINENTS', { size: 13, weight: 'bold', fill: '#ffc93c', anchor: 'end' }),
  ].join('');
}

function leadCard(x, y, w, h) {
  const out = [frame(x, y, w, h, lead.color), tag(x, y, `LEAD · ${lead.tag}`)];
  const sw = 290;
  out.push(`<clipPath id="kc"><rect x="${x + 10}" y="${y + 40}" width="${sw}" height="${(sw * 200) / 360}" rx="4"/></clipPath>`);
  out.push(`<g clip-path="url(#kc)">${kyivScene(x + 10, y + 40, sw)}</g>`);
  const tx = x + sw + 24;
  const tw = w - sw - 36;
  out.push(block(tx, y + 70, lead.head, { size: 34, lead: 1.06, weight: 'bold', fill: INK, maxW: tw }));
  out.push(block(tx, y + 130, lead.sub, { size: 16.5, lead: 1.2, fill: SUB, maxW: tw }));
  return out.join('');
}

function mapPanel(x, y, w, h) {
  const box = { x, y, w, h };
  const view = { lon0: -125, lon1: 150, lat0: 74, lat1: -46 };
  const p = projection(box, view);
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${NAVY}"/>`];
  out.push(`<clipPath id="mc"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#mc)">`);
  // El Niño: the warm tongue across the equatorial Pacific
  out.push(`<defs><radialGradient id="warm"><stop offset="0" stop-color="#ff7043" stop-opacity="0.9"/><stop offset="1" stop-color="#ff7043" stop-opacity="0"/></radialGradient></defs>`);
  out.push(`<ellipse cx="${p.x(-100)}" cy="${p.y(-3)}" rx="${w * 0.16}" ry="${h * 0.08}" fill="url(#warm)"/>`);
  out.push(dotMap(box, p, { step: 4.4, r: 1.45, fill: '#6f93bd' }));
  out.push(line(p.x(-100), p.y(-3) + 22, 'EL NIÑO', { size: 12, weight: 'bold', fill: '#ffab91', anchor: 'middle' }));
  for (const [label, lon, lat, dx, dy, color, anchor] of pins) {
    const px = p.x(lon);
    const py = p.y(lat);
    out.push(`<circle cx="${px}" cy="${py}" r="6" fill="${color}" stroke="#fff" stroke-width="2"/>`);
    out.push(`<text x="${px + dx}" y="${py + dy}" font-family="Liberation Sans" font-weight="bold" font-size="12" fill="#fff" text-anchor="${anchor}" stroke="${NAVY}" stroke-width="3" paint-order="stroke">${label}</text>`);
  }
  out.push('</g>');
  return out.join('');
}

function hormuzCard(x, y, w, h) {
  const out = [frame(x, y, w, h, second.color), tag(x, y, `${second.tag}`)];
  const sw = 280;
  const sh = (sw * 128) / 360;
  out.push(`<svg x="${x + 10}" y="${y + 40}" width="${sw}" height="${sh}" viewBox="0 22 360 128">${hormuzScene(0, 0, 360)}</svg>`);
  const tx = x + sw + 24;
  const tw = w - sw - 36;
  out.push(block(tx, y + 68, second.head, { size: 28, lead: 1.06, weight: 'bold', fill: INK, maxW: tw }));
  out.push(block(tx, y + 124, second.sub, { size: 16, lead: 1.22, fill: SUB, maxW: tw }));
  return out.join('');
}

function chipCard(x, y, w, h) {
  const out = [frame(x, y, w, h, third.color), tag(x, y, third.tag)];
  out.push(chipIcon(x + 14, y + 40, 112));
  out.push(block(x + 140, y + 66, third.sub, { size: 17, lead: 1.25, fill: SUB, maxW: w - 152 }));
  out.push(block(x + 14, y + h - 46, third.head, { size: 28, lead: 1.08, weight: 'bold', fill: INK, maxW: w - 28 }));
  return out.join('');
}

function smallCard(x, y, w, h, c) {
  const out = [frame(x, y, w, h, c.color), tag(x, y, c.tag)];
  out.push(ICONS[c.icon](x + 12, y + 44, 84));
  const tx = x + 108;
  const tw = w - 118;
  out.push(block(tx, y + 62, c.head, { size: 23, lead: 1.1, weight: 'bold', face: 'narrow', fill: INK, maxW: tw }));
  out.push(block(tx, y + 120, c.sub, { size: 15, lead: 1.25, fill: SUB, maxW: tw }));
  return out.join('');
}

function alsoStrip(y) {
  const out = [`<rect y="${y}" width="${W}" height="${H - y}" fill="${NAVY}"/>`];
  out.push(`<rect x="20" y="${y + 12}" width="118" height="84" rx="6" fill="#c62828"/>`);
  out.push(line(79, y + 49, 'ALSO', { size: 21, weight: 'bold', fill: '#fff', anchor: 'middle' }));
  out.push(line(79, y + 75, 'TODAY', { size: 21, weight: 'bold', fill: '#fff', anchor: 'middle' }));
  const rows = [[also[0]], [also[1], also[3]], [also[2], also[4]]];
  rows.forEach((r, i) => out.push(line(156, y + 31 + i * 28, `• ${r.join('   •  ')}`, { size: 17.5, fill: '#f1f3f8', maxW: 846 })));
  out.push(line(512, y + 122, sources, { size: 12, weight: 'bold', fill: '#9fb0cf', anchor: 'middle', spacing: 0.8 }));
  return out.join('');
}

export function page() {
  const g = 12;
  const parts = [`<rect width="${W}" height="${H}" fill="${PAPER}"/>`, masthead()];
  parts.push(leadCard(20, 120, 600, 226));
  parts.push(hormuzCard(20, 358, 600, 176));
  parts.push(mapPanel(632, 120, 372, 172));
  parts.push(chipCard(632, 304, 372, 230));
  const cw = (W - 40 - 2 * g) / 3;
  const ch = 160;
  cards.forEach((c, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    parts.push(smallCard(20 + col * (cw + g), 546 + row * (ch + g), cw, ch, c));
  });
  parts.push(alsoStrip(546 + 2 * ch + g + 12));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
}
