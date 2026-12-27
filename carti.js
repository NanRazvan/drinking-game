// Toate cărțile și replicile jocului. Aici adaugi, schimbi sau ștergi texte.
//
// carte('categorii', 'Titlu', 'Text', { opțiuni })
//   Categoriile se scriu cu spațiu între ele, prima e cea principală: 'timp shot'. O categorie oprită din meniu își ia cu ea toate cărțile.
//   În text:
//     {1} {2} {3} {4}  miză mică, medie, mare, foarte mare. Câte guri înseamnă depinde de nivel și de greutatea cărții (vezi GURI)
//     {M}              maximul nivelului (vezi MAXIM)
//     un shot, cap la pahar   se scriu ca atare; cărțile astea sunt automat „periculoase”
//     {p}              cineva din cerc, la întâmplare: "persoana din fața ta", "a doua persoană din dreapta"
//     {P}              la fel, cu literă mare, pentru început de propoziție
//     {pd}             la fel, cui?: "persoanei din fața ta", "celei de-a doua persoane din dreapta"
//   Opțiuni:
//     g: 1, 2, 3       greutatea: 1 scurtă, 2 durează, 3 grea sau interesantă. Fără g, se ia din categorie
//     niv: 1           apare de la Casual în sus; niv: 2 doar la Suceava hardcore
//     panaLa: 1        dispare la nivelurile mai grele (0 = doar la Jucăm cu fete, 1 = până la Casual)
//     poz: 'fata'      {p} e mereu cine stă în față
//     min: 3           apare doar de la 3 oameni în sus
//     sec: 15          cronometru de 15 secunde; pornește la butonul Start
//     singur: true     cronometrul pornește singur, după ce apucați să citiți (la întrebările rapide)
//     tine: 'tura'     regula ține până îi vine iar rândul celui care a tras cartea; tine: 'joc' = tot jocul
//     lege: '...'      cum scrie regula în listă, unde nu se mai știe cine e „tu”
//     unic: '...'      un singur titlu pe masă: la o carte nouă cu același unic, cea veche cade; pana: '...' spune asta pe carte
//     multe: true      pot fi mai multe deodată
//     bilet: true      free pass: în listă are butonul „Folosit”
//     cere: true       apare doar când e ceva în lista de reguli
//     ori: 3           de câte ori e în pachet
//     risc: true       la monedă: întâi alegi dacă riști; simplu: true, la zar: arată doar numărul
//     mina: true       ascunde o mină care explodează peste câteva cărți; blestem: true lovește de trei ori
//     joc: '...'       mini-joc, pornește singur: bomba, sticla, reflex, halba, degete, moneda, zar, roata, deborda, alarma, misiune, pacaleala, nuatinge, pauza, creste, mesaj
//     final: '...'     ce scrie când se termină mini-jocul
//     intors: '...'    la pacaleala și pauza: ce scrie după întorsătură; dupa: 8 = peste câte secunde; tacut: true = fără strigăt
//     pusc: true       la monedă: folosește pușculița, {U} = câte guri s-au strâns; dublu: true = cât ține regula, gurile de pe cărți se dublează
//     odata: true      cel mult o dată pe partidă

// des: cât de des iese categoria (la Shoturi, pe fiecare nivel). oprit: true = oprită din start
const CATEGORII = [
  { id: 'guri', tip: 'bea', desen: 'halba', des: 5, g: 1, nume: 'Iei și dai', despre: 'Cărți scurte. Iei, dai, ciocnești și mergi mai departe.' },
  { id: 'toti', tip: 'toti', desen: 'toti', des: 3, g: 1, nume: 'Toată masa', despre: 'Nu contează cine a tras cartea. Intrați toți.' },
  { id: 'niciodata', tip: 'nici', desen: 'nici', des: 2, g: 1, nume: 'N-am niciodată', despre: 'Cine a făcut-o bea. Poveștile se cer după.' },
  { id: 'vot', tip: 'vot', desen: 'arata', des: 3, g: 1, nume: 'Cine e cel mai', despre: 'Arătați cu degetul sau vă împărțiți în tabere.' },
  { id: 'adevar', tip: 'adevar', desen: 'gura', des: 4, g: 2, nume: 'Adevăruri', despre: 'Răspunzi sincer sau bei.' },
  { id: 'curaj', tip: 'curaj', desen: 'boier', des: 4, g: 2, nume: 'Provocări', despre: 'O faci sau bei.' },
  { id: 'jocuri', tip: 'joc', desen: 'zaruri', des: 3, g: 2, nume: 'Jocuri de masă', despre: 'Rapide, cu un singur pierzător.' },
  { id: 'timp', tip: 'ceas', desen: 'bomba', des: 3, g: 3, nume: 'Bombă și cronometru', despre: 'Cine se blochează bea.' },
  { id: 'noroc', tip: 'joc', desen: 'moneda', des: 2, g: 3, nume: 'Noroc chior', despre: 'Moneda, zarul, roata și sticla. Eu arunc, voi beți.' },
  { id: 'capcane', tip: 'capcana', desen: 'capcana', des: 4, g: 2, nume: 'Capcane', despre: 'Când crezi că ai scăpat, abia începe.' },
  { id: 'reguli', tip: 'lege', desen: 'sul', des: 2, g: 1, nume: 'Reguli', despre: 'Pentru toată masa. Scrie pe carte dacă țin o tură sau tot jocul.' },
  { id: 'roluri', tip: 'rol', desen: 'coroana', des: 2, g: 1, nume: 'Roluri', despre: 'Frate de băut, Question master, free pass și alte funcții.' },
  { id: 'boli', tip: 'virus', desen: 'virus', des: 2, g: 1, nume: 'Boli', despre: 'Vorbești sau te porți altfel. Când uiți, bei.' },
  { id: 'shot', tip: 'shot', desen: 'shot', des: [0, 5, 9], g: 3, nume: 'Shoturi', despre: 'Miză mare. La Suceava hardcore și „cap la pahar”.' },
  { id: 'atins', tip: 'duel', desen: 'castraveti', des: 3, g: 2, oprit: true, nume: 'Cu mâna pe telefon', despre: 'Doar dacă ajungeți toți la telefon.' },
  { id: 'picant', tip: 'picant', desen: 'ardei', des: 4, g: 2, oprit: true, nume: 'Picant', despre: 'Flirt, foste și povești de noapte.' }
];

const NIVELURI = [
  { nume: 'Jucăm cu fete', stare: 'calm', despre: 'Între 1 și 4 guri pe carte. Ritm lejer, fără shoturi.' },
  { nume: 'Casual drinking', stare: 'clip', despre: 'Cărțile scurte au 2-4 guri, cele lungi 5, cele grele 6. Apar și shoturi.' },
  { nume: 'Suceava hardcore', stare: 'beat', despre: 'De la 3 la 10 guri, shoturi și „cap la pahar”. Doar cu bere sau vin în pahar.' }
];
// Câte guri înseamnă {1} {2} {3} {4}, pe nivel și pe greutatea cărții. La fiecare tragere mai variază cu o gură, între min și max
const GURI = [
  { 1: [1, 2, 3, 4], 2: [1, 2, 3, 4], 3: [1, 2, 3, 4] },
  { 1: [2, 3, 4, 4], 2: [2, 4, 5, 5], 3: [3, 5, 6, 6], min: { 1: 2, 2: 2, 3: 3 }, max: { 1: 4, 2: 5, 3: 6 } },
  { 1: [3, 4, 5, 6], 2: [3, 6, 7, 8], 3: [4, 8, 9, 10], min: { 1: 3, 2: 3, 3: 4 }, max: { 1: 6, 2: 8, 3: 10 } }
];
const MAXIM = [4, 6, 10];       // {M}
const APA_LA = [15, 12, 10];    // pauza de apă, la câte cărți
const PAUZA_TARE = [0, 5, 3];   // câte cărți trec cel puțin între două shoturi sau „cap la pahar”

// Felul cărții hotărăște culoarea, sunetul și ce ține Paharnicul în mână
const FEL = { reflex: 'duel', halba: 'duel', nuatinge: 'capcana', mesaj: 'capcana', pacaleala: 'toti', pauza: 'bea', creste: 'bea', deborda: 'bea', alarma: 'ceas', misiune: 'rol' };
const CARTI = [];
function carte(categorii, t, d, o = {}) {
  const cat = categorii.split(' '), k = CATEGORII.find(x => x.id === cat[0]);
  const tip = o.joc ? FEL[o.joc] || o.joc : /cap la pahar/i.test(d) ? 'cap' : /\bshot/i.test(d) ? 'shot' : k.id === 'timp' && !o.singur ? 'curaj' : k.tip;
  const { ori = 1, ...rest } = o;
  for (let i = 0; i < ori; i++) CARTI.push({ cat, tip, t, d, g: k.g, ...rest, ...(i && { copie: true }) }); // ori: de câte ori e în pachet
}
// Serii: același text, altă completare. La bombă, completarea e titlul
const ARATA = [x => `La trei, arătați spre cine e cel mai probabil să ${x}. Cele mai multe degete beau {2}. Egalitate: beau toți cei aleși.`, { min: 3 }];
const TABERE = [x => `${x} La trei, strigați. Minoritatea bea {2}. Egalitate: beți toți.`, { min: 3 }];
const NICIODATA = [x => `${x} Cine a făcut-o bea {1}.`];
const INTREBARE = [x => `${x} Răspunzi sau bei {3}.`];
const BOMBA = [() => 'Bombă! Fiecare zice câte un exemplu, pe rând, spre stânga, fără repetiții. La cine explodează bea {3}.', { joc: 'bomba' }];
const BOMBA_SHOT = [() => 'Bombă cu shot! Fiecare zice câte un exemplu, pe rând, spre stânga, fără repetiții. La cine explodează bea un shot.', { joc: 'bomba', niv: 1 }];
const BOMBA_CAP = [() => 'Bombă de Suceava! Fiecare zice câte un exemplu, pe rând, spre stânga, fără repetiții. La cine explodează: cap la pahar.', { joc: 'bomba', niv: 2 }];
const serie = (categorii, titlu, [text, o], lista) => lista.forEach(x => carte(categorii, titlu || x, text(x), o));

// Misiunile secrete: se văd câteva secunde, cât restul stau cu ochii închiși
const MISIUNI = ['Fă pe cineva să-ți toarne în pahar.', 'Fă pe cineva să cânte un vers.', 'Fă pe cineva să se uite sub masă.', 'Fă pe cineva să-ți dea dreptate de trei ori.', 'Fă pe cineva să zică „mamă”.', 'Fă două persoane să bată palma.',
  'Fă pe cineva să-ți arate ceva pe telefon.', 'Fă pe cineva să-și ceară scuze.', 'Fă pe cineva să se ridice în picioare.', 'Bagă un compliment fals și fă omul să mulțumească.', 'Fă pe cineva să zică un număr mai mare de 100.', 'Fă pe cineva să te întrebe „ce ai?”.',
  'Fă pe cineva să povestească ceva despre un ex.', 'Convinge masa de un fapt inventat.', 'Fă pe cineva să-ți dea brichetă, șervețel sau orice obiect.', 'Fă pe cineva să se uite la ceas.'];

// Roata: [ce scrie pe felie, ce ai de făcut]
const ROATA = [null, [
  ['3 guri', 'Bei 3 guri.'], ['Dai 5', 'Împarți 5 guri.'], ['Shot', 'Bei un shot.'], ['Scapi', 'Scapi. Respiră.'],
  ['Toți 3', 'Toată masa bea 3 guri.'], ['Dai shot', 'Dai un shot cui vrei tu.'], ['6 guri', 'Bei 6 guri.'], ['În doi 4', 'Alegi pe cineva și beți câte 4 guri.']
], [
  ['8 guri', 'Bei 8 guri.'], ['Dai 10', 'Împarți 10 guri.'], ['Shot', 'Bei un shot.'], ['Scapi', 'Scapi. Nu te obișnui.'],
  ['Toți 5', 'Toată masa bea 5 guri.'], ['Dai shot', 'Dai un shot cui vrei tu.'], ['Cap', 'Cap la pahar!'], ['În doi 6', 'Alegi pe cineva și beți câte 6 guri.']
]];

