/* Treći krug članaka (24. 12. 2026). Aktuelne teme, vlastiti ugao i vlastiti izračuni,
   na osnovu službenih saopćenja i provjerenih medijskih izvještaja navedenih u „Izvori i provjera“. */

const A = 'Ivan Rebac';

export const CLANCI3 = [

/* ———————————————— POLITIKA ———————————————— */
{
  id: 'dejan-soskic-kandidat-za-mandatara-srbija-rok-za-vladu-15-februar',
  r: 'politika', z: 'rs', img: 'foto:kovanice-u-ruci',
  h: 'Guverner koji je 2012. dao ostavku zbog jednog zakona sada bi mogao voditi Srbiju: do roka za vladu ostalo je 53 dana',
  seo: 'Dejan Šoškić kandidat za mandatara: ko je i šta slijedi | UZVIČNIK!',
  d: 'Studentski pokret i Studentska lista izabrali su Dejana Šoškića, bivšeg guvernera Narodne banke Srbije, za kandidata za mandatara. Ko je on, kako je izabran i koji su koraci do nove vlade prije roka 15. februara 2027.',
  md: 'Dejan Šoškić je kandidat Studentske liste za mandatara Vlade Srbije. Biografija, rezultati glasanja i rok za formiranje vlade 15. februara 2027.',
  a: A, datum: '2026-12-24T08:10:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Dejan Šoškić', 'Vlada Srbije', 'Mandatar', 'Studentska lista', 'Narodna banka Srbije', 'Srbija'],
  p: [
    '==Studentski pokret i Studentska lista izabrali su profesora Ekonomskog fakulteta u Beogradu Dejana Šoškića za svog kandidata za mandatara nove Vlade Srbije.== Vijest su u noći između 22. i 23. decembra prenijeli srbijanski mediji, pozivajući se na rezultate glasanja plenuma fakulteta i kandidata Studentske liste, dok se Studentski pokret, prema agenciji Beta, nije zvanično oglasio imenom.',
    'Šoškić nije nepoznato ime. Bio je guverner Narodne banke Srbije i s te funkcije otišao je prije isteka mandata, u sporu oko zakona kojim je nova vlast mijenjala pravila za centralnu banku.',
    { h2: 'Kako je izabran' },
    'Prema pravilima koja je objavio Studentski pokret, glas plenuma jedne visokoškolske ustanove vrijedio je tri boda, a glas kandidata Studentske liste jedan bod. U uži krug ušla su četiri kandidata, a pobjednik se tražio sistemom eliminacije, u kojem ispada kandidat s najmanje bodova.',
    { t: [
      ['', 'Bodovi'],
      ['Glasovi plenuma', '144'],
      ['Glasovi kandidata Studentske liste', '133'],
      ['Ukupno', '277']
    ], cap: 'Rezultat Dejana Šoškića prema izvještajima N1, Studija B i Nezavisnih novina od 23. 12. 2026. Bodovi plenuma odgovaraju glasovima 48 plenuma (144 : 3), izračun UZVIČNIK!' },
    'Studio B navodi da je Šoškić već u prvom krugu dobio više od polovine bodova. U užem krugu bili su i poslanici Studentske liste Jugoslav Gašić i Vesna Spasojević Brkić te bivši dekan Fakulteta dramskih umjetnosti Miloš Pavlović.',
    'Put do ovog imena nije bio pravolinijski. Početkom decembra plenumi su kao kandidata predstavili Jugoslava Gašića, ali on nije dobio podršku poslanika Studentske liste, nakon čega su pravila promijenjena tako da u izboru ravnopravnije učestvuju i kandidati liste.',
    { h2: 'Ko je Dejan Šoškić' },
    { ul: [
      'profesor Ekonomskog fakulteta Univerziteta u Beogradu, stručnjak za monetarnu ekonomiju, bankarstvo i finansije;',
      'u julu 2010. izabran je za guvernera Narodne banke Srbije na šestogodišnji mandat, na prijedlog tadašnjeg premijera Mirka Cvetkovića, kao nestranačka ličnost;',
      'u avgustu 2012. podnio je ostavku tokom skupštinske rasprave o izmjenama Zakona o NBS koje je predložila tadašnja nova koalicija SNS i SPS, uz upozorenje da one ugrožavaju nezavisnost centralne banke; naslijedila ga je Jorgovanka Tabaković;',
      'na izborima 25. oktobra 2026. bio je 27. na Studentskoj listi, izabran je za poslanika i postao predsjednik skupštinskog Odbora za finansije.'
    ] },
    { h2: 'Šta mora da se desi do 15. februara' },
    '==Rok za formiranje nove vlade je 15. februar 2027., što od 24. decembra znači 53 dana.== Kandidat studenata još formalno nije mandatar: prema proceduri koju opisuje Beta, predsjednik Republike najprije obavlja konsultacije sa svim izbornim listama, a zatim Narodnoj skupštini predlaže kandidata koji ima većinu.',
    'Funkciju predsjednika Republike, nakon ostavke Aleksandra Vučića, vrši predsjednik Narodne skupštine Aleksandar Čupić. Studentska lista na izborima je osvojila 140 od 250 mandata, a lista „Aleksandar Vučić – Ujedinjena Srbija“ 103, prema konačnim rezultatima Republičke izborne komisije.',
    'Poslanici Studentske liste najavljuju da će prije izbora vlade biti promijenjen Zakon o ministarstvima, kojim bi broj ministarstava bio smanjen s 30 na oko 20. I taj zakon mora proći raspravu u Skupštini. Šoškić je rekao da bi cijeli proces mogao trajati danima ili sedmicama, a ne duže.',
    { h2: 'Zašto je 2012. važna i danas' },
    'Šoškićeva ostavka iz 2012. bila je jedna od rijetkih u regionu u kojoj je nosilac visoke funkcije otišao zbog principa, a ne zbog afere. Argument koji je tada iznio, da politika ne smije upravljati centralnom bankom, sada će se mjeriti na suprotnoj strani: kao čovjek kojeg bira politički pokret, morat će pokazati kakav odnos prema nezavisnim institucijama ima kada je on taj koji ima vlast.'
  ],
  izv: [
    ['Izbor', 'Beta, 23. 12. 2026, „Studentski pokret i Studentska lista izabrali Šoškića za mandatara nove Vlade Srbije“: https://beta.rs/content/258172-studentski-pokret-i-studentska-lista-izabrali-soskica-za-mandatara-nove-vlade-srbije ; Al Jazeera Balkans, 23. 12. 2026: https://balkans.aljazeera.net/news/balkan/2026/12/23/studentski-pokret-i-studentska-lista-izabrali-dejana-soskica-za-mandatara-nove-vlade-srbije'],
    ['Bodovi', 'Studio B, 23. 12. 2026: https://studiob.rs/dejan-soskic-je-mandatar-zavrseno-glasanje-studentskog-pokreta-i-studentske-liste-evo-koliko-je-koji-kandidat-dobio-glasova ; Nezavisne novine, 23. 12. 2026 (277 bodova): https://www.nezavisne.com/novosti/ex-yu/Dejan-Soskic-izabran-za-mandatara-nove-Vlade-Srbije/998436'],
    ['Pravila glasanja', 'N1, pravila užeg kruga (plenum 3 boda, kandidat liste 1 bod): https://n1info.rs/vesti/sastanak-studentskog-pokreta-i-studentske-liste-predstavljaju-se-kandidati-koji-su-usli-u-uzi-krug-za-izbora-mandatara/ ; Večernje novosti o toku procesa: https://www.novosti.rs/c/vesti/politika/1681831/vlada-srbije-mandatar-dejan-soskic-premijer-vlade-srbije'],
    ['Rezultati izbora', 'Rezultati RIK prema Večernjim novostima (140 i 103 mandata): https://www.novosti.rs/vesti/politika/1670838/oglasila-studentska-lista-posle-konsultacija-predsednik-skupstine-broj-potpredsednika-bice-izglasani-vecinom-sednici'],
    ['Izračun', 'Broj dana od 24. 12. 2026. do 15. 2. 2027. (7 + 31 + 15 = 53) i broj plenuma (144 : 3 = 48) izračunao je UZVIČNIK!.']
  ]
},

