// The day's stories: each happened or first broke on Friday 4 December 2026 (any time zone), with its outlets.
// Status: CONFIRMED (2+ outlets), REPORTED (one outlet), OFFICIAL (government, agency or data), CLAIM (one side),
// TODAY (scheduled for the day). Counts in the title bar are computed from these lists, never typed.

// region of each story, for the title-bar count
const R = {
  SEA: 'Southeast Asia', EEU: 'Eastern Europe', GULF: 'Iran & Gulf', SAS: 'South Asia', NAM: 'North America',
  RUS: 'Russia', MEA: 'Middle East', EAF: 'East Africa', EAS: 'East Asia', OCE: 'Australia', CAR: 'Caribbean',
  WAF: 'West Africa', SAF: 'Southern Africa', PAC: 'Pacific Islands', WEU: 'Western Europe', SAM: 'South America',
};

export const big = [
  {
    n: 1, region: R.SEA, place: 'Indonesia', topic: 'Papua unrest', lon: 138.9, lat: -4.1,
    head: ['Papua unrest: 62', 'killed, police say'],
    sum: ['69 injured and more than 11,000 evacuated;', '39 of the dead were in Wamena.'],
    why: ["A student's killing and false reports", 'of 18 dead set off the riots.'],
    src: 'Indonesian police · Al Jazeera · Reuters · AP · Nikkei', status: 'CONFIRMED',
    art: { bg: ['#ffe0b2', '#ffab76'], icon: 'fire', icon2: 'people', stat: '62', statSub: 'KILLED · 11,000+ EVACUATED' },
  },
  {
    n: 2, region: R.EEU, place: 'Ukraine', topic: 'War', lon: 30.5, lat: 50.4,
    head: ['Russian strikes kill', '11 across Ukraine'],
    sum: ['77 injured in a day; substations in Kyiv and', 'Dnipropetrovsk oblasts hit, power cut.'],
    why: ['Moscow is escalating its attacks on', "Ukraine's power grid."],
    src: 'Kyiv Independent · France 24 · LB.ua', status: 'CONFIRMED',
    art: { bg: ['#1b2440', '#7a4a52'], scene: 'kyiv', stat: '11', statSub: 'KILLED · 77 INJURED' },
  },
  {
    n: 3, region: R.GULF, place: 'Iran', topic: 'Strait of Hormuz', lon: 56.3, lat: 26.5,
    head: ['Iran says 3 more', 'tankers hit mines'],
    sum: ['IRGC: ships ablaze since Thursday night and', '2 turned back; none named, not verified.'],
    why: ['Hormuz shut since February; Iran', 'warns states joining US blockade.'],
    src: 'IRGC via Al Jazeera · Arab News/AP · MEE', status: 'CLAIM',
    art: { bg: ['#cfe3ea', '#1e5a78'], scene: 'hormuz', stat: '3', statSub: 'TANKERS (IRGC CLAIM)' },
  },
];

