// Flat illustrations, each drawn in its own 100x100 unit box (scenes in wider boxes), placed with a transform.

const place = (x, y, s, body, unit = 100) => `<g transform="translate(${x} ${y}) scale(${s / unit})">${body}</g>`;

// A Shahed-style delta-wing drone, nose pointing along +x, centred on 0,0.
const drone = (x, y, rot, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M14 0 L-6 -13 L-10 -13 L-6 0 L-10 13 L-6 13 Z" fill="#20242c"/><rect x="-13" y="-2" width="6" height="4" fill="#20242c"/></g>`;

const burst = (x, y, r, a = '#ffb300', b = '#ff6d00') => {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const rr = i % 2 ? r * 0.5 : r;
    const t = (i / 16) * Math.PI * 2;
    pts.push(`${(x + Math.cos(t) * rr).toFixed(1)},${(y + Math.sin(t) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${a}"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="${b}"/>`;
};

const smoke = (x, y, k = 1) =>
  `<g fill="#5d6470" opacity="0.9"><circle cx="${x}" cy="${y}" r="${12 * k}"/><circle cx="${x + 12 * k}" cy="${y - 12 * k}" r="${14 * k}"/><circle cx="${x + 2 * k}" cy="${y - 26 * k}" r="${11 * k}"/><circle cx="${x + 20 * k}" cy="${y - 34 * k}" r="${10 * k}"/></g>`;

/** Kyiv at dusk: golden domes, a mall hit by a drone, drones still inbound. 360x200 units. */
export function kyivScene(x, y, w) {
  const b = [];
  b.push('<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2440"/><stop offset="1" stop-color="#7a4a52"/></linearGradient></defs>');
  b.push('<rect width="360" height="200" fill="url(#dusk)"/>');
  // distant skyline
  b.push('<g fill="#2a2f45">');
  for (const [bx, bw, bh] of [[0, 30, 70], [28, 22, 95], [48, 34, 60], [250, 26, 85], [274, 30, 66], [302, 22, 100], [322, 38, 74]]) b.push(`<rect x="${bx}" y="${200 - bh}" width="${bw}" height="${bh}"/>`);
  b.push('</g>');
  // St Sophia style church with golden domes
  b.push('<g><rect x="80" y="128" width="70" height="72" fill="#e9e2d0"/><rect x="104" y="104" width="22" height="30" fill="#e9e2d0"/>');
  b.push('<path d="M104 106 Q115 80 126 106 Z" fill="#f2b705"/><rect x="113.5" y="72" width="3" height="12" fill="#f2b705"/><rect x="110" y="76" width="10" height="2.5" fill="#f2b705"/>');
  b.push('<path d="M82 130 Q90 114 98 130 Z" fill="#f2b705"/><path d="M132 130 Q140 114 148 130 Z" fill="#f2b705"/>');
  b.push('<g fill="#7c8db0"><rect x="92" y="146" width="8" height="16" rx="4"/><rect x="111" y="146" width="8" height="16" rx="4"/><rect x="130" y="146" width="8" height="16" rx="4"/></g></g>');
  // the mall, hit
  b.push('<rect x="170" y="120" width="120" height="80" fill="#c9ccd6"/><rect x="170" y="112" width="120" height="12" fill="#8d93a5"/>');
  b.push('<text x="230" y="146" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="15" fill="#2a2f45">MALL</text>');
  b.push('<g fill="#53607a">');
  for (let i = 0; i < 5; i++) b.push(`<rect x="${178 + i * 22}" y="156" width="16" height="14"/>`);
  b.push('</g><rect x="214" y="176" width="32" height="24" fill="#3a4157"/>');
  b.push('<text x="230" y="194" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="14" fill="#e53935">M</text>');
  // damage: a bite out of the roof, fire and smoke
  b.push('<path d="M252 112 L262 124 L272 116 L282 128 L290 112 Z" fill="#7a4a52"/>');
  b.push(smoke(258, 92, 1.3));
  b.push(burst(268, 116, 22));
  // drones inbound with contrails
  b.push('<g stroke="#f1d9b5" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.8" fill="none"><path d="M20 30 Q90 40 150 52"/><path d="M60 14 Q140 20 205 32"/></g>');
  b.push(drone(160, 54, 12, 1.1));
  b.push(drone(214, 34, 10, 1));
  b.push(drone(300, 60, 170, 0.9));
  // air defence tracer from the right
  b.push('<path d="M360 150 L302 64" stroke="#ffd54f" stroke-width="2" stroke-dasharray="6 5"/>');
  b.push(burst(318, 24, 9, '#ffe082', '#ffb300'));
  return place(x, y, w, b.join(''), 360);
}

/** A tanker ablaze on a mined strait, a US jet overhead. 360x170 units. */
export function hormuzScene(x, y, w) {
  const b = [];
  b.push('<rect width="360" height="170" fill="#cfe3ea"/>');
  b.push('<path d="M0 0 H360 V60 Q300 50 250 62 Q200 70 150 58 Q90 46 0 58 Z" fill="#d9c7a4"/>'); // far shore (Oman)
  b.push('<rect y="104" width="360" height="66" fill="#1e5a78"/><rect y="96" width="360" height="12" fill="#2b6f8f"/>');
  // jet
  b.push('<g transform="translate(70 30) rotate(-6)"><path d="M0 0 L30 -3 L40 0 L30 3 Z M14 -1 L6 -12 L12 -12 L22 -1 Z M14 1 L6 12 L12 12 L22 1 Z" fill="#37474f"/></g>');
  // tanker
  b.push('<path d="M60 96 L300 96 L284 122 L72 122 Z" fill="#7a2e1f"/><rect x="60" y="90" width="240" height="8" fill="#a33b26"/>');
  b.push('<rect x="250" y="62" width="34" height="30" fill="#eceff1"/><rect x="262" y="50" width="10" height="14" fill="#263238"/>');
  b.push('<g fill="#f5f5f5"><rect x="254" y="68" width="6" height="5"/><rect x="264" y="68" width="6" height="5"/><rect x="274" y="68" width="6" height="5"/></g>');
  b.push('<g stroke="#5d4037" stroke-width="3"><line x1="90" y1="90" x2="230" y2="90"/></g>');
  // fire and smoke
  b.push(smoke(126, 54, 1.8));
  b.push(burst(130, 88, 26));
  b.push('<path d="M106 92 Q112 70 120 84 Q126 62 136 82 Q146 66 152 92 Z" fill="#ff6d00"/>');
  // mine
  b.push('<g transform="translate(320 140)"><circle r="13" fill="#212121"/>');
  for (let i = 0; i < 8; i++) {
    const t = (i / 8) * Math.PI * 2;
    b.push(`<line x1="${(Math.cos(t) * 12).toFixed(1)}" y1="${(Math.sin(t) * 12).toFixed(1)}" x2="${(Math.cos(t) * 19).toFixed(1)}" y2="${(Math.sin(t) * 19).toFixed(1)}" stroke="#212121" stroke-width="3"/>`);
  }
  b.push('<circle r="4" cx="-4" cy="-4" fill="#616161"/></g>');
  b.push('<text x="352" y="50" text-anchor="end" font-family="Liberation Sans" font-weight="bold" font-size="15" fill="#5d4a2e">OMAN</text>');
  return place(x, y, w, b.join(''), 360);
}

/** An AI chip in a smuggler's crate under the Capitol dome. 100x100. */
export function chipIcon(x, y, s) {
  const b = [];
  b.push('<path d="M20 34 Q50 4 80 34 Z" fill="#cfd8dc"/><rect x="47" y="8" width="6" height="10" fill="#cfd8dc"/><rect x="14" y="34" width="72" height="8" fill="#b0bec5"/>');
  b.push('<g fill="#00695c">');
  for (let i = 0; i < 5; i++) {
    b.push(`<rect x="${30 + i * 9}" y="46" width="4" height="8"/><rect x="${30 + i * 9}" y="90" width="4" height="8"/>`);
    b.push(`<rect x="18" y="${58 + i * 7}" width="8" height="4"/><rect x="74" y="${58 + i * 7}" width="8" height="4"/>`);
  }
  b.push('</g><rect x="26" y="54" width="48" height="36" rx="4" fill="#004d40"/><text x="50" y="80" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="20" fill="#a7ffeb">AI</text>');
  return place(x, y, s, b.join(''));
}

export function bitcoinIcon(x, y, s) {
  return place(x, y, s, [
    '<circle cx="42" cy="50" r="34" fill="#f7931a"/><circle cx="42" cy="50" r="27" fill="none" stroke="#fff3e0" stroke-width="3"/>',
    '<text x="42" y="64" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="40" fill="#fff">₿</text>',
    '<path d="M76 18 L76 66 L66 66 L82 90 L98 66 L88 66 L88 18 Z" fill="#c62828"/>',
  ].join(''));
}

export function elNinoIcon(x, y, s) {
  const rays = [];
  for (let i = 0; i < 10; i++) {
    const t = (i / 10) * Math.PI * 2;
    rays.push(`<line x1="${(40 + Math.cos(t) * 22).toFixed(1)}" y1="${(36 + Math.sin(t) * 22).toFixed(1)}" x2="${(40 + Math.cos(t) * 31).toFixed(1)}" y2="${(36 + Math.sin(t) * 31).toFixed(1)}"/>`);
  }
  return place(x, y, s, [
    `<g stroke="#ff8f00" stroke-width="4" stroke-linecap="round">${rays.join('')}</g><circle cx="40" cy="36" r="17" fill="#ff6f00"/>`,
    '<g fill="none" stroke="#0277bd" stroke-width="5" stroke-linecap="round"><path d="M4 78 Q14 70 24 78 T44 78 T64 78"/><path d="M4 92 Q14 84 24 92 T44 92 T64 92"/></g>',
    '<rect x="78" y="10" width="12" height="62" rx="6" fill="#eceff1" stroke="#b71c1c" stroke-width="3"/><rect x="81.5" y="22" width="5" height="52" fill="#d32f2f"/><circle cx="84" cy="80" r="11" fill="#d32f2f"/>',
  ].join(''));
}

const person = (x, y, c) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/><path d="M${x - 9} ${y + 22} Q${x} ${y + 2} ${x + 9} ${y + 22} Z" fill="${c}"/>`;

export function defectIcon(x, y, s) {
  const b = ['<rect x="2" y="8" width="34" height="84" rx="6" fill="#e3e8f2"/><rect x="64" y="8" width="34" height="84" rx="6" fill="#d6e4f7"/>'];
  for (let i = 0; i < 3; i++) b.push(person(19, 20 + i * 26, '#90a4ae'));
  for (let i = 0; i < 3; i++) {
    b.push(person(73, 20 + i * 26, '#1565c0'));
    b.push(person(89, 20 + i * 26, '#1565c0'));
  }
  b.push('<path d="M38 50 H56 V42 L66 52 L56 62 V54 H38 Z" fill="#0d47a1"/>');
  return place(x, y, s, b.join(''));
}

export function planeIcon(x, y, s) {
  return place(x, y, s, [
    '<rect x="4" y="62" width="92" height="10" fill="#ffcd00"/><rect x="4" y="72" width="92" height="10" fill="#003893"/><rect x="4" y="82" width="92" height="10" fill="#cf142b"/>',
    '<g fill="#fff">',
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${30 + i * 5.7}" cy="${78 - Math.sin((i / 7) * Math.PI) * 4}" r="1.6"/>`),
    '</g>',
    '<g transform="translate(52 30) rotate(18)"><path d="M-34 0 Q-34 -5 -26 -5 L26 -4 Q36 0 26 4 L-26 5 Q-34 5 -34 0 Z" fill="#6a1b9a"/><path d="M-4 -4 L-16 -26 L-8 -26 L10 -4 Z M-4 4 L-16 26 L-8 26 L10 4 Z M-30 -4 L-36 -14 L-30 -14 L-22 -4 Z" fill="#4a148c"/></g>',
  ].join(''));
}

