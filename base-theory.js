// Theory lessons in the clear style: first the words, then numbered steps with full sentences, then the mistakes.
// redo(topic, words, steps, more)
//   words: [[word, meaning]]
//   steps: [[old heading, new heading, sentences before the old part, html after it, sums and programs]]. '' = the part before the first heading, null = a new part. An empty new heading = show the old part without a step.
//          The sums, programs and calculators (their ids, calculators as 'tool:id') move from their old place to the end of this step. A sixth list moves proofs in the same way.
//   more:  { swap: { 'old text': 'new text' }, drop: [old headings], ask: [exam questions to add], quiz: [questions to add], title, say, facts, key,
//            noWords: 1 = take out the first old word list }
(function () {
  const { b, h2, ps, figs } = K, esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  K.wordList = w => `<h2>${b('Words you need¦Zaroori lafz')}</h2><dl class="words">${w.map(([t, d]) => `<div><dt>${b(t)}</dt><dd>${b(d)}</dd></div>`).join('')}</dl>`;
  K.redo = (id, words, steps, o = {}) => {
    const i = id.indexOf('-'), t = PREP.subjects.find(s => s.id === id.slice(0, i)).topics.find(t => t.id === id.slice(i + 1)); if (!t) throw new Error('No topic ' + id);
    let h = t.html, first = '', trap = '';
    h = h.replace(/<section class="start">[\s\S]*?<\/section>/, x => { first = x; return ''; }).replace(/<div class="trap">[\s\S]*?<\/ul><\/div>/g, x => { trap += x; return ''; });
    if (o.noWords) h = h.replace(/<dl class="words">[\s\S]*?<\/dl>/, '');
    for (const [a, z] of Object.entries(o.swap || {})) {
      const re = new RegExp('(>\\s*)' + esc(a) + '(\\s*<)', 'g'); if (!re.test(first + h + trap)) throw new Error(id + ': not found: ' + a);
      const n = b(z); [first, h, trap] = [first, h, trap].map(x => x.replace(re, (_, p, q) => p + n + q));
    }
    const walk = w => w.startsWith('tool:') ? `<div class="tool" data-tool="${w.slice(5)}"></div>` : `<div class="walk" data-walk="${w}"></div>`;
    for (const w of steps.flatMap(x => x[4] || [])) { if (!h.includes(walk(w))) throw new Error(id + ': no sum or program ' + w); h = h.replace(walk(w), ''); }
    const proofs = {}; for (const x of steps.flatMap(x => x[5] || [])) { const m = h.match(new RegExp('<section class="proof"><h3>' + esc(x) + '</h3>[\\s\\S]*?</section>')); if (!m) throw new Error(id + ': no proof ' + x); proofs[x] = m[0]; h = h.replace(m[0], () => ''); }
    const old = new Map([['', '']]); h.split(/(?=<h2>)/).forEach(x => { const m = x.match(/^<h2>([\s\S]*?)<\/h2>/); old.set(m ? m[1] : '', m ? x.slice(m[0].length) : x); });
    for (const d of o.drop || []) { if (!old.has(d)) throw new Error(id + ': nothing to drop: ' + d); if (/data-(walk|tool)=/.test(old.get(d))) throw new Error(id + ': a tool would be lost: ' + d); }
    let no = 0; const used = new Set(o.drop || []); if (!old.get('').trim()) used.add('');
    const body = steps.map(([k, name, say = [], after = '', w = [], pr = []]) => {
      let part = ''; if (k !== null) { if (!old.has(k)) throw new Error(id + ': no part: ' + k); part = old.get(k); used.add(k); }
      if (!name) return part; no++; const up = x => x[0].toUpperCase() + x.slice(1), [e, u = e] = name.split('¦').map(up); return h2(`Step ${no}: ${e}¦Step ${no}: ${u}`) + ps(say) + part + pr.map(x => proofs[x]).join('') + after + w.map(walk).join('');
    }).join('');
    for (const k of old.keys()) if (!used.has(k)) throw new Error(id + ': part left out: ' + (k || '(before the first heading)'));
    t.html = first + K.wordList(words) + body + trap;
    for (const k of ['title', 'say']) if (o[k]) t[k] = b(o[k]);
    if (o.ask) t.exam = [...(t.exam || []), ...o.ask.map(([q, m, a]) => ({ q: b(q), m, a: a.html || ps(a) }))];
    if (o.quiz) t.quiz = [...(t.quiz || []), ...o.quiz.map(([q, c, w, right = 0]) => ({ q: b(q), o: c.map(b), a: right, w: b(w) }))];
    const x = PREP.extra[id]; if (o.facts) x.plain = o.facts.map(b); if (o.key) x.key = b(o.key);
  };
})();
