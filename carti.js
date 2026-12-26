// Toate cărțile jocului. Aici adaugi, schimbi sau ștergi texte.
//
// carte(pachet, tip, titlu, text, opțiuni)
//   În text:
//     {1} {2} {3}  câte guri se beau ("o gură", "2 guri"); se schimbă după „Cât de tare”
//     {x} {y}      alți jucători, la întâmplare
//     {st} {dr}    vecinul din stânga / din dreapta
//   Opțiuni:
//     min: 3        apare doar de la 3 jucători în sus
//     sec: 15       cronometru de 15 secunde
//     ture: 2       cartea devine lege și ține 2 ture întregi
//     joc: '...'    pornește un mini-joc: bomba, cartof, sticla, reflex, halba, degete
//     final: '...'  ce scrie când se termină mini-jocul

const PACHETE = [
  { id: 'clasic', tip: 'bea', nume: 'Încălzire', despre: 'Bei, împarți, dai vina pe alții' },
  { id: 'jocuri', tip: 'joc', nume: 'Jocuri', despre: 'Bombă, sticlă, cartof, dueluri' },
  { id: 'adevar', tip: 'adevar', nume: 'Adevăruri', despre: 'Răspunzi sincer sau bei' },
  { id: 'curaj', tip: 'curaj', nume: 'Provocări', despre: 'O faci sau bei' },
  { id: 'haos', tip: 'lege', nume: 'Legi și viruși', despre: 'Reguli care rămân pe masă' },
  { id: 'picant', tip: 'picant', nume: 'Picant', despre: 'Flirt și povești de cuplu' }
];

const CARTI = [];
const carte = (p, tip, t, d, o) => CARTI.push({ p, tip, t, d, ...o });
const serie = (lista, fa) => lista.forEach(fa);

/* ---------- Încălzire ---------- */
carte('clasic', 'bea', 'Ghinion', 'Bei {2}. Fără motiv, așa a ieșit cartea.');
carte('clasic', 'bea', 'Mână largă', 'Împarte {3} cum vrei tu în jurul mesei.');
carte('clasic', 'bea', 'Vecinul din stânga', '{st} stă în stânga ta și bea {2}.', { min: 3 });
carte('clasic', 'bea', 'Vecinul din dreapta', '{dr} stă în dreapta ta și bea {2}.', { min: 3 });
carte('clasic', 'bea', 'Sandviș', '{st} și {dr} stau lângă tine și beau câte {1}. Tu scapi.', { min: 3 });
carte('clasic', 'bea', 'Cinste', 'Ciocnești cu {x}. Beți fiecare câte {2}.');
carte('clasic', 'bea', 'Bancul', 'Spune un banc. Dacă nu râde nimeni, bei {2}. Dacă râde cineva, împarți {3}.');
carte('clasic', 'bea', 'Dobândă', 'Bei {1} acum sau {3} când îți vine rândul iar. Alege.');
carte('clasic', 'bea', 'Piatră, hârtie, foarfecă', 'Joci cu {x}, două din trei. Cine pierde bea {2}.');
carte('clasic', 'bea', 'Trădare', 'Alege pe cineva care să bea {2}. Persoana aleasă îți dă înapoi {1}.');
carte('clasic', 'bea', 'Scutire', 'Nu bei nimic. Ba chiar împarți {2}.');
carte('clasic', 'bea', 'Ghicitul', 'Te gândești la un număr de la 1 la 10. {x} încearcă să-l ghicească. Dacă nimerește, bei {4}. Dacă nu, {x} bea {1}.');
carte('clasic', 'bea', 'Avocatul', '{x} are de băut {3}. Ai un minut să convingi masa să ierte pedeapsa.', { min: 3, sec: 60 });

