# world-news-4-december-2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/mrheed/world-news-4-december-2026/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/mrheed/world-news-4-december-2026/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One front page for Friday 4 December 2026: 36 sourced stories from 16 regions, each dated to the day. Papua unrest kills 62, Russian strikes kill 11 across Ukraine, Iran claims more tankers hit mines in Hormuz, US payrolls fall 6,000, India's central bank lifts rates to 6.00%, and more. A UTC timeline, the day in numbers, 13 illustrated story cards with status chips (confirmed, reported, official, claim, today), a world map with pins 1–13, 23 more one-line stories and a date check.

![The front page](entry.png)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the committed `entry.png`, so every run writes the same bytes. To redraw the picture (needs `ffmpeg` with librsvg):

```sh
node build/render.mjs
```

| File | Job |
| --- | --- |
| `build/stories.mjs` | the day's stories, sources, statuses, timeline and numbers; counts computed from them |
| `build/layout.mjs` | the page: title bar, timeline, numbers, cards, map, also-on list, date check, legend |
| `build/art.mjs` | card art: tinted bands, icons and key figures |
| `build/icons.mjs` | flat illustrations (Kyiv at dusk, a mined tanker, story icons) |
| `build/map.mjs` | hand-traced world outlines and the numbered-pin map |
| `build/text.mjs` | text fitting for the Liberation fonts |
| `build/render.mjs` | SVG to PNG |

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
