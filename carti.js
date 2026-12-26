// Toate cărțile și replicile jocului. Aici adaugi, schimbi sau ștergi texte.
//
// carte(pachet, tip, titlu, text, opțiuni)
//   În text:
//     {1} {2} {3}  câte guri se beau ("o gură", "2 guri"); se schimbă după „Cât de tare să torn?”
//     {p}          cineva din cerc, la întâmplare: "persoana din fața ta", "a doua persoană din dreapta"
//     {P}          la fel, cu literă mare, pentru început de propoziție
//     {pd}         la fel, cui?: "persoanei din fața ta", "celei de-a doua persoane din dreapta"
//   Opțiuni:
//     poz: 'fata'   {p} e mereu cine stă în față
//     min: 3        apare doar de la 3 oameni în sus
//     sec: 15       cronometru de 15 secunde; pornește la butonul Start
//     singur: true  cronometrul pornește singur, după ce apucați să citiți (la întrebările rapide)
//     ture: 2       cartea devine lege și ține 2 ture întregi
//     lege: '...'   cum scrie legea în listă, unde nu se mai știe cine e „tu”
//     joc: '...'    mini-joc, pornește singur: bomba, cartof, sticla, reflex, halba, degete
//     final: '...'  ce scrie când se termină mini-jocul

const PACHETE = [
  { id: 'clasic', tip: 'bea', nume: 'Încălzire', despre: 'Bei, împarți, arăți cu degetul. Bun de început, merge cu oricine.' },
  { id: 'jocuri', tip: 'joc', nume: 'Jocuri', despre: 'Bombă, sticlă, cronometru, fazan. Pornesc singure, voi doar jucați.' },
  { id: 'atins', tip: 'duel', nume: 'Cu mâna pe telefon', despre: 'Dueluri pe ecran, cartof fierbinte, degetul. Doar dacă ajungeți toți la telefon.' },
  { id: 'adevar', tip: 'adevar', nume: 'Adevăruri', despre: 'Primești o întrebare. Răspunzi sincer sau bei.' },
  { id: 'curaj', tip: 'curaj', nume: 'Provocări', despre: 'Imitații, toasturi, dans fără muzică. O faci sau bei.' },
  { id: 'haos', tip: 'lege', nume: 'Legi și viruși', despre: 'Reguli care rămân câteva ture. Cine uită de ele bea.' },
  { id: 'picant', tip: 'picant', nume: 'Picant', despre: 'Flirt și povești de cuplu. Pentru când vă știți bine.' }
];

const NIVELURI = [
  { nume: 'Lejer', stare: 'calm', despre: 'Cel mult 2 guri pe carte. Pentru începutul serii sau dacă aveți tărie în pahar.' },
  { nume: 'Normal', stare: 'clip', despre: 'De obicei 2 sau 3 guri pe carte. Gândit pentru bere și vin.' },
  { nume: 'Zdravăn', stare: 'beat', despre: 'O gură în plus la fiecare carte. Doar cu bere și cu apă pe masă.' }
];

const CARTI = [];
const carte = (p, tip, t, d, o) => CARTI.push({ p, tip, t, d, ...o });
const serie = (lista, fa) => lista.forEach(fa);

