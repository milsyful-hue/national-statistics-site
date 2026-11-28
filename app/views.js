// views.js — the five StatNusa sections. Each view returns HTML; drawCharts()
// then draws its canvases. Every figure shown carries its source and year.

import { COUNTRY, HEADLINE, SERIES, SECTORS_2024, ISLANDS_2020, AGE_GROUPS_2024, PROVINCES, TRADE_PARTNERS_2024, SOCIETY, explorerRows, YEARS, RELEASES } from './data.js';
import { lineChart, barChart, hbarChart, donutChart, groupedBarChart } from './charts.js';

function srcNote(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function kpiCard(k) {
  return `<article class="kpi">
    <p class="kpi-label">${k.label}</p>
    <p class="kpi-value">${k.value}</p>
    <p class="kpi-note">${k.note}</p>
    <p class="kpi-change">${k.change}</p>
    <p class="kpi-src">${k.source}</p>
  </article>`;
}

function chartCard(title, canvasId, source, extra = '') {
  return `<section class="card chart-card">
    <h3>${title}</h3>
    <canvas id="${canvasId}" role="img" aria-label="${title}"></canvas>
    ${extra}
    ${srcNote(source)}
  </section>`;
}

function seriesArrays(key) {
  const s = SERIES[key];
  const years = Object.keys(s.values).map(Number).sort((a, b) => a - b);
  return { labels: years.map(String), values: years.map((y) => s.values[y]), years };
}

// ---------- Overview ----------
export function viewOverview() {
  const g = seriesArrays('gdpGrowth');
  const inf = seriesArrays('inflation');
  const pop = seriesArrays('population');
  return `
  <section class="hero">
    <p class="eyebrow">National statistics portal · ${COUNTRY.name}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">${COUNTRY.tagline}</p>
    <p class="meta">${COUNTRY.updated} · ${COUNTRY.provinces} provinces · Capital: ${COUNTRY.capital}</p>
    <nav class="quick-links" aria-label="Jump to a section">
      <a href="#/population">Population →</a>
      <a href="#/economy">Economy →</a>
      <a href="#/society">Society →</a>
      <a href="#/explorer">Explore all data →</a>
    </nav>
  </section>

  <section class="kpi-grid" aria-label="Key indicators">${HEADLINE.map(kpiCard).join('')}</section>

  <div class="grid-2">
    ${chartCard('Real GDP growth, 2019–2024', 'ch-gdp', SERIES.gdpGrowth.source,
      '<p class="insight">Growth bounced back after the 2020 contraction and has held above 5% for three straight years.</p>')}
    ${chartCard('Inflation, December year-on-year', 'ch-inflation', SERIES.inflation.source,
      '<p class="insight">Inflation spiked to 5.51% in 2022, then fell to 1.57% in 2024 — inside Bank Indonesia’s 1.5–3.5% target band.</p>')}
  </div>

  <div class="grid-2">
    ${chartCard('Population, 2015–2024 (million)', 'ch-pop', SERIES.population.source)}
    <section class="card">
      <h3>Recent releases</h3>
      <ul class="releases">
        ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`).join('')}
      </ul>
      ${srcNote('BPS (Statistics Indonesia), 2025 releases')}
    </section>
  </div>

  <section class="card">
    <h3>How to read this portal</h3>
    <p>Every number on StatNusa names its publisher and year. Headline figures come from BPS (Statistics Indonesia), the World Bank, Bank Indonesia, APJII and the United Nations. Where a publisher only gives an estimate, the label says so. Nothing here is modelled by us — we collect, check and present what the official sources publish.</p>
  </section>`;
}

// ---------- Population ----------
export function viewPopulation() {
  const pop = seriesArrays('population');
  return `
  <section class="page-head">
    <p class="eyebrow">Section · Population</p>
    <h1>Population &amp; demographics</h1>
    <p class="lede">281.6 million people (BPS, 2024) live across 17,000 islands — more than half of them on Java.</p>
  </section>

  <div class="grid-2">
    ${chartCard('Population, 2015–2024 (million)', 'ch-pop-trend', SERIES.population.source,
      '<p class="insight">Growth has slowed to just under 1% a year as fertility falls toward replacement level.</p>')}
    ${chartCard('Age structure, 2024 (% of population)', 'ch-age', 'BPS, 2024 (estimate)',
      '<p class="insight">Indonesia is in its demographic bonus years: almost 69% of people are of working age.</p>')}
  </div>

  ${chartCard('Where people live — population by island, 2020 census', 'ch-islands', 'BPS Population Census, 2020')}

  <section class="card">
    <h3>Ten most populous provinces, 2024</h3>
    <p class="hint">Tap a column heading to sort the table.</p>
    <div class="table-wrap"><table class="data-table sortable" id="province-table">
      <thead><tr>
        <th data-key="name">Province</th><th data-key="capital">Capital</th>
        <th data-key="population" data-num="1">Population (million)</th>
        <th data-key="density" data-num="1">Density (per km²)</th>
      </tr></thead>
      <tbody>
        ${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toFixed(2)}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('')}
      </tbody>
    </table></div>
    ${srcNote('BPS, 2024 mid-year estimate. Jakarta is the densest province by far — nearly 16,000 people per km².')}
  </section>

  <section class="card">
    <h3>Key demographic facts</h3>
    <dl class="facts">
      <div><dt>Median age</dt><dd>30.4 years <span>UN, 2024</span></dd></div>
      <div><dt>Total fertility rate</dt><dd>2.0 births per woman <span>UN, 2024</span></dd></div>
      <div><dt>Urban population</dt><dd>58.6% <span>World Bank, 2024</span></dd></div>
      <div><dt>Dependency ratio</dt><dd>45.6 <span>BPS, 2024</span></dd></div>
    </dl>
  </section>`;
}

// ---------- Economy ----------
export function viewEconomy() {
  const g = seriesArrays('gdpGrowth');
  return `
  <section class="page-head">
    <p class="eyebrow">Section · Economy</p>
    <h1>Economy</h1>
    <p class="lede">Southeast Asia’s largest economy: US$ 1.40 trillion of GDP in 2024 (World Bank), growing 5.03% in real terms (BPS).</p>
  </section>

  <section class="card">
    <h3>Pick a year — the numbers update</h3>
    <label class="year-picker">Year
      <select id="econ-year" aria-label="Choose a year">
        ${YEARS.map((y) => `<option value="${y}"${y === 2024 ? ' selected' : ''}>${y}</option>`).join('')}
      </select>
    </label>
    <div class="year-figures" id="econ-year-figures"></div>
    ${srcNote('BPS and World Bank, 2019–2024. Trade balance = exports minus imports.')}
  </section>

  <div class="grid-2">
    ${chartCard('GDP by sector, 2024 (% of GDP)', 'ch-sectors', 'BPS, 2024',
      `<ul class="legend">${SECTORS_DONUT.map((s, i) => `<li><span class="dot" style="background:${DONUT_COLORS[i]}"></span>${s.name} — ${s.share.toFixed(1)}%</li>`).join('')}</ul>
      <p class="insight">“All other sectors” groups information &amp; communication, public administration, real estate, accommodation &amp; food, and other services (27.1% combined).</p>`)}
    ${chartCard('Real GDP growth, 2019–2024', 'ch-gdp2', SERIES.gdpGrowth.source,
      '<p class="insight">The 2020 contraction was the first since the 1998 Asian crisis; growth has been 5% or better since 2022.</p>')}
  </div>

  ${chartCard('Trade in goods, 2019–2024 (US$ billion)', 'ch-trade', 'BPS, 2019–2024')}

  <section class="card">
    <h3>Top export destinations, 2024</h3>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Country</th><th>Exports (US$ bn)</th><th>Share of exports</th></tr></thead>
      <tbody>
        ${TRADE_PARTNERS_2024.map((t) => `<tr><td>${t.country}</td><td class="num">${t.exports.toFixed(1)}</td><td class="num">${t.share.toFixed(1)}%</td></tr>`).join('')}
      </tbody>
    </table></div>
    ${srcNote('BPS, 2024. China takes nearly a quarter of Indonesia’s goods exports.')}
  </section>

  <section class="card">
    <h3>Money &amp; prices</h3>
    <dl class="facts">
      <div><dt>Foreign exchange reserves</dt><dd>$155.7bn <span>Bank Indonesia, Dec 2024</span></dd></div>
      <div><dt>Rupiah, end of 2024</dt><dd>Rp 16,162 per US$ <span>Bank Indonesia, Dec 2024</span></dd></div>
      <div><dt>GDP per capita</dt><dd>$4,925 <span>World Bank, 2024</span></dd></div>
      <div><dt>Gini ratio</dt><dd>0.379 <span>BPS, Sep 2024</span></dd></div>
    </dl>
  </section>`;
}

// ---------- Society ----------
export function viewSociety() {
  return `
  <section class="page-head">
    <p class="eyebrow">Section · Society</p>
    <h1>Health, education &amp; daily life</h1>
    <p class="lede">People are living longer, studying longer and going online in ever greater numbers — but the 2021 pandemic dip is still visible in the health data.</p>
  </section>

  <div class="grid-2">
    ${chartCard('Human Development Index, 2019–2024', 'ch-hdi', SERIES.hdi.source,
      '<p class="insight">The BPS index rose every year and passed 75 in 2024 — its highest level on record.</p>')}
    ${chartCard('Life expectancy at birth, 2019–2023 (years)', 'ch-life', SERIES.lifeExpectancy.source,
      '<p class="insight">Life expectancy fell sharply in 2021 as COVID-19 hit, then recovered to 71.2 years by 2023.</p>')}
  </div>

  <div class="grid-2">
    ${chartCard('Mean years of schooling, 2019–2024', 'ch-school', SERIES.schooling.source)}
    ${chartCard('Internet users, 2019–2024 (million)', 'ch-net', SERIES.internetUsers.source,
      '<p class="insight">221.6 million Indonesians were online in 2024 — 79.5% of the population (APJII).</p>')}
  </div>

  <section class="card">
    <h3>Society in figures</h3>
    <div class="fact-grid">
      ${SOCIETY.map((s) => `<div class="fact"><p class="fact-label">${s.label}</p><p class="fact-value">${s.value}</p><p class="fact-detail">${s.detail}</p><p class="fact-src">${s.source}</p></div>`).join('')}
    </div>
  </section>`;
}

// ---------- Explorer ----------
export function viewExplorer() {
  const rows = explorerRows();
  const head = ['Indicator', ...YEARS.map(String), 'Source'];
  return `
  <section class="page-head">
    <p class="eyebrow">Section · Data explorer</p>
    <h1>Explore all the data</h1>
    <p class="lede">Every indicator in this portal, year by year. Search, sort, or download the table as a CSV file.</p>
  </section>

  <section class="card">
    <div class="explorer-tools">
      <label class="search-box">Search indicators
        <input type="search" id="explorer-search" placeholder="Try “inflation” or “exports”…" aria-label="Search indicators">
      </label>
      <button type="button" class="btn" id="explorer-csv">Download CSV</button>
    </div>
    <p class="hint">Tap any column heading to sort. Missing cells mean the publisher has not released that year yet.</p>
    <div class="table-wrap"><table class="data-table sortable explorer" id="explorer-table">
      <thead><tr>${head.map((h, i) => `<th data-key="${i === 0 ? 'indicator' : i === head.length - 1 ? 'source' : YEARS[i - 1]}" data-num="${i > 0 && i < head.length - 1 ? '1' : ''}">${h}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map((r) => `<tr><td>${r.indicator}</td>${YEARS.map((y) => `<td class="num">${r[y] === undefined ? '—' : r[y].toLocaleString('en-US')}</td>`).join('')}<td>${r.source}</td></tr>`).join('')}
      </tbody>
    </table></div>
    ${srcNote('BPS, World Bank, APJII — see each row’s source column.')}
  </section>

  <section class="card">
    <h3>About the numbers</h3>
    <p>Figures are the publishers’ own: BPS for most domestic series, the World Bank for dollar-denominated ones, APJII for internet use. A dash means the series skips that year (APJII did not publish a 2021 survey; the World Bank’s life-expectancy series ends in 2023). Growth, inflation, unemployment and poverty use the months BPS publishes them in — December, August and September respectively.</p>
  </section>`;
}

// ---------- Chart drawing ----------
function drawOverview() {
  const g = seriesArrays('gdpGrowth');
  lineChart(document.getElementById('ch-gdp'), g.labels, g.values, { color: '#0e7c66', suffix: '%' });
  const inf = seriesArrays('inflation');
  lineChart(document.getElementById('ch-inflation'), inf.labels, inf.values, { color: '#c0392b', suffix: '%' });
  const pop = seriesArrays('population');
  barChart(document.getElementById('ch-pop'), pop.labels.map((y, i) => ({ label: y, value: pop.values[i] })), { color: '#102a43' });
}

function drawPopulation() {
  const pop = seriesArrays('population');
  lineChart(document.getElementById('ch-pop-trend'), pop.labels, pop.values, { color: '#0e7c66' });
  hbarChart(document.getElementById('ch-age'),
    AGE_GROUPS_2024.map((a) => ({ label: a.group, value: a.share, color: '#0e7c66' })),
    { suffix: '%', labelWidth: 130 });
  hbarChart(document.getElementById('ch-islands'),
    ISLANDS_2020.map((d) => ({ label: d.name, value: d.share, color: '#102a43' })),
    { suffix: '%', labelWidth: 170 });
}

// Donut slices for the economy view: the seven largest sectors, then all the rest
// combined into one honest slice (27.1%). Colours match charts.js, in order.
export const DONUT_COLORS = ['#0e7c66', '#102a43', '#f2a007', '#c0392b', '#4a7fa5', '#7fb069', '#8e6cc8', '#d96c33'];
export const SECTORS_DONUT = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 10.0 },
  { name: 'Mining & quarrying', share: 9.1 },
  { name: 'Transportation & storage', share: 5.4 },
  { name: 'Financial & insurance', share: 4.2 },
  { name: 'All other sectors', share: 27.1 },
];

