// A hand-traced world in rough [lon, lat] outlines, drawn as a dot matrix so the coarse coastlines read cleanly.

const LAND = [
  // North America
  [[-168, 66], [-162, 70], [-140, 70], [-125, 70], [-110, 73], [-95, 72], [-85, 70], [-80, 73], [-70, 67], [-62, 60],
    [-56, 52], [-66, 45], [-70, 42], [-76, 38], [-76, 35], [-81, 31], [-80, 26], [-82, 26], [-84, 30], [-90, 29],
    [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-88, 16], [-84, 11], [-80, 8], [-77, 8], [-80, 7], [-86, 12],
    [-92, 14], [-96, 16], [-105, 20], [-110, 23], [-117, 32], [-122, 37], [-124, 42], [-124, 48], [-130, 55],
    [-140, 60], [-150, 61], [-158, 58], [-165, 61]],
  // Hudson Bay is water
  // Greenland
  [[-73, 78], [-60, 82], [-30, 83], [-20, 80], [-20, 72], [-30, 68], [-42, 60], [-50, 64], [-55, 70], [-60, 76]],
  // Iceland
  [[-24, 65.5], [-14, 66.5], [-13.5, 64.5], [-22, 63.5]],
  // South America
  [[-77, 8], [-72, 12], [-62, 11], [-52, 5], [-50, 0], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26],
    [-53, -34], [-58, -38], [-65, -41], [-66, -47], [-69, -52], [-72, -54], [-75, -50], [-73, -40], [-71, -30],
    [-70, -18], [-76, -14], [-81, -6], [-80, 0], [-78, 2]],
  // Scandinavia
  [[5, 58], [5, 62], [14, 68], [20, 70], [28, 71], [31, 70], [28, 66], [24, 65.5], [22, 63], [18, 60], [18, 57],
    [14, 56], [12, 58], [10, 59], [8, 58]],
  // Great Britain and Ireland
  [[-5.5, 50], [1.5, 51], [2, 53], [-3, 56], [-2, 58.5], [-5, 58.5], [-6, 56], [-4, 54], [-5, 52]],
  [[-10, 52], [-6, 52], [-6, 55], [-8, 55.3]],
  // Eurasia
  [[-9, 36.5], [-9, 43], [-2, 43.5], [-4.5, 48], [1, 50], [4, 51.5], [8, 54], [10, 54.5], [14, 54], [20, 54.5],
    [22, 57], [24, 59.5], [30, 60], [32, 65], [40, 66], [44, 68], [55, 68], [60, 70], [70, 73], [80, 73], [90, 76],
    [105, 78], [112, 74], [130, 72], [140, 72], [150, 71], [160, 70], [170, 70], [180, 68], [180, 65], [172, 62],
    [163, 60], [162, 56], [156, 51], [155, 57], [150, 59], [142, 59], [137, 54], [141, 50], [135, 43], [130, 42],
    [129, 36], [126, 35], [126, 38], [122, 40], [119, 38], [122, 37], [121, 32], [122, 30], [120, 26], [115, 23],
    [110, 21], [108, 22], [106, 19], [109, 12], [107, 10], [105, 9], [103, 10], [100, 13], [100, 8], [104, 1.5],
    [102, 2], [100, 5], [98, 8], [98, 15], [94, 17], [91, 22], [87, 21], [85, 19], [80, 15], [80, 10], [77, 8],
    [73, 17], [72, 21], [68, 23], [66, 25], [61, 25], [57, 26], [56, 27], [52, 28], [50, 30], [48, 30], [50, 26],
    [51, 24], [56, 24], [57, 23], [60, 22], [57, 19], [52, 16], [45, 13], [43, 13], [39, 21], [35, 28], [34, 28],
    [32, 30], [35, 33], [36, 36], [30, 36], [27, 37], [26, 40], [29, 41], [24, 41], [23, 38], [22, 37], [19, 40],
    [19, 42], [13, 45.5], [12, 44], [18, 40], [16, 38], [12, 42], [9, 44], [3, 43], [0, 39], [-2, 37], [-6, 36]],
  // Africa
  [[-17, 21], [-17, 15], [-15, 11], [-12, 7], [-8, 4.5], [-2, 5], [5, 6], [9, 4], [9, -1], [12, -5], [13, -12],
    [12, -17], [15, -27], [18, -34], [20, -35], [26, -34], [32, -29], [35, -24], [35, -20], [40, -15], [40, -10],
    [39, -5], [42, 0], [51, 11], [43, 12], [39, 16], [37, 20], [35, 24], [33, 28], [32, 31], [25, 32], [20, 31],
    [15, 32], [10, 34], [11, 37], [3, 37], [-6, 36], [-10, 30], [-13, 27]],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -16]],
  // Australia
  [[114, -22], [114, -34], [118, -35], [124, -33], [131, -31], [138, -35], [141, -38], [146, -39], [150, -37],
    [153, -30], [153, -25], [146, -19], [142, -11], [141, -17], [136, -12], [132, -11], [129, -15], [125, -14],
    [122, -18]],
  // Japan
  [[130, 31], [131, 34], [135, 33.5], [140, 35], [141, 38], [142, 41], [141.5, 45], [145, 44], [140, 41], [139, 38],
    [137, 37], [133, 36], [130, 34]],
  // Sumatra, Java, Borneo, New Guinea, Philippines, Taiwan, Sri Lanka, New Zealand
  [[95, 5.5], [98, 4], [104, -2], [106, -6], [103, -5], [100, -1], [95, 3]],
  [[106, -5.8], [114, -6.8], [114.5, -8.6], [106, -7.2]],
  [[109, 1], [111, -3], [116, -4], [118, 1], [117, 7], [115, 5], [111, 2]],
  [[131, -1], [141, -2.5], [148, -6], [150, -10.5], [141, -9], [138, -8], [135, -4], [131, -3]],
  [[120, 18.5], [122.5, 18.5], [126, 7], [122, 7], [120.5, 13]],
  [[120.2, 22], [121.8, 25.2], [121.2, 22]],
  [[79.8, 9.8], [81.8, 7.5], [80.2, 6]],
  [[172, -34], [178.5, -38], [175, -42], [171, -46], [167, -46], [172, -41]],
];