/* ---------- Încălzire ---------- */
carte('clasic', 'bea', 'Ghinion', 'Ți-am turnat {2}. Bea și nu întreba de ce.');
carte('clasic', 'bea', 'Mână largă', 'Îți dau {3} de împărțit. Le dai cui vrei tu.');
carte('clasic', 'bea', 'Pe degeaba', '{P} bea {2}. N-a făcut nimic, dar așa am eu chef.');
carte('clasic', 'bea', 'Ochit, turnat', '{P} bea {3}. Tu doar privești.');
carte('clasic', 'bea', 'Cinste', 'Ciocnești cu {p}. Beți câte {2}.');
carte('clasic', 'bea', 'Vecini de pahar', 'Bei {2} împreună cu {p}. Fără comentarii.');
carte('clasic', 'bea', 'Peste masă', 'Ciocnești cu {p}, fără să vă ridicați. Dacă nu ajungeți, beți câte {2}.', { poz: 'fata', min: 4 });
carte('clasic', 'bea', 'Schimb cinstit', 'Îi dai {pd} {2}. Primești înapoi {1}.');
carte('clasic', 'bea', 'Delegatul', '{P} hotărăște cine bea {3}. Poți fi chiar tu.');
carte('clasic', 'bea', 'Sandviș', 'Persoana din stânga și cea din dreapta ta beau câte {1}. Tu scapi.', { min: 3 });
carte('clasic', 'bea', 'Jumătate de masă', 'De la tine spre stânga, până la persoana din față, toată lumea bea {1}.', { min: 5 });
carte('clasic', 'bea', 'Lanțul', 'Bei {1}. Apoi bea {1} {p}, care alege pe altcineva să bea tot {1}.', { min: 3 });
carte('clasic', 'bea', 'Bancul', 'Spune un banc. Dacă nu râde nimeni, bei {2}. Dacă râde cineva, împarți {3}.');
carte('clasic', 'bea', 'Dobândă', 'Bei {1} acum sau {3} când îți vine rândul iar. Alege.');
carte('clasic', 'bea', 'Piatră, hârtie, foarfecă', 'Joci cu {p}, două din trei. Cine pierde bea {2}.');
carte('clasic', 'bea', 'Par sau impar', 'Tu și {p} arătați câteva degete deodată. Sumă pară: bei tu {2}. Impară: bea cealaltă persoană.');
carte('clasic', 'bea', 'Trădare', 'Alegi pe cineva care să bea {2}. Persoana aleasă îți dă înapoi {1}.');
carte('clasic', 'bea', 'Scutire', 'Azi te iert. Nu bei nimic, ba chiar împarți {2}.');
carte('clasic', 'bea', 'Ghicitul', 'Te gândești la un număr de la 1 la 10. {P} are o singură încercare. Dacă nimerește, bei {4}. Dacă nu, bea cine a ghicit {1}.');
carte('clasic', 'bea', 'Avocatul', '{P} are de băut {3}. Ai un minut să convingi masa să ierte pedeapsa.', { min: 3, sec: 60 });
carte('clasic', 'bea', 'Martorul', '{P} spune ceva adevărat despre tine. Dacă greșește, bea {2}. Dacă nimerește, bei tu.');

carte('clasic', 'toti', 'Noroc!', 'Toată lumea ciocnește și bea {1}. Cine nu se uită în ochi când ciocnește mai bea {1}.');
carte('clasic', 'toti', 'Rândul meu', 'Fac cinste. Toată lumea bea {2}, în cinstea Paharnicului.');
carte('clasic', 'toti', 'Cascada', 'Toată lumea începe să bea odată cu tine, cu înghițituri mici. Te oprești când vrei. Abia apoi se poate opri cine e în stânga ta, și tot așa.');
carte('clasic', 'toti', 'Ochelari', 'Cine poartă ochelari bea {1}. Cine i-a uitat acasă bea {2}.');
carte('clasic', 'toti', 'În negru', 'Cine poartă ceva negru bea {1}.');
carte('clasic', 'toti', 'Zodii de foc', 'Berbec, Leu și Săgetător beau {2}. Restul se uită superior.');
carte('clasic', 'toti', 'Zodii de apă', 'Rac, Scorpion și Pești beau {2}. Au voie să se supere.');
carte('clasic', 'toti', 'Baterie slabă', 'Cine are cea mai mică baterie la telefon bea {2}.');
carte('clasic', 'toti', 'Pierdut în spațiu', 'Cine s-a uitat ultima oară la telefonul propriu bea {2}. Ăsta din mijloc e al meu, nu se pune.');
carte('clasic', 'toti', 'Bacalaureat', 'Cine a picat măcar un examen bea {1}. Cine le-a luat pe toate bea {2}, de invidie.');
carte('clasic', 'toti', 'Întârziații', 'Cine a ajuns ultimul în seara asta bea {3}.');
carte('clasic', 'toti', 'Gazda', 'Gazda împarte {4}. Dacă sunteți în oraș, împarte cine a ales locul.');
carte('clasic', 'toti', 'Paharul plin', 'Cine are cel mai mult în pahar bea {2}. Cine are cel mai puțin împarte {2}.');
carte('clasic', 'toti', 'Nasul!', 'Ultima persoană care își atinge nasul bea {2}. Acum!', { min: 3 });
carte('clasic', 'toti', 'Podeaua e lavă', 'Ultima persoană care ridică picioarele de pe podea bea {2}.', { min: 3 });
carte('clasic', 'toti', 'Tăcere', 'Liniște totală. Cine vorbește sau râde primul bea {3}.');
carte('clasic', 'toti', 'Șoferul', 'Cine conduce în seara asta primește aplauze, nu alcool. Restul bea {1}.');
carte('clasic', 'toti', 'Frați și surori', 'Toată masa: câte o gură pentru fiecare frate sau soră pe care îi ai.');