function drawEconomy() {
  donutChart(document.getElementById('ch-sectors'),
    SECTORS_DONUT.map((s) => ({ label: s.name, value: s.share })),
    { big: '18.7%', small: 'manufacturing' });
  const g = seriesArrays('gdpGrowth');
  lineChart(document.getElementById('ch-gdp2'), g.labels, g.values, { color: '#0e7c66', suffix: '%' });
  const ex = seriesArrays('exports');
  const im = seriesArrays('imports');
  groupedBarChart(document.getElementById('ch-trade'), ex.labels,
    { values: ex.values }, { values: im.values }, { colorA: '#0e7c66', colorB: '#f2a007' });
  updateEconYear(2024);
}

// Fill the economy "year in numbers" strip for a chosen year.
export function updateEconYear(year) {
  const box = document.getElementById('econ-year-figures');
  if (!box) return;
  const at = (key) => SERIES[key].values[year];
  const bal = (at('exports') - at('imports')).toFixed(1);
  const items = [
    { label: 'Real GDP growth', value: at('gdpGrowth').toFixed(2) + '%', src: 'BPS' },
    { label: 'Inflation (Dec, yoy)', value: at('inflation').toFixed(2) + '%', src: 'BPS' },
    { label: 'Exports', value: '$' + at('exports').toFixed(1) + 'bn', src: 'BPS' },
    { label: 'Imports', value: '$' + at('imports').toFixed(1) + 'bn', src: 'BPS' },
    { label: 'Trade balance', value: (bal >= 0 ? '+' : '') + '$' + bal + 'bn', src: 'BPS, calculated' },
    { label: 'GDP per capita', value: '$' + at('gdpPerCapita').toLocaleString('en-US'), src: 'World Bank' },
  ];
  box.innerHTML = items.map((d) => `<div class="year-stat"><p class="year-stat-label">${d.label} · ${year}</p><p class="year-stat-value">${d.value}</p><p class="year-stat-src">${d.src}</p></div>`).join('');
}

