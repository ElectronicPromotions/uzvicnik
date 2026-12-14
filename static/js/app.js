/* UZVIČNIK! — sitne interakcije na stranici (sadržaj je već u HTML-u). */
(() => {
  const $ = id => document.getElementById(id);

  /* stariji Safari: nema 'gap' u flex rasporedu */
  try {
    const f = document.createElement('div');
    f.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute';
    f.appendChild(document.createElement('div')); f.appendChild(document.createElement('div'));
    document.body.appendChild(f);
    if (f.scrollHeight !== 1) document.documentElement.classList.add('no-flexgap');
    f.remove();
  } catch (e) {}

  /* samo u pregledu (sve stranice u jednom fajlu): prikaz stranice po #adresi */
  const views = [...document.querySelectorAll('[data-p]')];
  if (views.length) {
    const show = () => {
      const h = location.hash.slice(1) || 'naslovna';
      const v = views.find(x => x.dataset.p === h);
      if (!v) { const cur = views.find(x => !x.hidden); const el = cur && cur.querySelector('#' + CSS.escape(h)); if (el) el.scrollIntoView(); return; }
      views.forEach(x => { x.hidden = x !== v; });
      document.title = v.dataset.title;
      const top = h.split('--')[0];
      document.querySelectorAll('.nav a, .ed a').forEach(a => { if (a.getAttribute('href') === '#' + top) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      window.scrollTo(0, 0);
      const m = $('meni'); if (m) m.open = false;
    };
    addEventListener('hashchange', show); show();
  }

  /* današnji datum u gornjoj traci */
  const dani = ['Nedjelja', 'Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota'];
  const mj = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar'];
  const d = new Date();
  if ($('datum')) $('datum').textContent = `${dani[d.getDay()]}, ${d.getDate()}. ${mj[d.getMonth()]} ${d.getFullYear()}.`;

  /* kartice Najnovije / Najčitanije */
  const tabs = [['t-nov', 'p-nov'], ['t-cit', 'p-cit']].filter(([t]) => $(t));
  tabs.forEach(([t]) => $(t).addEventListener('click', () =>
    tabs.forEach(([t2, p2]) => { $(t2).setAttribute('aria-selected', t2 === t); $(p2).hidden = t2 !== t; })));

  /* učitaj još (stavke su već u HTML-u, samo skrivene) */
  const more = $('more');
  if (more) more.addEventListener('click', () => {
    [...document.querySelectorAll('#rlist [data-more][hidden]')].slice(0, 10).forEach(li => { li.hidden = false; });
    if (!document.querySelector('#rlist [data-more][hidden]')) more.hidden = true;
  });

  /* newsletter: dok servis nije povezan, forma to jasno kaže */
  document.querySelectorAll('#nlf').forEach(nl => nl.addEventListener('submit', e => {
    e.preventDefault();
    const box = nl.parentElement, ok = box.querySelector('#nl-ok'), btn = nl.querySelector('button');
    const mail = nl.querySelector('[name=email]'), ed = nl.querySelector('[name=izdanje]'), kat = nl.querySelector('[name=kategorija]');
    const say = (t, bad) => { ok.hidden = false; ok.textContent = t; ok.className = 'ok' + (bad ? ' bad' : ''); };
    if (nl.querySelector('[name=web]').value) { say('Hvala! Prijava je zabilježena.'); return; }
    const email = (mail.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say('Upišite ispravnu e-mail adresu.', true); mail.focus(); return; }
    const api = nl.getAttribute('data-api'), key = nl.getAttribute('data-key');
    if (!api || !key) { say('Prijava na newsletter još nije povezana.', true); return; }
    btn.disabled = true; const txt = btn.textContent; btn.textContent = 'Šaljem…';
    fetch(api + '/rest/v1/rpc/prijava_newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': key },
      body: JSON.stringify({ p_email: email, p_izdanje: ed ? ed.value : 'sve', p_kategorija: kat ? kat.value : 'sve', p_izvor: location.pathname + location.hash })
    }).then(r => {
      if (r.ok) { say('Hvala! Prijava je zabilježena. Newsletter šaljemo kada počnu redovne objave.'); nl.reset(); return; }
      return r.json().catch(() => ({})).then(j => {
        say(/e-mail/i.test(j && j.message || '') ? 'Upišite ispravnu e-mail adresu.' : 'Prijava trenutno nije uspjela. Pokušajte ponovo za nekoliko minuta.', true);
      });
    }).catch(() => {
      say('Prijava trenutno nije uspjela. Provjerite internet vezu i pokušajte ponovo.', true);
    }).then(() => { btn.disabled = false; btn.textContent = txt; });
  }));

  /* kopiraj link članka */
  const copy = $('copy');
  if (copy) copy.addEventListener('click', async () => {
    const url = copy.dataset.url || location.href;
    try { await navigator.clipboard.writeText(url); copy.textContent = 'Link kopiran'; }
    catch (e) { copy.textContent = url; }
    setTimeout(() => { copy.textContent = 'Kopiraj link'; }, 2500);
  });
})();
