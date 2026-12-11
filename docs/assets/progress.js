// Saves Solved / Partly / Missed / Star marks in this browser and shows them in the indexes.
(function () {
  const KEY = 'ascent-practice-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const keyOf = href => { const u = new URL(href, location.href); let p = u.pathname.replace(/index\.html$/, '').replace(/\.md$/, '/'); if (!p.endsWith('/')) p += '/'; return p; };
  const LABEL = { solved: 'Solved', partial: 'Partly', missed: 'Missed' }, MARK = { solved: '✓', partial: '◐', missed: '✕' };
  function page() {
    const s = load();
    const box = document.querySelector('.ascent-progress');
    if (box) {
      const k = keyOf(location.href), cur = s[k] || {};
      const draw = () => {
        const c = load()[k] || {};
        box.innerHTML = '<span class="lbl">Mark this problem:</span>' + Object.keys(LABEL).map(v => '<button type="button" class="' + v + '" data-v="' + v + '" aria-pressed="' + (c.s === v) + '">' + LABEL[v] + '</button>').join('') +
          '<button type="button" class="star" data-v="star" aria-pressed="' + !!c.b + '">' + (c.b ? '★ Starred' : '☆ Star') + '</button>';
      };
      box.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const all = load(), c = all[k] || {};
        if (b.dataset.v === 'star') c.b = !c.b; else c.s = c.s === b.dataset.v ? undefined : b.dataset.v;
        c.t = new Date().toISOString().slice(0, 10); all[k] = c; save(all); draw();
      };
      draw(); void cur;
    }
    document.querySelectorAll('.md-content article a[href]').forEach(a => {
      if (a.closest('.headerlink') || a.querySelector('.ascent-mark')) return;
      const c = s[keyOf(a.href)]; if (!c || (!c.s && !c.b)) return;
      const m = document.createElement('span'); m.className = 'ascent-mark ' + (c.s || ''); m.textContent = (c.s ? MARK[c.s] : '') + (c.b ? '★' : ''); a.prepend(m);
    });
    const sum = document.querySelector('.ascent-summary');
    if (sum) {
      const secs = Object.keys(sum.dataset);
      const done = secs.map(d => { const n = Object.entries(s).filter(([k, v]) => v.s === 'solved' && k.includes('/' + d + '/')).length; return [d, n, +sum.dataset[d]]; });
      const total = done.reduce((a, x) => a + x[1], 0);
      sum.innerHTML = total ? '<strong>Your progress (this browser):</strong> ' + done.map(([d, n, t]) => d.replace(/-/g, ' ') + ' ' + n + '/' + t).join(' · ') : '';
    }
  }
  if (window.document$) document$.subscribe(page); else document.addEventListener('DOMContentLoaded', page);
})();
