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
//     joc: '...'       mini-joc, pornește singur: bomba, sticla, reflex, halba, degete, moneda, zar, roata, deborda, alarma, misiune, pacaleala, nuatinge, creste, mesaj
//     final: '...'     ce scrie când se termină mini-jocul
//     intors: '...'    la pacaleala: ce scrie după întorsătură; dupa: 8 = peste câte secunde; tacut: true = fără strigăt
//     pusc: true       la monedă: folosește pușculița, {U} = câte guri s-au strâns; dublu: true = cât ține regula, gurile de pe cărți se dublează
//     odata: true      cel mult o dată pe partidă

// des: cât de des iese categoria (la Shoturi, pe fiecare nivel). oprit: true = oprită din start
const CATEGORII = [
  { id: 'guri', tip: 'bea', desen: 'halba', des: 5, g: 1, nume: 'Iei și dai', despre: 'Cărți scurte. Iei, dai, ciocnești și mergi mai departe.' },
  { id: 'toti', tip: 'toti', desen: 'toti', des: 3, g: 1, nume: 'Toată masa', despre: 'Nu contează cine a tras cartea. Intrați toți.' },
  { id: 'niciodata', tip: 'nici', desen: 'nici', des: 2, g: 1, nume: 'Eu niciodată n-am', despre: 'Cine a făcut-o bea. Poveștile se cer după.' },
  { id: 'vot', tip: 'vot', desen: 'arata', des: 3, g: 1, nume: 'Cine e cel mai', despre: 'Arătați cu degetul sau vă împărțiți în tabere. La egalitate beau toți.' },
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
const FEL = { reflex: 'duel', halba: 'duel', nuatinge: 'capcana', mesaj: 'capcana', pacaleala: 'toti', creste: 'bea', deborda: 'bea', alarma: 'ceas', misiune: 'rol' };
const CARTI = [];
function carte(categorii, t, d, o = {}) {
  const cat = categorii.split(' '), k = CATEGORII.find(x => x.id === cat[0]);
  const tip = o.joc ? FEL[o.joc] || o.joc : /cap la pahar/i.test(d) ? 'cap' : /\bshot/i.test(d) ? 'shot' : k.id === 'timp' && !o.singur ? 'curaj' : k.tip;
  const { ori = 1, ...rest } = o;
  for (let i = 0; i < ori; i++) CARTI.push({ cat, tip, t, d, g: k.g, ...rest, ...(i && { copie: true }) }); // ori: de câte ori e în pachet
}
// Serii: același text, altă completare. La bombă, completarea e titlul
const ARATA = [x => `Cine e cel mai probabil să ${x}? La trei, arătați. Cele mai multe degete: bea {2}.`, { min: 3 }];
const TABERE = [x => `${x} La trei, strigați. Minoritatea bea {2}.`, { min: 3 }];
const NICIODATA = [x => `${x} Cine a făcut-o bea {1}.`];
const INTREBARE = [x => `${x} Răspunzi sau bei {3}.`];
const BOMBA = [() => 'Pe rând, câte un exemplu, fără repetări. La cine explodează bea {3}.', { joc: 'bomba' }];
const BOMBA_SHOT = [() => 'Pe rând, câte un exemplu, fără repetări. La cine explodează bea un shot.', { joc: 'bomba', niv: 1 }];
const BOMBA_CAP = [() => 'Pe rând, câte un exemplu, fără repetări. La cine explodează: cap la pahar.', { joc: 'bomba', niv: 2 }];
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
carte('guri', 'Ghinion', 'Bei {2}.');
carte('guri', 'Mână largă', 'Împarți {3} cui vrei.');
carte('guri', 'Pe degeaba', '{P} bea {2}.');
carte('guri', 'Cinste', 'Ciocnești cu {p}. Beți câte {2}.');
carte('guri', 'Peste masă', 'Ciocnești cu {p} fără să vă ridicați. Nu ajungeți: beți câte {2}.', { poz: 'fata', min: 4 });
carte('guri', 'Schimb cinstit', 'Îi dai {pd} {2}. Primești înapoi {1}.');
carte('guri', 'Delegatul', '{P} alege cine bea {3}.');
carte('guri', 'Sandviș', 'Vecinii tăi din stânga și din dreapta beau câte {1}.', { min: 3 });
carte('guri toti', 'Jumătate de masă', 'Tai masa în două cu mâna. {P} alege ce parte bea {2}.', { min: 5 });
carte('guri toti', 'Lanțul', 'Bei {1} și alegi cine urmează. Tot așa, fără repetări. Cine rămâne la urmă bea {3}.', { g: 2, min: 4 });
carte('guri capcane', 'Prieten la nevoie', 'Bei {4}. Se oferă cineva: ia jumătate. N-ai voie să rogi.', { g: 3, niv: 2 });
carte('guri', 'Pe din două', 'Bei {2} și dai {2}.');
carte('guri', 'Comision', 'Dai {3} cui vrei. Bei și tu {1}.');
carte('guri', 'Pereți subțiri', 'Tu și vecinii din stânga și din dreapta beți câte {2}.', { min: 3 });
carte('guri toti', 'Ședință', 'Toată masa bea {2}.');
carte('guri toti', 'Concediu', 'Toată masa bea {2}. Tu scapi.', { min: 3 });
carte('guri capcane', 'Baftă!', 'Scapi. Cine trage cartea următoare bea dublu.', { min: 3 });
carte('guri toti', 'Eroul', 'Alegi în trei secunde. Bei tu {M} sau restul mesei bea câte {2}.', { niv: 1, min: 3 });
carte('guri vot', 'Cel mai treaz', 'Arăți cine ți se pare cel mai treaz. Bea {3}. Șoferul nu se pune.', { min: 3 });
carte('guri', 'Iei', 'Bei {1}.', { ori: 2 });
carte('guri', 'Iei', 'Bei {2}.', { ori: 2 });
carte('guri', 'Iei', 'Bei {3}.', { g: 2 });
carte('guri', 'Dai', 'Dai {2} cui vrei.', { ori: 2 });
carte('guri', 'Dai', 'Dai {3} cui vrei.', { g: 2 });
carte('guri', 'Dai', 'Alegi doi oameni. Beau câte {2}.', { min: 3 });
carte('guri', 'Dai și iei', 'Dai {3} cui vrei. Bei și tu {1}.');
carte('guri', 'Pasă', '{P} bea {2}.', { ori: 2 });

/* ---------- Toată masa ---------- */
carte('toti jocuri', 'Telepatie', 'La trei, toți arătați 1-5 degete. Cine arată ca tine bea {2}. Nimeni: bei tu {3}.', { min: 3 });
carte('toti', 'Noroc!', 'Toată masa ciocnește și bea {1}. Cine nu se uită în ochi mai bea {1}.');
carte('toti', 'Rândul meu', 'Toată masa bea {2}.');
carte('toti jocuri', 'Cascada', 'Beți toți deodată. Te oprești când vrei. Apoi se poate opri cine e în stânga ta, și tot așa.');
carte('toti', 'În negru', 'Cine poartă ceva negru bea {1}.');
carte('toti', 'Zodii de foc', 'Berbec, Leu și Săgetător beau {2}.');
carte('toti vot', 'Mercur retrograd', 'Votați cea mai toxică zodie. Cine e în zodia aia bea {3}. Nimeni: beți toți {1}.', { min: 3 });
carte('toti', 'Baterie slabă', 'Cine are cea mai mică baterie bea {2}.');
carte('toti capcane', 'În flagrant', 'Cine are acum telefonul în mână bea {3}. Nimeni: beți toți {1}.');
carte('toti', 'Restanțe', 'Cine a avut restanțe bea {1}. Cine n-a avut bea {2}.');
carte('toti', 'Întârziații', 'Cine a ajuns ultimul azi bea {3}.');
carte('toti guri', 'Gazda', 'Gazda împarte {4}. Sunteți în oraș: împarte cine a ales locul.');
carte('toti', 'Paharul plin', 'Cel mai plin pahar bea {2}. Cel mai gol împarte {2}.');
carte('toti capcane', 'Nu eu!', 'Strigați „nu eu!”. Ultima persoană bea {3}.', { min: 3 });
carte('toti capcane', 'Podeaua e lavă', 'Picioarele sus! Ultima persoană bea {2}.', { min: 3 });
carte('toti capcane', 'Tăcere', 'Liniște totală. Cine vorbește sau râde primul bea {3}.');
carte('toti', 'Șoferul', 'Cine conduce azi împarte {3}. Restul beau {1}. Nimeni: beți toți {2}.');
carte('toti', 'Copil unic', 'Cine e singur la părinți împarte {3}. Nimeni: beți toți {1}.');
carte('toti shot', 'Într-un picior', 'Toți într-un picior, cu paharul în mână. Cine cade sau varsă primul: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti timp', 'Brațul de fier', 'Toți țineți paharul cu brațul întins. Cine îl coboară bea {3}. Rezistați toți: bei tu {3}.', { g: 3, niv: 2, min: 3, sec: 45 });
carte('toti', 'Poza de grup', 'Selfie de grup, cât mai urât. Votați cine a ieșit cel mai bine: bea {2}.');
carte('toti capcane shot', 'Un singur cuvânt', 'Fiecare scrie pe telefon un cuvânt despre tine. Se repetă vreunul: bei un shot. Dacă nu: dai un shot.', { g: 3, niv: 1, min: 4 });
carte('toti shot', 'Autostrada', 'Peste câți ani ajunge autostrada la Suceava? La trei, arătați pe degete. Cine arată cel mai puțin: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti shot', 'Plicul', 'Fiecare scrie pe telefon cât pune în plic la nunta ta. Cine pune cel mai puțin: cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('toti timp shot', 'Voluntarul', 'Cine se oferă la cap la pahar? Cineva: restul scapă. Nimeni: beți toți {4}.', { g: 3, niv: 2, sec: 10, singur: true });
carte('toti adevar', 'Timp de ecran', 'Arătați timpul de ecran de azi. Cine are cel mai mult bea {3}. Cine nu arată bea {4}.', { min: 3 });
carte('toti', 'Fumătorii', 'Fumătorii beau 3 guri. Cine fumează chiar acum bea {M}. Vape-ul se pune.', { panaLa: 1 });
carte('toti shot', 'Fumătorii', 'Fumătorii beau 3 guri. Cine fumează chiar acum: cap la pahar. Vape-ul se pune.', { niv: 2 });
carte('toti guri', 'Șogori', 'Ai un șogor la masă? Beți amândoi {M}.');

/* ---------- N-am niciodată ---------- */
carte('niciodata toti', 'Trei degete', 'Pe rând, ziceți „eu niciodată n-am…”. Cine a făcut-o ridică un deget. Primul la trei degete bea {4}.', { g: 3, min: 3 });
carte('niciodata adevar toti', 'Numai eu', 'Zici ceva ce ai făcut numai tu. A mai făcut cineva: bei {3}. Nimeni: restul beau câte {2}.', { g: 2, min: 3 });
carte('niciodata adevar', 'Cu dedicație', 'Ghicești ceva ce a făcut {p}. Nimerești: bea {3}. Greșești: bei tu {3}.', { g: 2 });
serie('niciodata', 'Eu niciodată n-am…', NICIODATA, [
  'Eu niciodată n-am adormit în club.',
  'Eu niciodată n-am trimis un screenshot fix persoanei din el.',
  'Eu niciodată n-am plâns în baie la o petrecere.',
  'Eu niciodată n-am uitat numele cuiva cu care vorbeam.',
  'Eu niciodată n-am mimat versurile unei piese pe care ziceam că o știu.',
  'Eu niciodată n-am căzut pe ringul de dans.',
  'Eu niciodată n-am pus un story ca să-l vadă o singură persoană.',
  'Eu niciodată n-am dat like din greșeală la o poză de acum trei ani.',
  'Eu niciodată n-am scos un ex din block doar ca să văd ce mai face.',
  'Eu niciodată n-am dat ghosting cuiva și apoi like la story.',
  'Eu niciodată n-am adormit înainte să ajungă mâncarea comandată noaptea.'
]);
serie('niciodata picant', 'Eu niciodată n-am…', NICIODATA, [
  'Eu niciodată n-am ieșit cu cineva doar pentru mâncare.',
  'Eu niciodată n-am sărutat pe cineva de la masa asta.',
  'Eu niciodată n-am sărutat pe cineva fără să-i știu numele.',
  'Eu niciodată n-am avut crush pe cineva care era deja într-o relație.',
  'Eu niciodată n-am dat ghosting cuiva care nu merita.',
  'Eu niciodată n-am plecat dimineața pe furiș, înainte să se trezească cineva.'
]);

/* ---------- Cine e cel mai ---------- */
carte('vot', 'Arată cu degetul', 'Cine e cel mai probabil să se lase de muncă și să crească găini? La trei, arătați. Cele mai multe degete: bea {2}.', { min: 3 });
carte('vot', 'Arată cu degetul', 'Cine e cel mai probabil să-i povestească viața șoferului de Bolt? La trei, arătați. Cele mai multe degete: bea {2}.', { min: 3 });
carte('vot picant', 'Cupidon', 'Cu cine te-ar cupla masa? La trei, arătați. Voi doi beți câte {2}.', { min: 4 });
carte('vot adevar', 'Pâra', 'Fiecare își pârăște vecinul din stânga, într-o frază. Alegi fapta cea mai gravă. Cine a făcut-o bea {4}.', { g: 3, min: 4 });
carte('vot toti', 'Mascații', 'Te-au săltat mascații. Fiecare zice pentru ce. Alegi varianta cea mai bună: împarte {3}. Tu bei {1}.', { g: 2, min: 4 });
carte('vot toti', 'Clasamentul', 'Cine ar rezista cel mai mult în pușcărie? Faci clasamentul. Primul împarte {3}, ultimul bea {3}.', { g: 2, min: 4 });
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
  'ajungă să vândă cursuri pe internet',
  'propună un after la 5 dimineața',
  'se împace cu același ex a cincea oară',
  'aducă vorba de sală în cinci minute',
  'piardă avionul din cauza mahmurelii',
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
  'aibă crush pe cineva de la masa asta'
]);