export const small = [
  {
    n: 4, region: R.SAS, place: 'India', topic: 'Odisha', lon: 86.9, lat: 21.5,
    head: ['Toxic liquor kills', 'at least 25'],
    sum: ['About 50 ill in Balasore; some tallies', 'reach 32. Crime branch to investigate.'],
    src: 'AP · OrissaPOST · OdishaTV', status: 'CONFIRMED',
    art: { bg: ['#f3e5f5', '#e1bee7'], icon: 'bottle', stat: '25+', statSub: 'DEAD' },
  },
  {
    n: 5, region: R.NAM, place: 'United States', topic: 'Jobs', lon: -77.0, lat: 38.9,
    head: ['US payrolls fall', 'by 6,000'],
    sum: ['November; forecast was about +86,000.', 'Jobless rate 4.0% as labour force shrank.'],
    src: 'BLS · CNBC · Al Jazeera', status: 'OFFICIAL',
    art: { bg: ['#e3f2fd', '#bbdefb'], icon: 'bars', stat: '−6,000', statSub: 'JOBS IN NOV' },
  },
  {
    n: 6, region: R.SAS, place: 'India', topic: 'Economy', lon: 72.8, lat: 19.0,
    head: ['RBI raises rate', 'to 6.00%'],
    sum: ['Half-point hike from 5.50%; stance stays', '"calibrated tightening"; FY27 growth 7.5%.'],
    src: 'RBI · Business Standard · Upstox', status: 'OFFICIAL',
    art: { bg: ['#e8f5e9', '#c8e6c9'], icon: 'rate', stat: '6.00%', statSub: 'WAS 5.50%', statColor: '#1557a8' },
  },
  {
    n: 7, region: R.RUS, place: 'Russia', topic: 'Sarov', lon: 43.3, lat: 54.9,
    head: ['Blast at nuclear', 'centre kills 5'],
    sum: ['A charge went off in a munitions workshop;', 'no radiation release, officials say.'],
    src: 'AP · Euronews · Al Jazeera', status: 'CONFIRMED',
    art: { bg: ['#eceff1', '#cfd8dc'], icon: 'building', icon2: 'fire', stat: '5', statSub: 'KILLED' },
  },
  {
    n: 8, region: R.MEA, place: 'Syria', topic: 'Conflict', lon: 35.9, lat: 32.7,
    head: ['Israeli raid kills', '6 in south Syria'],
    sum: ["Helicopters and tanks in Daraa's Yarmouk", 'Basin; Israel says they were armed.'],
    src: 'Al Jazeera · AFP · Arab News', status: 'CONFIRMED',
    art: { bg: ['#fbe9e7', '#ffccbc'], icon: 'missile', stat: '6', statSub: 'KILLED' },
  },
  {
    n: 9, region: R.MEA, place: 'Gaza', topic: 'Health', lon: 34.4, lat: 31.4,
    head: ['Meningitis cases', 'quadruple in Gaza'],
    sum: ['WHO: 570+ suspected since mid-October,', '3 deaths; 70% of cases are babies.'],
    src: 'WHO via UN News', status: 'OFFICIAL',
    art: { bg: ['#ede7f6', '#d1c4e9'], icon: 'virus', stat: '570+', statSub: 'CASES' },
  },
  {
    n: 10, region: R.EAF, place: 'Somalia', topic: 'Health', lon: 47.4, lat: 6.8,
    head: ['Cholera surges', 'across Somalia'],
    sum: ['2,514 cases in a week, up 60%+ in three', 'weeks; aid plan only 36% funded.'],
    src: 'WHO via UN News', status: 'OFFICIAL',
    art: { bg: ['#e0f7fa', '#b2ebf2'], icon: 'medical', stat: '2,514', statSub: 'CASES IN A WEEK' },
  },
  {
    n: 11, region: R.EAS, place: 'North Korea', topic: 'China', lon: 125.8, lat: 39.0,
    head: ['Kim back home', 'by train from China'],
    sum: ['First state visit ends; ties with China are', 'the "first strategic task", KCNA says.'],
    src: 'KCNA · Yonhap · Reuters', status: 'CONFIRMED',
    art: { bg: ['#e8f5e9', '#a5d6a7'], icon: 'train' },
  },
  {
    n: 12, region: R.OCE, place: 'Australia', topic: 'Heatwave', lon: 151.2, lat: -33.9,
    head: ["Sydney's first big", 'heatwave tops 41°C'],
    sum: ['Airport 41.1–41.7°C; total fire bans;', 'bushfire emergency near Perth.'],
    src: 'BoM · ABC · RNZ', status: 'CONFIRMED',
    art: { bg: ['#fff3e0', '#ffcc80'], icon: 'sun', stat: '41°C+', statSub: 'SYDNEY AIRPORT' },
  },
  {
    n: 13, region: R.CAR, place: 'Cuba', topic: 'Politics', lon: -82.4, lat: 23.1,
    head: ['Leaflet plane', 'flies over Havana'],
    sum: ['Hundreds of leaflets urge free elections;', 'Díaz-Canel: a "flagrant violation".'],
    src: 'Reuters · AFP · AP', status: 'CONFIRMED',
    art: { bg: ['#e3f2fd', '#90caf9'], icon: 'leaflets' },
  },
];