/* ---------- Iei și dai ---------- */
carte('guri', 'Ghinion', 'Ți-am turnat {2}. Bea și nu întreba de ce.');
carte('guri', 'Mână largă', 'Îți dau {3} de împărțit. Le dai cui vrei tu.');
carte('guri', 'Pe degeaba', '{P} bea {2}. N-a făcut nimic, dar așa am eu chef.');
carte('guri capcane', 'Ochit, turnat', 'Prima persoană care ți se uită în ochi bea {3}. Ai voie să provoci.');
carte('guri', 'Cinste', 'Ciocnești cu {p}. Beți câte {2}.');
carte('guri', 'Peste masă', 'Ciocnești cu {p} fără să vă ridicați. Nu ajungeți: beți câte {2}. Cine varsă mai bea {2}.', { poz: 'fata', min: 4 });
carte('guri', 'Schimb cinstit', 'Îi dai {pd} {2}. Primești înapoi {1}.');
carte('guri', 'Delegatul', '{P} hotărăște cine bea {3}. Poți fi chiar tu.');
carte('guri', 'Sandviș', 'Persoana din stânga și cea din dreapta ta beau câte {1}. Tu scapi.', { min: 3 });
carte('guri toti', 'Jumătate de masă', 'Tai masa în două cu mâna, pe unde vrei. {P} alege care parte bea {2}.', { min: 5 });
carte('guri toti', 'Lanțul', 'Bei {1} și alegi cine urmează. Fiecare bea {1} și alege mai departe, fără repetări. Cine rămâne la urmă bea {3}.', { g: 2, min: 4 });
carte('guri', 'În rate', 'Împarți {4} acum. Când îți vine iar rândul, plătești: bei {3}.', { tine: 'tura', lege: 'Cine a luat în rate bea {3} când îi vine iar rândul.' });
carte('guri capcane', 'Scutire', 'Nu bei nimic. Dacă te-ai bucurat deja, cu gura sau cu fața, bei {3}. Masa decide.');
carte('guri capcane', 'Prieten la nevoie', 'Bei {4}. Cine se oferă din proprie inițiativă ia jumătate. N-ai voie să rogi. Nu se oferă nimeni? Acum știi.', { g: 3, niv: 2 });
carte('guri', 'TVA', 'Bei {2}. S-a mărit iar.');
carte('guri', 'Abonament', 'Bei {3}. S-a reînnoit automat.');
carte('guri', 'All inclusive', 'Bei {4}. E inclus în preț.');
carte('guri', 'Bacșiș', 'Împarți {2}. Nu te zgârci.');
carte('guri', 'Zi de salariu', 'Împarți {4}. Până pe 15 nu mai rămâne nimic.');
carte('guri', 'Colet', 'Îi dai {pd} {3}. Fără drept de retur.');
carte('guri', 'Pe din două', 'Bei {2} și dai {2}. Ca la notă, la prima întâlnire.');
carte('guri', 'Comision', 'Dai {3} cui vrei. Comisionul meu: bei și tu {1}.');
carte('guri', 'Bormașina', 'Cine stă în stânga ta bea {2}. A dat găuri sâmbătă la 8.');
carte('guri', 'Pereți subțiri', 'Tu și vecinii tăi de masă, din stânga și din dreapta, beți câte {2}.', { min: 3 });
carte('guri toti', 'Ședință', 'Toată lumea bea {2}. Putea fi un mail.');
carte('guri toti', 'Concediu', 'Toată lumea bea {2}, în afară de tine. Ești în concediu.', { min: 3 });
carte('guri capcane', 'Baftă!', 'Scapi. Cine trage cartea următoare bea dublu tot ce are de băut pe ea. Urează-i baftă, din inimă.', { min: 3 });
carte('guri toti', 'Eroul', 'Alegi: bei tu {M} sau bea toată masa, fără tine, câte {2}. Ai trei secunde. Masa ține minte.', { niv: 1, min: 3 });
carte('guri vot', 'Cel mai treaz', 'Arăți spre cine ți se pare cel mai treaz de la masă. Are restanțe: bea {3}. Cine conduce nu se pune.', { min: 3 });
carte('guri', 'Iei', 'Bei {1}.', { ori: 2 });
carte('guri', 'Iei', 'Bei {2}.', { ori: 2 });
carte('guri', 'Iei', 'Bei {3}.', { g: 2 });
carte('guri', 'Dai', 'Dai {2} cui vrei tu.', { ori: 2 });
carte('guri', 'Dai', 'Dai {3} cui vrei tu.', { g: 2 });
carte('guri', 'Dai', 'Dai {2} la doi oameni. Câte {2} fiecare.', { min: 3 });
carte('guri', 'Dai și iei', 'Dai {3} cuiva, apoi bei și tu {1}.');
carte('guri', 'Pasă', '{P} bea {2}.', { ori: 2 });

/* ---------- Toată masa ---------- */
carte('toti jocuri', 'Telepatie', 'La trei, fiecare arată de la 1 la 5 degete. Cine arată la fel ca tine bea {2}. Nu e nimeni: bei tu {3}.', { min: 3 });
carte('toti', 'Noroc!', 'Toată lumea ciocnește și bea {1}. Cine nu se uită în ochi când ciocnește mai bea {1}.');
carte('toti', 'Rândul meu', 'Fac cinste. Toată lumea bea {2}. Nota vine mâine dimineață.');
carte('toti jocuri', 'Cascada', 'Beți toți deodată, cu înghițituri mici. Te oprești când vrei, apoi se poate opri cine e în stânga ta, și tot așa până la capăt.');
carte('toti', 'În negru', 'Cine poartă ceva negru bea {1}.');
carte('toti', 'Zodii de foc', 'Berbec, Leu și Săgetător beau {2}. Restul se uită superior.');
carte('toti vot', 'Mercur retrograd', 'Masa votează cea mai toxică zodie. Cine e în zodia aia bea {3}. Nu e nimeni: beți toți {1}.', { min: 3 });
carte('toti', 'Baterie slabă', 'Cine are cea mai mică baterie la telefon bea {2}.');
carte('toti capcane', 'În flagrant', 'Cine are acum propriul telefon în mână bea {3}. Ăsta din mijloc e al meu, nu se pune. Nu e nimeni: beți toți {1}.');
carte('toti', 'Restanțe', 'Cine a avut măcar o restanță bea {1}. Cine n-a avut niciuna bea {2}, pentru atitudine.');
carte('toti', 'Întârziații', 'Cine a ajuns ultimul în seara asta bea {3}.');
carte('toti guri', 'Gazda', 'Gazda împarte {4}. Dacă sunteți în oraș, împarte cine a ales locul.');
carte('toti', 'Paharul plin', 'Cine are cel mai mult în pahar bea {2}. Cine are cel mai puțin împarte {2}.');
carte('toti capcane', 'Nu eu!', 'Ultima persoană care strigă „nu eu!” bea {3}. A început deja.', { min: 3 });
carte('toti capcane', 'Podeaua e lavă', 'Ultima persoană care ridică picioarele de pe podea bea {2}.', { min: 3 });
carte('toti capcane', 'Tăcere', 'Liniște totală. Cine vorbește sau râde primul bea {3}.');
carte('toti', 'Șoferul', 'Cine conduce în seara asta împarte {3}. Restul beau {1}. Nu conduce nimeni: beți toți {2}.');
carte('toti', 'Copil unic', 'Cine e singur la părinți împarte {3}, să vadă cum e să împarți. Nu e nimeni: beți toți {1}.');
carte('toti shot', 'Într-un picior', 'Toată masa stă într-un picior, cu paharul în mână. Cine pune primul piciorul jos sau varsă: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti timp', 'Brațul de fier', 'Toată masa ține paharul cu brațul întins, 45 de secunde. Cine îl coboară bea {3}. Rezistă toată lumea: bei tu {3}.', { g: 3, niv: 2, min: 3, sec: 45 });
carte('toti', 'Poza de grup', 'Faceți un selfie de grup cât mai urât. Masa votează cine a ieșit cel mai bine: bea {2}.');
carte('toti capcane shot', 'Un singur cuvânt', 'Fiecare scrie pe telefon un cuvânt despre tine, apoi arătați deodată. Se repetă vreunul: bei un shot. Dacă nu: dai un shot.', { g: 3, niv: 1, min: 4 });
carte('toti shot', 'Autostrada', 'La trei, fiecare arată pe degete peste câți ani ajunge autostrada la Suceava. Cine arată cei mai puțini: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti shot', 'Plicul', 'Fiecare scrie pe telefon cât ar pune în plic la nunta ta, apoi arătați deodată. Cine pune cel mai puțin: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti timp shot', 'Voluntarul', 'Caut un voluntar pentru cap la pahar. Se oferă cineva în 10 secunde: restul scapă. Nu se oferă nimeni: toată masa bea {4}.', { g: 3, niv: 2, sec: 10, singur: true });
carte('toti adevar', 'Timp de ecran', 'Arătați fiecare timpul de ecran de azi, de pe telefonul vostru. Cine are cel mai mult bea {3}. Cine nu vrea să arate bea {4}.', { min: 3 });
carte('toti', 'Fumătorii', 'Fumătorii beau 3 guri. Cine fumează chiar acum, când a ieșit cartea, bea maximul: {M}. Vape-ul se pune.', { panaLa: 1 });
carte('toti shot', 'Fumătorii', 'Fumătorii beau 3 guri. Cine fumează chiar acum, când a ieșit cartea: cap la pahar. Vape-ul se pune.', { niv: 2 });
carte('toti guri', 'Șogori', 'Ești șogor cu cineva de la masă? Beți amândoi maximul nivelului: {M}.');

/* ---------- N-am niciodată ---------- */
carte('niciodata toti', 'Trei degete', 'Trei degete sus. Pe rând, fiecare zice un „n-am niciodată”. Cine a făcut-o lasă un deget jos. Cine rămâne primul fără degete bea {4}.', { g: 3, min: 3 });
carte('niciodata adevar toti', 'Numai eu', 'Zici ceva ce crezi că ai făcut numai tu de la masă. Dacă a mai făcut cineva, bei {3}. Dacă nu, beau toți ceilalți câte {2}.', { g: 2, min: 3 });
carte('niciodata adevar', 'Cu dedicație', 'Zici un „n-am niciodată” făcut special pentru {p}. Dacă știai bine și a făcut-o, bea {3}. Dacă nu, bei tu {3}.', { g: 2 });
serie('niciodata', 'N-am niciodată', NICIODATA, [
  'N-am adormit niciodată în club.',
  'N-am trimis niciodată un screenshot fix persoanei din el.',
  'N-am mințit niciodată că sunt pe drum când eram încă în pat.',
  'N-am plâns niciodată în baie la o petrecere.',
  'N-am uitat niciodată numele cuiva cu care vorbeam.',
  'N-am mimat niciodată versurile unei piese pe care ziceam că o știu.',
  'N-am căzut niciodată pe ringul de dans.',
  'N-am stat niciodată într-un call din pat, cu camera oprită.',
  'N-am salutat niciodată pe cineva care, de fapt, saluta pe altcineva.',
  'N-am pus niciodată un story ca să-l vadă o singură persoană.',
  'N-am dat niciodată like din greșeală la o poză de acum trei ani.',
  'N-am zis niciodată „abia acum am văzut” la un mesaj citit de două zile.',
  'N-am scos niciodată un ex din block doar ca să văd ce mai face.',
  'N-am plătit niciodată un an de sală ca să merg de trei ori.',
  'N-am lipsit niciodată de la muncă sau de la cursuri din cauza mahmurelii.',
  'N-am îngropat niciodată o vacanță de grup cu „vedem, vă zic eu”.',
  'N-am dat niciodată ghosting cuiva și apoi like la story.',
  'N-am adormit niciodată înainte să ajungă mâncarea comandată noaptea.',
  'N-am ajuns niciodată acasă dimineața după ce am ieșit „la o bere”.',
  'N-am răspuns niciodată „haha” la un vocal pe care nu l-am ascultat.',
  'N-am evitat niciodată aplicația băncii după un weekend.',
  'N-am purtat niciodată o haină cu eticheta ascunsă, ca s-o dau înapoi.',
  'N-am întrebat niciodată ChatGPT ce să-i răspund cuiva.'
]);
serie('niciodata picant', 'N-am niciodată', NICIODATA, [
  'N-am ieșit niciodată cu cineva doar pentru mâncare.',
  'N-am sărutat niciodată pe cineva de la masa asta.',
  'N-am scris niciodată cuiva „dormi?” după miezul nopții.',
  'N-am sărutat niciodată pe cineva fără să-i știu numele.',
  'N-am avut niciodată crush pe cineva care era deja într-o relație.',
  'N-am dat niciodată ghosting cuiva care nu merita.',
  'N-am plecat niciodată dimineața pe furiș, înainte să se trezească cineva.'
]);

