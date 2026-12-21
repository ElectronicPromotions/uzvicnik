/* UZVIČNIK! — generator statičnog sajta (bez zavisnosti).
   node build.mjs            → public/ (za Vercel, čisti URL-ovi: /politika)
   node build.mjs --preview  → preview/ (linkovi s .html, za pregled bez servera) */
import fs from 'node:fs';
import path from 'node:path';
import { SITE, RUB, IZD, ARTS, NASLOVNA } from './src/podaci.mjs';

const PREVIEW = process.argv.includes('--preview');
const OUT = PREVIEW ? 'preview' : 'public';
const NOW = new Date();
const TZ = 'Europe/Zagreb';
const RUB_ORDER = ['politika', 'drustvo', 'hronika', 'institucije', 'pod-lupom', 'nvo', 'obrazovanje', 'zdravstvo', 'region', 'misljenja'];
const LBL = { analiza: 'Analiza', komentar: 'Komentar', intervju: 'Intervju', uzivo: 'Uživo', vodic: 'Vodič' };

/* ---------- pomoćne ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const abs = p => SITE.url + (p === '/' ? '/' : p);
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const parts = d => Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(d)).map(p => [p.type, p.value]));
const fmt = d => { const p = parts(d); return `${+p.day}. ${+p.month}. ${p.year}. u ${p.hour}:${p.minute}`; };
const hm = d => { const p = parts(d); return `${p.hour}:${p.minute}`; };
const iso = d => new Date(d).toISOString();
const trim = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)) + '…');

/* Pravilo redakcije: na pravi sajt ide samo članak koji je urednik nakon pune provjere označio s provjereno: true.
   Pregled (--preview) prikazuje i nacrte, jasno označene kao NACRT. */
const arts = [...ARTS].filter(a => PREVIEW || a.provjereno === true).sort((a, b) => new Date(b.datum) - new Date(a.datum));
const nacrta = ARTS.filter(a => a.provjereno !== true).length;
const byId = Object.fromEntries(arts.map(a => [a.id, a]));
const artPath = a => `/${a.r}/${a.id}`;
const inRub = r => arts.filter(a => a.r === r);
const news = arts.filter(a => a.r !== 'misljenja');