serie([
  'să ajungă pe o insulă pustie și să-i placă', 'să plângă la o nuntă', 'să uite unde a parcat',
  'să adoarmă pe canapea în seara asta', 'să mănânce shaorma la 4 dimineața', 'să se mute la țară și să crească găini',
  'să cheltuie tot salariul în prima zi', 'să ajungă la televizor', 'să se certe cu GPS-ul',
  'să râdă când nu trebuie', 'să vorbească o oră cu un taximetrist', 'să piardă telefonul în propria mână'
], x => carte('clasic', 'toti', 'Arată cu degetul', `La trei, fiecare arată spre cine e cel mai probabil ${x}. Cine strânge cele mai multe degete bea {2}.`, { min: 3 }));

serie([
  'Mare sau munte?', 'Câini sau pisici?', 'Mici sau shaorma?', 'Vară sau iarnă?', 'Sarmale sau ciorbă de burtă?',
  'Bere sau vin?', 'Mesaj sau apel?', 'Cu ceapă sau fără?', 'Dimineață sau noapte?', 'Pizza cu ananas: da sau nu?'
], x => carte('clasic', 'toti', 'Asta sau aia', `${x} La trei, toată lumea strigă. Cine rămâne în minoritate bea {2}.`, { min: 3 }));

serie([
  'N-am adormit niciodată în autobuz.', 'N-am trimis niciodată un mesaj persoanei greșite.',
  'N-am mințit niciodată că sunt pe drum când eram încă în pat.', 'N-am plâns niciodată la un film de animație.',
  'N-am uitat niciodată numele cuiva cu care vorbeam.', 'N-am mimat niciodată versurile unei piese pe care ziceam că o știu.',
  'N-am mâncat niciodată ceva căzut pe jos.', 'N-am căzut niciodată pe scări în public.',
  'N-am zis niciodată „ajung în 5 minute” fără să fi ieșit din casă.', 'N-am râs niciodată la o ședință serioasă.',
  'N-am salutat niciodată pe cineva care, de fapt, saluta pe altcineva.', 'N-am făcut niciodată poză la mâncare înainte s-o mănânc.'
], x => carte('clasic', 'toti', 'N-am niciodată', `${x} Cine a făcut-o bea {1}.`));

/* ---------- Jocuri ---------- */
serie([
  [10, '5 mărci de bere'], [15, '7 județe din România'], [20, '10 capitale europene'], [12, '5 feluri de brânză'],
  [15, '6 feluri de ciorbă sau supă'], [15, '5 filme românești'], [15, '4 cuvinte care rimează cu „pahar”'],
  [10, '3 poezii de Eminescu'], [12, '6 lucruri care se găsesc la piață'], [15, '5 trupe românești']
], ([sec, x]) => carte('jocuri', 'ceas', 'Contra cronometru', `Numește ${x}. Eu număr. Nu reușești la timp, bei {3}.`, { sec, singur: true }));
carte('jocuri', 'ceas', 'Față de piatră', 'Ții o față serioasă 30 de secunde. Ceilalți fac orice, dar fără să te atingă. Dacă râzi, bei {3}.', { sec: 30 });
carte('jocuri', 'ceas', 'Fără ăăă', 'Vorbești 30 de secunde despre castraveți. Fără „ăăă” și fără pauze, altfel bei {3}.', { sec: 30 });