/* ---------- Cine e cel mai ---------- */
carte('vot', 'Arată cu degetul', 'La trei, arătați spre cine e cel mai probabil să-și dea demisia și să crească găini. Cele mai multe degete beau {2}. Egalitate: beau toți cei aleși.', { min: 3 });
carte('vot', 'Arată cu degetul', 'La trei, arătați spre cine e cel mai probabil să-i povestească viața șoferului de Bolt. Cele mai multe degete beau {2}. Egalitate: beau toți cei aleși.', { min: 3 });
carte('vot picant', 'Arată cu degetul', 'La trei, arătați spre cine e cel mai probabil să-i scrie lui ex în seara asta. Cele mai multe degete beau {2}. Egalitate: beau toți cei aleși.', { min: 3 });
carte('vot picant', 'Cupidon', 'La trei, fiecare arată cu cine de la masă te-ar cupla. Tu și persoana cu cele mai multe degete beți câte {2}.', { min: 4 });
carte('vot adevar', 'Pâra', 'Pe rând, fiecare își pârăște vecinul din stânga: o faptă adevărată, într-o frază. Tu o alegi pe cea mai gravă. Cine a făcut-o bea {4}.', { g: 3, min: 4 });
carte('vot toti', 'Mascații', 'Te-au săltat mascații. Pe rând, fiecare zice pentru ce. Alegi varianta cea mai credibilă: cine a zis-o împarte {3}, tu bei {1}.', { g: 2, min: 4 });
carte('vot toti', 'Clasamentul', 'Faci clasamentul mesei: cine ar rezista cel mai mult în pușcărie. Primul loc împarte {3}, ultimul bea {3}. Fără contestații.', { g: 2, min: 4 });
carte('vot adevar shot', 'Duel de rușine', 'Tu și {p} povestiți fiecare cea mai mare prostie făcută la beție. Masa votează. Cine are povestea mai slabă: cap la pahar.', { g: 3, niv: 2, min: 3 });
serie('vot', 'Arată cu degetul', ARATA, [
  'plângă până dimineață',
  'adoarmă pe canapea în seara asta',
  'mănânce shaorma la 4 dimineața',
  'cheltuie tot salariul în prima zi',
  'se înscrie la Insula Iubirii',
  'râdă la o înmormântare',
  'plece azi acasă fără telefon sau chei',
  'stea doi ani într-un situationship',
  'răspundă la mesaje peste trei săptămâni',
  'vină la tine o noapte și să stea o lună',
  'ajungă să vândă cursuri pe internet',
  'propună un after la 5 dimineața',
  'ia amendă de curățenie la Bolt',
  'pună azi un story pe care-l șterge mâine',
  'se împace cu același ex a cincea oară',
  'aducă vorba de sală în cinci minute',
  'piardă avionul din cauza mahmurelii',
  'fie motivul pentru care ne dau afară',
  'divorțeze înaintea tuturor',
  'pună banii de chirie în crypto',
  'zică „ultimul și plec” și să nu plece'
]);
serie('vot', 'Asta sau aia', TABERE, [
  'Vama Veche sau Mamaia?',
  'Mici sau shaorma?',
  'La 4 dimineața: KFC sau Mec?',
  'Bere sau vin?',
  'Ce e mai rău: vocal de 5 minute sau apel din senin?',
  'Shaorma: cu de toate sau fără ceapă?',
  'After până dimineața sau în pat la 2?',
  'Gratis la părinți sau chirie cu trei colegi?',
  'Nuntă cu 300 de invitați sau avans la apartament?',
  'Cine preferi să-ți citească toate mesajele: mama sau șeful?',
  'Untold sau Electric Castle?',
  'București sau Cluj?',
  'Prima întâlnire: nota pe din două sau plătește cine a invitat?',
  'După despărțire: rămâneți prieteni sau block?',
  'Un an fără alcool sau un an fără social media?',
  'Când pleci de la petrecere: dispari sau pupi pe toată lumea?',
  'Duș seara sau dimineața?'
]);
serie('vot picant', 'Arată cu degetul', ARATA, [
  'zică „te iubesc” după o săptămână',
  'se combine cu cineva la nunta altcuiva',
  'aibă crush pe cineva de la masa asta',
  'dea swipe chiar acum, sub masă'
]);

/* ---------- Adevăruri ---------- */
carte('adevar', 'Te-am citit', '{P} ghicește ceva jenant făcut de tine luna asta. Nimerește: bei {3}. Nu: bea {3} cine a ghicit.');
carte('adevar shot', 'Întrebarea mesei', 'Masa se sfătuiește în șoaptă și îți pune o singură întrebare, cât mai incomodă. Răspunzi sau cap la pahar.', { g: 3, niv: 2 });
carte('adevar', 'Interogatoriul', '{P} îți pune orice întrebare. Răspunzi pe loc, fără „depinde”, sau bei {3}.', { g: 3 });
carte('adevar capcane', 'Paranoia', '{P} îți șoptește o întrebare despre cineva de la masă. Tu zici tare doar numele. Cine vrea să afle întrebarea bea {3}.', { min: 3 });
carte('adevar picant', 'Pe bune', 'Cu ce mesaj ai intrat ultima oară în vorbă cu cineva care îți plăcea? Cuvânt cu cuvânt, sau bei {3}.');
carte('adevar picant', 'Red flag', 'Zici cel mai mare red flag al tău. Dacă masa știe unul mai grav, ți-l spune și bei {2}.');
carte('adevar shot', 'Da sau nu', 'Masa îți pune cinci întrebări la rând. Răspunzi pe loc, doar cu da sau nu. Eziți o dată: bei un shot. Le duci: dai un shot.', { g: 3, niv: 1 });
carte('adevar timp shot', 'Procesul', '{P} te acuză de ceva ce chiar ai făcut. Ai un minut să te aperi. Masa te condamnă: cap la pahar. Te iartă: {p} bea {4}.', { g: 3, niv: 2, min: 3, sec: 60 });
carte('adevar picant', 'Pe bune', 'E un singur pat liber la cabană. Cu cine de la masă îl împarți? Răspunzi sau bei {3}.', { min: 3 });
carte('adevar vot capcane', 'Vot pe întuneric', '{P} întreabă ceva cu da sau nu. Închideți ochii, la „da” ridicați mâna. {P} zice doar câți au fost. Ghicești unul: bea {3}. Nu: bei tu.', { g: 3, min: 4 });
carte('adevar jocuri', 'Răspuns fără întrebare', 'Zici un răspuns adevărat despre tine, gen „de două ori, în Vama”, dar nu și întrebarea. O ghicesc din trei: bei {3}. Nu: împarți {3}.', { min: 3 });
carte('adevar capcane shot', 'Secret de vânzare', 'Îi șoptești {pd} un secret de-al tău. {P} alege: îl ține și bea {4} sau îl spune tare. Nu vrei să riști: bei tu un shot.', { g: 3, niv: 1, min: 3 });
carte('adevar jocuri toti', 'Pe numere', 'Întrebi ceva despre tine cu „câte” sau „de câte ori”. Fiecare zice un număr. Cine e cel mai departe de adevăr bea {3}.', { min: 3 });
serie('adevar', 'Adevărul', INTREBARE, [
  'Ce minciună ai în CV sau ai spus la un interviu?',
  'Pe ce ai dat bani la beție și te doare și acum?',
  'Ce obicei scârbos ai când nu te vede nimeni?',
  'Ce crezi că zic ceilalți despre tine când pleci de la masă?',
  'Ce n-ai recunoscut niciodată față de părinți?',
  'Ce ai crezut despre {p} când v-ați cunoscut și n-ai spus niciodată?',
  'Ce te enervează cel mai tare la {p}?',
  'Care e ultima minciună pe care ai spus-o cuiva de la masa asta?',
  'Ce ai ascunde prima dată dacă ar intra acum toată masa la tine în cameră?',
  'Ce cadou primit ai aruncat sau ai dat mai departe și de la cine era?',
  'Ce faci mult mai prost decât lași să se creadă?',
  'Cu cine de la masă n-ai pleca în vacanță două săptămâni?',
  'Ce ai stricat la cineva în casă și ai plecat fără să zici nimic?',
  'Cât câștigi pe lună, la leu?',
  'Cine de la masă îți datorează bani și cât?',
  'Care e cea mai mare sumă pierdută de tine la pariuri, păcănele sau crypto?',
  'Cui de la masă nu i-ai împrumuta 1.000 de lei?',
  'Ce îți mai plătesc părinții și acum?',
  'Ce boală ai inventat ultima oară ca să nu mergi la muncă și ce făceai de fapt?',
  'Câte ore lucrezi, pe bune, dintr-o zi de opt ore?',
  'Despre cine de la masă ai bârfit ultima oară și ce ai zis?',
  'Al cui secret, dintre cei de aici, l-ai spus mai departe? Zici doar numele.',
  'Cui de la masă îi datorezi niște scuze și pentru ce?',
  'Pe cine de la masă ai pus pe silențios, pe WhatsApp sau pe Instagram?',
  'Există un grup de WhatsApp cu oameni de aici din care lipsește cineva de la masă? Cine?',
  'Ce ai scris sau ai postat la beție și ai șters dimineața?',
  'Cu ce te-ai lăudat în seara asta și nu e chiar așa?',
  'Ce scuză aveai pregătită ca să nu vii în seara asta?'
]);
serie('adevar picant', 'Adevărul', INTREBARE, [
  'Care a fost cea mai penibilă întâlnire a ta?',
  'Cărui ex i-ai răspunde pe loc dacă ți-ar scrie în seara asta?',
  'Care e motivul adevărat al ultimei tale despărțiri, nu varianta oficială?',
  'Ce ex al cuiva de la masă n-ai suportat niciodată?',
  'Cu cine de la masă ai ieși la o întâlnire dacă n-ar afla nimeni?',
  'Cui i-ai pus alt nume în telefon, ca să nu se prindă nimeni?'
]);
serie('adevar picant', 'Pe bune', INTREBARE, [
  'Cine de la masă crezi că e dezastru la primul date?',
  'Ce red flag uriaș ai ignorat doar fiindcă arăta bine?',
  'Care e cel mai riscant loc în care te-ai combinat cu cineva?',
  'Ce chestie mică ți-a tăiat tot cheful de cineva?',
  'Pe cine ai stalkuit ultima oară și cât de jos ai ajuns pe profil?',
  'Ce mesaj trimis la beție te-a făcut a doua zi să vrei să te muți din țară?',
  'Cui i-ai dat ultimul reply la story cu intenții?',
  'Ce minciună zici la primul date ca să dai bine?'
]);