/* putanje: u produkciji apsolutne (/politika), u pregledu relativne s .html */
const mk = depth => {
  const pre = './';
  const asset = p => (PREVIEW ? pre + p.replace(/^\//, '') : p);
  const link = p => {
    if (!PREVIEW) return p;
    const base = p.split('#')[0];
    return '#' + (base === '/' ? 'naslovna' : base.slice(1).replace('/', '--'));
  };
  return { asset, link };
};

/* ---------- dijelovi stranice ---------- */
const kick = (a, L) => `<a class="kicker${RUB[a.r].q ? ' quiet' : ''}" href="${L(`/${a.r}`)}">${esc(RUB[a.r].n)}</a>`;
const lbl = a => (PREVIEW && a.provjereno !== true ? '<span class="lbl nacrt">Nacrt</span>' : '') + (a.l ? `<span class="lbl ${a.l}">${LBL[a.l]}</span>` : '') + (a.isp ? '<span class="lbl ispravka">Ispravka</span>' : '');
const heads = (a, L) => `<div class="heads">${kick(a, L)}${lbl(a)}</div>`;
/* Fotografije: a.img = 'foto:<id>' (static/img/foto/izvori.json). Lokalna kompresovana kopija ako postoji,
   inače (prije nego što GitHub akcija preuzme fotografiju) slika direktno s Wikimedia Commonsa. */
const FOTO = JSON.parse(fs.readFileSync('static/img/foto/izvori.json', 'utf8'));
const isFoto = a => a.img && a.img.startsWith('foto:');
const fotoOf = a => FOTO[a.img.slice(5)];
const fotoLocal = id => fs.existsSync(`static/img/foto/${id}-1200.jpg`) && fs.existsSync(`static/img/foto/${id}-640.jpg`);
const commonsUrl = (f, w) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.datoteka.replace(/ /g, '_')) + '?width=' + w;
const commonsPage = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.datoteka.replace(/ /g, '_'));
const imgSrc = (a, A) => {
  if (isFoto(a)) { const id = a.img.slice(5); return fotoLocal(id) ? A(`/img/foto/${id}-1200.jpg`) : commonsUrl(fotoOf(a), 960); }
  return A(`/img/${a.img.includes('/') ? a.img : 'ilustracije/' + a.img}${/\.\w+$/.test(a.img) ? '' : '.svg'}`);
};
const imgSet = (a, A) => {
  if (!isFoto(a)) return '';
  const id = a.img.slice(5);
  return fotoLocal(id) ? ` srcset="${A(`/img/foto/${id}-640.jpg`)} 640w, ${A(`/img/foto/${id}-1200.jpg`)} 1200w" sizes="(max-width: 760px) 100vw, 760px"`
    : ` srcset="${commonsUrl(fotoOf(a), 500)} 500w, ${commonsUrl(fotoOf(a), 960)} 960w" sizes="(max-width: 760px) 100vw, 760px"`;
};
const imgAlt = a => a.alt || (isFoto(a) ? fotoOf(a).opis : '');
const fotoCap = a => {
  if (!isFoto(a)) return a.foto ? esc(a.foto) : '';
  const f = fotoOf(a);
  const lic = f.licencaUrl ? `<a href="${f.licencaUrl}" rel="noopener license" target="_blank">${esc(f.licenca)}</a>` : esc(f.licenca);
  return `${esc(f.opis)}. Foto: ${esc(f.autor)} / <a href="${commonsPage(f)}" rel="noopener" target="_blank">Wikimedia Commons</a>, ${lic}${/BY-SA/.test(f.licenca) ? ' (izrezano i smanjeno; prerada pod istom licencom)' : ''}`;
};
const ogOf = a => isFoto(a) && fotoLocal(a.img.slice(5)) ? `/img/foto/${a.img.slice(5)}-1200.jpg` : `/img/og/${a.r}.png`;
const fig = (a, A, lazy = true) => a.img ? `<figure class="fig"><img src="${imgSrc(a, A)}"${imgSet(a, A)} alt="${esc(imgAlt(a))}" ${lazy ? 'loading="lazy" ' : 'fetchpriority="high" '}decoding="async" width="1600" height="900"></figure>` : '';
const time = a => `<time datetime="${iso(a.datum)}">${fmt(a.datum)}</time>`;
const meta = a => `<p class="meta"><b>${esc(a.a)}</b>${a.mj ? `<span class="dot"></span>${esc(a.mj)}` : ''}<span class="dot"></span>${time(a)}</p>`;
const T = (a, L, cls = 'h3', tag = 'h3') => `<${tag} class="${cls}"><a class="tl" href="${L(artPath(a))}">${esc(a.h)}</a></${tag}>`;
const card = (a, L, A) => `<article class="card">${fig(a, A)}${heads(a, L)}${T(a, L)}${meta(a)}</article>`;
const feedLi = (a, L) => `<li><time datetime="${iso(a.datum)}">${hm(a.datum)}</time><a href="${L(artPath(a))}">${esc(a.h)}</a><span class="meta">${esc(RUB[a.r].n)}</span></li>`;
const citLi = (a, i, L) => `<li><span class="n">${i + 1}</span><a href="${L(artPath(a))}">${esc(a.h)}</a><span class="meta">${esc(RUB[a.r].n)}</span></li>`;
const listLi = (a, L) => `<li><h3 class="h4"><a class="tl" href="${L(artPath(a))}">${esc(a.h)}</a></h3><p class="meta">${esc(RUB[a.r].n)}<span class="dot"></span>${time(a)}</p></li>`;
const rItem = (a, L, A, i) => `<li${a.img ? '' : ' class="ni"'}${i >= 10 ? ' data-more hidden' : ''}>${fig(a, A)}<div class="txt">${heads(a, L)}${T(a, L, 'h3', 'h2')}<p class="d">${esc(a.d)}</p>${meta(a)}</div></li>`;
const para = p => typeof p === 'string'
  ? `<p>${esc(p).replace(/==(.+?)==/g, '<mark>$1</mark>')}</p>`
  : p.h2 ? `<h2>${esc(p.h2)}</h2>`
  : p.t ? `<div class="tbl"><table>${p.cap ? `<caption>${esc(p.cap)}</caption>` : ''}<thead><tr>${p.t[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${p.t.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
  : p.ul ? `<ul class="pts">${p.ul.map(x => `<li>${esc(x).replace(/==(.+?)==/g, '<mark>$1</mark>')}</li>`).join('')}</ul>`
  : `<blockquote class="pq"><p>${esc(p.q)}</p><cite>${esc(p.c)}</cite></blockquote>`;
const linkify = t => esc(t).replace(/https?:\/\/[^\s<]+[^\s<.,;)]/g, u => `<a href="${u}" rel="noopener" target="_blank">${u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60)}${u.replace(/^https?:\/\/(www\.)?/, '').length > 60 ? '…' : ''}</a>`);
const crumbs = (items, L) => `<nav class="crumb" aria-label="Putanja">${items.map(([n, p], i) => i < items.length - 1 ? `<a href="${L(p)}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`).join(' / ')}</nav>`;
const crumbLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) });

const ORG = {
  '@type': 'NewsMediaOrganization', '@id': SITE.url + '/#organizacija', name: SITE.name, alternateName: ['UZVIČNIK', 'Uzvičnik', 'Uzvicnik', 'uzvicnik.com'],
  url: SITE.url + '/', logo: { '@type': 'ImageObject', url: SITE.url + '/img/icon-512.png', width: 512, height: 512 },
  slogan: SITE.slogan, email: SITE.email.dojave,
  areaServed: [{ '@type': 'Country', name: 'Bosna i Hercegovina' }, { '@type': 'Country', name: 'Hrvatska' }, { '@type': 'Country', name: 'Srbija' }],
  publishingPrinciples: SITE.url + '/kako-radimo', correctionsPolicy: SITE.url + '/kako-radimo#ispravke',
  ethicsPolicy: SITE.url + '/kako-radimo', verificationFactCheckingPolicy: SITE.url + '/kako-radimo#izvori',
  actionableFeedbackPolicy: SITE.url + '/kako-radimo#dojave',
  contactPoint: { '@type': 'ContactPoint', contactType: 'Redakcija', email: SITE.email.kontakt, url: SITE.url + '/kontakt' }
};
const WEBSITE = { '@type': 'WebSite', '@id': SITE.url + '/#web', url: SITE.url + '/', name: SITE.name, alternateName: ['Uzvičnik', 'Uzvicnik'], inLanguage: SITE.jezik, publisher: { '@id': ORG['@id'] }, description: 'Nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju.' };

/* ---------- okvir stranice ---------- */
const page = pg => {
  const { asset: A, link: L } = mk(pg.depth);
  const og = abs(pg.og || '/img/og/naslovna.png');
  const art = pg.article;
  const navItems = RUB_ORDER.map(r => `<li><a href="${L('/' + r)}"${pg.cur === r ? ' aria-current="page"' : ''}>${esc(RUB[r].n)}</a></li>`).join('')
    + `<li><a href="${L('/kako-radimo')}"${pg.cur === 'kako-radimo' ? ' aria-current="page"' : ''}>Kako radimo</a></li>`;
  const ed = [['Sve', '/', 'naslovna'], ['BiH', '/bih', 'bih'], ['Hrvatska', '/hrvatska', 'hrvatska'], ['Srbija', '/srbija', 'srbija']]
    .map(([n, p, k]) => `<a href="${L(p)}"${pg.ed === k ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  const teme = NASLOVNA.teme.length ? `<div class="teme"><div class="wrap"><b>Teme dana</b>${NASLOVNA.teme.map(([t, p]) => `<a href="${L(p)}">${esc(t)}</a>`).join('')}</div></div>` : '';
  return `<!DOCTYPE html>
<html lang="${SITE.jezik}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)}</title>
${PREVIEW && pg.path === '/' ? '<meta name="claude:search" content="Pregled sajta regionalnog informativnog portala UZVIČNIK! za BiH, Hrvatsku i Srbiju, u pripremi: naslovnica, izdanja po državama, deset rubrika, sve vijesti i urednička pravila, svaka kao zasebna stranica. Novinski izgled na bijeloj pozadini, crni slab serif naslovi i žuti blok uzvičnika.">\n' : ''}<meta name="description" content="${esc(pg.desc)}">
<link rel="canonical" href="${abs(pg.path)}">
<meta name="robots" content="${pg.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
${SITE.googleVerifikacija ? `<meta name="google-site-verification" content="${esc(SITE.googleVerifikacija)}">\n` : ''}${SITE.bingVerifikacija ? `<meta name="msvalidate.01" content="${esc(SITE.bingVerifikacija)}">\n` : ''}<meta name="theme-color" content="#FFD100">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:type" content="${art ? 'article' : 'website'}">
<meta property="og:title" content="${esc(pg.ogTitle || pg.title)}">
<meta property="og:description" content="${esc(pg.desc)}">
<meta property="og:url" content="${abs(pg.path)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="${/\.jpg$/.test(pg.og || '') ? 675 : 630}">
<meta property="og:image:alt" content="${esc(pg.ogTitle || pg.title)}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:locale:alternate" content="hr_HR">
<meta property="og:locale:alternate" content="sr_RS">
${art ? `<meta property="article:published_time" content="${iso(art.datum)}">
<meta property="article:modified_time" content="${iso(art.azurirano || art.datum)}">
<meta property="article:section" content="${esc(RUB[art.r].n)}">
${(art.tagovi || []).map(t => `<meta property="article:tag" content="${esc(t)}">`).join('\n')}
` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pg.ogTitle || pg.title)}">
<meta name="twitter:description" content="${esc(pg.desc)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="${A('/favicon.ico')}" sizes="any">
<link rel="icon" href="${A('/img/znak.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${A('/img/apple-touch-icon.png')}">
<link rel="manifest" href="${A('/site.webmanifest')}">
<link rel="alternate" type="application/rss+xml" title="UZVIČNIK! – najnovije vijesti" href="${PREVIEW ? A('/rss.xml') : SITE.url + '/rss.xml'}">
<link rel="preload" href="${A('/fonts/Bitter-Variable.woff')}" as="font" type="font/woff" crossorigin>
<link rel="preload" href="${A('/fonts/FiraSans-Regular.woff')}" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${A('/css/uzvicnik.css')}">
${SITE.adsense && !pg.noads ? `<meta name="google-adsense-account" content="${esc(SITE.adsense)}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(SITE.adsense)}" crossorigin="anonymous"></script>` : ''}
${pg.ld.map(ld).join('\n')}
</head>
<body>
<a class="skip" href="#sadrzaj">Preskoči na sadržaj</a>
${news.length ? '' : '<p class="demo">Portal u pripremi · prve objave redakcije uskoro</p>\n'}<div class="top">
  <div class="wrap">
    <span id="datum" class="num">${esc(new Intl.DateTimeFormat('bs', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(NOW))}</span>
    <nav class="ed" aria-label="Izdanje"><span>Izdanje:</span>${ed}</nav>
  </div>
</div>
<header class="mast">
  <div class="wrap">
    <a class="logo" href="${L('/')}" aria-label="UZVIČNIK! – naslovnica">
      <img src="${A('/img/logo.svg')}" alt="UZVIČNIK!" width="300" height="60">
    </a>
    <p class="claim">${esc(SITE.slogan)}</p>
    <details class="menu" id="meni">
      <summary aria-label="Članci: rubrike i izdanja"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="mtxt">Članci</span></summary>
      <nav class="menu-panel" aria-label="Glavni meni">
        <p class="kicker">Rubrike</p>
        <ul class="mgrid">${RUB_ORDER.map(r => `<li><a href="${L('/' + r)}"${pg.cur === r ? ' aria-current="page"' : ''}>${esc(RUB[r].n)}</a></li>`).join('')}</ul>
        <p class="kicker">Izdanje</p>
        <div class="mchips">${ed}</div>
        <p class="kicker">Portal</p>
        <ul class="mgrid"><li><a href="${L('/najnovije')}">Sve vijesti</a></li><li><a href="${L('/kako-radimo')}">Kako radimo</a></li><li><a href="${L('/kontakt')}">Kontakt</a></li><li><a href="${L('/politika-privatnosti')}">Privatnost</a></li><li><a href="${L('/izvori-fotografija')}">Izvori fotografija</a></li></ul>
      </nav>
    </details>
  </div>
</header>
<nav class="nav" aria-label="Rubrike"><div class="wrap"><ul>${navItems}</ul></div></nav>
${teme}
<main id="sadrzaj">
${pg.body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="g">
      <div><a href="${L('/')}"><img src="${A('/img/logo.svg')}" alt="UZVIČNIK!" width="300" height="60" loading="lazy"></a><p>Nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju.</p></div>
      <div><h2 class="kicker">Rubrike</h2><ul>${RUB_ORDER.slice(0, 5).map(r => `<li><a href="${L('/' + r)}">${esc(RUB[r].n)}</a></li>`).join('')}</ul></div>
      <div><h2 class="kicker">Još</h2><ul>${RUB_ORDER.slice(5).map(r => `<li><a href="${L('/' + r)}">${esc(RUB[r].n)}</a></li>`).join('')}</ul></div>
      <div><h2 class="kicker">Portal</h2><ul><li><a href="${L('/najnovije')}">Sve vijesti</a></li><li><a href="${L('/bih')}">Vijesti BiH</a></li><li><a href="${L('/hrvatska')}">Vijesti Hrvatska</a></li><li><a href="${L('/srbija')}">Vijesti Srbija</a></li><li><a href="${L('/kako-radimo')}">Kako radimo</a></li><li><a href="${L('/kontakt')}">Kontakt</a></li><li><a href="${L('/politika-privatnosti')}">Politika privatnosti</a></li><li><a href="${L('/izvori-fotografija')}">Izvori fotografija</a></li></ul></div>
    </div>
    <div class="b"><span>© ${NOW.getFullYear()} UZVIČNIK! · uzvicnik.com</span><a href="${PREVIEW ? A('/rss.xml') : '/rss.xml'}">RSS</a></div>
  </div>
</footer>
<script src="${A('/js/app.js')}" defer></script>
</body>
</html>
`;
};