carte('clasic', 'toti', 'Noroc!', 'Toată lumea ciocnește și bea {1}. Cine nu se uită în ochi când ciocnește mai bea {1}.');
carte('clasic', 'toti', 'Cascada', 'Toată lumea începe să bea odată cu tine, cu înghițituri mici. Te oprești când vrei. Abia apoi se poate opri cine e în stânga ta, și tot așa.');
carte('clasic', 'toti', 'Ochelari', 'Cine poartă ochelari bea {1}. Cine i-a uitat acasă bea {2}.');
carte('clasic', 'toti', 'În negru', 'Cine poartă ceva negru bea {1}.');
carte('clasic', 'toti', 'Zodii de foc', 'Berbec, Leu și Săgetător beau {2}. Restul se uită superior.');
carte('clasic', 'toti', 'Zodii de apă', 'Rac, Scorpion și Pești beau {2}. Au voie să se supere.');
carte('clasic', 'toti', 'Baterie slabă', 'Cine are cea mai mică baterie la telefon bea {2}.');
carte('clasic', 'toti', 'Pierdut în spațiu', 'Cine s-a uitat ultima oară la telefonul propriu bea {2}. Ăsta din mijloc nu se pune.');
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
], ([sec, x]) => carte('jocuri', 'ceas', 'Contra cronometru', `Numește ${x}. Nu reușești la timp, bei {3}.`, { sec }));
carte('jocuri', 'ceas', 'Față de piatră', 'Ții o față serioasă 30 de secunde. Ceilalți fac orice, dar fără să te atingă. Dacă râzi, bei {3}.', { sec: 30 });
carte('jocuri', 'ceas', 'Fără ăăă', 'Vorbești 30 de secunde despre castraveți. Fără „ăăă” și fără pauze, altfel bei {3}.', { sec: 30 });

serie([
  'mărci de mașini', 'lucruri din frigider', 'ce găsești într-o geantă', 'cuvinte care apar în manele', 'orașe din România',
  'lucruri pe care le zice bunica', 'cocktailuri și băuturi', 'mâncăruri de la nuntă', 'scuze ca să nu ieși din casă',
  'motive să întârzii', 'personaje din desene animate', 'lucruri care miros urât'
], x => carte('jocuri', 'bomba', 'Bomba', `Pe rând, spre stânga: ${x}. Fără repetiții. La cine explodează bea {3}.`,
  { joc: 'bomba', tema: x[0].toUpperCase() + x.slice(1), final: 'Cine avea rândul bea {3}.' }));

for (let i = 0; i < 4; i++)
  carte('jocuri', 'cartof', 'Cartoful fierbinte', 'Ia telefonul în mână. Faci ce scrie, apeși și îl dai în stânga. La cine se frige cartoful bea {3}.',
    { joc: 'cartof', final: 'Cine ține telefonul bea {3}.' });

carte('jocuri', 'sticla', 'Sticla', 'Învârte sticla. Spre cine se oprește bea {3}.', { joc: 'sticla', final: '{x} bea {3}.', min: 3 });
carte('jocuri', 'sticla', 'Sticla darnică', 'Învârte sticla. Spre cine se oprește împarte {4}.', { joc: 'sticla', final: '{x} împarte {4}.', min: 3 });
carte('jocuri', 'sticla', 'Sticla curioasă', 'Învârte sticla. Cine pică îți răspunde sincer la o întrebare sau bea {3}.', { joc: 'sticla', final: '{x} răspunde la o întrebare sau bea {3}.', min: 3 });
carte('jocuri', 'sticla', 'Sticla și cu tine', 'Învârte sticla. Bei {2} împreună cu cine pică.', { joc: 'sticla', final: 'Tu și {x} beți câte {2}.', min: 3 });

for (let i = 0; i < 3; i++) {
  carte('jocuri', 'duel', 'Duel de reflexe', 'Tu contra {x}. Fiecare are jumătatea lui de ecran. Când se face galben, loviți. Cine pierde bea {2}.', { joc: 'reflex' });
  carte('jocuri', 'duel', 'Umple halba', 'Tu contra {x}. Apăsați cât de repede puteți pe jumătatea voastră. Cine umple halba ultimul bea {2}.', { joc: 'halba' });
  carte('jocuri', 'degete', 'Degetul', 'Puneți câte un deget pe ecran și țineți-l acolo, cel mult 5 odată. Unul dintre voi bea {3}.', { joc: 'degete', final: 'Degetul rămas bea {3}.' });
}