/* ---------- Provocări ---------- */
carte('curaj', 'Avocatul', '{P} e în proces pentru ultima prostie făcută. Îi iei apărarea. Masa votează: pierzi, beți câte {3}; câștigi, împarți {3}.', { min: 3, sec: 30 });
carte('curaj shot', 'Capacul în pahar', 'Arunci un capac de bere într-un pahar gol, de la un metru, departe de mine. Ai trei încercări. Nimerești: dai un shot. Ratezi: îl bei.', { g: 3, niv: 1 });
carte('curaj shot', 'Mesajul', '{P} îți scrie un mesaj, iar tu îl trimiți unui prieten, fără explicații. Refuzi: bei un shot.', { g: 3, niv: 1 });
carte('curaj shot', 'Pe gustate', 'Închizi ochii și guști ce îți dă {p} de pe masă. Ghicești: dai un shot. Nu ghicești: îl bei.', { g: 3, niv: 1 });
carte('curaj timp', 'Roast', 'Ai un minut să-i faci roast {pd}, fără corp, familie sau bani. Râde masa: împarți {3}. Liniște: le bei.', { g: 3, niv: 1, sec: 60 });
carte('curaj', 'Freestyle', 'Masa bate ritmul, tu scoți pe loc patru versuri cu rimă despre {p}. Iese: împarți {3}. Te blochezi: le bei.', { g: 3, niv: 1 });
carte('curaj shot', 'Imnul manelei', 'Cânți un refren de manea ca pe imnul național: în picioare, cu mâna pe inimă. Nu vrei? Cap la pahar.', { g: 3, niv: 2 });
carte('curaj shot', 'Șase shaorme', 'Zici repede, de trei ori: „Șase shaorme și șapte sosuri, seara, sus în Suceava”. Te încurci: cap la pahar. Îți iese: împarți {4}.', { g: 3, niv: 2 });
carte('curaj timp shot', 'Plank', 'Stai în plank un minut. Ceilalți te fac să râzi, fără să te atingă. Cazi: cap la pahar. Reziști: {p} bea {3}.', { g: 3, niv: 2, sec: 60 });
carte('curaj shot', 'Votul mesei', 'Fiecare propune o provocare pentru tine, iar masa o votează pe cea mai rea. O faci sau cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('curaj timp', 'Accentul', 'Vorbești un minut cu accent de Suceava. Ești din zonă? Atunci cu accent de București. Te scapi: bei {3}. Îți iese: împarți {3}.', { g: 3, niv: 2, sec: 60 });
carte('curaj', 'Toastul', 'Ții un toast de nuntă pentru {p}, cu o poveste penibilă și adevărată. Altfel bei {3}.');
carte('curaj', 'Imitația', 'Imiți pe cineva de la masă. Dacă ghicesc ceilalți, bea persoana imitată {2}. Dacă nu, bei tu.', { min: 3 });
carte('curaj', 'La mulți ani!', 'Suni pe cineva din agendă și îi cânți „La mulți ani” până la capăt, deși nu e ziua nimănui. Altfel bei {3}.', { g: 3 });
carte('curaj timp', 'Anunț pe OLX', 'Faci anunț de OLX pentru {p}: stare, un defect ascuns, preț negociabil. Râde masa: {p} bea {2}. Nu râde: bei tu {2}.', { sec: 30 });
carte('curaj timp', 'Fără muzică', 'Dansezi 20 de secunde ca la 4 dimineața în club, dar fără muzică. Masa te privește în tăcere. Altfel bei {3}.', { g: 3, sec: 20 });
carte('curaj', 'Ruleta din galerie', '{P} zice un număr de la 1 la 30. Te uiți la poza cu numărul ăla din galeria ta, apoi o arăți sau bei {3}.');
carte('curaj', 'True crime', 'Povestești ce ai făcut azi ca într-un podcast true crime. Dacă nu râde nimeni, bei {2}.');
carte('curaj timp', 'Dublajul', 'Alegi doi oameni. Ei se ceartă fără sunet, tu le faci vocile 30 de secunde. Te blochezi: bei {3}.', { g: 3, min: 3, sec: 30 });
carte('curaj', 'Două rele', '{P} inventează două provocări, una mai rea ca alta. Alegi una și o faci sau bei {3}.', { g: 3 });
carte('curaj picant', 'Agață sticla', 'Agăți o sticlă de pe masă, exact cum ai face-o în club. Masa votează: dacă nu merge, bei {2}.', { g: 3 });
carte('curaj', 'Ultimele căutări', 'Citești cu voce tare ultimele trei căutări de pe Google, fără să sari vreuna. Altfel bei {3}.');
carte('curaj', 'Vocalul', 'Trimiți unui prieten un vocal în care plângi că s-a terminat cașcavalul. Fără explicații până mâine. Altfel bei {3}.', { g: 3 });
carte('curaj', 'Ultimele emoji-uri', 'Arăți ultimele trei emoji-uri folosite și zici la ce ți-au trebuit, fără nume. Altfel bei {2}.');
carte('curaj', 'Mâine o să', 'Scrii în telefon „Mâine o să” și apeși de zece ori pe cuvântul propus din mijloc. Citești tare ce a ieșit sau bei {3}.');
carte('curaj guri', 'Alarmele', 'Arăți lista de alarme din telefon. Ai mai mult de trei pentru aceeași dimineață: bei {3}. Altfel împarți {2}.');
carte('curaj', 'Arheologie', 'Arăți cea mai veche poză cu tine de pe Instagram sau Facebook. Altfel bei {3}.');
carte('curaj', 'Poza de profil', '{P} îți face acum o poză din cel mai prost unghi. O pui la profil pe WhatsApp până mâine sau bei {4}.', { g: 3, niv: 1 });
carte('curaj jocuri', 'Cu de toate', 'Îi reciți {pd} o comandă de shaorma ca pe o declarație de dragoste, ochi în ochi. Cine râde primul bea {3}.');
carte('curaj', 'Anunț în gară', 'Anunți, ca în gară, trenul cu {p}: de unde vine, cât întârzie și de ce. Te blochezi sau râzi: bei {3}.');
carte('curaj timp', 'Cod de reducere', '{P} alege un obiect de pe masă. Îi faci reclamă 30 de secunde, ca un influencer. Te blochezi sau râzi: bei {3}.', { sec: 30 });
carte('curaj timp', 'Bodyguardul', '{P} e bodyguard la club. Ai 30 de secunde să te lase înăuntru. Nu intri: bei {3}.', { sec: 30 });
carte('curaj timp', 'Despărțirea', 'Ai 30 de secunde să te desparți de paharul tău, ca dintr-o relație. Masa nu te crede: vă împăcați și bei {3}.', { sec: 30 });
carte('curaj jocuri', 'Tu-dum', 'Faci din gură sunetul a trei aplicații. Cine recunoaște una împarte {1}. Rămâne vreuna neghicită: bei {3}.', { g: 3 });
carte('curaj', 'Delegația', 'Explici în engleză, ca un politician român la Bruxelles, ce ai mâncat azi. Te bufnește râsul: bei {3}.');
carte('curaj shot', 'Cine răspunde', 'Suni pe cineva care crezi că îți răspunde la orice oră. Răspunde: dai un shot. Nu răspunde: îl bei tu, în cinstea prieteniei.', { g: 3, niv: 1 });
carte('curaj shot', 'Fără mâini', 'Bei un shot fără să atingi păhărelul cu mâinile. Îți iese curat: dai și tu un shot. Verși: mai bei {2}.', { g: 3, niv: 1 });
carte('curaj noroc', 'Ce șanse sunt?', 'Îi dai {pd} o provocare. La trei, strigați amândoi un număr de la 1 la 3. Același număr: o face sau bea {4}. Diferit: bei tu {2}.');
carte('curaj jocuri', 'Cât ceri?', '{P} îți dă o provocare. Zici pentru câte guri o faci, cel mult {M}. Se oferă cineva să le bea: o faci. Nu se oferă nimeni: bei tu {2}.', { g: 3, niv: 1, min: 3 });
carte('curaj capcane', 'Alibiul', 'Scrii unui prieten: „Zi că am dormit la tine”. Răspunde „ok”, fără întrebări: împarți {M}. Întreabă ceva sau tace o tură: bei {3}.', { g: 3, niv: 1 });
carte('curaj reguli shot', 'Facem schimb', 'Schimbi cu {p} ceva de pe voi: șapcă, ceas, brățară, hanorac. Le purtați tot jocul. Cine refuză sau le dă jos primul bea un shot.', { g: 3, niv: 1, tine: 'joc', lege: 'Doi oameni au făcut schimb de haine sau accesorii. Cine le dă jos primul bea un shot.' });

/* ---------- Jocuri de masă ---------- */
carte('jocuri', 'Piatră, hârtie, foarfecă', 'Joci cu {p}, două din trei. Cine pierde bea {2}.');
carte('jocuri capcane', 'Trădare', 'La trei, tu și {p} strigați „pace” sau „trădare”. Un trădător: bea {3} cine a zis pace. Doi: beți câte {3}. Zero: scăpați.');
carte('jocuri', 'Rima', 'Spui un cuvânt. Pe rând, spre stânga, fiecare zice o rimă. Cine se blochează bea {2}.');
carte('jocuri', 'Lista de la after', 'Începi: „Am fost la after și am luat o bere.” Fiecare repetă tot și mai adaugă ceva. Cine greșește bea {2}.');
carte('jocuri timp curaj', 'Fără cuvinte', 'Mimezi cea mai penibilă fază a ta la beție. {P} are 30 de secunde s-o ghicească. Nu iese: beți câte {2}.', { g: 3, sec: 30 });
carte('jocuri shot', 'Trei din trei', '{P} îți pune trei întrebări despre viața sa. Le știi pe toate: dai un shot. Greșești una: îl bei tu.', { g: 3, niv: 1 });
carte('jocuri adevar shot', 'Pokerul minciunii', 'Povestești ceva despre tine. {P} zice dacă e adevăr sau minciună. Nimerește: bei un shot. Greșește: îl bea în locul tău.', { g: 3, niv: 1 });
carte('jocuri shot', 'Skandenberg', 'Skandenberg cu {p}, departe de mine. Cine pierde bea un shot. Poți trimite pe altcineva în locul tău, dar dacă pierde, beți amândoi.', { g: 3, niv: 1 });
carte('jocuri shot', 'Cine clipește', 'Tu și {p} vă uitați în ochi fără să clipiți. Cine clipește primul bea un shot.', { g: 3, niv: 1 });
carte('jocuri timp shot', 'Licitația', 'Masa dă o temă. Tu și {p} licitați câte exemple ziceți în 30 de secunde. Cine oferă mai mult joacă. Iese: dă un shot. Nu iese: îl bea.', { g: 3, niv: 1, sec: 30 });
carte('jocuri shot toti', 'Paharul din mijloc', 'Fiecare toarnă puțin din paharul propriu într-unul gol. Piatră, hârtie, foarfecă cu {p}: cine pierde îl bea sau ia un shot.', { g: 3, niv: 1, min: 3 });
carte('jocuri', 'Versul următor', '{P} cântă un vers dintr-o piesă știută de toată masa și se oprește brusc. Cânți versul următor sau bei {3}.', { g: 3, niv: 1 });
carte('jocuri', 'Șapte bum', 'Numărați pe rând. La numerele cu 7 și la multiplii de 7 ziceți „bum” și schimbați sensul. Cine greșește bea {3}.', { g: 3, niv: 1 });
carte('jocuri shot', 'Skandenberg de Suceava', 'Skandenberg cu {p}, departe de mine: mâna slabă trage, cealaltă ține paharul. Cine pierde sau varsă: cap la pahar.', { g: 3, niv: 2 });
carte('jocuri shot', 'Pariul', 'Pariezi cu {p} pe ceva ce aflați pe loc: un scor, un răspuns de pe Google, o aruncare la coș. Cine pierde: cap la pahar.', { g: 3, niv: 2 });
carte('jocuri', 'Memoria', 'Spui, în ordine, ultimele trei cărți jucate, fără asta. Masa verifică. Greșești: bei {3}. Le știi: împarți {3}.', { g: 3, niv: 2 });
carte('jocuri toti', 'Degetul pe pahar', 'Toți țin un deget pe același pahar. La trei, fiecare îl ia sau îl lasă, iar tu strigi câte rămân. Ghicești: împarți {3}. Nu: le bei.', { min: 3 });
carte('jocuri toti', 'Douăzeci și unu', 'Numărați pe rând până la 21. Fiecare zice unul, două sau trei numere. Cine ajunge la 21 bea {3}.', { min: 3 });
carte('jocuri curaj', 'Voce de știri', 'Tu și {p} citiți pe rând mesaje din telefonul propriu, cu voce de știri. Cine râde primul bea {3}.', { g: 3 });
carte('jocuri toti', 'Numărătoarea', 'Numărați de la 1 la câți sunteți, fiecare când vrea. Doi vorbesc odată: beau câte {2} și gata. Altfel, bea {2} cine zice ultimul număr.', { min: 4 });
carte('jocuri toti', 'Contact vizual', 'Toți cu capul în jos. La trei, fiecare se uită fix la cineva. Dacă vi se întâlnesc privirile, beți amândoi {2}.', { g: 1, min: 4 });
carte('jocuri capcane', 'Interviu rapid', 'Îi pui {pd} întrebări rapide 30 de secunde. Îi scapă „da” sau „nu”: bea {3}. Rezistă: le bei tu.', { sec: 30 });
carte('jocuri', 'Cap, umeri, brichetă', 'O brichetă între tine și {p}, departe de mine. Se strigă „cap”, „umeri”, voi le atingeți. La „brichetă”, cine n-o prinde bea {3}.', { min: 3 });
carte('jocuri toti', 'Galeria', 'Piatră, hârtie, foarfecă, doi câte doi, până la finală. Cine pierde trece în galeria adversă. Cine pierde finala bea {3}, cu galerie cu tot.', { g: 3, min: 4 });
carte('jocuri shot', 'Același gând', 'Masa zice o categorie, iar tu și {p} strigați la trei câte un exemplu. Trei încercări. Vă iese: dați câte un shot. Nu: le beți voi.', { g: 3, niv: 1, min: 3 });
carte('jocuri vot', 'Suspectul', 'Închizi ochii, iar masa alege pe cineva prin semne. Pui trei întrebări cu da sau nu. Ghicești cine e: bea {3}. Nu ghicești: bei tu {3}.', { min: 4 });
carte('jocuri curaj', 'Meme pe sec', 'Descrii un meme cunoscut cât mai sec, ca la tribunal. Prima persoană care îl recunoaște împarte {2}. Nu-l recunoaște nimeni: bei {3}.', { min: 3 });

/* ---------- Bombă și cronometru ---------- */
carte('timp', 'Berile', 'Numește 7 mărci de bere, fără să te uiți pe masă. Nu reușești la timp, bei {3}.', { g: 2, sec: 10, singur: true });
carte('timp', 'Filme românești', 'Numește 5 filme românești făcute după 2010. Nu reușești la timp, bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'Rap și trap', 'Numește 7 rapperi sau trapperi români. Nu reușești la timp, bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp curaj', 'Față de piatră', 'Stai serios 30 de secunde, iar ceilalți încearcă să te facă să râzi, fără atins. Râzi: bei {3}. Reziști: le împarți.', { sec: 30 });
carte('timp curaj', 'Fără ăăă', 'Masa îți dă un subiect stupid. Vorbești despre el 30 de secunde, fără „ăăă” și fără pauze, altfel bei {3}.', { sec: 30 });
carte('timp', 'Playlist de manele', 'Numește 4 manele după titlu. Nu reușești la timp, bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'La mulți ani', 'Numește 3 oameni de la masă și ziua lor de naștere. Nu reușești la timp, bei {3}.', { g: 2, min: 4, sec: 15, singur: true });
carte('timp picant', 'Foștii', 'Numește 3 foști sau foste de-ale celor de la masă. Nu reușești la timp, bei {3}.', { g: 2, niv: 1, min: 4, sec: 12, singur: true });
carte('timp', 'Aplicațiile tale', 'Numește 10 aplicații din telefonul tău, fără să te uiți. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Piese de Inna', 'Numește 4 piese de Inna. Nu reușești la timp, bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'Abandonate', 'Numește 5 seriale pe care le-ai început și nu le-ai terminat. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Sinonime', 'Numește 7 feluri de a zice că cineva e beat. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Leacuri', 'Numește 6 leacuri pentru mahmureală. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Patru complimente', 'Fă-i {pd} 4 complimente, dar niciunul despre cum arată. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp picant', 'În pat', 'Numește 4 lucruri pe care nu vrei să le auzi în pat. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp adevar', 'Ultimele mesaje', 'Numește ultimii 4 oameni cărora le-ai scris. Verificăm în telefon. Nu reușești la timp, bei {3}.', { g: 2, sec: 10, singur: true });
carte('timp', 'Shaorma cu de toate', 'Numește 9 lucruri care intră într-o shaorma. Nu reușești la timp, bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp toti capcane', 'Alarma', 'Vorbiți normal, despre orice. Sun când am eu chef. Cine vorbește în clipa aia bea {3}. Tăceați toți? Beți toți câte {2}.', { g: 2, min: 3, joc: 'alarma' });
carte('timp capcane', 'Fără ceas', 'Închizi ochii și pornește cronometrul. Zici „stop” în ultimele cinci secunde: împarți {4}. Altfel, bei {3}. Masa are voie să te mintă.', { g: 2, sec: 30 });
carte('timp jocuri guri', 'Troc', 'Ai {4} de băut și 30 de secunde să găsești pe cineva care le ia de bunăvoie, în schimbul a orice. Nu găsești: le bei tu.', { g: 2, min: 3, sec: 30 });
serie('timp', null, BOMBA, [
  'Ce mănânci după club',
  'Ce cari la festival',
  'Cuvinte care apar în manele',
  'Ce zice mama la telefon',
  'Cocktailuri și băuturi',
  'Ce vezi la orice nuntă',
  'Scuze ca să nu ieși din casă',
  'Desene din copilărie',
  'Ce găsești la un burlac acasă',
  'Ce zice un corporatist',
  'Ce găsești la un after',
  'Ce zice orice om beat',
  'Minciuni din anunțuri de chirie',
  'Ce auzi la sală',
  'Ce nu-i spui mamei',
  'Tatuaje pe care le are toată lumea',
  'Oameni de la orice petrecere',
  'Piese la care urlă tot clubul',
  'Locuri proaste pentru un date',
  'Influenceri români',
  'Ce purtai în liceu și regreți',
  'Pe ce ți se duc banii'
]);
serie('timp shot', null, BOMBA_SHOT, [
  'Motive să dai block',
  'Seriale de pe Netflix',
  'Cuvinte care încep cu „str”',
  'Lucruri pe care nu le știe mama'
]);
serie('timp shot', null, BOMBA_CAP, [
  'Motive să pleci din Suceava',
  'Alte cuvinte pentru „beat”'
]);
serie('timp picant', null, BOMBA, [
  'Red flags la un date',
  'Alinturi de cuplu',
  'Ce scrie pe Tinder',
  'Mesaje de la 3 dimineața',
  'Motive de ceartă în cuplu'
]);

/* ---------- Noroc chior ---------- */
carte('noroc guri', 'Sticla', 'Învârt sticla. Spre cine arată bea {3}.', { g: 2, joc: 'sticla', final: 'Spre cine arată sticla bea {3}.' });
carte('noroc guri', 'Sticla darnică', 'Învârt sticla. Spre cine arată împarte {4}.', { g: 2, joc: 'sticla', final: 'Spre cine arată sticla împarte {4}.' });
carte('noroc adevar', 'Sticla curioasă', 'Învârt sticla. Spre cine arată îți răspunde sincer la o întrebare sau bea {3}.', { g: 2, joc: 'sticla', final: 'Spre cine arată sticla îți răspunde la o întrebare sau bea {3}.' });
carte('noroc toti', 'Sticla salvatoare', 'Învârt sticla. Toată masa bea {2}, în afară de persoana spre care arată.', { g: 2, min: 3, joc: 'sticla', final: 'Toată masa bea {2}, în afară de persoana spre care arată sticla.' });
carte('noroc shot', 'Dai sau iei', 'Arunc moneda. Dacă ies eu, dai un shot cui vrei tu. Dacă iese paharul, îl bei tu.', { niv: 1, joc: 'moneda', fete: [['DAI!', 'Dai un shot cui vrei tu.'], ['IEI!', 'Shotul e al tău. Noroc!']] });
carte('noroc shot toti', 'Voi sau eu', 'Arunc moneda. Dacă ies eu, toată masa bea un shot, iar tu scapi. Dacă iese paharul, îl bei doar tu.', { niv: 1, min: 3, joc: 'moneda', fete: [['SCAPI!', 'Toată masa bea un shot, în afară de tine.'], ['IEI!', 'Shotul e doar al tău. Noroc!']] });
carte('noroc guri', 'Zarul', 'Arunc zarul. Bei câte guri arată. Dacă iese 1, scapi și împarți 6 guri.', { niv: 1, joc: 'zar' });
carte('noroc guri', 'Zarul altuia', 'Arunc zarul pentru {p}. Atâtea guri bea. Dacă iese 1, le bei tu pe toate 6.', { niv: 1, joc: 'zar', altul: true });
carte('noroc shot', 'Roata Paharnicului', 'Învârt roata pentru tine. Ce iese, aia faci. Fără negocieri.', { niv: 1, joc: 'roata' });
carte('noroc guri', 'Tot sau nimic', 'Arunc moneda. Dacă ies eu, împarți {4} cum vrei. Dacă iese paharul, le bei pe toate, în ritmul tău.', { niv: 1, joc: 'moneda', fete: [['DAI!', 'Împarți {4} cum vrei tu.'], ['IEI!', 'Bei {4}, în ritmul tău.']] });
carte('noroc shot', 'Sticla cu shot', 'Învârt sticla. Spre cine arată bea un shot.', { niv: 1, joc: 'sticla', final: 'Spre cine arată sticla bea un shot.' });
carte('noroc shot', 'Sticla de Suceava', 'Învârt sticla. Spre cine arată: cap la pahar.', { niv: 2, joc: 'sticla', final: 'Spre cine arată sticla: cap la pahar.' });
carte('noroc picant', 'Sticla picantă', 'Învârt sticla. Spre cine arată te agață cu o singură replică. Masa zice dacă a mers: bei tu {2}. Dacă nu, bea celălalt om.', { g: 2, joc: 'sticla', final: 'Persoana arătată te agață cu o singură replică. A mers: bei tu {2}. N-a mers: bea ea {2}.' });
carte('noroc capcane shot', 'Ruleta cu apă', '{P} amestecă trei păhărele: două cu apă, unul cu vodcă. Bei unul cu față de poker. Masa nu ghicește ce a fost: dai un shot.', { niv: 1 });
carte('noroc shot', 'Bei sau riști', 'Bei {3} acum sau riști. Dacă riști, arunc moneda: ies eu, scapi. Iese paharul, bei un shot.', { niv: 1, joc: 'moneda', risc: true, fete: [['SCAPI!', 'Ai riscat bine. Nu bei nimic.'], ['SHOT!', 'Ai riscat, ai pierdut. Bei un shot.']] });
carte('noroc shot', 'Numărul tău', 'Alegi un număr de la 1 la 6, apoi arunc zarul. Nimerești: toți ceilalți, cap la pahar. Nu nimerești: bei {4}.', { niv: 2, joc: 'zar', simplu: true });
carte('noroc guri', 'Pușculița', 'Arunc moneda. Dacă ies eu, scapi și pușculița crește. Dacă iese paharul, o golești: bei {U}, în ritmul tău.', { pusc: true, ori: 4, joc: 'moneda', fete: [['CREȘTE!', 'Scapi. Acum sunt {U} în pușculiță.'], ['IEI!', 'Ai golit pușculița.']] });
carte('noroc capcane', 'Dă pe dinafară', 'Halba se umple și gurile se adună. Atingi ecranul la timp: le împarți. Dă pe dinafară: le bei tu.', { g: 2, joc: 'deborda' });

/* ---------- Capcane ---------- */
carte('capcane reguli shot', 'Notificarea', 'Telefoanele voastre stau pe masă, cu ecranul în sus, o tură. Prima persoană care primește o notificare bea un shot.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Telefoanele jucătorilor stau pe masă, cu ecranul în sus. Prima persoană care primește o notificare bea un shot.' });
carte('capcane shot', 'Cuvântul strecurat', '{P} îți șoptește un cuvânt ciudat. Îl strecori în discuție până îți vine rândul. Te prinde cineva: bei un shot. Nu: dai un shot.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Cine a tras cartea are un cuvânt secret de strecurat. E prins: bea un shot. Nu e prins: dă un shot.' });
carte('capcane shot', 'Schimb de pahare', 'Faci schimb de pahar cu cine vrei tu. Apoi, amândoi deodată: cap la pahar.', { g: 3, niv: 2 });
carte('capcane roluri', 'Misiune secretă', 'Restul închid ochii, iar eu îți arăt o misiune. O faci fără să se prindă nimeni până îți vine iar rândul: împarți {4}. Nu iese: bei {3}.', { g: 3, min: 3, tine: 'tura', lege: 'Cineva are o misiune secretă. Dacă îi iese, împarte {4}. Dacă nu, bea {3}.', joc: 'misiune' });
carte('capcane', 'Cu voce tare', 'Cine a citit cartea asta cu voce tare bea {2}. N-a citit-o nimeni? Beți toți câte {2}.', { g: 1 });
carte('capcane', 'Mâna pe pahar', 'Cine are paharul în mână acum bea {2}. Cine tocmai l-a pus jos ca să scape bea {3}.', { g: 1 });
carte('capcane', 'Ultimul cuvânt', 'Cine vorbește ultimul înainte să apară cartea următoare bea {3}. Ecranul îl poate atinge oricine, oricând.', { g: 1 });
carte('capcane toti', 'Nu vă uitați', 'Nu vă uitați spre {p}! Prea târziu. Cine s-a uitat bea {2}. {P} v-a văzut și arată vinovații.', { g: 1, poz: 'fata', min: 3 });
carte('capcane', 'Nu vă gândiți', 'Nu vă gândiți la ex. Cine tocmai s-a gândit bea {2}. Nu mințiți, se vede pe față.', { g: 1 });
carte('capcane', 'Fără întrebări', 'Cine pune o întrebare până la cartea următoare bea {2}. „Cum adică?” e tot o întrebare.', { g: 1 });
carte('capcane', 'Recidiva', 'Cine a băut la cartea dinainte mai bea {2}, că tot era cu paharul în mână. N-a băut nimeni? Beți toți câte {2}.', { g: 1 });
carte('capcane guri', 'Karma', 'Cine a dat altcuiva de băut la ultimele trei cărți bea acum {3}. N-a dat nimeni? Dai tu {3} cui vrei.', { g: 1 });
carte('capcane', 'Nu stau mult', 'Cine a zis azi „nu stau mult” sau „vin doar puțin” bea {3}. Martorii au voie să toarne.', { g: 1 });
carte('capcane guri', 'Râs scump', 'Bei {3}. Cine râde cât bei tu bea tot {3}. Ai voie să te strâmbi.', { g: 1 });
carte('capcane jocuri', 'Minți repede', 'Pui fiecăruia, repede, câte o întrebare simplă. Toți trebuie să mintă. Cine zice adevărul sau ezită bea {2}.', { min: 3 });
carte('capcane reguli', 'Te mănâncă nasul', 'Cine își atinge fața sau părul bea {1}. Nu-i așa că deja te mănâncă nasul?', { g: 1, tine: 'tura', lege: 'Cine își atinge fața sau părul bea {1}.' });
carte('capcane reguli', 'Cuvântul secret', '{P} își astupă urechile. Restul alegeți un cuvânt pe care îl zice des. De câte ori îl zice, bea {1}. Nu-i spuneți de ce.', { min: 3, tine: 'tura', lege: 'Cineva are un cuvânt secret. De câte ori îl zice, bea {1}, fără explicații.' });
carte('capcane reguli', 'Fantoma', 'Până îți vine iar rândul, {p} nu există. Cine îi vorbește, îi răspunde sau îi râde la glume bea {1}.', { g: 1, min: 3, tine: 'tura', lege: 'Fantoma nu există. Cine îi vorbește, îi răspunde sau îi râde la glume bea {1}.' });
carte('capcane reguli', 'Nu te cheamă', 'Până îți vine iar rândul, nu răspunzi la numele tău. De câte ori răspunzi sau întorci capul când te strigă cineva, bei {1}.', { g: 1, tine: 'tura', lege: 'Cine a tras cartea nu răspunde la numele propriu. De câte ori răspunde sau întoarce capul, bea {1}.' });
carte('capcane reguli', 'High five', 'Până îți vine iar rândul, cine bate palma cu tine bea {2}. Întinzi mâna când uită lumea de carte.', { g: 1, tine: 'tura', lege: 'Cine bate palma cu cine a tras cartea bea {2}.' });
carte('capcane toti', 'Lăcomia', 'La trei, fiecare arată de la 1 la 5 degete. Cine arată cel mai mult bea atâtea guri. Locul doi împarte câte a arătat.', { niv: 1, min: 3 });
carte('capcane guri', 'Pisica din sac', 'Alegi acum: bei {2} sau, la cartea următoare, bei și tu exact cât cine bea cel mai mult. Te hotărăști înainte s-o vezi.', { g: 1, niv: 1 });
carte('capcane guri', 'Datoria', 'Până îți vine iar rândul, numeri cărțile la care n-ai băut. Atunci bei câte o gură pentru fiecare, cel mult {M}.', { niv: 1, min: 4, tine: 'tura', lege: 'Cine a tras cartea numără cărțile la care n-a băut. La finalul turei bea câte o gură pentru fiecare, cel mult {M}.' });
carte('capcane shot reguli', 'Shotul orfan', 'Torni un shot și îl lași la vedere. De acum, îl bea prima persoană care zice „noroc”.', { niv: 1, tine: 'joc', lege: 'Prima persoană care zice „noroc” bea shotul de pe masă. Apoi regula cade.', pana: 'până zice cineva „noroc”' });
carte('capcane adevar', 'Recunoaște', 'Cine a sărit peste o gură în seara asta recunoaște acum și bea {1}. Cine tace și e dat de gol bea {4}.', { g: 1, niv: 1 });
carte('capcane shot', 'Te provoc', 'Numești pe cineva pentru cap la pahar. Acceptă: îl faci și tu. Refuză: bea {4}, iar tu scapi.', { g: 3, niv: 2 });
carte('capcane shot reguli', 'Termenul', 'Când îți vine iar rândul, comparați paharele. Cine are cel mai mult: cap la pahar.', { niv: 2, tine: 'tura', lege: 'Când se termină tura, comparați paharele. Cine are cel mai mult: cap la pahar.' });
carte('capcane shot', 'Cine urmează?', 'Cine a făcut ultima oară cap la pahar alege cine îl face acum. Nu l-a făcut încă nimeni? Începi tu.', { niv: 2 });
carte('capcane reguli shot', 'Fiecare picătură', 'Cine varsă ceva pe masă face cap la pahar din ce i-a mai rămas.', { g: 1, niv: 2, tine: 'joc', lege: 'Cine varsă ceva pe masă face cap la pahar din ce i-a mai rămas.' });
carte('capcane toti', 'Ciocniți!', 'Toată lumea ridică paharul și ciocnește cu toată lumea. Hai noroc!', { g: 1, odata: true, dupa: 12, joc: 'pacaleala', intors: 'Eu am zis să ciocniți, nu să beți. Cine a băut mai bea {3}. Cine s-a abținut scapă.' });
carte('capcane toti', 'Fermoarul', 'Cuiva de la masă i s-a desfăcut fermoarul. Nu zic cui, că e jenant.', { g: 1, odata: true, dupa: 8, joc: 'pacaleala', intors: 'Era totul în regulă. Cine și-a verificat fermoarul bea {2}. Cine s-a uitat la al altcuiva bea {3}.' });
carte('capcane toti', 'Ultimii ochi închiși', 'Toată lumea închide ochii. Cine îi deschide ultimul împarte {4}.', { min: 3, odata: true, dupa: 8, tacut: true, joc: 'pacaleala', intors: 'Cine citește asta a scăpat. Nu ziceți nimic. Ultima persoană care deschide ochii nu împarte, bea {4}.' });
carte('capcane toti', 'Fiecare cât vrea', 'La trei, fiecare arată pe degete câte guri vrea să bea, de la 1 la 5. Sincer, nu judec.', { g: 1, min: 3, odata: true, dupa: 10, joc: 'pacaleala', intors: 'Cine a arătat cel mai puțin bea {4}. Restul scapă.' });
carte('capcane toti', 'Repede!', 'Prima persoană care strigă „eu!” împarte {4}. Acum!', { g: 1, odata: true, dupa: 5, joc: 'pacaleala', intors: 'Nu împarte nimeni nimic. Toți cei care au strigat beau câte {3}. Cine a tăcut scapă.' });
carte('capcane toti', 'Spectacolul', '{P} bea {3}. Toată lumea se uită, ca să nu trișeze nimeni.', { g: 1, min: 3, odata: true, dupa: 9, joc: 'pacaleala', intors: 'Spectacolul costă: cine s-a uitat bea {2}, iar {p} scapă, dacă n-a băut deja.' });
carte('capcane shot', 'Shotul tău', 'Un shot, doar pentru tine. Toarnă-l și ia-ți rămas-bun de la prieteni.', { g: 3, niv: 1, odata: true, dupa: 12, joc: 'pacaleala', intors: 'Nu-l bei tu. Îl bea cine a râs primul de tine. N-a râs nimeni? Îl dai cui vrei.' });
carte('capcane shot', 'Sentința', 'Alegi cine face cap la pahar. Zi numele tare, fără milă.', { g: 3, niv: 2, min: 3, odata: true, dupa: 10, joc: 'pacaleala', intors: 'Persoana numită scapă și alege acum cine îl face în locul ei. Da, te poate alege pe tine.' });
carte('capcane guri', 'Ce ochi are?', 'Alegi pe cineva și îi zici culoarea ochilor, fără să te uiți. Nimerești: bea {3}. Greșești: le bei tu.', { g: 1 });
carte('capcane guri', 'Fără un cuvânt', 'Dai {3} cui vrei. Dacă le bea fără să scoată un cuvânt, bei și tu {3}. Masa are voie să provoace.', { g: 1 });
carte('capcane guri', 'Contestație', 'Dai {2} cuiva. Le bea sau te provoacă la piatră, hârtie, foarfecă. Cine pierde bea {4}.', { g: 1 });
carte('capcane guri', 'Recunoștința', 'Alegi pe cineva care scapă. Ceilalți beau câte {2}. Cine a scăpat hotărăște dacă bei și tu {4} sau nimic.', { g: 1, min: 4 });
carte('capcane guri adevar', 'Răfuială veche', 'Dai {3} cuiva pentru ceva ce ți-a făcut cândva. Povestești ce. Dacă masa îi ține partea, le bei tu.', { min: 3 });
carte('capcane guri', 'Foc orb', 'Închizi ochii, numeri până la cinci și arăți. Masa se poate feri. Cine e în dreptul degetului bea {3}. Nu e nimeni? Le bei tu.', { g: 1, min: 3 });
carte('capcane guri', 'Ricoșeu', 'Arată spre cine vrei să bea {3}. Fără milă.', { g: 1, min: 3, odata: true, dupa: 8, joc: 'pacaleala', intors: 'Ai tras strâmb. Bea {3} persoana din stânga celei arătate. Dacă ești chiar tu, ghinion.' });
carte('capcane guri jocuri', 'Bulgărele', 'Zici „unu” și arăți spre cineva. Persoana zice „doi”, arată spre altcineva și tot așa. Cine ajunge la {M} le bea.', { min: 3 });
carte('capcane', 'Pauză', 'Nu bea nimeni nimic. Respirați adânc și mergeți mai departe.', { g: 1, odata: true, joc: 'pauza', final: 'V-ați prins. Beți câte {1}, de deștepți ce sunteți.', intors: 'Te-am prins! Cine a atins ecranul bea {3}.' });
carte('capcane toti', 'Ai un mesaj', 'N-a sunat al tău, am sunat eu. Cine s-a uitat la telefonul propriu bea {3}.', { g: 1, odata: true, joc: 'mesaj' });
carte('capcane roluri', 'Blestemul', 'Ai blestemul. Când apare iar, bei {2} și îl dai cui vrei. A treia oară, cine îl are bea {4} și blestemul moare.', { min: 3, tine: 'joc', lege: 'Când apare Blestemul, cine îl are bea {2} și îl dă cui vrea. A treia oară bea {4} și blestemul moare.', unic: 'blestem', pana: 'până lovește a treia oară', blestem: true });
carte('capcane', 'Bun venit', 'Bună seara, dragii mei, ce frumos că ne-am strâns. Numărul de jos crește până atinge cineva ecranul. Atâtea guri bei.', { g: 1, odata: true, joc: 'creste' });
carte('capcane', 'Câmp minat', 'Am ascuns o mină în pachet. Explodează peste câteva cărți, la cine îi e rândul. Până atunci, bei tu {1}, că ai călcat-o.', { g: 1, min: 3, mina: true });
carte('capcane', 'Nu atinge ecranul', 'Nimeni nu atinge ecranul 15 secunde. Cine îl atinge bea {3}.', { ori: 2, joc: 'nuatinge', final: 'Respect. Cine a tras cartea împarte {2}.', prins: 'Te-am văzut. Cine a atins bea {3}.' });

/* ---------- Reguli ---------- */
carte('reguli', 'Fără nume', 'Nimeni nu mai zice pe nume nimănui de la masă. Poreclele merg. Cine greșește bea {1}.', { tine: 'joc', lege: 'Nimeni nu mai zice pe nume nimănui de la masă. Poreclele merg. Cine greșește bea {1}.' });
carte('reguli', 'Mâna proastă', 'Toată lumea bea doar cu mâna cu care nu scrie. Cine uită mai bea {1}.', { tine: 'joc', lege: 'Toată lumea bea doar cu mâna cu care nu scrie. Cine uită mai bea {1}.' });
carte('reguli capcane', 'Fără da și nu', 'Nu se mai zice „da” și „nu”. Cine greșește bea {1}.', { tine: 'tura', lege: 'Nu se mai zice „da” și „nu”. Cine greșește bea {1}.' });
carte('reguli', 'Mersi, șefu’', 'Înainte să bea, fiecare îmi zice „mersi, șefu’”. Cine uită mai bea {1}.', { tine: 'joc', lege: 'Înainte să bea, fiecare îi zice Paharnicului „mersi, șefu’”. Cine uită mai bea {1}.' });
carte('reguli', 'Doar cu cotul', 'Nimeni nu mai arată cu degetul, nici la vot. Se arată cu cotul. Cine greșește bea {1}.', { tine: 'joc', lege: 'Nimeni nu mai arată cu degetul, nici la vot. Se arată cu cotul. Cine greșește bea {1}.' });
carte('reguli', 'Fără înjurături', 'Cine înjură bea {1}. Mult noroc.', { tine: 'tura', lege: 'Cine înjură bea {1}.' });
carte('reguli', 'Telefoane jos', 'Cine își ia telefonul în mână fără să i-o ceară o carte bea {2}. „Văd doar cât e ceasul” nu ține.', { tine: 'joc', lege: 'Cine își ia telefonul în mână fără să i-o ceară o carte bea {2}.' });
carte('reguli toti', 'Amnistie', 'Cad toate regulile, rolurile și bolile. Rămân doar cărțile păstrate, ca Free pass. Ciocniți și beți câte {1}.', { amnistie: true });
carte('reguli shot', 'Nimeni nu pleacă', 'O tură, nimeni nu se ridică de la masă. Prima persoană care se ridică, din orice motiv: cap la pahar și regula cade.', { g: 3, niv: 2, tine: 'tura', lege: 'Nimeni nu se ridică de la masă. Prima persoană care se ridică: cap la pahar și regula cade.' });
carte('reguli', 'Regula ta', 'Faci orice regulă vrei tu, pentru toată masa. O zici tare. Cine o încalcă bea {1}.', { tine: 'joc', lege: 'Regula inventată la masă. Cine o încalcă bea {1}.', multe: true, ori: 2 });
carte('reguli', 'Regulă personală', 'Faci o regulă pe care trebuie s-o respecte doar {p}. Când o încalcă, bea {1}.', { tine: 'tura', lege: 'Cine a primit regula personală o respectă. Când o încalcă, bea {1}.' });
carte('reguli capcane', 'Fără „gen”', 'Cine zice „gen”, „efectiv” sau „practic” bea {1}.', { tine: 'joc', lege: 'Cine zice „gen”, „efectiv” sau „practic” bea {1}.' });
carte('reguli capcane', 'Fără „bea”', 'Nimeni nu mai zice „bea”, „bei” sau „beau”, nici când citește cartea tare. Cine scapă unul bea {1}.', { tine: 'tura', lege: 'Nimeni nu mai zice „bea”, „bei” sau „beau”, nici când citește cartea. Cine scapă unul bea {1}.' });
carte('reguli capcane', 'Fără engleză', 'Niciun cuvânt în engleză. Nici „ok”, nici „sorry”. Cine scapă unul bea {1}.', { tine: 'tura', lege: 'Niciun cuvânt în engleză, nici „ok”, nici „sorry”. Cine scapă unul bea {1}.' });
carte('reguli capcane', 'Regula secretă', 'Inventezi o regulă și o șoptești doar {pd}. Cine o încalcă bea {1}. Cine o ghicește împarte {3} și regula cade.', { g: 2, min: 3, tine: 'tura', lege: 'E o regulă secretă pe masă. Cine o încalcă bea {1}. Cine o ghicește împarte {3} și regula cade.' });
carte('reguli', 'Fără comentarii', 'Cine se plânge de o pedeapsă mai bea {1}. Se pune și oftatul.', { tine: 'joc', lege: 'Cine se plânge de o pedeapsă mai bea {1}. Se pune și oftatul.' });
carte('reguli', 'Fără muncă', 'Cine pomenește de muncă, de facultate sau de șefi bea {1}. E sâmbătă și când nu e.', { tine: 'joc', lege: 'Cine pomenește de muncă, de facultate sau de șefi bea {1}.' });
carte('reguli', 'Taxă de baie', 'Cine se ridică de la masă bea {1} când se întoarce. Da, și de la baie.', { tine: 'joc', lege: 'Cine se ridică de la masă bea {1} când se întoarce, și de la baie.' });
carte('reguli', 'Turnătorul', 'Cine prinde pe cineva că încalcă o regulă împarte {1}. Cine acuză degeaba bea {1}.', { min: 3, tine: 'joc', lege: 'Cine prinde pe cineva că încalcă o regulă împarte {1}. Cine acuză degeaba bea {1}.', cere: true });
carte('reguli capcane', 'Sună telefonul', 'Al cui telefon sună sau vibrează bea {1}. Aveți voie să vă sunați între voi.', { tine: 'joc', lege: 'Al cui telefon sună sau vibrează bea {1}. E voie să vă sunați între voi.' });
carte('reguli', 'Paharul în mână', 'Nimeni nu mai lasă paharul din mână. Cine îl pune jos bea {1}.', { tine: 'tura', lege: 'Nimeni nu mai lasă paharul din mână. Cine îl pune jos bea {1}.' });
carte('reguli', 'Jos regula', 'Alegi o regulă, un rol sau o boală de pe masă și o scoți din joc. Cărțile păstrate nu se ating.', { cere: true });
carte('reguli curaj shot', 'Jurământ', 'Masa alege ceva ce juri că nu faci până la finalul jocului: să te lauzi, să fumezi, să-i scrii lui ex. O faci: cap la pahar.', { g: 3, niv: 2, min: 3, tine: 'joc', lege: 'Cine a jurat nu are voie să-și calce jurământul. Dacă îl calcă: cap la pahar.' });
carte('reguli capcane', 'Marfă furată', 'Tot jocul, cine ia ceva din mâna ta bea {1}: brichetă, șervețel, pahar, orice. V-am zis o dată, nu mai repet.', { min: 3, tine: 'joc', lege: 'Cine ia ceva din mâna persoanei cu marfa furată bea {1}.' });
carte('reguli toti', 'Inflația', 'O tură, gurile de pe cărți sunt duble, până la cel mult {M}. Le-am dublat eu deja pe cărți. Mulțumiți economiei.', { niv: 1, tine: 'tura', lege: 'Gurile de pe cărți sunt deja dublate, până la cel mult {M}.', dublu: true });

/* ---------- Roluri ---------- */
carte('roluri reguli', 'Să trăiți!', 'O tură ești primarul comunei. Cine îți vorbește fără „să trăiți” bea {2}.', { niv: 2, tine: 'tura', lege: 'Cine îi vorbește primarului fără „să trăiți” bea {2}.' });
carte('roluri reguli', 'Șeful degetului', 'Oricând vrei, pui pe furiș degetul mare pe masă. Toți te imită. Ultima persoană bea {1}.', { min: 3, tine: 'joc', lege: 'Când șeful degetului pune degetul mare pe masă, toți îl imită. Ultima persoană bea {1}.' });
carte('roluri', 'Ești la bar', 'Până îți vine iar rândul, torni pentru toată lumea. Cine își toarnă singur bea {1}.', { tine: 'tura', lege: 'Cine e la bar toarnă pentru toată lumea. Cine își toarnă singur bea {1}.' });
carte('roluri', 'Frate de băut', 'Tu și {p} sunteți frați de băut: orice primește unul, bea și celălalt. Frații de băut dinainte se despart.', { min: 3, tine: 'joc', lege: 'Frații de băut: orice primește unul de băut, bea și celălalt. O carte nouă de frați îi desparte.', unic: 'frate', pana: 'până la altă carte de frați' });
carte('roluri', 'Frate la alegere', 'Îți alegi un frate de băut: orice primește unul, bea și celălalt. Frații de băut dinainte se despart.', { min: 3, tine: 'joc', lege: 'Frații de băut: orice primește unul de băut, bea și celălalt. O carte nouă de frați îi desparte.', unic: 'frate', pana: 'până la altă carte de frați' });
carte('roluri', 'Frate de ocazie', 'Până îți vine iar rândul, orice primește {p} de băut bei și tu. Și invers.', { min: 3, tine: 'tura', lege: 'Frații de ocazie: orice primește unul de băut, bea și celălalt.' });
carte('roluri', 'Free pass', 'Păstrezi cartea asta. O singură dată, oricând, zici „free pass” și scapi de o carte sau de o pedeapsă.', { tine: 'joc', lege: 'Free pass: cine îl are scapă o singură dată de orice carte sau pedeapsă. Apoi se scoate din listă.', pana: 'până îl folosești, o singură dată', multe: true, bilet: true, ori: 2 });
carte('roluri capcane', 'Reverse', 'Păstrezi cartea asta. O singură dată, când cineva îți dă de băut, zici „reverse” și bea totul în locul tău.', { tine: 'joc', lege: 'Reverse: o singură dată, cine îl are întoarce băutura la cine i-a dat-o. Apoi se scoate din listă.', pana: 'până îl folosești, o singură dată', bilet: true });
carte('roluri capcane', 'Question master', 'Cine îți răspunde la o întrebare, orice întrebare, bea o gură. Titlul trece la cine trage următoarea carte ca asta.', { tine: 'joc', lege: 'Cine îi răspunde lui Question master la orice întrebare bea o gură.', unic: 'qm', pana: 'până trage altcineva Question master' });
carte('roluri capcane', 'Question master', 'Titlul e al tău, cine îl avea îl pierde. Întrebi orice, oricând. Cine îți răspunde bea o gură.', { tine: 'joc', lege: 'Cine îi răspunde lui Question master la orice întrebare bea o gură.', unic: 'qm', pana: 'până trage altcineva Question master' });
carte('roluri reguli', 'VAR', 'La orice ceartă pe reguli decizi tu. Cine te contrazice bea {1}.', { min: 3, tine: 'joc', lege: 'La orice ceartă pe reguli decide cine e la VAR. Cine contrazice bea {1}.' });
carte('roluri reguli', 'DJ', 'Muzica o alegi tu. Cine comentează piesa sau cere alta bea {1}.', { tine: 'joc', lege: 'Muzica o alege DJ-ul. Cine comentează piesa sau cere alta bea {1}.' });
carte('roluri', 'Paratrăsnet', 'Până îți vine iar rândul, {p} bea în locul tău tot ce primești. Fă-ți de cap.', { g: 2, min: 3, tine: 'tura', lege: 'Paratrăsnetul bea tot ce primește cine a tras cartea.' });
carte('roluri toti', 'Main character', 'De câte ori bei, toată masa te aplaudă. Cine nu aplaudă bea {1}.', { min: 3, tine: 'tura', lege: 'De câte ori bea personajul principal, toată masa aplaudă. Cine nu aplaudă bea {1}.' });
carte('roluri capcane', 'Meduza', 'Până îți vine iar rândul, cine se uită în ochii tăi bea {1}. Ai voie să provoci.', { min: 3, tine: 'tura', lege: 'Cine se uită în ochii Meduzei bea {1}.' });
carte('roluri', 'Purtător de cuvânt', 'Până îți vine iar rândul, taci, iar {p} vorbește în locul tău. Dacă scoți un cuvânt, bei {1}.', { min: 3, tine: 'tura', lege: 'Cine a tras cartea tace, iar purtătorul de cuvânt vorbește în locul lui. La fiecare cuvânt scăpat bea {1}.' });
carte('roluri guri', 'Țap ispășitor', 'O tură, fiecare îți poate pasa o dată {1} din ce are de băut. Când îți vine iar rândul, te răzbuni: împarți {M}.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Fiecare îi poate pasa o dată {1} țapului ispășitor. Când îi vine iar rândul, țapul împarte {M}.' });
carte('roluri capcane', 'Preț pe cap', 'O tură, cine te face să râzi împarte {1}, iar tu bei {1}. De fiecare dată. N-ai voie să pleci de la masă.', { min: 3, tine: 'tura', lege: 'Cine face să râdă persoana cu preț pe cap împarte {1}, iar persoana bea {1}. De fiecare dată.' });

/* ---------- Boli ---------- */
carte('boli capcane shot', 'Modul silențios', 'Nu scoți niciun sunet până îți vine rândul iar. Masa face orice ca să te scapi. Cedezi: cap la pahar.', { g: 3, niv: 2, tine: 'tura', lege: 'Cine e pe silențios nu scoate niciun sunet. Dacă cedează: cap la pahar.' });
carte('boli', 'Boala patronului', 'Vorbești despre tine la persoana a treia, ca un patron de fotbal. De câte ori uiți, bei {1}.', { g: 2, tine: 'tura', lege: 'Cine are boala patronului vorbește despre sine la persoana a treia. De câte ori uită, bea {1}.' });
carte('boli', 'Boala ardelenească', '{P} vorbește doar cu accent ardelenesc. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar cu accent ardelenesc. Când uită, bea {1}.' });
carte('boli', 'Boala ecoului', '{P} repetă ultimul cuvânt din tot ce spui tu. Când uită, bea {1}.', { tine: 'tura', lege: 'Ecoul repetă ultimul cuvânt din tot ce spune cine a tras cartea. Când uită, bea {1}.' });
carte('boli', 'Boala ASMR', '{P} vorbește doar în șoaptă, ca într-un video ASMR. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar în șoaptă, ca într-un video ASMR. Când uită, bea {1}.' });
carte('boli curaj', 'Boala comentatorului', 'De câte ori bea cineva, comentezi ca la meci. Când uiți, bei {1}.', { tine: 'tura', lege: 'Cine are boala comentează ca la meci de câte ori bea cineva. Când uită, bea {1}.' });
carte('boli', 'Boala manelei', 'Termini fiecare frază cu „viața mea”. Când uiți, bei {1}.', { tine: 'tura', lege: 'Cine are boala termină fiecare frază cu „viața mea”. Când uită, bea {1}.' });
carte('boli', 'Boala bucureșteană', '{P} vorbește doar ca la București, cu „decât” și „frățică”. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar ca la București, cu „decât” și „frățică”. Când uită, bea {1}.' });
carte('boli', 'Boala corporatistă', '{P} bagă în fiecare frază ceva de birou: „ne aliniem”, „revin cu detalii”. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala bagă în fiecare frază ceva de birou, ca „ne aliniem”. Când uită, bea {1}.' });
carte('boli', 'Boala ChatGPT', '{P} începe orice răspuns cu „Ce întrebare bună!”. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala începe orice răspuns cu „Ce întrebare bună!”. Când uită, bea {1}.' });
carte('boli curaj', 'Boala Autotune', '{P} nu mai vorbește, cântă tot ce are de zis. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala cântă tot ce are de zis. Când uită, bea {1}.' });
carte('boli', 'Boala T-Rex', '{P} stă cu coatele lipite de corp, și când bea. Când le dezlipește, bea {1}.', { tine: 'tura', lege: 'Cine are boala stă cu coatele lipite de corp, și când bea. Când le dezlipește, bea {1}.' });
carte('boli', 'Boala conspirației', '{P} termină orice frază cu „și asta nu vor ei să știi”. Când uită, bea {1}.', { tine: 'tura', lege: 'Cine are boala termină orice frază cu „și asta nu vor ei să știi”. Când uită, bea {1}.' });
carte('boli picant', 'Boala geloziei', 'De câte ori {p} vorbește cu altcineva, întrebi „și ăsta cine mai e?”. Când uiți, bei {1}.', { min: 3, tine: 'tura', lege: 'Cine are boala face o criză de gelozie de câte ori persoana iubită vorbește cu altcineva. Când uită, bea {1}.' });
carte('boli', 'Boala întrebărilor', '{P} vorbește doar în întrebări. La prima frază normală, bea {1} și continuă.', { tine: 'tura', lege: 'Cine are boala vorbește doar în întrebări. La fiecare frază normală bea {1}.' });
carte('boli capcane', 'Boala molipsitoare', 'Tușești de două ori înainte să vorbești. Când uiți, bei {1}. Cine râde de tine ia boala și scapi tu.', { min: 3, tine: 'tura', lege: 'Cine are boala tușește de două ori înainte să vorbească. Când uită, bea {1}. Cine râde ia boala în schimb.' });
carte('boli', 'Boala netului prost', '{P} are net prost: răspunde la orice cu trei secunde întârziere. Când răspunde prea repede, bea {1}.', { tine: 'tura', lege: 'Cine are net prost răspunde la orice cu trei secunde întârziere. Când răspunde prea repede, bea {1}.' });

