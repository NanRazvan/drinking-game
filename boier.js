// Paharnicul, desenat din bucăți ca să-și poată schimba starea și ce ține în mâini.
// boier({ stare, st, dr, toarna })
//   stare: calm, clip, bucuros, sever, mirat, beat, somn, ars (după bombă)
//   st / dr: ce ține în mâna din stânga / dreapta desenului (numele unui simbol din index.html) sau nimic
//   toarna: true = toarnă din ulcior în halbă
const boier = (() => {
  const N = '#33091a', INK = '#2b0a16';
  const OCHI = {
    clip: `<circle class="ochi" cx="80" cy="113" r="7.5" fill="${INK}"/><path d="M112 114q9-9 18 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    calm: `<g class="ochi" fill="${INK}"><circle cx="80" cy="114" r="7"/><circle cx="120" cy="114" r="7"/></g>`,
    bucuros: `<path d="M70 116q10-12 20 0M110 116q10-12 20 0" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>`,
    sever: `<g class="ochi" fill="${INK}"><circle cx="80" cy="116" r="7"/><circle cx="120" cy="116" r="7"/></g>`,
    mirat: `<g class="ochi"><circle cx="79" cy="113" r="13" fill="#fff"/><circle cx="121" cy="113" r="13" fill="#fff"/><circle cx="80" cy="114" r="6" fill="${INK}"/><circle cx="120" cy="114" r="6" fill="${INK}"/></g>`,
    beat: `<circle cx="79" cy="114" r="12" fill="#fff"/><circle cx="121" cy="114" r="12" fill="#fff"/><circle cx="83" cy="119" r="5.5" fill="${INK}"/><circle cx="114" cy="117" r="5.5" fill="${INK}"/><path d="M65 114a14 14 0 0 1 28 0zM107 112a14 14 0 0 1 28 4z" fill="#ee9f78"/><path d="M65 114h28M107 112l28 4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    somn: `<path d="M70 113q10 9 20 0M110 113q10 9 20 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
  };
  OCHI.ars = OCHI.mirat;
  const SPR = {
    sever: 'M62 96l30 9M138 96l-30 9', mirat: 'M62 95q15-14 30-3M108 92q15-11 30 3', ars: 'M62 95q15-14 30-3M108 92q15-11 30 3', beat: 'M62 98q14-8 30 2M108 92q14-8 30 4', somn: 'M66 101q12-5 24 1M110 102q12-6 24-1'
  };
  const GURA = {
    bucuros: '<path d="M84 160q16 24 32 0z" fill="#7a0b2c"/><path d="M90 168q10 8 20 0-10-5-20 0z" fill="#ff8d9f"/>',
    mirat: '<ellipse cx="100" cy="167" rx="9" ry="8" fill="#7a0b2c"/>',
    beat: '<path d="M90 163q14 12 22-2z" fill="#7a0b2c"/>'
  };
  function cap(stare) {
    const rosu = stare === 'beat';
    return `<path d="M58 100c0 52 18 76 42 76s42-24 42-76z" fill="#ffc49b"/><path d="M112 100h30c0 52-18 76-42 76 18-18 16-50 12-76z" fill="#ee9f78"/>
      ${stare === 'ars' ? `<path d="M58 100c0 52 18 76 42 76s42-24 42-76z" fill="${N}" opacity=".72"/><path d="M62 2q-16-14 0-28t0-28M108-8q-16-14 0-28t0-28M150 6q-14-12 0-24t0-24" fill="none" stroke="#fff0e8" stroke-width="8" stroke-linecap="round" opacity=".7"/>` : ''}${GURA[stare === 'ars' ? 'mirat' : stare] || '<ellipse class="gura" cx="100" cy="163" rx="9" ry="6" fill="#7a0b2c"/>'}
      <circle cx="67" cy="135" r="12" fill="#ff6a5c" opacity="${rosu ? 1 : .7}"/><circle cx="133" cy="135" r="12" fill="#e8483f" opacity="${rosu ? 1 : .7}"/>
      <g ${rosu ? 'transform="rotate(-11 100 95)"' : ''}><path d="M36 98C2 60 34 14 100 12c66 2 98 48 64 86-40-16-88-16-128 0z" fill="#4a1526"/><path d="M130 17c44 14 60 50 34 81-14-6-28-9-42-11 20-22 22-48 8-70z" fill="${N}"/>
      <path d="M44 62l10-12M62 40l12-9M52 80l8-14M84 34l14-5M78 62l10-12M104 52l12-6" stroke="#7d3348" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="12" r="11" fill="#ffd93b"/></g>
      ${OCHI[stare] || OCHI.clip}<path d="${SPR[stare] || 'M64 101q14-10 28 0M108 100q14-9 28 1'}" fill="none" stroke="${N}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="100" cy="131" rx="${rosu ? 16 : 13}" ry="${rosu ? 14 : 12}" fill="${rosu ? '#ff5a4f' : '#ff8a6b'}"/><circle cx="95" cy="126" r="3.5" fill="#fff" opacity=".6"/>
      <path class="mustata" d="M100 141c-14-8-36-2-48 14-8 10-22 8-25-3-9 22 13 34 33 27 18-5 30-12 40-22 10 10 22 17 40 22 20 7 42-5 33-27-3 11-17 13-25 3-12-16-34-22-48-14z" fill="${N}"/>`;
  }
  const trup = `<path d="M46 330c8-66 66-92 154-92s146 26 154 92z" fill="#138a8c"/><path d="M250 242c62 10 98 36 104 88H214c30-22 42-56 36-88z" fill="#0c6a6e"/>
    <path d="M130 244c20 34 48 58 70 86 22-28 50-52 70-86-44-10-96-10-140 0z" fill="#fff0e8"/><path d="M200 244c26 0 48 1 70 0-20 34-48 58-70 86 10-30 10-60 0-86z" fill="#ecd3ca"/>
    <path d="M200 262l-24-12v28zM200 262l24-12v28z" fill="#d92349"/><circle cx="200" cy="263" r="7" fill="#8c1136"/><circle cx="200" cy="290" r="4" fill="#4a1526"/>
    <path d="M130 244l-26 8c18 32 46 60 74 78h44c28-18 56-46 74-78l-26-8c-20 34-48 54-70 80-22-26-50-46-70-80z" fill="#4a1526"/>`;
  const pumn = '<path d="M346 172c16-10 40-2 42 18l2 54-46-2c-8-24-12-54 2-70z" fill="#ffc49b"/><path d="M344 186h34M344 202h36M346 218h34" stroke="#e39a72" stroke-width="5" stroke-linecap="round"/>';
  const maneca = '<path d="M336 250l58 4-10 76h-74z" fill="#0c6a6e"/><path d="M332 244l66 5-2 17-66-6z" fill="#33091a"/>';
  const brat = lucru => lucru === 'halba'
    ? `<g transform="rotate(8 330 200)"><use href="#s-halba" x="256" y="94" width="138" height="138"/>${maneca}${pumn}</g>`
    : `<g transform="rotate(6 330 200)"><use href="#s-${lucru}" x="256" y="50" width="146" height="146"/><g transform="translate(-36 2)">${maneca}${pumn}</g></g>`;
  const carti = `<g transform="rotate(-10 70 210)"><g transform="translate(6 128)"><rect width="58" height="84" rx="9" fill="#ff7a4d" transform="rotate(-24 29 100)"/><rect width="58" height="84" rx="9" fill="#5fdcb4" transform="rotate(-2 29 100)"/><g transform="rotate(20 29 100)"><rect width="58" height="84" rx="9" fill="#fff0e8"/><use href="#s-ardei" x="9" y="20" width="40" height="40"/></g></g>
    <path d="M22 232c-6-20 8-30 24-28l24 2c12 2 14 14 4 18l8 40-46 12z" fill="#ffc49b"/><path d="M20 250l62-6 26 66-74 24z" fill="#138a8c"/><path d="M17 252l66-8 4 16-66 10z" fill="#4a1526"/></g>`;
  const turnat = `<g class="ulcior"><path d="M330 330l22-150 46 8 4 142z" fill="#0c6a6e"/><path d="M346 176l56 8-3 18-56-8z" fill="${N}"/>
      <use href="#s-ulcior" x="248" y="16" width="156" height="156" transform="rotate(-58 326 94)"/>
      <path d="M352 122c14-12 40-6 44 14l4 46-46-4c-10-16-14-42-2-56z" fill="#ffc49b"/><path d="M352 136h34M353 151h36M356 166h34" stroke="#e39a72" stroke-width="5" stroke-linecap="round"/></g>
    <path class="jet" d="M262 122C246 150 250 186 250 232" fill="none" stroke="#ffc62e" stroke-width="13" stroke-linecap="round"/>
    <use href="#s-halba" x="196" y="200" width="134" height="134"/>
    <path d="M112 330l72-62 34 36-36 26z" fill="#138a8c"/><path d="M178 262l12-10 36 40-13 12z" fill="#4a1526"/><path d="M196 250c4-16 26-16 34-4l12 34c2 14-18 20-26 10z" fill="#ffc49b"/><path d="M210 254l20-4M216 267l20-4M222 279l18-3" stroke="#e39a72" stroke-width="4.5" stroke-linecap="round"/>`;

  return ({ stare = 'clip', st, dr, toarna } = {}) => {
    const corp = `${trup}<g transform="translate(78 14) scale(1.22)"><g class="fata">${cap(stare)}</g></g>`;
    return `<svg class="boier" viewBox="0 0 400 330" aria-hidden="true">` + (toarna
      ? `<g transform="translate(-62 0)">${corp}</g>${turnat}`
      : corp + (st === 'carti' ? carti : st ? `<g transform="translate(400 0) scale(-1 1)">${brat(st)}</g>` : '') + (dr ? brat(dr) : '')) + '</svg>';
  };
})();
