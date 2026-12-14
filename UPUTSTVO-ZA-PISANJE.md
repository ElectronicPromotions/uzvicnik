# Pisanje za UZVIČNIK!

Uputstvo po kojem nastaje svaki tekst na portalu. Važi za redakciju i za svakog ko piše ili uređuje tekstove.

## 1. Vrste tekstova i minimumi

| Vrsta | Dužina | Izvori i sagovornici | Oznaka |
| --- | --- | --- | --- |
| Vijest | 300–600 riječi | najmanje 1 primarni izvor (dokument, saopštenje, odluka) | bez oznake |
| Analiza | 900–1.300 riječi | više primarnih izvora: dokumenti, podaci, javne izjave različitih strana | ANALIZA |
| Pod lupom (istraživanje) | najmanje 1.200–1.300 riječi | dokumenti, tabela poređenja, provjera činjenica, javne izjave različitih strana | rubrika POD LUPOM |
| Komentar | 500–900 riječi | stav autora, činjenice u njemu ipak provjerene | KOMENTAR |

Tekstovi nastaju bez vlastitih sagovornika, isključivo na osnovu dokumenata, podataka i javnih izjava. Redakcija nikome ne šalje upite niti traži izjave. Zato je kvalitet izvora važniji od njihovog broja: svaka tvrdnja mora imati izvor koji čitalac može provjeriti.

Svaki tekst ima najmanje dvije horizontalne fotografije ili autorske ilustracije (16:9, dobra rezolucija).

## 2. Istraživanje prije pisanja

1. **Primarni izvori prvo.** Original saopštenja, odluke, zakona, presude, sporazuma, statistike. Prepričana vijest drugog medija nije izvor, nego trag do izvora.
2. **Prvi izvor tvrdnje.** Kada se ista tvrdnja pojavi u više medija, pronađi ko ju je prvi objavio i kako se dalje prenosila. Često svi koriste jedan prvobitni izvor.
3. **Tabela poređenja.** Za svaku temu u kojoj se porede mediji vodi tabelu (predložak ispod) i tvrdnje uporedi s dostupnim činjenicama.
4. **Arhiva dokaza.** Sačuvaj link i snimak ekrana svakog analiziranog članka, objave i dokumenta, s datumom. Tekstovi i objave se mijenjaju i brišu.
5. **Druga strana.** Kada se nekome nešto stavlja na teret, tekst navodi njegovu posljednju javnu izjavu o tome (saopštenje, objava, izjava drugom mediju). Upite ne šaljemo i u tekstu ne pišemo napomene o kontaktiranju ili naknadnim dopunama.

### Predložak tabele poređenja

| Medij | Datum i vrijeme | Naslov (doslovno) | Navedeni izvori | Ključne tvrdnje | Provjera (činjenica / stav / interpretacija / netačno) | Link i snimak |
| --- | --- | --- | --- | --- | --- | --- |

## 3. Činjenice, stavovi i dezinformacije

- **Razlikuj četiri stvari:** provjerljivu činjenicu, politički stav, interpretaciju i konkretnu dezinformaciju. U tekstu svaka ima svoje ime.
- **Različita uređivačka perspektiva nije automatski dezinformacija.** Ukazujemo samo na konkretna odstupanja od činjenica ili izostavljanje važnog konteksta, i to pokazujemo dokazom.
- **Jezik medija:** prati izraze poput „nelegitimni“, „nelegalni“, „takozvani“, „režim“, „okupator“. Odvoji izjavu političkog aktera (citat, uz ime) od jezika same redakcije (naslov, nadnaslov, tekst bez navodnika).
- **Strani uticaj:** kod tema o stranom uticaju fokus je na konkretnim manipulativnim narativima i dezinformacijama, njihovom izvoru i putu do domaće publike, a ne na etiketiranju medija ili država.
- **Šta pratiti:** naslove, izbor sagovornika i izvora, izbor fotografija i terminologije, šta je izostavljeno, da li domaći portal preuzima stranu vijest i mijenja li naslov ili kontekst.

## 4. Izjave i sagovornici