serie([
  'mărci de mașini', 'lucruri din frigider', 'ce găsești într-o geantă', 'cuvinte care apar în manele', 'orașe din România',
  'lucruri pe care le zice bunica', 'cocktailuri și băuturi', 'mâncăruri de la nuntă', 'scuze ca să nu ieși din casă',
  'motive să întârzii', 'personaje din desene animate', 'lucruri care miros urât'
], x => carte('jocuri', 'bomba', x[0].toUpperCase() + x.slice(1), 'Bombă! Fiecare zice câte un exemplu, pe rând, spre stânga, fără repetiții. La cine explodează bea {3}.', { joc: 'bomba' }));

for (let i = 0; i < 4; i++)
  carte('atins', 'cartof', 'Cartoful fierbinte', 'Ia telefonul în mână. Faci ce scrie, atingi ecranul și îl dai în stânga. La cine se frige cartoful bea {3}.',
    { joc: 'cartof', final: 'S-a fript! Cine ține telefonul bea {3}.' });

carte('jocuri', 'sticla', 'Sticla', 'Învârt sticla. Spre cine arată bea {3}.', { joc: 'sticla', final: 'Spre cine arată sticla bea {3}.' });
carte('jocuri', 'sticla', 'Sticla darnică', 'Învârt sticla. Spre cine arată împarte {4}.', { joc: 'sticla', final: 'Spre cine arată sticla împarte {4}.' });
carte('jocuri', 'sticla', 'Sticla curioasă', 'Învârt sticla. Spre cine arată îți răspunde sincer la o întrebare sau bea {3}.', { joc: 'sticla', final: 'Spre cine arată sticla îți răspunde la o întrebare sau bea {3}.' });
carte('jocuri', 'sticla', 'Sticla și cu tine', 'Învârt sticla. Bei {2} împreună cu persoana spre care arată.', { joc: 'sticla', final: 'Tu și persoana arătată beți câte {2}.' });

for (let i = 0; i < 3; i++) {
  carte('atins', 'duel', 'Duel de reflexe', 'Tu contra {p}. Fiecare are jumătatea lui de ecran. Când se face galben, loviți. Cine pierde bea {2}.', { joc: 'reflex', poz: 'fata' });
  carte('atins', 'duel', 'Umple halba', 'Tu contra {p}. Apăsați cât de repede puteți pe jumătatea voastră. Cine umple halba ultimul bea {2}.', { joc: 'halba', poz: 'fata' });
  carte('atins', 'degete', 'Degetul', 'Puneți câte un deget pe ecran și țineți-l acolo, cel mult 5 odată. Aleg eu unul, care bea {3}.', { joc: 'degete', final: 'Pe tine te-am ales. Bei {3}.' });
}

carte('jocuri', 'joc', 'Bâz', 'Numărați pe rând de la 1. La 7, la multipli de 7 și la numere cu 7 spuneți „bâz”. Cine greșește bea {2}.');
carte('jocuri', 'joc', 'Fazan', 'Jucați o tură de fazan. Tu începi. Cine rămâne fără cuvinte bea {2}.');
carte('jocuri', 'joc', 'Rima', 'Spui un cuvânt. Pe rând, spre stânga, fiecare zice o rimă. Cine se blochează bea {2}.');
carte('jocuri', 'joc', 'Povestea', 'Spui un cuvânt. Fiecare repetă tot și mai adaugă unul. Cine greșește bea {2}.');
carte('jocuri', 'joc', 'Țară, oraș, munte', 'Strigi o literă. Prima persoană care spune o țară, un oraș și un munte cu ea împarte {3}.', { min: 3 });
carte('jocuri', 'joc', 'Două minciuni', 'Spui trei lucruri despre tine, dintre care unul adevărat. Cine nu-l ghicește bea {1}. Dacă ghicesc toți, bei {3}.');
carte('jocuri', 'joc', 'Mima', 'Mimezi un film. {P} are 30 de secunde să ghicească. Dacă nu iese, beți câte {2}.', { sec: 30 });