/* ———————————————— DRUŠTVO ———————————————— */
{
  id: 'cijena-dizela-bih-koliko-ide-drzavi-akcize-pdv-po-litru',
  r: 'drustvo', z: 'ba', img: 'foto:magistralni-put-zenica',
  h: 'Litar dizela 3,41 KM: od toga 1,20 KM uzima država, a radnik na minimalcu za pun rezervoar radi 29 sati',
  seo: 'Cijena dizela u BiH: koliko po litru ide državi | UZVIČNIK!',
  d: 'Dizel u BiH košta prosječno 3,41 KM, oko 46 posto više nego u oktobru 2025. Izračunali smo koliko od svakog litra odlazi na akcize, putarine i PDV i koliko sati rada košta rezervoar od 50 litara.',
  md: 'Koliko od cijene dizela i benzina u BiH ide državi: akciza, putarina i PDV po litru, izračun na cijeni 3,41 KM i sati rada za 50 litara.',
  a: A, datum: '2026-12-24T08:40:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Cijene goriva', 'Dizel', 'Akcize', 'PDV', 'Putarina', 'BiH', 'Minimalna plata'],
  p: [
    '==Prosječna cijena dizela u Bosni i Hercegovini 19. decembra iznosila je 3,41 KM po litru, a benzina Super 95 2,80 KM==, prema nezvaničnim podacima portala nafta.hr. Isti portal je početkom oktobra 2025. bilježio prosječnu cijenu dizela od 2,34 KM. To je poskupljenje od oko 46 posto.',
    'Dio te cijene određuje tržište nafte, a dio država, kroz iznose koji su propisani zakonom i ne mijenjaju se s cijenom barela. Izračunali smo koliko je to po litru.',
    { h2: 'Šta država naplaćuje' },
    { ul: [
      'akciza: 0,30 KM po litru dizela i 0,35 KM po litru bezolovnog benzina (Zakon o akcizama u BiH);',
      'putarina: 0,15 KM po litru za puteve i 0,25 KM za izgradnju autoputeva, ukupno 0,40 KM;',
      'PDV od 17 posto, koji se obračunava na cijenu u koju su već uključene akciza i putarina.'
    ] },
    { t: [
      ['Po litru', 'Dizel', 'Super 95'],
      ['Prosječna cijena 19. 12. 2026.', '3,41 KM', '2,80 KM'],
      ['PDV (17 % u cijeni)', '0,50 KM', '0,41 KM'],
      ['Akciza i putarina', '0,70 KM', '0,75 KM'],
      ['Ukupno državi', '1,20 KM', '1,16 KM'],
      ['Udio države u cijeni', 'oko 35 %', 'oko 41 %'],
      ['Ostaje za naftu, prevoz i trgovca', '2,21 KM', '1,64 KM']
    ], cap: 'PDV u cijeni = cijena × 17/117. Izračun UZVIČNIK! na osnovu cijena s nafta.hr i zakonskih iznosa' },
    '==Fiksni dio, 70 feninga na dizel i 75 na benzin, isti je bez obzira na to koliko košta nafta. PDV, međutim, raste zajedno s cijenom.== Kada je dizel koštao 2,34 KM, u litru je bilo oko 34 feninga PDV-a. Pri cijeni od 3,41 KM to je oko 50 feninga, dakle 16 feninga više po svakom litru.',
    { h2: 'Rezervoar od 50 litara u satima rada' },
    'Pun rezervoar od 50 litara dizela po prosječnoj cijeni od 19. decembra košta 170,50 KM. Najniža neto plata u Federaciji BiH u 2026. iznosi 1.027 KM, a u Republici Srpskoj 1.000 KM. Uz 176 radnih sati mjesečno, to je 5,84 KM, odnosno 5,68 KM po satu.',
    { t: [
      ['', 'FBiH', 'RS'],
      ['Najniža neto plata 2026.', '1.027 KM', '1.000 KM'],
      ['Po satu (176 sati)', '5,84 KM', '5,68 KM'],
      ['Sati rada za 50 l dizela', 'oko 29', 'oko 30'],
      ['Sati rada za 50 l Super 95', 'oko 24', 'oko 25']
    ], cap: 'Izračun UZVIČNIK!. Za 2027. najniža plata u RS raste na 1.080 KM, a odluka u FBiH donosi se do 31. 12. 2026.' },
    { h2: 'Cijene se razlikuju i do 80 feninga' },
    'Prosjek krije velike razlike. Prema istom pregledu od 14. decembra, najjeftiniji dizel bio je u Cazinu po 3,20 KM, a najskuplji u Konjicu po 4,00 KM po litru. U BiH cijene goriva ne propisuje država, nego ih benzinske pumpe formiraju same, pa se mogu mijenjati gotovo svakodnevno.',
    { h2: 'Ima li država alat za intervenciju' },
    'U martu 2026. Predstavnički dom Parlamentarne skupštine BiH po hitnom postupku je prihvatio prijedlog dopune Zakona o akcizama, kojim bi Vijeće ministara dobilo mogućnost da akcize na gorivo privremeno smanji ili ukine, najduže na šest mjeseci. Prema pregledu revizorske kuće KPMG iz maja, prijedlog je tada čekao Dom naroda. Srbija je, poređenja radi, tokom ove godine više puta privremeno smanjivala akcize na gorivo, posljednji put za 25 posto, odlukama koje važe po sedmicu ili dvije.'
  ],
  izv: [
    ['Cijene', 'nafta.hr, 19. 12. 2026 (prosjek BiH: dizel 3,41 KM, Super 95 2,80 KM): https://nafta.hr/bih-super-95-skuplji-6-centi-lpg-jeftiniji-4-centa/ ; nafta.hr, 14. 12. 2026 (Cazin 3,20 KM, Konjic 4,00 KM): https://nafta.hr/bih-dizel-jeftiniji-21-super-95-23-centa-lpg-skuplji-8-centa/ ; nafta.hr, oktobar 2025 (dizel 2,34 KM): https://nafta.hr/cijene-goriva-u-bosni-i-hercegovini-za-ovaj-tjedan-06-listopad-2025/'],
    ['Akcize i putarina', 'Zakon o akcizama u BiH i izmjene (Službeni glasnik BiH 49/09, 91/17), Uprava za indirektno oporezivanje: https://www.uino.gov.ba/portal/wp-content/uploads/PROPISI/2_Porezi/2_Akciza/1_Zakon_o_akcizama/B/B-1-3-zakon-o-izmj-i-dop-zakona-o-akciz-sl-glasnik-91-17-27-12-17-B-11.pdf'],
    ['Prijedlog 2026.', 'Paragraf, 19. 3. 2026: https://www.paragraf.ba/dnevne-vijesti/19032026/19032026-vijest3.html ; KPMG, 7. 5. 2026: https://kpmg.com/us/en/taxnewsflash/news/2026/05/tnf-bosnia-and-herzegovina-draft-law-to-reduce-excise-duties-on-petroleum-products.html'],
    ['Srbija', 'Paragraf, odluka Vlade Srbije o produženju smanjenja akciza od 25 % do 27. 12. 2026: https://www.paragraf.rs/dnevne-vesti/211226/211226-vest7.html'],
    ['Izračun', 'PDV u cijeni (cijena × 17/117), udio države, sati rada (najniža plata : 176 sati) i poskupljenje (3,41 : 2,34) izračunao je UZVIČNIK!. Iznosi najniže plate prema odlukama vlada entiteta za 2026.']
  ]
},

