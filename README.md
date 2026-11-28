[![Best National Statistics Site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/milsyful-hue/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/milsyful-hue/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# StatNusa — Statistics of Indonesia

A national statistics site for Indonesia, built for the make.fun bounty
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
Static files only: no build step, no network requests, works offline on desktop
and on a phone.

## What it covers

- **Overview** — eight headline indicators (population, GDP, GDP per capita,
  inflation, unemployment, poverty, life expectancy, HDI), growth and
  inflation charts, and recent BPS releases.
- **Population** — population trend 2015–2024, age structure, population by
  island, and a sortable table of the ten most populous provinces.
- **Economy** — GDP by sector, growth, trade in goods, top export
  destinations, and a year selector (2019–2024) that updates the figures.
- **Society** — HDI, life expectancy, schooling, internet use, and a dozen
  sourced facts about daily life.
- **Data explorer** — every indicator, year by year, with search, sorting
  and a CSV download.

Every figure names its source and year: BPS (Statistics Indonesia), the World
Bank, Bank Indonesia, APJII and the United Nations.

## Run it locally

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

Open the sections from the top navigation; charts are drawn on canvas with
hand-written code in `app/charts.js`, data lives in `app/data.js`, and the
sections in `app/views.js`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