/* ---------- Adevăruri ---------- */
serie([
  'Care e cea mai proastă minciună pe care ai spus-o la muncă sau la școală?',
  'Care e cel mai scump lucru inutil pe care l-ai cumpărat?',
  'Ce obicei ai doar când nu te vede nimeni?',
  'Care a fost cea mai penibilă întâlnire a ta?',
  'Ce piesă asculți și nu recunoști față de nimeni?',
  'Ce crezi că zic ceilalți despre tine când pleci de la masă?',
  'Ce n-ai recunoscut niciodată față de părinți?',
  'Cu cine de la masă ai face schimb de viață o săptămână?',
  'Ce impresie ți-a făcut {p} când v-ați cunoscut?',
  'Ce te enervează la {p}? Un singur lucru, spus frumos.',
  'Când ai mințit ultima oară și pe cine?',
  'Care e cel mai jenant lucru din camera ta acum?',
  'Ce ai face dacă ai fi {p} pentru o zi?',
  'Cine de la masă ar rezista cel mai puțin într-un film de groază?',
  'De ce ai râs ultima oară deși n-aveai voie?',
  'Ce sfat bun ai primit și n-ai ascultat?',
  'Care e cel mai prost cadou primit și de la cine?',
  'Ce faci mult mai prost decât lași să se creadă?',
  'Cu cine de la masă n-ai pleca în vacanță două săptămâni?',
  'Ce ai spart, ai pierdut sau ai stricat fără să recunoști?'
], x => carte('adevar', 'adevar', 'Adevărul', `${x} Răspunzi sau bei {3}.`));
carte('adevar', 'adevar', 'Interogatoriul', '{P} îți pune orice întrebare. Răspunzi sau bei {3}.');
carte('adevar', 'adevar', 'Întrebare la schimb', 'Tu și {p} vă puneți câte o întrebare. Cine nu răspunde bea {3}.');

/* ---------- Provocări ---------- */
carte('curaj', 'curaj', 'Toastul', 'Ții un toast pentru {p}, ca la nuntă, cu cel puțin trei minciuni. Altfel bei {3}.');
carte('curaj', 'curaj', 'Imitația', 'Imiți pe cineva de la masă. Dacă ghicesc ceilalți, bea persoana imitată {2}. Dacă nu, bei tu.', { min: 3 });
carte('curaj', 'curaj', 'La mulți ani!', 'Suni pe cineva din agendă și îi cânți „La mulți ani”, deși nu e ziua lui. Altfel bei {3}.');
carte('curaj', 'curaj', 'Telemarketing', 'Ai 30 de secunde să vinzi un obiect de pe masă. {P} hotărăște dacă îl cumpără. Dacă nu, bei {2}.', { sec: 30 });
carte('curaj', 'curaj', 'Fără muzică', 'Dansezi 20 de secunde fără muzică. Altfel bei {3}.', { sec: 20 });
carte('curaj', 'curaj', 'Flamingo', 'Stai într-un picior, cu ochii închiși, 20 de secunde. Dacă pici, bei {2}.', { sec: 20 });
carte('curaj', 'curaj', 'De-a-ndoaselea', 'Spui alfabetul invers, de la Z la M. Dacă te încurci, bei {2}.');
carte('curaj', 'curaj', 'Ultima poză', 'Arăți ultima poză din galerie. Altfel bei {3}.');
carte('curaj', 'curaj', 'Poza de grup', 'Faceți o poză de grup cu cele mai urâte fețe. Cine a ieșit bine bea {2}.');
carte('curaj', 'curaj', 'Știrile de la ora 5', 'Povestești ce ai făcut azi ca la știrile de la ora 5. Dacă nu râde nimeni, bei {2}.');
carte('curaj', 'curaj', 'Genuflexiuni', 'Faci 10 genuflexiuni în timp ce cânți ceva. Altfel bei {3}.');
carte('curaj', 'curaj', 'Oglinda', '{P} îți copiază fiecare gest timp de 20 de secunde. Cine râde primul bea {2}.', { sec: 20 });
carte('curaj', 'curaj', 'Bucătarul', 'Descrii ce e în paharul tău ca un critic de lux. Masa votează: slab, bei {2}.');
carte('curaj', 'curaj', 'Sculptura', '{P} te pune într-o poziție de statuie. Rezisți 30 de secunde sau bei {2}.', { sec: 30 });
carte('curaj', 'curaj', 'Dublajul', 'Alegi doi oameni de la masă și le faci dublajul 30 de secunde. Altfel bei {3}.', { sec: 30, min: 3 });
carte('curaj', 'curaj', 'La ordin', 'Faci ce îți cere {p}, cât timp nu te ridici de pe scaun. Altfel bei {3}.');
carte('curaj', 'curaj', 'Persoana a treia', 'Vorbești despre tine la persoana a treia. De câte ori uiți, bei {1}.', { ture: 1, lege: 'Cine a tras cartea vorbește despre sine la persoana a treia. De câte ori uită, bea {1}.' });