/* ———————————————— HRONIKA ———————————————— */
{
  id: 'baric-eksplozija-prva-iskra-steta-kuce-zrtve-istraga-stanje',
  r: 'hronika', z: 'rs', img: 'foto:arhiva-dokumenti',
  h: 'Barič, 12 dana poslije: 198 kuća uništeno, 2.240 oštećeno, a uzrok eksplozije i dalje zvanično nije poznat',
  seo: 'Barič poslije eksplozije: žrtve, šteta i istraga | UZVIČNIK!',
  d: 'Eksplozija u fabrici „Prva iskra – Namenska“ u Bariču odnijela je najmanje 17 života i povrijedila više od 1.700 ljudi. Šta se zna o šteti, pomoći i istrazi, a šta su samo tvrdnje stranih medija.',
  md: 'Eksplozija u Bariču 12. decembra: najmanje 17 poginulih, 198 uništenih i 2.240 oštećenih kuća, procjena štete i šta se zna o istrazi.',
  a: A, datum: '2026-12-24T09:10:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Barič', 'Prva iskra', 'Eksplozija', 'Obrenovac', 'Srbija', 'Vanredna situacija'],
  p: [
    '==U ranim jutarnjim satima 12. decembra u fabrici eksploziva „Prva iskra – Namenska“ u Bariču kod Obrenovca odjeknula je serija eksplozija koja je sravnila dio fabrike i oštetila hiljade kuća u okolini.== Dvanaest dana kasnije, poznat je obim razaranja, ali ne i zvanični uzrok.',
    { h2: 'Žrtve' },
    'Republički štab za vanredne situacije saopćio je da je u nesreći stradalo 16 osoba: jedan vatrogasac-spasilac i 15 građana, među kojima i pripadnica Žandarmerije. Direktor KBC Zemun Dragoš Stojanović potvrdio je 21. decembra da je dan ranije preminuo još jedan teško povrijeđeni pacijent, čime je broj žrtava, prema izvještajima medija, porastao na 17.',
    'Ministar unutrašnjih poslova u tehničkom mandatu Ivica Dačić rekao je da se ispituje da li su još četiri smrtna slučaja povezana s eksplozijom, te da ih nije moguće ubrojati među žrtve dok ne stignu nalazi obdukcije. Ljekarsku pomoć zatražilo je više od 1.700 ljudi.',
    { h2: 'Šteta' },
    { t: [
      ['Pokazatelj', 'Podatak'],
      ['Potpuno uništenih kuća', '198'],
      ['Oštećenih kuća', '2.240'],
      ['Sektora na koje je podijeljeno pogođeno područje', '11'],
      ['Inženjera na pregledu objekata', 'oko 150, uz stručnjake Građevinskog fakulteta'],
      ['Rok radne grupe Vlade za kriterije pomoći', '30 dana']
    ], cap: 'Podaci Sektora za vanredne situacije (20. 12.), Gradskog štaba i Vlade Srbije, prema 021.rs i N1' },
    'Vlada Srbije u tehničkom mandatu proglasila je elementarnu nepogodu i otvorila namjenski račun za pomoć građanima Bariča. Osnovana je i radna grupa koja u roku od 30 dana treba predložiti kriterije za procjenu štete i iznos državne pomoći za obnovu objekata u vlasništvu građana na području Obrenovca i Čukarice.',
    'Komisije su počele popis od kuće do kuće: najprije stambenih objekata, zatim automobila i pomoćnih objekata, dok štetu na javnim zgradama procjenjuju posebne komisije. Osim Bariča, inženjeri obilaze Mislođin, Malu Moštanicu, Umku, Jasenak, Draževac i Baljevac. Profesor Građevinskog fakulteta Marko Marinković objasnio je za N1 da se objekti razvrstavaju u tri grupe: upotrebljive, privremeno neupotrebljive i neupotrebljive.',
    'Udruženje osiguravača Srbije saopćilo je da će oštećeni iz Bariča i okolnih mjesta imati prioritet pri isplati naknade štete iz polisa osiguranja.',
    { h2: 'Uzrok: šta je zvanično, a šta tvrdnja' },
    '==Srpske vlasti do danas nisu javno saopćile uzrok eksplozija.== Sve ostalo što se čulo o uzroku, za sada su tvrdnje koje nisu potvrđene u zvaničnom postupku:',
    { ul: [
      'list The New York Times objavio je 19. decembra, pozivajući se na neimenovane američke zvaničnike, da američka obavještajna zajednica procjenjuje da je iza eksplozija ruska vojna obavještajna služba GRU;',
      'portparolka ruskog Ministarstva vanjskih poslova Marija Zaharova odbacila je te tvrdnje kao zlonamjerne insinuacije, a predstavnici ruskog parlamenta tekst su nazvali lažju;',
      'neimenovani britanski zvaničnik izrazio je, prema pisanju medija, rezerve i ocijenio da dokazi nisu potpuni.'
    ] },
    'UZVIČNIK! ne može samostalno provjeriti nijednu od ovih tvrdnji. Do okončanja istrage jedino što se pouzdano zna jeste ono što su saopćile institucije: broj žrtava, obim štete i da se uzrok i dalje utvrđuje.'
  ],
  izv: [
    ['Žrtve', 'N1, „Broj žrtava u Bariču porastao na 16“: https://n1info.rs/broj-zrtava-u-baricu-porastao-na-16/ ; Index.hr, 21. 12. 2026 (17 žrtava): https://index.hr/vijesti/clanak/porastao-broj-poginulih-u-katastrofi-u-baricu/2871362.aspx ; B92 (Tanjug), Dačić o još četiri slučaja: https://www.b92.net/english/society/295235/four-more-people-die-authorities-investigating-whether-they-were-victims-of-the-baric-tragedy/vest ; Večernje novosti, više od 1.700 povrijeđenih: https://www.novosti.rs/hronika/nesrece/1680429/14-zrtava-eksplozije-baricu-vise-1-700-gradjana-potrazilo-lekarsku-pomoc'],
    ['Šteta', '021.rs, Čaušić: 198 kuća uništeno, 2.240 oštećeno; 11 sektora: https://www.021.rs/story/Info/Srbija/465356/Sutra-pocinje-procena-stete-u-Baricu-Iseljeni-prelaze-u-smestaj-na-Avali.html ; N1, Čučković o komisijama i naseljima: https://n1info.rs/vesti/cuckovic-komisije-ce-zapisati-svaki-objekat-u-baricu/ ; N1, Marinković: https://n1info.rs/vesti/400-gradjevinskih-inzenjera-baric-pregled-objekata/'],
    ['Pomoć', 'Večernje novosti, elementarna nepogoda i namjenski račun: https://www.novosti.rs/vesti/politika/1680695/vlada-proglasila-elementarnu-nepogodu-baricu-macut-neophodna-odluka-sanaciju-katastrofe-pocetak-obnove ; 021.rs, radna grupa s rokom od 30 dana: https://www.021.rs/info/srbija/465573/vucevicu-odredjen-pritvor-do-30-dana-odbrana-ce-se-zaliti ; Kurir Biznis, Udruženje osiguravača: https://biznis.kurir.rs/info-biz/10192825/sta-osteceni-u-baricu-treba-da-znaju-o-isplati-stete'],
    ['Tvrdnje o uzroku', 'N1 o pisanju NYT: https://n1info.rs/english/news/us-intelligence-believes-russia-was-behind-baric-explosions/ ; B92, Zaharova: https://www.b92.net/info/svet/295321/sta-je-gru-koji-su-sad-optuzile-za-eksploziju-u-baricu/vest ; B92, reakcija iz Moskve: https://www.b92.net/english/society/295237/moscow-rejects-cia-allegations-over-baric-explosion/vest ; B92, britanske rezerve: https://www.b92.net/info/svet/295404/zvanicnik-vb-sumnja-u-optuzbe-sad-je-gru-izazvao-eksploziju-u-baricu/vest']
  ]
},

