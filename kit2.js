// Building blocks for the deep lessons. Text is written once as "English¦Roman Urdu".
(function () {
  const { esc } = K, walks = PREP.walks = {};
  const b = s => { const i = s.indexOf('¦'); if (i < 0) return s; const e = s.slice(0, i).trim(), u = s.slice(i + 1).trim().split('<br>'); e.split('<br>').forEach((x, k) => UR.add({ [x.trim()]: (u[k] ?? '').trim() || x.trim() })); return e; };
  const ps = a => [].concat(a).map(x => `<p>${b(x)}</p>`).join('');
  const h2 = s => `<h2>${b(s)}</h2>`, h3 = s => `<h3>${b(s)}</h3>`;
  const cap = c => c ? `<figcaption>${b(c)}</figcaption>` : '';
  const mood = s => { const m = { '!': 'bad', '+': 'ok', '*': 'hot' }[s[0]]; return m ? [m, s.slice(1).replace('¦' + s[0], '¦')] : ['', s]; };
  UR.add({ 'Understand it from zero': 'Zero se samjho', 'In one line': 'Ek line mein', 'What you see when it runs': 'Chalane par yeh nazar aata hai', 'Final answer': 'Aakhri jawab',
    'Explain every line': 'Har line samjhao', 'Fill the blanks': 'Khaali jagah bharo', 'Write from memory': 'Yaad se likho', 'Explain every step': 'Har step samjhao', 'Solve it yourself': 'Khud hal karo', 'Copy the code': 'Code copy karo', 'Copied': 'Copy ho gaya', 'Check my answers': 'Mere jawab check karo', 'Show the answers': 'Jawab dikhao', 'Show this line': 'Yeh line dikhao', 'Show this step': 'Yeh step dikhao',
    'Understand': 'Samjho', 'Copy it by typing': 'Dekh kar type karo', 'One part at a time': 'Ek ek hissa', 'Exam: empty page': 'Exam: khaali page', 'Type the code here': 'Code yahan likho', 'Check': 'Check karo', 'First letters': 'Pehle letters', 'Show the code': 'Code dikhao', 'I need the plan': 'Mujhe plan chahiye', 'Check my program': 'Mera program check karo', 'Close your notes. Type the whole program here from memory. Then press Check.': 'Notes band karo. Poora program yahan yaad se type karo. Phir Check dabao.', 'Type every part once under its code. Type it, do not paste it: your fingers learn it this way.': 'Har hissa us ke code ke neeche ek baar type karo. Paste mat karo: ungliyan isi tarah seekhti hain.', 'Read what each part must do and type its code. Do not look at the code first. If you are stuck, take the first letters.': 'Parho ke har hissa kya karta hai aur us ka code type karo. Pehle code mat dekho. Atak jao to pehle letters lo.', 'Read every line first. A word that is new in this program is explained directly below its line. Then go through the numbers 2 to 5.': 'Pehle har line parho. Jo lafz is program mein naya hai, woh apni line ke foran neeche samjhaya gaya hai. Phir number 2 se 5 tak jao.', 'This is right.': 'Yeh sahi hai.', 'Not the same yet. Look at the marked place.': 'Abhi same nahi. Nishan wali jagah dekho.', 'You wrote': 'Tum ne likha', 'It should be': 'Hona chahiye', 'This line is missing': 'Yeh line missing hai', 'This line is not in the program': 'Yeh line program mein nahi hai', 'The spaces at the start are wrong': 'Shuru ke spaces ghalat hain', 'Everything is right. Type it once more tomorrow, without looking.': 'Sab sahi hai. Kal ek baar phir baghair dekhe type karo.', 'The check compares with the program of this lesson. Other names for your variables can also be right.': 'Check is lesson ke program se milata hai. Variables ke doosre naam bhi sahi ho sakte hain.', 'The page is empty. Type the program first.': 'Page khaali hai. Pehle program type karo.',
    'Type the missing words. Capital and small letters matter.': 'Missing alfaaz likho. Bare aur chhote huroof ka farq parta hai.', 'Read what each part must do. Write the code on paper. Then look.': 'Parho ke har hissa kya karta hai. Code kaghaz par likho. Phir dekho.', 'Do each step on paper first. Then look.': 'Pehle har step kaghaz par karo. Phir dekho.', 'Why:': 'Kyun:', 'How do you want to study it?': 'Kaise parhna hai?', 'Question': 'Sawal', 'Missing word': 'Missing lafz', 'Lab exam practice': 'Lab exam ki tayyari', 'Theory topics': 'Theory ke topics' },
    { '# of # correct.': '#2 mein se #1 sahi.', '# of # lines are right.': '#2 mein se #1 lines sahi hain.' });

  // The story part at the top of a lesson
  const start = (paras, line, extra = '') => `<section class="start"><h2>Understand it from zero</h2>${ps(paras)}${extra}${line ? `<p class="lab">In one line</p><p class="key">${b(line)}</p>` : ''}</section>`;
  // Diagrams made of boxes, so they fit a phone and can change language
  const cell = (x, at = '') => { const [m, t] = mood(x), w = t.includes('¦') || t.includes('<') ? b(t) : b(t).replace(/([_,(])(?=[\w"])/g, '$1<wbr>'); return `<li class="${m}"${at}><div>${w}</div></li>`; };
  // A chain of steps. Up to 5 boxes stand in one row. A longer chain turns down at the end of the row and runs back.
  const flow = (items, c) => {
    const n = items.length, cols = n < 6 ? n : Math.ceil(n / 2);
    return `<figure class="d"><ol class="flow" style="--cols:${cols}">${items.map((x, i) => { const row = Math.floor(i / cols), k = i % cols, go = i === n - 1 ? '' : k === cols - 1 ? 'dn' : row % 2 ? 'lt' : 'rt'; return cell(x, ` data-go="${go}" style="grid-area:${row + 1}/${row % 2 ? cols - k : k + 1}"`); }).join('')}</ol>${cap(c)}</figure>`;
  };
  // Things that stand side by side but are not steps: no arrows
  const strip = (items, c) => `<figure class="d"><ol class="strip${items.length > 4 || items.some(x => mood(x)[1].split('¦').some(y => y.split('<br>').some(z => z.length > 14))) ? ' long' : ''}">${items.map(x => cell(x)).join('')}</ol>${cap(c)}</figure>`;
  // A real circle of 3 to 6 boxes with arrows from each box to the next. One drawing for wide screens, one for phones.
  const RING = n => { const ry = { 3: 150, 4: 150, 5: 190, 6: 230 }[n]; return [{ w: 640, h: 430, rx: 235, ry: 165, bw: 164, bh: 80 }, { w: 340, h: 2 * ry + 92, rx: 113, ry, bw: 110, bh: 84, at: n === 5 && [0, 65, 135, 225, 295, 360] }]; };
  const ring = (items, c, mid = '') => {
    const n = items.length; if (n < 3 || n > 6) throw new Error('A circle needs 3 to 6 boxes');
    const sizes = RING(n), spot = (g, a) => [g.w / 2 + g.rx * Math.sin(a), g.h / 2 - g.ry * Math.cos(a)], ang = (g, i) => g.at ? g.at[i] * Math.PI / 180 : i * 2 * Math.PI / n;
    const arcs = (g, cls) => `<svg class="${cls}" viewBox="0 0 ${g.w} ${g.h}" preserveAspectRatio="none" aria-hidden="true">${items.map((_, i) => {
      const out = (p, q, gap) => Math.abs(p[0] - q[0]) > g.bw / 2 + gap || Math.abs(p[1] - q[1]) > g.bh / 2 + gap, a0 = ang(g, i), a1 = ang(g, i + 1), A = spot(g, a0), B = spot(g, a1);
      const pts = Array.from({ length: 121 }, (_, k) => spot(g, a0 + (a1 - a0) * k / 120)).filter(p => out(p, A, 3) && out(p, B, 5));
      return `<polyline class="a hot" marker-end="url(#ahhot)" points="${pts.filter((_, k) => k % 6 === 0 || k === pts.length - 1).map(p => p.map(v => v.toFixed(1)).join()).join(' ')}"/>`;
    }).join('')}</svg>`;
    const pct = (v, all) => (100 * v / all).toFixed(2) + '%';
    return `<figure class="d"><div class="ring" style="--th:${sizes[1].h}px">${sizes.map((g, i) => arcs(g, i ? 'tall' : 'wide')).join('')}<ol>${items.map((x, i) => { const [p, q] = sizes.map(g => { const s = spot(g, ang(g, i)); return [pct(s[0], g.w), pct(s[1], g.h)]; }); return cell(x, ` style="--x:${p[0]};--y:${p[1]};--tx:${q[0]};--ty:${q[1]}"`); }).join('')}</ol>${mid ? `<div class="mid">${b(mid)}</div>` : ''}</div>${cap(c)}</figure>`;
  };
  // Who sends what to whom. One panel for each function: senders on the left, receivers on the right, an arrow for every message.
  // { name, what, from: [text per rank], to: [text per rank], op: text of the middle box, links: [[from, to]] }. '' = this rank has nothing.
  const moves = (panels, c, who = 'Rank') => `<figure class="d mvs">${panels.map(p => {
    const row = i => 66 + i * 58, n = Math.max(p.from.length, p.to.length), mid = 66 + (n - 1) * 29, h = 66 + (n - 1) * 58 + 34, box = (x, i, t, cls) => `<rect class="b ${t ? cls : 'idle'}" x="${x}" y="${row(i) - 23}" width="140" height="46" rx="4"/><text class="${t ? 't-' + cls : 'mute'}" x="${x + 70}" y="${row(i) - 4}" text-anchor="middle" font-size="14">${who} ${i}</text><text class="big ${t ? 't-' + cls : 'mute'}" x="${x + 70}" y="${row(i) + 15}" text-anchor="middle">${t ? b(t) : '–'}</text>`;
    const line = (x1, y1, x2, y2) => `<line class="a hot" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ahhot)"/>`, on = a => a.map((t, i) => t ? i : -1).filter(i => i >= 0), src = on(p.from), dst = on(p.to);
    const go = p.op ? src.map(i => line(142, row(i), 186, mid + Math.sign(row(i) - mid) * 12)).join('') + `<circle class="b ok" cx="210" cy="${mid}" r="24"/><text class="big t-ok" x="210" y="${mid + 6}" text-anchor="middle">${b(p.op)}</text>` + dst.map(i => line(235, mid + Math.sign(row(i) - mid) * 8, 277, row(i))).join('') : (p.links || src.flatMap(i => dst.map(j => [i, j]))).map(([i, j]) => line(142, row(i), 276, row(j))).join('');
    return `<div class="mv"><h3>${b(p.name)}</h3><p>${b(p.what)}</p><svg data-tr viewBox="0 0 420 ${h}" role="img" aria-label="${esc(b(p.name) + ': ' + b(p.what))}"><text class="cap" x="70" y="24" text-anchor="middle">${b('FROM¦KIS SE')}</text><text class="cap" x="350" y="24" text-anchor="middle">${b('TO¦KIS KO')}</text>${p.from.map((t, i) => box(1, i, t, 'hot')).join('')}${go}${p.to.map((t, i) => box(279, i, t, 'ok')).join('')}</svg></div>`;
  }).join('')}${c ? `<figcaption>${b(c)}</figcaption>` : ''}</figure>`;
  // A conversation. people: names in columns. msgs: [from, to, text], where from and to are places in people.
  const talk = (people, msgs, c) => `<figure class="d"><div class="talk" style="--n:${people.length}">${people.map((p, i) => `<b class="who" style="grid-column:${i + 1}">${b(p)}</b>`).join('')}${msgs.map(([f, t, x], i) => `<div class="say ${f < t ? 'r' : 'l'}" style="--s:${Math.abs(f - t) + 1};grid-column:${Math.min(f, t) + 1}/${Math.max(f, t) + 2}"><span><i>${i + 1}</i> ${b(x)}</span></div>`).join('')}</div>${c ? `<figcaption>${b(c)}</figcaption>` : ''}</figure>`;
  const time = (items, c) => `<figure class="d"><ol class="tl">${items.map(([y, t]) => { const [m, x] = mood(t); return `<li class="${m}"><b>${b(y)}</b><div>${b(x)}</div></li>`; }).join('')}</ol>${cap(c)}</figure>`;
  const tree = (top, kids, c) => `<figure class="d"><div class="tree"><div class="top">${b(top)}</div><ul style="--kids:${kids.length}">${kids.map(k => { const [h, t] = [].concat(k), [m, x] = mood(h); return `<li class="${m}"><div class="th">${b(x)}</div>${t ? `<div>${b(t)}</div>` : ''}</li>`; }).join('')}</ul></div>${cap(c)}</figure>`;
  const bars = (items, c) => { const mx = Math.max(...items.map(x => x[1])); return `<figure class="d"><div class="bars">${items.map(([l, v, s]) => `<div class="bl">${b(l)}</div><div class="bt"><span style="width:${(100 * v / mx).toFixed(1)}%"></span></div><div class="bv">${s ? b(s) : v}</div>`).join('')}</div>${cap(c)}</figure>`; };
  const tb = (head, rows) => K.table(head.map(b), rows.map(r => r.map(x => b(String(x)))));
  const li = a => `<ul>${a.map(x => `<li>${b(x)}</li>`).join('')}</ul>`;

  const stp = rows => K.steps(rows.map(([t, x]) => { const e = b(t); if (t.includes('¦')) UR.add({ [`<b>${e}</b>`]: `<b>${t.split('¦')[1].trim()}</b>` }); return [e, b(x)]; }));

  // Walks. Code rows: [code, meaning]. Sum rows: [what to do, working, why]. ⟦ ⟧ marks a word to practise.
  const plain = s => s.replace(/[⟦⟧]/g, '');
  const code = (id, o) => { walks[id] = { ...o, kind: 'code', title: b(o.title), rows: o.rows.map(r => [r[0], b(r[1])]), out: o.out }; return `<div class="walk" data-walk="${id}"></div>`; };
  const sum = (id, o) => { walks[id] = { ...o, kind: 'sum', title: b(o.title), q: b(o.q), ans: o.ans ? b(o.ans) : '', rows: o.rows.map(r => [b(r[0]), b(r[1]), r[2] ? b(r[2]) : '']) }; return `<div class="walk" data-walk="${id}"></div>`; };
  const source = w => plain(w.rows.map(r => r[0]).join('\n'));
  // The program with its shell around it, ready to run
  const whole = w => {
    if (!w.shell) return source(w);
    const [kernel, main] = source(w).split('// In main:\n'), put = (s, mark, x, pad) => s.replace(new RegExp(' *// ' + mark), () => x.trimEnd().replace(/^(?=.)/gm, pad)), sh = source(walks[w.shell]);
    return main === undefined ? put(sh, 'Your code goes here\\.', kernel, '    ') : put(put(sh, 'Your kernel goes here\\.', kernel, ''), 'Your code goes here\\.', main, '    ');
  };
  const lines = (s, from, f) => s.split('\n').map((l, i) => `<i>${from + i}</i>${f(l)}`).join('\n');
  function walkHTML(w, mode) {
    const isCode = w.kind === 'code', modes = isCode ? [['explain', 'Understand'], ['copy', 'Copy it by typing'], ['fill', 'Fill the blanks'], ['memory', 'One part at a time'], ['exam', 'Exam: empty page']] : [['explain', 'Explain every step'], ['memory', 'Solve it yourself']];
    if (isCode && !/⟦/.test(w.rows.map(r => r[0]).join())) modes.splice(2, 1);
    if (!modes.some(m => m[0] === mode)) mode = 'explain';
    const bar = () => `<div class="modes ${isCode ? 'stages' : ''}" role="group" aria-label="How do you want to study it?">${modes.map(([k, l], i) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${isCode ? `<b>${i + 1}</b> ` : ''}<span>${l}</span></button>`).join('')}${isCode ? '<button type="button" class="copy" data-copy>Copy the code</button>' : ''}${w.gen ? '<button type="button" class="copy" data-fresh>New numbers</button>' : ''}</div>`;
    let n = 1; const fresh = isCode && mode === 'explain' ? K.newWords(w) : [], area = (k, n) => `<textarea class="type" data-row="${k}" rows="${n}" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type the code here"></textarea>`;
    const body = w.rows.map((r, k) => {
      const at = n;
      if (isCode) {
        n += r[0].split('\n').length;
        const show = `<pre>${lines(plain(r[0]), at, esc)}</pre>`;
        if (mode === 'fill') return `<li><pre>${lines(r[0], at, l => l.split(/⟦|⟧/).map((x, i) => i % 2 ? `<input class="gap" data-a="${esc(x)}" style="width:${x.length + 3}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word">` : esc(x)).join(''))}</pre></li>`;
        if ((mode === 'copy' || mode === 'memory') && !tidy(plain(r[0]), K.langOf(w)).length) return `<li>${show}<div class="ex">${r[1]}</div></li>`;
        if (mode === 'copy') return `<li>${show}${area(k, r[0].split('\n').length)}<div class="verd" aria-live="polite"></div></li>`;
        if (mode === 'memory') return `<li><div class="ex">${r[1]}</div>${area(k, r[0].split('\n').length)}<div class="modes"><button type="button" data-try="${k}">Check</button><button type="button" data-hint="${k}">First letters</button><button type="button" data-open>Show the code</button><div hidden>${show}</div></div><div class="verd" aria-live="polite"></div></li>`;
        return `<li>${show}<div class="ex">${r[1]}</div>${fresh[k]?.length ? `<dl class="nw">${fresh[k].map(([c, m]) => `<div><dt>${esc(c)}</dt><dd>${m}</dd></div>`).join('')}</dl>` : ''}</li>`;
      }
      const work = `<div class="calc">${r[1]}</div>${r[2] ? `<p class="lab">Why:</p><div class="ex">${r[2]}</div>` : ''}`;
      return `<li><h4>${r[0]}</h4>${mode === 'memory' ? `<button type="button" data-open>Show this step</button><div hidden>${work}</div>` : work}</li>`;
    }).join('');
    if (mode === 'exam' && isCode) return `<h3>${w.title}</h3>${bar()}<p>Close your notes. Type the whole program here from memory. Then press Check.</p><details class="plan"><summary>I need the plan</summary><ol>${w.rows.map(r => `<li>${r[1]}</li>`).join('')}</ol></details><div class="page">${area('all', Math.min(30, source(w).split('\n').length + 3))}</div><div class="modes"><button type="button" class="go" data-grade>Check my program</button></div><div class="grade" aria-live="polite"></div>`;
    const tip = w.gen ? 'Do it on paper first. Type your answer. Then open the steps.' : mode === 'fill' ? 'Type the missing words. Capital and small letters matter.' : mode === 'memory' ? (isCode ? 'Read what each part must do and type its code. Do not look at the code first. If you are stuck, take the first letters.' : 'Do each step on paper first. Then look.') : mode === 'copy' ? 'Type every part once under its code. Type it, do not paste it: your fingers learn it this way.' : isCode ? 'Read every line first. A word that is new in this program is explained directly below its line. Then go through the numbers 2 to 5.' : '';
    return `<h3>${w.title}</h3>${w.q ? `<p class="lab">Question</p><p>${w.q}</p>` : ''}${bar()}${w.shell ? '<p class="tip">These lines go inside the shell program. The copy button copies the whole program.</p>' : ''}${tip ? `<p>${tip}</p>` : ''}${w.gen ? `<div class="ansr">${w.check.map(([n, v]) => `<label>${n} = <input class="gap" data-a="${esc(v)}" autocomplete="off" inputmode="text"></label>`).join('')}<button type="button" data-check>Check my answers</button><button type="button" data-answers>Show the answers</button><p class="score" aria-live="polite"></p></div>` : ''}<ol class="${isCode ? 'lines' : 'steps sums'}">${body}</ol>${mode === 'fill' ? '<div class="modes"><button type="button" data-check>Check my answers</button><button type="button" data-answers>Show the answers</button></div><p class="score" aria-live="polite"></p>' : ''}${w.ans && mode !== 'memory' ? `<p class="lab">Final answer</p><p class="key">${w.ans}</p>` : ''}${w.out && mode === 'explain' ? `<p class="lab">What you see when it runs</p><pre class="run">${esc(w.out)}</pre>` : ''}`;
  }

  // Compares typed code with the program. Spaces between words and the kind of quote do not matter. Capital letters do. In Python the spaces at the start matter.
  const norm = (s, l) => { s = s.trim().replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); if (l === 'sh' || l === 'text') return s.replace(/\s+/g, ' ').replace(/'/g, '"'); return (s.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z0-9_]+|[^\s]/g) || []).map(t => /^'.*'$/.test(t) && (l === 'py' || t.length > 4) ? '"' + t.slice(1, -1) + '"' : t).join('\u0001'); };
  const tidy = (text, l) => text.replace(/\t/g, '    ').split('\n').map(x => { const c = l === 'text' ? x : x.replace(l === 'c' ? /(^|\s)\/\/.*$/ : /(^|\s)#(?![!]).*$/, '').trimEnd(); return { raw: c, n: norm(c, l), pad: c.length - c.trimStart().length }; }).filter(x => x.n);
  const compare = (typed, want, l) => {
    const a = tidy(typed, l), b = tidy(want, l), t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)), out = []; let i, j;
    for (i = a.length - 1; i >= 0; i--) for (j = b.length - 1; j >= 0; j--) t[i][j] = a[i].n === b[j].n ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    for (i = j = 0; i < a.length || j < b.length;) {
      if (i < a.length && j < b.length && a[i].n === b[j].n) { out.push([l === 'py' && a[i].pad !== b[j].pad ? 'pad' : 'ok', a[i].raw, b[j].raw]); i++; j++; continue; }
      const x = [], y = []; while (i < a.length || j < b.length) { if (i < a.length && j < b.length && a[i].n === b[j].n) break; if (j >= b.length || (i < a.length && t[i + 1][j] >= t[i][j + 1])) x.push(a[i++].raw); else y.push(b[j++].raw); }
      for (let k = 0; k < Math.max(x.length, y.length); k++) out.push(x[k] === undefined ? ['miss', '', y[k]] : y[k] === undefined ? ['more', x[k], ''] : ['diff', x[k], y[k]]);
    }
    return { out, good: out.filter(o => o[0] === 'ok').length, all: b.length };
  };
  // Marks the first place where two lines are different
  const spot = (x, y) => { let i = 0; const a = x.trimStart(), b = y.trimStart(); while (i < a.length && a[i] === b[i]) i++; let k = 0; while (k < a.length - i && k < b.length - i && a[a.length - 1 - k] === b[b.length - 1 - k]) k++; return esc(a.slice(0, i)) + `<mark>${esc(a.slice(i, a.length - k)) || '&nbsp;'}</mark>` + esc(a.slice(a.length - k)); };
  const gradeHTML = (c, short) => c.out.filter(o => !short || o[0] !== 'ok').map(([k, x, y]) => k === 'ok' ? `<pre class="g-ok">${esc(x)}</pre>` : `<div class="g-no"><p>${{ diff: 'You wrote', pad: 'The spaces at the start are wrong', miss: 'This line is missing', more: 'This line is not in the program' }[k]}</p><pre>${k === 'diff' ? spot(x, y) : esc(k === 'miss' ? y : x)}</pre>${k === 'diff' ? `<p>It should be</p><pre>${spot(y, x)}</pre>` : k === 'pad' ? `<p>It should be</p><pre>${esc(y)}</pre>` : ''}</div>`).join('');
  const hint = s => s.replace(/[A-Za-z_]\w*/g, x => x[0] + '·'.repeat(x.length - 1));

  const find = id => { const k = id.indexOf('-'), s = PREP.subjects.find(x => x.id === id.slice(0, k)); return s.topics.find(t => t.id === id.slice(k + 1)); };
  // Put new parts into an existing lesson: before, after, and take out text that the new part replaces
  const deepen = (id, { before = '', after = '', drop }) => { const t = find(id); if (!t) throw new Error('No topic ' + id); for (const d of [].concat(drop || [])) { if (!(d instanceof RegExp ? d.test(t.html) : t.html.includes(d))) throw new Error('Nothing to drop in ' + id); t.html = t.html.replace(d, () => ''); } t.html = before + t.html + after; };
  const ask = a => a.map(([q, m, ans]) => ({ q: b(q), m, a: ans.html || ps(ans) }));
  // An exam answer that contains code: explanation, the code, what it prints
  const ans = (text, src, out) => ({ html: ps(text) + `<pre>${esc(src)}</pre>` + (out ? `<p class="lab">What you see when it runs</p><pre class="run">${esc(out)}</pre>` : '') });
  const quiz = a => a.map(([q, o, w, right = 0]) => ({ q: b(q), o: o.map(b), a: right, w: b(w) }));
  const figs = id => find(id).html.match(/<figure[\s\S]*?<\/figure>/g) || [];
  // Replace parts of a topic with a better version
  const revise = (id, o) => { const t = find(id); if (!t) throw new Error('No topic ' + id); if (o.html) t.html = o.html; for (const k of ['title', 'say']) if (o[k]) t[k] = b(o[k]); if (o.exam) t.exam = ask(o.exam); if (o.quiz) t.quiz = quiz(o.quiz); };
  const form = (...x) => x.map(f => `<p class="key">${b(f)}</p>`).join('');
  // PREP.halves: subjects whose final covers the whole course. Topics from before the mids have pre = 1.
  PREP.halves = { is: 1 };
  const topic = (sid, o) => { const s = PREP.subjects.find(x => x.id === sid); s.topics.push({ id: o.id, lab: o.lab, pre: o.pre, title: b(o.title), say: b(o.say), html: o.html, exam: o.exam && ask(o.exam), quiz: o.quiz && quiz(o.quiz) }); };
  const lab = (sid, o) => { const s = PREP.subjects.find(x => x.id === sid); s.topics.push({ id: o.id, lab: 1, pre: o.pre, title: b(o.title), say: b(o.say), html: o.html, exam: o.exam && ask(o.exam), quiz: o.quiz && quiz(o.quiz) }); };
  const trap = a => K.trap(...a.map(b));
  Object.assign(K, { b, stp, ps, h2, h3, start, flow, strip, ring, moves, talk, time, tree, bars, tb, li, code, sum, source, whole, walkHTML, compare, gradeHTML, hint, ans, deepen, revise, figs, form, topic, lab, trap2: trap });
})();