/* ---------- zajednički blokovi ---------- */
const newsletter = (L, kat = 'sve', izd = 'sve') => `<div class="bot">
  <section class="nl" id="newsletter" aria-labelledby="s-nl">
    <span class="kicker">Newsletter</span>
    <h2 class="h2" id="s-nl">Najvažnije iz regiona u vašem sandučetu</h2>
    <p class="t">Kratak pregled najvažnijih vijesti iz BiH, Hrvatske i Srbije, s linkovima na izvore. Izaberite kategoriju i izdanje koje vas zanima.</p>
    <form id="nlf" novalidate data-api="${esc(SITE.newsletter && SITE.newsletter.url || '')}" data-key="${esc(SITE.newsletter && SITE.newsletter.kljuc || '')}">
      <label class="sr" for="nl-mail">E-mail adresa</label>
      <input class="inp" id="nl-mail" name="email" type="email" autocomplete="email" inputmode="email" placeholder="vasa@adresa.com" required maxlength="254">
      <label class="sr" for="nl-kat">Kategorija</label>
      <select class="inp sel" id="nl-kat" name="kategorija"><option value="sve">Sve kategorije</option>${RUB_ORDER.map(r => `<option value="${r}"${kat === r ? ' selected' : ''}>${esc(RUB[r].n)}</option>`).join('')}</select>
      <label class="sr" for="nl-ed">Izdanje</label>
      <select class="inp sel" id="nl-ed" name="izdanje">${[['sve', 'Sva izdanja'], ['ba', 'BiH'], ['hr', 'Hrvatska'], ['rs', 'Srbija']].map(([v, n]) => `<option value="${v}"${izd === v ? ' selected' : ''}>${n}</option>`).join('')}</select>
      <div class="hp" aria-hidden="true"><label for="nl-web">Ne popunjavati</label><input id="nl-web" name="web" type="text" tabindex="-1" autocomplete="off"></div>
      <button class="btn y" type="submit">Prijavi se</button>
    </form>
    <p class="meta nl-note">Prijavom pristajete da vam šaljemo newsletter. Odjava je moguća u svakom trenutku. Više u <a href="${L('/politika-privatnosti')}">politici privatnosti</a>.</p>
    <p class="ok" id="nl-ok" role="status" aria-live="polite" hidden></p>
  </section>
  <section class="doj" aria-labelledby="s-doj">
    <span class="kicker">Dojave</span>
    <h2 class="h2" id="s-doj">Znate nešto što javnost treba znati?</h2>
    <p>Pošaljite dokument, fotografiju ili trag. Svaku dojavu provjeravamo prije objave, a identitet izvora ne otkrivamo.</p>
    <p class="meta">${esc(SITE.email.dojave)}</p>
  </section>
</div>`;
const sideLinks = (L, cur) => `<div class="side-links">
  <h2 class="kicker">Izdanja</h2>
  <ul>${Object.entries(IZD).map(([k, v]) => `<li><a href="${L('/' + k)}"${cur === k ? ' aria-current="page"' : ''}>${esc(v.h1)}</a></li>`).join('')}</ul>
  <h2 class="kicker">Rubrike</h2>
  <ul>${RUB_ORDER.map(r => `<li><a href="${L('/' + r)}"${cur === r ? ' aria-current="page"' : ''}>${esc(RUB[r].n)}</a></li>`).join('')}</ul>
</div>`;
const directory = L => `<section class="sec" aria-labelledby="s-dir">
  <div class="sech"><h2 class="kicker" id="s-dir">Šta pratimo</h2><a class="more" href="${L('/kako-radimo')}">Kako radimo</a></div>
  <ul class="dir">${RUB_ORDER.map(r => `<li><h3 class="h4"><a class="tl" href="${L('/' + r)}">${esc(RUB[r].n)}</a></h3><p>${esc(trim(RUB[r].d, 150))}</p></li>`).join('')}</ul>
  <ul class="dir ed3">${Object.entries(IZD).map(([k, v]) => `<li><h3 class="h4"><a class="tl" href="${L('/' + k)}">${esc(v.h1)}</a></h3><p>${esc(trim(v.d, 150))}</p></li>`).join('')}</ul>
</section>`;
const cit = () => (NASLOVNA.najcitanije.map(id => byId[id]).filter(Boolean).length ? NASLOVNA.najcitanije.map(id => byId[id]).filter(Boolean) : arts.slice(0, 5));

/* ---------- stranice ---------- */
const pages = [];

