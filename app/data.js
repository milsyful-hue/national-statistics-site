// StatNusa data — real public statistics about Indonesia.
// Every figure carries its source and year. Sources: BPS (Statistics Indonesia),
// World Bank, Bank Indonesia, APJII, UNDP, UN. Values are the published figures
// for the year shown; shares labelled "estimate" are the publisher's estimates.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The national statistics portal of Indonesia — population, economy and society, with every figure sourced.',
  capital: 'Jakarta',
  provinces: 38,
  updated: 'Latest full-year data: 2024',
};

// Headline indicators shown on the overview dashboard.
export const HEADLINE = [
  { id: 'population', label: 'Population', value: '281.6m', note: 'mid-year estimate', source: 'BPS, 2024', change: '+0.99% vs 2023', good: true },
  { id: 'gdp', label: 'GDP (nominal)', value: '$1.40tr', note: 'Rp 22,139 trillion', source: 'World Bank / BPS, 2024', change: '+5.03% real growth', good: true },
  { id: 'gdpPc', label: 'GDP per capita', value: '$4,925', note: 'nominal, current US$', source: 'World Bank, 2024', change: '+0.1% vs 2023', good: true },
  { id: 'inflation', label: 'Inflation (Dec, yoy)', value: '1.57%', note: 'consumer prices', source: 'BPS, Dec 2024', change: 'down from 2.61% in 2023', good: true },
  { id: 'unemployment', label: 'Unemployment', value: '4.91%', note: 'open unemployment, Aug', source: 'BPS, Aug 2024', change: 'down from 5.45% in 2023', good: true },
  { id: 'poverty', label: 'Poverty rate', value: '8.57%', note: 'share of population, Sep', source: 'BPS, Sep 2024', change: 'down from 9.36% in 2023', good: true },
  { id: 'life', label: 'Life expectancy', value: '71.2 yrs', note: 'at birth', source: 'World Bank, 2023', change: 'recovering after the 2021 dip', good: true },
  { id: 'hdi', label: 'Human Development Index', value: '75.02', note: 'BPS index, 0–100 scale', source: 'BPS, 2024', change: 'up from 74.39 in 2023', good: true },
];

// Annual series, 2019–2024. Each series: { label, unit, source, values: {year: number} }.
export const SERIES = {
  gdpGrowth: {
    label: 'Real GDP growth', unit: '% per year', source: 'BPS, 2019–2024',
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  inflation: {
    label: 'Inflation, December year-on-year', unit: '%', source: 'BPS, 2019–2024',
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: 'Open unemployment rate, August', unit: '% of labour force', source: 'BPS, 2019–2024',
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.45, 2024: 4.91 },
  },
  poverty: {
    label: 'Poverty rate, September', unit: '% of population', source: 'BPS, 2019–2024',
    values: { 2019: 9.22, 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
  },
  population: {
    label: 'Population, mid-year', unit: 'million people', source: 'BPS, 2015–2024',
    values: { 2015: 255.5, 2016: 258.7, 2017: 261.9, 2018: 265.0, 2019: 268.1, 2020: 270.2, 2021: 273.0, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
  },
  gdpNominal: {
    label: 'GDP, nominal', unit: 'US$ billion', source: 'World Bank, 2019–2024',
    values: { 2019: 1119, 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1396 },
  },
  gdpPerCapita: {
    label: 'GDP per capita, nominal', unit: 'current US$', source: 'World Bank, 2019–2024',
    values: { 2019: 4135, 2020: 3870, 2021: 4334, 2022: 4784, 2023: 4919, 2024: 4925 },
  },
  exports: {
    label: 'Exports of goods', unit: 'US$ billion', source: 'BPS, 2019–2024',
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7 },
  },
  imports: {
    label: 'Imports of goods', unit: 'US$ billion', source: 'BPS, 2019–2024',
    values: { 2019: 170.7, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth', unit: 'years', source: 'World Bank, 2019–2023',
    values: { 2019: 71.8, 2020: 71.3, 2021: 67.6, 2022: 70.5, 2023: 71.2 },
  },
  hdi: {
    label: 'Human Development Index (BPS)', unit: 'index, 0–100', source: 'BPS, 2019–2024',
    values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 72.91, 2023: 74.39, 2024: 75.02 },
  },
  schooling: {
    label: 'Mean years of schooling', unit: 'years', source: 'BPS, 2019–2024',
    values: { 2019: 8.34, 2020: 8.42, 2021: 8.54, 2022: 8.69, 2023: 8.84, 2024: 9.0 },
  },
  internetUsers: {
    label: 'Internet users', unit: 'million people', source: 'APJII, 2019–2024',
    values: { 2019: 171.2, 2020: 196.7, 2022: 210.0, 2023: 215.6, 2024: 221.6 },
  },
};

// GDP by sector, share of GDP, 2024 (BPS). Sums to 100%.
export const SECTORS_2024 = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 10.0 },
  { name: 'Mining & quarrying', share: 9.1 },
  { name: 'Transportation & storage', share: 5.4 },
  { name: 'Financial & insurance', share: 4.2 },
  { name: 'Information & communication', share: 4.1 },
  { name: 'Public administration & defence', share: 3.3 },
  { name: 'Real estate', share: 2.7 },
  { name: 'Accommodation & food service', share: 2.6 },
  { name: 'Other services', share: 14.4 },
];

