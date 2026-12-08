/* Handilii — Legal pages script (menu, table of contents, account deletion form) */
/* ---- SETTINGS: fill these before going live ---- */
const HANDILII = {
  // Email that receives account deletion requests (used if no API endpoint is set)
  deletionEmail: 'support@yourdomain.com',
  // Optional: your backend URL. If set, the form POSTs JSON here instead of opening email.
  deletionEndpoint: ''
};

{
/* mobile menu */
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
if (burger && menu) {
  const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 960) setMenu(false); });
}
const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

/* table of contents: highlight current section */
const tocLinks = [...document.querySelectorAll('.toc a')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(tocLinks.map(a => [a.getAttribute('href').slice(1), a]));
  const tocIO = new IntersectionObserver(es => {
    es.forEach(en => { if (en.isIntersecting) { tocLinks.forEach(a => a.classList.remove('on')); const a = map.get(en.target.id); if (a) a.classList.add('on'); } });
  }, { rootMargin: '-90px 0px -70% 0px' });
  document.querySelectorAll('.prose section[id]').forEach(s => tocIO.observe(s));
}
document.querySelectorAll('.toc-m a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));

/* account deletion form */
const form = document.getElementById('delForm');
if (form) {
  const done = document.getElementById('delOk');
  const phone = document.getElementById('d-phone');
  const typeInputs = form.querySelectorAll('input[name=type]');
  const pick = h => { const t = h === 'partner' ? 'partner' : (h === 'user' ? 'user' : null); if (t) form.querySelector(`input[value=${t}]`).checked = true; syncType(); };
  const syncType = () => {
    const t = form.querySelector('input[name=type]:checked').value;
    document.querySelectorAll('[data-for]').forEach(el => el.hidden = el.dataset.for !== t);
  };
  typeInputs.forEach(i => i.addEventListener('change', syncType));
  pick(location.hash.slice(1));
  addEventListener('hashchange', () => pick(location.hash.slice(1)));

  phone.addEventListener('input', () => { phone.value = phone.value.replace(/\D/g, '').slice(0, 10); });
  const setErr = (el, msg) => { const f = el.closest('.f'); if (!f) return; f.classList.toggle('bad', !!msg); const e = f.querySelector('.err'); if (e) e.textContent = msg || ''; };
  form.addEventListener('input', e => { if (e.target.closest('.f.bad')) setErr(e.target, ''); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('d-name'), email = document.getElementById('d-email'), reason = document.getElementById('d-reason'), ok = document.getElementById('d-confirm');
    let valid = true;
    [[name, name.value.trim().length < 2 && 'Please enter your name'],
     [phone, !/^[6-9]\d{9}$/.test(phone.value) && 'Enter the 10-digit mobile number on your account'],
     [email, email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) && 'Enter a valid email or leave it empty']
    ].forEach(([el, m]) => { setErr(el, m); if (m) valid = false; });
    const ce = document.getElementById('confirmErr');
    ce.textContent = ok.checked ? '' : 'Please confirm you understand this cannot be undone';
    if (!ok.checked) valid = false;
    if (!valid) return;

    const type = form.querySelector('input[name=type]:checked').value;
    const ref = 'HD-' + Date.now().toString(36).toUpperCase().slice(-6);
    const data = { reference: ref, accountType: type === 'partner' ? 'Partner' : 'User', name: name.value.trim(), mobile: phone.value, email: email.value.trim(), reason: reason.value, requestedAt: new Date().toString() };
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Sending…';

    let sentByApi = false;
    if (HANDILII.deletionEndpoint) {
      try {
        const r = await fetch(HANDILII.deletionEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        sentByApi = r.ok;
      } catch (err) { sentByApi = false; }
    }
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
    const mailto = `mailto:${HANDILII.deletionEmail}?subject=${encodeURIComponent('Account deletion request ' + ref)}&body=${encodeURIComponent('Please delete my Handilii account and associated data.\n\n' + body)}`;

    document.getElementById('delRef').textContent = ref;
    document.getElementById('delMsg').textContent = sentByApi
      ? `Your request has been received. We will verify it with an OTP/call on ${data.mobile} and confirm once your account is deleted.`
      : `Your email app should open with the request filled in — please press Send. If it did not open, email ${HANDILII.deletionEmail} with your reference number and registered mobile number.`;
    const mail = document.getElementById('delMail');
    mail.href = mailto; mail.hidden = sentByApi;
    document.getElementById('delMailTxt').textContent = HANDILII.deletionEmail;
    form.hidden = true; done.hidden = false; done.classList.add('show');
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!sentByApi) location.href = mailto;
  });
}
}