/* naslovnica */
{
  const d = 0, { asset: A, link: L } = mk(d);
  let body;
  if (!news.length) {
    body = `<section class="prazno"><div class="wrap">
  <span class="kicker">UZVIČNIK!</span>
  <h1 class="display">Nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju</h1>
  <p class="lead">Pratimo politiku, institucije, hroniku, javni novac i odgovornost. Objavljujemo samo ono što smo sami provjerili, uz jasne izvore i vidljive ispravke. Prve objave redakcije stižu uskoro.</p>
  <div class="more2"><a class="btn" href="${L('/kako-radimo')}">Kako radimo</a><a class="btn o" href="#newsletter">Prijavi se na newsletter</a></div>
</div></section>
<div class="wrap">${directory(L)}${newsletter(L)}</div>`;
  } else {
    const uz = byId[NASLOVNA.uzivo];
    const g = byId[NASLOVNA.glavna] || news[0];
    const isp = (NASLOVNA.ispod.map(id => byId[id]).filter(Boolean).length ? NASLOVNA.ispod.map(id => byId[id]).filter(Boolean) : news.filter(a => a !== g).slice(0, 3));
    const pol = NASLOVNA.politika.map(id => byId[id]).filter(Boolean).length ? NASLOVNA.politika.map(id => byId[id]).filter(Boolean) : inRub('politika').slice(0, 5);
    const lu = byId[NASLOVNA.lupa] || inRub('pod-lupom')[0];
    const col = r => { const [f, ...rest] = inRub(r); if (!f) return '';
      return `<section class="col" aria-labelledby="k-${r}"><div class="sech"><h2 class="kicker${RUB[r].q ? ' quiet' : ''}" id="k-${r}">${esc(RUB[r].n)}</h2><a class="more" href="${L('/' + r)}">Sve</a></div><article class="first">${fig(f, A)}<div class="heads">${lbl(f)}</div>${T(f, L)}${meta(f)}</article><ul class="list">${rest.slice(0, 2).map(a => listLi(a, L)).join('')}</ul></section>`; };
    const mis = inRub('misljenja').slice(0, 3);
    body = `<h1 class="sr">UZVIČNIK! – vijesti iz Bosne i Hercegovine, Hrvatske i Srbije</h1>
${uz ? `<div class="live"><div class="wrap"><span class="lbl uzivo">Uživo</span><a class="tl" href="${L(artPath(uz))}">${esc(uz.h)}</a><span class="meta">Ažurirano u <b>${hm(uz.azurirano || uz.datum)}</b></span></div></div>` : ''}
<div class="wrap">
  <div class="hero">
    <div>
      <article class="lead-art">${fig(g, A, false)}${heads(g, L)}${T(g, L, 'h1', 'h2')}<p class="lead">${esc(g.d)}</p>${meta(g)}</article>
      ${isp.length ? `<div class="trio">${isp.map(a => card(a, L, A)).join('')}</div>` : ''}
    </div>
    <aside class="side" aria-label="Najnovije i najčitanije">
      <div class="tabs" role="tablist">
        <button type="button" role="tab" id="t-nov" aria-selected="true" aria-controls="p-nov">Najnovije</button>
        <button type="button" role="tab" id="t-cit" aria-selected="false" aria-controls="p-cit">Najčitanije</button>
      </div>
      <ol class="feed" id="p-nov" role="tabpanel" aria-labelledby="t-nov">${news.slice(0, 8).map(a => feedLi(a, L)).join('')}</ol>
      <ol class="feed" id="p-cit" role="tabpanel" aria-labelledby="t-cit" hidden>${cit().map((a, i) => citLi(a, i, L)).join('')}</ol>
      <a class="btn o" href="${L('/najnovije')}">Sve vijesti</a>
    </aside>
  </div>
  ${pol.length ? `<section class="sec" aria-labelledby="s-pol"><div class="sech"><h2 class="kicker" id="s-pol">Politika i vlast</h2><a class="more" href="${L('/politika')}">Sve iz rubrike</a></div><div class="pol"><article class="big">${fig(pol[0], A)}<div class="heads">${lbl(pol[0])}</div>${T(pol[0], L, 'h2')}${meta(pol[0])}</article><ul class="list">${pol.slice(1).map(a => listLi(a, L)).join('')}</ul></div></section>` : ''}
</div>
${lu ? `<section class="lupa" aria-labelledby="s-lupa"><div class="wrap"><div class="hd"><h2 class="kicker band" id="s-lupa">Pod lupom</h2></div><div class="grid"><div><p class="display"><a href="${L(artPath(lu))}">${esc(lu.h)}</a></p><p class="lead">${esc(lu.d)}</p>${meta(lu)}<div class="more2"><a class="btn y" href="${L(artPath(lu))}">Pročitaj istraživanje</a><a class="btn o" href="${L('/pod-lupom')}">Sva istraživanja</a></div></div>${fig(lu, A)}</div></div></section>` : ''}
<div class="wrap">
  <div class="sec cols">${NASLOVNA.kolone.map(col).join('')}</div>
  ${mis.length ? `<section class="sec" aria-labelledby="s-mis"><div class="sech"><h2 class="kicker" id="s-mis">Mišljenja</h2><a class="more" href="${L('/misljenja')}">Svi komentari</a></div><div class="mis">${mis.map(a => `<article class="op"><span class="av" aria-hidden="true">${esc(a.a.split(/\s+/).map(w => w[0]).join("").slice(0, 2))}</span><div class="heads"><span class="lbl komentar">Komentar</span></div>${T(a, L)}<p class="meta"><b>${esc(a.a)}</b></p></article>`).join('')}</div></section>` : ''}
  <div class="sec cols c3">${NASLOVNA.kolone2.map(col).join('')}</div>
  ${newsletter(L)}
</div>`;
  }
  pages.push({ path: '/', file: 'index.html', depth: d, cur: null, ed: 'naslovna',
    title: 'UZVIČNIK! – portal: vijesti iz BiH, Hrvatske i Srbije',
    desc: 'UZVIČNIK! – nezavisni portal za BiH, Hrvatsku i Srbiju: politika, institucije, hronika, javni novac i odgovornost. Provjerene vijesti i jasni izvori.',
    og: '/img/og/naslovna.png',
    ld: [{ '@context': 'https://schema.org', '@graph': [ORG, WEBSITE] }], body, prio: '1.0', freq: 'hourly' });
}

