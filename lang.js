// Roman Urdu: swaps each piece of English text for its translation. ur-*.js files fill the two lists.
(function () {
  const exact = Object.create(null), pattern = Object.create(null);
  const INLINE = 'b|i|em|strong|code|sup|sub|a|span|mark|small|u';
  // Pictures and code blocks stay as they are. Every tag that is not inline ends a piece of text.
  const CUT = new RegExp(`(<svg[\\s\\S]*?</svg>|<pre[\\s\\S]*?</pre>|<(?!/?(?:${INLINE})\\b)[a-zA-Z/][^>]*>)`, 'g');
  // Numbers and typed code change, so patterns hold # in their place. "1 + 4 + 8" counts as one place.
  const N1 = '\\d+(?:[.,]\\d+)*(?: × 10<sup>\\d+</sup>| × 10\\^\\d+)?', NUM = new RegExp(`&#\\d+;|<code>[\\s\\S]*?</code>|-?${N1}(?: \\+ ${N1})*`, 'g');
  const mask = s => { const n = [], k = s.replace(NUM, x => { if (x[0] === '&') return x; n.push(x); return '#'; }); return [k, n]; };
  // A sentence that stands inside small tags, or after a number such as "1. ", is looked up by itself
  const inner = t => {
    const one = x => { const m = x.match(/^(\s*(?:\d+\. )?)([\s\S]*?)(\s*)$/), u = exact[m[2]]; return u === undefined ? x : m[1] + u + m[3]; };
    return t.split(/(<code>[\s\S]*?<\/code>|<[^>]+>)/).map((x, i) => i % 2 || !x.trim() ? x : one(x)).join('');
  };
  function piece(s) {
    const t = s.trim(); if (!t) return s;
    let u = exact[t] ?? exact[t.replace(/&lt;/g, '<').replace(/&gt;/g, '>')];
    if (u === undefined) {
      const [k, n] = mask(t), p = pattern[k];
      if (p !== undefined) { let i = 0; u = p.replace(/#(\d?)/g, (_, d) => n[d ? d - 1 : i++] ?? ''); }
    }
    return s.replace(t, () => u === undefined ? inner(t) : u);
  }
  const attr = t => t.replace(/ data-l="([^"]*)"/, (_, v) => ` data-l="${piece(v).replace(/<[^>]+>/g, '')}"`);
  // A picture with data-tr has room for the Urdu words
  const pic = x => x.startsWith('<svg data-tr') ? x.replace(/>([^<]+)<\/text>/g, (_, v) => `>${piece(v)}</text>`) : x;
  const tr = h => String(h).split(CUT).map((x, i) => i % 2 ? pic(attr(x)) : piece(x)).join('');
  window.UR = { tr, mask, CUT, exact, pattern, add: (a, b) => { Object.assign(exact, a); Object.assign(pattern, b || {}); } };
})();