/* ———————————————— INSTITUCIJE ———————————————— */
{
  id: 'vucevic-pritvor-sapic-prijava-imovina-sta-tvrde-tuzilastva',
  r: 'institucije', z: 'rs', img: 'foto:palata-pravde-beograd',
  h: 'Bivši premijer u pritvoru, gradonačelniku prijava zbog vile u Trstu: šta tužilaštva tvrde, a šta tek treba dokazati',
  seo: 'Vučević u pritvoru, Šapić prijavljen: šta tvrde tužilaštva | UZVIČNIK!',
  d: 'Miloš Vučević je u pritvoru do 30 dana, a protiv Aleksandra Šapića Agencija za sprečavanje korupcije podnijela je krivičnu prijavu zbog imovine. Pregled službenih tvrdnji, odbrane i onoga što slijedi, uz pretpostavku nevinosti.',
  md: 'Vučević: pritvor do 30 dana u istrazi VJT Novi Sad. Šapić: krivična prijava Agencije zbog vile u Trstu. Šta tvrde tužilaštva, a šta odbrana.',
  a: A, datum: '2026-12-24T09:40:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Miloš Vučević', 'Aleksandar Šapić', 'Korupcija', 'Tužilaštvo', 'Agencija za sprečavanje korupcije', 'Srbija'],
  p: [
    '==Dvojica najpoznatijih funkcionera Srpske napredne stranke našla su se ovog decembra u postupcima tužilaštava: bivši premijer i gradonačelnik Novog Sada Miloš Vučević u istrazi zbog sumnje na korupciju, a gradonačelnik Beograda Aleksandar Šapić zbog krivične prijave koja se tiče imovine.== Obojicu štiti pretpostavka nevinosti: ništa od navedenog nije utvrđeno pravosnažnom presudom.',
    { h2: 'Slučaj Vučević: hronologija' },
    { t: [
      ['Datum', 'Događaj'],
      ['21. 12.', 'Po nalogu Posebnog odjeljenja za suzbijanje korupcije VJT u Novom Sadu uhapšeno devet osoba, među njima Vučević; određeno zadržavanje do 48 sati. Vučević se nije pozvao na poslanički imunitet.'],
      ['22. 12.', 'Vučević saslušan i iznio odbranu; prema advokatu, nije odgovarao na pitanja tužioca.'],
      ['22. 12.', 'Sudija za prethodni postupak Višeg suda u Novom Sadu odredio pritvor do 30 dana zbog mogućnosti uticaja na svjedoke.'],
      ['22. 12.', 'Pritvor određen za šest od devet osumnjičenih; VJT najavilo žalbu jer pritvor nije određen po svim predloženim razlozima. Odbrana također najavila žalbu.']
    ], cap: 'Prema saopćenjima VJT u Novom Sadu i izjavama branilaca koje su prenijeli N1, 021.rs i B92' },
    'Osumnjičenima se stavljaju na teret trgovina uticajem, zloupotreba službenog položaja, pranje novca i poreska utaja. Prema sumnjama tužilaštva koje prenosi N1, posao se odnosio na eksproprijaciju zemljišta jedne kompanije po uvećanim cijenama, mimo propisane procedure, a imovina vrijedna više od 124 miliona dinara kasnije je višestruko uvećana. Više od milijardu dinara, prema istim navodima, preneseno je na drugu kompaniju i korišteno za finansiranje stambeno-poslovnog kompleksa.',
    'Odbrana tvrdi suprotno. Advokat Dragan Palibrk ocijenio je da za zadržavanje nije postojao zakonski osnov i da je riječ o političkom progonu, a advokat Marko Todorović da je pritvor neosnovan jer je od događaja koji se ispituju prošlo više od deset godina. Todorović je podsjetio da određivanje pritvora ne znači da je osumnjičeni kriv.',
    { h2: 'Slučaj Šapić: dva odvojena postupka' },
    'Kod gradonačelnika Beograda riječ je o dvije različite stvari koje se u javnosti često miješaju:',
    { ul: [
      'imovina: Agencija za sprečavanje korupcije, nakon vanredne provjere njegovog izvještaja o imovini i prihodima, podnijela je krivičnu prijavu Višem javnom tužilaštvu u Beogradu, objavio je BIRN u novembru. Provjera se odnosila na vilu u Trstu, za koju su BIRN i nedjeljnik Vreme 2023. objavili da je kupljena 2018. za 820.000 eura i da nije prijavljena Agenciji;',
      'incident u Skupštini grada: Treće osnovno javno tužilaštvo u Beogradu podnijelo je sudu optužni prijedlog zbog sumnje da je krajem septembra nanio teške tjelesne povrede jednoj gradskoj odbornici, uz prijedlog kazne od najmanje tri godine zatvora.'
    ] },
    'Šapić je ranije tvrdio da je nekretninu u Italiji prijavio u zakonskom roku i da su ugovor imale i Agencija i druga strana, te je najavio tužbe protiv onih koji su pisali suprotno. Njegov advokat je, povodom optužnog prijedloga, rekao da tužilac krši ovlaštenja i procedure.',
    { h2: 'Šta slijedi' },
    'U slučaju Vučević, o žalbama na rješenje o pritvoru odlučuje vijeće Višeg suda. Istraga traje, a o tome da li će biti podignuta optužnica odlučuje tužilaštvo. U predmetima koji se tiču Šapića, na potezu su Više javno tužilaštvo u Beogradu, koje odlučuje o prijavi Agencije, i sud kojem je upućen optužni prijedlog.',
    'UZVIČNIK! u ovom tekstu ne objavljuje imena ostalih osumnjičenih koji nisu javni funkcioneri.'
  ],
  izv: [
    ['Vučević, hapšenje', 'N1, 21. 12. 2026: https://n1info.rs/vesti/uhapsen-milos-vucevic/ ; N1, navodi tužilaštva i imunitet: https://n1info.rs/vesti/vucic-vucevic-se-nije-pozvao-na-imunitet/ ; N1, Palibrk: https://n1info.rs/vesti/milos-vucevic-hapsenje-trgovina-uticajem/'],
    ['Vučević, pritvor', 'N1, 22. 12. 2026, pritvor do 30 dana i najava žalbe VJT: https://n1info.rs/vesti/sud-potvrdio-da-je-milosu-vucevicu-odredjen-pritvor-do-30-dana/ ; 021.rs, pritvor za šest od devet: https://www.021.rs/novi-sad/vesti/465577/novosadsko-tuzilastvo-najavilo-zalbu-jer-pritvor-nije-odredjen-za-sve-koji-su-privedeni-sa-vucevicem ; N1, Todorović: https://n1info.rs/vesti/visi-sud-odredio-pritvor-milosu-vucevicu/ ; N1, saslušanje: https://n1info.rs/vesti/advokat-vucevic-izneo-odbranu-tuzilac-najavio-da-ce-traziti-odredjivanje-pritvora-do-30-dana/'],
    ['Šapić, imovina', 'N1 (BIRN), 19. 11. 2026, krivična prijava Agencije: https://n1info.rs/english/news/birn-serbian-anti-corruption-agency-files-criminal-complaint-against-belgrade-mayor/ ; Vreme, vila u Trstu: https://vreme.com/?p=4623304 ; Večernje novosti, Šapićeva izjava: https://novosti.rs/beograd/vesti/1198398/sapic-stan-sam-prijavio-agenciji-borbu-protiv-korupcije-smesta-jedan-deo-opozicije-ali-vlasti'],
    ['Šapić, optužni prijedlog', 'N1, „Šapićev advokat: Tužilac krši ovlašćenja“: https://n1info.rs/sapicev-advokat-tuzilac-krsi-ovlascenja-i-standardne-zakonske-procedure/']
  ]
},

/* ———————————————— POD LUPOM ———————————————— */
{
  id: 'mup-kantona-sarajevo-oklopna-vozila-tender-395-miliona-km',
  r: 'pod-lupom', z: 'ba', img: 'foto:stubici-kovanica',
  h: 'Sarajevska policija opet kupuje oklopnjake za 3,95 miliona KM: prošli tender pao je jer niko nije ispunio uslove',
  seo: 'MUP KS oklopna vozila: novi tender od 3,95 miliona KM | UZVIČNIK!',
  d: 'MUP Kantona Sarajevo ponovo je raspisao nabavku oklopnih transportera procijenjenu na 3,95 miliona KM bez PDV-a. Pratili smo sve nabavke i najave od 2024: koliko je vozila, koliko novca i zašto se cilj mijenjao s 12 na 13.',
  md: 'MUP KS ponovo nabavlja oklopna vozila za 3,95 miliona KM bez PDV-a. Pregled ranijih ugovora, najava ministra i ukupnog broja vozila.',
  a: A, datum: '2026-12-24T10:10:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['MUP Kantona Sarajevo', 'Javne nabavke', 'Oklopna vozila', 'Admir Katica', 'Kanton Sarajevo', 'Javni novac'],
  p: [
    '==Uprava policije MUP-a Kantona Sarajevo 23. decembra je ponovo objavila nabavku „vozila za specijalne namjene“, iz čije se šifre vidi da su u pitanju oklopni transporteri za ljudstvo. Procijenjena vrijednost je 3,95 miliona KM bez PDV-a, odnosno oko 4,63 miliona KM s PDV-om.== Prijave se primaju do 28. januara 2027. u 14 sati.',
    'Nabavka istog naziva i iste vrijednosti već je bila objavljena 21. septembra, ali je poništena 6. novembra jer nijedan zahtjev za učešće nije ispunio uslove. Novi postupak je ograničeni, s e-aukcijom, a ugovor dobija ponuda s najnižom cijenom.',
    { h2: 'Od tri vozila do trinaest' },
    { t: [
      ['Kada', 'Šta je objavljeno', 'Vrijednost'],
      ['2024.', 'Predstavljena tri laka oklopna vozila Senator kanadskog proizvođača Roshel', 'oko 2,7 miliona KM prema izjavi ministra'],
      ['krajem 2025.', 'Ministar: MUP ima četiri vozila, šest stiže 2026, pokreće se nabavka još dva, ukupno 12', '–'],
      ['maj 2026.', 'Ugovor za vozila za specijalne namjene dobila firma KM Trade, jedini ponuđač, jednu marku ispod procjene', '3,46 miliona KM bez PDV-a'],
      ['septembar 2026.', 'MUP: sedam vozila u upotrebi, tri u isporuci; tender za još tri, cilj 13', 'procjena 3,9 miliona KM bez PDV-a'],
      ['6. 11. 2026.', 'Tender poništen, nijedan ponuđač nije ispunio uslove', '–'],
      ['23. 12. 2026.', 'Tender ponovo raspisan', 'procjena 3,95 miliona KM bez PDV-a']
    ], cap: 'Prema izjavama MUP-a KS i ministra Admira Katice te izvještajima Klixa, N1, Oslobođenja i Danasa' },
    'Cilj se u međuvremenu pomjerio. Krajem 2025. ministar Katica govorio je o ukupno 12 vozila, a u septembru 2026. o 13. ==Ako se saberu samo iznosi koji su objavljeni, ugovor iz maja (3,46 miliona KM) i nova procjena (3,95 miliona KM) zajedno čine 7,41 milion KM bez PDV-a, ne računajući nabavku iz 2024.==',
    { h2: 'Šta još kupuje policija ovih dana' },
    'Prema pregledu Klixa, MUP KS je od 18. decembra objavio još tri nabavke: monokulare za noćno osmatranje (oko 432.300 KM), kofere za prenos neeksplodiranih ubojnih sredstava i detektore eksploziva (oko 225.500 KM) i opremu za protivdiverzionu zaštitu (212.450 KM). Zajedno s oklopnim vozilima, to je oko 4,82 miliona KM bez PDV-a.',
    { h2: 'Zašto je ovo pitanje javnog interesa' },
    'Ministar Katica nabavke obrazlaže sigurnošću: u septembru je poručio da Sarajevo „više nije lahka meta“. Oprema za specijalne jedinice nije sporna sama po sebi. Ono što javnost ima pravo znati jeste koliko je vozila na kraju plaćeno, po kojoj cijeni po komadu i zašto je u jednom postupku postojao samo jedan ponuđač, a u drugom nijedan nije ispunio uslove.',
    'Te podatke moguće je dobiti na Portalu javnih nabavki i zahtjevom za pristup informacijama. UZVIČNIK! će pratiti ishod postupka nakon 28. januara.'
  ],
  izv: [
    ['Novi tender', 'Klix, 23. 12. 2026, „Sarajevska policija ponovo kupuje oklopna vozila, tender vrijedan 3,95 miliona KM“: https://www.klix.ba/vijesti/bih/sarajevska-policija-ponovo-kupuje-oklopna-vozila-tender-vrijedan-395-miliona-km/261223181 ; Tanjug, 23. 12. 2026: https://www.tanjug.rs/region/drustvo/308852/mup-kantona-sarajevo-ponovo-raspisao-tender-za-kupovinu-oklopnih-vozila/vest'],
    ['Poništenje', 'Oslobođenje, „Propao tender za nabavku oklopnih transportera“: https://www.oslobodjenje.ba/vijesti/sarajevo/propao-tender-za-nabavku-oklopnih-transportera-za-mup-kantona-sarajevo/ ; 072info: https://www.072info.com/mup-ks-ponistio-tender-oklopni-transporteri-39-miliona/'],
    ['Septembar 2026.', 'N1, „MUP KS nabavlja još tri specijalna oklopna vozila, ukupno će ih imati 13“: https://n1info.ba/vijesti/mup-ks-nabavlja-jos-tri-specijalna-oklopna-vozila-ukupno-ce-ih-imati-13 ; Oslobođenje, izjava ministra Katice: https://www.oslobodjenje.ba/vijesti/sarajevo/novi-oklopnjaci-za-mup-ks-katica-porucuje-da-sarajevo-vise-nije-lahka-meta/'],
    ['2024.', 'Danas (Balkanska bezbednosna mreža), tri vozila Senator, 2,7 miliona KM: https://www.danas.rs/svet/region/sarajevska-policija-preuzela-tri-kanadska-laka-oklopna-vozila/'],
    ['Izračun', 'Zbir 3,46 + 3,95 = 7,41 milion KM bez PDV-a izračunao je UZVIČNIK!.']
  ]
},