/* ---------- Adevăruri ---------- */
carte('adevar shot', 'Întrebarea mesei', 'Masa îți pune o singură întrebare, cât mai incomodă. Răspunzi sau cap la pahar.', { g: 3, niv: 2 });
carte('adevar', 'Interogatoriul', '{P} te întreabă orice. Răspunzi pe loc sau bei {3}.', { g: 3 });
carte('adevar capcane', 'Paranoia', '{P} îți șoptește o întrebare despre cineva de la masă. Tu zici tare doar numele. Cine vrea să afle întrebarea bea {3}.', { min: 3 });
carte('adevar shot', 'Da sau nu', 'Cinci întrebări rapide de la masă. Răspunzi doar cu da sau nu. Eziți: bei un shot. Le duci: dai un shot.', { g: 3, niv: 1 });
carte('adevar picant', 'Pe bune', 'Un singur pat liber la cabană. Cu cine de la masă îl împarți? Răspunzi sau bei {3}.', { min: 3 });
serie('adevar', 'Adevărul', INTREBARE, [
  'Pe ce ai dat bani la beție și te doare și acum?',
  'Ce ai crezut despre {p} când v-ați cunoscut și n-ai spus niciodată?',
  'Ce te enervează cel mai tare la {p}?',
  'Ce cadou primit ai aruncat sau ai dat mai departe și de la cine era?',
  'Cu cine de la masă n-ai pleca în vacanță două săptămâni?',
  'Ce ai stricat la cineva în casă și ai plecat fără să zici nimic?',
  'Ce salariu ai, în mână?',
  'Cui de la masă nu i-ai împrumuta 1.000 de lei?',
  'Ce boală ai inventat ultima oară ca să nu mergi la muncă și ce făceai de fapt?'
]);
serie('adevar picant', 'Adevărul', INTREBARE, [
  'Care a fost cea mai penibilă întâlnire a ta?',
  'Cărui ex i-ai răspunde pe loc dacă ți-ar scrie în seara asta?',
  'Ce ex al cuiva de la masă n-ai suportat niciodată?'
]);
serie('adevar picant', 'Pe bune', INTREBARE, [
  'Ce red flag uriaș ai ignorat doar fiindcă arăta bine?',
  'Care e cel mai riscant loc în care te-ai combinat cu cineva?',
  'Ce chestie mică ți-a tăiat tot cheful de cineva?',
  'Pe cine ai stalkuit ultima oară și cât de jos ai ajuns pe profil?',
  'Cui i-ai dat ultimul reply la story cu intenții?'
]);