/* ---------- Shoturi ---------- */
carte('shot', 'Fără strâmbat', 'Bei un shot împreună cu {p}. Cine se strâmbă primul mai bea {1}.', { niv: 1 });
carte('shot jocuri toti', 'Shot la licitație', 'Scoți la licitație un shot, de la {1} la {M}. Cine oferă cel mai mult bea gurile și dă shotul cui vrea. Nu vrea nimeni: îl bei tu.', { niv: 1, min: 4 });
carte('shot roluri', 'Shot în buzunar', 'Ai un shot de dat. Îl păstrezi și îl dai cui vrei, când vrei, tot jocul. Dacă se termină jocul și încă îl ai, îl bei tu.', { niv: 1, min: 3, tine: 'joc', lege: 'Cineva are un shot în buzunar și îl poate da oricui, oricând. Dacă îi rămâne la final, îl bea.', pana: 'până îl dai cuiva', bilet: true });

/* ---------- Cu mâna pe telefon ---------- */
carte('atins', 'Duel de reflexe', 'Tu contra {p}. Fiecare are jumătatea lui de ecran. Când se face galben, atingeți cu un deget. Cine pierde bea {2}.', { poz: 'fata', ori: 3, joc: 'reflex' });
carte('atins', 'Umple halba', 'Tu contra {p}. Apăsați cât de repede puteți pe jumătatea voastră. Cine umple halba ultimul bea {2}.', { poz: 'fata', ori: 3, joc: 'halba' });
carte('atins noroc', 'Degetul', 'Puneți câte un deget pe ecran și țineți-l acolo, cel mult 5 odată. Aleg eu unul, care bea {3}.', { ori: 3, joc: 'degete', final: 'Pe tine te-am ales. Bei {3}.' });

