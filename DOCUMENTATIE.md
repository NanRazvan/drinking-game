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
- Fără avans automat și fără citit cu voce tare: lumea mai stă la bârfă între ture.

## Ce am luat de la fiecare

| Joc | Ideea | La noi |
|---|---|---|
| Drink-O-Tron | Tragi o carte, faci ce scrie, urmează vecinul din stânga | Mecanica de bază |
| Balagan | Pachete pe care le pornești sau le oprești | 16 categorii și cărțile voastre |
| Drunk Potato | Mini-jocuri scurte, pe viteză | Bomba și cronometrele. Telefonul rămâne pe masă |

Textele, desenele și numele sunt originale.

## Cum se joacă

1. Alegi câți sunteți, cât de tare să toarne și ce cărți intră. Alegerile rămân ținute minte.
2. „Împarte cărțile”, telefonul la mijloc, pe lat.
3. O atingere oriunde aduce cartea următoare. Cine atinge e „tu”. Desenul mic de pe carte arată cine e vizat.
4. Bomba, sticla, moneda, zarul, roata, alarma și întrebările rapide pornesc singure, după ce apucați să citiți.
5. La cărțile unde cineva se pregătește (statuie, mimă, dans), cronometrul așteaptă butonul **Start**. Îl pornește și o atingere oriunde. „Altă carte” sare peste.

La fiecare joc nou te întreabă dacă pornești sunetul.

Butoanele mici din colț: meniu, ecran complet, sunet, cartea dinainte (dacă a atins cineva din greșeală) și ce e în vigoare.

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
- Lângă titlu e un desen animat care arată despre ce e cartea; același desen se mișcă, șters, pe fundal (`tema` în `game.js`). Capcanele nu se dau de gol.
- Mesajele mari (STOP!, CAPCANĂ!, rezultatele) sunt scrise o dată pentru tine și o dată, întors, pentru cine stă în față, cu ce ai de făcut dedesubt: verde = bine, roșu = bei. Stau 3-4 secunde.
- La egalitate, la vot, beau toți cei aleși.
- Pușculița se vede pe masă dreapta sus; la fiecare 4 cărți crește cu o gură.
- Două cărți cu shot sau „cap la pahar” nu vin niciodată lipite: trec cel puțin 5 cărți la Casual și 3 la Suceava.
- Un shot se poate schimba cu 4 guri. „Cap la pahar” înseamnă ce mai ai în pahar. Oricine poate zice pas.
- Categoria **Shoturi** se deschide de la Casual în sus.
- La Suceava hardcore, Paharnicul vorbește moldovenește.
- Numerele se schimbă din `GURI`, `APA_LA` și `PAUZA_TARE`, sus în `carti.js`. Greutatea unei cărți e opțiunea `g`.

### Categoriile

Iei și dai, Toată masa, Eu niciodată n-am, Cine e cel mai, Adevăruri, Provocări, Jocuri de masă, Bombă și cronometru, Noroc chior, Capcane, Reguli, Roluri, Boli, Shoturi, Cu mâna pe telefon, Picant.

- O carte poate sta în 2-3 categorii. Dacă oprești una, ies din joc toate cărțile din ea.
- În meniu, „Vezi N cărți” arată cărțile dintr-o categorie, la nivelul ales.
- „Picant” și „Cu mâna pe telefon” sunt oprite din start. A doua are doar atingeri pe ecran și cere să ajungeți toți la telefon.

### Cât ține o regulă

| Semn pe carte | Ce înseamnă |
|---|---|
| **O TURĂ** | Până îi vine iar rândul celui care a tras cartea |
| **TOT JOCUL** | Până la ultima carte. Dacă se termină altfel, scrie lângă semn, de exemplu „până îl folosești” |

- Butonul cu sul arată ce e în vigoare. De acolo scoți o regulă sau marchezi un Free pass ca folosit.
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
| Cum arată | Carte deschisă la culoare, fundal în culoarea categoriei | Carte neagră pe roșu, dungi galben cu negru pe toată marginea |
| Cum se aude | Doar cartea pe masă | O lovitură gravă |

- **La pornire:** sirenă și un desen mare (ceas sau bombă) care se rotește o dată, ca să-l vadă drept fiecare parte a mesei.
- **Cronometru:** marginea ecranului se golește pe măsură ce trece timpul, roșie pe ultimele 5 secunde. La final, „STOP!” scris spre toate cele patru părți.
- **Monedă, zar, roată:** se văd mari, pe tot ecranul, iar rezultatul („DAI!”, „5 GURI!”) e scris spre toate cele patru părți.
- **Bombă:** marginea bate în ritmul ticăitului, apoi „BUM!” spre toate cele patru părți. Cartea de dedesubt rămâne aceeași.
- Marginea bate de cel mult 2-3 ori pe secundă, ca să nu deranjeze ochii sensibili.

## Ecran complet

- **iPhone:** Safari și Chrome nu lasă o pagină să-și ascundă bara. Merge doar de pe ecranul principal: Partajare (în Safari nou, sub butonul cu trei puncte) → „Adaugă la ecranul principal”, apoi deschizi jocul de pe iconiță. Merge și fără internet.
- **Android:** ecranul complet pornește singur la „Împarte cărțile”. Se poate și instala, din meniul Chrome.

De știut pe iPhone: simte cel mult 5 degete odată și nu lasă paginile web să vibreze. Pe Android vibrează.

## Tehnologii

- **Aplicație web instalabilă (PWA)**: HTML, CSS și JavaScript simplu. Fără framework, fără pas de build, fără server propriu.
- **SVG** pentru desene, **Web Animations** pentru mișcare, **Web Audio** pentru sunete. Sunetele sunt libere (CC0), amestecate de noi.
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
| `sunete/` | Sunetele jocului. Sursele sunt în `sunete/SURSE.md` |
| `sw.js`, `manifest.webmanifest`, `icons/` | Instalarea pe telefon și modul fără internet |
| `fonts/` | Sansita Swashed și Rubik, ambele cu licență SIL Open Font |

Pornire pe calculator: `python3 -m http.server`, apoi `http://localhost:8000`.

## Punerea online

Site-ul e pe GitHub Pages, din `main`. Orice schimbare ajunsă pe `main` apare singură pe site în câteva minute.
La fiecare versiune nouă crește numărul din `CACHE`, în `sw.js`. Pe telefoanele cu jocul instalat, versiunea nouă se vede la a doua deschidere cu internet.

## Ce urmează

- [ ] De încercat pe un iPhone real, cu oameni la masă.
- [ ] De ajustat cărțile după prima seară.