/* ---------- Legi și viruși ---------- */
carte('haos', 'lege', 'Fără nume', 'Nimeni nu mai spune pe nume nimănui. Cine greșește bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Mâna stângă', 'Toată lumea bea doar cu stânga. Cine uită mai bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Fără da și nu', 'Nu se mai zice „da” și „nu”. Cine greșește bea {1}.', { ture: 2 });
carte('haos', 'lege', 'Sănătate, paharnice!', 'Înainte să bea, fiecare îmi spune „Sănătate, paharnice!”. Cine uită mai bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Șeful degetului', 'Tu ești la putere. Când pui degetul mare pe masă, ultima persoană care te imită bea {1}.', { ture: 3, min: 3, lege: 'Când șeful pune degetul mare pe masă, ultima persoană care îl imită bea {1}.' });
carte('haos', 'lege', 'Întrebătorul', 'Tu întrebi. Cine îți răspunde la o întrebare bea {1}.', { ture: 2, lege: 'Cine îi răspunde întrebătorului la o întrebare bea {1}.' });
carte('haos', 'lege', 'Fără arătat', 'Nimeni nu mai arată cu degetul. Se arată cu cotul. Cine greșește bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Fără înjurături', 'Cine înjură bea {1}. Mult noroc.', { ture: 3 });
carte('haos', 'lege', 'Telefoane jos', 'Cine pune mâna pe telefonul propriu bea {2}.', { ture: 4 });
carte('haos', 'lege', 'Legea ta', 'Inventezi o lege pentru toată masa. Cine o încalcă bea {1}.', { ture: 3, lege: 'Legea inventată la masă. Cine o încalcă bea {1}.' });
carte('haos', 'lege', 'Frați de pahar', 'Tu și {p} sunteți legați: când bea unul, bea și celălalt.', { ture: 2, min: 3, lege: 'Când bea un frate de pahar, bea și celălalt.' });
carte('haos', 'lege', 'Ucenicul', 'O tură întreagă torni tu pentru toată lumea. Eu mă odihnesc.', { ture: 1, lege: 'Ucenicul toarnă pentru toată lumea.' });
carte('haos', 'lege', 'Amnistie', 'Iert pe toată lumea. Toate legile de pe masă cad. Ciocniți și beți câte {1}.', { amnistie: true });
carte('haos', 'virus', 'Virusul ardelenesc', '{P} vorbește doar cu accent ardelenesc. Când uită, bea {1}.', { ture: 2, lege: 'Cine are virusul vorbește doar cu accent ardelenesc. Când uită, bea {1}.' });
carte('haos', 'virus', 'Virusul ecou', '{P} repetă ultimul cuvânt din tot ce spui tu. Când uită, bea {1}.', { ture: 1, lege: 'Ecoul repetă ultimul cuvânt al celui care a tras cartea. Când uită, bea {1}.' });
carte('haos', 'virus', 'Virusul politicos', '{P} face un compliment înainte să vorbească. Când uită, bea {1}.', { ture: 2, lege: 'Cine are virusul face un compliment înainte să vorbească. Când uită, bea {1}.' });
carte('haos', 'virus', 'Virusul șoptit', '{P} are voie doar să șoptească. Când uită, bea {1}.', { ture: 1, lege: 'Cine are virusul doar șoptește. Când uită, bea {1}.' });
carte('haos', 'virus', 'Virusul pisicii', 'Miauni de câte ori bea cineva. Când uiți, bei {1}.', { ture: 1, lege: 'Pisica miaună de câte ori bea cineva. Când uită, bea {1}.' });
carte('haos', 'virus', 'Virusul maneaua', 'Termini fiecare frază cu „viața mea”. Când uiți, bei {1}.', { ture: 1, lege: 'Cine are virusul termină fiecare frază cu „viața mea”. Când uită, bea {1}.' });