/* ---------- Picant ---------- */
carte('picant timp', 'Ochi în ochi', 'Tu și {p} vă uitați în ochi 20 de secunde. Masa comentează. Cine râde sau se uită în altă parte bea {2}.', { sec: 20 });
carte('picant curaj', 'Bio de Tinder', '{P} îți face pe loc un bio de Tinder. Masa votează: dacă ți se potrivește, bei {2}. Dacă nu, bea cine l-a făcut.', { min: 3 });
carte('picant vot adevar', 'Tiparul', 'Descrii în trei cuvinte ultima persoană cu care ai fost. Masa zice dacă ți se potrivește vreunul și ție. Da: bei {3}. Nu: împarți {3}.', { min: 3 });
carte('picant adevar', 'Mesaj netrimis', 'Zici tare un mesaj pe care n-ai avut curaj să-l trimiți, fără nume. Masa ghicește cui era: bei {3}. Nu ghicește: împarți {3}.', { g: 3, min: 3 });

const CARTEA_APEI = { tip: 'apa', cat: ['apa'], t: 'Pauză de apă', d: 'Acum torn apă. Toată lumea bea un pahar întreg. Serios, eu am grijă de voi.' };
const CARTEA_MINEI = { tip: 'mina', cat: ['capcane'], g: 3, joc: 'mina', t: 'Mina!', d: 'Ai călcat pe mina ascunsă mai devreme. Bei {3}.' };
const BLESTEMUL = { tip: 'capcana', cat: ['capcane'], g: 2, t: 'Blestemul', d: 'A lovit blestemul! Cine îl are bea {2} și îl dă cui vrea.' };
const BLESTEMUL_FINAL = { tip: 'capcana', cat: ['capcane'], g: 3, t: 'Blestemul, final', d: 'A lovit a treia oară! Cine îl are bea {4}. Blestemul a murit.', gata: 'blestem' };

