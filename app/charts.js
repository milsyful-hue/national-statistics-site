// charts.js — small hand-rolled canvas charts for StatNusa.
// No library: each function draws one chart type synchronously on a <canvas>.
// Colours match the site palette (navy, teal, amber, coral).

const PALETTE = ['#0e7c66', '#102a43', '#f2a007', '#c0392b', '#4a7fa5', '#7fb069', '#8e6cc8', '#d96c33'];

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  return { ctx, w: widthCss, h: heightCss };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += size) ticks.push(v);
  return { ticks, size };
}

function formatTick(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('en-US');
  const r = Math.round(v * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

// Line chart. labels: string[], values: number[], opts { color, fill, ymin, ymax, suffix }.
export function lineChart(canvas, labels, values, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 220);
  const pad = { l: 48, r: 12, t: 14, b: 26 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (opts.ymin !== undefined) min = opts.ymin;
  if (opts.ymax !== undefined) max = opts.ymax;
  if (min === max) { min -= 1; max += 1; }
  const padY = (max - min) * 0.12;
  min -= padY; max += padY;
  const color = opts.color || PALETTE[0];
  const { ticks } = niceTicks(min, max, 4);

  ctx.strokeStyle = '#e3e0d8';
  ctx.fillStyle = '#6b7683';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = pad.t + ih - ((t - min) / (max - min)) * ih;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, y);
  }
  const x = (i) => pad.l + (i / (labels.length - 1)) * iw;
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;

  // Zero line, in a stronger stroke, when the range crosses zero.
  if (min < 0 && max > 0) {
    ctx.strokeStyle = '#b9b3a6';
    ctx.beginPath();
    ctx.moveTo(pad.l, y(0));
    ctx.lineTo(w - pad.r, y(0));
    ctx.stroke();
  }
  // Area fill.
  ctx.beginPath();
  ctx.moveTo(x(0), y(values[0]));
  values.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.lineTo(x(values.length - 1), pad.t + ih);
  ctx.lineTo(x(0), pad.t + ih);
  ctx.closePath();
  ctx.fillStyle = color + '22';
  ctx.fill();
  // Line.
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  // Points + value labels. A label goes below its point when the point sits
  // too close to the top edge, so it never collides with the axis ticks, and
  // is clamped sideways so the first and last labels stay inside the plot.
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    const text = formatTick(v) + (opts.suffix || '');
    const tw = ctx.measureText(text).width;
    const lx = Math.max(pad.l + tw / 2, Math.min(w - pad.r - tw / 2, x(i)));
    if (y(v) - 8 < pad.t + 14) {
      ctx.textBaseline = 'top';
      ctx.fillText(text, lx, y(v) + 8);
    } else {
      ctx.textBaseline = 'bottom';
      ctx.fillText(text, lx, y(v) - 8);
    }
    ctx.fillStyle = color;
  });
  // X labels.
  ctx.fillStyle = '#6b7683';
  ctx.textBaseline = 'top';
  labels.forEach((lab, i) => ctx.fillText(lab, x(i), pad.t + ih + 8));
}

// Vertical bar chart. items: { label, value }[], opts { color, suffix }.
export function barChart(canvas, items, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 220);
  const pad = { l: 48, r: 12, t: 22, b: 26 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const max = Math.max(0, ...items.map((d) => d.value)) * 1.12 || 1;
  const min = Math.min(0, ...items.map((d) => d.value)) * 1.12 || 0;
  const { ticks } = niceTicks(min, max, 4);
  ctx.strokeStyle = '#e3e0d8';
  ctx.fillStyle = '#6b7683';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = pad.t + ih - ((t - min) / (max - min)) * ih;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, y);
  }
  const slot = iw / items.length;
  const barW = Math.min(46, slot * 0.62);
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;
  items.forEach((d, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const color = d.color || opts.color || PALETTE[i % PALETTE.length];
    ctx.fillStyle = color;
    const top = y(Math.max(0, d.value));
    const bottom = y(Math.min(0, d.value));
    ctx.fillRect(cx - barW / 2, top, barW, Math.max(2, bottom - top));
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(formatTick(d.value) + (opts.suffix || ''), cx, top - 5);
    ctx.fillStyle = '#6b7683';
    ctx.textBaseline = 'top';
    ctx.fillText(d.label, cx, pad.t + ih + 8);
  });
}

