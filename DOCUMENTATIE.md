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
- Să scrie ce înseamnă Lejer, Normal și Zdravăn.
- **Paharnicul e game master:** împarte, toarnă, comentează, numără și arbitrează.

## Ce am luat de la fiecare

| Joc | Ideea | La noi |
|---|---|---|
| Drink-O-Tron | Tragi o carte, faci ce scrie, urmează vecinul din stânga | Mecanica de bază |
| Balagan | Pachete pe care le pornești sau le oprești | 7 pachete și cărțile voastre |
| Drunk Potato | Cartof fierbinte: faci repede, dai mai departe | Mini-jocul „Cartoful fierbinte” |

Textele, desenele și numele sunt originale.

## Cum se joacă

1. Alegi câți sunteți, cât de tare să toarne și ce cărți intră. Alegerile rămân ținute minte.
2. „Împarte cărțile”, telefonul la mijloc, pe lat.
3. O atingere oriunde aduce cartea următoare. Cine atinge e „tu”. Desenul mic de pe carte arată cine e vizat.
4. Cronometrul, bomba și sticla pornesc singure, după ce apucați să citiți.

Butoanele mici din colț: meniu, ecran complet, cartea dinainte (dacă a atins cineva din greșeală) și legile în vigoare.
La fiecare 15 cărți vine o pauză de apă.

| Nivel | Ce înseamnă | „Bei 2 guri” devine |
|---|---|---|
| Lejer | Cel mult 2 guri pe carte | o gură |
| Normal | De obicei 2 sau 3 guri | 2 guri |
| Zdravăn | O gură în plus la fiecare carte | 3 guri |

Pachetul „Cu mâna pe telefon” (dueluri, cartof fierbinte, degetul) e oprit din start, fiindcă trebuie să ajungeți toți la telefon.

## Ecran complet

- **iPhone:** Safari și Chrome nu lasă o pagină să-și ascundă bara. Merge doar de pe ecranul principal: Partajare (în Safari nou, sub butonul cu trei puncte) → „Adaugă la ecranul principal”, apoi deschizi jocul de pe iconiță. Merge și fără internet.
- **Android:** ecranul complet pornește singur la „Împarte cărțile”. Se poate și instala, din meniul Chrome.

De știut pe iPhone: simte cel mult 5 degete odată și nu lasă paginile web să vibreze.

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