/* ---------- Ce zice Paharnicul ---------- */
const REPLICI = {
  acasa: ['Bine ați venit la masa mea.', 'Eu torn, voi suportați.', 'Telefonul la mijloc, voi în cerc.', 'Sper că n-aveți planuri mâine.'],
  inceput: ['Cine are curaj trage prima carte.', 'Paharele sus, cărțile jos. Cine începe?', 'De aici încolo nu mai răspund eu.'],
  dormit: ['Bârfiți, bârfiți. Eu notez.', 'Mai jucăm sau dormim?', 'Alo? Cine e la rând?', 'Eu am toată noaptea. Berea, nu.', 'Stau. Oricum nu plec nicăieri.'],
  bea: ['Scurt și fără explicații.', 'Nimic personal. Aproape.', 'Ai avut de ales. Glumesc, n-ai avut.', 'La împărțit se văd prietenii.', 'Matematică simplă.', 'Torn eu, bei tu.', 'Ăsta e din partea casei.', 'Eu doar îmi fac meseria.', 'Nu te uita la mine, tu ai tras-o.'],
  toti: ['Aici nu scapă nimeni.', 'Paharele sus!', 'Toată lumea. Da, și tu.', 'Asta înseamnă solidaritate.'],
  nici: ['Acum aflăm cine, cu cine și când.', 'Interesant. Foarte interesant.', 'Se vede pe față, să știi.', 'Cine se uită în jur are ce ascunde.'],
  vot: ['Fără alianțe. Vă văd.', 'Degetul sus, prietenia jos.', 'Votul e liber. Răzbunarea, la fel.', 'Poporul a vorbit. Poporul e beat.'],
  adevar: ['Mă prind dacă minți.', 'Te ascult.', 'Rămâne între noi și toată masa.', 'Pauza asta lungă spune tot.', 'Varianta scurtă sau cea adevărată?'],
  curaj: ['Aici se văd caracterele.', 'Curaj! Sau pahar.', 'N-o să râd. Prea tare.', 'Demnitatea se recuperează mâine.', 'Eu aș face-o. Dar eu sunt desenat.'],
  joc: ['Asta îmi place.', 'Atenție, mă uit la voi.', 'Cine greșește știe ce urmează.', 'Pare ușor. Fix asta e problema.'],
  capcana: ['N-am zis nimic.', 'Carte liniștită. Zic și eu.', 'Relax, nu e nicio șmecherie.', 'Eu tac. E mai distractiv așa.', 'Citește fără grabă.'],
  lege: ['Eu nu uit. Voi o să uitați.', 'Dau două minute până greșește cineva.', 'Țineți minte. Sau nu, și mai torn.', 'Necunoașterea regulii se bea.', 'Scris, semnat, băut.'],
  rol: ['Putere mică, abuz mare.', 'Te-ai ajuns.', 'Să nu ți se urce la cap. Berea, da.', 'Felicitări. Nu voia nimeni postul.'],
  virus: ['Adeverință nu dau.', 'Bea multe lichide. Exact.', 'Nu e contagios. E doar jenant.', 'Pentru asta n-am leac. Am vin.', 'O tură și te vindeci.'],
  asteapta: ['Zi când ești gata.', 'Apasă Start și încep să număr.', 'Cronometrul are răbdare. Masa, nu.', 'Pregătiți-vă, eu aștept.'],
  ceas: ['Citește repede. Pornesc ceasul.', 'Gata? Eu sunt gata.', 'Pregătește-te, acuș dau startul.'],
  bomba: ['Citiți repede, că o aprind!', 'Cine începe? Acuș o aprind.', 'Eu mă dau doi pași în spate.', 'Pregătiți-vă. Eu plec.'],
  degete: ['Aleg eu. Fără supărare.', 'Să văd degetele.', 'Cineva de aici are ghinion.'],
  picant: ['Eu mă uit în altă parte.', 'Acum devine interesant.', 'Să nu afle ex.', 'Ce se zice la masă rămâne pe grup.'],
  shot: ['Paharul mic, supărarea mare.', 'Torn, dar nu mă uit.', 'Miroase a decizii proaste.'],
  cap: ['Până la fund, dar cu cap.', 'Asta e carte grea.', 'Aici se tace și se bea.', 'Poți zice pas. Nu te judec. Mult.'],
  moneda: ['Moneda mea e cinstită. Cred.', 'Cap sau pahar?', 'Ai 50% șanse să te superi pe mine.'],
  zar: ['Zarul nu ține cu nimeni.', 'Suflă în el, dacă ajută.', 'Reclamații la zar, nu la mine.'],
  roata: ['Să vedem ce ți-e scris.', 'Fără negocieri. Am zis.', 'Se învârte roata, apoi și masa.'],
  apa: ['Și paharnicii beau apă.', 'Mâine îmi mulțumiți.', 'Apă. Da, aia transparentă.', 'E ordin, nu sfat.'],
  mina: ['Aia era mina mea. Mersi.', 'Ți-am zis că e pe undeva.'],
  glumesc: ['Ai crezut. Asta doare cel mai tare.', 'Te-am văzut cum zâmbeai.', 'Nimic nu e gratis la masa mea.'],
  propria: ['Asta nu e scrisă de mine.', 'Cine a scris asta?', 'Autorul e la masă și se preface.'],
  timp: ['Gata timpul!', 'Stop! Paharul.', 'Gata. Judecați voi.'],
  bum: ['Eu am zis să vă grăbiți.', 'Bum. Îmi pare rău. Nu prea.', 'Frumos. Cine curăță?'],
  ales: ['Tu! Nu te uita în jur.', 'Am ales.', 'Da, tu. Nu e o greșeală.']
};