/* ———————————————— NVO ———————————————— */
{
  id: 'udruzenje-poljoprivrednika-fbih-dizel-robne-rezerve-blokada-orasje',
  r: 'nvo', z: 'ba', img: 'foto:kovanice-novcanik',
  h: 'Dizel obećan za proljetnu sjetvu nije stigao ni do Božića: poljoprivrednici FBiH prijete blokadom Orašja',
  seo: 'Poljoprivrednici FBiH čekaju 2,5 miliona litara dizela | UZVIČNIK!',
  d: 'Udruženje poljoprivrednika FBiH traži 2,5 miliona litara dizela iz robnih rezervi obećanih u aprilu i podršku za mlade poljoprivrednike. Rok je sredina januara, inače najavljuju blokadu graničnog prelaza Orašje.',
  md: 'Poljoprivrednici FBiH čekaju 2,5 miliona litara dizela iz robnih rezervi obećanih u aprilu. Rok sredina januara, najavljena blokada prelaza Orašje.',
  a: A, datum: '2026-12-24T10:40:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Udruženje poljoprivrednika FBiH', 'Poljoprivreda', 'Robne rezerve', 'Dizel', 'Vlada FBiH', 'Mladi poljoprivrednici'],
  p: [
    '==Udruženje poljoprivrednika Federacije BiH zatražilo je hitnu reakciju Vlade FBiH zbog dizela koji je, kako navode, obećan za proljetnu sjetvu 2026, a nije isporučen ni nakon jesenje sjetve i žetve.== Predsjednik udruženja Nedžad Bićo rekao je za Agroklub da su poljoprivrednici Vladi dali rok do sredine januara 2027. Ako gorivo do tada ne stigne, najavljuju blokadu graničnog prelaza Orašje.',
    'Bićo kaže da su pregovori u toku i da blokade neće biti ako se postigne dogovor. Protestu bi se, prema njegovim riječima, pridružila poljoprivredna udruženja iz cijele Federacije.',
    { h2: 'Šta je obećano, a šta stiglo' },
    { t: [
      ['Mjera', 'Obećano', 'Stanje u decembru 2026.'],
      ['Dizel iz robnih rezervi', '2,5 miliona litara, za proljetnu sjetvu', 'nije isporučen'],
      ['Podrška pokretanju poslovanja mladih poljoprivrednika', 'planirano 10 miliona KM', 'smanjeno na 1 milion KM'],
      ['Broj mladih poljoprivrednika', 'oko 200 očekivanih korisnika, 632 prijave', 'podršku dobilo 20']
    ], cap: 'Prema saopćenju Udruženja poljoprivrednika FBiH od 19. 12. i izjavama Nedžada Biće koje prenose Agroklub i Buka' },
    'Za podršku mladima udruženje traži da se pronađe način da sredstva dobije svih 200 poljoprivrednika koji su ispunili uslove javnog poziva. Prema pisanju portala Buka, Vlada FBiH je ranije zadužila resorno ministarstvo da razmotri preraspodjelu neiskorištenih sredstava, ali konačnog rješenja nema. Mladi poljoprivrednici su zbog smanjenja već nekoliko puta protestovali ispred zgrade Vlade.',
    { h2: 'Koliko vrijedi gorivo koje nije stiglo' },
    '==Po prosječnoj maloprodajnoj cijeni dizela u BiH od 19. decembra (3,41 KM), 2,5 miliona litara vrijedi oko 8,5 miliona KM.== Gorivo iz robnih rezervi ne kupuje se po maloprodajnoj cijeni, pa je ovo samo ilustracija koliko bi poljoprivrednici morali platiti na pumpi da sami kupe istu količinu.',
    'Federacija je slično već radila. U martu 2022, kada su cijene goriva naglo porasle, Vlada FBiH odlučila je da poljoprivrednicima podijeli 1,4 miliona litara nafte iz robnih rezervi, po 50 litara po hektaru obradive površine, posredstvom Federalne direkcije robnih rezervi.',
    { h2: 'Plavi dizel: zahtjev star godinama' },
    'Udruženje je krajem novembra pitalo Vladu FBiH zašto se oslobađanje od putarine traži za rudnike, a ne i za poljoprivredu. Poljoprivrednici u BiH gorivo za radne mašine toče po punoj cijeni, s akcizom i putarinom, dok zemlje Evropske unije poznaju takozvani plavi dizel, gorivo s nižim porezima za poljoprivredu. Isti zahtjev Bićo je javno iznosio još 2019. godine.',
    { h2: 'Zašto januar' },
    'Udruženje upozorava i da bi kašnjenje budžeta FBiH i programa podrške za 2027. dodatno pogoršalo položaj poljoprivrednika, jer, kako navode, poljoprivredni podsticaji ne ulaze u privremeno finansiranje. Proljetna sjetva 2027. počinje za nekoliko mjeseci, a gorivo za prošlu još nije stiglo.'
  ],
  izv: [
    ['Saopćenje', 'Biznis.ba, Udruženje poljoprivrednika FBiH traži hitnu reakciju Vlade FBiH: https://biznis.ba/vijesti/bih/udruzenje-poljoprivrednika-fbih-trazi-hitnu-reakciju-vlade-fbih/109477 ; RTV USK, 19. 12. 2026: https://www.rtvusk.ba/clanak/poljoprivrednici-fbih-traze-hitnu-reakciju-vlade-fbih-obecano-gorivo-nije-isporuceno-200-mladih-ceka-pomoc/20170'],
    ['Rok i blokada', 'Buka, 22. 12. 2026 (izjave Nedžada Biće za Agroklub, 2,5 miliona litara, 632 prijave, 20 korisnika): https://6yka.com/bih/poljoprivrednici-fbih-najavljuju-blokadu-granice-ako-do-sredine-januara-ne-dobiju-25-miliona-litara-dizela-zatvaraju-prelaz-orasje/'],
    ['Putarina i plavi dizel', 'Paragraf, 26. 11. 2026: https://www.paragraf.ba/dnevne-vijesti/26112026/26112026-vijest4.html ; Paragraf, 15. 10. 2019: https://www.paragraf.ba/dnevne-vijesti/15102019/15102019-vijest5.html'],
    ['2022.', 'Radio Slobodna Evropa, odluka Vlade FBiH o 1,4 miliona litara: https://www.slobodnaevropa.org/a/poljoprivreda-hrana-poticaji-izvoz-uvoz/31887322.html'],
    ['Izračun', '2.500.000 l × 3,41 KM = 8.525.000 KM izračunao je UZVIČNIK!; cijena prema nafta.hr, 19. 12. 2026: https://nafta.hr/bih-super-95-skuplji-6-centi-lpg-jeftiniji-4-centa/']
  ]
},

