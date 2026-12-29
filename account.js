// Student accounts: create, sign in, forgot password, and progress saved online with Supabase.
// With no values in cloud-config.js this file does nothing and the app works as before.
(function () {
  const C = window.CLOUD || {};
  if (!/^https?:$/.test(location.protocol) || !C.url || !C.key) return;
  if (/^sb_secret_/.test(C.key)) { console.error('cloud-config.js holds a SECRET key. Remove it, delete that key in Supabase, and use the publishable key.'); return; }
  const { T, load, save, done, best, dates, subjects, count } = APP, { esc } = K, main = document.getElementById('main');
  const t = s => T(K.b(s)), here = location.origin + location.pathname;
  let db = null, user = null, state = 'loading', owner = load('prep-owner', ''), queue = load('prep-queue', {}), busy = false, timer = 0, saved = 'yes', email = '', notice = null, from = '';
  const go = h => { if (location.hash === '#' + h) APP.route(); else location.hash = h; };
  const say = (page, text, bad) => { notice = { page, text, bad }; };

  // ---------- Progress ----------
  const wipe = () => { for (const o of [done, best, dates, queue]) for (const k in o) delete o[k]; owner = ''; keep(); save('prep-owner', ''); save('prep-queue', queue); };
  const keep = () => { save('prep-done', done); save('prep-best', best); save('prep-dates', dates); };
  const put = (kind, item, v) => { if (kind === 'done') { if (v) done[item] = 1; else delete done[item]; } else if (kind === 'best') best[item] = v; else if (v) dates[item] = v; else delete dates[item]; };
  const later = ms => { clearTimeout(timer); timer = setTimeout(push, ms); };
  const mark = s => { saved = s; const el = document.getElementById('saved'); if (el) el.innerHTML = savedText(); };

  // Every tick, score and date goes in a waiting list first, so nothing is lost without internet
  APP.note = (kind, item, value) => { if (!owner) return; queue[kind + '|' + item] = value; save('prep-queue', queue); mark('wait'); later(800); };
  async function push() {
    if (!user || owner !== user.id || busy) return;
    const who = user.id, sent = { ...queue }, keys = Object.keys(sent); if (!keys.length) return mark('yes');
    busy = true;
    const { error } = await db.from('progress').upsert(keys.map(k => { const [kind, item] = k.split('|'); return { user_id: who, kind, item, value: sent[k] }; }), { onConflict: 'user_id,kind,item' });
    busy = false; if (owner !== who) return;
    if (error) { mark('no'); return later(20000); }
    here3();
    for (const k of keys) if (queue[k] === sent[k]) delete queue[k];
    save('prep-queue', queue); if (Object.keys(queue).length) return push(); mark('yes');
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
    if (!owner) { // Ticks made before signing in go into the account
      for (const k in done) if (online['done|' + k] !== true) queue['done|' + k] = true;
      for (const k in best) if (!(online['best|' + k] >= best[k])) queue['best|' + k] = best[k];
      for (const k in dates) if (dates[k] && !online['date|' + k]) queue['date|' + k] = dates[k];
      owner = who; save('prep-owner', owner); save('prep-queue', queue);
    }
    for (const o of [done, best, dates]) for (const k in o) delete o[k];
    for (const [k, v] of Object.entries({ ...online, ...queue })) { const i = k.indexOf('|'); put(k.slice(0, i), k.slice(i + 1), v); }
    keep(); APP.refresh(); push();
  }
  addEventListener('online', () => later(500));

  // ---------- Messages ----------
  const WORDS = {
    invalid_credentials: 'The email or the password is wrong.¦Email ya password ghalat hai.',
    email_not_confirmed: 'First open the email that we sent you and press the link in it.¦Pehle woh email kholo jo humne bheji hai aur us ka link dabao.',
    user_already_exists: 'This email already has an account. Sign in, or press "Forgot password".¦Is email ka account pehle se hai. Sign in karo, ya "Password bhool gaye" dabao.',
    weak_password: 'This password is too easy. Use at least 8 characters, with letters and numbers.¦Yeh password bohat aasan hai. Kam az kam 8 characters likho, letters aur numbers dono.',
    same_password: 'This is your old password. Choose a different one.¦Yeh aap ka purana password hai. Koi aur chuno.',
    email_address_invalid: 'This email address is not correct. Check the spelling.¦Yeh email address sahi nahi. Spelling check karo.',
    email_address_not_authorized: 'The site cannot send emails yet. Tell the person who runs this site.¦Site abhi email nahi bhej sakti. Site chalane wale ko batao.',
    over_email_send_rate_limit: 'Too many emails were sent. Wait one hour, then try again.¦Bohat zyada emails ja chuki hain. Ek ghanta ruko, phir try karo.',
    over_request_rate_limit: 'Too many tries. Wait 5 minutes, then try again.¦Bohat zyada koshish ho gayi. 5 minute ruko, phir try karo.',
    signup_disabled: 'New accounts are closed right now.¦Naye accounts abhi band hain.',
    session_expired: 'You were signed out. Sign in again.¦Aap sign out ho gaye the. Dobara sign in karo.',
    network: 'No connection. Check your internet, then try again.¦Connection nahi hai. Internet check karo, phir try karo.',
    other: 'Something went wrong. Try again in a minute.¦Kuch masla ho gaya. Ek minute baad try karo.',
    old_link: 'This email link is old or was already used. Ask for a new one.¦Yeh email link purana hai ya pehle use ho chuka hai. Naya link mangwao.'
  };
  WORDS.email_exists = WORDS.user_already_exists; WORDS.validation_failed = WORDS.email_address_invalid; WORDS.session_not_found = WORDS.refresh_token_not_found = WORDS.session_expired;
  const why = e => { console.warn('Account:', e.code || e.name, e.message); return WORDS[e.code] || (e.name === 'AuthRetryableFetchError' ? WORDS.network : e.name === 'AuthSessionMissingError' ? WORDS.session_expired : e.status === 429 ? WORDS.over_request_rate_limit : WORDS.other); };
  const savedText = () => t({ yes: 'All your progress is saved online.¦Aap ki saari progress online save hai.', wait: 'Saving…¦Save ho raha hai…', no: 'Not saved online yet. It is safe on this device and will be sent again by itself.¦Abhi online save nahi hua. Yeh is device par mehfooz hai aur khud dobara bheja jayega.' }[saved]);

  // ---------- Pages ----------
  const MAIL = () => `<label>${t('Email¦Email')}<input type="email" name="email" autocomplete="email" required maxlength="200" value="${esc(email)}"></label>`;
  const PASS = (label, fresh) => `<label>${t(label)}<input type="password" name="password" autocomplete="${fresh ? 'new' : 'current'}-password" required ${fresh ? 'minlength="8"' : ''} maxlength="72"></label>${fresh ? `<p class="hint">${t('At least 8 characters.¦Kam az kam 8 characters.')}</p>` : ''}<label class="tick"><input type="checkbox" data-see><span>${t('Show the password¦Password dikhao')}</span></label>`;
  const SEND = s => `<button type="submit" class="go">${t(s)}</button><p class="msg" role="alert"></p>`;
  // The Google button shows only after Google is switched on in Supabase
  let google = false;
  const GOOGLE = () => google ? `<button type="button" class="google" data-google>${t('Continue with Google¦Google se jari rakho')}</button><p class="hint">${t('Or use your email:¦Ya apna email use karo:')}</p>` : '';
  const links = (...a) => `<p class="more">${a.map(([h, s]) => `<a href="#${h}">${t(s)}</a>`).join('')}</p>`;
  const page = (title, intro, body) => { document.title = t(title); main.innerHTML = `<header class="hero"><h1>${t(title)}</h1>${intro ? `<p>${t(intro)}</p>` : ''}</header><div class="wrap acct">${body}</div>`; };

  const FORMS = {
    in: {
      html: () => page('Sign in¦Sign in', 'Your ticks, scores and exam dates open on any phone or computer.¦Aap ke ticks, scores aur exam ki tareekhen kisi bhi phone ya computer par khulengi.', `${GOOGLE()}<form data-form="in">${MAIL()}${PASS('Password¦Password')}${SEND('Sign in¦Sign in')}</form>${links(['account-new', 'Create a new account¦Naya account banao'], ['account-forgot', 'Forgot password¦Password bhool gaye'])}`),
      run: f => db.auth.signInWithPassword({ email, password: f.password.value })
    },
    new: {
      html: () => page('Create an account¦Account banao', 'It is free. You can also study without an account.¦Yeh free hai. Aap account ke baghair bhi parh sakte ho.', `${GOOGLE()}<form data-form="new">${MAIL()}${PASS('Choose a password¦Password chuno', 1)}${SEND('Create my account¦Mera account banao')}</form><p class="hint">${t('We save your email, the topics you finish, your quiz scores and your exam dates. Your password is stored scrambled, so nobody can read it. If you do not open the app for 3 days, your account and progress are deleted.¦Hum aap ka email, khatam kiye hue topics, quiz scores aur exam ki tareekhen save karte hain. Password scrambled save hota hai, is liye koi usay parh nahi sakta. Agar aap 3 din tak app nahi kholte to account aur progress delete ho jate hain.')}</p>${links(['account', 'I already have an account¦Mera account pehle se hai'])}`),
      run: f => db.auth.signUp({ email, password: f.password.value, options: { emailRedirectTo: here } }),
      ok: r => { if (!r.data.session) go('account-sent'); }
    },
    sent: {
      html: () => page('Check your email¦Apni email check karo', '', `<p>${t('We sent a link to this address:¦Humne is address par link bheja hai:')}</p><p class="key">${esc(email)}</p><p>${t('Open the email and press the link. If you cannot see it, look in Spam.¦Email kholo aur link dabao. Nazar na aaye to Spam mein dekho.')}</p><p>${t('No email at all? Maybe this address already has an account. Then sign in, or press "Forgot password".¦Email bilkul nahi aayi? Shayad is address ka account pehle se hai. Phir sign in karo, ya "Password bhool gaye" dabao.')}</p><form data-form="sent">${SEND('Send the email again¦Email dobara bhejo')}</form>${links(['account', 'Sign in¦Sign in'], ['account-forgot', 'Forgot password¦Password bhool gaye'])}`),
      run: () => db.auth.resend({ type: 'signup', email, options: { emailRedirectTo: here } }),
      ok: () => 'We sent it again. Wait one minute.¦Dobara bhej di. Ek minute intezar karo.'
    },
    forgot: {
      html: () => page('Forgot password¦Password bhool gaye', 'Write your email. We will send you a link to choose a new password.¦Apna email likho. Hum naya password chunne ka link bhejenge.', `<form data-form="forgot">${MAIL()}${SEND('Send me the link¦Mujhe link bhejo')}</form>${links(['account', 'Back to sign in¦Wapas sign in par'])}`),
      run: () => db.auth.resetPasswordForEmail(email, { redirectTo: here }),
      ok: () => 'If this email has an account, the link is on its way. Look in Spam too.¦Agar is email ka account hai to link aa raha hai. Spam mein bhi dekho.'
    },
    password: {
      html: () => page('Choose a new password¦Naya password chuno', '', `<p>${t('Account:¦Account:')} <b>${esc(user.email)}</b></p><form data-form="password"><input type="email" name="email" autocomplete="username" value="${esc(user.email)}" hidden>${PASS('New password¦Naya password', 1)}${SEND('Save the new password¦Naya password save karo')}</form>${links(['account', 'My account¦Mera account'])}`),
      run: f => db.auth.updateUser({ password: f.password.value }),
      ok: () => { db.auth.signOut({ scope: 'others' }).catch(() => {}); say('', 'Your new password is saved.¦Aap ka naya password save ho gaya.'); go('account'); }
    }
  };

  function mine() {
    const all = subjects.reduce((n, s) => n + APP.part(s).length + APP.part(s, 1).length, 0), d = subjects.reduce((n, s) => n + count(s) + count(s, 1), 0);
    page('My account¦Mera account', '', `<p>${t('Signed in as¦Sign in hai:')} <b>${esc(user.email)}</b></p><p id="saved" aria-live="polite">${savedText()}</p>
      <h2>${t('My progress¦Meri progress')}</h2><p class="big-n">${T(`${d} of ${all} topics done`)}</p>
      <div class="bars">${subjects.map(s => { return [0, 1].filter(k => APP.part(s, k).length).map(k => { const n = count(s, k), len = APP.part(s, k).length, b = best[s.id + (k ? '-labtest' : '-test')]; return `<div class="bl"><a href="#${s.id}${k ? '-lab' : ''}">${s.name} · ${k ? 'Lab' : 'Theory'}</a>${b ? `<br><span>${T(`Best test: ${b}%`)}</span>` : ''}</div><div class="bt"><span style="width:${100 * n / len}%"></span></div><div class="bv">${n}/${len}</div>`; }).join(''); }).join('')}</div>
      <div class="modes"><a class="btn" href="#account-password">${t('Change password¦Password badlo')}</a><button type="button" data-out>${t('Sign out¦Sign out')}</button></div><p class="msg" role="alert"></p>`);
  }
  UR.add({}, { 'Best test: #%': 'Sab se acha test: #%' });

  APP.pages.account = tid => {
    APP.bar();
    if (state === 'loading') return page('My account¦Mera account', '', `<p>${t('Loading…¦Khul raha hai…')}</p>`);
    if (state === 'broken') return page('My account¦Mera account', '', `<p class="bad">${t(WORDS.network)}</p><button type="button" onclick="location.reload()">${t('Reload¦Reload')}</button>`);
    if (user) tid === 'password' ? FORMS.password.html() : mine();
    else FORMS[tid === 'new' || tid === 'forgot' || (tid === 'sent' && email) ? tid : 'in'].html();
    if (notice && notice.page === (tid || '')) main.querySelector('.wrap').insertAdjacentHTML('afterbegin', `<p class="${notice.bad ? 'trap' : 'key'}" role="status">${t(notice.text)}</p>`); else notice = null;
  };
  APP.acct = () => { const at = location.hash.startsWith('#account'); return `<a href="#account" class="who" ${at ? 'aria-current="page"' : ''}>${user ? t('My account¦Mera account') : t('Sign in¦Sign in')}</a>`; };

  main.addEventListener('input', e => { if (e.target.name === 'email') email = e.target.value.trim(); });
  main.addEventListener('change', e => { if ('see' in e.target.dataset) e.target.closest('form').password.type = e.target.checked ? 'text' : 'password'; });
  main.addEventListener('submit', async e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    const F = FORMS[f.dataset.form], b = f.querySelector('.go'), m = f.querySelector('.msg'); if (b.disabled) return;
    if (f.dataset.form !== 'password' && f.email) email = f.email.value.trim();
    b.disabled = true; m.className = 'msg'; m.innerHTML = t('Please wait…¦Intezar karo…');
    let r; try { r = await F.run(f); } catch (x) { r = { error: x }; }
    b.disabled = false;
    if (r.error) {
      if (r.error.code === 'email_not_confirmed') { go('account-sent'); return; }
      m.className = 'msg bad'; m.innerHTML = t(why(r.error)); return;
    }
    const s = F.ok && F.ok(r); m.innerHTML = typeof s === 'string' ? t(s) : '';
  });
  main.addEventListener('click', async e => {
    const b = e.target.closest('[data-google]'); if (!b || !db) return; b.disabled = true;
    const { error } = await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: here } });
    if (error) { b.disabled = false; const m = main.querySelector('.msg'); m.className = 'msg bad'; m.innerHTML = t(why(error)); }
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
  // Links in emails come back with the result after the # sign
  const back = new URLSearchParams(location.hash.slice(1)), type = back.get('type'), fromMail = back.has('access_token');
  if (!fromMail && !back.has('error') && !/^#?(account|$)/.test(location.hash)) from = location.hash.slice(1);
  if (back.has('error') && back.get('error_code') !== 'otp_expired') { console.warn('Account:', back.get('error_code'), back.get('error_description')); say('', 'Sign in did not finish. Try again.¦Sign in poora nahi hua. Dobara try karo.', 1); history.replaceState(null, '', location.pathname); go('account'); }
  else if (back.has('error')) { say('forgot', WORDS.old_link, 1); history.replaceState(null, '', location.pathname); go('account-forgot'); }
  APP.refresh();
  const js = document.createElement('script'); js.src = 'supabase.js'; js.dataset.cloud = 1;
  js.onerror = () => { state = 'broken'; APP.refresh(); };
  js.onload = () => {
    fetch(C.url + '/auth/v1/settings', { headers: { apikey: C.key } }).then(r => r.json()).then(x => { google = !!(x.external && x.external.google); if (google && !user && /^#account(-new)?$/.test(location.hash)) APP.refresh(); }).catch(() => {});
    db = supabase.createClient(C.url, C.key, { auth: { flowType: 'implicit' } });
    db.auth.onAuthStateChange((event, session) => setTimeout(() => {
      const next = session && session.user, first = state === 'loading'; state = 'ready';
      if (event === 'SIGNED_OUT') { if (!user) return; user = null; if (owner && !load('prep-owner', '')) wipe(); return APP.refresh(); }
      const changed = (next && next.id) !== (user && user.id);
      if (next) user = next;
      if (first && fromMail) {
        if (!next) { say('forgot', WORDS.old_link, 1); go('account-forgot'); }
        else if (type === 'recovery') go('account-password');
        else if (back.has('provider_token')) go('home');
        else { say('', 'Your email is confirmed. You are signed in.¦Aap ka email confirm ho gaya. Aap sign in ho.'); go('account'); }
      } else if (changed && !first && location.hash.startsWith('#account')) go(from || 'home');
      if (changed) pull();
      if (first || changed) APP.refresh();
    }, 0));
  };
  document.head.append(js);
})();