/* ---------- Provocări ---------- */
carte('curaj shot', 'Capacul în pahar', 'Arunci un capac într-un pahar, de la un metru. Ai trei încercări. Nimerești: dai un shot. Ratezi: bei un shot.', { g: 3, niv: 1 });
carte('curaj shot', 'Mesajul', '{P} îți scrie un mesaj. Îl trimiți unui prieten, fără explicații. Refuzi: bei un shot.', { g: 3, niv: 1 });
carte('curaj shot', 'Pe gustate', 'Cu ochii închiși, guști ce îți dă {p}. Ghicești: dai un shot. Greșești: bei un shot.', { g: 3, niv: 1 });
carte('curaj timp', 'Roast', 'Îi faci roast {pd}. Fără corp, familie sau bani. Râde masa: împarți {3}. Liniște: bei {3}.', { g: 3, niv: 1, sec: 60 });
carte('curaj', 'Freestyle', 'Masa bate ritmul. Tu scoți patru versuri despre {p}. Iese: împarți {3}. Te blochezi: bei {3}.', { g: 3, niv: 1 });
carte('curaj shot', 'Imnul manelei', 'Cânți o manea ca pe imn: în picioare, cu mâna pe inimă. Nu vrei: cap la pahar.', { g: 3, niv: 2 });
carte('curaj shot', 'Șase shaorme', 'Zici repede, de trei ori: „Șase shaorme și șapte sosuri, seara, sus în Suceava”. Te încurci: cap la pahar. Îți iese: împarți {4}.', { g: 3, niv: 2 });
carte('curaj timp shot', 'Plank', 'Stai în plank. Ceilalți te fac să râzi, fără atins. Cazi: cap la pahar. Reziști: {p} bea {3}.', { g: 3, niv: 2, sec: 60 });
carte('curaj shot', 'Votul mesei', 'Fiecare propune o provocare. Masa o votează pe cea mai rea. O faci sau cap la pahar.', { g: 3, niv: 2, min: 3 });
carte('curaj timp', 'Accentul', 'Vorbești cu accent de Suceava. Ești din zonă: accent de București. Te scapi: bei {3}. Îți iese: împarți {3}.', { g: 3, niv: 2, sec: 60 });
carte('curaj', 'Toastul', 'Ții un toast de nuntă pentru {p}, cu o fază penibilă și adevărată. Altfel bei {3}.');
carte('curaj', 'Imitația', 'Imiți pe cineva de la masă. Ghicesc: persoana bea {2}. Nu ghicesc: bei tu {2}.', { min: 3 });
carte('curaj', 'La mulți ani!', 'Suni pe cineva și îi cânți „La mulți ani” până la capăt. Altfel bei {3}.', { g: 3 });
carte('curaj timp', 'Anunț pe OLX', 'Vinzi pe OLX {p}: stare, defect ascuns, preț. Râde masa: {p} bea {2}. Liniște: bei tu {2}.', { sec: 30 });
carte('curaj timp', 'Fără muzică', 'Dansezi ca în club, dar fără muzică. Altfel bei {3}.', { g: 3, sec: 20 });
carte('curaj', 'Ruleta din galerie', '{P} zice un număr de la 1 la 30. Arăți poza cu numărul ăla din galerie sau bei {3}.');
carte('curaj', 'Două rele', '{P} îți dă două provocări. Faci una sau bei {3}.', { g: 3 });
carte('curaj picant', 'Agață sticla', 'Agăți o sticlă, ca în club. Masa votează. Nu merge: bei {2}.', { g: 3 });
carte('curaj', 'Ultimele căutări', 'Citești tare ultimele trei căutări de pe Google sau bei {3}.');
carte('curaj', 'Ultimele emoji-uri', 'Arăți ultimele trei emoji-uri și zici la ce ți-au trebuit. Altfel bei {2}.');
carte('curaj', 'Mâine o să', 'Scrii în telefon „Mâine o să” și apeși de zece ori pe cuvântul din mijloc. Citești tare sau bei {3}.');
carte('curaj guri', 'Alarmele', 'Arăți alarmele din telefon. Mai mult de trei pentru aceeași dimineață: bei {3}. Altfel împarți {2}.');
carte('curaj', 'Arheologie', 'Arăți cea mai veche poză cu tine de pe Instagram sau Facebook. Altfel bei {3}.');
carte('curaj', 'Poza de profil', '{P} îți face o poză din cel mai prost unghi. O pui la profil pe WhatsApp până mâine sau bei {4}.', { g: 3, niv: 1 });
carte('curaj timp', 'Bodyguardul', '{P} e bodyguard la club. Îl convingi să te lase înăuntru. Nu intri: bei {3}.', { sec: 30 });
carte('curaj jocuri', 'Tu-dum', 'Faci din gură sunetul a trei aplicații. Cine recunoaște una împarte {1}. Rămâne vreuna: bei {3}.', { g: 3 });
carte('curaj shot', 'Cine răspunde', 'Suni pe cineva care crezi că îți răspunde acum. Răspunde: dai un shot. Nu răspunde: bei un shot.', { g: 3, niv: 1 });
carte('curaj shot', 'Fără mâini', 'Bei un shot fără mâini. Îți iese: dai și tu un shot. Verși: mai bei {2}.', { g: 3, niv: 1 });
carte('curaj noroc', 'Ce șanse sunt?', 'Îi dai {pd} o provocare. La trei, ziceți amândoi un număr de la 1 la 3. Același: o face sau bea {4}. Diferit: bei tu {2}.');
carte('curaj jocuri', 'Cât ceri?', '{P} îți dă o provocare. Zici câte guri ceri, cel mult {M}. Le bea cineva: o faci. Nimeni: bei tu {2}.', { g: 3, niv: 1, min: 3 });
carte('curaj capcane', 'Alibiul', 'Scrii unui prieten: „Zi că am dormit la tine”. Răspunde „ok”: împarți {M}. Întreabă ceva sau tace: bei {3}.', { g: 3, niv: 1 });
carte('curaj reguli shot', 'Facem schimb', 'Schimbi cu {p} ceva de pe voi: șapcă, ceas, hanorac. Cine refuză sau îl dă jos primul bea un shot.', { g: 3, niv: 1, tine: 'joc', lege: 'Doi oameni au făcut schimb de haine sau accesorii. Cine le dă jos primul bea un shot.' });

