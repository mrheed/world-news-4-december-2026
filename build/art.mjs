// Card art: a tinted band with a drawn icon (or a full scene for the big cards) and the story's key figure.

import { kyivScene, hormuzScene, ICONS as OLD, chipIcon } from './icons.mjs';

const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s / 100})">${body}</g>`;

// Extra 100x100 icons.
const NEW = {
  candles: () => {
    const b = ['<rect x="4" y="84" width="92" height="8" rx="2" fill="#5d4037"/>'];
    for (let i = 0; i < 5; i++) {
      const x = 10 + i * 18;
      b.push(`<rect x="${x}" y="46" width="10" height="38" fill="#f5f0e6"/><path d="M${x + 5} 30 Q${x + 12} 40 ${x + 5} 46 Q${x - 2} 40 ${x + 5} 30 Z" fill="#ffb300"/>`);
    }
    return b.join('');
  },
  flag: (c1 = '#0057b7', c2 = '#ffd700') => `<rect x="14" y="6" width="4" height="90" fill="#5d4037"/><path d="M18 10 H90 V34 H18 Z" fill="${c1}"/><path d="M18 34 H90 V58 H18 Z" fill="${c2}"/>`,
  train: () => '<rect x="6" y="30" width="88" height="44" rx="10" fill="#2e7d32"/><g fill="#e8f5e9"><rect x="14" y="38" width="16" height="14"/><rect x="36" y="38" width="16" height="14"/><rect x="58" y="38" width="16" height="14"/></g><rect x="78" y="38" width="10" height="24" fill="#ffd54f"/><circle cx="24" cy="78" r="7" fill="#263238"/><circle cx="76" cy="78" r="7" fill="#263238"/><rect y="86" width="100" height="5" fill="#5d4037"/>',
  gavel: () => '<rect x="10" y="80" width="56" height="12" rx="3" fill="#6d4c41"/><g transform="rotate(-35 60 40)"><rect x="40" y="24" width="44" height="22" rx="4" fill="#8d6e63"/><rect x="58" y="44" width="8" height="46" fill="#a1887f"/></g>',
  rate: () => '<polyline points="6,80 28,66 46,72 66,44 90,22" fill="none" stroke="#1557a8" stroke-width="8" stroke-linejoin="round"/><path d="M76 16 L96 16 L96 36 Z" fill="#1557a8"/><rect x="6" y="88" width="88" height="4" fill="#90a4ae"/>',
  fall: () => '<polyline points="6,22 28,36 46,30 66,58 90,80" fill="none" stroke="#c62828" stroke-width="8" stroke-linejoin="round"/><path d="M76 86 L96 86 L96 66 Z" fill="#c62828"/><rect x="6" y="94" width="88" height="3" fill="#90a4ae"/>',
  bars: () => '<g fill="#1557a8"><rect x="8" y="56" width="16" height="36"/><rect x="30" y="40" width="16" height="52"/><rect x="52" y="48" width="16" height="44"/></g><rect x="74" y="70" width="16" height="22" fill="#c62828"/><rect x="4" y="92" width="92" height="4" fill="#455a64"/>',
  sun: () => {
    const b = [];
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * Math.PI * 2;
      b.push(`<line x1="${(50 + Math.cos(t) * 30).toFixed(1)}" y1="${(50 + Math.sin(t) * 30).toFixed(1)}" x2="${(50 + Math.cos(t) * 44).toFixed(1)}" y2="${(50 + Math.sin(t) * 44).toFixed(1)}"/>`);
    }
    return `<g stroke="#ff8f00" stroke-width="6" stroke-linecap="round">${b.join('')}</g><circle cx="50" cy="50" r="24" fill="#ff6f00"/>`;
  },
  flood: () => '<path d="M20 50 L50 22 L80 50 V74 H20 Z" fill="#8d6e63"/><rect x="42" y="56" width="16" height="18" fill="#4e342e"/><path d="M0 64 Q12 56 25 64 T50 64 T75 64 T100 64 V100 H0 Z" fill="#1e6fa8" opacity="0.9"/><path d="M0 80 Q12 72 25 80 T50 80 T75 80 T100 80" fill="none" stroke="#bbdefb" stroke-width="4"/>',
  quake: () => '<rect x="10" y="30" width="34" height="60" fill="#90a4ae"/><rect x="56" y="18" width="34" height="72" fill="#78909c"/><path d="M50 4 L40 30 L56 46 L42 70 L58 96" fill="none" stroke="#3e2723" stroke-width="6" stroke-linejoin="round"/><rect y="90" width="100" height="8" fill="#6d4c41"/>',
  ballot: () => '<rect x="14" y="44" width="72" height="50" rx="4" fill="#1557a8"/><rect x="34" y="40" width="32" height="6" fill="#0d3c7a"/><path d="M36 8 H66 V44 H36 Z" fill="#fff" stroke="#90a4ae" stroke-width="2"/><path d="M42 26 L49 34 L62 16" fill="none" stroke="#2e7d32" stroke-width="5"/>',
  rocket: () => '<path d="M50 4 Q70 24 66 64 H34 Q30 24 50 4 Z" fill="#eceff1" stroke="#455a64" stroke-width="3"/><circle cx="50" cy="34" r="8" fill="#1e88e5"/><path d="M34 52 L18 74 L34 68 Z M66 52 L82 74 L66 68 Z" fill="#c62828"/><path d="M40 66 Q50 100 60 66 Z" fill="#ff9800"/>',
  medical: () => '<circle cx="50" cy="50" r="44" fill="#e53935"/><rect x="40" y="20" width="20" height="60" fill="#fff"/><rect x="20" y="40" width="60" height="20" fill="#fff"/>',
  virus: () => {
    const b = ['<circle cx="50" cy="50" r="26" fill="#7b1fa2"/>'];
    for (let i = 0; i < 10; i++) {
      const t = (i / 10) * Math.PI * 2;
      b.push(`<line x1="${(50 + Math.cos(t) * 26).toFixed(1)}" y1="${(50 + Math.sin(t) * 26).toFixed(1)}" x2="${(50 + Math.cos(t) * 40).toFixed(1)}" y2="${(50 + Math.sin(t) * 40).toFixed(1)}" stroke="#7b1fa2" stroke-width="5"/><circle cx="${(50 + Math.cos(t) * 42).toFixed(1)}" cy="${(50 + Math.sin(t) * 42).toFixed(1)}" r="5" fill="#ab47bc"/>`);
    }
    return b.join('');
  },
  ball: () => '<circle cx="50" cy="50" r="42" fill="#fff" stroke="#212121" stroke-width="4"/><polygon points="50,32 66,44 60,62 40,62 34,44" fill="#212121"/><path d="M50 32 V10 M66 44 L86 36 M60 62 L72 82 M40 62 L28 82 M34 44 L14 36" stroke="#212121" stroke-width="3"/>',
  chess: () => '<rect x="10" y="86" width="80" height="8" rx="2" fill="#37474f"/><path d="M30 86 L34 60 H66 L70 86 Z" fill="#212121"/><rect x="36" y="48" width="28" height="12" fill="#212121"/><circle cx="50" cy="36" r="13" fill="#212121"/><rect x="47" y="8" width="6" height="18" fill="#212121"/><rect x="41" y="13" width="18" height="6" fill="#212121"/>',
  missile: () => '<g transform="rotate(35 50 50)"><rect x="40" y="8" width="20" height="66" rx="10" fill="#546e7a"/><path d="M40 60 L28 82 L40 76 Z M60 60 L72 82 L60 76 Z" fill="#37474f"/><path d="M44 74 Q50 98 56 74 Z" fill="#ff9800"/></g>',
  building: () => '<path d="M8 36 L50 10 L92 36 Z" fill="#8d6e63"/><rect x="12" y="36" width="76" height="8" fill="#a1887f"/><g fill="#bcaaa4"><rect x="18" y="46" width="10" height="38"/><rect x="36" y="46" width="10" height="38"/><rect x="54" y="46" width="10" height="38"/><rect x="72" y="46" width="10" height="38"/></g><rect x="8" y="84" width="84" height="10" fill="#8d6e63"/>',
  handshake: () => '<path d="M4 46 L30 34 L50 44 L70 34 L96 46 L80 70 L60 80 L40 80 L20 70 Z" fill="#ffcc80" stroke="#e65100" stroke-width="3"/><path d="M34 54 L48 64 M42 50 L56 60 M50 46 L62 56" stroke="#e65100" stroke-width="3"/>',
  ship: () => '<path d="M8 60 H92 L80 82 H20 Z" fill="#37474f"/><rect x="30" y="40" width="40" height="20" fill="#cfd8dc"/><rect x="44" y="24" width="10" height="16" fill="#c62828"/><path d="M0 86 Q12 80 25 86 T50 86 T75 86 T100 86 V100 H0 Z" fill="#1e6fa8"/>',
  fire: () => '<path d="M50 6 Q78 40 70 64 Q66 90 50 94 Q30 92 28 70 Q26 50 40 36 Q42 54 52 56 Q46 30 50 6 Z" fill="#ff6d00"/><path d="M50 50 Q64 66 58 82 Q50 92 42 82 Q38 70 50 50 Z" fill="#ffca28"/>',
  people: () => [0, 1, 2, 3].map((i) => `<circle cx="${16 + i * 22}" cy="${40 - (i % 2) * 6}" r="9" fill="#5d4037"/><path d="M${4 + i * 22} ${84} Q${16 + i * 22} ${48 - (i % 2) * 6} ${28 + i * 22} 84 Z" fill="#6d4c41"/>`).join(''),
  money: () => '<rect x="6" y="26" width="88" height="50" rx="6" fill="#43a047"/><circle cx="50" cy="51" r="16" fill="#a5d6a7"/><text x="50" y="58" text-anchor="middle" font-family="Liberation Sans" font-weight="bold" font-size="20" fill="#1b5e20">$</text>',
  chip: () => '',
  drone: () => '<g transform="translate(50 50) rotate(-20)"><path d="M40 0 L-20 -36 L-30 -36 L-18 0 L-30 36 L-20 36 Z" fill="#263238"/><rect x="-40" y="-5" width="16" height="10" fill="#263238"/></g>',
  snow: () => '<g stroke="#4fc3f7" stroke-width="6" stroke-linecap="round"><line x1="50" y1="8" x2="50" y2="92"/><line x1="14" y1="29" x2="86" y2="71"/><line x1="14" y1="71" x2="86" y2="29"/></g>',
  bottle: () => '<path d="M40 6 H60 V30 Q76 40 76 56 V92 H24 V56 Q24 40 40 30 Z" fill="#6d4c41"/><rect x="28" y="54" width="44" height="26" fill="#f5f0e6"/><path d="M42 60 L58 74 M58 60 L42 74" stroke="#c62828" stroke-width="5"/><rect x="38" y="2" width="24" height="8" fill="#3e2723"/>',
  leaflets: () => '<g transform="translate(46 26) rotate(-8)"><path d="M-34 0 Q-34 -5 -26 -5 L26 -4 Q36 0 26 4 L-26 5 Q-34 5 -34 0 Z" fill="#37474f"/><path d="M-4 -4 L-16 -24 L-8 -24 L10 -4 Z M-4 4 L-16 24 L-8 24 L10 4 Z M-30 -4 L-36 -13 L-30 -13 L-22 -4 Z" fill="#263238"/></g><g fill="#fff" stroke="#546e7a" stroke-width="1.5"><rect x="14" y="56" width="14" height="18" transform="rotate(-20 21 65)"/><rect x="40" y="66" width="14" height="18" transform="rotate(15 47 75)"/><rect x="66" y="52" width="14" height="18" transform="rotate(-10 73 61)"/><rect x="82" y="78" width="14" height="18" transform="rotate(25 89 87)"/><rect x="24" y="82" width="14" height="18" transform="rotate(8 31 91)"/></g>',
};