/* lista članaka (rubrika, izdanje, sve vijesti) */
const listPage = ({ key, path: p, h1, kicker, desc, md, items, cur, ed, title, og, empty }) => {
  const d = 0, { asset: A, link: L } = mk(d);
  const bc = [['Naslovnica', '/'], [h1, p]];
  const body = `<div class="wrap">
  ${crumbs(bc, L)}
  <header class="rh"><span class="kicker quiet">${esc(kicker)}</span><h1 class="display">${esc(h1)}</h1><p>${esc(desc)}</p></header>
  <div class="rwrap">
    <div>
      <ul class="rlist" id="rlist">${items.length ? items.map((a, i) => rItem(a, L, A, i)).join('') : `<li class="ni"><p class="empty">${esc(empty)}</p></li>`}</ul>
      ${items.length > 10 ? '<button class="btn o more-btn" type="button" id="more">Učitaj još</button>' : ''}
    </div>
    <aside class="rail${items.length ? '' : ' rail-nav'}" aria-label="Navigacija">${items.length ? `<h2 class="kicker">Najčitanije</h2><ol class="feed">${cit().slice(0, 5).map((a, i) => citLi(a, i, L)).join('')}</ol>` : ''}${sideLinks(L, key)}</aside>
  </div>
  ${newsletter(L, RUB[key] ? key : 'sve', ({ bih: 'ba', hrvatska: 'hr', srbija: 'rs' })[key] || 'sve')}
</div>`;
  const ldList = { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': abs(p) + '#stranica', url: abs(p), name: title, description: desc, inLanguage: SITE.jezik, isPartOf: { '@id': SITE.url + '/#web' }, publisher: { '@type': 'NewsMediaOrganization', '@id': SITE.url + '/#organizacija', name: SITE.name },
    ...(items.length ? { mainEntity: { '@type': 'ItemList', itemListElement: items.slice(0, 30).map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(artPath(a)), name: a.h })) } } : {}) };
  pages.push({ path: p, file: p.slice(1) + '.html', depth: d, cur, ed, title, desc: md || desc, og, ld: [ldList, crumbLd(bc)], body, prio: '0.8', freq: 'hourly', lastmod: items[0] && (items[0].azurirano || items[0].datum) });
};
for (const r of RUB_ORDER) listPage({ key: r, path: '/' + r, h1: RUB[r].n, kicker: 'Rubrika', desc: RUB[r].d, md: RUB[r].md, items: inRub(r), cur: r, title: `${RUB[r].seo} | UZVIČNIK!`, og: `/img/og/${r}.png`, empty: `U rubrici ${RUB[r].n} još nema objava. Prvi tekstovi redakcije stižu uskoro.` });
for (const [k, v] of Object.entries(IZD)) listPage({ key: k, path: '/' + k, h1: v.h1, kicker: 'Izdanje', desc: v.d, items: arts.filter(a => a.z === v.z), ed: k, title: `${v.seo} | UZVIČNIK!`, og: `/img/og/${k}.png`, empty: `Još nema objava iz izdanja ${v.n}. Prvi tekstovi redakcije stižu uskoro.` });
listPage({ key: 'najnovije', path: '/najnovije', h1: 'Sve vijesti', kicker: 'Najnovije', desc: 'Sve najnovije vijesti portala UZVIČNIK! iz Bosne i Hercegovine, Hrvatske i Srbije, od posljednje objave prema starijim.', items: arts, title: 'Najnovije vijesti iz BiH, Hrvatske i Srbije | UZVIČNIK!', og: '/img/og/najnovije.png', empty: 'Još nema objava. Prvi tekstovi redakcije stižu uskoro.' });

/* kako radimo */
{
  const d = 0, { asset: A, link: L } = mk(d);
  const bc = [['Naslovnica', '/'], ['Kako radimo', '/kako-radimo']];
  const rules = [
    ['tacnost', 'Tačnost ima prednost nad brzinom', 'Objavljujemo brzo, ali samo ono što smo potvrdili. Uz svaku vijest stoji vrijeme objave i, ako je mijenjana, vrijeme ažuriranja.'],
    ['izvori', 'Uvijek navodimo izvor', 'Kada je drugi medij prvi objavio informaciju, navodimo ga i linkujemo original. Tekst pišemo vlastitim riječima, a informaciju provjeravamo u dokumentima, saopštenjima i kod ljudi koji je mogu potvrditi. Ne preuzimamo tuđe tekstove, fotografije ni snimke bez dozvole.'],
    ['oznake', 'Razlikujemo vijest, analizu i mišljenje', 'Analize, komentari i intervjui imaju oznaku iznad naslova. Obična vijest sadrži samo provjerene činjenice i navode s imenom izvora.'],
    ['odgovor', 'Prozvana strana ima pravo na odgovor', 'Kada nekome nešto stavljamo na teret, oslanjamo se na dokumente i navodimo posljednju javnu izjavu te osobe ili institucije. Svako ko smatra da je tekst netačan može tražiti ispravku ili objavu odgovora.'],
    ['nevinost', 'Sumnja nije krivica', 'Do pravosnažne presude pišemo „osumnjičeni“ i „optuženi“. Naslovi ne smiju čitaoca navesti na zaključak koji tekst ne dokazuje.'],
    ['ispravke', 'Ispravke su vidljive', 'Grešku ispravljamo odmah, žutom oznakom ISPRAVKA uz naslov i napomenom na dnu teksta: šta je bilo pogrešno i kada smo ispravili.'],
    ['hronika', 'Hronika s dostojanstvom', 'Ne objavljujemo imena i fotografije žrtava bez saglasnosti porodice, ni detalje koji ne služe javnom interesu.'],
    ['sponzorisano', 'Plaćeni sadržaj je jasno označen', 'Sponzorisani tekstovi imaju oznaku SPONZORISANO, drugačiju boju i ime naručioca. Oglašivači ne utiču na uredničke odluke.'],
    ['dojave', 'Dojave i zaštita izvora', `Dojave primamo na ${SITE.email.dojave}. Svaku provjeravamo prije objave, a identitet izvora ne otkrivamo nikome.`]
  ];
  const body = `<div class="wrap">
  ${crumbs(bc, L)}
  <div class="kr">
    <div>
      <span class="kicker quiet">O portalu</span>
      <h1 class="display" style="margin-top:10px">Kako radimo</h1>
      <p class="lead" style="margin-top:16px">UZVIČNIK! je nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju. Ovo su urednička pravila po kojima objavljujemo. Ako ih prekršimo, recite nam.</p>
      <ol class="rules">${rules.map(([id, h, t]) => `<li id="${id}"><h2 class="h3">${esc(h)}</h2><p>${esc(t)}</p></li>`).join('')}</ol>
    </div>
    <aside class="rail" style="border:0;padding:0">
      <div class="box">
        <span class="kicker">Kontakt redakcije</span>
        <dl>
          <dt>Redakcija</dt><dd>${esc(SITE.email.kontakt)}</dd>
          <dt>Dojave i ispravke</dt><dd>${esc(SITE.email.dojave)}</dd>
          <dt>Oglašavanje</dt><dd>${esc(SITE.email.marketing)}</dd>
        </dl>
        <p><a class="tl" href="${L('/kontakt')}">Svi kontakti</a></p>
        <a class="btn y" href="${L('/')}" style="margin-top:8px">Nazad na naslovnicu</a>
      </div>
      ${sideLinks(L, 'kako-radimo')}
    </aside>
  </div>
</div>`;
  pages.push({ path: '/kako-radimo', file: 'kako-radimo.html', depth: d, cur: 'kako-radimo', title: 'Kako radimo – urednička pravila | UZVIČNIK!',
    desc: 'Urednička pravila portala UZVIČNIK!: provjera činjenica, navođenje izvora, pravo na odgovor, vidljive ispravke, zaštita izvora i jasno označen plaćeni sadržaj.',
    og: '/img/og/kako-radimo.png', ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', url: abs('/kako-radimo'), name: 'Kako radimo', inLanguage: SITE.jezik, about: ORG }, crumbLd(bc)], body, prio: '0.6', freq: 'monthly' });
}


/* kontakt */
{
  const d = 0, { link: L } = mk(d);
  const bc = [['Naslovnica', '/'], ['Kontakt', '/kontakt']];
  const rows = [
    ['Redakcija', SITE.email.kontakt, 'Opća pitanja, prijedlozi tema i saradnja.'],
    ['Dojave', SITE.email.dojave, 'Dokumenti, fotografije i tragovi. Svaku dojavu provjeravamo prije objave, a identitet izvora ne otkrivamo.'],
    ['Ispravke', SITE.email.dojave, 'Ako ste u našem tekstu pronašli grešku, napišite nam šta je netačno i gdje. Ispravke objavljujemo vidljivo.'],
    ['Oglašavanje', SITE.email.marketing, 'Oglasni prostor i sponzorisani sadržaj, uvijek jasno označen kao plaćeni.'],
    ['Privatnost i podaci', SITE.email.privatnost, 'Zahtjevi u vezi s ličnim podacima (pristup, ispravka, brisanje).']
  ];
  const body = `<div class="wrap">
  ${crumbs(bc, L)}
  <div class="kr">
    <div>
      <span class="kicker quiet">O portalu</span>
      <h1 class="display" style="margin-top:10px">Kontakt</h1>
      <p class="lead" style="margin-top:16px">Redakciji portala UZVIČNIK! možete pisati e-mailom. Za dojave i ispravke koristite posebnu adresu, da vaša poruka stigne pravo do urednika.</p>
      <ul class="contacts">${rows.map(([t, e, x]) => `<li><h2 class="h3">${esc(t)}</h2><p><a class="mail" href="mailto:${esc(e)}">${esc(e)}</a></p><p class="d">${esc(x)}</p></li>`).join('')}</ul>
    </div>
    <aside class="rail" style="border:0;padding:0">${sideLinks(L, 'kontakt')}</aside>
  </div>
</div>`;
  pages.push({ path: '/kontakt', file: 'kontakt.html', depth: d, cur: 'kontakt', title: 'Kontakt redakcije – dojave, ispravke, oglašavanje | UZVIČNIK!',
    desc: 'Kontakt redakcije portala UZVIČNIK!: e-mail za opća pitanja, dojave, ispravke, oglašavanje i zahtjeve u vezi s ličnim podacima.',
    og: '/img/og/kontakt.png', ld: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: abs('/kontakt'), name: 'Kontakt', inLanguage: SITE.jezik,
      about: { '@type': 'NewsMediaOrganization', '@id': SITE.url + '/#organizacija', name: SITE.name, contactPoint: rows.map(([t, e]) => ({ '@type': 'ContactPoint', contactType: t, email: e, availableLanguage: ['bs', 'hr', 'sr'] })) } }, crumbLd(bc)], body, prio: '0.4', freq: 'yearly' });
}

