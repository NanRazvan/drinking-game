# Paharnicul: documentație scurtă

Jocul: https://nanrazvan.github.io/drinking-game/

## Ce am cerut

- Un drinking game în stil Drink-O-Tron: oamenii stau în cerc în jurul telefonului, iese o carte și fac ce zice.
- Idei luate și din Balagan și Drunk Potato.
- Să meargă pe iPhone și să poată fi dat și pe alte telefoane. Fără App Store.
- UI/UX foarte bun, pentru tineri.
- **Fără nume.** Cartea e pentru cine a tras-o, pentru toată masa sau pentru cineva după loc: în față, a doua persoană din dreapta și așa mai departe.
- **Cât mai puține atingeri.** Oamenii stau distanțați: o singură atingere, oriunde pe ecran, și vine cartea următoare.
- **Mereu pe lat.** Cartea nu se mai întoarce spre jucător.
- **Ecran complet**, fără bara browserului.
- **Trei niveluri:** Jucăm cu fete, Casual drinking, Suceava hardcore. Să scrie ce înseamnă fiecare.
- **Miza pe măsura cărții:** cărțile lungi sau grele costă mai mult. Shoturi de la Casual în sus, „cap la pahar” doar la Suceava hardcore.
- **Paharnicul e game master:** împarte, toarnă, comentează, numără și arbitrează.

- **Cărțile se recunosc fără să le citești:** cele liniștite au aspectul și sunetele lor, cele periculoase pe ale lor.
- **Bomba nu își schimbă textul** când pornește. Pornirea, explozia și sfârșitul timpului se văd și se aud din orice parte a mesei.
- **Buton de Start** la cărțile cu cronometru unde cineva are nevoie de timp să se pregătească.
- **Telefonul stă mereu pe masă.** Fără cartof fierbinte și alte jocuri în care trece din mână în mână.
- **Toate cărțile au categorii**, una sau mai multe, iar din meniu se văd cărțile din fiecare.
- **Fiecare regulă spune cât ține:** o tură sau tot jocul.
- **Pentru oameni de 25 de ani:** fără cărți boomer, cu capcane care te fac să bei „din greșeală”.
- Cărți cerute: „Iei 2” și „Dai 3”, Frate de băut, Regula ta, Free pass, Șogori, Question master, Fumătorii.
- **Sunete puține și curate**, doar unde contează: carte nouă, pericol, numărătoare, rezultat. Paharnicul nu are voce.
- **Muzică tematică pe fundal**, discretă, care se poate opri separat de sunete.
- **Să nu arate făcut de AI:** grafică și mișcare după ghiduri de design și de jocuri.
- Fără avans automat și fără citit cu voce tare: lumea mai stă la bârfă între ture.

## Ce am luat de la fiecare

| Joc | Ideea | La noi |
|---|---|---|
| Drink-O-Tron | Tragi o carte, faci ce scrie, urmează vecinul din stânga | Mecanica de bază |
| Balagan | Pachete pe care le pornești sau le oprești | 16 categorii și cărțile voastre |
| Drunk Potato | Mini-jocuri scurte, pe viteză | Bomba și cronometrele. Telefonul rămâne pe masă |

Textele, desenele și numele sunt originale.

## Cum se joacă

1. Alegi câți sunteți și cât de tare să toarne. Alegerile rămân ținute minte.
2. „Împarte cărțile”, telefonul la mijloc, pe lat.
3. O atingere oriunde aduce cartea următoare. Cartea se poate și arunca de pe masă, cu degetul, în orice direcție. Cine atinge e „tu”. Desenul mic de pe carte arată cine e vizat.
4. Bomba, sticla, moneda, zarul, roata, alarma și întrebările rapide pornesc singure, după ce apucați să citiți.
5. La cărțile unde cineva se pregătește (statuie, mimă, dans), cronometrul așteaptă butonul **Start**. Îl pornește și o atingere oriunde. „Altă carte” sare peste. La întrebările rapide și la bombe, jocul așteaptă 8-12 secunde, după cât text are cartea, și pornește singur. Cine e gata mai repede atinge ecranul.

6. La final, din meniu, **Cere nota**: câte cărți, câte guri, câte shoturi și cât a durat. Se poate trimite pe grup, ca poză.

La fiecare joc nou te întreabă cum să sune: muzică și sunete, doar sunete sau nimic. Butonul de sunet de pe masă trece prin aceleași trei variante.

Meniul are doar strictul necesar, pe un singur ecran. Restul stă în spatele a trei legături: **Cum se joacă**, **Cărți** (categoriile și cărțile voastre) și **Setări** (sunete, muzică, ecran complet).

Butoanele mici din colț: meniu, ecran complet, sunet, cartea dinainte (dacă a atins cineva din greșeală; cărțile cu ceas sau bombă se pot juca de acolo) și ce e în vigoare. O carte abia venită nu poate fi sărită 1-4 secunde, după cât text are.

### Nivelurile

