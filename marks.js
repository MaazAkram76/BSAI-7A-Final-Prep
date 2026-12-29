// Highlighter and pen. Marks are saved in this browser, one list for each page. account.js also saves them online.
// A highlight remembers its words, and a drawing remembers the paragraph it sits on, so both stay in place when the page changes.
(function () {
  const main = document.getElementById('main'), T = s => APP.T(s), NS = 'http://www.w3.org/2000/svg';
  UR.add({
    'Highlight': 'Highlight', 'Pen': 'Pen', 'Eraser': 'Eraser', 'Undo': 'Undo', 'Delete all drawings': 'Saari drawings hatao', 'Close pen': 'Pen band karo', 'Remove highlight': 'Highlight hatao',
    'Red pen': 'Laal pen', 'Blue pen': 'Neela pen', 'Black pen': 'Kaala pen', 'Yellow': 'Peela', 'Green': 'Hara', 'Pink': 'Gulabi', 'Thick line': 'Moti line', 'Highlight and draw': 'Highlight aur drawing',
    'First select some words. Then press a colour.': 'Pehle kuch alfaaz select karo. Phir colour dabao.',
    'Your browser is too old for highlights. Update it.': 'Browser highlight ke liye bohat purana hai. Usay update karo.',
    'This mark was not saved. The storage of this browser is full or blocked.': 'Yeh nishaan save nahi hua. Browser ki storage bhari hui ya band hai.',
    'On a phone, use two fingers to move the page.': 'Phone par page hilane ke liye do ungliyan use karo.'
  });
  const COLORS = [['y', 'Yellow'], ['g', 'Green'], ['p', 'Pink']], PENS = [['red', 'Red pen'], ['blue', 'Blue pen'], ['ink', 'Black pen']];
  const page = () => decodeURIComponent(location.hash.slice(1)) || 'home', off = () => /^account/.test(page()), key = () => 'prep-ink-' + page();
  const read = () => { try { const x = JSON.parse(localStorage.getItem(key())) || {}; return { h: x.h || [], d: x.d || [] }; } catch { return { h: [], d: [] }; } };
  const write = x => {
    try { if (x.h.length || x.d.length) localStorage.setItem(key(), JSON.stringify(x)); else localStorage.removeItem(key()); APP.note('marks', page(), Date.now()); }
    catch { tell('This mark was not saved. The storage of this browser is full or blocked.'); }
    show();
  };

  // ---------- Parts on the screen ----------
  const svg = document.createElementNS(NS, 'svg'), dock = document.createElement('div'), pop = document.createElement('div'), tip = document.createElement('p');
  svg.id = 'ink'; svg.setAttribute('aria-hidden', 'true'); dock.id = 'dock'; dock.setAttribute('role', 'group'); pop.id = 'pop'; pop.hidden = true; tip.id = 'tip'; tip.hidden = true; tip.setAttribute('role', 'status');
  document.body.append(svg, dock, pop, tip);
  let pen = false, color = 'red', thick = false, rub = false, undo = [], last = page(), words = '', tipTimer = 0, ranges = [], drawn = [];
  const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const tell = s => { tip.textContent = T(s); tip.hidden = false; clearTimeout(tipTimer); tipTimer = setTimeout(() => { tip.hidden = true; }, 5000); };
  function bar() {
    dock.setAttribute('aria-label', T('Highlight and draw')); dock.hidden = off(); document.body.classList.toggle('penning', pen);
    const b = (act, label, inner, on) => `<button type="button" data-ink="${act}" title="${T(label)}" aria-label="${T(label)}" ${on === undefined ? '' : `aria-pressed="${on}"`}>${inner}</button>`;
    dock.innerHTML = pen
      ? PENS.map(([k, l]) => b('c-' + k, l, `<i class="dot ${k}"></i>`, !rub && color === k)).join('') + b('thick', 'Thick line', '<i class="fat"></i>', thick) + b('rub', 'Eraser', I('<path d="M4 15l9-9 7 7-7 7H8zM9 10l7 7M8 20h12"/>'), rub) + b('undo', 'Undo', I('<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10H8"/>')) + b('clear', 'Delete all drawings', I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>')) + b('pen', 'Close pen', I('<path d="M6 6l12 12M18 6L6 18"/>'))
      : b('high', 'Highlight', I('<path d="M9 13l7-9 5 4-7 9zM9 13l-3 5 8-1M3 21h18"/>') + `<span>${T('Highlight')}</span>`) + b('pen', 'Pen', I('<path d="M4 20l1-5L16 4l4 4L9 19z"/>') + `<span>${T('Pen')}</span>`);
  }

  // ---------- Highlighter ----------
  const can = !!(window.CSS && CSS.highlights && window.Highlight);
  const flat = () => { const w = document.createTreeWalker(main, 4), n = []; let s = ''; while (w.nextNode()) { n.push([s.length, w.currentNode]); s += w.currentNode.data; } return { n, s }; };
  const spot = (f, i, end) => { let a = 0, b = f.n.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (end ? f.n[m][0] < i : f.n[m][0] <= i) a = m; else b = m - 1; } return [f.n[a][1], i - f.n[a][0]]; };
  const places = (s, q) => { const r = []; for (let i = s.indexOf(q); i >= 0; i = s.indexOf(q, i + 1)) r.push(i); return r; };
  function paintWords(list) {
    if (!can) return; ranges = [];
    const f = list.length ? flat() : null;
    list.forEach((m, k) => {
      let at = places(f.s, m.b + m.q).map(i => i + m.b.length)[m.n]; if (at === undefined) at = places(f.s, m.b + m.q).map(i => i + m.b.length)[0]; if (at === undefined && m.q.length > 11) at = places(f.s, m.q)[0]; if (at === undefined) return;
      const r = document.createRange(); r.setStart(...spot(f, at)); r.setEnd(...spot(f, at + m.q.length, true)); ranges.push({ r, k, c: m.c });
    });
    for (const [c] of COLORS) { const h = new Highlight(...ranges.filter(x => x.c === c).map(x => x.r)); CSS.highlights.set('ink-' + c, h); }
  }
  // The selected words, without the empty space around them
  function picked() {
    const g = getSelection(); if (!g.rangeCount || g.isCollapsed) return null;
    const r = g.getRangeAt(0); if (!main.contains(r.commonAncestorContainer) || !g.toString().trim()) return null;
    const f = flat(), start = document.createRange(); start.selectNodeContents(main); start.setEnd(r.startContainer, r.startOffset);
    let a = start.toString().length, z = a + r.toString().length; while (a < z && /\s/.test(f.s[a])) a++; while (z > a && /\s/.test(f.s[z - 1])) z--;
    return a < z ? { f, a, z, r } : null;
  }
  const hits = r => ranges.filter(x => x.r.compareBoundaryPoints(Range.END_TO_START, r) < 0 && x.r.compareBoundaryPoints(Range.START_TO_END, r) > 0).map(x => x.k);
  function addMark(c) {
    const p = picked(); if (!p) return tell('First select some words. Then press a colour.');
    const x = read(), q = p.f.s.slice(p.a, p.z), b = p.f.s.slice(Math.max(0, p.a - 24), p.a), old = new Set(hits(p.r));
    x.h = x.h.filter((_, k) => !old.has(k)); x.h.push({ q, b, n: places(p.f.s, b + q).indexOf(p.a - b.length), c });
    getSelection().removeAllRanges(); pop.hidden = true; write(x);
  }
  function openPop(rect, ks, colours = true) {
    pop.innerHTML = (colours ? COLORS.map(([c, l]) => `<button type="button" data-mark="${c}" title="${T(l)}" aria-label="${T('Highlight')}: ${T(l)}"><i class="dot ${c}"></i></button>`).join('') : '') + (ks.length ? `<button type="button" data-unmark="${ks.join()}">${T('Remove highlight')}</button>` : '');
    pop.hidden = false; const w = pop.offsetWidth, h = pop.offsetHeight, low = rect.bottom + 12;
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, rect.left)) + 'px'; pop.style.top = Math.max(8, low + h > innerHeight - 80 ? Math.max(rect.top - h - 12, 8) : low) + 'px';
  }
  function onSelect() {
    if (pen || off() || !can) return; const p = picked(); if (!p) { if (!pop.dataset.click) pop.hidden = true; return; }
    delete pop.dataset.click; const rs = p.r.getClientRects(), rect = rs[rs.length - 1] || p.r.getBoundingClientRect(); openPop(rect, hits(p.r));
  }
  let wait = 0; document.addEventListener('selectionchange', () => { clearTimeout(wait); wait = setTimeout(onSelect, 250); });
  main.addEventListener('click', e => {
    if (pen || !ranges.length || e.target.closest('a,button,summary,input,select,textarea,label') || !getSelection().isCollapsed) return;
    const hit = ranges.filter(x => [...x.r.getClientRects()].some(q => e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom)); if (!hit.length) return;
    pop.dataset.click = 1; openPop({ left: e.clientX - 20, top: e.clientY - 12, bottom: e.clientY + 12 }, hit.map(x => x.k), false);
  });
  document.addEventListener('pointerdown', e => { if (!pop.contains(e.target)) { pop.hidden = true; delete pop.dataset.click; } }, true);
  // Pressing a button must not remove the selection
  for (const el of [pop, dock]) el.addEventListener('mousedown', e => e.preventDefault());
  pop.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.dataset.mark) return addMark(b.dataset.mark);
    const ks = b.dataset.unmark.split(',').map(Number), x = read(); x.h = x.h.filter((_, k) => !ks.includes(k)); getSelection().removeAllRanges(); pop.hidden = true; write(x);
  });

  // ---------- Pen ----------
  const BLOCK = 'h1,h2,h3,p,li,tr,pre,figure,summary', sign = e => e.tagName + '|' + e.textContent.replace(/\s+/g, ' ').trim().slice(0, 70);
  const blocks = () => [...main.querySelectorAll(BLOCK)], seen = e => e.getClientRects().length > 0;
  function anchor(x, y) { // the smallest block that is nearest to the middle of the drawing
    let best = null, far = 1e9, size = 1e12;
    for (const e of blocks()) { if (!seen(e)) continue; const r = e.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)), s = r.width * r.height; if (d < far - .5 || Math.abs(d - far) <= .5 && s < size) { best = e; far = d; size = s; } }
    return best;
  }
  const path = p => { let d = `M${p[0]} ${p[1]}`; if (p.length < 4) return d + 'h.1'; for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`; return d + `L${p[p.length - 2]} ${p[p.length - 1]}`; };
  const line = (cls, w) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('class', 'k-' + cls); e.setAttribute('stroke-width', w); svg.append(e); return e; };
  function paintPen(list) {
    svg.replaceChildren(); drawn = []; const top = main.offsetTop, o = { x: scrollX, y: scrollY }; svg.style.height = (off() ? 0 : top + main.offsetHeight) + 'px'; if (!list.length) return;
    const all = new Map(); for (const e of blocks()) { const s = sign(e); (all.get(s) || all.set(s, []).get(s)).push(e); }
    list.forEach((m, k) => {
      const same = all.get(m.a) || [], e = same[m.n] || same[0]; if (!e || !seen(e)) return;
      const r = e.getBoundingClientRect(), z = e.tagName === 'FIGURE' && m.w0 ? r.width / m.w0 : 1, p = m.p.map((v, i) => Math.round((v * z + (i % 2 ? r.top + o.y : r.left + o.x)) * 10) / 10);
      const el = line(m.c, m.w); el.setAttribute('d', path(p)); drawn.push({ k, p, el });
    });
  }
  const keepUndo = d => { undo.push(JSON.stringify(d)); if (undo.length > 40) undo.shift(); };
  let cur = null, touch = new Map(), gone = null;
  const xy = e => [Math.round(e.clientX + scrollX), Math.round(e.clientY + scrollY)];
  const rubAt = ([x, y]) => { for (const q of drawn) { if (gone.has(q.k)) continue; for (let i = 0; i < q.p.length; i += 2) { const j = Math.min(i + 2, q.p.length - 2), ax = q.p[i], ay = q.p[i + 1], dx = q.p[j] - ax, dy = q.p[j + 1] - ay, u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(ax + u * dx - x, ay + u * dy - y) < 11) { gone.add(q.k); q.el.remove(); break; } } } };
  const stop = () => { if (cur) cur.el.remove(); cur = null; if (gone && gone.size) show(); gone = null; };
  svg.addEventListener('pointerdown', e => {
    if (!pen || e.button) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); if (e.pointerType === 'touch') touch.set(e.pointerId, e.clientY);
    if (touch.size > 1) return stop(); // two fingers move the page
    if (rub) { gone = new Set(); rubAt(xy(e)); } else { cur = { p: xy(e), el: line(color, thick ? 7 : 3) }; cur.el.setAttribute('d', path(cur.p)); }
  });
  svg.addEventListener('pointermove', e => {
    if (touch.size > 1) { if (!touch.has(e.pointerId)) return; scrollBy({ top: (touch.get(e.pointerId) - e.clientY) / touch.size, behavior: 'instant' }); touch.set(e.pointerId, e.clientY); return; }
    if (gone) return rubAt(xy(e)); if (!cur) return;
    for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = xy(v), n = cur.p.length; if (Math.hypot(x - cur.p[n - 2], y - cur.p[n - 1]) >= 2) cur.p.push(x, y); }
    cur.el.setAttribute('d', path(cur.p));
  });
  svg.addEventListener('pointerup', e => {
    const many = touch.size > 1; touch.delete(e.pointerId); if (many) return;
    if (gone) { const g = gone; gone = null; if (g.size) { const x = read(); keepUndo(x.d); x.d = x.d.filter((_, k) => !g.has(k)); write(x); } return; }
    if (!cur) return; const { p } = cur; cur = null; const xs = p.filter((_, i) => i % 2 === 0), ys = p.filter((_, i) => i % 2), mid = a => (Math.min(...a) + Math.max(...a)) / 2, el = anchor(mid(xs) - scrollX, mid(ys) - scrollY); if (!el) return show();
    const r = el.getBoundingClientRect(), a = sign(el), x = read(); keepUndo(x.d);
    x.d.push({ a, n: blocks().filter(q => sign(q) === a).indexOf(el), w0: Math.round(r.width), c: color, w: thick ? 7 : 3, p: p.map((v, i) => Math.round(v - (i % 2 ? r.top + scrollY : r.left + scrollX))) }); write(x);
  });
  svg.addEventListener('pointercancel', e => { touch.delete(e.pointerId); stop(); });

  dock.addEventListener('click', e => {
    const b = e.target.closest('[data-ink]'); if (!b) return; const a = b.dataset.ink;
    if (a === 'high') { if (!can) return tell('Your browser is too old for highlights. Update it.'); return picked() ? addMark('y') : tell('First select some words. Then press a colour.'); }
    if (a === 'pen') { pen = !pen; rub = false; pop.hidden = true; if (pen) { getSelection().removeAllRanges(); if (matchMedia('(pointer:coarse)').matches) tell('On a phone, use two fingers to move the page.'); } else { stop(); touch.clear(); } }
    else if (a === 'thick') thick = !thick; else if (a === 'rub') rub = !rub;
    else if (a === 'undo') { if (undo.length) { const x = read(); x.d = JSON.parse(undo.pop()); write(x); } }
    else if (a === 'clear') { const x = read(); if (x.d.length) { keepUndo(x.d); x.d = []; write(x); } }
    else { color = a.slice(2); rub = false; }
    bar(); dock.querySelector(`[data-ink="${a}"]`)?.focus({ preventScroll: true });
  });
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; pop.hidden = true; if (pen) { pen = false; stop(); touch.clear(); bar(); } });

  // ---------- Keep the marks in place ----------
  function show() { if (cur || gone) return; const x = off() ? { h: [], d: [] } : read(); paintWords(x.h); paintPen(x.d); }
  let due = 0; const soon = () => { cancelAnimationFrame(due); due = requestAnimationFrame(() => { if (page() !== last) { last = page(); undo = []; pop.hidden = true; } const w = T('Highlight and draw') + off(); if (w !== words) { words = w; bar(); } show(); }); };
  new MutationObserver(soon).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'hidden', 'class'] });
  new ResizeObserver(soon).observe(main); addEventListener('hashchange', soon); addEventListener('resize', soon); document.fonts?.ready.then(soon);
  addEventListener('scroll', e => { if (e.target !== document) soon(); else if (!pop.hidden) { pop.hidden = true; delete pop.dataset.click; } }, { capture: true, passive: true });
  addEventListener('storage', e => { if (e.key === key()) soon(); });
  bar(); soon();
})();