/* politika privatnosti */
{
  const d = 0, { link: L } = mk(d);
  const bc = [['Naslovnica', '/'], ['Politika privatnosti', '/politika-privatnosti']];
  const ads = !!SITE.adsense;
  const sec = [
    ['ko', 'Ko je odgovoran za vaše podatke', [`Za obradu podataka na sajtu uzvicnik.com odgovorna je redakcija portala UZVIČNIK!. Za sva pitanja o privatnosti pišite na ${SITE.email.privatnost}.`]],
    ['podaci', 'Koje podatke prikupljamo', [
      'Posjeta sajtu: naš hosting automatski bilježi tehničke podatke o svakom zahtjevu (IP adresu, vrstu preglednika, stranicu i vrijeme posjete). Ti podaci služe isključivo za rad i sigurnost sajta.',
      'Newsletter: ako se prijavite, čuvamo vašu e-mail adresu, izabranu kategoriju i izdanje, stranicu s koje ste se prijavili i datum prijave, samo da bismo vam slali newsletter. Podaci se čuvaju u bazi podataka na serveru u Evropskoj uniji (Frankfurt).',
      'E-mail i dojave: kada nam pišete, čuvamo poruku i podatke koje ste sami poslali, da bismo mogli odgovoriti i provjeriti informaciju.',
      'Oglasi: ' + (ads ? 'portal prikazuje oglase putem usluge Google AdSense. Google i njegovi partneri koriste kolačiće i slične tehnologije za prikaz oglasa, mjerenje i, uz vaš pristanak, personalizaciju oglasa.' : 'portal trenutno ne prikazuje oglase. Kada ih uvedemo (Google AdSense), ovaj dio će biti dopunjen, a za posjetioce iz Evropske unije prikazat će se obavještenje za pristanak na kolačiće.')
    ]],
    ['kolacici', 'Kolačići', [
      'Portal sam ne postavlja kolačiće za praćenje. Fontovi i slike učitavaju se s našeg servera, bez usluga trećih strana.',
      ads ? 'Kolačiće postavlja Google radi prikaza oglasa. Posjetioci iz Evropskog ekonomskog prostora, Ujedinjenog Kraljevstva i Švicarske prvo vide obavještenje u kojem mogu dati, odbiti ili kasnije promijeniti pristanak.' : 'Kada uvedemo oglase, kolačiće će postavljati Google, a posjetioci iz Evropskog ekonomskog prostora, Ujedinjenog Kraljevstva i Švicarske prvo će vidjeti obavještenje za pristanak.',
      'Kako Google koristi podatke sa sajtova koji prikazuju njegove oglase opisano je na policies.google.com/technologies/partner-sites. Personalizirane oglase možete isključiti u postavkama oglasa svog Google računa (adssettings.google.com).'
    ]],
    ['osnov', 'Zašto i na kojem osnovu', ['Tehničke podatke obrađujemo zbog legitimnog interesa da sajt radi sigurno. Newsletter i personalizirane oglase samo uz vaš pristanak, koji možete povući u svakom trenutku. Poruke koje nam pošaljete obrađujemo da bismo odgovorili na vaš zahtjev.']],
    ['cuvanje', 'Koliko dugo čuvamo podatke', ['Tehničke zapise čuvamo onoliko koliko ih čuva hosting, najduže nekoliko sedmica. E-mail adresu za newsletter do odjave. Poruke i dojave dok su potrebne za rad redakcije.']],
    ['dijeljenje', 'S kim dijelimo podatke', ['Podatke ne prodajemo. Dijelimo ih samo s pružaocima usluga koje koristimo: hostingom sajta, bazom podataka za newsletter (Supabase, server u EU), servisom za slanje newslettera (kada bude uveden) i Googleom za prikaz oglasa (kada budu uvedeni). Identitet izvora dojava ne dijelimo ni s kim.']],
    ['prava', 'Vaša prava', [`Imate pravo zatražiti pristup svojim podacima, njihovu ispravku ili brisanje, ograničiti obradu, prigovoriti obradi i povući pristanak. Pišite na ${SITE.email.privatnost}. Imate i pravo podnijeti pritužbu nadležnom tijelu za zaštitu ličnih podataka.`]],
    ['izmjene', 'Izmjene', [`Ovu politiku ažuriramo kada uvedemo novu uslugu koja obrađuje podatke. Posljednja izmjena: ${SITE.privatnostDatum}`]]
  ];
  const body = `<div class="wrap">
  ${crumbs(bc, L)}
  <div class="kr">
    <div>
      <span class="kicker quiet">O portalu</span>
      <h1 class="display" style="margin-top:10px">Politika privatnosti</h1>
      <p class="lead" style="margin-top:16px">Kratko i jasno: koje podatke prikupljamo kada posjetite UZVIČNIK!, zašto, koliko dugo ih čuvamo i kako možete ostvariti svoja prava.</p>
      <div class="prose policy">${sec.map(([id, h, ps]) => `<h2 id="${id}">${esc(h)}</h2>${ps.map(t => `<p>${esc(t)}</p>`).join('')}`).join('')}</div>
    </div>
    <aside class="rail" style="border:0;padding:0">${sideLinks(L, 'politika-privatnosti')}</aside>
  </div>
</div>`;
  pages.push({ path: '/politika-privatnosti', file: 'politika-privatnosti.html', depth: d, cur: 'politika-privatnosti', title: 'Politika privatnosti i kolačići | UZVIČNIK!',
    desc: 'Politika privatnosti portala UZVIČNIK!: koje podatke prikupljamo, kolačići i oglasi, koliko dugo čuvamo podatke i kako ostvariti svoja prava.',
    og: '/img/og/privatnost.png', ld: [{ '@context': 'https://schema.org', '@type': 'WebPage', url: abs('/politika-privatnosti'), name: 'Politika privatnosti', inLanguage: SITE.jezik, isPartOf: { '@id': SITE.url + '/#web' } }, crumbLd(bc)], body, prio: '0.3', freq: 'yearly' });
}

