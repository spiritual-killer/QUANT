/* Ascent Practice: game layer. XP, ranks, streaks, daily quests, achievements. Everything lives in this browser's localStorage. */
(function () {
  const KEY = 'ascent-game-v1', OLD = 'ascent-practice-v1';
  const script = document.currentScript || [...document.scripts].find(s => /assets\/game\.js/.test(s.src));
  const BASE = new URL('..', script.src);
  const BASEPATH = BASE.pathname;
  const BASE_XP = { E: 10, M: 20, H: 40 };
  const QUEST_BONUS = 60, BADGE_XP = 25;
  const RANKS = [
    ['Intern', 0], ['Analyst', 150], ['Associate', 400], ['Quant', 800], ['Senior Quant', 1500],
    ['Quant Researcher', 2600], ['Portfolio Manager', 4200], ['Legend', 6500]
  ];
  const DIFF = { E: 'Easy', M: 'Medium', H: 'Hard' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => dstr(new Date());
  const addDays = (s, k) => { const [y, m, d] = s.split('-').map(Number); return dstr(new Date(y, m - 1, d + k)); };
  const url = k => new URL(k, BASE).href;
  const relKey = href => {
    let p = new URL(href, location.href).pathname.replace(/index\.html$/, '');
    if (!p.endsWith('/')) p += '/';
    return p.startsWith(BASEPATH) ? p.slice(BASEPATH.length) : p.replace(/^\//, '');
  };

  /* ---------- state ---------- */
  const fresh = () => ({ v: 1, p: {}, quests: {}, ach: {}, days: {}, drills: { xp: 0, best: {}, plots: {}, runs: [] }, lastRank: 0, created: today() });
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  const firstRun = !S;
  if (!S || !S.p) S = fresh();
  for (const [k, v] of Object.entries(fresh())) if (S[k] == null) S[k] = v;
  if (firstRun) { // carry over marks from the earlier version of the site
    try {
      const old = JSON.parse(localStorage.getItem(OLD)) || {};
      for (const [k, v] of Object.entries(old)) {
        const rk = k.startsWith(BASEPATH) ? k.slice(BASEPATH.length) : k.replace(/^\//, '');
        S.p[rk] = { s: v.s, b: !!v.b, h: 0, r: false, m: 1, t: v.t || today() };
        if (v.s === 'solved' || v.s === 'partial') S.days[v.t || today()] = (S.days[v.t || today()] || 0) + 1;
      }
    } catch (e) {}
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- problem catalogue ---------- */
  let DATA = null;
  const ready = fetch(url('assets/problems.json')).then(r => r.json()).then(d => {
    DATA = d; DATA.byKey = Object.fromEntries(d.problems.map(p => [p.k, p]));
    return d;
  }).catch(() => null);

  /* ---------- derived numbers ---------- */
  const mult = p => Math.max(0.2, 1 - 0.2 * (p.h || 0) - (p.r ? 0.5 : 0));
  function xpOf(k) {
    const p = S.p[k], q = DATA && DATA.byKey[k]; if (!p || !q || !p.s) return 0;
    if (p.s === 'missed') return 2;
    const m = p.m != null ? p.m : mult(p);
    return Math.round(BASE_XP[q.d] * m * (p.s === 'solved' ? 1 : 0.5));
  }
  function potential(k) { const p = S.p[k] || {}, q = DATA.byKey[k]; return Math.round(BASE_XP[q.d] * mult(p)); }
  const questsDone = () => Object.values(S.quests).filter(q => q.done).length;
  function totalXP() {
    if (!DATA) return 0;
    let x = 0; for (const k in S.p) x += xpOf(k);
    return x + questsDone() * QUEST_BONUS + Object.keys(S.ach).length * BADGE_XP + (S.drills.xp || 0);
  }
  function rankOf(xp) {
    let i = 0; while (i < RANKS.length - 1 && xp >= RANKS[i + 1][1]) i++;
    const cur = RANKS[i][1], next = RANKS[i + 1] ? RANKS[i + 1][1] : null;
    return { i, name: RANKS[i][0], next: RANKS[i + 1] ? RANKS[i + 1][0] : null, toNext: next ? next - xp : 0, frac: next ? (xp - cur) / (next - cur) : 1 };
  }
  const levelOf = xp => Math.floor(Math.sqrt(xp / 12)) + 1;
  function streak() {
    let d = today(); if (!S.days[d]) d = addDays(d, -1);
    let n = 0; while (S.days[d]) { n++; d = addDays(d, -1); }
    return n;
  }
  function bestStreak() {
    const ds = Object.keys(S.days).filter(d => S.days[d]).sort(); let best = 0, run = 0, prev = null;
    for (const d of ds) { run = prev && addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
    return best;
  }
  const solvedKeys = () => Object.keys(S.p).filter(k => S.p[k].s === 'solved' && DATA.byKey[k]);
  function bump() { const d = today(); S.days[d] = (S.days[d] || 0) + 1; }

  /* ---------- daily quest ---------- */
  function rng(seed) { let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
  function quest() {
    const d = today();
    if (S.quests[d]) return S.quests[d];
    const r = rng('ascent' + d), ri = rankOf(totalXP()).i;
    const pref = ri < 2 ? 'EEM' : ri < 4 ? 'EMMH' : ri < 6 ? 'MMH' : 'MHH';
    const slots = [['probability', 'combinatorics'], ['probability'], ['linear-algebra'], ['ml-dl'], ['brain-teasers', 'miscellaneous']];
    const open = DATA.problems.filter(p => !S.p[p.k] || S.p[p.k].s !== 'solved'), ids = [];
    for (const secs of slots) {
      const want = pref[Math.floor(r() * pref.length)];
      let pool = open.filter(p => secs.includes(p.s) && p.d === want && !ids.includes(p.k));
      if (!pool.length) pool = open.filter(p => secs.includes(p.s) && !ids.includes(p.k));
      if (!pool.length) pool = open.filter(p => !ids.includes(p.k));
      if (pool.length) ids.push(pool[Math.floor(r() * pool.length)].k);
    }
    S.quests[d] = { ids, done: false }; save();
    return S.quests[d];
  }
  function checkQuest() {
    const q = S.quests[today()]; if (!q || q.done || !q.ids.length) return false;
    if (q.ids.every(k => S.p[k] && (S.p[k].s === 'solved' || S.p[k].s === 'partial'))) { q.done = true; return true; }
    return false;
  }

  /* ---------- achievements ---------- */
  const H = d => solvedKeys().filter(k => DATA.byKey[k].d === d);
  const ACH = [
    ['first', 'First Blood', 'Solve your first problem.', () => solvedKeys().length >= 1],
    ['ten', 'Warming Up', 'Solve 10 problems.', () => solvedKeys().length >= 10],
    ['fifty', 'Half-Century', 'Solve 50 problems.', () => solvedKeys().length >= 50],
    ['hundred', 'Centurion', 'Solve 100 problems.', () => solvedKeys().length >= 100],
    ['twohundred', 'Double Century', 'Solve 200 problems.', () => solvedKeys().length >= 200],
    ['all', 'Summit', 'Solve every problem on the site.', () => solvedKeys().length >= DATA.problems.length],
    ['boss', 'Boss Slayer', 'Solve your first Hard problem.', () => H('H').length >= 1],
    ['boss10', 'Boss Rush', 'Solve 10 Hard problems.', () => H('H').length >= 10],
    ['boss50', 'Final Boss', 'Solve 50 Hard problems.', () => H('H').length >= 50],
    ['clean', 'No Training Wheels', 'Solve a Hard problem without opening a hint.', () => H('H').some(k => !(S.p[k].h > 0) && !S.p[k].r)],
    ['clean10', 'Cold Read', 'Solve 10 problems without hints.', () => solvedKeys().filter(k => !(S.p[k].h > 0) && !S.p[k].r).length >= 10],
    ['topic', 'Topic Cleared', 'Solve every problem in one topic.', () => DATA.topics.some(t => t.keys.every(k => S.p[k] && S.p[k].s === 'solved'))],
    ['section', 'Section Master', 'Solve every problem in one section.', () => DATA.sections.some(s => DATA.problems.filter(p => p.s === s.id).every(p => S.p[p.k] && S.p[p.k].s === 'solved'))],
    ['poly', 'Polymath', 'Solve at least one problem in every section.', () => DATA.sections.every(s => solvedKeys().some(k => DATA.byKey[k].s === s.id))],
    ['move', 'Move Master', 'Solve every problem tagged with one thinking move.', () => Object.keys(DATA.moves).some(c => { const ks = DATA.problems.filter(p => p.m.includes(c)); return ks.length && ks.every(p => S.p[p.k] && S.p[p.k].s === 'solved'); })],
    ['streak3', 'On a Roll', 'Practise 3 days in a row.', () => bestStreak() >= 3],
    ['streak7', 'Week of Fire', 'Practise 7 days in a row.', () => bestStreak() >= 7],
    ['streak30', 'Unbreakable', 'Practise 30 days in a row.', () => bestStreak() >= 30],
    ['quest', 'Quest Complete', 'Finish a daily quest.', () => questsDone() >= 1],
    ['quest7', 'Quest Veteran', 'Finish 7 daily quests.', () => questsDone() >= 7],
    ['comeback', 'Comeback', 'Solve a problem you had marked Missed or Partly.', () => Object.values(S.p).some(p => p.s === 'solved' && p.was)],
    ['owl', 'Night Owl', 'Solve a problem between midnight and 4 am.', () => Object.values(S.p).some(p => p.s === 'solved' && p.hr != null && p.hr < 4)],
    ['bird', 'Early Bird', 'Solve a problem between 5 am and 7 am.', () => Object.values(S.p).some(p => p.s === 'solved' && p.hr >= 5 && p.hr < 7)],
    ['sprint30', 'Quick Hands', 'Score 30 in a mental-maths sprint.', () => Math.max(0, ...Object.values(S.drills.best || {})) >= 30],
    ['sprint50', 'Human Calculator', 'Score 50 in a mental-maths sprint.', () => Math.max(0, ...Object.values(S.drills.best || {})) >= 50],
    ['charts', 'Chart Reader', 'Read 25 charts correctly.', () => Object.values(S.drills.plots || {}).reduce((a, v) => a + (Array.isArray(v) ? v[0] : 0), 0) >= 25]
  ];

  /* ---------- feedback: toasts and confetti ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function toastHost() { let h = document.querySelector('.g-toasts'); if (!h) { h = document.createElement('div'); h.className = 'g-toasts'; h.setAttribute('role', 'status'); h.setAttribute('aria-live', 'polite'); document.body.append(h); } return h; }
  function toast(title, body, kind) {
    const t = document.createElement('div'); t.className = 'g-toast ' + (kind || '');
    t.innerHTML = `<b>${esc(title)}</b>${body ? `<span>${esc(body)}</span>` : ''}`;
    toastHost().append(t); setTimeout(() => t.classList.add('out'), 3600); setTimeout(() => t.remove(), 4200);
  }
  function confetti(n) {
    if (reduced) return;
    const box = document.createElement('div'); box.className = 'g-confetti'; document.body.append(box);
    const cols = ['#ff7a45', '#f2b53a', '#58c792', '#7fb4ff', '#d94f70'];
    for (let i = 0; i < (n || 70); i++) {
      const s = document.createElement('i');
      s.style.cssText = `left:${50 + (Math.random() - 0.5) * 30}%;background:${cols[i % cols.length]};--dx:${(Math.random() - 0.5) * 900}px;--dy:${-300 - Math.random() * 400}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * 0.15}s`;
      box.append(s);
    }
    setTimeout(() => box.remove(), 1900);
  }
  function evaluate(silent) {
    const fresh = [];
    for (const [id, name, desc, test] of ACH) { try { if (!S.ach[id] && test()) { S.ach[id] = today(); fresh.push([name, desc]); } } catch (e) {} }
    if (checkQuest()) { fresh.unshift(['Daily quest complete', `+${QUEST_BONUS} XP bonus`]); }
    const r = rankOf(totalXP());
    const up = r.i > (S.lastRank || 0); S.lastRank = Math.max(S.lastRank || 0, r.i);
    save();
    if (silent) return;
    fresh.slice(0, 3).forEach(([n, d], i) => setTimeout(() => toast('Achievement: ' + n, d + (n.startsWith('Daily') ? '' : ` · +${BADGE_XP} XP`), 'ach'), 400 + i * 700));
    if (up) { setTimeout(() => { toast(`Promoted to ${r.name}`, `Level ${levelOf(totalXP())}`, 'rank'); confetti(120); }, 300); }
    else if (fresh.length) confetti(50);
    refreshAll();
  }

  /* ---------- svg bits ---------- */
  const flame = `<svg viewBox="0 0 24 24" class="g-flame" aria-hidden="true"><path d="M12 2c1 3.5-1.5 5-1.5 7.5 0 1.4 1 2.5 2.3 2.5 1.6 0 2.4-1.3 2.2-3 2.6 1.8 4 4.4 4 7.1C19 20 15.9 23 12 23s-7-3-7-6.9c0-4.6 3.7-6.6 4.6-10.6C10.3 3.7 11.3 2.6 12 2z"/></svg>`;
  function emblem(level, ri, size) {
    const tiers = ['#8d9aac', '#5fa8d3', '#58c792', '#f2b53a', '#ff7a45', '#d94f70', '#a679f0', '#ffd75e'];
    const c = tiers[ri] || tiers[0];
    return `<svg class="g-emblem" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><polygon points="32,3 58,17.5 58,46.5 32,61 6,46.5 6,17.5" fill="${c}" opacity=".18"/><polygon points="32,3 58,17.5 58,46.5 32,61 6,46.5 6,17.5" fill="none" stroke="${c}" stroke-width="3"/><polygon points="32,11 51,21.5 51,42.5 32,53 13,42.5 13,21.5" fill="${c}"/><text x="32" y="38.5" text-anchor="middle" font-size="${level > 99 ? 15 : 19}" font-weight="800" fill="#0e1218" font-family="Barlow Condensed,system-ui,sans-serif">${level}</text></svg>`;
  }
  function ring(frac, label, color) {
    const r = 26, c = 2 * Math.PI * r;
    return `<svg class="g-ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="g-ring-bg"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * frac).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle">${label}</text></svg>`;
  }
  function ridge(frac) {
    const pts = [[0, 92], [60, 78], [110, 84], [170, 60], [220, 66], [280, 42], [330, 50], [390, 24], [440, 30], [500, 8], [560, 30], [620, 22], [700, 60], [760, 52], [800, 70]];
    const trail = RANKS.map((_, i) => { const t = i / (RANKS.length - 1); return [24 + t * 752, 100 - t * 86]; });
    const pos = Math.min(1, Math.max(0, frac)), seg = pos * (trail.length - 1), a = Math.floor(seg), b = Math.min(trail.length - 1, a + 1), f = seg - a;
    const me = [trail[a][0] + (trail[b][0] - trail[a][0]) * f, trail[a][1] + (trail[b][1] - trail[a][1]) * f];
    return `<svg class="g-ridge" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
      <path class="g-r1" d="M0,120 ${pts.map(p => `L${p[0]},${p[1] + 14}`).join(' ')} L800,120 Z"/>
      <path class="g-r2" d="M0,120 L0,104 L80,98 L150,108 L230,90 L300,100 L380,84 L460,92 L540,74 L620,88 L700,80 L800,96 L800,120 Z"/>
      <polyline class="g-trail" points="${trail.map(p => p.join(',')).join(' ')}"/>
      <polyline class="g-trail-done" points="${trail.slice(0, a + 1).map(p => p.join(',')).join(' ')} ${me.join(',')}"/>
      ${trail.map((p, i) => `<g class="g-flag${i <= a ? ' got' : ''}"><line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1] - 16}"/><path d="M${p[0]},${p[1] - 16} l11,4 l-11,4z"/></g>`).join('')}
      <circle class="g-me" cx="${me[0].toFixed(1)}" cy="${me[1].toFixed(1)}" r="6"/></svg>`;
  }

  /* ---------- page renderers ---------- */
  function headerChip() {
    const inner = document.querySelector('.md-header__inner'); if (!inner) return;
    let c = inner.querySelector('.g-chip');
    if (!c) { c = document.createElement('a'); c.className = 'g-chip'; const s = inner.querySelector('.md-search') || inner.lastElementChild; inner.insertBefore(c, s); }
    const xp = totalXP(), r = rankOf(xp), st = streak();
    c.href = url('profile/'); c.title = `${r.name}: ${xp} XP. Open your profile.`;
    c.innerHTML = `${emblem(levelOf(xp), r.i, 26)}<span class="g-chip-t"><b>${esc(r.name)}</b><small>${xp.toLocaleString()} XP</small></span><span class="g-chip-s${st ? ' on' : ''}">${flame}${st}</span>`;
  }
  function problemCard() {
    const box = document.querySelector('.ascent-progress'); if (!box) return;
    const k = relKey(location.href), q = DATA.byKey[k]; if (!q) return;
    const p = S.p[k] || {}, quests = quest(), inQuest = quests.ids.includes(k);
    const art = box.closest('article'); if (art) art.classList.add('g-problem', 'd-' + q.d);
    const reward = p.s ? `Earned ${xpOf(k)} XP` : `+${potential(k)} XP`;
    box.className = 'ascent-progress g-card d-' + q.d;
    box.innerHTML = `<div class="g-card-top"><span class="g-diff d-${q.d}">${DIFF[q.d]}</span>${q.d === 'H' ? '<span class="g-tag boss">Boss</span>' : ''}${inQuest ? '<span class="g-tag quest">Today\'s quest</span>' : ''}<span class="g-reward${p.s ? ' got' : ''}">${reward}</span></div>
      <div class="g-acts">${[['solved', 'Solved it'], ['partial', 'Partly'], ['missed', 'Missed it']].map(([v, l]) => `<button type="button" class="g-btn ${v}" data-v="${v}" aria-pressed="${p.s === v}">${l}</button>`).join('')}<button type="button" class="g-btn star" data-v="star" aria-pressed="${!!p.b}">${p.b ? '★ Starred' : '☆ Star'}</button></div>
      <p class="g-note">${p.s ? 'Marked. Change it any time.' : `Each hint costs ${Math.round(BASE_XP[q.d] * 0.2)} XP. Opening the answer or solution first halves the reward.`}</p>`;
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const c = S.p[k] = S.p[k] || {};
      if (b.dataset.v === 'star') { c.b = !c.b; save(); problemCard(); return; }
      const v = b.dataset.v;
      if (c.s === v) { delete c.s; save(); refreshAll(); return; }
      const before = totalXP(), wasWeak = c.s === 'missed' || c.s === 'partial';
      if (c.m == null || !c.s) c.m = mult(c);
      if (wasWeak && v === 'solved') c.was = true;
      const firstMark = !c.s; c.s = v; c.t = today(); c.hr = new Date().getHours();
      if (firstMark && v !== 'missed') bump();
      save();
      const gain = totalXP() - before;
      if (v === 'solved') { confetti(60); toast(`+${gain} XP`, q.d === 'H' ? 'Boss defeated.' : 'Nice solve.', 'xp'); }
      else if (v === 'partial') toast(`+${gain} XP`, 'Partial credit. It will show under Revisit.', 'xp');
      else toast('Logged as missed', 'Read the solution, then try the variation.', '');
      evaluate();
    };
    document.querySelectorAll('.md-typeset details.tip > summary').forEach((s, i) => {
      if (!s.querySelector('.g-cost')) s.insertAdjacentHTML('beforeend', `<span class="g-cost">−${Math.round(BASE_XP[q.d] * 0.2)} XP</span>`);
      const d = s.parentElement;
      d.ontoggle = () => { const c = S.p[k] = S.p[k] || {}; if (d.open && !c.s) { c.h = Math.max(c.h || 0, i + 1); save(); problemCard(); headerChip(); } };
    });
    document.querySelectorAll('.md-typeset details.note, .md-typeset details.success').forEach(d => {
      d.ontoggle = () => { const c = S.p[k] = S.p[k] || {}; if (d.open && !c.s && !c.r) { c.r = true; save(); problemCard(); } };
    });
  }
  function decorateLinks() {
    const MARK = { solved: '✓', partial: '◐', missed: '✕' };
    document.querySelectorAll('.md-content article a[href]').forEach(a => {
      if (a.closest('.headerlink') || a.closest('[class^="g-"]') || a.closest('.ascent-progress')) return;
      a.querySelectorAll('.ascent-mark').forEach(m => m.remove());
      const c = S.p[relKey(a.href)]; if (!c || (!c.s && !c.b)) return;
      const m = document.createElement('span'); m.className = 'ascent-mark ' + (c.s || ''); m.textContent = (c.s ? MARK[c.s] : '') + (c.b ? '★' : ''); a.prepend(m);
    });
    document.querySelectorAll('.md-typeset table td').forEach(td => {
      const t = td.textContent.trim(), d = { Easy: 'E', Medium: 'M', Hard: 'H' }[t];
      if (d && !td.querySelector('.g-diff')) td.innerHTML = `<span class="g-diff d-${d}">${t}</span>`;
    });
  }
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  function secStats(id) { const ps = DATA.problems.filter(p => p.s === id); return { n: ps.length, s: ps.filter(p => S.p[p.k] && S.p[p.k].s === 'solved').length, boss: ps.filter(p => p.d === 'H').length, bossS: ps.filter(p => p.d === 'H' && S.p[p.k] && S.p[p.k].s === 'solved').length }; }
  function hero() {
    const el = document.querySelector('.game-hero'); if (!el) return;
    document.body.classList.add('g-home');
    const xp = totalXP(), r = rankOf(xp), st = streak(), q = quest();
    const qdone = q.ids.filter(k => S.p[k] && (S.p[k].s === 'solved' || S.p[k].s === 'partial')).length;
    const recent = Object.entries(S.ach).sort((a, b) => a[1] < b[1] ? 1 : -1).slice(0, 4).map(([id]) => ACH.find(a => a[0] === id)).filter(Boolean);
    const ovFrac = (r.i + r.frac) / (RANKS.length - 1);
    el.innerHTML = `<section class="g-hero">
      <div class="g-hero-main">${emblem(levelOf(xp), r.i, 96)}
        <div class="g-hero-t"><p class="g-kicker">Level ${levelOf(xp)}</p><h1>${esc(r.name)}</h1>
          <div class="g-bar" role="img" aria-label="${Math.round(r.frac * 100)}% to next rank"><i style="width:${(r.frac * 100).toFixed(1)}%"></i></div>
          <p class="g-sub">${xp.toLocaleString()} XP${r.next ? ` · ${r.toNext.toLocaleString()} to ${esc(r.next)}` : ' · top rank reached'}</p></div>
        <div class="g-streak${st ? ' on' : ''}">${flame}<b>${st}</b><span>day streak</span><small>best ${bestStreak()}</small></div></div>
      ${ridge(ovFrac)}
      <div class="g-ranks">${RANKS.map((x, i) => `<span class="${i <= r.i ? 'got' : ''}">${esc(x[0])}</span>`).join('')}</div></section>
    <section class="g-panel g-quest">
      <div class="g-panel-h"><h2>Today's quest</h2><span class="g-pill${q.done ? ' done' : ''}">${q.done ? `Complete · +${QUEST_BONUS} XP earned` : `${qdone} / ${q.ids.length} · finish for +${QUEST_BONUS} XP`}</span></div>
      <ol class="g-qlist">${q.ids.map(k => { const p = DATA.byKey[k], s = (S.p[k] || {}).s; return `<li class="${s ? 's-' + s : ''}"><a href="${url(k)}"><span class="g-qcheck">${s === 'solved' ? '✓' : s === 'partial' ? '◐' : ''}</span><span class="g-qt"><b>${esc(p.t)}</b><small>${esc(p.sn)} · ${esc(p.tn)}</small></span><span class="g-diff d-${p.d}">${DIFF[p.d]}</span><span class="g-qxp">+${BASE_XP[p.d]}</span></a></li>`; }).join('')}</ol>
      <p class="g-note">A new quest appears every day, matched to your rank. Mark problems on their pages to tick them off.</p></section>
    <section class="g-grid">${DATA.sections.map(s => { const x = secStats(s.id); return `<a class="g-sec" href="${url(s.id + '/')}" style="--c:${s.color}">${ring(x.n ? x.s / x.n : 0, pct(x.s, x.n) + '%', s.color)}<span><b>${esc(s.name)}</b><small>${x.s} / ${x.n} solved · bosses ${x.bossS}/${x.boss}</small></span></a>`; }).join('')}
      <a class="g-sec" href="${url('numbers-and-plots/')}" style="--c:#f2b53a">${ring(Math.min(1, (S.drills.xp || 0) / 500), (S.drills.xp || 0) + '', '#f2b53a')}<span><b>Numbers & Plots</b><small>${S.drills.xp || 0} drill XP · best sprint ${Math.max(0, ...Object.values(S.drills.best || {}))}</small></span></a></section>
    <section class="g-panel"><div class="g-panel-h"><h2>Achievements</h2><a class="g-pill" href="${url('profile/')}">${Object.keys(S.ach).length} / ${ACH.length} · see all</a></div>
      ${recent.length ? `<div class="g-badges small">${recent.map(a => badge(a, true)).join('')}</div>` : '<p class="g-note">Solve your first problem to unlock <b>First Blood</b>.</p>'}</section>`;
  }
  function badge(a, got) {
    const [id, name, desc] = a, d = S.ach[id];
    return `<div class="g-badge${got || d ? ' got' : ''}" title="${esc(desc)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l6 5 8-1 2 8 6 5-4 7 1 8-8 2-5 6-6-4-6 4-5-6-8-2 1-8-4-7 6-5 2-8 8 1z"/><text x="24" y="29" text-anchor="middle">${esc(name[0])}</text></svg><b>${esc(name)}</b><small>${d ? 'Unlocked ' + esc(d) : esc(desc)}</small></div>`;
  }
  function sectionPanel() {
    const el = document.querySelector('.game-section'); if (!el) return;
    const id = el.dataset.sec, sec = DATA.sections.find(s => s.id === id); if (!sec) return;
    const x = secStats(id), ts = DATA.topics.filter(t => t.s === id);
    el.innerHTML = `<div class="g-panel g-secpanel" style="--c:${sec.color}"><div class="g-secpanel-h">${ring(x.n ? x.s / x.n : 0, pct(x.s, x.n) + '%', sec.color)}<div><b>${x.s} of ${x.n} solved</b><small>Bosses defeated ${x.bossS} / ${x.boss}</small></div></div>
      <div class="g-topics">${ts.map(t => { const s = t.keys.filter(k => S.p[k] && S.p[k].s === 'solved').length, b = t.keys.filter(k => DATA.byKey[k].d === 'H'), bs = b.filter(k => S.p[k] && S.p[k].s === 'solved').length; return `<a href="${url(t.k)}"><span>${esc(t.n)}</span><div class="g-bar"><i style="width:${pct(s, t.keys.length)}%;background:${sec.color}"></i></div><small>${s}/${t.keys.length}${bs === b.length && b.length ? ' · bosses cleared' : ''}</small></a>`; }).join('')}</div></div>`;
  }
  function topicPanel() {
    const el = document.querySelector('.game-topic'); if (!el) return;
    const t = DATA.topics.find(x => x.k === el.dataset.topic); if (!t) return;
    const sec = DATA.sections.find(s => s.id === t.s);
    el.innerHTML = `<div class="g-panel g-tpanel" style="--c:${sec.color}">${['E', 'M', 'H'].map(d => { const ks = t.keys.filter(k => DATA.byKey[k].d === d); if (!ks.length) return ''; const s = ks.filter(k => S.p[k] && S.p[k].s === 'solved').length; return `<div><span class="g-diff d-${d}">${DIFF[d]}${d === 'H' ? ' · Boss' : ''}</span><div class="g-bar"><i style="width:${pct(s, ks.length)}%"></i></div><small>${s} / ${ks.length}</small></div>`; }).join('')}</div>`;
  }
  function profile() {
    const el = document.querySelector('.game-profile'); if (!el) return;
    const xp = totalXP(), r = rankOf(xp), sk = solvedKeys();
    const partial = Object.keys(S.p).filter(k => S.p[k].s === 'partial' && DATA.byKey[k]).length;
    const clean = sk.filter(k => !(S.p[k].h > 0) && !S.p[k].r).length;
    const t = today(), [y, m, d] = t.split('-').map(Number), dow = (new Date(y, m - 1, d).getDay() + 6) % 7, start = addDays(t, -(15 * 7 + dow));
    let cells = '';
    for (let i = 0; i < 112; i++) { const ds = addDays(start, i); if (ds > t) { cells += '<i class="fut"></i>'; continue; } const v = S.days[ds] || 0; cells += `<i class="h${v >= 10 ? 4 : v >= 5 ? 3 : v >= 2 ? 2 : v ? 1 : 0}" title="${ds}: ${v}"></i>`; }
    el.innerHTML = `<section class="g-hero g-prof">${emblem(levelOf(xp), r.i, 88)}<div class="g-hero-t"><p class="g-kicker">Level ${levelOf(xp)}</p><h2>${esc(r.name)}</h2><div class="g-bar"><i style="width:${(r.frac * 100).toFixed(1)}%"></i></div><p class="g-sub">${xp.toLocaleString()} XP${r.next ? ` · ${r.toNext} to ${esc(r.next)}` : ''}</p></div></section>
      <div class="g-stats">${[[sk.length, 'solved'], [partial, 'partly solved'], [clean, 'hint-free solves'], [streak(), 'day streak'], [bestStreak(), 'best streak'], [questsDone(), 'quests done']].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
      <h2>Sections</h2><div class="g-topics">${DATA.sections.map(s => { const x = secStats(s.id); return `<a href="${url(s.id + '/')}"><span>${esc(s.name)}</span><div class="g-bar"><i style="width:${pct(x.s, x.n)}%;background:${s.color}"></i></div><small>${x.s}/${x.n}</small></a>`; }).join('')}</div>
      <h2>Achievements <small class="g-muted">${Object.keys(S.ach).length} / ${ACH.length} · +${BADGE_XP} XP each</small></h2><div class="g-badges">${ACH.map(a => badge(a)).join('')}</div>
      <h2>Last 16 weeks</h2><div class="g-heat">${cells}</div>
      <h2>Your data</h2><p class="g-note">Progress is stored in this browser only. Export it to move to another device or browser, then import it there.</p>
      <div class="g-acts"><button type="button" class="g-btn" data-g="export">Export progress</button><label class="g-btn"><input type="file" accept="application/json" data-g="import" hidden>Import progress</label><button type="button" class="g-btn danger" data-g="reset">Reset everything</button></div><p class="g-note" id="g-msg"></p>`;
    el.onclick = e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      if (b.dataset.g === 'export') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `ascent-progress-${today()}.json`; document.body.append(a); a.click(); a.remove(); }
      if (b.dataset.g === 'reset') { if (b.dataset.armed) { S = fresh(); save(); location.reload(); } else { b.dataset.armed = 1; b.textContent = 'Click again to erase all progress'; } }
    };
    el.onchange = e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      f.text().then(txt => { const d = JSON.parse(txt); if (!d || !d.p) throw 0; S = Object.assign(fresh(), d); save(); document.getElementById('g-msg').textContent = 'Imported. Reloading…'; setTimeout(() => location.reload(), 600); })
        .catch(() => { document.getElementById('g-msg').textContent = 'That file is not an Ascent progress export.'; });
    };
  }
  function refreshAll() { headerChip(); problemCard(); decorateLinks(); hero(); sectionPanel(); topicPanel(); profile(); }

  /* ---------- public API for the drills page ---------- */
  window.AscentGame = {
    award(xp) { S.drills.xp = (S.drills.xp || 0) + xp; const d = today(); S.days[d] = S.days[d] || 1; save(); },
    drills: () => S.drills, save, toast, confetti, refresh: () => { if (DATA) evaluate(); }
  };

  function boot() { ready.then(d => { if (!d) return; quest(); evaluate(firstRun); refreshAll(); }); }
  if (window.document$) document$.subscribe(boot); else document.addEventListener('DOMContentLoaded', boot);
})();
