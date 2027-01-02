// Page engine: routing, saved progress, quizzes and calculators.
{
  const { subjects, tools } = PREP, { esc } = K, main = document.getElementById('main'), bar = document.getElementById('bar');
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is optional */ } };
  const done = load('prep-done', {}), inputs = {}, dates = load('prep-dates', {}), best = load('prep-best', {});
  let lang = load('prep-lang', 'en'), theme = load('prep-theme', ''), show = load('prep-show', 'all'), quizzes = {}, soft = null;
  const T = h => lang === 'ur' ? UR.tr(h) : h, root = document.documentElement;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Theory and lab are two separate sections: own list, own top bar, own next/previous, own test
  // A topic with out = 1 is not in the exam. It stays readable, but it is not counted and not tested.
  const part = (s, lab) => s.topics.filter(t => !t.out && !!t.lab === !!lab), at = (s, lab) => s.paper ? 'ai-lab' : s.id + (lab ? '-lab' : ''), testId = (s, lab) => s.id + (lab ? '-labtest' : '-test'), testName = (lab, s) => s?.paper ? 'Sample paper test' : lab ? 'Lab test' : 'Theory test';
  // Information Security is examined on the whole course, so its topics are split in two: before and after the mids.
  const half = load('prep-half', {}), split = s => PREP.halves[s.id], isPre = s => half[s.id] !== 'post';
  const now = (s, lab) => part(s, lab).filter(t => lab || !split(s) || !!t.pre === isPre(s)), did = (s, lab) => now(s, lab).filter(t => done[s.id + '-' + t.id]).length;
  const count = (s, lab) => part(s, lab).filter(t => done[s.id + '-' + t.id]).length;
  const SECTION = ['<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>', '<path d="M9 3h6M10 3v6l-5 10a1.4 1.4 0 0 0 1.3 2h11.4a1.4 1.4 0 0 0 1.3-2L14 9V3M7.5 15h9"/>', '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12l1.3 1.3L13 10.6M9 17h7"/>'].map(d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`);
  const tabs = (base, lab) => `<nav class="tabs" aria-label="${T('Theory or lab')}">${['Theory', 'Lab'].map((w, k) => `<a href="#${base}${k ? '-lab' : ''}" ${!!lab === !!k ? 'aria-current="page"' : ''}>${SECTION[k]}<span>${w}</span></a>`).join('')}</nav>`;
  // The sample paper belongs to the AI Project lab. Its lessons have their own ids, but they are shown and counted inside that lab.
  const paperOf = (s, lab) => lab && s.id === 'ai' ? subjects.find(x => x.paper) : null;
  const crumb = (s, lab) => `<p class="crumb"><a href="#${at(s, lab)}">${s.name}</a>${part(s, 1).length || s.paper ? `<a class="sec" href="#${at(s, lab)}">${SECTION[lab || s.paper ? 1 : 0]}<span>${lab || s.paper ? 'Lab' : 'Theory'}</span></a>` : ''}${s.paper ? `<span class="sec">${SECTION[2]}<span>${T('Sample paper')}</span></span>` : ''}</p>`;

  // account.js uses this to add accounts. Without it, every part here does nothing.
  const APP = window.APP = { T, load, save, done, best, dates, subjects, count, part, pages: {}, note: () => {}, acct: () => '', bar: () => drawBar(), route: () => route() };
  APP.refresh = () => { if (soft) return soft(); const y = scrollY; route(); scrollTo(0, y); };

  const daysLeft = d => { if (!d) return ''; const [y, m, x] = d.split('-').map(Number), n = new Date(), k = Math.round((new Date(y, m - 1, x) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); return k < 0 ? 'exam over' : k === 0 ? 'exam today' : k === 1 ? 'exam tomorrow' : k + ' days left'; };

  // Dark or light: the saved choice wins. With no saved choice, follow the device.
  const isDark = () => (theme || root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const paint = () => { if (theme && root.dataset.theme !== theme) root.dataset.theme = theme; root.lang = lang === 'ur' ? 'ur-Latn' : 'en'; };
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  // Fonts. The files come from Google Fonts, and only when somebody opens the list or has chosen one.
  const FONTS = [['clear', 'Normal', 'Atkinson Hyperlegible', 'sans-serif'], ['easy', 'Easy reading', 'Lexend', 'sans-serif'], ['round', 'Round', 'Nunito', 'sans-serif'], ['book', 'Book', 'Merriweather', 'serif'], ['comic', 'Comic', 'Comic Neue', 'cursive'], ['hand', 'Handwriting', 'Kalam', 'cursive'], ['game', 'Game', 'Pixelify Sans', 'sans-serif']];
  let font = load('prep-font', 'clear'); if (!FONTS.some(f => f[0] === font)) font = 'clear';
  const face = f => `"${f[2]}",Verdana,${f[3]}`, getFonts = list => list.forEach(f => { const id = 'font-' + f[0]; if (f[0] === 'clear' || document.getElementById(id)) return; const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${f[2].replace(/ /g, '+')}:wght@400;700&display=swap`; document.head.append(l); });
  const setFont = () => { const f = FONTS.find(f => f[0] === font); getFonts([f]); root.style.setProperty('--font', face(f)); };
  setFont();

  // The Back button goes one level up: lesson or test -> its list -> home page
  function backLink() {
    const h = location.hash.slice(1).split('/')[0], k = h.indexOf('-'), sid = k < 0 ? h : h.slice(0, k), tid = k < 0 ? '' : h.slice(k + 1);
    const s = subjects.find(x => x.id === sid); let to = 'home', name = T('Final exam prep');
    if (!s && !APP.pages[sid]) return '';
    if (s && tid && tid !== 'lab') { to = at(s, tid.startsWith('lab') && !s.topics.some(t => t.id === tid) || !!s.topics.find(t => t.id === tid)?.lab); name = s.name; }
    else if (s?.paper) to = 'home-lab';
    else if (tid === 'lab') to = 'home-lab';
    return `<a href="#${to}" class="back" aria-label="${T('Back')}: ${esc(name)}">${icon('<path d="M20 12H5M11 5l-7 7 7 7"/>')}<span>${T('Back')}</span></a>`;
  }
  function drawBar(nav = '') {
    bar.innerHTML = `<div class="top">${backLink()}<a href="#home" class="brand">Finals prep</a>${APP.acct()}<div class="opts"><div class="seg" role="group" aria-label="Language"><button type="button" data-lang="en" aria-pressed="${lang === 'en'}">English</button><button type="button" data-lang="ur" aria-pressed="${lang === 'ur'}">Roman Urdu</button></div><button type="button" data-theme-btn>${T(isDark() ? 'Light theme' : 'Dark theme')}</button><button type="button" data-font-btn aria-expanded="false" aria-label="${T('Change the font')}" title="${T('Change the font')}">Aa</button></div></div><div class="fonts" role="group" aria-label="${T('Change the font')}" hidden>${FONTS.map(f => `<button type="button" data-font="${f[0]}" aria-pressed="${f[0] === font}" style='font-family:${face(f)}'>${T(f[1])}<span>Aa</span></button>`).join('')}</div>${nav}`;
  }

  // Lists of topics with a tick box, shown on the home page and on each subject page
  const visible = (s, lab) => now(s, lab).filter(t => show === 'all' || !!done[s.id + '-' + t.id] === (show === 'done'));
  function filterHTML(list, lab) {
    const all = list.reduce((n, s) => n + now(s, lab && !s.paper).length, 0), d = list.reduce((n, s) => n + did(s, lab && !s.paper), 0);
    return `<div class="filter" role="group" aria-label="Show topics">${[['all', 'All topics', all], ['todo', 'Not done', all - d], ['done', 'Done', d]].map(([k, l, n]) => `<button type="button" data-show="${k}" aria-pressed="${show === k}"><span>${T(l)}</span> <b>${n}</b></button>`).join('')}</div>`;
  }
  const tick = (id, t) => `<label class="tick"><input type="checkbox" data-tick="${id}" ${done[id] ? 'checked' : ''} aria-label="${esc(T(t.title) + ': ' + T('Done'))}"><span>${T(done[id] ? 'Done' : 'Not done')}</span></label>`;
  const none = () => `<p class="none">${T(show === 'done' ? 'No topic is done yet.' : 'Every topic is done.')}</p>`;

  const sylLink = s => s.syllabus ? `<a class="sylb" href="#${s.id}-syllabus">${icon('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 10l1.2 1.2L12 9M14 10.5h2M8.5 15.5l1.2 1.2L12 14.5M14 16h2"/>')}<span>${T('Final syllabus')}</span></a>` : '';
  // The syllabus message exactly as it was given. Below it: which lesson teaches which topic.
  function sylPage(s) {
    document.title = T('Final syllabus'); subjectBar(s, '', false);
    main.innerHTML = `<header class="hero">${crumb(s)}<h1>${T('Final syllabus')}</h1></header><div class="wrap"><section class="msg-s" lang="en">${s.syllabus.from ? `<h2>${esc(s.syllabus.from)}</h2>` : ''}${s.syllabus.text.split('\n\n').map(p => `<p>${esc(p).replace(/\n/g, '<br>').replace(/^([^:.]{3,45}:)(?= )/, '<b>$1</b>')}</p>`).join('')}</section>${T(s.board || '')}<p><a class="btn" href="#${s.id}">${T('All topics')}</a></p></div>`;
  }
  function home(inLab) {
    const lab = inLab;
    document.title = T('Finals prep'); drawBar();
    const order = subjects.filter(s => !s.paper && part(s, lab).length).sort((a, b) => { const x = dates[at(a, lab)] || '9', y = dates[at(b, lab)] || '9'; return x < y ? -1 : x > y ? 1 : 0; });
    main.innerHTML = `<header class="hero"><h1>${T('Final exam prep')}</h1><p>${T('Pick a topic. Read the steps, try the calculator, then test yourself. Tick a topic when you finish it, and it turns yellow.')}</p>${tabs('home', lab)}${filterHTML(lab ? subjects : order, lab)}</header>
    <div class="board">${order.map(s => { const v = visible(s, lab), k = at(s, lab), pp = paperOf(s, lab), cells = (s, lab, v) => `<div class="cells">${v.map(t => { const id = s.id + '-' + t.id; return `<div class="cell ${done[id] ? 'done' : ''}"><a href="#${id}">${T(t.title)}</a>${tick(id, t)}</div>`; }).join('') || none()}<a class="test" href="#${testId(s, lab)}">${T(testName(lab, s))}</a></div>`; return `<section class="subj"><div class="sh"><h2><a href="#${at(s, lab)}">${s.name}</a></h2><p>${T(`${did(s, lab) + (pp ? did(pp) : 0)} of ${now(s, lab).length + (pp ? now(pp).length : 0)} topics done`)}</p>${halfBar(s, lab)}${lab ? '' : sylLink(s)}
      <label for="date-${k}">${T(lab ? 'Lab exam date' : part(s, 1).length ? 'Theory exam date' : 'Exam date')}</label><input type="date" id="date-${k}" data-date="${k}" value="${esc(dates[k] || '')}"><span class="left" id="left-${k}">${T(daysLeft(dates[k]))}</span></div>
      ${pp ? `<div><h3 class="sub-l">${T('Sample paper for the lab exam')}</h3>${cells(pp, false, visible(pp))}<h3 class="sub-l">${T('Lab lessons')}</h3>${cells(s, lab, v)}</div>` : cells(s, lab, v)}</section>`; }).join('')}</div>`;
  }

  function quizHTML(list, id) {
    const st = quizzes[id] ??= { list, order: list.map(q => shuffle(q.o.map((_, k) => k))), picks: [] };
    return `<div class="quiz" data-quiz="${id}">${list.map((q, i) => `<fieldset data-i="${i}"><legend>${i + 1}. ${T(q.q)}</legend>${st.order[i].map(k => `<button type="button" data-k="${k}">${T(q.o[k])}</button>`).join('')}<p class="why" hidden></p></fieldset>`).join('')}<p class="score" aria-live="polite"></p></div>`;
  }
  function wireQuiz(el, list, id) {
    let right = 0, seen = 0; const st = quizzes[id];
    const pick = (f, k) => {
      f.dataset.done = 1; const q = list[+f.dataset.i], ok = k === q.a; seen++; if (ok) right++;
      f.querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('yes'); else if (+x.dataset.k === k) x.classList.add('no'); });
      const w = f.querySelector('.why'); w.hidden = false; w.innerHTML = `<b>${T(ok ? 'Correct.' : 'Not this one.')}</b> ${T(q.w)}${q.more ? ` <a href="${q.more[0]}">${T('Read:')} ${T(q.more[1])}</a>` : ''}`;
      const s = el.querySelector('.score'); s.textContent = T(`${right} right out of ${seen} answered (${list.length} questions)`);
      if (seen === list.length) { best[id] = Math.max(best[id] || 0, Math.round(100 * right / seen)); save('prep-best', best); APP.note('best', id, best[id]); s.textContent = T(`Finished: ${right} of ${list.length}. Best so far: ${best[id]}%.`); }
    };
    st.picks.forEach(([i, k]) => pick(el.querySelector(`fieldset[data-i="${i}"]`), k));
    el.addEventListener('click', e => {
      const b = e.target.closest('button[data-k]'); if (!b) return;
      const f = b.closest('fieldset'); if (f.dataset.done) return;
      st.picks.push([+f.dataset.i, +b.dataset.k]); pick(f, +b.dataset.k);
    });
  }

  // A calculator: empty at first. Solve shows the steps, Clear empties it again. With only lists to pick from, the answer is always there.
  function mountTool(el) {
    const id = el.dataset.tool, t = tools[id], fid = n => `t-${id}-${n}`, first = f => f.o ? f.v : '', nums = t.fields.filter(f => !f.o && !f.text), live = !t.wait && t.fields.every(f => f.o);
    const val = f => inputs[fid(f.id)] ?? first(f), sets = t.presets || (live ? [] : [['Example', Object.fromEntries(t.fields.map(f => [f.id, f.v]))]]);
    el.innerHTML = `<h3>${T(t.title)}</h3>${t.help ? `<p>${T(t.help)}</p>` : ''}<div class="fields">${t.fields.map(f => `<label for="${fid(f.id)}">${T(f.label)}${f.o
      ? `<select id="${fid(f.id)}">${f.o.map(([v, l]) => `<option value="${esc(v)}" ${String(val(f)) === String(v) ? 'selected' : ''}>${T(l)}</option>`).join('')}</select>`
      : `<input id="${fid(f.id)}" type="${f.text ? 'text' : 'number'}" ${f.text ? 'autocomplete="off" spellcheck="false"' : 'inputmode="decimal" step="any"'} value="${esc(val(f))}">`}</label>`).join('')}</div>
      <div class="presets">${live ? '' : `<button type="button" class="go" data-solve>${T(nums.length ? 'Solve' : 'Show')}</button><button type="button" data-clear>${T('Clear')}</button>`}${sets.map((p, i) => `<button type="button" class="eg" data-p="${i}">${T(p[0])}</button>`).join('')}</div><div class="out" aria-live="polite"></div>`;
    const get = f => document.getElementById(fid(f.id)), out = el.querySelector('.out'), keep = () => t.fields.forEach(f => { inputs[fid(f.id)] = get(f).value; });
    const run = () => {
      const empty = nums.filter(f => get(f).value === ''), v = {};
      if (empty.length) { out.innerHTML = `<p class="bad">${T('Fill in every box first.')}</p>`; get(empty[0]).focus(); return; }
      for (const f of t.fields) { const x = get(f).value; v[f.id] = f.o || f.text ? x : +x; }
      let h; try { h = t.run(v); } catch (err) { h = '<p class="bad">Please check the numbers you typed.</p>'; } out.innerHTML = T(h);
    };
    el.addEventListener('input', () => { keep(); if (live) run(); else out.innerHTML = ''; });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) run(); });
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if ('solve' in b.dataset) return run();
      const p = 'clear' in b.dataset ? Object.fromEntries(t.fields.map(f => [f.id, first(f)])) : b.dataset.p ? sets[+b.dataset.p][1] : null; if (!p) return;
      t.fields.forEach(f => { if (f.id in p) get(f).value = p[f.id]; else if (get(f).value === '') get(f).value = f.v; }); keep(); if (live) run(); else out.innerHTML = '';
    });
    if (live) run();
  }

  // Code and sums, one part at a time. The chosen way of studying stays when the language changes.
  const ways = {}, drafts = {};
  function mountWalk(el) {
    const id = el.dataset.walk; let w = PREP.walks[id];
    // Typing: what stands in each box stays when the page changes. In stage 2 a right part turns yellow by itself.
    const stage = () => el.querySelector('[data-mode][aria-pressed=true]')?.dataset.mode, part = x => K.source({ rows: [w.rows[+x.dataset.row]] });
    const verdict = (x, full) => { const li = x.closest('li'), say = li.querySelector('.verd'), c = K.compare(x.value, part(x), K.langOf(w)), ok = c.good === c.out.length && c.out.length > 0; x.classList.toggle('right', ok); x.classList.toggle('wrong', !ok && !!full); say.innerHTML = ok ? T('<b>This is right.</b>') : full ? T(K.gradeHTML(c, true)) : ''; };
    const live = x => { if (x.dataset.row !== 'all') verdict(x, false); };
    el.addEventListener('input', e => { const x = e.target; if (!x.matches('.type')) return; drafts[id + x.dataset.row + stage()] = x.value; live(x); });
    // Enter keeps the spaces of the line above, Tab writes four spaces. Escape and then Tab leaves the box.
    let leave = false;
    el.addEventListener('keydown', e => { const x = e.target; if (!x.matches('.type')) return; const line = x.value.slice(0, x.selectionStart).split('\n').pop();
      if (e.key === 'Escape') leave = true; else if (e.key === 'Tab' && !e.shiftKey && !leave) { e.preventDefault(); x.setRangeText('    ', x.selectionStart, x.selectionEnd, 'end'); x.dispatchEvent(new Event('input', { bubbles: true })); }
      else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); x.setRangeText('\n' + line.match(/^ */)[0] + (/[:{]\s*$/.test(line) ? (K.langOf(w) === 'py' ? '    ' : '  ') : ''), x.selectionStart, x.selectionEnd, 'end'); x.dispatchEvent(new Event('input', { bubbles: true })); } else if (e.key !== 'Shift') leave = false; });
    const draw = () => { const h = K.walkHTML(w, ways[id] || (w.gen ? 'memory' : mode === 'revision' ? (w.kind === 'code' ? 'exam' : 'memory') : 'explain')); el.innerHTML = T(mode === 'analogy' || mode === 'steps' ? h : K.direct(h)); el.querySelectorAll('.gap').forEach(x => x.setAttribute('aria-label', T('Missing word'))); el.querySelectorAll('.type').forEach(x => { x.setAttribute('aria-label', T('Type the code here')); x.value = drafts[id + x.dataset.row + stage()] || ''; if (x.value) live(x); }); el.dispatchEvent(new Event('redrawn', { bubbles: true })); };
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const gaps = [...el.querySelectorAll('.gap')], same = s => w.kind === 'sum' ? s.replace(/[\s,$%]+/g, '').replace(/−/g, '-').replace(/^0x/i, '').toUpperCase() : s.replace(/\s+/g, ''), near = (x, y) => same(x) === same(y) || (w.kind === 'sum' && y.includes('.') && same(x) !== '' && Math.abs(same(x) - same(y)) <= Math.abs(same(y)) * .01);
      if (b.dataset.mode) { ways[id] = b.dataset.mode; draw(); el.querySelector(`[data-mode="${b.dataset.mode}"]`).focus({ preventScroll: true }); }
      else if ('fresh' in b.dataset) { PREP.gens[w.gen](); w = PREP.walks[id]; draw(); el.querySelector('[data-fresh]').focus({ preventScroll: true }); }
      else if ('open' in b.dataset) { b.nextElementSibling.hidden = false; b.remove(); }
      else if (b.dataset.try) verdict(el.querySelector(`.type[data-row="${b.dataset.try}"]`), true);
      else if (b.dataset.hint) { const x = el.querySelector(`.type[data-row="${b.dataset.hint}"]`); x.closest('li').querySelector('.verd').innerHTML = `<pre>${esc(K.hint(part(x)))}</pre>`; x.focus(); }
      else if ('grade' in b.dataset) { const x = el.querySelector('.type'), g = el.querySelector('.grade'), c = K.compare(x.value, K.source(w), K.langOf(w)); g.innerHTML = T(!x.value.trim() ? '<p>The page is empty. Type the program first.</p>' : `<p class="key">${c.good} of ${c.all} lines are right.</p>${c.good === c.all && c.out.length === c.all ? '<p>Everything is right. Type it once more tomorrow, without looking.</p>' : `<p>The check compares with the program of this lesson. Other names for your variables can also be right.</p>${K.gradeHTML(c)}`}`); }
      else if ('check' in b.dataset) { let n = 0; gaps.forEach(x => { const ok = near(x.value, x.dataset.a); if (ok) n++; x.classList.toggle('right', ok); x.classList.toggle('wrong', !ok); }); el.querySelector('.score').textContent = T(`${n} of ${gaps.length} correct.`); }
      else if ('answers' in b.dataset) gaps.forEach(x => { x.value = x.dataset.a; x.classList.remove('wrong'); });
      else if ('copy' in b.dataset) navigator.clipboard?.writeText(K.whole(w)).then(() => { b.textContent = T('Copied'); }, () => {});
    });
    draw();
  }

  // A function call with parameters that can be tapped
  const parAt = {};
  function mountFn(el) {
    const id = el.dataset.fn, st = parAt[id] ??= { i: 0, all: false }, draw = () => { el.innerHTML = T(K.fnHTML(id, st.i, st.all)); };
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const all = 'all' in b.dataset; if (all) st.all = !st.all; else st.i = +b.dataset.par; draw(); el.querySelector(all ? '[data-all]' : `[data-par="${st.i}"]`).focus({ preventScroll: true }); });
    draw();
  }

  // The bar keeps its place when a topic is opened. It moves only if the open topic would be out of sight, and then only as far as needed.
  const barAt = {};
  function subjectBar(s, cur, lab) {
    const old = bar.querySelector('nav[data-of]'), key = at(s, lab); if (old) barAt[old.dataset.of] = old.scrollLeft;
    drawBar(`<nav class="scroll" data-of="${key}" aria-label="${esc(s.name)} ${lab ? 'lab' : 'theory'} topics">${(cur && cur !== 'test' && onlyExtra() ? now(s, lab).filter(t => t.id === cur || PREP.focus[s.id + '-' + t.id]) : now(s, lab)).map(t => `<a href="#${s.id}-${t.id}" class="${t.id === cur ? 'on' : ''} ${done[s.id + '-' + t.id] ? 'done' : ''}" ${t.id === cur ? 'aria-current="page"' : ''}>${T(t.title)}</a>`).join('')}<a href="#${testId(s, lab)}" class="${cur === 'test' ? 'on' : ''}">${T(testName(lab, s))}</a></nav>`);
    const nav = bar.querySelector('nav'), on = bar.querySelector('.on'); nav.scrollLeft = barAt[key] || 0; if (!on) return;
    const a = on.getBoundingClientRect(), n = nav.getBoundingClientRect(), gap = Math.min(60, n.width / 6);
    if (a.left < n.left) nav.scrollLeft += a.left - n.left - gap; else if (a.right > n.right) nav.scrollLeft += a.right - n.right + gap;
  }

  function subject(s, lab) {
    const v = visible(s, lab), two = part(s, 1).length, out = lab ? [] : s.topics.filter(t => t.out), pp = paperOf(s, lab);
    const list = (s, lab, v) => `${v.length ? `<ol class="topics">${v.map(t => { const id = s.id + '-' + t.id; return `<li class="${done[id] ? 'done' : ''}"><a href="#${id}"><b>${T(t.title)}</b><span>${T(t.say)}</span></a>${tick(id, t)}</li>`; }).join('')}</ol>` : none()}<ol class="topics"><li><a href="#${testId(s, lab)}"><b>${T(testName(lab, s))}</b><span>${T(s.paper ? 'Fifteen random questions from the sample paper lessons.' : lab ? 'Fifteen random questions, only from the lab.' : 'Fifteen random questions, only from theory.')}</span></a></li></ol>`;
    document.title = s.name + (lab ? ' lab' : ''); subjectBar(s, '', lab);
    main.innerHTML = `<header class="hero"><h1>${s.name}</h1><p>${T(lab ? 'Lab exam practice' : s.intro)}</p>${halfBar(s, lab)}${two ? tabs(s.id, lab) : ''}${filterHTML(pp ? [s, pp] : [s], lab)}</header><div class="wrap"><div class="srcs">${SRC.subject(s.id, lab, now(s, lab).map(t => t.id))}</div>${SRC.more(s.id, lab, T)}${PREP.special[s.id] ? allLink(s, lab) : ''}${caseLink(s, lab)}${s.id === 'is' && !lab ? `<p class="alls"><a class="btn" href="#is-quiz4">${icon('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6.5"/>')}<span>${T('Quizzes and assignments: the topics')}</span></a></p>` : ''}${s.source && !lab ? `<details class="info"><summary aria-label="${T('About these notes')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7v.5"/></svg></summary><p>${T(s.source)}</p></details>` : ''}
      ${lab ? '' : sylLink(s)}${pp ? `<h2>${T('Sample paper for the lab exam')}</h2><p>${T(pp.source)}</p>${list(pp, false, visible(pp))}<h2>${T('Lab lessons')}</h2>` : ''}${list(s, lab, v)}${out.length ? `<details class="outs"><summary>${T('Not in this final')} (${out.length})</summary><div><ol class="topics">${out.map(t => `<li><a href="#${s.id}-${t.id}"><b>${T(t.title)}</b></a></li>`).join('')}</ol></div></details>` : ''}</div>`;
  }

  // The paper is in English, so the English answer always comes first. Roman Urdu explains it below.
  const examHTML = x => lang !== 'ur'
    ? `<details><summary>${x.q}${x.m ? ` <em>${x.m} marks</em>` : ''}</summary><div>${x.a}</div></details>`
    : `<details><summary><span lang="en">${x.q}</span>${x.m ? ` <em>${x.m} marks</em>` : ''}<span class="mean">${T(x.q)}</span></summary><div><p class="lab">${T('Write this in the paper')}</p><div lang="en">${x.a}</div><p class="lab">${T('What it means')}</p>${T(x.a.replace(/<pre[\s\S]*?<\/pre>/g, ''))}</div></details>`;
  const turn = (cls, href, word, title) => `<a class="turn ${cls}" href="${href}"><b>${T(word)}</b><span>${title}</span></a>`;

  function topic(s, t) {
    const id = s.id + '-' + t.id, lab = !!t.lab, list = t.out ? s.topics.filter(x => x.out) : now(s, lab), i = list.indexOf(t), sp = onlyExtra(), mine = x => !sp || PREP.focus[s.id + '-' + x.id], next = list.slice(i + 1).find(mine), prev = list.slice(0, i).reverse().find(mine), f = sp && PREP.focus[id];
    const exam = mode === 'case' ? [] : sp ? (f?.ask || []).map(k => t.exam[k]) : t.exam || [], home = sp ? '#' + allId(s, lab) : '';
    const label = () => T(done[id] ? 'Done. Click to undo' : 'I understand this topic');
    document.title = T(t.title); subjectBar(s, t.id, lab);
    main.innerHTML = `<header class="hero">${crumb(s, lab)}<h1>${T(t.title)}</h1><p>${T(t.say)}</p>${SRC.topic(s.id, t.id)}${halfBar(s, lab)}</header>
      <article class="wrap way-${mode}">${modeBar(s, lab)}${sp ? allLink(s, lab) : ''}${mode === 'case' ? caseLink(s, lab) + `<h2>${T('Case studies with this topic')}</h2>` + K.casesOf(t.id).map((c, i) => K.caseHTML(c, T, lang === 'ur', !i)).join('') : ''}${t.long && exam.length && mode !== 'pictures' ? `<p class="alls"><a class="btn" href="#${id}/answers">${icon('<path d="M5 3h10l4 4v14H5zM8 11h8M8 15h8"/>')}<span>${T('Detailed answers to write in the exam')}</span></a></p>` : ''}${t.easy ? T(t.easy) : ''}${t.easy && mode !== 'steps' ? `<details class="deep"><summary>${T('More detail, only if you have time')}</summary><div>` : ''}${mode === 'case' ? '' : T(lesson(s, t))}
      ${exam.length && mode !== 'pictures' ? `<section id="item-answers"><h2>${T('Exam questions with full answers')}</h2><p>${T('Write your own answer on paper first. Then open the model answer.')}</p>${exam.map(examHTML).join('')}</section>` : ''}${t.easy && mode !== 'steps' ? '</div></details>' : ''}
      ${t.quiz && !sp && mode !== 'pictures' && mode !== 'case' ? `<section><h2>${T('Check yourself')}</h2>${quizHTML(t.quiz, id)}</section>` : ''}
      ${mode === 'steps' ? `<div class="stepper"><span class="track"><i></i></span><button type="button" data-step="-1" aria-label="${T('Previous step')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b aria-live="polite"></b><button type="button" data-step="1">${T('Next step')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>` : ''}<div class="end">${prev ? turn('prev', `#${s.id}-${prev.id}`, 'Previous', T(prev.title)) : turn('prev', home || '#' + at(s, lab), 'Previous', T(sp ? sp.all : 'All topics'))}<button type="button" id="mark" aria-pressed="${!!done[id]}">${label()}</button>${next ? turn('next', `#${s.id}-${next.id}`, 'Next', T(next.title)) : turn('next', home || '#' + testId(s, lab), 'Next', T(sp ? sp.all : testName(lab, s)))}</div></article>`;
    main.querySelectorAll('.tool').forEach(mountTool); main.querySelectorAll('[data-fn]').forEach(mountFn); main.querySelectorAll('.walk').forEach(mountWalk);
    const q = main.querySelector('.quiz'); if (q) wireQuiz(q, t.quiz, id);
    if (mode === 'steps') stepper(id);
    const m = document.getElementById('mark'); m.addEventListener('click', () => { setDone(id, !done[id]); soft(); });
    soft = () => { m.textContent = label(); m.setAttribute('aria-pressed', !!done[id]); subjectBar(s, t.id, lab); };
  }
  // Five ways to read every lesson. The chosen one stays for every page. IS and PDC have one more, only for themselves.
  const MODES = [
    ['analogy', 'Analogy', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'],
    ['direct', 'No analogy', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>'],
    ['revision', 'Revision', '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],
    ['steps', 'Step by step', '<path d="M3 20h5v-5h5v-5h5V5h3"/>'],
    ['pictures', 'Only diagrams', '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M10 7h7.5v7M15 11.5l2.5 2.5 2.5-2.5"/>']
  ], icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  let base = load('prep-mode', 'direct'); if (!MODES.some(m => m[0] === base)) base = 'direct';
  let mode = base; const extraOn = load('prep-extra', {});
  // Case study: one more mode, only in the theory part of a subject that has cases
  const casesIn = (s, lab) => !lab && PREP.cases[s.id];
  const modesOf = (s, lab) => [...MODES, ...[PREP.special[s.id], casesIn(s, lab)].filter(Boolean).map(x => [x.mode, x.name, x.icon])];
  const onlyExtra = () => Object.values(PREP.special).find(x => x.mode === mode);
  const pickMode = (s, lab) => { const on = extraOn[s.id]; mode = on === 'case' ? (casesIn(s, lab) ? 'case' : base) : PREP.special[s.id] && on ? PREP.special[s.id].mode : base; };
  const caseLink = (s, lab) => { const x = casesIn(s, lab); return x ? `<p class="alls"><a class="btn" href="#${s.id}-cases">${icon(x.icon)}<span>${T(x.all)}</span> <b>${x.list.length}</b></a></p>` : ''; };
  const allId = (s, lab) => `${s.id}-${lab ? 'laball' : 'all'}`, extraTopics = (s, lab) => now(s, lab).filter(t => PREP.focus[s.id + '-' + t.id]);
  const allLink = (s, lab) => { const x = PREP.special[s.id], n = extraTopics(s, lab).reduce((n, t) => n + PREP.focus[s.id + '-' + t.id].items.length, 0); return n ? `<p class="alls"><a class="btn" href="#${allId(s, lab)}">${icon(x.icon)}<span>${T(x.all)}</span> <b>${n}</b></a></p>` : ''; };
  const stepAt = {};
  // The switch above all other modes: before the mids or after the mids. Both halves have the same modes below it.
  const HALVES = [['pre', 'Before mids', '<path d="M12 4v16M4 7h8M4 12h8M4 17h8"/><path d="M16 9l4 3-4 3" opacity=".35"/>'], ['post', 'After mids', '<path d="M12 4v16M12 7h8M12 12h8M12 17h8"/><path d="M8 9l-4 3 4 3" opacity=".35"/>']];
  const halfBar = (s, lab) => split(s) && !lab ? `<div class="halves" role="group" aria-label="${T('Before or after the mids?')}">${HALVES.map(([k, n, d]) => `<button type="button" data-half="${k}" data-of="${s.id}" aria-pressed="${(k === 'pre') === isPre(s)}">${icon(d)}<span>${T(n)}</span></button>`).join('')}</div>` : '';
  const modeBar = (s, lab) => `<div class="ways ${['', 'six', 'seven'][modesOf(s, lab).length - MODES.length]}" role="group" aria-label="${T('How should it be explained?')}">${modesOf(s, lab).map(([k, name, d]) => `<button type="button" data-way="${k}" aria-pressed="${k === mode}">${icon(d)}<span>${T(name)}</span></button>`).join('')}</div>`;
  // The lesson text for the chosen mode, still in English
  function lesson(s, t) {
    const x = PREP.extra[s.id + '-' + t.id], START = /<section class="start">[\s\S]*?<\/section>/, key = x.key ? `<p class="key">${x.key}</p>` : (t.html.match(START)?.[0].match(/<p class="key">[\s\S]*?<\/p>/) || [''])[0];
    if (mode === 'analogy' || mode === 'steps') return t.html;
    const box = document.createElement('template'); box.innerHTML = t.html;
    const all = q => [...box.content.querySelectorAll(q)].map(e => e.outerHTML).join(''), sp = onlyExtra();
    if (sp) return PREP.focus[s.id + '-' + t.id] ? K.direct(K.focusHTML(s.id + '-' + t.id, sp, all)) : `<p class="none big-n">${sp.none}</p>`;
    const facts = `<section class="start"><h2>The facts</h2>${x.plain.map(p => `<p>${p}</p>`).join('')}${key ? `<p class="lab">In one line</p>${key}` : ''}</section>`;
    if (mode === 'direct') { const pics = (t.html.match(START)?.[0].match(/<figure[\s\S]*<\/figure>/) || [''])[0]; return facts + pics + K.direct(t.html.replace(START, '')); }
    if (mode === 'pictures') return all('figure') + x.pics.filter(p => !t.html.includes(p)).join('');
    // Revision: facts, words, tables, step names, code from memory, mistakes
    const names = [...box.content.querySelectorAll('ol.steps')].filter(o => !o.closest('.proof')).map(o => `<ol class="steps short">${[...o.querySelectorAll(':scope > li > b')].map(e => `<li>${e.outerHTML}</li>`).join('')}</ol>`).join('');
    const keys = [...box.content.querySelectorAll('.key')].filter(e => !e.closest('.start')).map(e => e.outerHTML).join('');
    return K.direct(facts + keys + all('.words') + names + all('.tw') + all('.walk') + all('.trap'));
  }
  // Step by step: one small piece at a time, with a button for the next piece
  function stepper(id) {
    const art = main.querySelector('article'), nav = art.querySelector('.stepper'), end = art.querySelector('.end');
    let list, shells, n, at = stepAt[id] || 1;
    const collect = () => {
      const bits = [], add = e => { const kids = e.matches('ol.steps, ol.lines, .walk, section, ul, .words, .quiz') ? [...e.children] : []; if (e.matches('.ways, .end, .stepper')) return; if (!kids.length) return bits.push(e); e.matches('section, .walk, .quiz') ? kids.forEach(add) : kids.forEach(k => bits.push(k)); };
      [...art.children].forEach(add);
      // A heading or a small label always comes together with what follows it
      list = []; let hold = []; for (const e of bits) { hold.push(e); if (!e.matches('h2, h3, h4, .lab, .modes, .score, .tip, legend') && (e.textContent.trim() || e.children.length)) { list.push(hold); hold = []; } } if (hold.length) (list[list.length - 1] || []).push(...hold);
      n = list.length; shells = [...art.querySelectorAll('section, .walk, .quiz, ol, ul, dl')].filter(e => !e.closest('.end'));
    };
    const paintStep = () => {
      at = Math.max(1, Math.min(n, at)); stepAt[id] = at;
      list.forEach((l, i) => l.forEach(e => { e.classList.toggle('later', i >= at); e.classList.remove('nowstep'); }));
      for (const g of [shells, shells.slice().reverse()]) g.forEach(e => e.classList.toggle('later', !!e.children.length && [...e.children].every(c => c.classList.contains('later'))));
      if (at > 1) list[at - 1].forEach(e => { if (e.offsetHeight) e.classList.add('nowstep'); });
      nav.querySelector('i').style.width = 100 * at / n + '%'; nav.querySelector('b').textContent = `${at} / ${n}`;
      nav.querySelector('[data-step="-1"]').disabled = at < 2; nav.querySelector('[data-step="1"]').disabled = at >= n; end.classList.toggle('later', at < n);
    };
    // The new part starts a little below the top bar, so its first line is always on the screen
    const show = () => {
      const on = list[at - 1].filter(e => e.offsetHeight), top = Math.min(...on.map(e => e.getBoundingClientRect().top)), foot = Math.max(...on.map(e => e.getBoundingClientRect().bottom)), up = bar.offsetHeight + 24, room = nav.getBoundingClientRect().top - up;
      scrollTo({ top: scrollY + top - up - Math.max(0, (room - (foot - top)) / 2), behavior: calm() ? 'auto' : 'smooth' });
    };
    nav.addEventListener('click', e => {
      const b = e.target.closest('[data-step]'); if (!b) return; at += +b.dataset.step; paintStep(); show();
      if (+b.dataset.step > 0) list[at - 1].forEach(x => { x.classList.remove('fresh'); void x.offsetWidth; x.classList.add('fresh'); });
    });
    // A program that was drawn again (fill the blanks, from memory, …) has new parts: count again and show that whole program
    art.addEventListener('redrawn', e => { collect(); const last = list.reduce((m, l, i) => l.some(x => e.target.contains(x)) ? i + 1 : m, 0); if (last) at = last; paintStep(); });
    collect(); paintStep();
  }
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The game screen between two modes: panels close, the new mode lands, panels open
  let playing = null;
  function newMode(k, list, swap) {
    playing?.(); const n = list.findIndex(m => m[0] === k), [, name, d] = list[n], el = document.createElement('div');
    el.className = 'nm'; el.setAttribute('role', 'status');
    el.innerHTML = `<i class="p1"></i><i class="p2"></i><i class="p3"></i><div class="nm-in"><p class="nm-top">${T('New mode')}</p><div class="nm-badge">${Array.from({ length: 12 }, (_, i) => `<s style="--a:${i * 30}deg;--d:${i % 3 * 40}ms"></s>`).join('')}<div>${icon(d)}</div></div><p class="nm-name">${[...T(name)].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</p><div class="nm-lv">${list.map((_, i) => `<u class="${i === n ? 'on' : ''}"></u>`).join('')}</div></div>`;
    document.body.append(el); let swapped = false; const go = () => { if (!swapped) { swapped = true; swap(); } };
    const a = setTimeout(go, calm() ? 0 : 315), z = setTimeout(() => playing?.(), calm() ? 900 : 1425);
    playing = () => { clearTimeout(a); clearTimeout(z); playing = null; go(); el.remove(); };
    el.addEventListener('click', () => playing?.());
  }
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-way]'); if (!b || b.dataset.way === mode) return; const k = b.dataset.way;
    const s = subjects.find(x => location.hash.slice(1).startsWith(x.id + '-')), own = PREP.special[s.id]?.mode === k || k === 'case', lab = !!s.topics.find(t => s.id + '-' + t.id === location.hash.slice(1).split('/')[0])?.lab;
    newMode(k, modesOf(s, lab), () => { if (own) extraOn[s.id] = k === 'case' ? k : 1; else { delete extraOn[s.id]; base = k; save('prep-mode', base); } save('prep-extra', extraOn); mode = k; if (mode === 'steps') for (const x in stepAt) delete stepAt[x]; route(); const w = main.querySelector('.ways'); if (!w) return; scrollTo(0, w.getBoundingClientRect().top + scrollY - bar.offsetHeight - 8); w.querySelector(`[data-way="${mode}"]`).focus({ preventScroll: true }); });
  });
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-half]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
    const k = b.dataset.half, id = b.dataset.of, s = subjects.find(x => x.id === id), h = location.hash.slice(1), t = s.topics.find(t => h.split('/')[0] === id + '-' + t.id);
    newMode(k, HALVES, () => { half[id] = k; save('prep-half', half); quizzes = {}; if (t) location.hash = at(s, t.lab); else { const y = scrollY; route(); scrollTo(0, y); main.querySelector(`[data-half="${k}"]`).focus({ preventScroll: true }); } });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') playing?.(); });
  const setDone = (id, on) => { if (on) done[id] = 1; else delete done[id]; save('prep-done', done); APP.note('done', id, !!on); };

  function test(s, lab) {
    const mine = now(s, lab), all = mine.flatMap(t => (t.quiz || []).map(q => ({ ...q, more: [`#${s.id}-${t.id}`, t.title] }))), id = testId(s, lab) + (split(s) && !lab && isPre(s) ? '-pre' : ''), list = quizzes[id]?.list || shuffle(all).slice(0, 15), last = mine[mine.length - 1];
    document.title = s.name + (lab ? ' lab test' : ' test'); subjectBar(s, 'test', lab); soft = () => subjectBar(s, 'test', lab);
    main.innerHTML = `<header class="hero">${crumb(s, lab)}<h1>${T(testName(lab, s))}</h1><p>${T(`${list.length} questions picked at random from ${all.length}.`)}${best[id] ? ' ' + T(`Your best is ${best[id]}%.`) : ''}</p>${halfBar(s, lab)}</header><div class="wrap">${quizHTML(list, id)}<div class="end">${turn('prev', `#${s.id}-${last.id}`, 'Previous', T(last.title))}<button type="button" id="again">${T('New questions')}</button>${turn('next', '#' + at(s, lab), 'Next', T('All topics'))}</div></div>`;
    wireQuiz(main.querySelector('.quiz'), list, id);
    document.getElementById('again').addEventListener('click', () => { quizzes = {}; test(s, lab); scrollTo(0, 0); });
  }

  // Every sum or every program of one subject on one page, theory and lab apart
  function allPage(s, lab) {
    const x = PREP.special[s.id], list = extraTopics(s, lab), code = x.mode === 'code'; document.title = x.all; subjectBar(s, '', lab);
    const names = [...new Set(list.flatMap(t => PREP.focus[s.id + '-' + t.id].fns || []))];
    const sheet = code ? K.table(['Function', 'Job'], names.map(n => [`<code>${esc(n)}</code>`, PREP.fns[n].job])) : K.table(['Topic', 'Formula'], list.filter(t => PREP.focus[s.id + '-' + t.id].formula).map(t => [t.title, PREP.focus[s.id + '-' + t.id].formula]));
    main.innerHTML = `<header class="hero">${crumb(s, lab)}<h1>${T(x.all)}</h1><p>${T(`Every ${code ? 'program' : 'sum'} of the ${lab ? 'lab' : 'theory'} part. Open one to ${code ? 'read it line by line' : 'see the steps'}.`)}</p>${halfBar(s, lab)}${tabs2(s, lab)}</header><div class="wrap">
      ${list.map(t => `<section><h2>${T(t.title)}</h2><ol class="alist">${PREP.focus[s.id + '-' + t.id].items.map(w => `<li><a href="#${s.id}-${t.id}/${w}">${T(K.titleOf(w))}</a></li>`).join('')}</ol></section>`).join('')}
      <details class="item"><summary>${T(x.sheet)}</summary><div>${T(sheet)}</div></details></div>`;
  }
  // The topics of the quizzes and assignments, explained first. The 30 questions of Quiz 4 are closed at the end.
  function quiz4(s, item, open) {
    const id = 'is-quiz4', list = PREP.quiz4; document.title = 'Quizzes and assignments: the topics'; subjectBar(s, '', false);
    const part = (n, name) => `<h2 id="item-${n}">${T('Topics of ' + name)}</h2>${PREP.quizTopics.filter(t => t.quiz === n).map(t => `<details class="item" id="item-${t.key}" ${t.key === item ? 'open' : ''}><summary>${T(t.title)}</summary><div>${T(t.html)}<p><b>${T('Full lesson:')}</b> <a href="#is-${t.id}">${T(t.full)}</a></p></div></details>`).join('')}`;
    main.innerHTML = `<header class="hero">${crumb(s, false)}<h1>${T('Quizzes and assignments: the topics')}</h1><p>${T('Learn each topic first. The questions come at the end.')}</p></header><div class="wrap">${part(3, 'Quiz 3')}${part(4, 'Quiz 4')}${part('a2', 'Assignment 2')}${part('a3', 'Assignment 3')}
      <h2>${T('Now test yourself')}</h2>${[['quiz3', 'Quiz 3'], ['hw2', 'Assignment 2'], ['hw3', 'Assignment 3']].map(([k, n]) => `<p><a href="#is-cases/${k}">${T(n + ': read the story and the questions')}</a></p>`).join('')}<details class="item" id="item-questions" ${open ? 'open' : ''}><summary>${T('Open the 30 questions of Quiz 4')}</summary><div><p>${T('The questions and right answers are from the quiz. The wrong options and the reasons are written for this app.')}${best[id] ? ' ' + T(`Your best is ${best[id]}%.`) : ''}</p>${quizHTML(list, id)}<button type="button" id="again">${T('Start again')}</button></div></details>
      <div class="end">${turn('prev', '#is', 'Previous', T('All topics'))}${turn('next', '#is-cases', 'Next', T('All case studies'))}</div></div>`;
    wireQuiz(main.querySelector('.quiz'), list, id);
    document.getElementById('again').addEventListener('click', () => { quizzes = {}; quiz4(s, '', true); document.getElementById('item-questions').scrollIntoView(); });
  }
  // All case studies of one subject: the mid paper first, then the new ones
  function casePage(s) {
    const x = PREP.cases[s.id], part = (kind, title, note) => `<h2>${T(title)}</h2>${note ? `<p>${T(note)}</p>` : ''}${x.list.filter(c => c.kind === kind).map(c => K.caseHTML(c, T, lang === 'ur')).join('')}`;
    document.title = x.all; subjectBar(s, '', false);
    main.innerHTML = `<header class="hero">${crumb(s, false)}<h1>${T(x.all)}</h1><p>${T('Your mid paper, Quiz 3 and Assignments 2 and 3 with answers, and new practice cases in the same style.')}</p></header><div class="wrap">
      <details class="item"><summary>${T('How to answer a case study')}</summary><div>${T(K.steps(x.how))}</div></details>${part('mid', 'Your mid paper')}${part('hw', 'Quiz 3 and your assignments', 'The questions are your teacher’s. The answers are written for this app in short form, for the exam.')}${part('new', 'New cases in the same style', 'The new cases are practice. They are not the real final paper.')}</div>`;
  }
  const tabs2 = (s, lab) => `<nav class="tabs" aria-label="${T('Theory or lab')}">${['Theory', 'Lab'].map((w, k) => `<a href="#${allId(s, k)}" ${!!lab === !!k ? 'aria-current="page"' : ''}>${SECTION[k]}<span>${w}</span></a>`).join('')}</nav>`;

  function route() {
    const [h, item] = location.hash.slice(1).split('/'), k = h.indexOf('-'), sid = k < 0 ? h : h.slice(0, k), tid = k < 0 ? '' : h.slice(k + 1);
    soft = null; if (APP.pages[sid]) return APP.pages[sid](tid);
    const s = subjects.find(x => x.id === sid);
    if (!s) return home(tid === 'lab');
    if (item && tid !== 'cases' && PREP.special[s.id] && (!extraOn[s.id] || extraOn[s.id] === 'case')) { extraOn[s.id] = 1; save('prep-extra', extraOn); }
    if (s.paper && !s.topics.some(t => t.id === tid) && tid !== 'test') return subject(subjects.find(x => x.id === 'ai'), true);
    pickMode(s, !!s.topics.find(t => t.id === tid)?.lab); const two = part(s, 1).length;
    if (tid === 'syllabus' && s.syllabus) return sylPage(s);
    if (PREP.special[s.id] && (tid === 'all' || tid === 'laball')) return allPage(s, tid === 'laball');
    if (tid === 'cases' && casesIn(s)) { casePage(s); const c = item && document.getElementById('item-' + item); if (c) c.open = true; return; }
    if (sid === 'is' && tid === 'quiz4') return quiz4(s, item);
    if (!tid || tid === 'lab') return subject(s, tid === 'lab' && two);
    if (tid === 'test' || (tid === 'labtest' && two)) return test(s, tid === 'labtest');
    const t = s.topics.find(x => x.id === tid); if (t && !t.lab && split(s) && !!t.pre !== isPre(s)) { half[s.id] = t.pre ? 'pre' : 'post'; save('prep-half', half); }
    t ? topic(s, t) : subject(s);
    const open = item && document.getElementById('item-' + item); if (open) main.querySelectorAll('.item[id]').forEach(e => { e.open = e === open; });
  }
  // A link to one sum or program lands exactly there
  const land = () => { const x = document.getElementById('item-' + location.hash.split('/')[1]); x ? x.scrollIntoView() : scrollTo(0, 0); };
  main.addEventListener('change', e => { const k = e.target.dataset?.date; if (!k) return; dates[k] = e.target.value; save('prep-dates', dates); APP.note('date', k, dates[k]); document.getElementById('left-' + k).textContent = T(daysLeft(dates[k])); });
  main.addEventListener('change', e => {
    const id = e.target.dataset?.tick; if (!id) return; setDone(id, e.target.checked); const y = scrollY; route(); scrollTo(0, y);
    (main.querySelector(`[data-tick="${id}"]`) || main.querySelector(`[data-show="${show}"]`)).focus({ preventScroll: true });
  });
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-show]'); if (!b) return; show = b.dataset.show; save('prep-show', show); const y = scrollY; route(); scrollTo(0, y);
    main.querySelector(`[data-show="${show}"]`).focus({ preventScroll: true });
  });
  const fontList = on => { const l = bar.querySelector('.fonts'), b = bar.querySelector('[data-font-btn]'); if (!l) return; if (on) getFonts(FONTS); l.hidden = !on; b.setAttribute('aria-expanded', on); };
  addEventListener('click', e => { if (!e.target.closest('.fonts, [data-font-btn]')) fontList(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && bar.querySelector('.fonts:not([hidden])')) { fontList(false); bar.querySelector('[data-font-btn]').focus(); } });
  bar.addEventListener('click', e => {
    const fb = e.target.closest('[data-font-btn]'), fx = e.target.closest('[data-font]');
    if (fb) fontList(bar.querySelector('.fonts').hidden);
    if (fx) { font = fx.dataset.font; save('prep-font', font); setFont(); bar.querySelectorAll('[data-font]').forEach(b => b.setAttribute('aria-pressed', b === fx)); }
    const l = e.target.closest('[data-lang]'), t = e.target.closest('[data-theme-btn]');
    if (t) { theme = isDark() ? 'light' : 'dark'; save('prep-theme', theme); paint(); t.textContent = T(isDark() ? 'Light theme' : 'Dark theme'); }
    if (l && l.dataset.lang !== lang) {
      // Stay at the same paragraph after the words change
      const spots = () => [...main.querySelectorAll('.wrap > *, .wrap > section > *, .subj, fieldset')], h = bar.offsetHeight, a = spots(), i = a.findIndex(x => x.getBoundingClientRect().bottom > h), top = i < 0 ? 0 : a[i].getBoundingClientRect().top, opened = [...main.querySelectorAll('details')].map(d => d.open), start = scrollY < 40;
      lang = l.dataset.lang; save('prep-lang', lang); paint(); route();
      main.querySelectorAll('details').forEach((d, k) => { d.open = opened[k]; });
      const x = spots()[i]; if (start) scrollTo(0, 0); else if (x) scrollBy(0, x.getBoundingClientRect().top - top);
      bar.querySelector(`[data-lang="${lang}"]`).focus({ preventScroll: true });
    }
  });
  addEventListener('hashchange', () => { quizzes = {}; route(); land(); });
  paint(); route(); if (location.hash.includes('/')) land();
}
