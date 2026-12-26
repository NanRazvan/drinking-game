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
- Fără avans automat și fără citit cu voce tare: lumea mai stă la bârfă între ture.

## Ce am luat de la fiecare

| Joc | Ideea | La noi |
|---|---|---|
| Drink-O-Tron | Tragi o carte, faci ce scrie, urmează vecinul din stânga | Mecanica de bază |
| Balagan | Pachete pe care le pornești sau le oprești | 8 pachete și cărțile voastre |
| Drunk Potato | Cartof fierbinte: faci repede, dai mai departe | Mini-jocul „Cartoful fierbinte” |

Textele, desenele și numele sunt originale.

## Cum se joacă

1. Alegi câți sunteți, cât de tare să toarne și ce cărți intră. Alegerile rămân ținute minte.
2. „Împarte cărțile”, telefonul la mijloc, pe lat.
3. O atingere oriunde aduce cartea următoare. Cine atinge e „tu”. Desenul mic de pe carte arată cine e vizat.
4. Bomba, sticla, moneda, zarul, roata și întrebările rapide pornesc singure, după ce apucați să citiți.
5. La cărțile unde cineva se pregătește (statuie, mimă, dans), cronometrul așteaptă butonul **Start**. Îl pornește și o atingere oriunde. „Altă carte” sare peste.

Butoanele mici din colț: meniu, ecran complet, cartea dinainte (dacă a atins cineva din greșeală) și legile în vigoare.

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
- Două cărți cu shot sau „cap la pahar” nu vin niciodată lipite: trec cel puțin 5 cărți la Casual și 3 la Suceava.
- Un shot se poate schimba cu 4 guri. „Cap la pahar” înseamnă ce mai ai în pahar. Oricine poate zice pas.
- Pachetul **Miză mare** (moneda „dai sau iei”, zarul, roata, dueluri pe shoturi) se deschide de la Casual în sus.
- La Suceava hardcore, Paharnicul vorbește moldovenește.
- Numerele se schimbă din `GURI`, `APA_LA` și `PAUZA_TARE`, sus în `carti.js`. Greutatea unei cărți e opțiunea `g`.

Pachetul „Cu mâna pe telefon” (dueluri, cartof fierbinte, degetul) e oprit din start, fiindcă trebuie să ajungeți toți la telefon.

## Cum recunoști cărțile

| | Liniștite | Periculoase |
|---|---|---|
| Ce sunt | Bei, împarți, răspunzi, legi | Orice are cronometru, bombă, sticlă, duel, zar, roată, shot sau „cap la pahar” |
| Cum arată | Carte deschisă la culoare, fundal în culoarea pachetului | Carte neagră pe roșu, dungi galben cu negru pe toată marginea |
| Cum se aude | Dop, clinchet, ciocan, tobă, după felul cărții | Alarmă |

- **La pornire:** sirenă și un desen mare (ceas sau bombă) care se rotește o dată, ca să-l vadă drept fiecare parte a mesei.
- **Cronometru:** marginea ecranului se golește pe măsură ce trece timpul, roșie pe ultimele 5 secunde. La final, „STOP!” scris spre toate cele patru părți.
- **Monedă, zar, roată:** se văd mari, pe tot ecranul, iar rezultatul („DAI!”, „5 GURI!”) e scris spre toate cele patru părți.
- **Bombă:** fitilul sfârâie, marginea bate în ritmul ticăitului, apoi „BUM!” spre toate cele patru părți. Cartea de dedesubt rămâne aceeași.
- Marginea bate de cel mult 2-3 ori pe secundă, ca să nu deranjeze ochii sensibili.

## Ecran complet

- **iPhone:** Safari și Chrome nu lasă o pagină să-și ascundă bara. Merge doar de pe ecranul principal: Partajare (în Safari nou, sub butonul cu trei puncte) → „Adaugă la ecranul principal”, apoi deschizi jocul de pe iconiță. Merge și fără internet.
- **Android:** ecranul complet pornește singur la „Împarte cărțile”. Se poate și instala, din meniul Chrome.

De știut pe iPhone: simte cel mult 5 degete odată și nu lasă paginile web să vibreze. În locul vibrației, jocul bâzâie în boxă. Pe Android vibrează.

## Tehnologii

- **Aplicație web instalabilă (PWA)**: HTML, CSS și JavaScript simplu. Fără framework, fără pas de build, fără server propriu.
- **SVG** pentru desene, **Web Animations** pentru mișcare, **Web Audio** pentru sunete.
- **Service worker** ca să meargă fără internet, **localStorage** ca să țină minte alegerile și partida.
- De ce nu nativ: fără App Store, o aplicație semnată cu un cont Apple gratuit expiră după 7 zile. Contul de dezvoltator e 99 $ pe an. Un link merge imediat, și pe Android.

## Fișiere

| Fișier | Ce face |
|---|---|
| `carti.js` | Toate cărțile, nivelurile și replicile Paharnicului. Regulile de scriere sunt sus, în fișier |
| `boier.js` | Paharnicul: stări (vesel, sever, mirat, beat, adormit) și ce ține în mâini |
| `game.js` | Logica jocului și mini-jocurile |
| `style.css` | Aspectul |
| `index.html` | Pagina și desenele |
| `sw.js`, `manifest.webmanifest`, `icons/` | Instalarea pe telefon și modul fără internet |
| `fonts/` | Sansita Swashed și Rubik, ambele cu licență SIL Open Font |

Pornire pe calculator: `python3 -m http.server`, apoi `http://localhost:8000`.

## Punerea online

Site-ul e pe GitHub Pages, din `main`. Orice schimbare ajunsă pe `main` apare singură pe site în câteva minute.
La fiecare versiune nouă crește numărul din `CACHE`, în `sw.js`. Pe telefoanele cu jocul instalat, versiunea nouă se vede la a doua deschidere cu internet.

## Ce urmează

- [ ] De încercat pe un iPhone real, cu oameni la masă.
- [ ] De ajustat cărțile după prima seară.