/* ———————————————— OBRAZOVANJE ———————————————— */
{
  id: 'esdnevnik-upad-maloljetnik-novi-sad-sta-znaci-za-ucenike-roditelje',
  r: 'obrazovanje', z: 'rs', img: 'foto:ucionica',
  h: 'Upad u esDnevnik: policija stigla do maloljetnika iz Novog Sada, a ocjene se i dalje upisuju u sveske',
  seo: 'esDnevnik: identifikovan maloljetnik, šta znači za đake | UZVIČNIK!',
  d: 'MUP Srbije identifikovao je maloljetnika iz Novog Sada osumnjičenog za neovlašten pristup nalozima na platformi esDnevnik. Šta se zna o slučaju, zašto sistem ne radi normalno i šta roditelji trebaju znati.',
  md: 'esDnevnik: MUP identifikovao maloljetnika iz Novog Sada zbog neovlaštenog pristupa nalozima. Šta se zna, nova prijava preko eUprave i šta znači za đake.',
  a: A, datum: '2026-12-24T11:10:00+01:00', l: 'vodic',
  provjereno: true,
  tagovi: ['esDnevnik', 'Elektronski dnevnik', 'Ministarstvo prosvjete Srbije', 'Visokotehnološki kriminal', 'Škole', 'Srbija'],
  p: [
    '==Pripadnici Službe za borbu protiv visokotehnološkog kriminala MUP-a Srbije, u saradnji s Višim javnim tužilaštvom u Novom Sadu, identifikovali su maloljetnika iz Novog Sada za kojeg se sumnja da je neovlašteno pristupao korisničkim nalozima na školskoj platformi esDnevnik.== MUP je saopćio da će protiv njega biti podnesena krivična prijava.',
    'Zbog zaštite maloljetnika UZVIČNIK! ne objavljuje nikakve podatke koji bi mogli otkriti njegov identitet, uključujući školu ili uzrast.',
    { h2: 'Šta je saopćio MUP' },
    { ul: [
      'policija je postupala po zahtjevu Posebnog odjeljenja za borbu protiv visokotehnološkog kriminala Višeg javnog tužilaštva u Beogradu, nakon prijave privrednog društva koje održava platformu;',
      'analizom elektronskih tragova i evidencije pristupa utvrđeno je da je neovlašteno pristupano nalozima više korisnika;',
      'pri pretresu stana i drugih prostorija u Novom Sadu, na računaru koji maloljetnik koristi pronađeni su digitalni tragovi koji upućuju na pristup jednom od kompromitovanih naloga;',
      'po nalogu dežurnog tužioca za maloljetnike, elektronski uređaji su privremeno oduzeti radi vještačenja.'
    ] },
    'Važno je šta saopćenje ne kaže: MUP navodi da je s ovog uređaja pristupano jednom nalogu, dok je ukupno kompromitovano više naloga. Da li je ista osoba odgovorna za sve pristupe, iz saopćenja se ne može zaključiti.',
    { h2: 'Kako je došlo do problema' },
    'Ministarstvo prosvjete je 6. decembra saopćilo da je zbog povećanog broja pokušaja napada i utvrđenog neovlaštenog pristupa pojedinim nastavničkim nalozima privremeno ograničilo pristup esDnevniku. O pristupu su obaviješteni korisnici pogođenih naloga i škole. Platforma je potom ponovo proradila samo za nastavnike koji se prijavljuju na novi način: preko eUprave, državnim elektronskim certifikatom ili aplikacijom ConsentID, uz dvofaktorsku provjeru.',
    'Ministarstvo je školama poslalo uputstvo da se, dok svi nastavnici ne dobiju siguran pristup, evidencija vodi privremeno, na papiru. Prema BBC-ju na srpskom, u esDnevniku se vode ocjene i izostanci za više od 700.000 učenika, a problemi su nastali na kraju prvog polugodišta, kada se zaključuju ocjene.',
    { h2: 'Šta roditelji i učenici trebaju znati' },
    { ul: [
      'ocjene upisane u sveske i papirnu evidenciju važeće su; škole ih kasnije unose u sistem;',
      'prijava samo korisničkim imenom i lozinkom smatra se rizičnom, pa novi način prijave zahtijeva dodatnu potvrdu identiteta;',
      'neovlašten pristup tuđem nalogu krivično je djelo i kada nijedan podatak nije promijenjen;',
      'ako primijetite promjenu ocjene ili izostanka koju niste očekivali, obratite se razredniku i školi, koje su rukovaoci podacima.'
    ] },
    'Pitanje zaštite podataka u esDnevniku nije novo. Sagovornik N1 Toskić, koji se bavi zaštitom podataka, upozorava da procjena rizika nije urađena kada je sistem uveden i da se mjere zaštite uvode tek nakon što je sistem već kompromitovan.'
  ],
  izv: [
    ['MUP', '021.rs, 23. 12. 2026, „Maloletnik iz Novog Sada hakovao esDnevnik“: https://www.021.rs/novi-sad/vesti/465657/maloletnik-iz-novog-sada-hakovao-esdnevnik ; Nova.rs, 23. 12. 2026: https://nova.rs/vesti/hronika/policija-identifikovala-maloletnika-osumnjicenog-za-upad-u-naloge-na-platformi-ednevnik ; Beogradske vesti (oduzeti uređaji): https://beogradskevesti.info/identifikovan-maloletnik-osumnjicen-za-neovlasceni-pristup-platformi-esdnevnik/'],
    ['Prijava i ograničenje', 'Večernje novosti, tužilaštvo istražuje napade, prijava firme Tesla Software: https://www.novosti.rs/drustvo/vesti/1678875/tuzilastvo-istrazuje-napade-esdnevnik-sudu-upuceno-vise-zahteva-traga-pociniocima ; Večernje novosti, Ministarstvo o ograničenju pristupa: https://www.novosti.rs/drustvo/vesti/1678752/oglasilo-ministarstvo-prosvete-esdnevnik-ponovo-radi-ali-sve'],
    ['Nova prijava i sveske', 'N1, prijava preko eUprave i ConsentID: https://n1info.rs/vesti/matic-ednevnik-euprava-consentid-nastavnici/ ; Večernje novosti, dopis direktorima: https://www.novosti.rs/drustvo/vesti/1679876/stigao-novi-dopis-direktorima-skola-ministarstvo-prosvete-odredilo-pravila-upisivanje-ocena-dok-resi-problem-esdnevnikom'],
    ['Kontekst', 'BBC na srpskom preko Naslovi.net (700.000 učenika): https://naslovi.net/rd/42729062 ; N1, Toskić: https://n1info.rs/vesti/toskic-elektronski-dnevnik-prosveta-digitalizacija/']
  ]
},

