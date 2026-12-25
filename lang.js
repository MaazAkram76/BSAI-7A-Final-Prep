// Roman Urdu: swaps each piece of English text for its translation. ur-*.js files fill the two lists.
(function () {
  const exact = Object.create(null), pattern = Object.create(null);
  const INLINE = 'b|i|em|strong|code|sup|sub|a|span|mark|small|u';
  // Pictures and code blocks stay as they are. Every tag that is not inline ends a piece of text.
  const CUT = new RegExp(`(<svg[\\s\\S]*?</svg>|<pre[\\s\\S]*?</pre>|<(?!/?(?:${INLINE})\\b)[a-zA-Z/][^>]*>)`, 'g');
  // Numbers and typed code change, so patterns hold # in their place. "1 + 4 + 8" counts as one place.
  const N1 = '\\d+(?:[.,]\\d+)*(?: × 10<sup>\\d+</sup>| × 10\\^\\d+)?', NUM = new RegExp(`&#\\d+;|<code>[\\s\\S]*?</code>|-?${N1}(?: \\+ ${N1})*`, 'g');
  const mask = s => { const n = [], k = s.replace(NUM, x => { if (x[0] === '&') return x; n.push(x); return '#'; }); return [k, n]; };
  function piece(s) {
    const t = s.trim(); if (!t) return s;
    let u = exact[t];
    if (u === undefined) {
      const [k, n] = mask(t), p = pattern[k];
      if (p !== undefined) { let i = 0; u = p.replace(/#(\d?)/g, (_, d) => n[d ? d - 1 : i++] ?? ''); }
    }
    return u === undefined ? s : s.replace(t, () => u);
  }
  const attr = t => t.replace(/ data-l="([^"]*)"/, (_, v) => ` data-l="${piece(v).replace(/<[^>]+>/g, '')}"`);
  const tr = h => String(h).split(CUT).map((x, i) => i % 2 ? attr(x) : piece(x)).join('');
  window.UR = { tr, mask, CUT, exact, pattern, add: (a, b) => { Object.assign(exact, a); Object.assign(pattern, b || {}); } };
})();
