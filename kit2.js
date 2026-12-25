// Building blocks for the deep lessons. Text is written once as "English¦Roman Urdu".
(function () {
  const { esc } = K, walks = PREP.walks = {};
  const b = s => { const i = s.indexOf('¦'); if (i < 0) return s; const e = s.slice(0, i).trim(), u = s.slice(i + 1).trim().split('<br>'); e.split('<br>').forEach((x, k) => UR.add({ [x.trim()]: (u[k] ?? '').trim() || x.trim() })); return e; };
  const ps = a => [].concat(a).map(x => `<p>${b(x)}</p>`).join('');
  const h2 = s => `<h2>${b(s)}</h2>`, h3 = s => `<h3>${b(s)}</h3>`;
  const cap = c => c ? `<figcaption>${b(c)}</figcaption>` : '';
  const mood = s => { const m = { '!': 'bad', '+': 'ok', '*': 'hot' }[s[0]]; return m ? [m, s.slice(1).replace('¦' + s[0], '¦')] : ['', s]; };
  UR.add({ 'Understand it from zero': 'Zero se samjho', 'In one line': 'Ek line mein', 'What you see when it runs': 'Chalane par yeh nazar aata hai', 'Start again from the first box.': 'Phir pehle dabbe se dobara shuru.', 'Final answer': 'Aakhri jawab',
    'Explain every line': 'Har line samjhao', 'Fill the blanks': 'Khaali jagah bharo', 'Write from memory': 'Yaad se likho', 'Explain every step': 'Har step samjhao', 'Solve it yourself': 'Khud hal karo', 'Copy the code': 'Code copy karo', 'Copied': 'Copy ho gaya', 'Check my answers': 'Mere jawab check karo', 'Show the answers': 'Jawab dikhao', 'Show this line': 'Yeh line dikhao', 'Show this step': 'Yeh step dikhao',
    'Type the missing words. Capital and small letters matter.': 'Missing alfaaz likho. Bare aur chhote huroof ka farq parta hai.', 'Read what each part must do. Write the code on paper. Then look.': 'Parho ke har hissa kya karta hai. Code kaghaz par likho. Phir dekho.', 'Do each step on paper first. Then look.': 'Pehle har step kaghaz par karo. Phir dekho.', 'Why:': 'Kyun:', 'How do you want to study it?': 'Kaise parhna hai?', 'Question': 'Sawal', 'Missing word': 'Missing lafz', 'Lab exam practice': 'Lab exam ki tayyari', 'Theory topics': 'Theory ke topics' },
    { '# of # correct.': '#2 mein se #1 sahi.' });

  // The story part at the top of a lesson
  const start = (paras, line, extra = '') => `<section class="start"><h2>Understand it from zero</h2>${ps(paras)}${extra}${line ? `<p class="lab">In one line</p><p class="key">${b(line)}</p>` : ''}</section>`;
  // Diagrams made of boxes, so they fit a phone and can change language
  const flow = (items, c, loop) => `<figure class="d"><ol class="flow">${items.map(x => { const [m, t] = mood(x); return `<li class="${m}"><div>${b(t)}</div></li>`; }).join('')}</ol>${loop ? '<p class="loop">Start again from the first box.</p>' : ''}${cap(c)}</figure>`;
  const time = (items, c) => `<figure class="d"><ol class="tl">${items.map(([y, t]) => { const [m, x] = mood(t); return `<li class="${m}"><b>${b(y)}</b><div>${b(x)}</div></li>`; }).join('')}</ol>${cap(c)}</figure>`;
  const tree = (top, kids, c) => `<figure class="d"><div class="tree"><div class="top">${b(top)}</div><ul>${kids.map(k => { const [h, t] = [].concat(k), [m, x] = mood(h); return `<li class="${m}"><div class="th">${b(x)}</div>${t ? `<div>${b(t)}</div>` : ''}</li>`; }).join('')}</ul></div>${cap(c)}</figure>`;
  const bars = (items, c) => { const mx = Math.max(...items.map(x => x[1])); return `<figure class="d"><div class="bars">${items.map(([l, v, s]) => `<div class="bl">${b(l)}</div><div class="bt"><span style="width:${(100 * v / mx).toFixed(1)}%"></span></div><div class="bv">${s ? b(s) : v}</div>`).join('')}</div>${cap(c)}</figure>`; };
  const tb = (head, rows) => K.table(head.map(b), rows.map(r => r.map(x => b(String(x)))));
  const li = a => `<ul>${a.map(x => `<li>${b(x)}</li>`).join('')}</ul>`;

  const stp = rows => K.steps(rows.map(([t, x]) => { const e = b(t); if (t.includes('¦')) UR.add({ [`<b>${e}</b>`]: `<b>${t.split('¦')[1].trim()}</b>` }); return [e, b(x)]; }));

  // Walks. Code rows: [code, meaning]. Sum rows: [what to do, working, why]. ⟦ ⟧ marks a word to practise.
  const plain = s => s.replace(/[⟦⟧]/g, '');
  const code = (id, o) => { walks[id] = { ...o, kind: 'code', title: b(o.title), rows: o.rows.map(r => [r[0], b(r[1])]), out: o.out }; return `<div class="walk" data-walk="${id}"></div>`; };
  const sum = (id, o) => { walks[id] = { ...o, kind: 'sum', title: b(o.title), q: b(o.q), ans: o.ans ? b(o.ans) : '', rows: o.rows.map(r => [b(r[0]), b(r[1]), r[2] ? b(r[2]) : '']) }; return `<div class="walk" data-walk="${id}"></div>`; };
  const source = w => plain(w.rows.map(r => r[0]).join('\n'));
  const lines = (s, from, f) => s.split('\n').map((l, i) => `<i>${from + i}</i>${f(l)}`).join('\n');
  function walkHTML(w, mode) {
    const isCode = w.kind === 'code', modes = isCode ? [['explain', 'Explain every line'], ['fill', 'Fill the blanks'], ['memory', 'Write from memory']] : [['explain', 'Explain every step'], ['memory', 'Solve it yourself']];
    if (isCode && !/⟦/.test(w.rows.map(r => r[0]).join())) modes.splice(1, 1);
    let n = 1;
    const body = w.rows.map(r => {
      const at = n;
      if (isCode) {
        n += r[0].split('\n').length;
        const show = `<pre>${lines(plain(r[0]), at, esc)}</pre>`;
        if (mode === 'fill') return `<li><pre>${lines(r[0], at, l => l.split(/⟦|⟧/).map((x, i) => i % 2 ? `<input class="gap" data-a="${esc(x)}" style="width:${x.length + 3}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word">` : esc(x)).join(''))}</pre></li>`;
        if (mode === 'memory') return `<li><div class="ex">${r[1]}</div><button type="button" data-open>Show this line</button><div hidden>${show}</div></li>`;
        return `<li>${show}<div class="ex">${r[1]}</div></li>`;
      }
      const work = `<div class="calc">${r[1]}</div>${r[2] ? `<p class="lab">Why:</p><div class="ex">${r[2]}</div>` : ''}`;
      return `<li><h4>${r[0]}</h4>${mode === 'memory' ? `<button type="button" data-open>Show this step</button><div hidden>${work}</div>` : work}</li>`;
    }).join('');
    const tip = mode === 'fill' ? 'Type the missing words. Capital and small letters matter.' : mode === 'memory' ? (isCode ? 'Read what each part must do. Write the code on paper. Then look.' : 'Do each step on paper first. Then look.') : '';
    return `<h3>${w.title}</h3>${w.q ? `<p class="lab">Question</p><p>${w.q}</p>` : ''}<div class="modes" role="group" aria-label="How do you want to study it?">${modes.map(([k, l]) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${l}</button>`).join('')}${isCode ? '<button type="button" class="copy" data-copy>Copy the code</button>' : ''}</div>${tip ? `<p>${tip}</p>` : ''}<ol class="${isCode ? 'lines' : 'steps sums'}">${body}</ol>${mode === 'fill' ? '<div class="modes"><button type="button" data-check>Check my answers</button><button type="button" data-answers>Show the answers</button></div><p class="score" aria-live="polite"></p>' : ''}${w.ans && mode !== 'memory' ? `<p class="lab">Final answer</p><p class="key">${w.ans}</p>` : ''}${w.out && mode === 'explain' ? `<p class="lab">What you see when it runs</p><pre class="run">${esc(w.out)}</pre>` : ''}`;
  }

  const find = id => { const k = id.indexOf('-'), s = PREP.subjects.find(x => x.id === id.slice(0, k)); return s.topics.find(t => t.id === id.slice(k + 1)); };
  // Put new parts into an existing lesson: before, after, and take out text that the new part replaces
  const deepen = (id, { before = '', after = '', drop }) => { const t = find(id); if (!t) throw new Error('No topic ' + id); for (const d of [].concat(drop || [])) { if (!(d instanceof RegExp ? d.test(t.html) : t.html.includes(d))) throw new Error('Nothing to drop in ' + id); t.html = t.html.replace(d, () => ''); } t.html = before + t.html + after; };
  const ask = a => a.map(([q, m, ans]) => ({ q: b(q), m, a: ps(ans) }));
  const quiz = a => a.map(([q, o, w, right = 0]) => ({ q: b(q), o: o.map(b), a: right, w: b(w) }));
  const lab = (sid, o) => { const s = PREP.subjects.find(x => x.id === sid); s.topics.push({ id: o.id, lab: 1, title: b(o.title), say: b(o.say), html: o.html, exam: o.exam && ask(o.exam), quiz: o.quiz && quiz(o.quiz) }); };
  const trap = a => K.trap(...a.map(b));
  Object.assign(K, { b, stp, ps, h2, h3, start, flow, time, tree, bars, tb, li, code, sum, source, walkHTML, deepen, lab, trap2: trap });
})();