export function parliamentIcon(x, y, s) {
  const b = ['<path d="M8 58 Q50 22 92 58 Z" fill="#a5d6a7"/><rect x="6" y="58" width="88" height="8" fill="#2e7d32"/>'];
  b.push('<g fill="#2e7d32">');
  for (let i = 0; i < 8; i++) b.push(`<rect x="${10 + i * 11}" y="66" width="6" height="22"/>`);
  b.push('</g><rect x="4" y="88" width="92" height="8" fill="#1b5e20"/>');
  b.push('<rect x="54" y="2" width="44" height="26" rx="13" fill="#ad1457"/><text x="76" y="21" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="17" fill="#fff">33%</text>');
  return place(x, y, s, b.join(''));
}

export function tentIcon(x, y, s) {
  const b = ['<g stroke="#78909c" stroke-width="3" stroke-linecap="round">'];
  for (const [rx, ry] of [[14, 4], [34, 10], [58, 2], [80, 8], [92, 22], [6, 22]]) b.push(`<line x1="${rx}" y1="${ry}" x2="${rx - 5}" y2="${ry + 12}"/>`);
  b.push('</g><path d="M14 74 L46 26 L78 74 Z" fill="#eceff1"/><path d="M46 26 L36 74 L56 74 Z" fill="#455a64"/>');
  b.push('<path d="M60 74 L76 46 L96 74 Z" fill="#cfd8dc"/>');
  b.push('<path d="M0 70 Q12 64 24 70 T48 70 T72 70 T100 70 V100 H0 Z" fill="#5d7f99"/><path d="M0 84 Q12 78 24 84 T48 84 T72 84 T100 84" fill="none" stroke="#b3cde0" stroke-width="3"/>');
  return place(x, y, s, b.join(''));
}

export const ICONS = { bitcoin: bitcoinIcon, elnino: elNinoIcon, defect: defectIcon, plane: planeIcon, parliament: parliamentIcon, tent: tentIcon };
