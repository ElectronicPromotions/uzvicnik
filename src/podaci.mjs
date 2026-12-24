/* UZVIČNIK! — rubrike, izdanja i članci.
   Upisuju se samo stvarni, provjereni tekstovi redakcije. Nakon izmjene pokreni: node build.mjs */

export const SITE = {
  url: 'https://uzvicnik.com',
  name: 'UZVIČNIK!',
  slogan: 'Važna dešavanja. Jasne informacije. Odgovornost prema javnosti.',
  email: { kontakt: 'kontakt@uzvicnik.com', dojave: 'dojave@uzvicnik.com', marketing: 'marketing@uzvicnik.com', privatnost: 'privatnost@uzvicnik.com' },
  // Google AdSense: ID izdavača u obliku 'ca-pub-1234567890123456' (prazno = bez oglasa i bez AdSense koda)
  adsense: '',
  // Newsletter: Supabase projekat (javni ključ je namijenjen pregledniku; tabela je zatvorena, radi samo funkcija za prijavu)
  newsletter: { url: 'https://qkxhiiluvgfyzutikakm.supabase.co', kljuc: 'sb_publishable_VnvvX78tIrPFi5ipt0eEtw_dJDdwr04' },
  // Datum posljednje izmjene politike privatnosti
  privatnostDatum: '14. 12. 2026.',
  jezik: 'bs',
  locale: 'bs_BA',
  // GOOGLE_SITE_VERIFICATION: kod iz Google Search Console (meta tag), npr. 'abc123'
  googleVerifikacija: '',
  bingVerifikacija: ''
};

/* Rubrike: n naziv · seo naslov za <title> · d opis (meta description i uvod na stranici) */
export const RUB = {
  politika: { md: 'Politika i vlast u BiH, Hrvatskoj i Srbiji: odluke vlada i parlamenata, izbori, stranke i izjave funkcionera. Provjerene vijesti na portalu UZVIČNIK!', n: 'Politika i vlast', seo: 'Politika i vlast – vijesti iz BiH, Hrvatske i Srbije',
    d: 'Politika i vlast na portalu UZVIČNIK!: odluke vlada i parlamenata, izbori, stranke i izjave funkcionera u Bosni i Hercegovini, Hrvatskoj i Srbiji, uz provjerene činjenice i reakcije svih strana.' },
  drustvo: { md: 'Društvene teme iz BiH, Hrvatske i Srbije: problemi građana, protesti, prava radnika i penzionera i socijalna pitanja. Vijesti portala UZVIČNIK!', n: 'Društvo', seo: 'Društvo – vijesti iz BiH, Hrvatske i Srbije',
    d: 'Društvene teme iz Bosne i Hercegovine, Hrvatske i Srbije: problemi građana, protesti, prava radnika i penzionera, socijalna pitanja i promjene koje utiču na svakodnevni život.' },
  hronika: { md: 'Crna hronika iz BiH, Hrvatske i Srbije: nesreće, kriminal, istrage i suđenja, bez senzacionalizma i uz pretpostavku nevinosti. UZVIČNIK!', n: 'Hronika', q: 1, seo: 'Hronika – crna hronika BiH, Hrvatske i Srbije',
    d: 'Hronika iz BiH, Hrvatske i Srbije: nesreće, kriminal, policijske istrage i sudski postupci. Izvještavamo bez senzacionalizma, uz poštovanje žrtava i pretpostavke nevinosti.' },
  institucije: { md: 'Kako rade policija, sudovi, tužilaštva i inspekcije u BiH, Hrvatskoj i Srbiji: odluke, odgovornost i propusti, zasnovano na dokumentima.', n: 'Institucije', seo: 'Institucije – rad policije, sudova i inspekcija',
    d: 'Kako rade institucije u BiH, Hrvatskoj i Srbiji: policija, sudovi, tužilaštva, inspekcije i javne službe. Odluke, odgovornost, rezultati i propusti, zasnovano na dokumentima.' },
  'pod-lupom': { md: 'Istraživačko novinarstvo portala UZVIČNIK!: javni novac, javne nabavke, korupcija i sukob interesa u BiH, Hrvatskoj i Srbiji.', n: 'Pod lupom', seo: 'Pod lupom – istraživačko novinarstvo o javnom novcu',
    d: 'Pod lupom je istraživačka rubrika portala UZVIČNIK!: javni novac, javne nabavke, korupcija i sukob interesa u Bosni i Hercegovini, Hrvatskoj i Srbiji, dokumentovano i provjereno.' },
  nvo: { md: 'Udruženja, fondacije i nevladin sektor u BiH, Hrvatskoj i Srbiji: grantovi, donacije, javni pozivi i trošenje javnog novca.', n: 'NVO i javni sektor', seo: 'NVO i javni sektor – grantovi, donacije i javni novac',
    d: 'Nevladine organizacije, udruženja i fondacije u BiH, Hrvatskoj i Srbiji: grantovi, donacije, javni pozivi i kako se troši javni novac dodijeljen nevladinom sektoru.' },
  obrazovanje: { md: 'Obrazovanje u BiH, Hrvatskoj i Srbiji: škole, fakulteti, studentski domovi, reforme i obrazovne politike. Vijesti portala UZVIČNIK!', n: 'Obrazovanje', seo: 'Obrazovanje – škole, fakulteti i studenti',
    d: 'Obrazovanje u Bosni i Hercegovini, Hrvatskoj i Srbiji: škole, fakulteti, studentski domovi, reforme i obrazovne politike, iz ugla učenika, studenata, roditelja i nastavnika.' },
  zdravstvo: { md: 'Zdravstvo u BiH, Hrvatskoj i Srbiji: bolnice, domovi zdravlja, liste čekanja, lijekovi i dostupnost usluga. Vijesti portala UZVIČNIK!', n: 'Zdravstvo', seo: 'Zdravstvo – bolnice, liste čekanja i zdravstveni sistem',
    d: 'Zdravstvo u BiH, Hrvatskoj i Srbiji: bolnice i domovi zdravlja, liste čekanja, cijene lijekova, javno zdravstvo i dostupnost zdravstvenih usluga građanima.' },
  region: { md: 'Vijesti iz regiona i svijeta važne za BiH, Hrvatsku i Srbiju: odnosi susjednih država, granice, Evropska unija i međunarodna politika.', n: 'Region i svijet', seo: 'Region i svijet – vijesti iz regiona i svijeta',
    d: 'Vijesti iz regiona i svijeta važne za građane Bosne i Hercegovine, Hrvatske i Srbije: odnosi susjednih država, granice, Evropska unija i međunarodna politika.' },
  misljenja: { md: 'Komentari i kolumne portala UZVIČNIK! o politici, institucijama i društvu u BiH, Hrvatskoj i Srbiji, jasno odvojeni od vijesti.', n: 'Mišljenja', seo: 'Mišljenja – komentari i kolumne',
    d: 'Komentari i kolumne na portalu UZVIČNIK! o politici, institucijama i društvu u BiH, Hrvatskoj i Srbiji. Mišljenja su jasno odvojena od vijesti.' }
};

