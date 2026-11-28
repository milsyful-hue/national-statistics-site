// main.js — StatNusa router and control wiring.
// Hash routes: #/ (overview), #/population, #/economy, #/society, #/explorer.
// Renders the view, draws its charts, then wires the controls on that page.

import { viewOverview, viewPopulation, viewEconomy, viewSociety, viewExplorer, drawCharts, updateEconYear, sortTable, explorerCsv } from './views.js';

const ROUTES = {
  '': { title: 'Indonesia in numbers', view: viewOverview },
  population: { title: 'Population & demographics', view: viewPopulation },
  economy: { title: 'Economy', view: viewEconomy },
  society: { title: 'Health, education & daily life', view: viewSociety },
  explorer: { title: 'Explore all the data', view: viewExplorer },
};

const viewRoot = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.site-nav a')];

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const entry = ROUTES[route];
  document.title = `${entry.title} · StatNusa — Statistics of Indonesia`;
  viewRoot.innerHTML = entry.view();
  drawCharts(route);
  wireControls(route);
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    a.classList.toggle('active', target === route);
    if (target === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

// Controls that only exist on one page each.
function wireControls(route) {
  // Sortable tables: click a heading to sort, click again to reverse.
  document.querySelectorAll('table.sortable').forEach((table) => {
    const state = { key: null, asc: true };
    table.querySelectorAll('th[data-key]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.key;
        const numeric = th.dataset.num === '1';
        state.asc = state.key === key ? !state.asc : true;
        state.key = key;
        sortTable(table, key, numeric, state.asc);
        table.querySelectorAll('th').forEach((c) => c.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', state.asc ? 'ascending' : 'descending');
      });
    });
  });

  if (route === 'economy') {
    const yearSelect = document.getElementById('econ-year');
    yearSelect.addEventListener('change', () => updateEconYear(Number(yearSelect.value)));
  }

  if (route === 'explorer') {
    const search = document.getElementById('explorer-search');
    const table = document.getElementById('explorer-table');
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      [...table.tBodies[0].rows].forEach((row) => {
        row.style.display = row.cells[0].textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
    document.getElementById('explorer-csv').addEventListener('click', () => {
      const blob = new Blob([explorerCsv()], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'statnusa-indonesia-indicators-2019-2024.csv';
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

window.addEventListener('hashchange', render);
render();