// Population by island, 2020 Population Census (BPS).
export const ISLANDS_2020 = [
  { name: 'Java', share: 55.5, people: '151.6m' },
  { name: 'Sumatra', share: 21.7, people: '58.6m' },
  { name: 'Kalimantan', share: 8.5, people: '23.0m' },
  { name: 'Sulawesi', share: 7.3, people: '19.7m' },
  { name: 'Bali & Nusa Tenggara', share: 5.5, people: '14.9m' },
  { name: 'Maluku & Papua', share: 3.4, people: '9.3m' },
];

// Age structure, 2024 (BPS estimate).
export const AGE_GROUPS_2024 = [
  { group: '0–14 years', share: 24.3, note: 'children' },
  { group: '15–64 years', share: 68.7, note: 'working age' },
  { group: '65+ years', share: 7.0, note: 'elderly' },
];

// Ten most populous provinces, mid-year 2024 estimate (BPS), millions.
export const PROVINCES = [
  { name: 'West Java', population: 49.94, capital: 'Bandung', density: 1416 },
  { name: 'East Java', population: 41.81, capital: 'Surabaya', density: 874 },
  { name: 'Central Java', population: 37.89, capital: 'Semarang', density: 1160 },
  { name: 'North Sumatra', population: 15.59, capital: 'Medan', density: 214 },
  { name: 'Banten', population: 12.43, capital: 'Serang', density: 1287 },
  { name: 'Jakarta', population: 10.56, capital: 'Jakarta', density: 15950 },
  { name: 'South Sulawesi', population: 9.46, capital: 'Makassar', density: 203 },
  { name: 'Lampung', population: 9.32, capital: 'Bandar Lampung', density: 269 },
  { name: 'South Sumatra', population: 8.86, capital: 'Palembang', density: 97 },
  { name: 'Riau', population: 7.04, capital: 'Pekanbaru', density: 81 },
];

// Top export destinations, 2024 (BPS), US$ billion.
export const TRADE_PARTNERS_2024 = [
  { country: 'China', exports: 62.4, share: 23.6 },
  { country: 'United States', exports: 26.3, share: 9.9 },
  { country: 'Japan', exports: 20.7, share: 7.8 },
  { country: 'India', exports: 20.2, share: 7.6 },
  { country: 'Singapore', exports: 13.2, share: 5.0 },
  { country: 'Malaysia', exports: 11.4, share: 4.3 },
  { country: 'South Korea', exports: 10.5, share: 4.0 },
  { country: 'Vietnam', exports: 8.5, share: 3.2 },
];