/* ---------- Jocuri de masă ---------- */
carte('jocuri', 'Piatră, hârtie, foarfecă', 'Joci cu {p}, două din trei. Cine pierde bea {2}.');
carte('jocuri capcane', 'Trădare', 'La trei, tu și {p} strigați „pace” sau „trădare”. Un trădător: bea {3} cine a zis pace. Doi: beți câte {3}. Zero: scăpați.');
carte('jocuri', 'Rima', 'Zici un cuvânt. Pe rând, fiecare zice o rimă. Cine se blochează bea {2}.');
carte('jocuri', 'Lista de la after', '„Am fost la after și am luat o bere.” Pe rând, repetați tot și mai adăugați ceva. Cine greșește bea {2}.');
carte('jocuri timp curaj', 'Fără cuvinte', 'Mimezi cea mai penibilă fază a ta la beție. {P} ghicește. Nu iese: beți câte {2}.', { g: 3, sec: 30 });
carte('jocuri shot', 'Trei din trei', '{P} îți pune trei întrebări despre viața sa. Le știi: dai un shot. Greșești una: bei un shot.', { g: 3, niv: 1 });
carte('jocuri adevar shot', 'Pokerul minciunii', 'Povestești ceva despre tine. {P} zice: adevăr sau minciună. Nimerește: bei un shot. Greșește: bea un shot.', { g: 3, niv: 1 });
carte('jocuri shot', 'Skandenberg', 'Skandenberg cu {p}. Cine pierde bea un shot.', { g: 3, niv: 1 });
carte('jocuri shot', 'Cine clipește', 'Tu și {p} vă uitați în ochi. Cine clipește primul bea un shot.', { g: 3, niv: 1 });
carte('jocuri timp shot', 'Licitația', 'Masa dă o temă. Tu și {p} licitați câte exemple ziceți. Cine oferă mai mult joacă. Iese: dă un shot. Nu iese: bea un shot.', { g: 3, niv: 1, sec: 30 });
carte('jocuri shot toti', 'Paharul din mijloc', 'Fiecare toarnă puțin într-un pahar gol. Piatră, hârtie, foarfecă cu {p}. Cine pierde îl bea sau ia un shot.', { g: 3, niv: 1, min: 3 });
carte('jocuri', 'Versul următor', '{P} cântă un vers și se oprește. Îl continui sau bei {3}.', { g: 3, niv: 1 });
carte('jocuri', 'Șapte bum', 'Numărați pe rând. La 7 și multipli de 7: „bum” și schimbați sensul. Cine greșește bea {3}.', { g: 3, niv: 1 });
carte('jocuri shot', 'Skandenberg de Suceava', 'Skandenberg cu {p}, cu mâna slabă și paharul în cealaltă. Cine pierde sau varsă: cap la pahar.', { g: 3, niv: 2 });
carte('jocuri shot', 'Pariul', 'Pariezi cu {p} pe ceva ce aflați pe loc. Cine pierde: cap la pahar.', { g: 3, niv: 2 });
carte('jocuri', 'Memoria', 'Zici ultimele trei cărți jucate, în ordine. Greșești: bei {3}. Le știi: împarți {3}.', { g: 3, niv: 2 });
carte('jocuri toti', 'Degetul pe pahar', 'Toți cu un deget pe același pahar. La trei, îl țineți sau îl luați, iar tu strigi câte rămân. Ghicești: împarți {3}. Greșești: bei {3}.', { min: 3 });
carte('jocuri toti', 'Douăzeci și unu', 'Numărați pe rând până la 21. Fiecare zice unul, două sau trei numere. Cine ajunge la 21 bea {3}.', { min: 3 });
carte('jocuri curaj', 'Voce de știri', 'Tu și {p} citiți mesaje din telefon cu voce de știri. Cine râde primul bea {3}.', { g: 3 });
carte('jocuri toti', 'Numărătoarea', 'Numărați până la câți sunteți, fiecare când vrea. Doi deodată: beau câte {2}. Altfel, bea {2} cine zice ultimul număr.', { min: 4 });
carte('jocuri toti', 'Contact vizual', 'Capul în jos. La trei, vă uitați fix la cineva. Vi se întâlnesc privirile: beți amândoi {2}.', { g: 1, min: 4 });
carte('jocuri capcane', 'Interviu rapid', 'Îi pui {pd} întrebări rapide. Zice „da” sau „nu”: bea {3}. Rezistă: bei tu {3}.', { sec: 30 });
carte('jocuri', 'Cap, umeri, brichetă', 'O brichetă între tine și {p}. Masa strigă „cap”, „umeri”, voi le atingeți. La „brichetă”, cine n-o prinde bea {3}.', { min: 3 });
carte('jocuri toti', 'Galeria', 'Piatră, hârtie, foarfecă, doi câte doi. Cine pierde trece în galeria adversă. Cine pierde finala bea {3}, cu tot cu galerie.', { g: 3, min: 4 });
carte('jocuri shot', 'Același gând', 'Masa zice o categorie. La trei, tu și {p} strigați un exemplu. Trei încercări. Vă iese: dați câte un shot. Nu iese: beți câte un shot.', { g: 3, niv: 1, min: 3 });
carte('jocuri vot', 'Suspectul', 'Închizi ochii. Masa alege pe cineva. Pui trei întrebări cu da sau nu. Ghicești: bea {3}. Greșești: bei tu {3}.', { min: 4 });
carte('jocuri curaj', 'Meme pe sec', 'Descrii un meme cât mai sec. Cine îl recunoaște împarte {2}. Nimeni: bei {3}.', { min: 3 });

