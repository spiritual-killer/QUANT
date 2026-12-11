/* Numbers & Plots drills, rendered into #drills-root. Uses the game state from game.js. */
(function () {
  function start() {
    const root = document.getElementById('drills-root');
    if (!root || root.dataset.on || !window.AscentGame) return;
    root.dataset.on = 1;
    root.innerHTML = '<div id="pbody"></div>';

{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = t => `${Math.floor((t || 0) / 60)}:${String((t || 0) % 60).padStart(2, '0')}`;
const G = window.AscentGame;
const PS = { drills: G.drills() };
['best', 'runs', 'plots'].forEach(k => { if (PS.drills[k] == null) PS.drills[k] = k === 'runs' ? [] : {}; });
const saveP = () => G.save();
const UI = { drill: null };
const C = () => ({ flash: () => {} });
/* ---------- Numbers & Plots drills ---------- */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const GEN = {
  add: () => { const a = R(120, 989), b = R(110, 989); return [`${a} + ${b}`, a + b]; },
  sub: () => { const a = R(300, 999), b = R(100, a - 1); return [`${a} − ${b}`, a - b]; },
  mul: () => Math.random() < 0.5 ? (() => { const a = R(12, 99), b = R(3, 9); return [`${a} × ${b}`, a * b]; })() : (() => { const a = R(11, 49), b = R(11, 39); return [`${a} × ${b}`, a * b]; })(),
  div: () => { const b = R(3, 19), q = R(6, 60); return [`${b * q} ÷ ${b}`, q]; },
  frac: () => { const [n, d] = pick([[1, 8], [3, 8], [5, 8], [7, 8], [1, 16], [3, 16], [1, 40], [3, 40], [7, 20], [9, 25], [1, 125], [3, 4], [5, 16], [11, 20]]); return [`${n}/${d} as a decimal`, n / d]; },
  pct: () => { const x = pick([5, 12.5, 15, 20, 25, 35, 40, 60, 75, 2.5]), y = pick([40, 80, 120, 160, 240, 360, 480, 640, 720, 960]); return [`${x}% of ${y}`, x * y / 100]; },
  sq: () => { const n = R(11, 35); return [`${n}²`, n * n]; },
  est: () => { const a = R(21, 79), b = R(21, 79); return [`√(${a * b}) to the nearest integer`, Math.round(Math.sqrt(a * b))]; }
};
const GEN_KEYS = ['add', 'sub', 'mul', 'mul', 'div', 'frac', 'pct', 'sq', 'est'];
let sprint = null, sprintTimer = null;
function startSprint(mins) {
  sprint = { mins, end: Date.now() + mins * 60000, n: 0, ok: 0, wrong: 0, q: null, by: {} };
  nextQ(); clearInterval(sprintTimer);
  sprintTimer = setInterval(() => {
    if (!sprint) return clearInterval(sprintTimer);
    const left = Math.max(0, sprint.end - Date.now()), el = $('#sleft');
    if (el) el.textContent = fmt(Math.ceil(left / 1000));
    if (left <= 0) finishSprint();
  }, 250);
  renderDrills();
  const i = $('#sin'); if (i) i.focus();
}
function nextQ() { const k = pick(GEN_KEYS), [q, a] = GEN[k](); sprint.q = { k, q, a }; }
function finishSprint() {
  clearInterval(sprintTimer);
  const d = PS.drills, key = sprint.mins + 'm';
  d.best[key] = Math.max(d.best[key] || 0, sprint.ok);
  d.runs = [{ m: sprint.mins, ok: sprint.ok, wrong: sprint.wrong, date: new Date().toISOString().slice(0, 10) }, ...(d.runs || [])].slice(0, 20);
  sprint.done = true; G.award(sprint.ok); G.toast(`+${sprint.ok} XP`, 'Sprint finished.', 'xp'); renderDrills(); G.refresh();
}
function submitSprint(v) {
  if (!sprint || sprint.done) return;
  const x = parseFloat(String(v).replace(/,/g, '').trim()); if (isNaN(x)) return;
  const q = sprint.q, good = Math.abs(x - q.a) < 1e-6 * Math.max(1, Math.abs(q.a));
  sprint.n++; sprint.by[q.k] = sprint.by[q.k] || [0, 0]; sprint.by[q.k][1]++;
  if (good) { sprint.ok++; sprint.by[q.k][0]++; } else { sprint.wrong++; sprint.last = `${q.q} = ${+q.a.toFixed(6)}`; }
  nextQ(); renderSprintQ();
}
function renderSprintQ() {
  const el = $('#sq'); if (!el || !sprint) return;
  el.textContent = sprint.q.q;
  $('#sscore').textContent = `${sprint.ok} right · ${sprint.wrong} wrong`;
  $('#slast').textContent = sprint.last ? `Last miss: ${sprint.last}` : '';
  const i = $('#sin'); if (i) { i.value = ''; i.focus(); }
}

/* plots */
function randn() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const PLOT_TYPES = ['corr', 'dist', 'slope', 'skew', 'series'];
let plot = null;
function newPlot(type) {
  type = type || pick(PLOT_TYPES);
  if (type === 'corr') {
    const rho = pick([-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9]), pts = [...Array(90)].map(() => { const x = randn(), y = rho * x + Math.sqrt(1 - rho * rho) * randn(); return [x, y]; });
    const opts = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].filter(o => o !== rho).sort(() => Math.random() - 0.5).slice(0, 3).concat(rho).sort((a, b) => a - b);
    return { type, q: 'Which correlation is closest to that of this scatter plot?', pts, opts: opts.map(String), ans: String(rho),
      why: `The points were drawn with correlation ${rho}. Look at how tightly they hug a line: by about 0.9 the cloud is a thin cigar, at 0.3 it is barely tilted, and the sign is the direction of the tilt. Correlation measures linear tightness, not slope steepness.` };
  }
  if (type === 'dist') {
    const kinds = { Normal: () => randn(), Exponential: () => -Math.log(Math.random()), Uniform: () => Math.random(), Bimodal: () => (Math.random() < 0.5 ? -2 : 2) + 0.6 * randn() };
    const k = pick(Object.keys(kinds)), xs = [...Array(800)].map(kinds[k]);
    const why = { Normal: 'Symmetric and bell-shaped with thin tails: most mass within about 2 standard deviations of the centre.', Exponential: 'A peak at the left edge and a long right tail: the signature of waiting times and memoryless processes.', Uniform: 'A flat top with sharp edges: every value in a range is equally likely.', Bimodal: 'Two separate humps: a mixture of two populations, where a single mean describes neither.' };
    return { type, q: 'Which distribution most likely generated this histogram?', hist: xs, opts: ['Normal', 'Exponential', 'Uniform', 'Bimodal'], ans: k, why: why[k] };
  }
  if (type === 'slope') {
    const k = pick([-2, -1, -0.5, 0.5, 1, 2, 3]), pts = [...Array(30)].map((_, i) => { const x = Math.pow(10, 3 * i / 29), y = 2 * Math.pow(x, k) * Math.exp(0.08 * randn()); return [x, y]; });
    const opts = [-2, -1, -0.5, 0.5, 1, 2, 3].filter(o => o !== k).sort(() => Math.random() - 0.5).slice(0, 3).concat(k).sort((a, b) => a - b);
    return { type, q: 'Both axes are logarithmic. If y ∝ xᵏ, what is k?', loglog: pts, opts: opts.map(String), ans: String(k),
      why: `On log–log axes a power law is a straight line with slope k. Count decades: when x rises by one decade, y changes by ${k} decade${Math.abs(k) === 1 ? '' : 's'}. So k = ${k}.` };
  }
  if (type === 'skew') {
    const dir = pick(['right', 'left', 'none']), xs = [...Array(800)].map(() => { const g = -Math.log(Math.random() * Math.random()); return dir === 'right' ? g : dir === 'left' ? -g : randn(); });
    const ans = dir === 'right' ? 'Mean > median' : dir === 'left' ? 'Median > mean' : 'About equal';
    return { type, q: 'Compare the mean and the median of this data.', hist: xs, opts: ['Mean > median', 'Median > mean', 'About equal'], ans,
      why: dir === 'none' ? 'The histogram is symmetric, so the mean and median coincide.' : `The long tail is on the ${dir}. The mean is pulled toward the tail by extreme values; the median only counts how many points lie on each side.` };
  }
  const kind = pick(['Random walk', 'Mean-reverting', 'Trend + noise', 'White noise']);
  let y = 0; const xs = [];
  for (let i = 0; i < 200; i++) { const e = randn(); y = kind === 'Random walk' ? y + e : kind === 'Mean-reverting' ? 0.6 * y + e : kind === 'Trend + noise' ? 0.15 * i + 2 * e : e; xs.push(y); }
  const why = { 'Random walk': 'It wanders with long excursions and no pull back to a level: shocks are permanent, like log prices.', 'Mean-reverting': 'It crosses its mean often but with short runs (positive autocorrelation that decays quickly): shocks fade.', 'Trend + noise': 'A steady drift with stationary noise around a line: detrend and the residual is stationary.', 'White noise': 'No memory at all: each point is independent, so it looks like static around a fixed level.' };
  return { type: 'series', q: 'Which process most likely generated this time series?', series: xs, opts: ['Random walk', 'Mean-reverting', 'Trend + noise', 'White noise'], ans: kind, why: why[kind] };
}
function drawPlot(svg, P) {
  const W = svg.clientWidth || 600, H = svg.clientHeight || 320, m = { l: 44, r: 14, t: 12, b: 32 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
  const sx = (v, a, b) => m.l + (v - a) / (b - a || 1) * iw, sy = (v, a, b) => m.t + ih - (v - a) / (b - a || 1) * ih;
  let s = `<rect class="pfr" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/>`;
  const ext = a => [Math.min(...a), Math.max(...a)];
  if (P.pts) {
    const [x0, x1] = ext(P.pts.map(p => p[0])), [y0, y1] = ext(P.pts.map(p => p[1]));
    s += P.pts.map(([x, y]) => `<circle class="pp" cx="${sx(x, x0, x1).toFixed(1)}" cy="${sy(y, y0, y1).toFixed(1)}" r="3.5"/>`).join('');
    s += `<text class="pax" x="${m.l + iw / 2}" y="${H - 8}">x</text><text class="pax" x="14" y="${m.t + ih / 2}">y</text>`;
  } else if (P.hist) {
    const [a, b] = ext(P.hist), nb = 28, c = Array(nb).fill(0); P.hist.forEach(v => c[Math.min(nb - 1, Math.floor((v - a) / (b - a) * nb))]++);
    const mx = Math.max(...c), bw = iw / nb;
    s += c.map((v, i) => `<rect class="pb" x="${(m.l + i * bw + 1).toFixed(1)}" y="${(m.t + ih - v / mx * ih).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(v / mx * ih).toFixed(1)}"/>`).join('');
    s += `<text class="pax" x="${m.l}" y="${H - 8}">${a.toFixed(1)}</text><text class="pax" x="${m.l + iw}" y="${H - 8}" text-anchor="end">${b.toFixed(1)}</text>`;
  } else if (P.loglog) {
    const lx = P.loglog.map(p => Math.log10(p[0])), ly = P.loglog.map(p => Math.log10(p[1]));
    const [x0, x1] = [Math.floor(Math.min(...lx)), Math.ceil(Math.max(...lx))], [y0, y1] = [Math.floor(Math.min(...ly)), Math.ceil(Math.max(...ly))];
    for (let d = x0; d <= x1; d++) s += `<line class="pg" x1="${sx(d, x0, x1)}" x2="${sx(d, x0, x1)}" y1="${m.t}" y2="${m.t + ih}"/><text class="pax" x="${sx(d, x0, x1)}" y="${H - 10}">10${sup(d)}</text>`;
    const stepY = Math.max(1, Math.ceil((y1 - y0) / 6));
    for (let d = y0; d <= y1; d += stepY) s += `<line class="pg" y1="${sy(d, y0, y1)}" y2="${sy(d, y0, y1)}" x1="${m.l}" x2="${m.l + iw}"/><text class="pax" x="${m.l - 6}" y="${sy(d, y0, y1) + 4}" text-anchor="end">10${sup(d)}</text>`;
    s += lx.map((x, i) => `<circle class="pp" cx="${sx(x, x0, x1).toFixed(1)}" cy="${sy(ly[i], y0, y1).toFixed(1)}" r="3.5"/>`).join('');
  } else if (P.series) {
    const [y0, y1] = ext(P.series), n = P.series.length;
    s += `<polyline class="pl" points="${P.series.map((v, i) => `${sx(i, 0, n - 1).toFixed(1)},${sy(v, y0, y1).toFixed(1)}`).join(' ')}"/>`;
    s += `<text class="pax" x="${m.l + iw / 2}" y="${H - 8}">time</text>`;
  }
  svg.innerHTML = s;
}
const sup = d => String(d).split('').map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c] || c)).join('');
function renderDrills() {
  const el = $('#pbody'), d = PS.drills;
  if (UI.drill === 'sprint' && sprint && !sprint.done) {
    el.innerHTML = `<div class="sprint"><div class="srow2"><span class="big" id="sleft">${fmt(Math.ceil((sprint.end - Date.now()) / 1000))}</span><span id="sscore" class="muted">0 right · 0 wrong</span><button class="btn ghost" data-p="sstop">Stop</button></div>
      <p class="sq" id="sq" aria-live="polite"></p><form data-form="sprint" class="sform"><input id="sin" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="Answer, then Enter"><button class="btn pri">Enter</button></form><p class="muted" id="slast"></p></div>`;
    renderSprintQ(); return;
  }
  if (UI.drill === 'sprint' && sprint && sprint.done) {
    const acc = sprint.n ? Math.round(100 * sprint.ok / sprint.n) : 0;
    el.innerHTML = `<div class="card"><h2>${sprint.ok} correct in ${sprint.mins} minute${sprint.mins > 1 ? 's' : ''}</h2><p>${sprint.wrong} wrong · ${acc}% accuracy · best for this length: ${d.best[sprint.mins + 'm']}.</p>
      <p class="muted">${Object.entries(sprint.by).map(([k, [ok, n]]) => `${{ add: 'Addition', sub: 'Subtraction', mul: 'Multiplication', div: 'Division', frac: 'Fractions', pct: 'Percentages', sq: 'Squares', est: 'Square roots' }[k]} ${ok}/${n}`).join(' · ')}</p>
      <div class="acts"><button class="btn pri" data-p="sgo" data-m="${sprint.mins}">Go again</button><button class="btn" data-p="dhome">Back to drills</button></div></div>`;
    return;
  }
  if (UI.drill === 'plots') {
    if (!plot) plot = newPlot();
    const ps = d.plots || (d.plots = {}), tot = Object.values(ps).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
    el.innerHTML = `<div class="pcrumb"><button class="btn ghost" data-p="dhome">← Drills</button><span class="muted">${tot[0]} / ${tot[1]} correct so far</span></div>
      <div class="card plotcard"><h2>${esc(plot.q)}</h2><div class="fig chart"><svg id="psvg" role="img" aria-label="Chart for the question"></svg></div>
      <div class="mc">${plot.opts.map(o => `<button class="btn${plot.picked ? (o === plot.ans ? ' good' : o === plot.picked ? ' bad' : '') : ''}" data-p="pick" data-v="${esc(o)}" ${plot.picked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
      ${plot.picked ? `<p class="${plot.picked === plot.ans ? 'okt' : 'err'}"><b>${plot.picked === plot.ans ? 'Right.' : `Not quite: it was ${esc(plot.ans)}.`}</b> ${esc(plot.why)}</p><button class="btn pri" data-p="pnext">Next chart</button>` : ''}</div>`;
    drawPlot($('#psvg'), plot); return;
  }
  const runs = (d.runs || []).slice(0, 5), ps = d.plots || {};
  el.innerHTML = `<div class="drills"><div class="card"><h2>Mental maths sprint</h2><p>Mixed arithmetic against the clock, the format quant firms use in their timed tests: two- and three-digit sums, products, division, fractions to decimals, percentages, squares and square-root estimates. Type each answer and press Enter.</p>
      <div class="acts">${[2, 5, 8].map(m => `<button class="btn${m === 8 ? ' pri' : ''}" data-p="sgo" data-m="${m}">${m} minutes${d.best[m + 'm'] ? ` · best ${d.best[m + 'm']}` : ''}</button>`).join('')}</div>
      ${runs.length ? `<p class="muted">Recent: ${runs.map(r => `${r.ok} in ${r.m} min`).join(' · ')}</p>` : ''}</div>
    <div class="card"><h2>Read the chart</h2><p>Unlimited charts drawn in the page: estimate a correlation, name a distribution, read a slope off log–log axes, compare mean and median, and tell a random walk from a mean-reverting series. Each answer comes with the reasoning.</p>
      <div class="acts"><button class="btn pri" data-p="pgo">Start reading charts</button></div>
      ${Object.keys(ps).length ? `<p class="muted">${Object.entries(ps).map(([k, [ok, n]]) => `${{ corr: 'Correlation', dist: 'Distributions', slope: 'Log–log slopes', skew: 'Mean vs median', series: 'Time series' }[k]} ${ok}/${n}`).join(' · ')}</p>` : ''}</div>
    <div class="card"><h2>Estimation</h2><p>Fermi problems live in the Miscellaneous section, with full reasoning in each solution.</p><div class="acts"><a class="btn" href="../miscellaneous/fermi-estimation/">Open Fermi problems</a></div></div></div>`;
}
function drillClick(a, b) {
  if (a === 'sgo') { UI.drill = 'sprint'; startSprint(+b.dataset.m); return; }
  if (a === 'sstop') { finishSprint(); return; }
  if (a === 'dhome') { UI.drill = null; sprint = null; clearInterval(sprintTimer); renderDrills(); return; }
  if (a === 'pgo') { UI.drill = 'plots'; plot = newPlot(); renderDrills(); return; }
  if (a === 'pnext') { plot = newPlot(); renderDrills(); return; }
  if (a === 'pick' && plot && !plot.picked) {
    plot.picked = b.dataset.v; const ps = PS.drills.plots, k = plot.type; ps[k] = ps[k] || [0, 0]; ps[k][1]++; if (plot.picked === plot.ans) { ps[k][0]++; G.award(3); G.toast('+3 XP', 'Correct read.', 'xp'); } else saveP();
    renderDrills(); G.refresh();
  }
}
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form="sprint"]'); if (!f) return;
  e.preventDefault(); submitSprint($('#sin').value);
});


document.addEventListener('click', e => { const b = e.target.closest('#drills-root [data-p]'); if (b) drillClick(b.dataset.p, b); });
renderDrills();
}

  }
  if (window.document$) document$.subscribe(start); else document.addEventListener('DOMContentLoaded', start);
})();