/* ———————————————— ZDRAVSTVO ———————————————— */
{
  id: 'pticja-gripa-h5n1-brodski-stupnik-zone-sta-znaci-za-bih',
  r: 'zdravstvo', z: 'hr', img: 'foto:granica-bajakovo',
  h: 'Ptičja gripa na farmi purana u Brodskom Stupniku, drugi put za tri godine: BiH je ove godine zbog jednog slučaja izgubila četiri mjeseca izvoza',
  seo: 'Ptičja gripa H5N1 u Brodskom Stupniku: zone i rizik za BiH | UZVIČNIK!',
  d: 'Hrvatski veterinarski institut potvrdio je H5N1 na farmi tovnih purana u Brodskom Stupniku, nedaleko od granice s BiH. Koje su zone ograničenja, zašto je isto mjesto pogođeno i 2024, i koliko je jedan slučaj koštao peradare u BiH.',
  md: 'Ptičja gripa H5N1 u Brodskom Stupniku: zone zaštite i nadziranja, slučaj iz 2024. i šta je zabrana izvoza 2026. značila za peradarstvo u BiH.',
  a: A, datum: '2026-12-24T11:40:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Ptičja gripa', 'H5N1', 'Influenca ptica', 'Brodski Stupnik', 'Peradarstvo', 'Hrvatska', 'BiH'],
  p: [
    '==Nacionalni referentni laboratorij, Hrvatski veterinarski institut u Zagrebu, 21. decembra potvrdio je virus influence ptica podtipa H5N1 u uzorcima purana s objekta u naselju Brodski Stupnik, u Brodsko-posavskoj županiji.== Prema Ministarstvu poljoprivrede, šumarstva i ribarstva, to je prvo izbijanje ptičje gripe kod domaće peradi u Hrvatskoj u 2026. godini.',
    'Državni inspektorat stavio je objekt pod službeni nadzor, a sva perad na njemu bit će usmrćena i neškodljivo uklonjena.',
    { h2: 'Zone ograničenja' },
    { t: [
      ['Zona', 'Naselja'],
      ['Zona zaštite', 'Brodski Stupnik i Stari Slatinik (općina Brodski Stupnik), Stupnički Kuti (općina Bebrina)'],
      ['Zona nadziranja', 'naselja u općinama Bebrina, Brodski Stupnik, Oriovac, Pleternica i Sibinj, među njima Kaniža, Banovci, Bebrina, Dubočac, Šumeće, Zbjeg, Lovčić, Krajačići, Oriovac i Radovanje']
    ], cap: 'Prema odluci Ministarstva poljoprivrede, šumarstva i ribarstva RH koju prenose HAPIH, Glas Slavonije i SiB.hr' },
    'U zonama ograničenja zabranjeno je premještanje peradi i ptica, proizvoda podrijetlom od peradi i ptica te nusproizvoda.',
    { h2: 'Isto mjesto, drugi put' },
    '==Brodski Stupnik nije prvi put na ovoj mapi. U januaru 2024. ptičja gripa H5N1 potvrđena je na objektu za tov purana u istoj općini, s oko 64.000 ptica==, kada je također provedeno preventivno usmrćivanje. Dva izbijanja na objektima s puranima u istoj općini u manje od tri godine razlog su da se pažljivije pogleda biosigurnost velikih farmi u ovom dijelu Slavonije.',
    { h2: 'Zašto se ovo tiče i BiH' },
    'Brodsko-posavska županija graniči s Bosnom i Hercegovinom duž Save. Ministarstvo poljoprivrede, šumarstva i vodoprivrede Republike Srpske uputilo je hitan apel svim uzgajivačima živine da pojačaju biosigurnosne mjere, navodeći blizinu potvrđenog žarišta.',
    'Bosna i Hercegovina ove godine zna koliko košta i jedan slučaj. Nakon što je ptičja gripa početkom marta potvrđena na jednoj farmi na području Petrova, EU je privremeno zabranila uvoz pilećeg mesa iz BiH. Zabrana je, prema RTRS-u, trajala četiri mjeseca, duže nego što se očekivalo.',
    { t: [
      ['Pokazatelj', 'Podatak'],
      ['Uobičajen godišnji izvoz peradarskog mesa iz BiH', '15.000 do 20.000 tona'],
      ['Izvoz pogođen zabranom samo u martu', 'oko 1.500 tona'],
      ['Planirani izvoz jedne kompanije tokom zabrane', '1.863 tone'],
      ['Trajanje zabrane izvoza u EU', 'oko četiri mjeseca (mart – juli 2026)']
    ], cap: 'Prema Koordinacionom odboru peradara BiH (N1, 23. 3. 2026) i RTRS-u (B92, 15. 7. 2026)' },
    'Proizvođači su dio proizvodnje morali zamrznuti, što je povećalo troškove skladištenja, a dio viška prodavali su na tržišta CEFTA. Predsjednik Koordinacionog odbora peradara BiH Velibor Popović tada je predložio regionalizaciju, odnosno da se ograničenja odnose samo na pogođena područja, a ne na cijelu zemlju.',
    { h2: 'Šta to znači za građane' },
    'Ptičja gripa je prije svega bolest ptica. Za uzgajivače, uključujući i one koji drže nekoliko kokoši u dvorištu, ključno je spriječiti kontakt domaće peradi s divljim pticama, držati hranu i vodu zatvorenima i svako pojačano uginuće odmah prijaviti veterinaru.'
  ],
  izv: [
    ['Potvrda 2026.', 'HAPIH, 22. 12. 2026, „Influenca ptica potvrđena na objektu tovnih purana u Brodsko-posavskoj županiji“: https://www.hapih.hr/influenca-ptica-potvrdena-na-objektu-tovnih-purana-u-brodsko-posavskoj-zupaniji/ ; Index.hr, 22. 12. 2026: https://www.index.hr/vijesti/clanak/potvrdjena-pticja-gripa-u-slavoniji-usmrtit-ce-svu-perad-na-farmi/2871731.aspx'],
    ['Zone', 'Glas Slavonije, 22. 12. 2026: https://www.glas-slavonije.hr/novosti/hrvatska/2026/12/22/na-farmi-tovnih-purana-utvrdena-pticja-gripa-sva-ce-perad-biti-usmrcena-805329/ ; SiB.hr: https://sib.net.hr/vijesti/regija/1295616/pticja-gripa-potvrdena-u-slavoniji-uvedene-zone-ogranicenja-zabranjeno-premjestanje-peradi/'],
    ['2024.', 'Dnevnik.hr (Hina), 25. 1. 2024: https://dnevnik.hr/vijesti/hrvatska/pticja-gripa-potvrdjena-na-farmi-purana-ministarstvo-najavilo-usmrcivanje---825030.html'],
    ['Republika Srpska', 'Zvornik danas, apel Ministarstva poljoprivrede RS: https://www.zvornikdanas.com/2026/12/ptici-grip-h5n1-apel-farmerima-srpska/'],
    ['Zabrana izvoza BiH', 'N1, 23. 3. 2026: https://n1info.ba/english/news/bosnias-poultry-sector-hit-by-eu-export-ban-after-bird-flu-case/ ; B92 (RTRS), 15. 7. 2026: https://www.b92.net/biz/region/vesti/250340/bosna-i-hercegovina-ponovo-izvozi-pilece-meso-u-evropsku-uniju-nakon-cetiri-meseca/vest']
  ]
},

/* ———————————————— REGION ———————————————— */
{
  id: 'plenkovic-nova-vecina-77-zastupnika-domovinski-pokret-izlazak',
  r: 'region', z: 'hr', img: 'foto:pecat-dokumenti',
  h: 'Plenković prebrojao do 77: kako je HDZ izgubio Domovinski pokret, a zadržao većinu s jednim glasom viška',
  seo: 'Plenkovićeva nova većina od 77 zastupnika: ko je čini | UZVIČNIK!',
  d: 'Nakon raspada koalicije s Domovinskim pokretom zbog spomen-područja obitelji Zec, Andrej Plenković predstavio je novu većinu od 77 zastupnika. Ko je čini, kako se do nje došlo i zašto je tanka.',
  md: 'Nova vladajuća većina u Hrvatskoj: 77 od 151 zastupnika nakon izlaska Domovinskog pokreta. Ko je čini i kako je nastala, korak po korak.',
  a: A, datum: '2026-12-24T12:10:00+01:00', l: 'analiza',
  provjereno: true,
  tagovi: ['Andrej Plenković', 'HDZ', 'Domovinski pokret', 'Hrvatski sabor', 'Vladajuća većina', 'Hrvatska'],
  p: [
    '==Premijer i predsjednik HDZ-a Andrej Plenković predstavio je 22. decembra novu parlamentarnu većinu od 77 zastupnika, jednog više od 76 potrebnih u Hrvatskom saboru.== Prema njegovim riječima, Vlada je stabilna i može nastaviti provoditi program.',
    'Do nove većine došlo je nakon što se raspala koalicija HDZ-a i Domovinskog pokreta, nastala 2024. godine.',
    { h2: 'Kako se koalicija raspala' },
    'Povod je bio spor oko spomen-područja ubijenoj obitelji Zec u Zagrebu. Nakon što je vodstvo HDZ-a podržalo smjenu ministra iz redova DP-a Davida Vlajčića, koalicija se raspala, a DP je napustio vladajuću većinu. Dio zastupnika i dužnosnika iz kvote DP-a, međutim, odlučio je ostati uz Vladu.',
    { h2: 'Ko čini novih 77' },
    { ul: [
      'zastupnici HDZ-a i dosadašnjih koalicijskih partnera;',
      'troje zastupnika koji su do raskida pripadali Domovinskom pokretu, a ostali su uz Vladu;',
      'Ivica Baksa i Dubravko Bilić, koji su u Sabor ušli na listi Nezavisne platforme Sjever;',
      'Branko Kolarić, bivši član SDP-a.'
    ] },
    'Ministar Ivan Šipić, ranije iz kvote DP-a, podnio je ostavku na ministarsku dužnost kako bi aktivirao zastupnički mandat i vratio se u Sabor, čime je ojačao većinu. Plenković je naglasio da trojica novih zastupnika u većini nisu postavila nikakve posebne uvjete za podršku.',
    { h2: 'Tragovi su postojali od proračuna' },
    '==Najava se mogla vidjeti 1. decembra, kada je državni proračun za 2027. podržalo 82 zastupnika, među njima Kolarić, Baksa i Bilić, tada još formalno u oporbi.== Index.hr je tada izračunao da bi Plenković, ako bi svih osam zastupnika Kluba DP-a uskratilo podršku, imao 74 glasa, a s najmanje trojicom zastupnika DP-a koji ostaju uz Vladu najmanje 77.',
    { h2: 'Zašto je većina tanka' },
    'Tportal je upozorio da dvojica zastupnika na koje HDZ računa u Saboru sjede kao zamjene, pa bi se odnos snaga mogao promijeniti nakon zimske saborske stanke, ako se na svoja mjesta vrate političari koje zamjenjuju. Oporba, s druge strane, novu većinu opisuje kao političku trgovinu, što u HDZ-u odbacuju.',
    'Plenković je uvjeren da će većina izdržati do redovnih parlamentarnih izbora, koji se očekuju za otprilike godinu i po. Predsjednik Sabora Gordan Jandroković podsjetio je da je HDZ veći dio prethodna dva mandata vladao sa 76 ruku, uz tanku, ali stabilnu većinu.',
    'Ishod pokazuje i koliko se hrvatski parlament promijenio od izbora 2024: prema komentaru Novog lista, opstanak nove Vlade ovisi o čak desetak zastupnika koji su se razišli s listama na kojima su izabrani.'
  ],
  izv: [
    ['Nova većina', 'Novi list (Hina), 22. 12. 2026: https://www.novilist.hr/novosti/hrvatska/plenkovic-ima-novu-vecinu-cini-ju-77-zastupnika-evo-tko-mu-se-sve-pridruzio/ ; Tportal, 22. 12. 2026: https://tportal.hr/vijesti/clanak/plenkovic-nakon-sastanka-otkriva-na-koga-racuna-foto-20261222 ; Kurir, povod raspada: https://kurir.rs/region/hrvatska/10199822/plenkovic-predstavio-novu-parlamentarnu-vecinu'],
    ['Raspad koalicije', 'Index.hr, glasanje uoči raspada i proračun od 1. 12.: https://www.index.hr/clanak.aspx?id=2869525'],
    ['Novi saveznici', 'Tportal, 21. 12. 2026, Baksa, Bilić i Kolarić: https://tportal.hr/vijesti/clanak/plenkovic-sutra-predstavlja-novu-vecinu-procurila-imena-trojice-novih-saveznika-20261221 ; Tportal, 22. 12. 2026, zastupnici kao zamjene: https://tportal.hr/vijesti/clanak/plenkovic-danas-predstavlja-novu-vecinu-dvojica-politicara-mogla-bi-mu-pomrsiti-racune-20261222'],
    ['Reakcije', 'Tportal, Jandroković: https://tportal.hr/vijesti/clanak/jandrokovic-prozvao-oporbu-zazivaju-izbore-a-mole-boga-da-do-njih-ne-dode-20261222 ; Tportal, oporba i HDZ: https://tportal.hr/vijesti/clanak/je-li-plenkovic-nesto-obecao-novim-clanovima-vladajuce-vecine-pazite-kako-je-reagirao-bozinovic-20261222 ; Novi list, komentar: https://www.novilist.hr/komentar/nova-lijeva-koalicija-tesko-ce-skupiti-76-ruku-mogli-bismo-dobiti-vladu-desniju-od-najdesnije/']
  ]
},