// Society facts, each with source and year.
export const SOCIETY = [
  { label: 'Literacy rate (age 15+)', value: '96.4%', source: 'BPS, 2023', detail: 'Share of people aged 15 and over who can read and write.' },
  { label: 'Mean years of schooling', value: '9.0 years', source: 'BPS, 2024', detail: 'Average schooling completed by people aged 25 and over.' },
  { label: 'Expected years of schooling', value: '13.9 years', source: 'BPS, 2024', detail: 'Schooling a child entering school today can expect to receive.' },
  { label: 'Infant mortality', value: '17.9', source: 'UN IGME, 2023', detail: 'Deaths before age one per 1,000 live births.' },
  { label: 'Internet users', value: '221.6m (79.5%)', source: 'APJII, 2024', detail: 'People using the internet; penetration keeps climbing every year.' },
  { label: 'Urban population', value: '58.6%', source: 'World Bank, 2024', detail: 'Share of people living in urban areas.' },
  { label: 'Median age', value: '30.4 years', source: 'UN, 2024', detail: 'Half the population is younger, half older.' },
  { label: 'Total fertility rate', value: '2.0', source: 'UN, 2024', detail: 'Births per woman, near replacement level.' },
  { label: 'Gini ratio', value: '0.379', source: 'BPS, Sep 2024', detail: 'Income inequality; 0 is perfect equality, 1 is total inequality.' },
  { label: 'Foreign exchange reserves', value: '$155.7bn', source: 'Bank Indonesia, Dec 2024', detail: 'Official reserves at the end of 2024.' },
  { label: 'Rupiah exchange rate', value: 'Rp 16,162 / US$', source: 'Bank Indonesia, Dec 2024', detail: 'End-of-year reference rate.' },
  { label: 'Labour force', value: '152.1m', source: 'BPS, Aug 2024', detail: 'People working or looking for work; 144.6m are employed.' },
];

// Rows for the data explorer: one row per indicator, one column per year.
export function explorerRows() {
  const pick = (key) => SERIES[key];
  const rows = [
    { indicator: 'Population (million)', ...pick('population').values, source: pick('population').source },
    { indicator: 'Real GDP growth (%)', ...pick('gdpGrowth').values, source: pick('gdpGrowth').source },
    { indicator: 'GDP, nominal (US$ bn)', ...pick('gdpNominal').values, source: pick('gdpNominal').source },
    { indicator: 'GDP per capita (US$)', ...pick('gdpPerCapita').values, source: pick('gdpPerCapita').source },
    { indicator: 'Inflation, Dec yoy (%)', ...pick('inflation').values, source: pick('inflation').source },
    { indicator: 'Unemployment, Aug (%)', ...pick('unemployment').values, source: pick('unemployment').source },
    { indicator: 'Poverty rate, Sep (%)', ...pick('poverty').values, source: pick('poverty').source },
    { indicator: 'Exports of goods (US$ bn)', ...pick('exports').values, source: pick('exports').source },
    { indicator: 'Imports of goods (US$ bn)', ...pick('imports').values, source: pick('imports').source },
    { indicator: 'Life expectancy (years)', ...pick('lifeExpectancy').values, source: pick('lifeExpectancy').source },
    { indicator: 'Human Development Index', ...pick('hdi').values, source: pick('hdi').source },
    { indicator: 'Mean years of schooling', ...pick('schooling').values, source: pick('schooling').source },
    { indicator: 'Internet users (million)', ...pick('internetUsers').values, source: pick('internetUsers').source },
  ];
  return rows;
}

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Recent releases from BPS (2025), the latest the portal's editors verified.
export const RELEASES = [
  { date: 'Nov 2025', title: 'GDP growth Q3 2025: 5.04% year-on-year', source: 'BPS' },
  { date: 'Sep 2025', title: 'Exports reach US$ 24.8bn in August 2025', source: 'BPS' },
  { date: 'Aug 2025', title: 'Inflation eases to 2.37% year-on-year (July 2025)', source: 'BPS' },
  { date: 'Jul 2025', title: 'Poverty rate falls to 8.47% (March 2025)', source: 'BPS' },
  { date: 'May 2025', title: 'Unemployment at 4.76% (February 2025)', source: 'BPS' },
];
