// Text helpers: XML escaping, a rough width estimate for Liberation fonts, and auto-shrinking lines.

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Average advance per character as a share of the font size, by face (bold caps dominate the headlines).
const FACE = {
  sans: { family: 'Liberation Sans', upper: 0.72, lower: 0.56, other: 0.5 },
  narrow: { family: 'Liberation Sans Narrow', upper: 0.6, lower: 0.47, other: 0.42 },
  serif: { family: 'Liberation Serif', upper: 0.74, lower: 0.5, other: 0.5 },
};

export function width(text, size, face = 'sans') {
  const f = FACE[face];
  let w = 0;
  for (const ch of text) {
    if (ch === ' ') w += 0.28;
    else if (/[A-ZÁÉÍÑÓÚ%]/.test(ch)) w += ch === 'I' ? 0.3 : ch === 'M' || ch === 'W' ? 0.86 : f.upper;
    else if (/[a-zñáéíóú]/.test(ch)) w += /[iljtf]/.test(ch) ? 0.3 : ch === 'm' || ch === 'w' ? 0.85 : f.lower;
    else if (/[0-9]/.test(ch)) w += 0.56;
    else w += f.other * (/[.,'’·:;]/.test(ch) ? 0.6 : 1);
  }
  return w * size;
}

/** One text line; shrinks its size so it fits maxW when given. */
export function line(x, y, text, { size = 16, face = 'sans', weight = 'normal', fill = '#1a1a1a', anchor = 'start', maxW = 0, spacing = 0 } = {}) {
  let s = size;
  if (maxW) while (s > 8 && width(text, s, face) + spacing * text.length > maxW) s -= 0.5;
  const ls = spacing ? ` letter-spacing="${spacing}"` : '';
  return `<text x="${x}" y="${y}" font-family="${FACE[face].family}" font-weight="${weight}" font-size="${s}" fill="${fill}" text-anchor="${anchor}"${ls}>${esc(text)}</text>`;
}

/** Several lines sharing one size: the largest that fits every line in maxW. */
export function block(x, y, lines, { size = 16, lead = 1.2, face = 'sans', weight = 'normal', fill = '#1a1a1a', maxW = 0 } = {}) {
  let s = size;
  if (maxW) while (s > 8 && lines.some((t) => width(t, s, face) > maxW)) s -= 0.5;
  return lines.map((t, i) => line(x, y + i * s * lead, t, { size: s, face, weight, fill })).join('');
}
