// Student accounts: username and password, and progress saved online with Supabase.
// With no values in cloud-config.js this file does nothing and the app works as before.
(function () {
  const C = window.CLOUD || {};
  if (!/^https?:$/.test(location.protocol) || !C.url || !C.key) return;
  if (/^sb_secret_/.test(C.key)) { console.error('cloud-config.js holds a SECRET key. Remove it, delete that key in Supabase, and use the publishable key.'); return; }
  const { T, load, save, done, best, dates, subjects, count } = APP, { esc } = K, main = document.getElementById('main');
  // Supabase wants an email, so a username gets this ending. No email is ever sent to it.
  const END = '@maaz-akram.vercel.app', mailOf = u => u.toLowerCase() + END, nameOf = u => u.email.replace(END, '');
  const t = s => T(K.b(s));
  let db = null, user = null, state = 'loading', owner = load('prep-owner', ''), queue = load('prep-queue', {}), busy = false, timer = 0, saved = 'yes', email = '', notice = null, from = '';
  const go = h => { if (location.hash === '#' + h) APP.route(); else location.hash = h; };
  const say = (page, text, bad) => { notice = { page, text, bad }; };

  // ---------- Progress ----------
  // Highlights and drawings live in prep-ink-<page>. The waiting list holds only the time of the change, not a second copy.
  const INK = 'prep-ink-', inkPages = () => Object.keys(localStorage).filter(k => k.startsWith(INK)).map(k => k.slice(INK.length)).filter(k => /^[a-z0-9-]{1,40}$/.test(k));
  const ink = p => { const x = load(INK + p, null) || {}; return { h: x.h || [], d: x.d || [] }; };
  const setInk = (p, x) => { if (x && (x.h?.length || x.d?.length)) save(INK + p, x); else localStorage.removeItem(INK + p); };
  const join = (a, b) => { const seen = new Set(a.map(x => JSON.stringify(x))); return a.concat(b.filter(x => !seen.has(JSON.stringify(x)))); };
  const wipe = () => { for (const p of inkPages()) localStorage.removeItem(INK + p); for (const o of [done, best, dates, queue]) for (const k in o) delete o[k]; owner = ''; keep(); save('prep-owner', ''); save('prep-queue', queue); };
  const keep = () => { save('prep-done', done); save('prep-best', best); save('prep-dates', dates); };
  const put = (kind, item, v) => { if (kind === 'done') { if (v) done[item] = 1; else delete done[item]; } else if (kind === 'best') best[item] = v; else if (v) dates[item] = v; else delete dates[item]; };
  const later = ms => { clearTimeout(timer); timer = setTimeout(push, ms); };
  const mark = s => { saved = s; const el = document.getElementById('saved'); if (el) el.innerHTML = savedText(); };

  // Every tick, score and date goes in a waiting list first, so nothing is lost without internet
  APP.note = (kind, item, value) => { if (!owner || !/^[a-z0-9-]{1,40}$/.test(item)) return; queue[kind + '|' + item] = value; save('prep-queue', queue); mark('wait'); later(800); };
  async function push() {
    if (!user || owner !== user.id || busy) return;
    const who = user.id, sent = { ...queue }, all = Object.keys(sent), drawn = all.filter(k => k.startsWith('marks|')), keys = all.filter(k => !k.startsWith('marks|')); if (!all.length) return mark('yes');
    busy = true;
    const put1 = rows => db.from('progress').upsert(rows, { onConflict: 'user_id,kind,item' });
    const { error } = keys.length ? await put1(keys.map(k => { const [kind, item] = k.split('|'); return { user_id: who, kind, item, value: sent[k] }; })) : {};
    // Marks go one page at a time, after the ticks. A problem with one drawing must not stop the ticks.
    let left = false;
    if (!error) for (const k of drawn) {
      if (owner !== who) break;
      const item = k.slice(6), r = await put1([{ user_id: who, kind: 'marks', item, value: ink(item) }]);
      if (r.error) { left = true; console.warn('Marks not saved online:', item, r.error.code, r.error.message); } else keys.push(k);
    }
    busy = false; if (owner !== who) return;
    if (error) { mark('no'); return later(20000); }
    here3();
    for (const k of keys) if (queue[k] === sent[k]) delete queue[k];
    save('prep-queue', queue); if (left) { mark('no'); return later(120000); } if (Object.keys(queue).length) return push(); mark('yes');
  }
  // Tells the database that this student is still here. Accounts not opened for 3 days are deleted.
  let told = 0;
  const here3 = () => { if (!user || Date.now() - told < 36e5) return; told = Date.now(); db.rpc('i_am_here').then(({ error }) => { if (error) told = 0; }); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) here3(); });
  async function pull() {
    const who = user.id; here3();
    if (owner && owner !== who) wipe(); // Another student used this browser. Their ticks must not mix.
    if (owner) await push();
    const { data, error } = await db.from('progress').select('kind,item,value');
    if (!user || user.id !== who) return;
    if (error) { mark('no'); setTimeout(() => { if (user && user.id === who) pull(); }, 20000); return; }
    const online = Object.fromEntries(data.map(r => [r.kind + '|' + r.item, r.value]));
    for (const p of inkPages()) { const k = 'marks|' + p, on = online[k]; // Marks that are not in the account yet
      if (!on) queue[k] ??= Date.now();
      else if (!owner) { const x = ink(p); setInk(p, { h: join(on.h || [], x.h), d: join(on.d || [], x.d) }); queue[k] = Date.now(); }
    }
    save('prep-queue', queue);
    if (!owner) { // Ticks made before signing in go into the account
      for (const k in done) if (online['done|' + k] !== true) queue['done|' + k] = true;
      for (const k in best) if (!(online['best|' + k] >= best[k])) queue['best|' + k] = best[k];
      for (const k in dates) if (dates[k] && !online['date|' + k]) queue['date|' + k] = dates[k];
      owner = who; save('prep-owner', owner); save('prep-queue', queue);
    }
    for (const o of [done, best, dates]) for (const k in o) delete o[k];
    for (const [k, v] of Object.entries({ ...online, ...queue })) { const i = k.indexOf('|'); if (k.startsWith('marks|')) { if (!(k in queue)) setInk(k.slice(6), v); } else put(k.slice(0, i), k.slice(i + 1), v); }
    keep(); APP.refresh(); push();
  }
  addEventListener('online', () => later(500));

  // ---------- Messages ----------
  const WORDS = {
    invalid_credentials: 'The username or the password is wrong.¦Username ya password ghalat hai.',
    user_already_exists: 'This username is taken. Choose another one, or sign in.¦Yeh username kisi aur ka hai. Doosra chuno, ya sign in karo.',
    weak_password: 'This password is too easy. Use at least 8 characters, with letters and numbers.¦Yeh password bohat aasan hai. Kam az kam 8 characters likho, letters aur numbers dono.',
    same_password: 'This is your old password. Choose a different one.¦Yeh aap ka purana password hai. Koi aur chuno.',
    email_address_invalid: 'This username does not work. Choose another one.¦Yeh username nahi chalta. Doosra chuno.',
    not_open: 'New accounts are not open yet. Your ticks are still saved in this browser.¦Naye accounts abhi khule nahi. Tumhare ticks is browser mein save hain.',
    over_request_rate_limit: 'Too many tries. Wait 5 minutes, then try again.¦Bohat zyada koshish ho gayi. 5 minute ruko, phir try karo.',
    signup_disabled: 'New accounts are closed right now.¦Naye accounts abhi band hain.',
    session_expired: 'You were signed out. Sign in again.¦Aap sign out ho gaye the. Dobara sign in karo.',
    network: 'No connection. Check your internet, then try again.¦Connection nahi hai. Internet check karo, phir try karo.',
    other: 'Something went wrong. Try again in a minute.¦Kuch masla ho gaya. Ek minute baad try karo.'
  };
  WORDS.email_exists = WORDS.user_already_exists; WORDS.validation_failed = WORDS.email_address_invalid; WORDS.session_not_found = WORDS.refresh_token_not_found = WORDS.session_expired;
  const why = e => { console.warn('Account:', e.code || e.name, e.message); return WORDS[e.code] || (e.name === 'AuthRetryableFetchError' ? WORDS.network : e.name === 'AuthSessionMissingError' ? WORDS.session_expired : e.status === 429 ? WORDS.over_request_rate_limit : WORDS.other); };
  const savedText = () => t({ yes: 'All your progress is saved online.¦Aap ki saari progress online save hai.', wait: 'Saving…¦Save ho raha hai…', no: 'Not saved online yet. It is safe on this device and will be sent again by itself.¦Abhi online save nahi hua. Yeh is device par mehfooz hai aur khud dobara bheja jayega.' }[saved]);

  // ---------- Pages ----------
  const USER = () => `<label>${t('Username¦Username')}<input type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" title="a-z, 0-9, _" value="${esc(email)}"></label>`;
  const PASS = (label, fresh) => `<label>${t(label)}<input type="password" name="password" autocomplete="${fresh ? 'new' : 'current'}-password" required ${fresh ? 'minlength="8"' : ''} maxlength="72"></label>${fresh ? `<p class="hint">${t('At least 8 characters.¦Kam az kam 8 characters.')}</p>` : ''}<label class="tick"><input type="checkbox" data-see><span>${t('Show the password¦Password dikhao')}</span></label>`;
  const SEND = s => `<button type="submit" class="go">${t(s)}</button><p class="msg" role="alert"></p>`;
  const links = (...a) => `<p class="more">${a.map(([h, s]) => `<a href="#${h}">${t(s)}</a>`).join('')}</p>`;
  const page = (title, intro, body) => { document.title = t(title); main.innerHTML = `<header class="hero"><h1>${t(title)}</h1>${intro ? `<p>${t(intro)}</p>` : ''}</header><div class="wrap acct">${body}</div>`; };

  const FORMS = {
    in: {
      html: () => page('Sign in¦Sign in', 'Your ticks, scores and exam dates open on any phone or computer.¦Aap ke ticks, scores aur exam ki tareekhen kisi bhi phone ya computer par khulengi.', `<form data-form="in">${USER()}${PASS('Password¦Password')}${SEND('Sign in¦Sign in')}</form>${links(['account-new', 'Create a new account¦Naya account banao'])}`),
      run: f => db.auth.signInWithPassword({ email: mailOf(email), password: f.password.value })
    },
    new: {
      html: () => page('Create an account¦Account banao', 'It is free. You can also study without an account.¦Yeh free hai. Aap account ke baghair bhi parh sakte ho.', `<form data-form="new">${USER()}<p class="hint">${t('3 to 20 letters, numbers or _. No spaces.¦3 se 20 letters, numbers ya _. Space nahi.')}</p>${PASS('Choose a password¦Password chuno', 1)}${SEND('Create my account¦Mera account banao')}</form><p class="hint">${t('Write your password down. There is no email, so you cannot get a new one if you forget it. We save your username, the topics you finish, your quiz scores, your exam dates, your highlights and your drawings. Your password is stored scrambled, so nobody can read it. If you do not open the app for 3 days, your account and progress are deleted.¦Password kahin likh lo. Email nahi hai, is liye bhool gaye to naya nahi milega. Hum aap ka username, khatam kiye hue topics, quiz scores, exam ki tareekhen, highlights aur drawings save karte hain. Password scrambled save hota hai, is liye koi usay parh nahi sakta. Agar aap 3 din tak app nahi kholte to account aur progress delete ho jate hain.')}</p>${links(['account', 'I already have an account¦Mera account pehle se hai'])}`),
      run: async f => {
        const x = await (await fetch(C.url + '/auth/v1/settings', { headers: { apikey: C.key } })).json();
        if (!x.mailer_autoconfirm) return { error: { code: 'not_open' } }; // "Confirm email" must be off in Supabase
        return db.auth.signUp({ email: mailOf(email), password: f.password.value });
      },
    },
    password: {
      html: () => page('Choose a new password¦Naya password chuno', '', `<p>${t('Account:¦Account:')} <b>${esc(nameOf(user))}</b></p><form data-form="password"><input type="text" name="user" autocomplete="username" value="${esc(nameOf(user))}" hidden>${PASS('New password¦Naya password', 1)}${SEND('Save the new password¦Naya password save karo')}</form>${links(['account', 'My account¦Mera account'])}`),
      run: f => db.auth.updateUser({ password: f.password.value }),
      ok: () => { db.auth.signOut({ scope: 'others' }).catch(() => {}); say('', 'Your new password is saved.¦Aap ka naya password save ho gaya.'); go('account'); }
    }
  };

  function mine() {
    const all = subjects.reduce((n, s) => n + APP.part(s).length + APP.part(s, 1).length, 0), d = subjects.reduce((n, s) => n + count(s) + count(s, 1), 0);
    page('My account¦Mera account', '', `<p>${t('Signed in as¦Sign in hai:')} <b>${esc(nameOf(user))}</b></p><p id="saved" aria-live="polite">${savedText()}</p>
      <h2>${t('My progress¦Meri progress')}</h2><p class="big-n">${T(`${d} of ${all} topics done`)}</p>
      <div class="bars">${subjects.filter(s => !s.paper).map(s => { const pp = subjects.find(x => x.paper); return [0, 1].filter(k => APP.part(s, k).length).map(k => { const also = k && s.id === 'ai' && pp, n = count(s, k) + (also ? count(pp) : 0), len = APP.part(s, k).length + (also ? APP.part(pp).length : 0), b = best[s.id + (k ? '-labtest' : '-test')]; return `<div class="bl"><a href="#${s.id}${k ? '-lab' : ''}">${s.name} · ${k ? 'Lab' : 'Theory'}</a>${b ? `<br><span>${T(`Best test: ${b}%`)}</span>` : ''}</div><div class="bt"><span style="width:${100 * n / len}%"></span></div><div class="bv">${n}/${len}</div>`; }).join(''); }).join('')}</div>
      <div class="modes"><a class="btn" href="#account-password">${t('Change password¦Password badlo')}</a><button type="button" data-out>${t('Sign out¦Sign out')}</button></div><p class="msg" role="alert"></p>`);
  }
  UR.add({}, { 'Best test: #%': 'Sab se acha test: #%' });

  APP.pages.account = tid => {
    APP.bar();
    if (state === 'loading') return page('My account¦Mera account', '', `<p>${t('Loading…¦Khul raha hai…')}</p>`);
    if (state === 'broken') return page('My account¦Mera account', '', `<p class="bad">${t(WORDS.network)}</p><button type="button" onclick="location.reload()">${t('Reload¦Reload')}</button>`);
    if (user) tid === 'password' ? FORMS.password.html() : mine();
    else FORMS[tid === 'new' ? tid : 'in'].html();
    if (notice && notice.page === (tid || '')) main.querySelector('.wrap').insertAdjacentHTML('afterbegin', `<p class="${notice.bad ? 'trap' : 'key'}" role="status">${t(notice.text)}</p>`); else notice = null;
  };
  APP.acct = () => { const at = location.hash.startsWith('#account'); return `<a href="#account" class="who" ${at ? 'aria-current="page"' : ''}>${user ? t('My account¦Mera account') : t('Sign in¦Sign in')}</a>`; };

  main.addEventListener('input', e => { if (e.target.name === 'username') email = e.target.value.trim(); });
  main.addEventListener('change', e => { if ('see' in e.target.dataset) e.target.closest('form').password.type = e.target.checked ? 'text' : 'password'; });
  main.addEventListener('submit', async e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    const F = FORMS[f.dataset.form], b = f.querySelector('.go'), m = f.querySelector('.msg'); if (b.disabled) return;
    if (f.dataset.form !== 'password' && f.username) email = f.username.value.trim();
    b.disabled = true; m.className = 'msg'; m.innerHTML = t('Please wait…¦Intezar karo…');
    let r; try { r = await F.run(f); } catch (x) { r = { error: x }; }
    b.disabled = false;
    if (r.error) {
      m.className = 'msg bad'; m.innerHTML = t(why(r.error)); return;
    }
    const s = F.ok && F.ok(r); m.innerHTML = typeof s === 'string' ? t(s) : '';
  });
  main.addEventListener('click', async e => {
    const b = e.target.closest('[data-out]'); if (!b) return;
    const m = main.querySelector('.msg'); b.disabled = true; await push();
    if (Object.keys(queue).length && !b.dataset.sure) { b.disabled = false; b.dataset.sure = 1; m.className = 'msg bad'; m.innerHTML = t('Some progress is not saved online yet. If you sign out now, you lose it. Press Sign out again to do it anyway.¦Kuch progress abhi online save nahi hui. Abhi sign out kiya to woh khatam ho jayegi. Phir bhi karna hai to Sign out dobara dabao.'); return; }
    const was = owner; save('prep-owner', '');
    const { error } = await db.auth.signOut({ scope: 'local' });
    if (error) { save('prep-owner', was); b.disabled = false; m.className = 'msg bad'; m.innerHTML = t(why(error)); return; }
    user = null; wipe(); say('', 'You are signed out. This device no longer shows your progress. It is safe in your account.¦Aap sign out ho gaye. Is device par ab aap ki progress nahi dikhegi. Woh aap ke account mein mehfooz hai.'); go('account');
  });
  addEventListener('hashchange', () => { if (!/^#(account|$)/.test(location.hash)) from = location.hash.slice(1); });

  // ---------- Start ----------
  if (!/^#?(account|$)/.test(location.hash)) from = location.hash.slice(1);
  APP.refresh();
  const js = document.createElement('script'); js.src = 'supabase.js'; js.dataset.cloud = 1;
  js.onerror = () => { state = 'broken'; APP.refresh(); };
  js.onload = () => {
    db = supabase.createClient(C.url, C.key, { auth: { flowType: 'implicit' } });
    db.auth.onAuthStateChange((event, session) => setTimeout(() => {
      const next = session && session.user, first = state === 'loading'; state = 'ready';
      if (event === 'SIGNED_OUT') { if (!user) return; user = null; if (owner && !load('prep-owner', '')) wipe(); return APP.refresh(); }
      const changed = (next && next.id) !== (user && user.id);
      if (next) user = next;
      if (changed && !first && location.hash.startsWith('#account')) go(from || 'home');
      if (changed) pull();
      if (first || changed) APP.refresh();
    }, 0));
  };
  document.head.append(js);
})();