/* ———————————————— MIŠLJENJA ———————————————— */
{
  id: 'komentar-pdv-na-gorivo-drzava-zaradjuje-na-skupoj-nafti',
  r: 'misljenja', z: 'ba', img: 'foto:parlament-bih',
  h: 'Država je jedini pobjednik skupog dizela: svaki litar donese 16 feninga više PDV-a, a alata za olakšanje i dalje nema',
  seo: 'Komentar: država zarađuje na skupom dizelu | UZVIČNIK!',
  d: 'Kada dizel poskupi s 2,34 na 3,41 KM, PDV po litru raste s 34 na 50 feninga. Komentar o tome zašto bi višak poreza od skupog goriva trebalo vratiti onima koji ga plaćaju.',
  md: 'Komentar: kako PDV na gorivo u BiH raste s cijenom nafte i zašto bi državi trebao alat za brzo, privremeno olakšanje građanima i privredi.',
  a: A, datum: '2026-12-24T12:40:00+01:00', l: 'komentar',
  provjereno: true,
  tagovi: ['Komentar', 'Cijene goriva', 'PDV', 'Akcize', 'Parlamentarna skupština BiH', 'BiH'],
  p: [
    '==Kada nafta poskupi, svi plaćaju više. Jedan učesnik na tom tržištu, međutim, automatski i zaradi više: država.== Ne zato što bi neko podigao poreze, nego zato što se PDV obračunava u postotku, pa raste zajedno s cijenom na pumpi.',
    'Računica je jednostavna. U oktobru 2025. litar dizela u BiH koštao je u prosjeku 2,34 KM i u njemu je bilo oko 34 feninga PDV-a. Ovog decembra dizel je oko 3,41 KM, a PDV-a u litru oko 50 feninga. Bez ijedne odluke, budžeti od svakog litra dobijaju 16 feninga više nego prije godinu dana.',
    { q: 'Država ne mora snižavati poreze da bi pomogla. Dovoljno je da ne zadrži novac koji joj je donijela tuđa nevolja.', c: 'Ivan Rebac' },
    { h2: 'Fiksni dio je isti, procentualni raste' },
    'Akciza i putarina u BiH propisane su u fiksnim iznosima: 70 feninga po litru dizela i 75 po litru benzina. Taj dio ne zavisi od cijene nafte. Ali na cijelu tu cijenu, uključujući akcizu i putarinu, obračunava se PDV od 17 posto. Što je nafta skuplja, veći je i porez na porez.',
    'Za prevoznika koji mjesečno potroši 10.000 litara, razlika od 16 feninga znači 1.600 KM više PDV-a mjesečno. Za poljoprivrednika koji gorivo toči u traktor i nema pravo na plavi dizel, to je trošak koji ne može prebaciti ni na koga.',
    { h2: 'Susjedi imaju dugme, mi nemamo' },
    'Srbija je ove godine akcize na gorivo privremeno smanjivala odlukama vlade koje važe sedmicu ili dvije, posljednji put za 25 posto. Hrvatska vlada uredbama propisuje najviše cijene goriva. Mogu se kritikovati obje metode, ali obje imaju istu prednost: vlada može reagovati u roku od nekoliko dana.',
    'U Bosni i Hercegovini takvog dugmeta nema. Poslanik Saša Magazinović, predlagač dopune Zakona o akcizama, upozorio je u martu da Vijeće ministara nema nikakav alat za brzu reakciju. Predstavnički dom je njegov prijedlog prihvatio po hitnom postupku; prema KPMG-u, u maju je prijedlog čekao Dom naroda.',
    { h2: 'Šta bi bilo pošteno' },
    'Ne tražim ukidanje akciza niti trajno smanjenje poreza, jer se od tih prihoda grade putevi i plaćaju javne službe. Prijedlog je skromniji: kada cijena goriva pređe određeni prag, država bi privremeno trebala vratiti barem onaj dio PDV-a koji je dobila samo zato što je nafta poskupjela. Kroz nižu akcizu, povrat za prevoznike i poljoprivrednike ili kombinaciju.',
    'Takav mehanizam ne bi koštao budžet ništa u odnosu na planirano: vratio bi samo novac koji nije ni bio planiran. Ali da bi postojao, neko u Parlamentarnoj skupštini mora završiti posao započet u martu. Do tada, svaki put kada dizel poskupi, država će biti jedini učesnik na tržištu koji na tome ne gubi.'
  ],
  izv: [
    ['Cijene', 'nafta.hr, 19. 12. 2026: https://nafta.hr/bih-super-95-skuplji-6-centi-lpg-jeftiniji-4-centa/ ; nafta.hr, oktobar 2025: https://nafta.hr/cijene-goriva-u-bosni-i-hercegovini-za-ovaj-tjedan-06-listopad-2025/'],
    ['Akcize i putarina', 'Zakon o izmjenama i dopunama Zakona o akcizama u BiH, Službeni glasnik BiH 91/17: https://www.uino.gov.ba/portal/wp-content/uploads/PROPISI/2_Porezi/2_Akciza/1_Zakon_o_akcizama/B/B-1-3-zakon-o-izmj-i-dop-zakona-o-akciz-sl-glasnik-91-17-27-12-17-B-11.pdf'],
    ['Prijedlog i Magazinović', 'Paragraf, 19. 3. 2026: https://www.paragraf.ba/dnevne-vijesti/19032026/19032026-vijest3.html ; KPMG, 7. 5. 2026: https://kpmg.com/us/en/taxnewsflash/news/2026/05/tnf-bosnia-and-herzegovina-draft-law-to-reduce-excise-duties-on-petroleum-products.html'],
    ['Region', 'Paragraf, smanjenje akciza u Srbiji: https://www.paragraf.rs/dnevne-vesti/211226/211226-vest7.html ; nafta.hr, uredbe Vlade RH o cijenama goriva: https://nafta.hr/vijesti/'],
    ['Izračun', 'PDV u cijeni (2,34 × 17/117 = 0,34 KM; 3,41 × 17/117 = 0,50 KM) i primjer od 10.000 litara izračunao je autor. Tekst je komentar i izražava lično mišljenje autora.']
  ]
}

];