function inside(lon, lat, poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

export const isLand = (lon, lat) => LAND.some((p) => inside(lon, lat, p));

/** A projection for a box: equirectangular over the given lon/lat window. */
export function projection(box, view) {
  const sx = box.w / (view.lon1 - view.lon0);
  const sy = box.h / (view.lat0 - view.lat1);
  return {
    x: (lon) => box.x + (lon - view.lon0) * sx,
    y: (lat) => box.y + (view.lat0 - lat) * sy,
    lon: (x) => view.lon0 + (x - box.x) / sx,
    lat: (y) => view.lat0 - (y - box.y) / sy,
  };
}

/** Dots on a grid for every land point inside the box. */
export function dotMap(box, proj, { step = 7, r = 2.4, fill = '#4f6f8f' } = {}) {
  const out = [];
  for (let y = box.y + step / 2; y < box.y + box.h; y += step) {
    for (let x = box.x + step / 2; x < box.x + box.w; x += step) {
      if (isLand(proj.lon(x), proj.lat(y))) out.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`);
    }
  }
  return `<g fill="${fill}">${out.join('')}</g>`;
}

/** The "where it happened" panel: filled land, a light sea, and a numbered pin per story (nudged apart). */
export function mapPanel(x, y, w, h, stories, pin) {
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fffdf8" stroke="#d4c9b4"/>`];
  out.push(`<text x="${x + 10}" y="${y + 17}" font-family="Liberation Sans" font-weight="bold" font-size="11.5" fill="#b3261e" letter-spacing="0.8">WHERE IT HAPPENED · PINS 1–${stories.length}</text>`);
  const box = { x: x + 8, y: y + 24, w: w - 16, h: h - 30 };
  const view = { lon0: -170, lon1: 180, lat0: 80, lat1: -58 };
  // keep degrees square: fit the window's aspect inside the box
  const scale = Math.min(box.w / (view.lon1 - view.lon0), box.h / (view.lat0 - view.lat1));
  const mw = scale * (view.lon1 - view.lon0);
  const mh = scale * (view.lat0 - view.lat1);
  const inner = { x: box.x + (box.w - mw) / 2, y: box.y + (box.h - mh) / 2, w: mw, h: mh };
  const p = projection(inner, view);
  out.push(`<rect x="${inner.x}" y="${inner.y}" width="${inner.w}" height="${inner.h}" rx="4" fill="#dbe9f1"/>`);
  const paths = LAND.map((poly) => 'M' + poly.map(([lon, lat]) => `${p.x(lon).toFixed(1)} ${p.y(lat).toFixed(1)}`).join(' L') + ' Z');
  out.push(`<path d="${paths.join(' ')}" fill="#d9c49a" stroke="#b9a273" stroke-width="0.6"/>`);
  const placed = [];
  for (const s of stories) {
    let px = p.x(s.lon);
    let py = p.y(s.lat);
    for (let k = 0; k < 8 && placed.some(([qx, qy]) => Math.hypot(qx - px, qy - py) < 13); k++) {
      const a = (k * Math.PI) / 4;
      px = p.x(s.lon) + Math.cos(a) * 13;
      py = p.y(s.lat) + Math.sin(a) * 13;
    }
    placed.push([px, py]);
    out.push(pin(px, py, s.n, 7));
  }
  return out.join('');
}