// Horizontal bar list, best for ranked categories. items: { label, value, color? }.
export function hbarChart(canvas, items, opts = {}) {
  const rowH = opts.rowHeight || 30;
  const { ctx, w, h } = setupCanvas(canvas, items.length * rowH + 12);
  const max = Math.max(...items.map((d) => d.value)) || 1;
  const labelW = opts.labelWidth || 150;
  const pad = { l: labelW, r: 46, t: 6, b: 6 };
  const bw = w - pad.l - pad.r;
  items.forEach((d, i) => {
    const y = pad.t + i * rowH;
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.label, pad.l - 10, y + rowH / 2 - 4);
    ctx.fillStyle = '#eef0ee';
    ctx.fillRect(pad.l, y + 4, bw, rowH - 14);
    ctx.fillStyle = d.color || opts.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(pad.l, y + 4, Math.max(2, (d.value / max) * bw), rowH - 14);
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'left';
    ctx.fillText(formatTick(d.value) + (opts.suffix || ''), pad.l + Math.max(2, (d.value / max) * bw) + 6, y + rowH / 2 - 4);
  });
}

// Donut chart with a centre label. items: { label, value, color? }.
export function donutChart(canvas, items, centre) {
  const size = optsSize(canvas);
  const { ctx, w, h } = setupCanvas(canvas, size);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 10;
  const inner = r * 0.62;
  const total = items.reduce((s, d) => s + d.value, 0) || 1;
  let a = -Math.PI / 2;
  items.forEach((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.arc(cx, cy, inner, a + sweep, a, true);
    ctx.closePath();
    ctx.fillStyle = d.color || PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  if (centre) {
    ctx.fillStyle = '#102a43';
    ctx.font = 'bold 20px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(centre.big, cx, cy - 8);
    ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = '#6b7683';
    ctx.fillText(centre.small, cx, cy + 12);
  }
}

function optsSize(canvas) {
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 300;
  return Math.min(260, w);
}

// Grouped bars: two series over the same labels (e.g. exports vs imports).
export function groupedBarChart(canvas, labels, seriesA, seriesB, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 230);
  const pad = { l: 48, r: 12, t: 22, b: 26 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const max = Math.max(...seriesA.values, ...seriesB.values) * 1.12 || 1;
  const { ticks } = niceTicks(0, max, 4);
  ctx.strokeStyle = '#e3e0d8';
  ctx.fillStyle = '#6b7683';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = pad.t + ih - (t / max) * ih;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, y);
  }
  const slot = iw / labels.length;
  const barW = Math.min(26, slot * 0.3);
  const y = (v) => pad.t + ih - (v / max) * ih;
  labels.forEach((lab, i) => {
    const cx = pad.l + slot * i + slot / 2;
    ctx.fillStyle = opts.colorA || PALETTE[0];
    ctx.fillRect(cx - barW - 2, y(seriesA.values[i]), barW, pad.t + ih - y(seriesA.values[i]));
    ctx.fillStyle = opts.colorB || PALETTE[1];
    ctx.fillRect(cx + 2, y(seriesB.values[i]), barW, pad.t + ih - y(seriesB.values[i]));
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(formatTick(seriesA.values[i]), cx - barW / 2 - 1, y(seriesA.values[i]) - 4);
    ctx.fillText(formatTick(seriesB.values[i]), cx + barW / 2 + 1, y(seriesB.values[i]) - 4);
    ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = '#6b7683';
    ctx.textBaseline = 'top';
    ctx.fillText(lab, cx, pad.t + ih + 8);
  });
}