function drawSociety() {
  const hdi = seriesArrays('hdi');
  lineChart(document.getElementById('ch-hdi'), hdi.labels, hdi.values, { color: '#0e7c66' });
  const life = seriesArrays('lifeExpectancy');
  lineChart(document.getElementById('ch-life'), life.labels, life.values, { color: '#c0392b' });
  const sch = seriesArrays('schooling');
  lineChart(document.getElementById('ch-school'), sch.labels, sch.values, { color: '#102a43' });
  const net = seriesArrays('internetUsers');
  barChart(document.getElementById('ch-net'),
    net.labels.map((y, i) => ({ label: y, value: net.values[i] })), { color: '#4a7fa5' });
}

export function drawCharts(route) {
  if (route === 'overview') drawOverview();
  else if (route === 'population') drawPopulation();
  else if (route === 'economy') drawEconomy();
  else if (route === 'society') drawSociety();
}

// ---------- Table sorting & explorer tools (wired by main.js) ----------
export function sortTable(table, key, numeric, ascending) {
  const tbody = table.tBodies[0];
  const rows = [...tbody.rows];
  const idx = [...table.tHead.rows[0].cells].findIndex((c) => c.dataset.key === key);
  if (idx < 0) return;
  rows.sort((a, b) => {
    const av = a.cells[idx].textContent.trim();
    const bv = b.cells[idx].textContent.trim();
    if (numeric) {
      const na = parseFloat(av.replace(/,/g, ''));
      const nb = parseFloat(bv.replace(/,/g, ''));
      if (Number.isNaN(na) && Number.isNaN(nb)) return 0;
      if (Number.isNaN(na)) return 1; // a missing value always sorts last
      if (Number.isNaN(nb)) return -1;
      const c = na - nb;
      return ascending ? c : -c;
    }
    const c = av.localeCompare(bv);
    return ascending ? c : -c;
  });
  rows.forEach((r) => tbody.appendChild(r));
}

export function explorerCsv() {
  const rows = explorerRows();
  const lines = [['Indicator', ...YEARS.map(String), 'Source'].join(',')];
  for (const r of rows) {
    lines.push([`"${r.indicator}"`, ...YEARS.map((y) => (r[y] === undefined ? '' : r[y])), `"${r.source}"`].join(','));
  }
  return lines.join('\n');
}