/* izvori fotografija */
{
  const d = 0, { asset: A, link: L } = mk(d);
  const bc = [['Naslovnica', '/'], ['Izvori fotografija', '/izvori-fotografija']];
  const used = id => arts.filter(a => a.img === 'foto:' + id);
  const rows = Object.entries(FOTO).filter(([id]) => !id.startsWith('_') && used(id).length).map(([id, f]) => {
    const src = fotoLocal(id) ? A(`/img/foto/${id}-640.jpg`) : commonsUrl(f, 500);
    const lic = f.licencaUrl ? `<a href="${f.licencaUrl}" rel="noopener license" target="_blank">${esc(f.licenca)}</a>` : esc(f.licenca);
    return `<li class="fz"><figure class="fig"><img src="${src}" alt="${esc(f.opis)}" loading="lazy" decoding="async" width="640" height="360"></figure>
      <div><h2 class="h4">${esc(f.opis)}</h2><dl class="fz-dl"><dt>Autor</dt><dd>${esc(f.autor)}</dd><dt>Izvor</dt><dd><a href="${commonsPage(f)}" rel="noopener" target="_blank">Wikimedia Commons: ${esc(f.datoteka)}</a></dd><dt>Licenca</dt><dd>${lic}</dd><dt>Izmjene</dt><dd>${/BY-SA/.test(f.licenca) ? 'Izrezano na 16:9 i smanjeno. Prerađena verzija dijeli se pod istom licencom.' : 'Izrezano na 16:9 i smanjeno.'}</dd><dt>Korišteno u</dt><dd>${used(id).map(a => `<a href="${L(artPath(a))}">${esc(a.h)}</a>`).join('<br>')}</dd></dl></div></li>`;
  }).join('');
  const body = `<div class="wrap">
  ${crumbs(bc, L)}
  <div class="kr">
    <div>
      <span class="kicker quiet">O portalu</span>
      <h1 class="display" style="margin-top:10px">Izvori fotografija</h1>
      <p class="lead" style="margin-top:16px">Na portalu UZVIČNIK! koristimo samo vlastite ilustracije i fotografije sa slobodnim licencama. Ne koristimo fotografije s događaja ni fotografije agencija bez dozvole. Ovdje su navedeni autor, izvor i licenca svake fotografije.</p>
      <ul class="fz-list">${rows}</ul>
      <div class="prose policy">
        <h2 id="ilustracije">Ilustracije</h2><p>Ilustracije bez oznake autora autorsko su djelo redakcije UZVIČNIK!. Mogu se preuzeti uz navođenje izvora i link na portal.</p>
        <h2 id="fontovi">Fontovi</h2><p>Portal koristi fontove Bitter i Fira Sans, objavljene pod licencom SIL Open Font License 1.1.</p>
        <h2 id="prijava">Primjedbe</h2><p>Ako smatrate da je neka fotografija pogrešno označena ili da je koristimo bez prava, pišite na ${esc(SITE.email.kontakt)}. Provjerit ćemo i ispraviti ili ukloniti fotografiju.</p>
      </div>
    </div>
    <aside class="rail" style="border:0;padding:0">${sideLinks(L, 'izvori-fotografija')}</aside>
  </div>
</div>`;
  pages.push({ path: '/izvori-fotografija', file: 'izvori-fotografija.html', depth: d, cur: 'izvori-fotografija', title: 'Izvori fotografija i licence | UZVIČNIK!',
    desc: 'Autori, izvori i licence fotografija na portalu UZVIČNIK!: slobodne fotografije s Wikimedia Commonsa i vlastite ilustracije redakcije.',
    og: '/img/og/naslovna.png', ld: [{ '@context': 'https://schema.org', '@type': 'WebPage', url: abs('/izvori-fotografija'), name: 'Izvori fotografija', inLanguage: SITE.jezik, isPartOf: { '@id': SITE.url + '/#web' } }, crumbLd(bc)], body, prio: '0.3', freq: 'monthly' });
}