/* ---------- Picant ---------- */
serie([
  'Cine de la masă are cel mai frumos zâmbet?',
  'Ce te cucerește imediat la cineva?',
  'Care e cel mai ciudat loc în care te-ai sărutat?',
  'Care e cea mai proastă replică de agățat pe care ai folosit-o?',
  'Ce te face să fugi de la o primă întâlnire?',
  'Pe cine ai urmărit cel mai mult pe internet fără să recunoști?',
  'Care e cel mai lung mesaj trimis cuiva și regretat a doua zi?',
  'Ce vedetă ți-ar strica relația?'
], x => carte('picant', 'picant', 'Pe șleau', `${x} Răspunzi sau bei {3}.`));
serie([
  'N-am ieșit niciodată cu cineva doar pentru mâncare.', 'N-am avut niciodată o poveste de vacanță.',
  'N-am scris niciodată cuiva „dormi?” după miezul nopții.', 'N-am sărutat niciodată pe cineva al cărui nume nu-l știam.',
  'N-am trimis niciodată un mesaj picant persoanei greșite.', 'N-am făcut niciodată o obsesie pentru cineva de la muncă sau de la școală.'
], x => carte('picant', 'picant', 'N-am niciodată', `${x} Cine a făcut-o bea {1}.`));
serie([
  'să scrie unei foste relații în seara asta', 'să se îndrăgostească într-o săptămână',
  'să se căsătorească la Las Vegas', 'să aibă pe cineva drag chiar la masa asta'
], x => carte('picant', 'picant', 'Arată cu degetul', `La trei, fiecare arată spre cine e cel mai probabil ${x}. Cine strânge cele mai multe degete bea {2}.`, { min: 3 }));
carte('picant', 'picant', 'Ochi în ochi', 'Tu și {p} vă uitați în ochi 20 de secunde. Cine râde sau se uită în altă parte bea {2}.', { sec: 20 });
carte('picant', 'picant', 'Complimentul', '{P} primește de la tine un compliment care n-are legătură cu aspectul. Dacă roșește, bea {2}.');
carte('picant', 'picant', 'Agață sticla', 'Arăți cum agăți pe cineva, dar pe o sticlă de pe masă. Dacă masa zice că nu merge, bei {2}.');
carte('picant', 'picant', 'Stegulețul roșu', 'Recunoști un defect de-al tău din relații. Masa votează: dacă e grav, bei {2}.');
carte('picant', 'sticla', 'Sticla picantă', 'Învârt sticla. Spre cine arată îți face un compliment îndrăzneț sau beți câte {2}.', { joc: 'sticla', final: 'Persoana arătată îți face un compliment îndrăzneț sau beți câte {2}.' });

/* Iese singură, la fiecare 15 cărți */
const CARTEA_APEI = { tip: 'apa', t: 'Pauză de apă', d: 'Acum torn apă. Toată lumea bea un pahar întreg. Serios, eu am grijă de voi.' };

/* Sarcinile din Cartoful fierbinte: scurte, se fac în câteva secunde */
const CARTOF = [
  'Numește 3 lucruri galbene.', 'Spune o rimă la „varză”.', 'Fă ca o găină.', 'Numește 3 râuri din România.',
  'Numără invers de la 10.', 'Spune 3 nume cu litera M.', 'Cântă un vers din orice.', 'Numește 3 lucruri care se lipesc.',
  'Spune o scuză pentru că n-ai răspuns la telefon.', 'Fă cu ochiul la două persoane.', 'Numește 4 legume.',
  'Spune numele tău invers.', 'Imită o alarmă de mașină.', 'Numește 3 țări cu plajă.', 'Salută ca un președinte.',
  'Spune 3 lucruri din baie.', 'Fă un compliment cuiva din dreapta.', 'Numește 3 dulciuri din copilărie.',
  'Spune „capra calcă piatra” de două ori.', 'Numește 3 filme cu mașini.', 'Aplaudă de 5 ori deasupra capului.',
  'Spune o vorbă de-a bunicii.', 'Numește 3 lucruri care fac „bip”.', 'Zi un animal cu litera R.',
  'Imită un gospodar supărat.', 'Numește 3 lucruri pe care nu le spui la un interviu.', 'Spune 3 orașe cu litera B.',
  'Arată cel mai bun dans din umeri.', 'Numește 3 lucruri rotunde.', 'Inventează un nume de trupă.',
  'Spune ce ai mâncat azi, dar cu groază.', 'Numește 3 fructe cu coajă.', 'Fă un zgomot de tractor.', 'Numește 3 personaje de basm.'
];

