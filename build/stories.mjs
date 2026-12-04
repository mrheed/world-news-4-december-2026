// The day's stories, as reported on 3–4 December 2026 (sources named in the footer).
// Each headline is hand-broken into lines so the layout never guesses a text width.

export const DATE_LINE = 'FRIDAY 4 DECEMBER 2026';

export const lead = {
  tag: 'UKRAINE · WAR',
  color: '#c62828',
  head: ['KYIV UNDER FIRE', 'FOR A THIRD DAY'],
  sub: [
    'Russian drones hit a mall above',
    'a Kyiv metro station; 33 killed',
    'across Ukraine in one day.',
    'Germany rushes IRIS-T missiles',
    'after its embassy is damaged.',
  ],
};

export const second = {
  tag: 'IRAN WAR · GULF',
  color: '#e65100',
  head: ['MORE TANKERS HIT', 'MINES IN HORMUZ'],
  sub: [
    'Iran says a tanker blew up as it',
    'left under US air cover. UN: 150+',
    'ships attacked in the region in 2026.',
  ],
};

export const third = {
  tag: 'US · AI CHIPS',
  color: '#00695c',
  head: ['NVIDIA CHIEF ADMITS', 'CHIPS SMUGGLED'],
  sub: [
    'Jensen Huang tells',
    'a Senate panel AI',
    'chips are being',
    'smuggled into China.',
  ],
};

// Small cards, in grid order (three columns, two rows).
export const cards = [
  {
    tag: 'MARKETS',
    color: '#ef6c00',
    icon: 'bitcoin',
    head: ['BITCOIN SINKS', 'TO 2-YEAR LOW'],
    sub: ['Down ~14% after NSA', 'quantum-code warning'],
  },
  {
    tag: 'CLIMATE · UN',
    color: '#d84315',
    icon: 'elnino',
    head: ['RECORD EL NIÑO', 'NEARS ITS PEAK'],
    sub: ['WMO: Pacific set to run', '3.6°C above normal'],
  },
  {
    tag: 'ISRAEL',
    color: '#1565c0',
    icon: 'defect',
    head: ['SIX MPs QUIT', "BENNETT'S PARTY"],
    sub: ['Eisenkot closes in on a', 'government; 6 Dec deadline'],
  },
  {
    tag: 'VENEZUELA',
    color: '#6a1b9a',
    icon: 'plane',
    head: ['GONZÁLEZ FLIES', 'HOME FROM EXILE'],
    sub: ['Opposition leader back', 'after two years in Spain'],
  },
  {
    tag: 'INDIA',
    color: '#2e7d32',
    icon: 'parliament',
    head: ["WOMEN'S QUOTA", 'BILLS CLEARED'],
    sub: ['33% of seats; Parliament', 'set to grow by half'],
  },
  {
    tag: 'GAZA',
    color: '#37474f',
    icon: 'tent',
    head: ['WINTER FLOODS', 'SWAMP TENTS'],
    sub: ['Boy, 5, drowns as storms', 'hit displaced families'],
  },
];

export const also = [
  'Ethiopia: PM Abiy to become president under new constitution',
  'UN condemns drone strike on aid compound in Nyala, Sudan',
  'Norway ousts Nobel committee chair, a first in 125 years',
  'EU tightens visas for Russians',
  'US jobless claims hit 57-year low',
];

export const sources = 'SOURCES: REUTERS · AP · AL JAZEERA · UN NEWS · KYIV INDEPENDENT · WMO';

// Map pins: [label, lon, lat, label dx, label dy, color, anchor]
export const pins = [
  ['KYIV', 30.5, 50.4, 10, -10, '#c62828', 'start'],
  ['HORMUZ', 56.3, 26.5, 10, 16, '#e65100', 'start'],
  ['WASHINGTON', -77.0, 38.9, -8, -9, '#00695c', 'middle'],
  ['CARACAS', -66.9, 10.5, 9, 14, '#6a1b9a', 'start'],
  ['ISRAEL · GAZA', 34.8, 31.6, -10, 2, '#1565c0', 'end'],
  ['NEW DELHI', 77.2, 28.6, 10, -6, '#2e7d32', 'start'],
  ['ADDIS ABABA', 38.7, 9.0, 10, 14, '#455a64', 'start'],
  ['OSLO', 10.7, 59.9, -10, -6, '#455a64', 'end'],
];