// La Suceava hardcore vorbește ca acasă
const REPLICI_SV = {
  inceput: ['Bini ați vinit la Suceava!', 'Amu-i amu! Cini începi?'],
  dormit: ['Dormiți, măi?', 'Sî încălzești berea, măi!'],
  bea: ['Bea, măi, nu ti uita la el!', 'Îi di casî, nu stricî.', 'Aista-i numa’ încălzirea.', 'Nu ti strâmba, că-i bunî.'],
  toti: ['Cu toții, măi!', 'Di la Suceava nu scapî nimeni.'],
  adevar: ['Zî drept, că ti văd!', 'Nu mă minți pi mini.'],
  curaj: ['Hai, măi, nu fi moali!', 'La noi în sat asta-i joacî.'],
  lege: ['Așa-i legea la Suceava!', 'Am zîs. Gata.'],
  virus: ['Valeu, ci-ai pățît?', 'Sî ia, măi, feriți-vî!'],
  joc: ['Atenții, măi, atenții!', 'Hai cî-i ușor.'],
  asteapta: ['Stau, măi, nu mă grăbesc.', 'Zî când ești gata.'],
  shot: ['Numa’ unu’. Deocamdatî.', 'Aista ti ungi la suflet.'],
  cap: ['Pân’ la fund, da’ cu cap!', 'Aiasta-i carti grea, măi.'],
  apa: ['Apî, măi, cî nu-i rușîni.', 'Bea apî, mâni îmi mulțămești.'],
  bum: ['Valeu, ci-o bubuit!', 'Ți-am zîs sî ti grăbești!'],
  timp: ['Gata, măi! Paharu’.']
};