/* Izdanja: posebne stranice /bih, /hrvatska, /srbija (z u članku: 'ba' | 'hr' | 'rs') */
export const IZD = {
  bih: { z: 'ba', n: 'Bosna i Hercegovina', h1: 'Vijesti iz Bosne i Hercegovine', seo: 'Vijesti BiH – portal za Bosnu i Hercegovinu',
    d: 'Najnovije vijesti iz Bosne i Hercegovine na portalu UZVIČNIK!: politika, institucije, hronika, društvo i javni novac, provjereno i jasno, bez senzacionalizma.' },
  hrvatska: { z: 'hr', n: 'Hrvatska', h1: 'Vijesti iz Hrvatske', seo: 'Vijesti Hrvatska – portal za Hrvatsku',
    d: 'Najnovije vijesti iz Hrvatske na portalu UZVIČNIK!: politika, institucije, hronika, društvo i javni novac, provjereno i jasno, bez senzacionalizma.' },
  srbija: { z: 'rs', n: 'Srbija', h1: 'Vijesti iz Srbije', seo: 'Vijesti Srbija – portal za Srbiju',
    d: 'Najnovije vijesti iz Srbije na portalu UZVIČNIK!: politika, institucije, hronika, društvo i javni novac, provjereno i jasno, bez senzacionalizma.' }
};

/* Članci. Oblik jednog članka:
   { id:'kratki-naziv-bez-kvacica', r:'politika', z:'ba'|'hr'|'rs',
     img:'naziv' (opcionalno, iz img/ilustracije/ ili img/foto/),
     h:'Naslov', d:'Lid (1–2 rečenice, ide i u meta description)',
     a:'Redakcija UZVIČNIK!', mj:'Mjesto',
     datum:'2026-12-14T09:12:00+01:00', azurirano:'2026-12-14T14:47:00+01:00' (opcionalno),
     l:'analiza'|'komentar'|'intervju'|'uzivo' (opcionalno),
     tagovi:['Budžet','Parlament'] (opcionalno),
     p:['Pasus', {h2:'Međunaslov'}, {q:'„Izjava“', c:'Ko je rekao'}],
     izv:[['Dokumenti','...'],['Provjereno','...'],['Odgovor','...']],
     isp:{txt:'Šta je ispravljeno', kad:'2026-12-14T14:47:00+01:00'} (opcionalno),
     provjereno: true  ← postavlja SAMO urednik nakon pune provjere (PROVJERA-CINJENICA.md).
                         Bez ovoga članak se NE objavljuje na sajtu; vidi se samo u pregledu kao NACRT. }
   Članak dobija adresu /<rubrika>/<id>, npr. /politika/budzet-usvojen-bez-rasprave */
import { CLANCI } from './clanci.mjs';
import { CLANCI2 } from './clanci2.mjs';
import { CLANCI3 } from './clanci3.mjs';
export const ARTS = [...CLANCI3, ...CLANCI2, ...CLANCI];

/* Naslovnica: id-jevi članaka po pozicijama. Prazno = uzima najnovije. */
export const NASLOVNA = {
  uzivo: null,
  glavna: 'cijena-dizela-bih-koliko-ide-drzavi-akcize-pdv-po-litru',
  ispod: ['dejan-soskic-kandidat-za-mandatara-srbija-rok-za-vladu-15-februar', 'baric-eksplozija-prva-iskra-steta-kuce-zrtve-istraga-stanje', 'udruzenje-poljoprivrednika-fbih-dizel-robne-rezerve-blokada-orasje'],
  najcitanije: ['cijena-dizela-bih-koliko-ide-drzavi-akcize-pdv-po-litru', 'minimalna-plata-2027-bih-srbija-hrvatska-poredjenje-iznosi', 'vucevic-pritvor-sapic-prijava-imovina-sta-tvrde-tuzilastva', 'esdnevnik-upad-maloljetnik-novi-sad-sta-znaci-za-ucenike-roditelje', 'pticja-gripa-h5n1-brodski-stupnik-zone-sta-znaci-za-bih'],
  politika: [],
  lupa: 'mup-kantona-sarajevo-oklopna-vozila-tender-395-miliona-km',
  kolone: ['drustvo', 'institucije', 'hronika', 'region'],
  kolone2: ['obrazovanje', 'zdravstvo', 'nvo'],
  teme: [] // [['Naziv teme', '/putanja'], ...]
};
