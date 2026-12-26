# Paharnicul: documentație scurtă

## Ce am cerut

- Un drinking game în stil Drink-O-Tron: oamenii stau în cerc în jurul telefonului, apasă pe cărți și fac ce zice cartea.
- Idei luate și din Balagan și Drunk Potato.
- Să meargă pe iPhone și să poată fi dat și pe alte telefoane. Fără App Store.
- UI/UX foarte bun, pentru tineri.

## Ce am luat de la fiecare

| Joc | Ideea | La noi |
|---|---|---|
| Drink-O-Tron | Tragi o carte, faci ce scrie, urmează vecinul din stânga | Mecanica de bază |
| Balagan | Scrii numele, pornești sau oprești pachete | 6 pachete și cărțile voastre |
| Drunk Potato | Cartof fierbinte: faci repede, dai mai departe, pierde cine rămâne cu telefonul | Mini-jocul „Cartoful fierbinte” |

Textele, desenele și numele sunt originale.

## Cum se joacă

1. Scrieți numele în ordinea în care stați, spre stânga. Primul stă la baza telefonului.
2. Alegeți pachetele și cât de tare să fie.
3. Puneți telefonul în mijloc. Capacul galben arată cine e la rând.
4. Cine e la rând apasă pe o carte. Cartea se întoarce spre el.
5. „Gata” trece la următorul. „Altă carte” o schimbă.

Mini-jocuri: bomba, cartoful fierbinte, sticla (arată spre un jucător real din cerc), duel de reflexe, umple halba, degetul, contra cronometru.
Legile și virușii rămân în joc câteva ture; le vezi la butonul cu sulul.
La fiecare 15 cărți vine o pauză de apă.

## Tehnologii

- **Aplicație web instalabilă (PWA)**: HTML, CSS și JavaScript simplu. Fără framework, fără pas de build, fără server propriu.
- **SVG** pentru desene, **Web Animations** pentru mișcare, **Web Audio** pentru sunete.
- **Service worker** ca să meargă fără internet, **localStorage** ca să țină minte jucătorii și partida.
- De ce nu nativ: fără App Store, o aplicație semnată cu un cont Apple gratuit expiră după 7 zile. Contul de dezvoltator e 99 $ pe an. Un link merge imediat, și pe Android.

## Fișiere

| Fișier | Ce face |
|---|---|
| `carti.js` | Toate cărțile. Aici se schimbă textele; regulile de scriere sunt sus, în fișier |
| `game.js` | Logica jocului și mini-jocurile |
| `style.css` | Aspectul |
| `index.html` | Pagina și desenele |
| `sw.js`, `manifest.webmanifest`, `icons/` | Instalarea pe telefon și modul fără internet |
| `fonts/` | Sansita Swashed și Rubik, ambele cu licență SIL Open Font |

Pornire pe calculator: `python3 -m http.server`, apoi `http://localhost:8000`.

## Pe iPhone

Adresa jocului, după ce e pornit GitHub Pages (vezi „Punerea online”): https://nanrazvan.github.io/drinking-game/

1. Deschizi linkul în Safari.
2. Partajare → Adaugă pe ecranul principal.
3. Îl deschizi o dată cu internet. După aceea merge și fără.

Pentru alt telefon trimiți același link. Pe Android: meniul din Chrome → Instalează aplicația.

De știut:

- Blochează rotirea ecranului, ca locurile să nu se mute.
- iPhone-ul simte cel mult 5 degete odată; de asta „Degetul” se joacă în maximum 5.
- iPhone-ul nu lasă paginile web să vibreze. Pe Android vibrează.

## Punerea online

Am ales GitHub Pages, cu repo public. Se face o singură dată, din setările repo-ului:

1. Settings → General → Danger Zone → Change repository visibility → Public.
2. Settings → Pages → Source: „Deploy from a branch” → Branch: `main`, folder `/ (root)` → Save.

După aceea, orice schimbare ajunsă pe `main` apare singură pe site. Pe telefoanele cu jocul instalat, versiunea nouă se vede la a doua deschidere cu internet.

## Ce urmează

- [ ] De făcut cei doi pași de la „Punerea online”.
- [ ] De încercat pe un iPhone real, cu oameni la masă.
- [ ] De ajustat cărțile după prima seară.