/* ---------- Bombă și cronometru ---------- */
carte('timp', 'Berile', '7 mărci de bere, fără să te uiți pe masă! Altfel bei {3}.', { g: 2, sec: 10, singur: true });
carte('timp', 'Filme românești', '5 filme românești de după 2010! Altfel bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'Rap și trap', '7 rapperi sau trapperi români! Altfel bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp curaj', 'Față de piatră', 'Stai serios. Ceilalți te fac să râzi, fără atins. Râzi: bei {3}. Reziști: împarți {3}.', { sec: 30 });
carte('timp curaj', 'Fără ăăă', 'Masa îți dă un subiect. Vorbești fără „ăăă” și fără pauze. Altfel bei {3}.', { sec: 30 });
carte('timp', 'Playlist de manele', '4 titluri de manele! Altfel bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'La mulți ani', '3 zile de naștere de la masă! Altfel bei {3}.', { g: 2, min: 4, sec: 15, singur: true });
carte('timp picant', 'Foștii', '3 foști sau foste de-ale mesei! Altfel bei {3}.', { g: 2, niv: 1, min: 4, sec: 12, singur: true });
carte('timp', 'Aplicațiile tale', '10 aplicații din telefonul tău, fără să te uiți! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Piese de Inna', '4 piese de Inna! Altfel bei {3}.', { g: 2, sec: 15, singur: true });
carte('timp', 'Abandonate', '5 seriale începute și neterminate! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Sinonime', '7 feluri de a zice că cineva e beat! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Leacuri', '6 leacuri pentru mahmureală! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp', 'Patru complimente', '4 complimente pentru {p}, dar nu despre cum arată! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp picant', 'În pat', '4 lucruri pe care nu vrei să le auzi în pat! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp adevar', 'Ultimele mesaje', 'Ultimii 4 oameni cărora le-ai scris! Verificăm în telefon. Altfel bei {3}.', { g: 2, sec: 10, singur: true });
carte('timp', 'Shaorma cu de toate', '9 lucruri care intră într-o shaorma! Altfel bei {3}.', { g: 2, sec: 12, singur: true });
carte('timp toti capcane', 'Alarma', 'Vorbiți normal până sună alarma. Cine vorbește atunci bea {3}. Tăceați toți: beți câte {2}.', { g: 2, min: 3, joc: 'alarma' });
carte('timp capcane', 'Fără ceas', 'Închizi ochii. Zici „stop” în ultimele cinci secunde: împarți {4}. Altfel bei {3}.', { g: 2, sec: 30 });
carte('timp jocuri guri', 'Troc', 'Ai {4} de băut. Găsește pe cineva care le ia de bunăvoie, în schimbul a orice. Altfel le bei tu.', { g: 2, min: 3, sec: 30 });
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
carte('noroc guri', 'Sticla', 'Spre cine arată bea {3}.', { g: 2, joc: 'sticla', final: 'Bei {3}.' });
carte('noroc guri', 'Sticla darnică', 'Spre cine arată împarte {4}.', { g: 2, joc: 'sticla', final: 'Împarți {4}.' });
carte('noroc adevar', 'Sticla curioasă', 'Spre cine arată răspunde la o întrebare sau bea {3}.', { g: 2, joc: 'sticla', final: 'Răspunzi la o întrebare sau bei {3}.' });
carte('noroc toti', 'Sticla salvatoare', 'Spre cine arată scapă. Restul beau {2}.', { g: 2, min: 3, joc: 'sticla', final: 'Scapi. Restul beau {2}.' });
carte('noroc shot', 'Dai sau iei', 'Ies eu: dai un shot. Iese paharul: bei un shot.', { niv: 1, joc: 'moneda', fete: [['DAI!', 'Dai un shot cui vrei tu.'], ['IEI!', 'Shotul e al tău. Noroc!']] });
carte('noroc shot toti', 'Voi sau eu', 'Ies eu: restul mesei bea un shot. Iese paharul: bei tu un shot.', { niv: 1, min: 3, joc: 'moneda', fete: [['SCAPI!', 'Toată masa bea un shot, în afară de tine.'], ['IEI!', 'Shotul e doar al tău. Noroc!']] });
carte('noroc guri', 'Zarul', 'Bei câte guri arată zarul. Iese 1: scapi și împarți 6 guri.', { niv: 1, joc: 'zar' });
carte('noroc guri', 'Zarul altuia', '{P} bea câte guri arată zarul. Iese 1: bei tu 6 guri.', { niv: 1, joc: 'zar', altul: true });
carte('noroc shot', 'Roata Paharnicului', 'Ce iese, aia faci.', { niv: 1, joc: 'roata' });
carte('noroc guri', 'Tot sau nimic', 'Ies eu: împarți {4}. Iese paharul: bei {4}.', { niv: 1, joc: 'moneda', fete: [['DAI!', 'Împarți {4} cum vrei tu.'], ['IEI!', 'Bei {4}, în ritmul tău.']] });
carte('noroc shot', 'Sticla cu shot', 'Spre cine arată bea un shot.', { niv: 1, joc: 'sticla', final: 'Bei un shot.' });
carte('noroc shot', 'Sticla de Suceava', 'Spre cine arată: cap la pahar.', { niv: 2, joc: 'sticla', final: 'Cap la pahar!' });
carte('noroc picant', 'Sticla picantă', 'Spre cine arată te agață cu o replică. A mers: bei tu {2}. N-a mers: bea celălalt om {2}.', { g: 2, joc: 'sticla', final: 'Ai o singură replică să agăți cine a tras cartea. A mers: bea {2}. N-a mers: bei tu {2}.' });
carte('noroc capcane shot', 'Ruleta cu apă', '{P} amestecă trei păhărele: două cu apă, unul cu vodcă. Bei unul. Masa nu ghicește ce a fost: dai un shot.', { niv: 1 });
carte('noroc shot', 'Bei sau riști', 'Bei {3} sau arunci moneda. Ies eu: scapi. Iese paharul: bei un shot.', { niv: 1, joc: 'moneda', risc: true, fete: [['SCAPI!', 'Ai riscat bine. Nu bei nimic.'], ['SHOT!', 'Ai riscat, ai pierdut. Bei un shot.']] });
carte('noroc shot', 'Numărul tău', 'Alegi un număr de la 1 la 6. Iese: toți ceilalți, cap la pahar. Nu iese: bei {4}.', { niv: 2, joc: 'zar', simplu: true });
carte('noroc guri', 'Pușculița', 'Arunci moneda. Ies eu: scapi și pușculița crește. Iese paharul: bei {U}.', { pusc: true, ori: 4, joc: 'moneda', fete: [['CREȘTE!', 'Scapi. Acum sunt {U} în pușculiță.'], ['IEI!', 'Ai golit pușculița.']] });
carte('noroc capcane', 'Dă pe dinafară', 'Halba se umple. Atingi la timp: împarți gurile. Dă pe dinafară: le bei tu.', { g: 2, joc: 'deborda' });

/* ---------- Capcane ---------- */
carte('capcane reguli shot', 'Notificarea', 'Telefoanele pe masă, cu ecranul în sus. Prima notificare bea un shot.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Telefoanele jucătorilor stau pe masă, cu ecranul în sus. Prima persoană care primește o notificare bea un shot.' });
carte('capcane shot', 'Cuvântul strecurat', '{P} îți dă un cuvânt ciudat. Îl strecori în discuție. Te prind: bei un shot. Nu te prind: dai un shot.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Cine a tras cartea are un cuvânt secret de strecurat. E prins: bea un shot. Nu e prins: dă un shot.' });
carte('capcane shot', 'Schimb de pahare', 'Schimbi paharul cu cine vrei. Apoi amândoi: cap la pahar.', { g: 3, niv: 2 });
carte('capcane roluri', 'Misiune secretă', 'Restul închid ochii, tu afli misiunea. O faci fără să se prindă cineva: împarți {4}. Nu iese: bei {3}.', { g: 3, min: 3, tine: 'tura', lege: 'Cineva are o misiune secretă. Dacă îi iese, împarte {4}. Dacă nu, bea {3}.', joc: 'misiune' });
carte('capcane', 'Cu voce tare', 'Cine a citit asta cu voce tare bea {2}. Nimeni: beți toți {2}.', { g: 1 });
carte('capcane', 'Mâna pe pahar', 'Cine are paharul în mână bea {2}. Cine tocmai l-a pus jos bea {3}.', { g: 1 });
carte('capcane', 'Ultimul cuvânt', 'Cine vorbește ultimul înainte de cartea următoare bea {3}.', { g: 1 });
carte('capcane toti', 'Nu vă uitați', 'Nu vă uitați spre {p}! Cine s-a uitat bea {2}.', { g: 1, poz: 'fata', min: 3 });
carte('capcane', 'Nu vă gândiți', 'Nu vă gândiți la ex. Cine s-a gândit bea {2}.', { g: 1 });
carte('capcane', 'Fără întrebări', 'Cine pune o întrebare până la cartea următoare bea {2}.', { g: 1 });
carte('capcane', 'Recidiva', 'Cine a băut la cartea dinainte mai bea {2}. Nimeni: beți toți {2}.', { g: 1 });
carte('capcane guri', 'Karma', 'Cine a dat altcuiva de băut la ultimele trei cărți bea {3}. Nimeni: dai tu {3}.', { g: 1 });
carte('capcane', 'Nu stau mult', 'Cine a zis azi „nu stau mult” bea {3}.', { g: 1 });
carte('capcane guri', 'Râs scump', 'Bei {3}. Cine râde cât bei tu bea tot {3}.', { g: 1 });
carte('capcane jocuri', 'Minți repede', 'Pui fiecăruia o întrebare rapidă. Toți trebuie să mintă. Cine zice adevărul sau ezită bea {2}.', { min: 3 });
carte('capcane reguli', 'Te mănâncă nasul', 'Cine își atinge fața sau părul bea {1}.', { g: 1, tine: 'tura', lege: 'Cine își atinge fața sau părul bea {1}.' });
carte('capcane reguli', 'Cuvântul secret', '{P} își astupă urechile. Restul alegeți un cuvânt pe care îl zice des. De câte ori îl zice, bea {1}.', { min: 3, tine: 'tura', lege: 'Cineva are un cuvânt secret. De câte ori îl zice, bea {1}, fără explicații.' });
carte('capcane reguli', 'Fantoma', '{P} nu există. Cine îi vorbește sau îi răspunde bea {1}.', { g: 1, min: 3, tine: 'tura', lege: 'Fantoma nu există. Cine îi vorbește, îi răspunde sau îi râde la glume bea {1}.' });
carte('capcane reguli', 'Nu te cheamă', 'Nu răspunzi la numele tău. De câte ori răspunzi, bei {1}.', { g: 1, tine: 'tura', lege: 'Cine a tras cartea nu răspunde la numele propriu. De câte ori răspunde sau întoarce capul, bea {1}.' });
carte('capcane reguli', 'High five', 'Cine bate palma cu tine bea {2}.', { g: 1, tine: 'tura', lege: 'Cine bate palma cu cine a tras cartea bea {2}.' });
carte('capcane toti', 'Lăcomia', 'La trei, toți arătați 1-5 degete. Cine arată cel mai mult bea atâtea guri. Locul doi împarte câte a arătat.', { niv: 1, min: 3 });
carte('capcane guri', 'Pisica din sac', 'Alegi acum: bei {2} sau, la cartea următoare, bei cât cine bea cel mai mult.', { g: 1, niv: 1 });
carte('capcane guri', 'Datoria', 'Numeri cărțile la care nu bei. La final bei câte o gură de fiecare, cel mult {M}.', { niv: 1, min: 4, tine: 'tura', lege: 'Cine a tras cartea numără cărțile la care n-a băut. La finalul turei bea câte o gură pentru fiecare, cel mult {M}.' });
carte('capcane shot reguli', 'Shotul orfan', 'Torni un shot și îl lași la vedere. Îl bea cine zice primul „noroc”.', { niv: 1, tine: 'joc', lege: 'Prima persoană care zice „noroc” bea shotul de pe masă. Apoi regula cade.', pana: 'până zice cineva „noroc”' });
carte('capcane adevar', 'Recunoaște', 'Cine a sărit peste o gură azi recunoaște și bea {1}. Cine tace și e dat de gol bea {4}.', { g: 1, niv: 1 });
carte('capcane shot', 'Te provoc', 'Provoci pe cineva la cap la pahar. Acceptă: îl faci și tu. Refuză: bea {4}, iar tu scapi.', { g: 3, niv: 2 });
carte('capcane shot reguli', 'Termenul', 'Când îți vine iar rândul, comparați paharele. Cel mai plin: cap la pahar.', { niv: 2, tine: 'tura', lege: 'Când se termină tura, comparați paharele. Cine are cel mai mult: cap la pahar.' });
carte('capcane shot', 'Cine urmează?', 'Cine a făcut ultimul cap la pahar alege cine urmează. Nimeni încă: începi tu.', { niv: 2 });
carte('capcane reguli shot', 'Fiecare picătură', 'Cine varsă pe masă: cap la pahar.', { g: 1, niv: 2, tine: 'joc', lege: 'Cine varsă pe masă: cap la pahar.' });
carte('capcane toti', 'Ciocniți!', 'Toată lumea ciocnește cu toată lumea. Hai noroc!', { g: 1, odata: true, dupa: 12, joc: 'pacaleala', intors: 'Am zis să ciocniți, nu să beți. Cine a băut mai bea {3}.' });
carte('capcane toti', 'Fermoarul', 'Cuiva de la masă i s-a desfăcut fermoarul.', { g: 1, odata: true, dupa: 8, joc: 'pacaleala', intors: 'Era totul în regulă. Cine și l-a verificat bea {2}. Cine s-a uitat la altcineva bea {3}.' });
carte('capcane toti', 'Ultimii ochi închiși', 'Toată lumea închide ochii. Cine îi deschide ultimul împarte {4}.', { min: 3, odata: true, dupa: 8, tacut: true, joc: 'pacaleala', intors: 'Citești asta: ai scăpat, taci. Cine deschide ochii ultimul bea {4}.' });
carte('capcane toti', 'Fiecare cât vrea', 'La trei, arătați pe degete câte guri vreți să beți, de la 1 la 5.', { g: 1, min: 3, odata: true, dupa: 10, joc: 'pacaleala', intors: 'Cine a arătat cel mai puțin bea {4}. Restul scapă.' });
carte('capcane toti', 'Repede!', 'Primul „eu!” strigat împarte {4}. Acum!', { g: 1, odata: true, dupa: 5, joc: 'pacaleala', intors: 'Cine a strigat bea {3}. Cine a tăcut scapă.' });
carte('capcane toti', 'Spectacolul', '{P} bea {3}. Toată lumea se uită.', { g: 1, min: 3, odata: true, dupa: 9, joc: 'pacaleala', intors: 'Cine s-a uitat bea {2}. {P} scapă.' });
carte('capcane shot', 'Shotul tău', 'Bei un shot. Toarnă-l.', { g: 3, niv: 1, odata: true, dupa: 12, joc: 'pacaleala', intors: 'Îl bea cine a râs primul de tine. Nimeni: îl dai cui vrei.' });
carte('capcane shot', 'Sentința', 'Alegi cine face cap la pahar. Zi numele tare.', { g: 3, niv: 2, min: 3, odata: true, dupa: 10, joc: 'pacaleala', intors: 'Persoana numită scapă și alege pe altcineva. Te poate alege și pe tine.' });
carte('capcane guri', 'Ce ochi are?', 'Zici ce culoare au ochii cuiva, fără să te uiți. Nimerești: bea {3}. Greșești: bei tu {3}.', { g: 1 });
carte('capcane guri', 'Fără un cuvânt', 'Dai {3} cui vrei. Le bea fără un cuvânt: bei și tu {3}.', { g: 1 });
carte('capcane guri', 'Contestație', 'Dai {2} cui vrei. Le bea sau te provoacă la piatră, hârtie, foarfecă. Cine pierde bea {4}.', { g: 1 });
carte('capcane guri', 'Recunoștința', 'Alegi cine scapă. Restul beau câte {2}. Cine a scăpat zice dacă bei și tu {4}.', { g: 1, min: 4 });
carte('capcane guri adevar', 'Răfuială veche', 'Dai {3} cuiva pentru ceva ce ți-a făcut. Povestești ce. Masa îi ține partea: bei tu {3}.', { min: 3 });
carte('capcane guri', 'Foc orb', 'Închizi ochii, numeri până la cinci și arăți. Masa se poate feri. Cine e în dreptul degetului bea {3}. Nimeni: bei tu {3}.', { g: 1, min: 3 });
carte('capcane guri', 'Ricoșeu', 'Arăți cine bea {3}.', { g: 1, min: 3, odata: true, dupa: 8, joc: 'pacaleala', intors: 'Bea {3} persoana din stânga celei arătate.' });
carte('capcane guri jocuri', 'Bulgărele', 'Zici „unu” și arăți pe cineva. Zice „doi”, arată pe altcineva și tot așa. Cine ajunge la {M} le bea.', { min: 3 });
carte('capcane toti', 'Ai un mesaj', 'Cine s-a uitat la telefonul propriu bea {3}.', { g: 1, odata: true, joc: 'mesaj' });
carte('capcane roluri', 'Blestemul', 'Ai blestemul. Când apare iar, bei {2} și îl dai mai departe. A treia oară, cine îl are bea {4}.', { min: 3, tine: 'joc', lege: 'Când apare Blestemul, cine îl are bea {2} și îl dă cui vrea. A treia oară bea {4} și blestemul moare.', unic: 'blestem', pana: 'până lovește a treia oară', blestem: true });
carte('capcane', 'Bun venit', 'Bună seara, dragii mei, ce frumos că ne-am strâns. Numărul de jos crește până atinge cineva ecranul. Atâtea guri bei.', { g: 1, odata: true, joc: 'creste' });
carte('capcane', 'Câmp minat', 'Bei {1}. Am ascuns o mină în pachet. Explodează peste câteva cărți.', { g: 1, min: 3, mina: true });
carte('capcane', 'Nu atinge ecranul', 'Nimeni nu atinge ecranul 15 secunde. Cine îl atinge bea {3}.', { ori: 2, joc: 'nuatinge', final: 'Cine a tras cartea împarte {2}.', prins: 'Cine a atins bea {3}.' });

