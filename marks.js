// Highlighter and pen. Marks are saved in this browser, one list for each page. account.js also saves them online.
// A highlight remembers its words, and a drawing remembers the words it was drawn on, so both stay in place on every screen size.
(function () {
  const main = document.getElementById('main'), T = s => APP.T(s), NS = 'http://www.w3.org/2000/svg';
  UR.add({
    'Pointer': 'Pointer', 'Hand': 'Haath', 'Highlight': 'Highlight', 'Pen': 'Pen', 'Eraser': 'Eraser', 'Undo': 'Undo', 'Clear': 'Saaf', 'Remove highlight': 'Highlight hatao',
    'Pointer: read and click': 'Pointer: parho aur click karo', 'Hand: drag the page': 'Haath: page ko khinch kar hilao', 'Highlight: drag over words': 'Highlight: alfaaz par drag karo', 'Pen: draw': 'Pen: draw karo', 'Eraser: rub out a drawing or a highlight': 'Eraser: drawing ya highlight mitao', 'Undo the last mark': 'Aakhri nishaan wapas lo', 'Delete all marks on this page': 'Is page ke saare nishaan hatao',
    'Red pen': 'Laal pen', 'Blue pen': 'Neela pen', 'Black pen': 'Kaala pen', 'Yellow': 'Peela', 'Green': 'Hara', 'Pink': 'Gulabi', 'Thick line': 'Moti line', 'Highlight and draw': 'Highlight aur drawing',
    'Your browser is too old for highlights. Update it.': 'Browser highlight ke liye bohat purana hai. Usay update karo.',
    'This mark was not saved. The storage of this browser is full or blocked.': 'Yeh nishaan save nahi hua. Browser ki storage bhari hui ya band hai.',
    'On a phone, use two fingers to move the page.': 'Phone par page hilane ke liye do ungliyan use karo.'
  });
  const COLORS = [['y', 'Yellow'], ['g', 'Green'], ['p', 'Pink']], PENS = [['red', 'Red pen'], ['blue', 'Blue pen'], ['ink', 'Black pen']];
  const TOOLS = [
    ['point', 'Pointer', 'Pointer: read and click', '<path d="M5 3l14 8-6 2-3 6z"/>'],
    ['hand', 'Hand', 'Hand: drag the page', '<path d="M8 13V5.5a1.5 1.5 0 013 0V11V4.5a1.5 1.5 0 013 0V11V6a1.5 1.5 0 013 0v8c0 4-2 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 012.5-1.5z"/>'],
    ['high', 'Highlight', 'Highlight: drag over words', '<path d="M9 13l7-9 5 4-7 9zM9 13l-3 5 8-1M3 21h18"/>'],
    ['pen', 'Pen', 'Pen: draw', '<path d="M4 20l1-5L16 4l4 4L9 19z"/>'],
    ['rub', 'Eraser', 'Eraser: rub out a drawing or a highlight', '<path d="M4 15l9-9 7 7-7 7H8zM9 10l7 7M8 20h12"/>']];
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
  let tool = 'point', color = 'red', shade = 'y', thick = false, undo = [], last = page(), words = '', tipTimer = 0, ranges = [], drawn = [];
  const onInk = () => tool === 'pen' || tool === 'rub', I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const tell = s => { tip.textContent = T(s); tip.hidden = false; clearTimeout(tipTimer); tipTimer = setTimeout(() => { tip.hidden = true; }, 5000); };
  function bar() {
    dock.setAttribute('aria-label', T('Highlight and draw')); dock.hidden = off(); document.body.dataset.tool = off() ? 'point' : tool;
    const b = (act, label, inner, on) => `<button type="button" data-ink="${act}" title="${T(label)}" aria-label="${T(label)}" ${on === undefined ? '' : `aria-pressed="${on}"`}>${inner}</button>`;
    const more = tool === 'pen' ? PENS.map(([k, l]) => b('c-' + k, l, `<i class="dot ${k}"></i>`, color === k)).join('') + b('thick', 'Thick line', '<i class="fat"></i>', thick) : tool === 'high' ? COLORS.map(([k, l]) => b('s-' + k, l, `<i class="dot ${k}"></i>`, shade === k)).join('') : '';
    dock.innerHTML = (more ? `<div class="more-ink">${more}</div>` : '') + `<div class="tools-ink">${TOOLS.map(([k, n, l, p]) => b('t-' + k, l, I(p) + `<span>${T(n)}</span>`, tool === k)).join('')}${b('undo', 'Undo the last mark', I('<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10H8"/>') + `<span>${T('Undo')}</span>`)}${b('clear', 'Delete all marks on this page', I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>') + `<span>${T('Clear')}</span>`)}</div>`;
  }
  function pick(k) {
    if (k === 'high' && !can) return tell('Your browser is too old for highlights. Update it.');
    stop(); touch.clear(); tool = k; pop.hidden = true; getSelection().removeAllRanges();
    if (matchMedia('(pointer:coarse)').matches && (onInk() || k === 'high')) tell('On a phone, use two fingers to move the page.');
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
      const r = document.createRange(); r.setStart(...spot(f, at)); r.setEnd(...spot(f, at + m.q.length, true)); ranges.push({ r, k, c: m.c, a: at, z: at + m.q.length });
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
  const hits = (a, z) => ranges.filter(x => x.a < z && x.z > a);
  const mark = (f, a, z, c) => { while (a < z && /\s/.test(f.s[a])) a++; while (z > a && /\s/.test(f.s[z - 1])) z--; if (a >= z) return null; const b = f.s.slice(Math.max(0, a - 24), a), q = f.s.slice(a, z); return { q, b, n: places(f.s, b + q).indexOf(a - b.length), c }; };
  // Puts colour c on the words from a to z. Older highlights lose only the words that are covered. c = '' removes the colour there.
  function colour(p, c) {
    const x = read(), over = hits(p.a, p.z), bits = []; let { a, z } = p; keepUndo(x);
    for (const o of over) {
      if (c && o.c === c) { a = Math.min(a, o.a); z = Math.max(z, o.z); continue; }
      bits.push(o);
    }
    const rest = bits.flatMap(o => [o.a < a ? mark(p.f, o.a, a, o.c) : null, o.z > z ? mark(p.f, z, o.z, o.c) : null]);
    const ks = new Set(over.map(o => o.k)); x.h = x.h.filter((_, k) => !ks.has(k)).concat(rest, c ? mark(p.f, a, z, c) : null).filter(Boolean);
    getSelection().removeAllRanges(); pop.hidden = true; write(x);
  }
  function openPop(rect, ks, colours = true) {
    pop.innerHTML = (colours ? COLORS.map(([c, l]) => `<button type="button" data-mark="${c}" title="${T(l)}" aria-label="${T('Highlight')}: ${T(l)}"><i class="dot ${c}"></i></button>`).join('') : '') + (ks.length ? `<button type="button" data-unmark="${colours ? '' : ks.join()}">${T('Remove highlight')}</button>` : '');
    pop.hidden = false; const w = pop.offsetWidth, h = pop.offsetHeight, low = rect.bottom + 12;
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, rect.left)) + 'px'; pop.style.top = Math.max(8, low + h > innerHeight - 80 ? Math.max(rect.top - h - 12, 8) : low) + 'px';
  }
  function onSelect() {
    if (tool !== 'point' || off() || !can) return; const p = picked(); if (!p) { if (!pop.dataset.click) pop.hidden = true; return; }
    delete pop.dataset.click; const rs = p.r.getClientRects(), rect = rs[rs.length - 1] || p.r.getBoundingClientRect(); openPop(rect, hits(p.a, p.z));
  }
  let wait = 0; document.addEventListener('selectionchange', () => { clearTimeout(wait); wait = setTimeout(onSelect, 250); });
  main.addEventListener('click', e => {
    if (tool !== 'point' && tool !== 'high' || !ranges.length || e.target.closest('a,button,summary,input,select,textarea,label') || !getSelection().isCollapsed) return;
    const hit = ranges.filter(x => [...x.r.getClientRects()].some(q => e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom)); if (!hit.length) return;
    pop.dataset.click = 1; openPop({ left: e.clientX - 20, top: e.clientY - 12, bottom: e.clientY + 12 }, hit.map(x => x.k), false);
  });
  document.addEventListener('pointerdown', e => { if (!pop.contains(e.target)) { pop.hidden = true; delete pop.dataset.click; } }, true);
  // Pressing a button must not remove the selection
  for (const el of [pop, dock]) el.addEventListener('mousedown', e => e.preventDefault());
  pop.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mark || !b.dataset.unmark) { const p = picked(); if (p) colour(p, b.dataset.mark || ''); return; }
    const ks = b.dataset.unmark.split(',').map(Number), x = read(); keepUndo(x); x.h = x.h.filter((_, k) => !ks.includes(k)); pop.hidden = true; write(x);
  });

  // The highlighter colours the words as soon as you let go. A mouse selects by itself. For a finger we select the words here.
  addEventListener('mouseup', e => { if (tool !== 'high' || e.button || off()) return; setTimeout(() => { const p = picked(); if (p) colour(p, shade); }, 0); });
  const caret = (x, y) => { if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(x, y); return c && [c.offsetNode, c.offset]; } const r = document.caretRangeFromPoint?.(x, y); return r && [r.startContainer, r.startOffset]; };
  let from = null, two = 0, moved = false;
  main.addEventListener('touchstart', e => { if (tool !== 'high') return; if (e.touches.length > 1) { e.preventDefault(); from = null; getSelection().removeAllRanges(); two = e.touches[0].clientY; return; } const t = e.touches[0]; moved = false; two = 0; from = caret(t.clientX, t.clientY); }, { passive: false });
  main.addEventListener('touchmove', e => {
    if (tool !== 'high') return; e.preventDefault(); const t = e.touches[0]; if (e.touches.length > 1 || two) { scrollBy({ top: two - t.clientY, behavior: 'instant' }); two = t.clientY; return; }
    const to = from && caret(t.clientX, t.clientY); if (to && main.contains(to[0])) { moved = true; getSelection().setBaseAndExtent(...from, ...to); }
  }, { passive: false });
  main.addEventListener('touchend', e => { if (tool !== 'high' || !from) return; from = null; if (!moved) return; e.preventDefault(); const p = picked(); if (p) colour(p, shade); }, { passive: false });
  main.addEventListener('contextmenu', e => { if (tool === 'high' && from) e.preventDefault(); });

  // ---------- Hand ----------
  let grab = null, slid = false;
  main.addEventListener('pointerdown', e => { if (tool !== 'hand' || e.button || e.pointerType === 'touch') return; grab = [e.clientX, e.clientY]; slid = false; });
  addEventListener('pointermove', e => { if (!grab) return; const dy = grab[1] - e.clientY; if (!slid && Math.hypot(dy, grab[0] - e.clientX) < 4) return; slid = true; document.body.classList.add('grabbing'); scrollBy({ top: dy, behavior: 'instant' }); grab = [e.clientX, e.clientY]; });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { grab = null; document.body.classList.remove('grabbing'); });
  main.addEventListener('click', e => { if (tool === 'hand' && slid) { slid = false; e.preventDefault(); e.stopPropagation(); } }, true);
  main.addEventListener('dragstart', e => { if (tool === 'hand' || tool === 'high') e.preventDefault(); });

  // ---------- Pen ----------
  const BLOCK = 'h1,h2,h3,p,li,tr,td,th,pre,figure,figure svg,.ab,summary', sign = e => e.tagName + '|' + e.textContent.replace(/\s+/g, ' ').trim().slice(0, 70);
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
    const cache = new Map(), wordsIn = e => cache.get(e) || cache.set(e, wordsOf(e)).get(e); let better = false;
    list.forEach((m, k) => {
      const same = all.get(m.a) || [], e = same[m.n] || same[0]; if (!e || !seen(e)) return;
      const r = e.getBoundingClientRect();
      if (!m.t && m.w0 && Math.abs(r.width - m.w0) < 1 && document.fonts?.status === 'loaded') { m.h0 = Math.round(r.height); m.t = under(m.p, wordsIn(e)); better = true; } // an older drawing
      for (const q of fit(m, e, r, wordsIn(e))) {
        const p = q.map((v, i) => Math.round((v + (i % 2 ? r.top + o.y : r.left + o.x)) * 10) / 10), el = line(m.c, m.w); el.setAttribute('d', path(p)); drawn.push({ k, p, el });
      }
    });
    if (better) { const x = read(); if (x.d.length === list.length) { x.d = list; write(x); } }
  }

  // Every word of a block with its place inside the block
  function wordsOf(e) {
    const b = e.getBoundingClientRect(), w = document.createTreeWalker(e, 4), out = [], g = document.createRange();
    while (w.nextNode() && out.length < 1500) for (const m of w.currentNode.data.matchAll(/\S+/g)) { g.setStart(w.currentNode, m.index); g.setEnd(w.currentNode, m.index + m[0].length); const q = g.getClientRects()[0]; out.push(q ? { l: q.left - b.left, r: q.right - b.left, t: q.top - b.top, b: q.bottom - b.top } : null); }
    return out;
  }
  const edges = p => { const x = p.filter((_, i) => i % 2 === 0), y = p.filter((_, i) => i % 2); return { l: Math.min(...x), r: Math.max(...x), t: Math.min(...y), b: Math.max(...y) }; };
  const flatLine = q => q.b - q.t <= 14 && q.r - q.l > 30;
  // Which words does the drawing touch? i = the word nearest to its middle, s to e = all words of that line below the pen
  function under(p, ws) {
    const q = edges(p), x = (q.l + q.r) / 2, y = (q.t + q.b) / 2, low = flatLine(q) ? 8 : 0; let i = -1, far = 1e9;
    ws.forEach((w, k) => { if (!w) return; const d = Math.hypot(Math.max(w.l - x, 0, x - w.r), 2 * Math.max(w.t - y + low, 0, y - low - w.b)); if (d < far) { far = d; i = k; } });
    if (i < 0) return { i };
    const c = ws[i], on = ws.map((w, k) => w && Math.abs(w.t - c.t) < 6 && (w.l + w.r) / 2 > q.l - 3 && (w.l + w.r) / 2 < q.r + 3 ? k : -1).filter(k => k >= 0), s = on.length ? on[0] : i, e = on.length ? on[on.length - 1] : i, n = Math.round;
    return { i, x: n((c.l + c.r) / 2), y: n((c.t + c.b) / 2), s, e, sl: n(ws[s].l), sr: n(ws[e].r), sb: n(c.b) };
  }
  // The drawing for the screen of today. Gives one or more lines, measured from the corner of the block.
  function fit(m, e, r, ws) {
    const p = m.p, t = m.t, q = edges(p), map = (fx, fy) => [p.map((v, i) => i % 2 ? fy(v) : fx(v))];
    if (!t || !m.h0) return [p];
    const kx = r.width / m.w0, ky = r.height / m.h0;
    if (e.tagName === 'svg') return map(v => v * kx, v => v * ky);
    // Around a whole box: follow the box. The space outside of it stays the same.
    if (q.r - q.l > .75 * m.w0 && q.b - q.t > .6 * m.h0) { const f = (v, a, b) => v < 0 ? v : v > a ? b + v - a : v * b / a; return map(v => f(v, m.w0, r.width), v => f(v, m.h0, r.height)); }
    const c = ws[t.i], a = ws[t.s], z = ws[t.e]; if (!c || !a || !z) return [p];
    const oneLine = Math.abs(a.t - z.t) < 6, inside = v => { const b = edges(v), lo = 4 - r.left, hi = document.documentElement.clientWidth - 4 - r.left, k = Math.min(1, (hi - lo) / (b.r - b.l || 1)), w = (b.r - b.l) * k, l = Math.max(lo, Math.min(hi - w, b.l + (b.r - b.l - w) / 2)); return v.map((n, i) => i % 2 ? n : l + (n - b.l) * k); };
    if (oneLine) { const k = (z.r - a.l) / (t.sr - t.sl || 1), dy = (c.t + c.b) / 2 - t.y; return map(v => a.l + (v - t.sl) * k, v => v + dy).map(inside); }
    // The words now need two or more lines: an underline gets one piece below each line, and a circle gets one circle for each line
    const n = p.length, closed = Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]) < .35 * (q.r - q.l) && q.b - q.t > 14;
    if (flatLine(q) || closed) {
      const rows = []; for (let k = t.s; k <= t.e; k++) { const w = ws[k]; if (!w) continue; const o = rows[rows.length - 1]; if (o && Math.abs(o.t - w.t) < 6) o.r = w.r; else rows.push({ ...w }); }
      if (closed) return rows.map(o => { const f = v => v < t.sl ? o.l + v - t.sl : v > t.sr ? o.r + v - t.sr : o.l + (v - t.sl) * (o.r - o.l) / (t.sr - t.sl || 1), dy = (o.t + o.b) / 2 - t.y; return inside(p.map((v, i) => i % 2 ? v + dy : f(v))); });
      return rows.map(o => { const y = o.b + (q.t + q.b) / 2 - t.sb; return [o.l, y, (o.l + o.r) / 2, y, o.r, y]; });
    }
    const dx = (c.l + c.r) / 2 - t.x, dy = (c.t + c.b) / 2 - t.y; return map(v => v + dx, v => v + dy).map(inside);
  }
  const keepUndo = x => { undo.push(JSON.stringify(x)); if (undo.length > 40) undo.shift(); };
  let cur = null, touch = new Map(), gone = null;
  const xy = e => [Math.round(e.clientX + scrollX), Math.round(e.clientY + scrollY)];
  const rubAt = ([x, y]) => { for (const q of drawn) { if (gone.has(q.k)) continue; for (let i = 0; i < q.p.length; i += 2) { const j = Math.min(i + 2, q.p.length - 2), ax = q.p[i], ay = q.p[i + 1], dx = q.p[j] - ax, dy = q.p[j + 1] - ay, u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(ax + u * dx - x, ay + u * dy - y) < 11) { gone.add(q.k); q.el.remove(); break; } } } };
  let goneH = null;
  const rubWords = e => { for (const q of ranges) if (!goneH.has(q.k) && [...q.r.getClientRects()].some(b => e.clientX >= b.left - 2 && e.clientX <= b.right + 2 && e.clientY >= b.top - 2 && e.clientY <= b.bottom + 2)) { goneH.add(q.k); CSS.highlights.get('ink-' + q.c).delete(q.r); } };
  const stop = () => { if (cur) cur.el.remove(); cur = null; const had = gone && gone.size + goneH.size; gone = goneH = null; if (had) show(); };
  svg.addEventListener('pointerdown', e => {
    if (!onInk() || e.button) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); if (e.pointerType === 'touch') touch.set(e.pointerId, e.clientY);
    if (touch.size > 1) return stop(); // two fingers move the page
    if (tool === 'rub') { gone = new Set(); goneH = new Set(); rubAt(xy(e)); rubWords(e); } else { cur = { p: xy(e), el: line(color, thick ? 7 : 3) }; cur.el.setAttribute('d', path(cur.p)); }
  });
  svg.addEventListener('pointermove', e => {
    if (touch.size > 1) { if (!touch.has(e.pointerId)) return; scrollBy({ top: (touch.get(e.pointerId) - e.clientY) / touch.size, behavior: 'instant' }); touch.set(e.pointerId, e.clientY); return; }
    if (gone) { rubAt(xy(e)); return rubWords(e); } if (!cur) return;
    for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = xy(v), n = cur.p.length; if (Math.hypot(x - cur.p[n - 2], y - cur.p[n - 1]) >= 2) cur.p.push(x, y); }
    cur.el.setAttribute('d', path(cur.p));
  });
  svg.addEventListener('pointerup', e => {
    const many = touch.size > 1; touch.delete(e.pointerId); if (many) return;
    if (gone) { const g = gone, w = goneH; gone = goneH = null; if (g.size || w.size) { const x = read(); keepUndo(x); x.d = x.d.filter((_, k) => !g.has(k)); x.h = x.h.filter((_, k) => !w.has(k)); write(x); } return; }
    if (!cur) return; const { p } = cur; cur = null; const xs = p.filter((_, i) => i % 2 === 0), ys = p.filter((_, i) => i % 2), mid = a => (Math.min(...a) + Math.max(...a)) / 2, el = anchor(mid(xs) - scrollX, mid(ys) - scrollY); if (!el) return show();
    const r = el.getBoundingClientRect(), a = sign(el), x = read(); keepUndo(x);
    const rel = p.map((v, i) => Math.round(v - (i % 2 ? r.top + scrollY : r.left + scrollX)));
    x.d.push({ a, n: blocks().filter(q => sign(q) === a).indexOf(el), w0: Math.round(r.width), h0: Math.round(r.height), t: under(rel, wordsOf(el)), c: color, w: thick ? 7 : 3, p: rel }); write(x);
  });
  svg.addEventListener('pointercancel', e => { touch.delete(e.pointerId); stop(); });

  dock.addEventListener('click', e => {
    const b = e.target.closest('[data-ink]'); if (!b) return; const a = b.dataset.ink;
    if (a.startsWith('t-')) pick(a.slice(2)); else if (a.startsWith('c-')) color = a.slice(2); else if (a.startsWith('s-')) shade = a.slice(2);
    else if (a === 'thick') thick = !thick; else if (a === 'undo') back(); else if (a === 'clear') { const x = read(); if (x.d.length || x.h.length) { keepUndo(x); write({ h: [], d: [] }); } }
    bar(); dock.querySelector(`[data-ink="${a}"]`)?.focus({ preventScroll: true });
  });
  const back = () => { if (undo.length) write(JSON.parse(undo.pop())); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { pop.hidden = true; if (tool !== 'point') { pick('point'); bar(); } }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && undo.length && !e.target.closest('input,textarea')) { e.preventDefault(); back(); }
  });

  // ---------- Keep the marks in place ----------
  function show() { if (cur || gone) return; const x = off() ? { h: [], d: [] } : read(); for (const [f, l] of [[paintPen, x.d], [paintWords, x.h]]) try { f(l); } catch (e) { console.warn('Marks:', e); } }
  let due = 0; const soon = () => { cancelAnimationFrame(due); due = requestAnimationFrame(() => { if (page() !== last) { last = page(); undo = []; pop.hidden = true; } const w = T('Highlight and draw') + off(); if (w !== words) { words = w; bar(); } show(); }); };
  new MutationObserver(soon).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'hidden', 'class'] });
  new ResizeObserver(soon).observe(main); addEventListener('hashchange', soon); addEventListener('resize', soon); document.fonts?.ready.then(soon);
  addEventListener('scroll', e => { if (e.target !== document) soon(); else if (!pop.hidden) { pop.hidden = true; delete pop.dataset.click; } }, { capture: true, passive: true });
  addEventListener('storage', e => { if (e.key === key()) soon(); });
  bar(); soon();
})();
