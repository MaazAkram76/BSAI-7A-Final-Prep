// Two extra modes that only one subject has: Numericals (Information Security) and Code (PDC).
// focus(topic, {...}) says what a topic shows in its extra mode. A topic without an entry has no sums or no code.
(function () {
  const { b, esc, table } = K, focus = PREP.focus = {}, fns = PREP.fns = {}, items = PREP.items = {}, gens = PREP.gens = {};
  PREP.special = {
    is: { mode: 'numericals', name: 'Numericals', all: 'All numericals', icon: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 6.5h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18.5h.01M12 18.5h.01M15.5 18.5h.01"/>', list: 'Solved sums, step by step', none: 'This topic has no numericals.', sheet: 'Formula sheet' },
    pdc: { mode: 'code', name: 'Code', all: 'All code', icon: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>', list: 'Programs, line by line', none: 'This topic has no code.', sheet: 'All functions' }
  };
  UR.add({ 'Numericals': 'Numericals', 'Code': 'Code', 'All numericals': 'Saare numericals', 'All code': 'Saara code', 'Solved sums, step by step': 'Hal kiye hue sums, step by step', 'Programs, line by line': 'Programs, line by line', 'This topic has no numericals.': 'Is topic mein numericals nahi hain.', 'This topic has no code.': 'Is topic mein code nahi hai.', 'Formula sheet': 'Saare formulas', 'All functions': 'Saare functions',
    'Practice with new numbers': 'Naye numbers se practice', 'New numbers': 'Naye numbers', 'Your answer': 'Tumhara jawab', 'Try it live': 'Khud chala kar dekho', 'Diagrams': 'Diagrams', 'The functions and their parameters': 'Functions aur un ke parameters', 'Tap a parameter to see what it means.': 'Parameter ko dabao, us ka matlab dekho.', 'All parameters in one table': 'Saare parameters ek table mein', 'Common mistake': 'Aam ghalti', 'Parameter': 'Parameter', 'Example': 'Misaal', 'Meaning': 'Matlab', 'Type': 'Type', 'Function': 'Function', 'Job': 'Kaam', 'Topic': 'Topic', 'Formula': 'Formula',
    'These lines go inside the shell program. The copy button copies the whole program.': 'Yeh lines shell program ke andar aati hain. Copy button poora program copy karta hai.', 'What is in memory': 'Memory mein kya hai', 'Do it on paper first. Type your answer. Then open the steps.': 'Pehle kaghaz par karo. Apna jawab likho. Phir steps kholo.', 'Bugs: what happens and how to repair it': 'Bugs: kya hota hai aur kaise theek karein', 'It has no parameters.': 'Is ke parameters nahi hain.', 'Every sum of the theory part. Open one to see the steps.': 'Theory ka har sum. Steps dekhne ke liye kholo.', 'Every sum of the lab part. Open one to see the steps.': 'Lab ka har sum. Steps dekhne ke liye kholo.', 'Every program of the theory part. Open one to read it line by line.': 'Theory ka har program. Line by line parhne ke liye kholo.', 'Every program of the lab part. Open one to read it line by line.': 'Lab ka har program. Line by line parhne ke liye kholo.' });

  // A function with parameters: [name, type, example value, meaning, common mistake]
  K.def = (name, job, p, o = {}) => { fns[name] = { name, job: b(job), p: p.map(x => [x[0], x[1], x[2], b(x[3]), x[4] ? b(x[4]) : '']), open: o.open ?? '(', close: o.close ?? ');', lead: o.lead ?? name, note: o.note ? b(o.note) : '' }; };
  K.fn = (...names) => names.map((n, i) => { if (!fns[n]) throw new Error('No function ' + n); return `<details class="item fnx" ${i ? '' : 'open'}><summary><code>${esc(n)}</code> <span>${fns[n].job}</span></summary><div data-fn="${esc(n)}"></div></details>`; }).join('');
  // The whole call, one parameter in each line, with its meaning next to it. ex: other example values, by place
  K.callLines = (name, ex = {}) => { const f = fns[name]; return `<ol class="callx"><li><code>${esc(f.lead + f.open)}</code><div>${f.job}</div></li>${f.p.map((q, i) => `<li><code class="in">${esc(String(ex[i] ?? q[2]))}${i < f.p.length - 1 ? ',' : ''}</code><div><b>${esc(q[0])}</b><br>${q[3]}</div></li>`).join('')}<li><code>${esc(f.close)}</code><div></div></li></ol>`; };
  K.fnHTML = (name, i, all) => {
    const f = fns[name], x = f.p[i];
    if (!f.p.length) return `<pre>${esc(f.lead + f.open + f.close)}</pre><p>It has no parameters.</p>${f.note ? `<p>${f.note}</p>` : ''}`;
    return `<p class="tip">Tap a parameter to see what it means.</p><div class="call" role="group"><code>${esc(f.lead + f.open)}</code>${f.p.map((q, k) => `<button type="button" data-par="${k}" aria-pressed="${k === i}"><b>${esc(q[2])}</b><i>${esc(q[0])}</i></button>`).join('')}<code>${esc(f.close)}</code></div>
      <div class="par" aria-live="polite"><p><code>${esc(x[0])}</code> <small>${esc(x[1])}</small></p><p>${x[3]}</p>${x[4] ? `<p class="lab">Common mistake</p><p>${x[4]}</p>` : ''}</div>${f.note ? `<p class="key small">${f.note}</p>` : ''}
      <button type="button" data-all aria-expanded="${!!all}">All parameters in one table</button>${all ? table(['Parameter', 'Type', 'Example', 'Meaning'], f.p.map(q => [`<code>${esc(q[0])}</code>`, `<code>${esc(q[1])}</code>`, `<code>${esc(q[2])}</code>`, q[3]])) : ''}`;
  };
  // Extra help around one sum or program: a goal, a picture before it, a memory table after it
  K.item = (id, o) => { items[id] = { goal: o.goal ? b(o.goal) : '', pic: o.pic || '', after: o.after || '' }; };
  // A sum that makes itself again with other numbers. make() gives { q, rows, ans, check: [[name, answer]] }
  K.gen = (id, title, make) => { gens[id] = () => { const o = make(); K.sum('gen-' + id, { title, ...o }); Object.assign(PREP.walks['gen-' + id], { gen: id, check: o.check.map(([n, v]) => [b(String(n)), String(v)]) }); }; gens[id](); };
  K.focus = (id, o) => { for (const w of o.items) if (!PREP.walks[w]) throw new Error('No sum or program ' + w); focus[id] = o; };
  K.titleOf = w => PREP.walks[w].title;

  // The whole page of one topic in the extra mode. box = the normal lesson, to take its diagrams and proofs.
  K.focusHTML = (id, sp, all) => {
    const f = focus[id], sums = sp.mode === 'numericals', seen = f.top || '', one = html => html.split(/(?=<figure)/).filter(x => x && !seen.includes(x)).join('');
    const own = all('figure'), figs = one(own + (PREP.extra[id]?.pics || []).filter(p => !own.includes(p)).join(''));
    return `${f.top || ''}${f.fns ? `<h2>The functions and their parameters</h2>${K.fn(...f.fns)}` : ''}
      <h2>${sp.list}</h2>${f.items.map((w, i) => { const x = items[w] || {}; return `<details class="item" id="item-${w}" ${i ? '' : 'open'}><summary>${i + 1}. ${K.titleOf(w)}</summary><div>${x.goal ? `<p class="goal">${x.goal}</p>` : ''}${x.pic || ''}<div class="walk" data-walk="${w}"></div>${x.after ? `<p class="lab">What is in memory</p>${x.after}` : ''}</div></details>`; }).join('')}
      ${f.gens ? `<h2>Practice with new numbers</h2>${f.gens.map(g => `<div class="walk gen" data-walk="gen-${g}"></div>`).join('')}` : ''}
      ${f.tools ? `<h2>Try it live</h2>${f.tools.map(t => { if (!PREP.tools[t]) throw new Error('No tool ' + t); return `<div class="tool" data-tool="${t}"></div>`; }).join('')}` : ''}
      ${f.bugs ? `<h2>Bugs: what happens and how to repair it</h2>${K.tb(['Bug¦Bug', 'What happens¦Kya hota hai', 'Repair¦Hal'], f.bugs)}` : ''}
      ${figs ? `<h2>Diagrams</h2>${figs}` : ''}${sums ? all('.proof') : ''}${all('.trap')}`;
  };
})();