/* ---------- Reguli ---------- */
carte('reguli', 'Fără nume', 'Fără nume! Poreclele merg. Cine zice un nume bea {1}.', { tine: 'joc', lege: 'Fără nume! Poreclele merg. Cine zice un nume bea {1}.' });
carte('reguli', 'Mâna proastă', 'Beți doar cu mâna cu care nu scrieți. Cine uită mai bea {1}.', { tine: 'joc', lege: 'Beți doar cu mâna cu care nu scrieți. Cine uită mai bea {1}.' });
carte('reguli capcane', 'Fără da și nu', 'Cine zice „da” sau „nu” bea {1}.', { tine: 'tura', lege: 'Cine zice „da” sau „nu” bea {1}.' });
carte('reguli', 'Mersi, șefu’', 'Înainte să beți, ziceți „mersi, șefu’”. Cine uită mai bea {1}.', { tine: 'joc', lege: 'Înainte să bea, fiecare îi zice Paharnicului „mersi, șefu’”. Cine uită mai bea {1}.' });
carte('reguli', 'Doar cu cotul', 'Arătați doar cu cotul, nu cu degetul. Cine greșește bea {1}.', { tine: 'joc', lege: 'Arătați doar cu cotul, nu cu degetul. Cine greșește bea {1}.' });
carte('reguli', 'Fără înjurături', 'Cine înjură bea {1}.', { tine: 'tura', lege: 'Cine înjură bea {1}.' });
carte('reguli', 'Telefoane jos', 'Cine ia telefonul în mână fără să i-o ceară o carte bea {2}.', { tine: 'joc', lege: 'Cine își ia telefonul în mână fără să i-o ceară o carte bea {2}.' });
carte('reguli toti', 'Amnistie', 'Cad toate regulile, rolurile și bolile. Ciocniți și beți câte {1}.', { amnistie: true });
carte('reguli shot', 'Nimeni nu pleacă', 'Cine se ridică primul de la masă: cap la pahar. Apoi regula cade.', { g: 3, niv: 2, tine: 'tura', lege: 'Nimeni nu se ridică de la masă. Prima persoană care se ridică: cap la pahar și regula cade.' });
carte('reguli', 'Regula ta', 'Faci o regulă pentru toată masa. Cine o încalcă bea {1}.', { tine: 'joc', lege: 'Regula inventată la masă. Cine o încalcă bea {1}.', multe: true, ori: 2 });
carte('reguli', 'Regulă personală', 'Faci o regulă doar pentru {p}. De câte ori o încalcă, bea {1}.', { tine: 'tura', lege: 'Cine a primit regula personală o respectă. Când o încalcă, bea {1}.' });
carte('reguli capcane', 'Fără „gen”', 'Cine zice „gen”, „efectiv” sau „practic” bea {1}.', { tine: 'joc', lege: 'Cine zice „gen”, „efectiv” sau „practic” bea {1}.' });
carte('reguli capcane', 'Fără „bea”', 'Cine zice „bea”, „bei” sau „beau” bea {1}. Și când citește cartea.', { tine: 'tura', lege: 'Nimeni nu mai zice „bea”, „bei” sau „beau”, nici când citește cartea. Cine scapă unul bea {1}.' });
carte('reguli capcane', 'Fără engleză', 'Cine scapă un cuvânt în engleză bea {1}. Și „ok” se pune.', { tine: 'tura', lege: 'Niciun cuvânt în engleză, nici „ok”, nici „sorry”. Cine scapă unul bea {1}.' });
carte('reguli capcane', 'Regula secretă', 'Șoptești {pd} o regulă secretă. Cine o încalcă bea {1}. Cine o ghicește împarte {3} și regula cade.', { g: 2, min: 3, tine: 'tura', lege: 'E o regulă secretă pe masă. Cine o încalcă bea {1}. Cine o ghicește împarte {3} și regula cade.' });
carte('reguli', 'Fără comentarii', 'Cine se plânge de o pedeapsă mai bea {1}.', { tine: 'joc', lege: 'Cine se plânge de o pedeapsă mai bea {1}.' });
carte('reguli', 'Fără muncă', 'Cine pomenește de muncă, facultate sau șefi bea {1}.', { tine: 'joc', lege: 'Cine pomenește de muncă, facultate sau șefi bea {1}.' });
carte('reguli', 'Taxă de baie', 'Cine se ridică de la masă bea {1} când se întoarce.', { tine: 'joc', lege: 'Cine se ridică de la masă bea {1} când se întoarce, și de la baie.' });
carte('reguli', 'Turnătorul', 'Prinzi pe cineva că încalcă o regulă: împarți {1}. Acuzi degeaba: bei {1}.', { min: 3, tine: 'joc', lege: 'Prinzi pe cineva că încalcă o regulă: împarți {1}. Acuzi degeaba: bei {1}.', cere: true });
carte('reguli capcane', 'Sună telefonul', 'Al cui telefon sună sau vibrează bea {1}. Aveți voie să vă sunați.', { tine: 'joc', lege: 'Al cui telefon sună sau vibrează bea {1}. E voie să vă sunați între voi.' });
carte('reguli', 'Paharul în mână', 'Cine pune paharul jos bea {1}.', { tine: 'tura', lege: 'Cine pune paharul jos bea {1}.' });
carte('reguli', 'Jos regula', 'Alegi o regulă, un rol sau o boală și o scoți din joc.', { cere: true });
carte('reguli curaj shot', 'Jurământ', 'Masa alege ceva ce juri că nu faci: să te lauzi, să fumezi, să-i scrii lui ex. O faci: cap la pahar.', { g: 3, niv: 2, min: 3, tine: 'joc', lege: 'Cine a jurat nu are voie să-și calce jurământul. Dacă îl calcă: cap la pahar.' });
carte('reguli capcane', 'Marfă furată', 'Cine ia ceva din mâna ta bea {1}.', { min: 3, tine: 'joc', lege: 'Cine ia ceva din mâna persoanei cu marfa furată bea {1}.' });
carte('reguli toti', 'Inflația', 'Toate gurile de pe cărți sunt duble, cel mult {M}.', { niv: 1, tine: 'tura', lege: 'Gurile de pe cărți sunt deja dublate, până la cel mult {M}.', dublu: true });

