# UZVIČNIK!

Nezavisni informativni portal za Bosnu i Hercegovinu, Hrvatsku i Srbiju. Statični sajt koji se generiše jednom Node skriptom, bez zavisnosti.

## Struktura

```
build.mjs           generator: od src/podaci.mjs pravi sve stranice u public/
src/podaci.mjs      podaci o sajtu, rubrike, izdanja i članci
static/             css, js, fontovi, slike, favicon (kopira se u public/)
licence/            OFL licence fontova
vercel.json         build, čisti URL-ovi, keširanje
```

## Stranice i adrese

| Adresa | Šta je |
| --- | --- |
| `/` | naslovnica |
| `/bih`, `/hrvatska`, `/srbija` | izdanja po državama |
| `/politika`, `/drustvo`, `/hronika`, `/institucije`, `/pod-lupom`, `/nvo`, `/obrazovanje`, `/zdravstvo`, `/region`, `/misljenja` | rubrike |
| `/najnovije` | sve vijesti |
| `/kako-radimo` | urednička pravila |
| `/kontakt` | kontakt redakcije |
| `/politika-privatnosti` | politika privatnosti i kolačići |
| `/<rubrika>/<id>` | članak |

## SEO koji generator radi za svaku stranicu

- jedinstven `<title>` i `meta description`
- `canonical` na https://uzvicnik.com/...
- `robots` (index, follow, velike slike u pretrazi)
- Open Graph i Twitter kartica, posebna slika 1200×630 za svaku rubriku i izdanje
- strukturirani podaci (JSON-LD): NewsMediaOrganization i WebSite na naslovnici, CollectionPage i BreadcrumbList na rubrikama, NewsArticle / AnalysisNewsArticle / OpinionNewsArticle na člancima
- vidljiva putanja (breadcrumb), jedan H1 po stranici, interni linkovi na sve rubrike i izdanja
- `sitemap.xml`, `news-sitemap.xml` (Google News, članci iz zadnjih 48 h), `rss.xml`, `robots.txt`, `site.webmanifest`, favicon set

## Pisanje

Svaki tekst se piše po `UPUTSTVO-ZA-PISANJE.md`: minimumi po vrsti teksta, istraživanje, sagovornici, provjera činjenica i kontrolna lista prije objave.

## Dodavanje članka

1. U `src/podaci.mjs` dodaj objekat u `ARTS` (oblik je opisan u komentaru iznad).
2. `node build.mjs` lokalno, ili samo `git push` – Vercel sam pokreće build.

Članke piše redakcija vlastitim riječima. Kada se prati vijest koju je prvi objavio drugi medij, taj medij se navodi u `izv` s linkom na original.

## Lokalni pregled

```
node build.mjs --preview
```
Otvori `preview/index.html` u pregledniku (linkovi s .html, radi bez servera).

## GitHub i Vercel

```
git init
git add .
git commit -m "UZVIČNIK!"
git branch -M main
git remote add origin https://github.com/KORISNIK/uzvicnik.git
git push -u origin main
```

Na Vercelu: Add New → Project → izaberi repozitorij. Postavke se čitaju iz `vercel.json` (Build: `node build.mjs`, Output: `public`). Domenu `uzvicnik.com` dodaj u Settings → Domains.

## Objava članaka

Članak ide na sajt samo ako u `src/clanci.mjs` ima `provjereno: true`. To polje upisuje urednik nakon pune provjere činjenica (vidi `PROVJERA-CINJENICA.md` i tačku 7 u `UPUTSTVO-ZA-PISANJE.md`). Nacrti se vide samo u pregledu (`node build.mjs --preview`), označeni kao NACRT.

## Fotografije

Članci koriste naše ilustracije (`static/img/ilustracije/`) ili slobodne fotografije s Wikimedia Commonsa. Popis fotografija, autora i licenci je u `static/img/foto/izvori.json`.

- Nova fotografija: dodaj unos u `izvori.json` (tačan naziv datoteke s Commonsa, opis, autor, licenca), a u članku upiši `img: 'foto:<id>'`.
- GitHub akcija **Fotografije** (`.github/workflows/slike.yml`) nakon svakog pusha na `main` preuzme nove fotografije, izreže ih na 16:9 i kompresuje u `<id>-1200.jpg` i `<id>-640.jpg`, pa ih sama sačuva u repo. Može se pokrenuti i ručno: Actions → Fotografije → Run workflow.
- Dok akcija ne preuzme fotografiju, sajt je privremeno prikazuje direktno s Wikimedije.
- Ispod svake fotografije automatski se ispisuju autor, izvor i licenca (CC BY-SA to zahtijeva).
- Fotografije s događaja i fotografije agencija ne koristimo.

## Newsletter

Prijave s forme idu u Supabase bazu (projekat `uzvicnik`, server u Frankfurtu), tabela `newsletter_pretplatnici`. Tabela je zatvorena za javnost: preglednik može samo pozvati funkciju `prijava_newsletter`, koja ne otkriva da li je adresa već prijavljena.

- Pregled i izvoz pretplatnika: Supabase → projekat `uzvicnik` → Table Editor → `newsletter_pretplatnici` → Export to CSV.
- Adresa projekta i javni ključ su u `src/podaci.mjs` (`SITE.newsletter`). Javni (publishable) ključ je namijenjen pregledniku i smije biti u kodu.
- Slanje newslettera: CSV uvezi u servis za slanje (Brevo, Buttondown, Mailchimp) ili kasnije poveži automatski.

## Google AdSense

1. Prijavi uzvicnik.com u AdSense tek kad portal ima 20–30 vlastitih, dobrih tekstova u više rubrika.
2. ID izdavača (`ca-pub-…`) upiši u `src/podaci.mjs` → `SITE.adsense` i pushaj. Build automatski:
   - doda AdSense kod i `google-adsense-account` meta tag na sve stranice,
   - napravi ispravan `ads.txt`,
   - dopuni Politiku privatnosti dijelom o Google oglasima.
3. U AdSenseu: Privacy & messaging → uključi Googleovu poruku za pristanak (certificirani CMP) za EEA, UK i Švicarsku. Bez toga oglasi posjetiocima iz Hrvatske i EU neće raditi kako treba.
4. U Account → Settings provjeri da je u `sellers.json` prodavač označen kao povjerljiv (Confidential).

## Nakon objave (obavezno za Google)

1. Google Search Console: dodaj domenu uzvicnik.com, potvrdi je (DNS ili meta tag u `SITE.googleVerifikacija`), pa pošalji `https://uzvicnik.com/sitemap.xml` i `news-sitemap.xml`.
2. Bing Webmaster Tools: isto (`SITE.bingVerifikacija`).
3. Google News Publisher Center: prijavi portal kad bude imao redovne objave.
