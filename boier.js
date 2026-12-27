// Paharnicul, desenat din bucăți ca să-și poată schimba starea și ce ține în mâini.
// boier({ stare, st, dr, toarna })
//   stare: calm, clip, bucuros, sever, mirat, beat, somn, ars (după bombă)
//   st / dr: ce ține în mâna din stânga / dreapta desenului (numele unui simbol din index.html) sau nimic
//   toarna: true = toarnă din ulcior în halbă
// Desenat ca o păpușă de lemn de pe etichetele de chibrituri slovace din anii '60: hârtie, cerneală, roșu și galben,
// umbre din linii de raster și culoarea ușor alunecată de sub contur. Portul e de Bucovina: cămașă, bundiță, căciulă cu floare.
const boier = (() => {
  const H = '#fbeedb', INK = '#2b0a16', R = '#d3203a', G = '#ffcf24', V = '#1f7a5c';
  const TAIAT = `stroke="${H}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`; // dunga de hârtie din jurul bucăților închise, ca să se vadă pe orice fundal
  let nr = 0; // fiecare desen are rasterul lui, ca să se vadă oriunde ar fi pus
  const punct = (x, y, r = 7.5) => `<circle cx="${x}" cy="${y}" r="${r}"/>`, linie = (d, g = 6) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${g}" stroke-linecap="round"/>`;
  const OCHI = {
    clip: `<g class="ochi" fill="${INK}">${punct(80, 113)}</g>${linie('M111 115q9-10 18 0')}`,
    calm: `<g class="ochi" fill="${INK}">${punct(80, 114)}${punct(120, 114)}</g>`,
    bucuros: linie('M70 117q10-13 20 0M110 117q10-13 20 0', 6.5),
    sever: `<g class="ochi" fill="${INK}">${punct(80, 117)}${punct(120, 117)}</g>`,
    mirat: `<g class="ochi"><g fill="#fff" stroke="${INK}" stroke-width="4">${punct(79, 113, 12)}${punct(121, 113, 12)}</g><g fill="${INK}">${punct(80, 114, 5.5)}${punct(120, 114, 5.5)}</g></g>`,
    beat: `<path d="M66 112h28a14 13 0 0 1-28 0zM106 112h28a14 13 0 0 1-28 0z" fill="#fff" stroke="${INK}" stroke-width="3.500"/><g fill="${INK}">${punct(83, 117, 4.500)}${punct(114, 117, 4.500)}</g>${linie('M64 112h32M104 112h32', 5.5)}`,
    somn: linie('M70 113q10 10 20 0M110 113q10 10 20 0')
  };
  OCHI.ars = OCHI.mirat;
  const SPR = { sever: 'M60 95l32 11M140 95l-32 11', mirat: 'M62 93q15-14 30-3M108 90q15-11 30 3', beat: 'M62 99q14-9 30 1M108 95q14-9 30 3', somn: 'M66 101q12-5 24 1M110 102q12-6 24-1' };
  SPR.ars = SPR.mirat;
  const GURA = {
    bucuros: `<path d="M82 160q18 28 36 0z" fill="${INK}"/><path d="M90 170q10 9 20 0-10-6-20 0z" fill="${R}"/>`,
    mirat: `<ellipse cx="100" cy="168" rx="9" ry="8" fill="${INK}"/>`,
    beat: `<path d="M88 163q15 14 25-2z" fill="${INK}"/>`
  };
  const floare = (x, y, k = 1, c = G, m = R) => `<g transform="translate(${x} ${y}) scale(${k})"><g fill="${c}">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="0" cy="-9" rx="5.6" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="1.500" cy="1.200" r="6" fill="${m}"/></g>`;
  const frunza = (x, y, a, k = 1, c = V) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C5-9 17-12 28-7 21 4 9 7 0 0z" fill="${c}"/>`;
  const cruci = (x, y, n, pas, c, m = 8) => `<path d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * pas}l${m} ${m}m0-${m}l-${m} ${m}`).join('')}" stroke="${c}" stroke-width="4.5" stroke-linecap="square"/>`;
  // Căciula: doar câteva crestături mari, cât să se vadă că e din blană
  const CARLIONTI = [[62, 42], [92, 34], [50, 66], [82, 62], [114, 60], [138, 76]].map(([x, y]) => `M${x - 9} ${y}q9-13 18 0`).join('');

  function cap(stare, id) {
    const beat = stare === 'beat', ars = stare === 'ars';
    return `<path d="M58 92v38a42 47 0 0 0 84 0V92z" fill="${H}"/>${id ? `<path d="M121 92h21v38a42 47 0 0 1-39 47c13-16 19-46 18-85z" fill="url(#${id})"/>` : ''}
      ${ars ? `<path d="M58 92v38a42 47 0 0 0 84 0V92z" fill="${INK}" opacity=".6"/><path d="M62 2q-16-14 0-28t0-28M108-8q-16-14 0-28t0-28M150 6q-14-12 0-24t0-24" fill="none" stroke="${H}" stroke-width="8" stroke-linecap="round"/>` : ''}
      <g fill="${R}">${punct(69, 136, beat ? 13 : 11.5)}${punct(134, 137, beat ? 13 : 11.5)}</g>${GURA[ars ? 'mirat' : stare] || `<ellipse class="gura" cx="100" cy="167" rx="9" ry="6" fill="${INK}"/>`}
      <g ${beat ? 'transform="rotate(-11 100 95)"' : ''}>${frunza(156, 32, -26, 1.1)}
        <path d="M34 99C6 66 34 10 100 10s94 56 66 89c-40-13-92-13-132 0z" fill="${INK}" ${TAIAT}/><path d="${CARLIONTI}" fill="none" stroke="${R}" stroke-width="4.500" stroke-linecap="round"/>
        ${floare(147, 33, 1.3)}</g>
      ${OCHI[stare] || OCHI.clip}${linie(SPR[stare] || 'M63 101q14-11 29 0M108 100q14-10 29 1', 7)}
      <circle cx="100" cy="${beat ? 130 : 131}" r="${beat ? 16 : 12.5}" fill="${R}"/><path d="M${beat ? '90 128q2-7 8-8' : '92 129q1.500-6 7-7'}" fill="none" stroke="${H}" stroke-width="3" stroke-linecap="round"/>
      <g class="mustata"><path d="M100 143c-14-9-36-2-49 13-8 9-21 7-24-4-9 23 13 35 33 28 18-6 30-13 40-23 10 10 22 17 40 23 20 7 42-5 33-28-3 11-16 13-24 4-13-15-35-22-49-13z" fill="${INK}" ${TAIAT}/>
        <path d="M88 154c-14 2-25 10-37 17M112 154c14 2 25 10 37 17" fill="none" stroke="${H}" stroke-width="2.600" stroke-linecap="round" opacity=".85"/></g>`;
  }
  const jumatate = `<path d="M44 330c6-54 50-84 112-90l6 90z" fill="${INK}" ${TAIAT}/><path d="M156 240l7 90" stroke="${G}" stroke-width="8"/>`;
  const trup = `<path d="M174 206h52v40h-52z" fill="${H}"/><path d="M150 236h100l16 94H134z" fill="${H}"/>${cruci(194, 264, 4, 18, R, 12)}
    ${jumatate}<g transform="translate(400 0) scale(-1 1)">${jumatate}</g><path d="M158 238q42 22 84 0l4 14q-46 24-92 0z" fill="${R}"/>`;
  // Mâna ridicată: cămașă albă, cu manșetă roșie
  const degete = d => `<path d="${d}" stroke="${INK}" stroke-width="3.600" stroke-linecap="round"/>`;
  const pumn = `<path d="M346 172c16-10 40-2 42 18l2 54-46-2c-8-24-12-54 2-70z" fill="${H}"/>${degete('M345 194h32M346 212h33')}`;
  const maneca = `<path d="M336 250l60 4-6 76h-80z" fill="${H}"/><path d="M333 243l65 5-2 15-65-5z" fill="${R}"/>`;
  const brat = lucru => lucru === 'halba'
    ? `<g transform="rotate(8 330 200)"><use href="#s-halba" x="256" y="94" width="138" height="138"/>${maneca}${pumn}</g>`
    : `<g transform="rotate(6 330 200)"><use href="#s-${lucru}" x="256" y="50" width="146" height="146"/><g transform="translate(-36 2)">${maneca}${pumn}</g></g>`;
  const carte = (a, c, desen = '') => `<g transform="rotate(${a} 29 100)"><rect width="58" height="84" rx="3" fill="${H}" stroke="${INK}" stroke-width="2"/><path d="M6 6h46v72H6z" fill="${c}"/>${desen}</g>`;
  const carti = `<g transform="rotate(-10 70 210)"><g transform="translate(6 128)">${carte(-24, V)}${carte(-2, G)}${carte(20, R, '<use href="#s-halba" x="8" y="20" width="44" height="44"/>')}</g>
    <path d="M22 232c-6-20 8-30 24-28l24 2c12 2 14 14 4 18l8 40-46 12z" fill="${H}"/>${degete('M50 224l18 1M52 239l20-2')}<path d="M20 252l62-6 26 64-74 24z" fill="${H}"/><path d="M17 252l66-8 4 15-66 9z" fill="${R}"/></g>`;
  const turnat = `<g class="ulcior"><path d="M330 330l22-150 46 8 4 142z" fill="${H}"/><path d="M346 176l56 8-3 17-56-8z" fill="${R}"/>
      <use href="#s-ulcior" x="248" y="16" width="156" height="156" transform="rotate(-58 326 94)"/>
      <path d="M352 122c14-12 40-6 44 14l4 46-46-4c-10-16-14-42-2-56z" fill="${H}"/>${degete('M352 142h34M354 160h35')}</g>
    <path class="jet" d="M262 122C246 150 250 186 250 232" fill="none" stroke-width="13" stroke-linecap="round"/>
    <use href="#s-halba" x="196" y="200" width="134" height="134"/>
    <path d="M112 330l72-62 34 36-36 26z" fill="${H}"/><path d="M178 262l12-10 36 40-13 12z" fill="${R}"/><path d="M196 250c4-16 26-16 34-4l12 34c2 14-18 20-26 10z" fill="${H}"/>${degete('M211 258l20-4M218 273l19-4')}`;

  // Același cap, pe dosul cărților, pe monedă și în liste
  const simbol = document.getElementById('s-boier'); if (simbol) simbol.innerHTML = cap('clip').replace(/ class="\w+"/g, '');

  return ({ stare = 'clip', st, dr, toarna } = {}) => {
    const id = 'raster' + ++nr, corp = `${trup}<g transform="translate(78 14) scale(1.22)"><g class="fata">${cap(stare, id)}</g></g>`;
    return `<svg class="boier" viewBox="0 0 400 330" preserveAspectRatio="xMidYMax" aria-hidden="true"><defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h1.900v5H0z" fill="${R}"/></pattern></defs>` + (toarna
      ? `<g transform="translate(-62 0)">${corp}</g>${turnat}`
      : corp + (st === 'carti' ? carti : st ? `<g transform="translate(400 0) scale(-1 1)">${brat(st)}</g>` : '') + (dr ? brat(dr) : '')) + '</svg>';
  };
})();