function icon(name, x, y, s) {
  if (name === 'chip') return chipIcon(x, y, s);
  if (OLD[name]) return OLD[name](x, y, s);
  const f = NEW[name];
  return f ? at(x, y, s, f()) : '';
}

/** Art for a card c of w x h: c.art = { bg: [top, bottom], icon, stat, statSub, statColor, scene } */
export function cardArt(c, w, h) {
  const a = c.art;
  const id = `g${c.n}`;
  const out = [`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a.bg[0]}"/><stop offset="1" stop-color="${a.bg[1]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`];
  if (a.scene === 'kyiv') out.push(`<svg x="0" y="0" width="${w * 0.62}" height="${h}" viewBox="0 30 360 170" preserveAspectRatio="xMidYMid slice">${kyivScene(0, 0, 360)}</svg>`);
  else if (a.scene === 'hormuz') out.push(`<svg x="0" y="0" width="${w * 0.62}" height="${h}" viewBox="0 20 360 150" preserveAspectRatio="xMidYMid slice">${hormuzScene(0, 0, 360)}</svg>`);
  else {
    const s = h - 14;
    out.push(icon(a.icon, h > 70 ? 34 : 26, 7, s));
    if (a.icon2) out.push(icon(a.icon2, (h > 70 ? 34 : 26) + s * 0.95, 7 + s * 0.25, s * 0.75));
  }
  if (a.stat) {
    const big = h > 70;
    const xr = w - 10;
    out.push(`<text x="${xr}" y="${big ? h * 0.56 : h * 0.6}" text-anchor="end" font-family="Liberation Serif" font-weight="bold" font-size="${big ? 36 : 24}" fill="${a.statColor || '#b3261e'}" stroke="#fffdf8" stroke-width="${big ? 4 : 3}" paint-order="stroke">${a.stat}</text>`);
    if (a.statSub) out.push(`<text x="${xr}" y="${big ? h * 0.56 + 20 : h * 0.6 + 14}" text-anchor="end" font-family="Liberation Sans" font-weight="bold" font-size="${big ? 13 : 10}" fill="#1f2328" stroke="#fffdf8" stroke-width="3" paint-order="stroke">${a.statSub}</text>`);
  }
  return out.join('');
}