| | Jucăm cu fete | Casual drinking | Suceava hardcore |
|---|---|---|---|
| Carte scurtă | 1-4 guri | 2-4 | 3-6 |
| Carte care durează | 1-4 | 2-5 | 3-8 |
| Carte grea sau interesantă | 1-4 | 3-6 | 4-10 |
| Shoturi | nu | da | da |
| „Cap la pahar” | nu | nu | da |
| Pauză de apă | la 15 cărți | la 12 | la 10 |

- De la Casual în sus, aceeași carte poate ieși cu o gură în plus sau în minus de la o tragere la alta.
- Textul de pe carte e scurt, câte o frază pe rând. Roșu = se bea, verde = dai sau scapi, albastru = despre cine e vorba. Culorile se pun singure, din cuvinte (`COLORAT` în `game.js`).
- În panoul din dreapta e un desen animat care arată despre ce e cartea (`tema` în `game.js`), cine e vizat și cât se bea. Capcanele nu se dau de gol.
- La „Guri pe cărți” din notă intră, de pe fiecare carte jucată, doza cea mai mare. Nu e cât a băut fiecare.
- Mesajele mari (STOP!, CAPCANĂ!, rezultatele) sunt scrise o dată pentru tine și o dată, întors, pentru cine stă în față, cu ce ai de făcut dedesubt: verde = bine, roșu = bei. Stau 3-4 secunde.
- La egalitate, la vot, beau toți cei aleși.
- Pușculița se vede pe masă dreapta sus; la fiecare 4 cărți crește cu o gură.
- Lângă ea scrie câte cărți s-au jucat, cu tot cu cea de pe masă. Săgeata rotundă de acolo ia jocul de la capăt, după o confirmare; nivelul și categoriile rămân.
- Două cărți cu shot sau „cap la pahar” nu vin niciodată lipite: trec cel puțin 5 cărți la Casual și 3 la Suceava.
- Un shot se poate schimba cu 4 guri. „Cap la pahar” înseamnă ce mai ai în pahar. Oricine poate zice pas.
- Categoria **Shoturi** se deschide de la Casual în sus.
- La Suceava hardcore, Paharnicul vorbește moldovenește.
- Numerele se schimbă din `GURI`, `APA_LA` și `PAUZA_TARE`, sus în `carti.js`. Greutatea unei cărți e opțiunea `g`.

### Categoriile

Iei și dai, Toată masa, Eu niciodată n-am, Cine e cel mai, Adevăruri, Provocări, Jocuri de masă, Bombă și cronometru, Noroc chior, Capcane, Reguli, Roluri, Boli, Shoturi, Cu mâna pe telefon, Picant.

- O carte poate sta în 2-3 categorii. Dacă oprești una, ies din joc toate cărțile din ea.
- În meniu, la „Cărți”, „Vezi N cărți” arată cărțile dintr-o categorie, la nivelul ales.
- „Picant” și „Cu mâna pe telefon” sunt oprite din start. A doua are doar atingeri pe ecran și cere să ajungeți toți la telefon.

### Cât ține o regulă

| Semn pe carte | Ce înseamnă |
|---|---|
| **O TURĂ** | Până îi vine iar rândul celui care a tras cartea |
| **TOT JOCUL** | Până la ultima carte. Dacă se termină altfel, scrie lângă semn, de exemplu „până îl folosești” |

- Butonul cu sul arată ce e în vigoare. De acolo scoți o regulă, le scoți pe toate sau marchezi un Free pass ca folosit.
- Din când în când, Paharnicul amintește în balon o regulă activă, pe rând.
- Question master și Frate de băut au un singur titular: la cartea următoare de același fel, titlul trece.
- „Amnistie” scoate regulile, rolurile și bolile. Cărțile păstrate rămân.

### Capcanele

- Unele cărți par cadouri și se întorc după câteva secunde sau la prima atingere: Ciocniți!, Shotul tău, Fermoarul. Fiecare iese cel mult o dată pe partidă.
- Câmp minat ascunde o mină care explodează peste câteva cărți. Blestemul lovește de trei ori.
- Misiune secretă arată o misiune doar celui care a tras cartea, cât restul stau cu ochii închiși.

## Cum recunoști cărțile

| | Liniștite | Periculoase |
|---|---|---|
| Ce sunt | Bei, împarți, răspunzi, reguli, roluri, boli. Capcanele se prefac și ele liniștite | Orice are cronometru, bombă, sticlă, duel, zar, roată, shot sau „cap la pahar” |
| Cum arată | Carte pe hârtie, fundal în culoarea categoriei | Carte neagră pe roșu, dungi galben cu negru pe toată marginea |
| Cum se aude | Doar cartea pe masă | O lovitură gravă, iar muzica se înfundă |

