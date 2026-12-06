# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/eager-gecko-79/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/eager-gecko-79/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image summing up the world's news of Saturday 5 December 2026, drawn as
an editorial front page: masthead, one lead story, four stories in a grid,
and a bottom band with three more.

The day's stories, each verified against wire reporting of 5 December 2026:

- **Lead — Middle East:** a U.S. Air Force F-16 went down near the Strait of
  Hormuz; the pilot ejected and was rescued by an unmanned drone boat.
- **U.S. Justice:** Fort Hood gunman Nidal Hasan was executed by firing squad,
  the first such military execution since WWII.
- **Space:** China's Tianwen-2 collected its first samples from asteroid
  Kamo'oalewa (2016 HO3).
- **Europe:** MI6 said over 600,000 Russian troops have been killed in Ukraine.
- **Sport:** the 48-team World Cup 2026 groups were drawn in Washington.
- **Pakistan:** nine killed in the attack on the Reko Diq mine camp.
- **Africa:** Gambians voted with marbles in a presidential election.
- **Markets:** Wall Street sank in an AI sell-off; the Nasdaq fell 2.4%.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`. The poster itself is a 1024×1024 PNG,
drawn with PIL from the verified headlines above; the program runs with no
network and writes the same bytes on every run.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) — one day, one image.</sub>