/* ---------- Roluri ---------- */
carte('roluri reguli', 'Să trăiți!', 'Ești primarul. Cine îți vorbește fără „să trăiți” bea {2}.', { niv: 2, tine: 'tura', lege: 'Cine îi vorbește primarului fără „să trăiți” bea {2}.' });
carte('roluri reguli', 'Șeful degetului', 'Când vrei, pui pe furiș degetul mare pe masă. Toți te imită. Ultima persoană bea {1}.', { min: 3, tine: 'joc', lege: 'Când șeful degetului pune degetul mare pe masă, toți îl imită. Ultima persoană bea {1}.' });
carte('roluri', 'Ești la bar', 'Torni pentru toată masa. Cine își toarnă singur bea {1}.', { tine: 'tura', lege: 'Cine e la bar toarnă pentru toată lumea. Cine își toarnă singur bea {1}.' });
carte('roluri', 'Frate de băut', 'Tu și {p} sunteți frați de băut. Bea unul, bea și celălalt.', { min: 3, tine: 'joc', lege: 'Frații de băut: orice primește unul de băut, bea și celălalt. O carte nouă de frați îi desparte.', unic: 'frate', pana: 'până la altă carte de frați' });
carte('roluri', 'Frate la alegere', 'Îți alegi un frate de băut. Bea unul, bea și celălalt.', { min: 3, tine: 'joc', lege: 'Frații de băut: orice primește unul de băut, bea și celălalt. O carte nouă de frați îi desparte.', unic: 'frate', pana: 'până la altă carte de frați' });
carte('roluri', 'Frate de ocazie', 'Tu și {p} sunteți frați o tură. Bea unul, bea și celălalt.', { min: 3, tine: 'tura', lege: 'Frații de ocazie: orice primește unul de băut, bea și celălalt.' });
carte('roluri', 'Free pass', 'Păstrezi cartea. O singură dată, zici „free pass” și scapi de orice.', { tine: 'joc', lege: 'Free pass: cine îl are scapă o singură dată de orice carte sau pedeapsă. Apoi se scoate din listă.', pana: 'până îl folosești, o singură dată', multe: true, bilet: true, ori: 2 });
carte('roluri capcane', 'Reverse', 'Păstrezi cartea. O singură dată, zici „reverse” și bea cine ți-a dat.', { tine: 'joc', lege: 'Reverse: o singură dată, cine îl are întoarce băutura la cine i-a dat-o. Apoi se scoate din listă.', pana: 'până îl folosești, o singură dată', bilet: true });
carte('roluri capcane', 'Question master', 'Cine îți răspunde la orice întrebare bea o gură.', { tine: 'joc', lege: 'Cine îi răspunde lui Question master la orice întrebare bea o gură.', unic: 'qm', pana: 'până trage altcineva Question master' });
carte('roluri capcane', 'Question master', 'Cine îți răspunde la orice întrebare bea o gură. Titlul e doar al tău.', { tine: 'joc', lege: 'Cine îi răspunde lui Question master la orice întrebare bea o gură.', unic: 'qm', pana: 'până trage altcineva Question master' });
carte('roluri reguli', 'VAR', 'La orice ceartă pe reguli decizi tu. Cine te contrazice bea {1}.', { min: 3, tine: 'joc', lege: 'La orice ceartă pe reguli decide cine e la VAR. Cine contrazice bea {1}.' });
carte('roluri reguli', 'DJ', 'Tu alegi muzica. Cine comentează bea {1}.', { tine: 'joc', lege: 'Muzica o alege DJ-ul. Cine comentează piesa sau cere alta bea {1}.' });
carte('roluri', 'Paratrăsnet', '{P} bea în locul tău tot ce primești.', { g: 2, min: 3, tine: 'tura', lege: 'Paratrăsnetul bea tot ce primește cine a tras cartea.' });
carte('roluri toti', 'Main character', 'Când bei, toată masa te aplaudă. Cine nu aplaudă bea {1}.', { min: 3, tine: 'tura', lege: 'De câte ori bea personajul principal, toată masa aplaudă. Cine nu aplaudă bea {1}.' });
carte('roluri capcane', 'Meduza', 'Cine se uită în ochii tăi bea {1}.', { min: 3, tine: 'tura', lege: 'Cine se uită în ochii Meduzei bea {1}.' });
carte('roluri', 'Purtător de cuvânt', 'Taci. {P} vorbește în locul tău. Scoți un cuvânt: bei {1}.', { min: 3, tine: 'tura', lege: 'Cine a tras cartea tace, iar purtătorul de cuvânt vorbește în locul lui. La fiecare cuvânt scăpat bea {1}.' });
carte('roluri guri', 'Țap ispășitor', 'Fiecare îți poate pasa o dată {1}. Când îți vine iar rândul, împarți {M}.', { g: 3, niv: 1, min: 3, tine: 'tura', lege: 'Fiecare îi poate pasa o dată {1} țapului ispășitor. Când îi vine iar rândul, țapul împarte {M}.' });
carte('roluri capcane', 'Preț pe cap', 'Cine te face să râzi împarte {1}, iar tu bei {1}. De fiecare dată.', { min: 3, tine: 'tura', lege: 'Cine face să râdă persoana cu preț pe cap împarte {1}, iar persoana bea {1}. De fiecare dată.' });