/* ---------- Ce zice Paharnicul ---------- */
const REPLICI = {
  acasa: ['Eu împart cărțile, eu torn. Voi faceți ce zic.', 'Bine ați venit la masa mea.', 'Puneți-mă în mijloc și strângeți-vă în cerc.'],
  inceput: ['Să începem. Cine are curaj trage prima carte.', 'Paharele sus, cărțile jos. Cine începe?'],
  urmeaza: ['Mai departe, spre stânga.', 'Următoarea victimă, din stânga.', 'Cine urmează? Nu vă ascundeți.', 'Trage o carte. Nu mușcă.', 'Pe care o vrei?', 'Rândul merge la stânga.', 'Hai, că am turnat deja.'],
  dormit: ['Hai, că se încălzește berea.', 'Mai jucăm sau dormim?', 'Eu am toată noaptea. Berea, nu.', 'Alo? Cine e la rând?'],
  bea: ['Torn eu, bei tu.', 'Să-ți fie de bine.', 'Ăsta e din partea casei.', 'Până la fund nu e nevoie.', 'Eu doar îmi fac meseria.'],
  toti: ['Toată lumea, cu mine!', 'Aici nu scapă nimeni.', 'Paharele sus!', 'Asta e pentru toată masa.'],
  adevar: ['Mie nu-mi scapă nimic.', 'Mă prind dacă minți.', 'Te ascult.', 'Rămâne între noi și toată masa.'],
  curaj: ['Aici se văd caracterele.', 'Eu aș face-o.', 'Curaj! Sau pahar.', 'N-o să râd. Prea tare.'],
  duel: ['Eu sunt arbitrul.', 'Pariez pe cine are paharul gol.', 'Luptă dreaptă, vă rog.'],
  lege: ['Așa poruncesc eu!', 'De azi, asta e legea.', 'Scris, semnat, băut.'],
  virus: ['Hopa, molipsitor.', 'Pentru asta nu am leac. Am vin.', 'Se ia prin ciocnit.'],
  joc: ['Asta îmi place.', 'Atenție, mă uit la voi.', 'Cine greșește știe ce urmează.'],
  asteapta: ['Luați-vă timp. Pornesc când ziceți voi.', 'Zi când ești gata.', 'Pregătiți-vă, eu aștept.', 'Apasă Start și încep să număr.'],
  ceas: ['Pregătește-te, acuș dau startul.', 'Citește repede. Pornesc ceasul.', 'Gata? Eu sunt gata.'],
  bomba: ['Citiți repede, că o aprind!', 'Pregătiți-vă. Eu plec.', 'Cine începe? Acuș o aprind.'],
  cartof: ['Frige! Ia-l tu!', 'Abia l-am scos din cuptor.'],
  degete: ['Aleg eu. Fără supărare.', 'Să văd degetele.'],
  picant: ['Vai, vai, vai.', 'Eu mă uit în altă parte.', 'Acum devine interesant.'],
  apa: ['Și paharnicii beau apă.', 'Mâine îmi mulțumiți.'],
  propria: ['Asta nu e scrisă de mine.', 'Cine a scris asta?'],
  timp: ['Gata timpul!', 'Stop! Paharul.'],
  bum: ['Eu am zis să vă grăbiți.', 'Bum. Îmi pare rău. Nu prea.'],
  ales: ['Tu! Nu te uita în jur.', 'Am ales.'],
  prins: ['Sticla nu minte.']
};