- **La pornire:** sirenă și un desen mare (ceas sau bombă) care se rotește o dată, ca să-l vadă drept fiecare parte a mesei.
- **Cronometru:** marginea ecranului se golește pe măsură ce trece timpul, roșie pe ultimele 5 secunde. La final, „STOP!” scris spre toate cele patru părți.
- **Monedă, zar, roată:** se văd mari, pe tot ecranul, iar rezultatul („DAI!”, „5 GURI!”) e scris spre toate cele patru părți.
- **Bombă:** marginea bate în ritmul ticăitului, apoi „BUM!” spre toate cele patru părți. Cartea de dedesubt rămâne aceeași.
- Marginea bate de cel mult 2-3 ori pe secundă, ca să nu deranjeze ochii sensibili.

## Cum arată și cum se mișcă

- **Modelul:** etichetele de chibrituri și de bere din anii '60 din Est. Margine de hârtie, colțuri drepte, un contur de cerneală, culoare plină, umbre din linii de raster, un singur desen mare, seria și numărul pe verticală. Fără degradeuri, umbre moi sau colțuri foarte rotunde.
- **Paharnicul** e desenat ca o păpușă de lemn de pe aceleași etichete: față de culoarea hârtiei, obraji roșii, mustață, căciulă cu o floare, bundiță. Se desenează din bucăți, în `boier.js`; de acolo vine și capul de pe dosul cărților și de pe monedă.
- **Fiecare fel de carte are două cerneluri:** `--k` (fondul) și `--k2` (soarele din spatele desenului), în `style.css`.
- **Mișcarea spune ce s-a întâmplat:** cartea cade pe masă și o clintește, textul apare de sus în jos, numărul de guri urcă. Meniurile se mișcă sub jumătate de secundă și ies mai repede decât intră.
- **Cu „Reducerea mișcării” pornită pe telefon**, animațiile dispar.
- **Muzica** are două piste care merg odată: fondul (bas, chitară, țambal, tobe) și melodia (clarinet, acordeon), care cântă o tură și tace una. La cărțile periculoase rămâne doar fondul, înfundat; la gong și explozii se dă la o parte. Se oprește în meniu și când telefonul se blochează.

## Ecran complet

- **iPhone:** Safari și Chrome nu lasă o pagină să-și ascundă bara. Merge doar de pe ecranul principal: Partajare (în Safari nou, sub butonul cu trei puncte) → „Adaugă la ecranul principal”, apoi deschizi jocul de pe iconiță. Merge și fără internet.
- **Android:** ecranul complet pornește singur la „Împarte cărțile”. Se poate și instala, din meniul Chrome.

De știut pe iPhone: simte cel mult 5 degete odată și nu lasă paginile web să vibreze. Din iOS 18, jocul obține totuși o bătaie scurtă la atingere, cu un comutator invizibil sub deget. Pe Android vibrează normal.

## Tehnologii

- **Aplicație web instalabilă (PWA)**: HTML, CSS și JavaScript simplu. Fără framework, fără pas de build, fără server propriu.
- **SVG** pentru desene, **Web Animations** pentru mișcare, **Web Audio** pentru sunete. Sunetele sunt libere (CC0), amestecate de noi. Muzica e compusă pentru joc.
- Bătaia la atingere de pe iPhone folosește ideea din [ios-haptics](https://www.npmjs.com/package/ios-haptics) (MIT).
- **Service worker** ca să meargă fără internet, **localStorage** ca să țină minte alegerile și partida.
- De ce nu nativ: fără App Store, o aplicație semnată cu un cont Apple gratuit expiră după 7 zile. Contul de dezvoltator e 99 $ pe an. Un link merge imediat, și pe Android.

## Fișiere

| Fișier | Ce face |
|---|---|
| `carti.js` | Toate cărțile, categoriile, nivelurile și replicile Paharnicului. Regulile de scriere sunt sus, în fișier |
| `boier.js` | Paharnicul: stări (vesel, sever, mirat, beat, adormit) și ce ține în mâini |
| `game.js` | Logica jocului și mini-jocurile |
| `style.css` | Aspectul |
| `index.html` | Pagina și desenele |
| `sunete/` | Sunetele și muzica. Sursele sunt în `sunete/SURSE.md`, iar muzica se generează din `sunete/surse/` |
| `imagini/` | Textura de hârtie |
| `sw.js`, `manifest.webmanifest`, `icons/` | Instalarea pe telefon și modul fără internet |
| `fonts/` | Sansita Swashed și Rubik, ambele cu licență SIL Open Font |

Pornire pe calculator: `python3 -m http.server`, apoi `http://localhost:8000`.

## Punerea online

Site-ul e pe GitHub Pages, din `main`. Orice schimbare ajunsă pe `main` apare singură pe site în câteva minute.
La fiecare versiune nouă crește numărul din `CACHE`, în `sw.js`. Pe telefoanele cu jocul instalat, versiunea nouă se vede la a doua deschidere cu internet.

## Ce urmează

- [ ] De încercat pe un iPhone real, cu oameni la masă.
- [ ] De ajustat cărțile după prima seară.