/* ---------- Boli ---------- */
carte('boli capcane shot', 'Modul silențios', 'Nu scoți niciun sunet. Masa încearcă să te scape. Cedezi: cap la pahar.', { g: 3, niv: 2, tine: 'tura', lege: 'Cine e pe silențios nu scoate niciun sunet. Dacă cedează: cap la pahar.' });
carte('boli', 'Boala patronului', 'Vorbești despre tine la persoana a treia. Uiți: bei {1}.', { g: 2, tine: 'tura', lege: 'Cine are boala patronului vorbește despre sine la persoana a treia. De câte ori uită, bea {1}.' });
carte('boli', 'Boala ardelenească', '{P} vorbește cu accent ardelenesc. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar cu accent ardelenesc. Când uită, bea {1}.' });
carte('boli', 'Boala ecoului', '{P} repetă ultimul cuvânt din tot ce zici tu. Uită: bea {1}.', { tine: 'tura', lege: 'Ecoul repetă ultimul cuvânt din tot ce spune cine a tras cartea. Când uită, bea {1}.' });
carte('boli', 'Boala ASMR', '{P} vorbește doar în șoaptă. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar în șoaptă, ca într-un video ASMR. Când uită, bea {1}.' });
carte('boli curaj', 'Boala comentatorului', 'Când bea cineva, comentezi ca la meci. Uiți: bei {1}.', { tine: 'tura', lege: 'Cine are boala comentează ca la meci de câte ori bea cineva. Când uită, bea {1}.' });
carte('boli', 'Boala manelei', 'Termini orice frază cu „viața mea”. Uiți: bei {1}.', { tine: 'tura', lege: 'Cine are boala termină fiecare frază cu „viața mea”. Când uită, bea {1}.' });
carte('boli', 'Boala bucureșteană', '{P} vorbește ca la București: „decât”, „frățică”. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar ca la București, cu „decât” și „frățică”. Când uită, bea {1}.' });
carte('boli', 'Boala corporatistă', '{P} vorbește ca la birou: „ne aliniem”, „revin cu detalii”. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala bagă în fiecare frază ceva de birou, ca „ne aliniem”. Când uită, bea {1}.' });
carte('boli', 'Boala ChatGPT', '{P} începe orice răspuns cu „Ce întrebare bună!”. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala începe orice răspuns cu „Ce întrebare bună!”. Când uită, bea {1}.' });
carte('boli curaj', 'Boala Autotune', '{P} cântă tot ce are de zis. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala cântă tot ce are de zis. Când uită, bea {1}.' });
carte('boli', 'Boala T-Rex', '{P} stă cu coatele lipite de corp, și când bea. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala stă cu coatele lipite de corp, și când bea. Când le dezlipește, bea {1}.' });
carte('boli', 'Boala conspirației', '{P} termină orice frază cu „și asta nu vor ei să știi”. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala termină orice frază cu „și asta nu vor ei să știi”. Când uită, bea {1}.' });
carte('boli picant', 'Boala geloziei', 'Când {p} vorbește cu altcineva, întrebi „și ăsta cine mai e?”. Uiți: bei {1}.', { min: 3, tine: 'tura', lege: 'Cine are boala face o criză de gelozie de câte ori persoana iubită vorbește cu altcineva. Când uită, bea {1}.' });
carte('boli', 'Boala întrebărilor', '{P} vorbește doar în întrebări. Uită: bea {1}.', { tine: 'tura', lege: 'Cine are boala vorbește doar în întrebări. La fiecare frază normală bea {1}.' });
carte('boli capcane', 'Boala molipsitoare', 'Tușești de două ori înainte să vorbești. Uiți: bei {1}. Cine râde de tine ia boala.', { min: 3, tine: 'tura', lege: 'Cine are boala tușește de două ori înainte să vorbească. Când uită, bea {1}. Cine râde ia boala în schimb.' });
carte('boli', 'Boala netului prost', '{P} răspunde la orice după trei secunde. Se grăbește: bea {1}.', { tine: 'tura', lege: 'Cine are net prost răspunde la orice cu trei secunde întârziere. Când răspunde prea repede, bea {1}.' });

/* ---------- Shoturi ---------- */
carte('shot', 'Fără strâmbat', 'Bei un shot cu {p}. Cine se strâmbă primul mai bea {1}.', { niv: 1 });
carte('shot jocuri toti', 'Shot la licitație', 'Licitezi un shot, de la {1} la {M}. Cine oferă cel mai mult bea gurile și dă shotul. Nimeni: bei tu un shot.', { niv: 1, min: 4 });
carte('shot roluri', 'Shot în buzunar', 'Ai un shot de dat, cui vrei, când vrei. Îl mai ai la final: îl bei tu.', { niv: 1, min: 3, tine: 'joc', lege: 'Cineva are un shot în buzunar și îl poate da oricui, oricând. Dacă îi rămâne la final, îl bea.', pana: 'până îl dai cuiva', bilet: true });

/* ---------- Cu mâna pe telefon ---------- */
carte('atins', 'Duel de reflexe', 'Tu contra {p}. Când se face galben, atingeți. Cine pierde bea {2}.', { poz: 'fata', ori: 3, joc: 'reflex' });
carte('atins', 'Umple halba', 'Tu contra {p}. Apăsați cât de repede puteți. Cine umple ultimul bea {2}.', { poz: 'fata', ori: 3, joc: 'halba' });
carte('atins noroc', 'Degetul', 'Puneți câte un deget pe ecran, cel mult 5 odată. Aleg unul: bea {3}.', { ori: 3, joc: 'degete', final: 'Pe tine te-am ales. Bei {3}.' });

/* ---------- Picant ---------- */
carte('picant timp', 'Ochi în ochi', 'Tu și {p} vă uitați în ochi. Cine râde sau se uită în altă parte bea {2}.', { sec: 20 });
carte('picant curaj', 'Bio de Tinder', '{P} îți face un bio de Tinder. Masa votează. Ți se potrivește: bei {2}. Nu: bea {2} cine l-a făcut.', { min: 3 });
carte('picant vot adevar', 'Tiparul', 'Descrii ultima persoană cu care ai fost, în trei cuvinte. Ți se potrivește vreunul și ție: bei {3}. Nu: împarți {3}.', { min: 3 });
carte('picant adevar', 'Mesaj netrimis', 'Zici un mesaj pe care n-ai avut curaj să-l trimiți, fără nume. Masa ghicește cui: bei {3}. Nu ghicește: împarți {3}.', { g: 3, min: 3 });

const CARTEA_APEI = { tip: 'apa', cat: ['apa'], t: 'Pauză de apă', d: 'Toată lumea bea un pahar de apă.' };
const CARTEA_MINEI = { tip: 'mina', cat: ['capcane'], g: 3, joc: 'mina', t: 'Mina!', d: 'Ai călcat pe mină. Bei {3}.' };
const BLESTEMUL = { tip: 'capcana', cat: ['capcane'], g: 2, t: 'Blestemul', d: 'Cine are blestemul bea {2} și îl dă mai departe.' };
const BLESTEMUL_FINAL = { tip: 'capcana', cat: ['capcane'], g: 3, t: 'Blestemul, final', d: 'Cine are blestemul bea {4}. Apoi blestemul moare.', gata: 'blestem' };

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