// [tag, text, sources, status, region]
export const also = [
  ['ISRAEL', 'Netanyahu offers concessions; Eisenkot says no', 'AJ, JPost', 'CONFIRMED', R.MEA],
  ['LEBANON', 'Grenade hurts 3 troops at Hezbollah rally', 'AJ, Arab News', 'CONFIRMED', R.MEA],
  ['GAZA', 'UN chief urges Israel to lift aid curbs', 'UN, AJ', 'CONFIRMED', R.MEA],
  ['IRAQ', "Tens of thousands at Sadr's Baghdad prayer", 'AJ', 'REPORTED', R.MEA],
  ['IRAN', 'Pezeshkian at ECO summit: end war peacefully', 'AJ, Dawn', 'CONFIRMED', R.GULF],
  ['PAKISTAN', 'To join Saudi response to Houthi attacks', 'Dawn, Nation', 'CONFIRMED', R.SAS],
  ['S. SUDAN', '736,000 in severe hunger in Warrap', 'Africanews', 'REPORTED', R.EAF],
  ['GAMBIA', 'Campaigns close before 5 Dec vote', 'Africanews, AJ', 'CONFIRMED', R.WAF],
  ['MADAGASCAR', 'Warrants for ex-president Rajoelina', 'Africanews', 'REPORTED', R.SAF],
  ['BURKINA', 'Quits mining transparency body EITI', 'Africanews', 'REPORTED', R.WAF],
  ['S. KOREA', "Court cuts Yoon's drone-case term to 23 yrs", 'Yonhap, UPI', 'CONFIRMED', R.EAS],
  ['PHILIPPINES', 'VP Sara Duterte testifies at her trial', 'AJ, SCMP', 'CONFIRMED', R.SEA],
  ['MYANMAR', 'Monks march against ICJ Rohingya ruling', 'AP, SCMP', 'CONFIRMED', R.SEA],
  ['HONG KONG', 'Three guilty of Abby Choi murder', 'SCMP, NBC', 'CONFIRMED', R.EAS],
  ['FIJI', 'Ex-cyclone Xavier re-forms as Category 1', 'RNZ, Fiji Times', 'CONFIRMED', R.PAC],
  ['AUSTRALIA', 'Court: Woolworths price deals misled', 'ACCC, ABC', 'OFFICIAL', R.OCE],
  ['PAKISTAN', 'Polio cases reach 12 for 2026', 'Dawn', 'OFFICIAL', R.SAS],
  ['EUROPE', '~40 nations pledge shadow-fleet crackdown', 'AJ, gCaptain', 'CONFIRMED', R.WEU],
  ['EU', '€1.8bn for SAMP/T missiles for Ukraine', 'Kyiv Indep.', 'REPORTED', R.WEU],
  ['MARKETS', 'AI sell-off; Bitcoin falls under $50k', 'Yahoo Fin., Bloomberg', 'CONFIRMED', R.NAM],
  ['URUGUAY', 'Mercosur summit: Lula and Milei meet', 'MercoPress', 'REPORTED', R.SAM],
  ['SPACE', 'Falcon 9 lofts Canadian radar satellites', 'Spaceflight Now', 'CONFIRMED', R.NAM],
  ['WEF', 'Board offers ECB chief Lagarde the chair', 'WEF, Politico', 'CONFIRMED', R.WEU],
];

const all = [...big, ...small];
export const storyCount = all.length + also.length;
export const regionCount = new Set([...all.map((s) => s.region), ...also.map((a) => a[4])]).size;

export const meta = {
  date: 'Friday 4 December 2026',
  counts: `${storyCount} STORIES · ${regionCount} REGIONS · 6 CONTINENTS · EVERY STORY SOURCED · TIMES UTC`,
  edition: 'EVENING EDITION',
  editionSub: 'as reported by 19:00 UTC',
  subline: 'Papua unrest kills 62 · Russia hits Ukraine’s grid · Iran’s tanker-mine claim · US jobs fall · India hikes rates — each dated 4 Dec',
  footnote: 'Drawings are illustrations, not photos',
};

// Six steps, UTC ('~' = approximate).
export const timeline = [
  ['04:30', 'RBI: repo 6.00%'],
  ['~09:00', 'Sarov blast news'],
  ['12:55', 'Falcon 9 lifts off'],
  ['13:30', 'US jobs: −6,000'],
  ['17:48', 'Drone hits Kyiv'],
  ['~18:40', 'Lagarde WEF offer'],
];

export const numbers = [
  ['62', 'killed in Papua unrest'],
  ['11,000+', 'evacuated in Papua'],
  ['11', 'killed across Ukraine'],
  ['25+', 'liquor deaths, Odisha'],
  ['2,514', 'Somalia cholera, 1 week'],
  ['41°C+', 'Sydney Airport heat'],
];

export const dateCheck = "Nvidia's Huang at the US Senate (3 Dec) · Bitcoin's 14% plunge (3 Dec) · UN's record El Niño warning (3 Dec)";