carte('jocuri', 'joc', 'Bâz', 'Numărați pe rând de la 1. La 7, la multipli de 7 și la numere cu 7 spuneți „bâz”. Cine greșește bea {2}.');
carte('jocuri', 'joc', 'Fazan', 'Jucați o tură de fazan. Tu începi. Cine rămâne fără cuvinte bea {2}.');
carte('jocuri', 'joc', 'Rima', 'Spui un cuvânt. Pe rând, spre stânga, fiecare zice o rimă. Cine se blochează bea {2}.');
carte('jocuri', 'joc', 'Povestea', 'Spui un cuvânt. Fiecare repetă tot și mai adaugă unul. Cine greșește bea {2}.');
carte('jocuri', 'joc', 'Țară, oraș, munte', 'Strigi o literă. Prima persoană care spune o țară, un oraș și un munte cu ea împarte {3}.', { min: 3 });
carte('jocuri', 'joc', 'Două minciuni', 'Spui trei lucruri despre tine, dintre care unul adevărat. Cine nu-l ghicește bea {1}. Dacă ghicesc toți, bei {3}.');
carte('jocuri', 'joc', 'Mima', 'Mimezi un film. {x} are 30 de secunde să ghicească. Dacă nu iese, beți fiecare câte {2}.', { sec: 30 });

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
  'Ce părere ți-a făcut {x} când v-ați cunoscut?',
  'Ce te enervează la {x}? Un singur lucru, spus frumos.',
  'Când ai mințit ultima oară și pe cine?',
  'Care e cel mai jenant lucru din camera ta acum?',
  'Ce ai face dacă ai fi {x} pentru o zi?',
  'Cine de la masă ar rezista cel mai puțin într-un film de groază?',
  'De ce ai râs ultima oară deși n-aveai voie?',
  'Ce sfat bun ai primit și n-ai ascultat?',
  'Care e cel mai prost cadou primit și de la cine?',
  'Ce faci mult mai prost decât lași să se creadă?',
  'Cu cine de la masă n-ai pleca în vacanță două săptămâni?',
  'Ce ai spart, ai pierdut sau ai stricat fără să recunoști?'
], x => carte('adevar', 'adevar', 'Adevărul', `${x} Răspunzi sau bei {3}.`));

/* ---------- Provocări ---------- */
carte('curaj', 'curaj', 'Toastul', 'Ții un toast pentru {x}, ca la nuntă, cu cel puțin trei minciuni. Altfel bei {3}.');
carte('curaj', 'curaj', 'Imitația', 'Imiți pe cineva de la masă. Dacă ghicesc ceilalți, bea persoana imitată {2}. Dacă nu, bei tu.', { min: 3 });
carte('curaj', 'curaj', 'La mulți ani!', 'Suni pe cineva din agendă și îi cânți „La mulți ani”, deși nu e ziua lui. Altfel bei {3}.');
carte('curaj', 'curaj', 'Telemarketing', 'Ai 30 de secunde să vinzi un obiect de pe masă. {x} hotărăște dacă l-a cumpărat. Dacă nu, bei {2}.', { sec: 30 });
carte('curaj', 'curaj', 'Fără muzică', 'Dansezi 20 de secunde fără muzică. Altfel bei {3}.', { sec: 20 });
carte('curaj', 'curaj', 'Flamingo', 'Stai într-un picior, cu ochii închiși, 20 de secunde. Dacă pici, bei {2}.', { sec: 20 });
carte('curaj', 'curaj', 'De-a-ndoaselea', 'Spui alfabetul invers, de la Z la M. Dacă te încurci, bei {2}.');
carte('curaj', 'curaj', 'Ultima poză', 'Arăți ultima poză din galerie. Altfel bei {3}.');
carte('curaj', 'curaj', 'Poza de grup', 'Faceți o poză de grup cu cele mai urâte fețe. Cine a ieșit bine bea {2}.');
carte('curaj', 'curaj', 'Știrile de la ora 5', 'Povestești ce ai făcut azi ca la știrile de la ora 5. Dacă nu râde nimeni, bei {2}.');
carte('curaj', 'curaj', 'Genuflexiuni', 'Faci 10 genuflexiuni în timp ce cânți ceva. Altfel bei {3}.');
carte('curaj', 'curaj', 'Oglinda', '{x} îți copiază fiecare gest timp de 20 de secunde. Cine râde primul bea {2}.', { sec: 20 });
carte('curaj', 'curaj', 'Bucătarul', 'Descrii ce e în paharul tău ca un critic de lux. Masa votează: slab, bei {2}.');
carte('curaj', 'curaj', 'Sculptura', '{x} te pune într-o poziție de statuie. Rezisți 30 de secunde sau bei {2}.', { sec: 30 });
carte('curaj', 'curaj', 'Dublajul', 'Alegi doi oameni de la masă și le faci dublajul 30 de secunde. Altfel bei {3}.', { sec: 30, min: 3 });
carte('curaj', 'curaj', 'Persoana a treia', 'Vorbești despre tine la persoana a treia. De câte ori uiți, bei {1}.', { ture: 1 });