/* članci */
for (const a of arts) {
  const d = 1, { asset: A, link: L } = mk(d);
  const p = artPath(a);
  const bc = [['Naslovnica', '/'], [RUB[a.r].n, '/' + a.r], [a.h, p]];
  const izv = [...(a.izv || [['Izvori', 'Vlastita provjera redakcije UZVIČNIK!']])];
  if (isFoto(a)) { const f = fotoOf(a); izv.push(['Fotografija', `${f.opis}. Autor: ${f.autor}. Izvor: Wikimedia Commons, ${commonsPage(f)}. Licenca: ${f.licenca}${f.licencaUrl ? ', ' + f.licencaUrl : ''}. ${/BY-SA/.test(f.licenca) ? 'Fotografija je izrezana na format 16:9 i smanjena; prerađena verzija dijeli se pod istom licencom.' : 'Fotografija je izrezana na format 16:9 i smanjena.'}`]); }
  else if (a.img) izv.push(['Ilustracija', 'Autorsko djelo redakcije UZVIČNIK!.']);
  const rel = [...inRub(a.r).filter(x => x !== a), ...news.filter(x => x.r !== a.r && x !== a)].slice(0, 3);
  const body = `<div class="wrap">
  ${crumbs(bc.slice(0, 2).concat([[trim(a.h, 60), p]]), L)}
  <div class="art">
    <article>
      ${heads(a, L)}
      <h1 class="h1">${esc(a.h)}</h1>
      <p class="lead">${esc(a.d)}</p>
      <div class="byl"><p class="meta">Autor: <b>${esc(a.a)}</b></p><p class="meta">Objavljeno ${time(a)}</p>${a.azurirano ? `<p class="meta">Ažurirano <time datetime="${iso(a.azurirano)}">${fmt(a.azurirano)}</time></p>` : ''}</div>
      <div class="share"><button class="btn o" type="button" id="copy" data-url="${abs(p)}">Kopiraj link</button><a class="btn o" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(abs(p))}" target="_blank" rel="noopener">Podijeli na Facebooku</a><a class="btn o" href="https://x.com/intent/post?url=${encodeURIComponent(abs(p))}" target="_blank" rel="noopener">Podijeli na X</a></div>
      ${a.img ? `<figure class="big-fig">${fig(a, A, false)}${fotoCap(a) ? `<figcaption class="cap">${fotoCap(a)}</figcaption>` : ''}</figure>` : ''}
      <div class="prose">${a.p.map(para).join('')}</div>
      <aside class="src" aria-label="Izvori i provjera"><span class="kicker">Izvori i provjera</span><dl>${izv.map(([t, dd]) => `<dt>${esc(t)}</dt><dd>${linkify(dd)}</dd>`).join('')}</dl></aside>
      ${a.isp ? `<div class="corr" role="note"><span class="lbl ispravka">Ispravka</span><div><p>${esc(a.isp.txt)}</p><p class="meta">Ispravljeno ${fmt(a.isp.kad)}</p></div></div>` : ''}
      ${a.tagovi && a.tagovi.length ? `<p class="tags">${a.tagovi.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
      <p class="meta" style="margin-top:24px">Autor teksta: ${esc(a.a)}. Tekst je autorsko djelo objavljeno na portalu UZVIČNIK!. Preuzimanje je dozvoljeno uz navođenje autora, izvora i link na original.</p>
    </article>
    <aside class="rail" aria-label="Najnovije"><h2 class="kicker">Najnovije</h2><ol class="feed">${news.filter(x => x !== a).slice(0, 6).map(x => feedLi(x, L)).join('')}</ol></aside>
  </div>
  ${rel.length ? `<section class="sec" aria-labelledby="s-rel"><div class="sech"><h2 class="kicker" id="s-rel">Još iz rubrike</h2><a class="more" href="${L('/' + a.r)}">Sve iz rubrike</a></div><div class="rel">${rel.map(x => card(x, L, A)).join('')}</div></section>` : ''}
</div>`;
  const ldArt = { '@context': 'https://schema.org', '@type': a.l === 'komentar' ? 'OpinionNewsArticle' : a.l === 'analiza' ? 'AnalysisNewsArticle' : 'NewsArticle',
    '@id': abs(p) + '#clanak', mainEntityOfPage: abs(p), url: abs(p), headline: trim(a.h, 110), description: a.d, inLanguage: SITE.jezik,
    datePublished: iso(a.datum), dateModified: iso(a.azurirano || a.datum), articleSection: RUB[a.r].n, keywords: (a.tagovi || []).join(', ') || undefined,
    image: isFoto(a) && fotoLocal(a.img.slice(5)) ? [{ '@type': 'ImageObject', url: abs(ogOf(a)), contentUrl: abs(ogOf(a)), width: 1200, height: 675, caption: fotoOf(a).opis, creditText: fotoOf(a).autor + ' / Wikimedia Commons', creator: { '@type': 'Person', name: fotoOf(a).autor }, copyrightNotice: fotoOf(a).autor, ...(fotoOf(a).licencaUrl ? { license: fotoOf(a).licencaUrl } : {}), acquireLicensePage: commonsPage(fotoOf(a)) }] : [abs(ogOf(a))], isAccessibleForFree: true, wordCount: a.p.map(x => typeof x === 'string' ? x : (x.h2 || x.q || (x.ul || []).join(' ') || (x.t || []).flat().join(' '))).join(' ').split(/\s+/).length,
    author: /^Redakcija/.test(a.a) ? { '@type': 'Organization', name: 'Redakcija UZVIČNIK!', url: SITE.url + '/' } : { '@type': 'Person', name: a.a },
    publisher: { '@type': 'NewsMediaOrganization', '@id': SITE.url + '/#organizacija', name: SITE.name, logo: { '@type': 'ImageObject', url: SITE.url + '/img/icon-512.png' } },
    ...(a.mj ? { contentLocation: { '@type': 'Place', name: a.mj } } : {}) };
  pages.push({ path: p, file: `${a.r}/${a.id}.html`, depth: d, cur: a.r, article: a, title: a.seo || `${trim(a.h, 70)} | UZVIČNIK!`, ogTitle: a.h, desc: trim(a.md || a.d, 160), kw: (a.tagovi || []).join(', '),
    og: ogOf(a), ld: [ldArt, crumbLd(bc)], body, prio: '0.7', freq: 'daily', lastmod: a.azurirano || a.datum });
}

/* 404 */
{
  const { link: L } = mk(0);
  pages.push({ path: '/404', file: '404.html', depth: 0, noindex: true, nosm: true, title: 'Stranica nije pronađena | UZVIČNIK!', desc: 'Tražena stranica na portalu UZVIČNIK! ne postoji ili je premještena. Pogledajte najnovije vijesti iz BiH, Hrvatske i Srbije.', ld: [],
    body: `<div class="wrap"><section class="prazno"><span class="kicker">Greška 404</span><h1 class="display">Stranica nije pronađena</h1><p class="lead">Adresa je možda pogrešno upisana ili je stranica premještena.</p><div class="more2"><a class="btn" href="${L('/')}">Na naslovnicu</a><a class="btn o" href="${L('/najnovije')}">Sve vijesti</a></div></section>${directory(L)}</div>` });
}

/* ---------- pisanje ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('static', OUT, { recursive: true });
if (!PREVIEW) {
  for (const pg of pages) {
    const f = path.join(OUT, pg.file);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, page(pg));
  }
} else {
  /* pregled: sve stranice u jednom index.html, prelaz preko #adrese */
  const key = p => (p === '/' ? 'naslovna' : p.slice(1).replace('/', '--'));
  const html = pages.map(pg => ({ pg, h: page(pg) }));
  const mainOf = h => h.slice(h.indexOf('<main id="sadrzaj">') + 19, h.indexOf('</main>'));
  const home = html[0].h;
  const all = html.map(({ pg, h }) => `<div data-p="${key(pg.path)}" data-title="${esc(pg.title)}"${pg.path === '/' ? '' : ' hidden'}>${mainOf(h)}</div>`).join('\n');
  const out = home.slice(0, home.indexOf('<main id="sadrzaj">') + 19) + '\n' + all + '\n' + home.slice(home.indexOf('</main>'));
  fs.writeFileSync(path.join(OUT, 'index.html'), out);
}

/* sitemap.xml */
const smDate = d => iso(d || NOW);
const sm = pages.filter(p => !p.nosm).map(p => `  <url><loc>${abs(p.path)}</loc><lastmod>${smDate(p.lastmod)}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.prio}</priority></url>`).join('\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);

/* news sitemap (Google News: članci iz posljednjih 48 sati) */
const fresh = arts.filter(a => NOW - new Date(a.datum) < 48 * 3600e3);
fs.writeFileSync(path.join(OUT, 'news-sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${fresh.map(a => `  <url><loc>${abs(artPath(a))}</loc><news:news><news:publication><news:name>UZVIČNIK!</news:name><news:language>${SITE.jezik}</news:language></news:publication><news:publication_date>${iso(a.datum)}</news:publication_date><news:title>${esc(a.h)}</news:title></news:news></url>`).join('\n')}\n</urlset>\n`);

/* rss.xml */
const rfc = d => new Date(d).toUTCString();
fs.writeFileSync(path.join(OUT, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>UZVIČNIK! – vijesti iz BiH, Hrvatske i Srbije</title>
<link>${SITE.url}/</link>
<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml"/>
<description>Nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju.</description>
<language>${SITE.jezik}</language>
<lastBuildDate>${rfc(NOW)}</lastBuildDate>
${arts.slice(0, 30).map(a => `<item><title>${esc(a.h)}</title><link>${abs(artPath(a))}</link><guid isPermaLink="true">${abs(artPath(a))}</guid><pubDate>${rfc(a.datum)}</pubDate><category>${esc(RUB[a.r].n)}</category><description>${esc(a.d)}</description></item>`).join('\n')}
</channel>
</rss>
`);

/* robots.txt */
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${SITE.url}/sitemap.xml\nSitemap: ${SITE.url}/news-sitemap.xml\n`);

/* ads.txt (Google AdSense) */
fs.writeFileSync(path.join(OUT, 'ads.txt'), SITE.adsense
  ? `google.com, ${SITE.adsense.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
  : '# UZVIČNIK! ads.txt\n# Upiši AdSense ID u src/podaci.mjs (SITE.adsense) i ponovo pokreni build.\n');

/* manifest */
fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({ name: 'UZVIČNIK!', short_name: 'UZVIČNIK!', description: 'Nezavisni informativni portal za BiH, Hrvatsku i Srbiju.', lang: SITE.jezik, start_url: '/', display: 'browser', background_color: '#FFFFFF', theme_color: '#FFD100', icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));

console.log(`UZVIČNIK!: ${pages.length} stranica, ${arts.length} članaka → ${OUT}/`);
if (nacrta) console.log(`${PREVIEW ? 'Pregled prikazuje' : 'Nije objavljeno'} ${nacrta} nacrta bez oznake provjereno: true.`);