- Najčešće koristimo **javne izjave**: konferencije za medije, saopštenja, sjednice, objave na službenim profilima, intervjue drugim medijima. Uvijek navodimo ko je, gdje i kada to rekao, s linkom kad postoji.
- Kada je izjava preuzeta iz drugog medija, navodimo taj medij („rekao je za N1“).
- Biramo izjave **različitih strana**, a ne samo onih koje potvrđuju jedan zaključak.
- **Izjave se nikad ne izmišljaju i ne „uljepšavaju“.** Citat je doslovan ili je jasno parafraziran, uvijek s imenom i funkcijom.

## 5. Struktura teksta

1. **Naslov:** šta se desilo ili šta je otkriveno, bez uzvičnika, pitanja bez odgovora i senzacionalnih riječi. Do ~90 znakova.
2. **Lid:** 1–2 rečenice sa suštinom (ide i u opis za Google i društvene mreže).
3. **Tijelo:** najvažnije prvo; međunaslovi koji kažu poentu; svaka tvrdnja s izvorom.
4. **Kontekst:** šta je prethodilo, šta zakon ili dokument zaista kaže.
5. **Okvir „Izvori i provjera“:** dokumenti, provjereno, odgovor prozvane strane, i ko je prvi objavio vijest (s linkom), ako to nismo bili mi.
6. **Potpis:** Redakcija UZVIČNIK!

## 6. Autorska prava i preuzimanje

- Tekst uvijek pišemo vlastitim riječima. Ne kopiramo i ne „prepričavamo rečenicu po rečenicu“ tuđe tekstove.
- Kada je drugi medij prvi objavio vijest, navodimo ga i linkujemo original, a informaciju sami provjeravamo i dopunjavamo.
- **Fotografije:** prednost imaju vlastite fotografije i autorske ilustracije. Tuđe fotografije samo uz dozvolu ili odgovarajuću licencu, s potpisom autora i licence.

## 7. Provjera prije objave

**Pravilo bez izuzetka:** ništa se ne objavljuje dok nismo 100% sigurni da bismo na sudu dokazali svaku tvrdnju u tekstu. Test je jednostavan: za svaku rečenicu koja nekoga imenuje ili mu nešto pripisuje moramo imati dokument, zvaničnu objavu ili snimak koji to dokazuje. Ako ga nemamo, rečenica izlazi iz teksta.

Tehnički: članak ulazi na sajt tek kada urednik u `src/clanci.mjs` upiše `provjereno: true`. Bez toga ga generator preskače, a u pregledu je označen kao NACRT. Status provjere svakog teksta vodi se u `PROVJERA-CINJENICA.md`.

Prije nego što urednik upiše `provjereno: true`:

- [ ] Svaka tvrdnja provjerena u **originalnom dokumentu** (izvještaj, optužnica, saopštenje, zakon, službeni glasnik), ne samo u tekstu drugog medija
- [ ] Gdje originala nema, tvrdnja je potvrđena u najmanje dva nezavisna izvora i jasno pripisana („prema…“)
- [ ] Sve što je u međuvremenu moglo da se promijeni (status optužnice, broj poglavlja, iznosi) provjereno na dan objave
- [ ] Tekst koji osobu imenom povezuje s krivičnim djelom, korupcijom ili spornim novcem pročitao je advokat
- [ ] Nijedna rečenica nije ocjena napisana kao činjenica

- [ ] Svaka činjenica ima izvor; svaki broj provjeren u originalu
- [ ] Prvi izvor tvrdnje pronađen i naveden
- [ ] Citati doslovni, s imenom, funkcijom i gdje/kada je izjava data; nijedan izmišljen
- [ ] Druga strana: njena posljednja javna izjava navedena, ako postoji
- [ ] Odvojeni činjenica, stav, interpretacija i dezinformacija
- [ ] Naslov ne obećava više nego što tekst dokazuje
- [ ] Dužina i izvori odgovaraju vrsti teksta
- [ ] Dvije horizontalne fotografije ili ilustracije, s potpisom
- [ ] Linkovi i snimci ekrana sačuvani u arhivi teksta
- [ ] Oznaka vrste sadržaja postavljena (ANALIZA, KOMENTAR…)

## 8. Kako radimo s Claudeom

- Claude istražuje temu, dokumente i javne izjave, pravi tabelu poređenja, provjerava činjenice i piše tekst po ovom uputstvu.
- Claude ne razgovara sa sagovornicima, ne šalje upite niti mailove i ne izmišlja izjave. Koristi samo javno dostupne izjave i dokumente.
- Prije objave urednik pročita tekst i potvrdi provjeru iz tačke 7.