/* ---------- Legi și viruși ---------- */
carte('haos', 'lege', 'Fără nume', 'Nimeni nu mai spune pe nume nimănui. Cine greșește bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Mâna stângă', 'Toată lumea bea doar cu stânga. Cine uită mai bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Fără da și nu', 'Nu se mai zice „da” și „nu”. Cine greșește bea {1}.', { ture: 2 });
carte('haos', 'lege', 'Sănătate, paharnice!', 'Înainte să bea, fiecare spune „Sănătate, paharnice!”. Cine uită mai bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Șeful degetului', 'Tu ești la putere. Când pui degetul mare pe masă, ultima persoană care te imită bea {1}.', { ture: 3, min: 3 });
carte('haos', 'lege', 'Întrebătorul', 'Tu întrebi. Cine îți răspunde la o întrebare bea {1}.', { ture: 2 });
carte('haos', 'lege', 'Fără arătat', 'Nimeni nu mai arată cu degetul. Se arată cu cotul. Cine greșește bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Fără înjurături', 'Cine înjură bea {1}. Mult noroc.', { ture: 3 });
carte('haos', 'lege', 'Telefoane jos', 'Cine pune mâna pe telefonul propriu bea {2}.', { ture: 4 });
carte('haos', 'lege', 'Legea ta', 'Inventezi o lege pentru toată masa. Cine o încalcă bea {1}.', { ture: 3 });
carte('haos', 'lege', 'Frați de pahar', 'Tu și {x} sunteți legați: când bea unul, bea și celălalt.', { ture: 2, min: 3 });
carte('haos', 'lege', 'Amnistie', 'Toate legile de pe masă cad. Ciocniți și beți câte {1}.', { amnistie: true });
carte('haos', 'virus', 'Virusul ardelenesc', '{x} vorbește doar cu accent ardelenesc. Când uită, bea {1}.', { ture: 2 });
carte('haos', 'virus', 'Virusul ecou', '{x} repetă ultimul cuvânt din tot ce spui tu. Când uită, bea {1}.', { ture: 1 });
carte('haos', 'virus', 'Virusul politicos', '{x} face un compliment înainte să vorbească. Când uită, bea {1}.', { ture: 2 });
carte('haos', 'virus', 'Virusul șoptit', '{x} are voie doar să șoptească. Când uită, bea {1}.', { ture: 1 });
carte('haos', 'virus', 'Virusul pisicii', 'Miauni de câte ori bea cineva. Când uiți, bei {1}.', { ture: 1 });
carte('haos', 'virus', 'Virusul maneaua', 'Termini fiecare frază cu „viața mea”. Când uiți, bei {1}.', { ture: 1 });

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
carte('picant', 'picant', 'Ochi în ochi', 'Tu și {x} vă uitați în ochi 20 de secunde. Cine râde sau se uită în altă parte bea {2}.', { sec: 20 });
carte('picant', 'picant', 'Complimentul', '{x} primește de la tine un compliment care n-are legătură cu aspectul. Dacă roșește, bea {2}.');
carte('picant', 'picant', 'Agață sticla', 'Arăți cum agăți pe cineva, dar pe o sticlă de pe masă. Dacă masa zice că nu merge, bei {2}.');
carte('picant', 'picant', 'Stegulețul roșu', 'Recunoști un defect de-al tău din relații. Masa votează: dacă e grav, bei {2}.');
carte('picant', 'sticla', 'Sticla picantă', 'Învârte sticla. Cine pică îți face un compliment îndrăzneț sau beți fiecare câte {2}.', { joc: 'sticla', final: '{x} face un compliment îndrăzneț sau beți câte {2}.', min: 3 });

/* Iese singură, la fiecare 15 cărți */
const CARTEA_APEI = { tip: 'apa', t: 'Pauză de apă', d: 'Toată lumea bea un pahar de apă. Serios. Paharnicul are grijă de voi.' };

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
