{
const $ = id => document.getElementById(id);
const CULORI = ['#ffd93b', '#ff7a4d', '#83ccff', '#5fdcb4', '#ff9ec4'];
// Cum stă Paharnicul la fiecare fel de carte
const POZA = {
  bea: { stare: 'clip', toarna: true }, toti: { stare: 'bucuros', st: 'halba', dr: 'halba' }, adevar: { stare: 'sever', st: 'halba', dr: 'intrebare' }, curaj: { stare: 'clip', st: 'halba', dr: 'mirare' },
  duel: { stare: 'sever', dr: 'castraveti' }, lege: { stare: 'sever', dr: 'sul' }, virus: { stare: 'mirat', st: 'halba', dr: 'virus' }, joc: { stare: 'clip', st: 'halba', dr: 'zaruri' },
  nici: { stare: 'sever', st: 'halba', dr: 'nici' }, vot: { stare: 'clip', st: 'halba', dr: 'arata' }, capcana: { stare: 'clip', st: 'halba', dr: 'capcana' }, rol: { stare: 'bucuros', st: 'halba', dr: 'coroana' },
  ceas: { stare: 'sever', dr: 'ceas' }, bomba: { stare: 'mirat', dr: 'bomba' }, sticla: { stare: 'clip', dr: 'sticla-lat' }, degete: { stare: 'clip', st: 'halba', dr: 'mirare' },
  shot: { stare: 'clip', st: 'halba', dr: 'shot' }, cap: { stare: 'mirat', st: 'halba', dr: 'cap' }, moneda: { stare: 'clip', st: 'halba', dr: 'moneda' }, zar: { stare: 'clip', st: 'halba', dr: 'zaruri' }, roata: { stare: 'mirat', st: 'halba', dr: 'mirare' },
  picant: { stare: 'bucuros', st: 'halba', dr: 'ardei' }, mina: { stare: 'mirat', st: 'halba', dr: 'bomba' }, apa: { stare: 'calm', dr: 'apa' }, propria: { stare: 'clip', st: 'carti', dr: 'halba' }
};
const pondere = p => { const k = CATEGORII.find(x => x.id === p)?.des ?? 2; return Array.isArray(k) ? k[S.lvl] : k; }; // cât de des iese fiecare categorie
const CHEIE = 'paharnicul';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tactil = matchMedia('(pointer:coarse)').matches, multitouch = navigator.maxTouchPoints > 1;

/* ---------- Unelte ---------- */
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const lim = (a, x, b) => Math.max(a, Math.min(x, b));
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) k.startsWith('on') ? e.addEventListener(k.slice(2), attrs[k]) : e.setAttribute(k, attrs[k]);
  e.append(...kids.flat().filter(k => k != null && k !== ''));
  return e;
}
function svg(html) { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; }
const icon = (id, cls = '', box = '0 0 200 200') => svg(`<svg class="${cls}" viewBox="${box}" aria-hidden="true"><use href="#s-${id}"/></svg>`);
const line = d => svg(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`);
const btn = (cls, text, onclick) => h('button', { type: 'button', class: cls, onclick }, text);
const anim = (el, frames, ms, easing = 'cubic-bezier(.2,.9,.25,1)') =>
  el.animate(frames, { duration: calm ? 1 : ms, easing, fill: 'both' }).finished.catch(() => {});

// Curbe: IESE pentru ce apare, ARC pentru obiecte cu greutate (arc adevărat, unde browserul știe linear())
const IESE = 'cubic-bezier(.23,1,.32,1)';
const ARC = (() => { // amortizare .74: trece puțin de țintă și se așază
  const z = .74, w = 6.2 / z, wd = w * Math.sqrt(1 - z * z), v = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return +(1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t))).toFixed(4); });
  v[40] = 1; const e = `linear(${v.join()})`; return window.CSS?.supports?.('transition-timing-function', e) ? e : 'cubic-bezier(.3,1.35,.5,1)';
})();
// iPhone-ul nu lasă paginile să vibreze, dar comutatoarele lui vibrează la atingere. Un comutator invizibil sub deget dă aceeași senzație (ideea: ios-haptics, MIT)
const PALPABIL = !navigator.vibrate && 'switch' in HTMLInputElement.prototype;
function palpabil(e, dedesubt) {
  if (!PALPABIL || !e) return e;
  const l = h('label', { class: 'hap', 'aria-hidden': 'true' }, h('input', { type: 'checkbox', switch: '', tabindex: -1, onclick: v => v.stopPropagation() }));
  dedesubt ? e.prepend(l) : e.append(l); return e;
}

/* ---------- Stare, ținută minte în telefon ---------- */
const VECHI = { clasic: 'guri toti niciodata vot', jocuri: 'jocuri timp noroc', haos: 'reguli roluri boli', miza: 'shot', adevar: 'adevar', curaj: 'curaj', atins: 'atins', picant: 'picant' }; // pachetele de dinainte
let S = { v: 4, n: 5, cat: Object.fromEntries(CATEGORII.map(k => [k.id, !k.oprit])), lvl: 1, snd: true, muz: true, own: [], game: null };
function load(d) {
  if (!d?.packs && !d?.cat) try { d = JSON.parse(localStorage.getItem(CHEIE)); } catch {}
  if (d?.v === 1) d = { packs: d.packs, snd: d.snd, own: d.own, n: lim(2, d.players?.length || 5, 12) }; // prima versiune avea nume
  if (d?.v === 2) d = { packs: d.packs, snd: d.snd, own: d.own, n: d.n }; // a doua avea alte niveluri
  if (d?.packs) { const { packs, ...rest } = d, cat = {}; for (const p in packs) for (const k of (VECHI[p] || '').split(' ')) if (k) cat[k] = !!packs[p]; d = { ...rest, cat }; }
  if (d?.cat) S = { ...S, ...d, cat: { ...S.cat, ...d.cat }, v: 4 };
  if (S.game && S.game.cn !== CARTI.length) S.game = null; // s-au schimbat cărțile, partida veche nu mai are sens
}
function save() {
  if (S.game) S.game.ts = Date.now();
  try { localStorage.setItem(CHEIE, JSON.stringify(S)); } catch {}
}

/* ---------- Sunet ---------- */
let ac;
// Cu muzică, jocul ține singur difuzorul. Doar cu sunete, se amestecă peste muzica voastră (pe iPhone ascultă atunci de butonul de silențios)
const tipAudio = () => { try { if (navigator.audioSession) navigator.audioSession.type = S.muz ? 'playback' : 'ambient'; } catch {} };
function audio() {
  if (!S.snd) return null;
  try {
    if (!ac) { tipAudio(); ac = new (window.AudioContext || window.webkitAudioContext)(); pregateste(ac); }
    if (ac.state !== 'running') ac.resume();
  } catch { return null; }
  return ac;
}
// Înregistrări reale (surse în sunete/SURSE.md). Se descarcă la pornire și se decodează la prima atingere
const SUNETE = 'carte1 carte2 carte3 pericol tic tac pas nota capcana mesaj zarcade moneda monedacade bate bine rau start stop acum bum final'.split(' ');
const fisiere = {}, gata = {}; let iesire;
const descarca = () => SUNETE.forEach(n => { fisiere[n] ??= fetch(`sunete/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(() => { delete fisiere[n]; }); });
function pregateste(a) { // compresor și limitare moale la ieșire, ca sunetele suprapuse să nu pârâie
  iesire = a.createDynamicsCompressor(); iesire.threshold.value = -10; iesire.ratio.value = 5; iesire.attack.value = .004; iesire.release.value = .18; 
  const moale = a.createWaveShaper(); moale.curve = Float32Array.from({ length: 1025 }, (_, i) => { const x = i / 512 - 1, y = Math.abs(x); return Math.sign(x) * (y < .7 ? y : .7 + .25 * Math.tanh((y - .7) / .25)); });
  iesire.connect(moale).connect(a.destination);
  descarca(); SUNETE.forEach(n => fisiere[n]?.then(b => b && new Promise((da, nu) => a.decodeAudioData(b, da, nu))).then(b => { if (b) gata[n] = b; }).catch(() => {}));
}
function canta(n, la = 0, vol = 1, viteza = 1, bucla, iar = 5) {
  const a = audio(), b = gata[n]; if (!a) return;
  if (!b) { if (iar && !bucla) setTimeout(() => canta(n, Math.max(0, la - .3), vol, viteza, bucla, iar - 1), 300); return; } // încă se decodează
  const s = a.createBufferSource(), v = a.createGain(), t = a.currentTime + la; s.buffer = b; s.playbackRate.value = viteza; v.gain.value = vol;
  if (bucla) { s.loop = true; [s.loopStart, s.loopEnd] = bucla; }
  s.connect(v).connect(iesire); s.start(t);
  return { stinge(d = .12) { const x = a.currentTime; v.gain.setValueAtTime(vol, x); v.gain.linearRampToValueAtTime(0, x + d); try { s.stop(x + d + .02); } catch {} } };
}
/* Muzica: două piste ale aceleiași teme, care pornesc odată. „fond” merge mereu, melodia cântă o tură și tace una, ca să nu obosească.
   La cărțile periculoase rămâne doar fondul, înfundat; sub gong și explozii se dă la o parte. Compusă pentru joc: sunete/surse/muzica.py */
const TURA = 128 * 60 / 104, CAP = .25; // secunde: cât ține bucla și cât e lipit în plus la capete
const muz = { stare: 'liber' };
async function muzica(da = S.snd && S.muz && !$('table').hidden) {
  const a = da ? audio() : ac; if (!a) return;
  if (!da) { muz.vrea = false; const v = muz.v; if (v) { muz.v = null; clearInterval(muz.t); v.vol.gain.setTargetAtTime(0, a.currentTime, .25); setTimeout(() => v.surse.forEach(s => s.stop()), 1500); } return; }
  muz.vrea = true; if (muz.v || muz.vine) return; muz.vine = true;
  try { muz.piste ??= await Promise.all(['fond', 'melodie'].map(n => fetch(`sunete/muzica-${n}.mp3`).then(r => r.arrayBuffer()).then(b => new Promise((da, nu) => a.decodeAudioData(b, da, nu))))); } catch { muz.vine = false; return; }
  muz.vine = false; if (!muz.vrea || muz.v) return;
  const la = a.currentTime + .1, filtru = a.createBiquadFilter(), vol = a.createGain(), mel = a.createGain(); filtru.type = 'lowpass'; filtru.frequency.value = 16000; filtru.Q.value = .4; vol.gain.value = 0; mel.gain.value = 1;
  const surse = muz.piste.map((b, i) => { const s = a.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = CAP; s.loopEnd = CAP + TURA; s.connect(i ? mel : filtru); s.start(la, CAP); return s; });
  mel.connect(filtru); filtru.connect(vol).connect(iesire); muz.v = { filtru, vol, mel, surse, la }; clima(muz.stare, 1.2);
  muz.t = setInterval(() => clima(), 1000);
}
const MUZ_VOL = .32;
function clima(stare = muz.stare, lent = .35) {
  muz.stare = stare; const v = muz.v; if (!v || performance.now() < (muz.sub || 0)) return;
  const t = ac.currentTime, rau = stare === 'pericol', cant = !rau && Math.floor((t - v.la) / TURA) % 2 === 0;
  v.filtru.frequency.setTargetAtTime(rau ? 480 : 16000, t, lent); v.vol.gain.setTargetAtTime(MUZ_VOL * (rau ? .8 : 1), t, lent); v.mel.gain.setTargetAtTime(cant ? 1 : 0, t, rau ? .15 : .8);
}
function laoparte(ms) { const v = muz.v; if (!v) return; muz.sub = performance.now() + ms; v.vol.gain.setTargetAtTime(MUZ_VOL * .12, ac.currentTime, .05); setTimeout(() => clima(), ms + 20); }
const putin = (x = .05) => 1 + (Math.random() * 2 - 1) * x; // nicio lovitură nu sună identic cu alta
let ceas = 0, intrare; // lovitura cărții periculoase se stinge când vine alta carte
// Puține sunete, doar unde spun ceva: carte nouă, pericol, numărătoare, rezultat
const sunet = {
  carte: () => { intrare?.stinge(); canta('carte' + (1 + rnd(3)), 0, 1, putin()); },
  pericol: () => { intrare = canta('pericol', .28); }, capcana: () => canta('capcana'),
  tic: () => canta(++ceas % 2 ? 'tic' : 'tac', 0, 1, putin(.015)),
  pas: () => canta('pas', 0, 1, putin()),
  ding: () => canta('bine'),
  nota: n => canta('nota', 0, 1, 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21][Math.min(n, 9)] / 12) * .8), // urcă pe o gamă
  gresit: () => canta('rau'), stop: () => { laoparte(2600); canta('stop'); }, acum: () => canta('acum'),
  bum: () => { laoparte(3200); canta('bum'); }, mesaj: () => canta('mesaj'),
};
const sirena = () => { laoparte(1800); canta('start'); };
function vibra(p) { try { navigator.vibrate?.(p); } catch {} } // iPhone-ul nu lasă paginile web să vibreze

/* ---------- Ecran complet ---------- */
const doc = document.documentElement, cereFs = doc.requestFullscreen || doc.webkitRequestFullscreen;
const inFs = () => document.fullscreenElement || document.webkitFullscreenElement;
const instalat = navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
async function ecran(ajuta = true) {
  if (inFs()) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  if (!cereFs) return ajuta && ghid(); // iPhone: doar de pe ecranul principal
  try { await cereFs.call(doc, { navigationUI: 'hide' }); } catch { return ajuta && ghid(); }
  try { await screen.orientation.lock('landscape'); } catch {}
}
function ghid() {
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  foaie(iphone ? 'Scapă de bară' : 'Ecran complet', [
    h('p', {}, iphone ? 'Pe iPhone, Safari și Chrome nu lasă o pagină să-și ascundă bara. Pune-mă pe ecranul principal și dispare de tot.' : 'Browserul ăsta nu mă lasă pe tot ecranul. Pune-mă pe ecranul principal și merge.'),
    h('ol', {},
      h('li', {}, line(iphone ? 'M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2' : 'M12 5h.01M12 12h.01M12 19h.01'), iphone ? 'Apasă Partajare. În Safari nou e sub butonul cu trei puncte.' : 'Deschide meniul browserului.'),
      h('li', {}, line('M5 3h14v18H5zM12 8v8M8 12h8'), iphone ? 'Alege „Adaugă la ecranul principal”.' : 'Alege „Instalează” sau „Adaugă pe ecranul de pornire”.'),
      h('li', {}, icon('boier'), 'Deschide-mă de pe iconiță. Merg și fără internet.'))
  ]);
}
function ecranUI() {
  $('r-ecran').hidden = $('b-ecran2').hidden = !!instalat;
  $('b-ecran').textContent = inFs() ? 'Oprește' : cereFs ? 'Pornește' : 'Arată-mi cum';
}
for (const e of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(e, ecranUI);
$('b-ecran').onclick = $('b-ecran2').onclick = () => ecran();
addEventListener('beforeinstallprompt', e => { e.preventDefault(); $('r-instal').hidden = false; $('b-instal').onclick = () => { e.prompt(); $('r-instal').hidden = true; }; });

/* ---------- Foi peste joc ---------- */
function foaie(titlu, corp, butoane = [], alege) { // alege: se închide doar dintr-un buton al ei
  const f = h('div', { class: 'foaie', onclick: e => { if (e.target === f && !alege) pleaca(); } });
  const pleaca = () => { f.classList.add('iese'); setTimeout(() => f.remove(), calm ? 0 : 180); };
  f.append(h('div', { role: 'dialog', 'aria-label': titlu }, h('h2', {}, titlu), h('div', { class: 'corp' }, corp),
    h('div', { class: 'act' }, butoane.map(b => { b.addEventListener('click', pleaca); return palpabil(b); }), alege ? null : btn(butoane.length ? 'ghost' : 'go', 'Închide', pleaca))));
  ($('table').hidden ? document.body : felt).append(f);
  return f;
}

/* ---------- Pagina de început ---------- */
const X = 'M6 6l12 12M18 6L6 18';
// miza cărții de pe masă: g = greutatea cărții, v = cu cât a variat la tragere (-1, 0 sau 1 gură)
let miza = { g: 1, v: 0 };
function cate(k, { g = 1, v = 0 } = miza) { const M = MAXIM[S.lvl]; if (k === 'M') return M; if (k === 'U') return S.game?.pusc ?? cate(1, { g: 2 }); // pușculița crește fără limită
  const G = GURI[S.lvl], x = G[g][k - 1], n = G.min ? lim(G.min[g], x + v, G.max[g]) : x; return S.game?.laws.some(l => l.dublu) ? Math.min(M, n * 2) : n; }
const guri = (k, m) => { const x = cate(k, m); return x === 1 ? 'o gură' : x + (x > 19 && (x % 100 > 19 || x % 100 === 0) ? ' de' : '') + ' guri'; };
const zic = k => pick((S.lvl === 2 && REPLICI_SV[k]) || REPLICI[k] || REPLICI.bea); // la Suceava hardcore vorbește ca acasă
const tare = c => /\bshot|cap la pahar/i.test(c.d) || c.joc === 'roata'; // cărți care nu au voie să vină una după alta
const intra = c => (c.niv || 0) <= S.lvl && (c.panaLa ?? 2) >= S.lvl;
const SPECIALE = ['shot', 'picant', 'atins'], grup = c => SPECIALE.find(x => c.cat.includes(x)) || c.cat[0]; // de unde se trage: cardurile cu shot ies cât scrie la Shoturi
const pornita = c => c.cat.every(k => S.cat[k]); // o categorie oprită își ia cu ea toate cărțile
function chip(stare) { const s = svg(boier({ stare })); s.setAttribute('viewBox', '70 6 260 231'); return s; }
function hero() { $('hero').innerHTML = boier({ stare: NIVELURI[S.lvl].stare, st: 'carti', dr: 'halba' }); }
let saT;
function saluta(text) {
  $('salut').textContent = text; $('hero').classList.add('vorbeste');
  clearTimeout(saT); saT = setTimeout(() => $('hero').classList.remove('vorbeste'), 300 + text.length * 32);
}
function renderHome() {
  { // cercul mic arată cum stați: telefonul la mijloc, voi în jur
    const o = $('n-oameni'), era = +o.textContent; o.textContent = S.n;
    $('scaune').innerHTML = `<rect x="37" y="47" width="46" height="26" rx="4" fill="#ffcf24" stroke="#2b0a16" stroke-width="2"/>` + Array.from({ length: S.n }, (_, i) => { const a = (90 + i * 360 / S.n) * Math.PI / 180; return `<circle cx="${60 + 46 * Math.cos(a)}" cy="${60 + 46 * Math.sin(a)}" r="${i ? 8 : 11}" fill="${i ? '#2b0a16' : '#d3142f'}"/>`; }).join('');
    if (era && era !== S.n && !calm) { const d = S.n > era ? 1 : -1; o.animate([{ transform: `translateY(${d * 34}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: IESE }); }
  } $('minus').disabled = S.n <= 2; $('plus').disabled = S.n >= 12;
  $('levels').replaceChildren(...NIVELURI.map((l, i) => h('button', { type: 'button', role: 'radio', 'aria-checked': S.lvl === i,
    onclick: () => { S.lvl = i; hero(); renderHome(); saluta(['Încetișor. Avem toată noaptea.', 'Ca la crâșmă. Nici prea-prea, nici foarte-foarte.', 'Bini ați vinit la Suceava! Pe răspunderea voastră.'][i]); } },
    h('i', {}, ['halba', 'shot', 'cap'].slice(0, i + 1).map(x => icon(x))), h('b', {}, l.nume))));
  $('nivel').textContent = NIVELURI[S.lvl].despre;
  $('packs').replaceChildren(...CATEGORII.map(k => {
    const toate = CARTI.filter(c => c.cat.includes(k.id) && !c.copie), n = toate.filter(intra).length, da = !!S.cat[k.id] && n > 0;
    return h('div', { class: `pac k-${k.tip} c-${k.id}` + (da ? '' : ' stins') },
      h('button', { type: 'button', class: 'pune', 'aria-pressed': da, ...(!n && { disabled: '' }), onclick: () => { S.cat[k.id] = !S.cat[k.id]; $('err').textContent = ''; renderHome(); } }, icon(k.desen, 'art'), h('b', {}, k.nume), bifa()),
      btn('vezi', n ? `Vezi ${n === 1 ? 'cartea' : n + (n > 19 ? ' de' : '') + ' cărți'}` : 'De la Casual în sus', () => catalog(k)));
  }));
  const inJoc = CARTI.filter(c => !c.copie && intra(c) && pornita(c)).length + S.own.length; $('n-carti').textContent = `${inJoc} ${inJoc % 100 > 19 || inJoc % 100 === 0 ? 'de ' : ''}cărți în joc.`;
  $('opt-snd').checked = S.snd; $('opt-muz').checked = S.snd && S.muz;
  $('own').replaceChildren(...S.own.map((t, i) => h('li', {}, t, h('button', { type: 'button', class: 'ico', style: 'flex:none', 'aria-label': 'Șterge cartea', onclick: () => { S.own.splice(i, 1); renderHome(); } }, line(X)))));
  $('start').textContent = S.game ? 'Înapoi la masă' : 'Împarte cărțile';
  $('reset').hidden = !S.game;
  ecranUI(); save();
}
// Cât ține o regulă: scris mare pe carte, în lista de reguli și în catalog
const marcaj = (c, scurt) => c.tine ? h('span', { class: 'tine t-' + c.tine }, h('b', {}, c.tine === 'joc' ? 'Tot jocul' : 'O tură'), scurt ? null : c.pana || (c.tine === 'joc' ? 'până la ultima carte' : 'până îți vine iar rândul')) : null;
// Paginile ascunse ale meniului: cum se joacă, cărțile, setările
function pagina(id) { const f = $(id); f.classList.remove('iese'); f.hidden = false; f.querySelector('.corp').scrollTop = 0; }
for (const b of document.querySelectorAll('[data-pagina]')) b.onclick = () => { $('err').textContent = ''; pagina(b.dataset.pagina); };
for (const f of document.querySelectorAll('.pagina')) f.addEventListener('click', e => {
  if (e.target !== f && !e.target.closest('.act .go')) return;
  f.classList.add('iese'); setTimeout(() => { f.hidden = true; f.classList.remove('iese'); }, calm ? 0 : 180);
});
function catalog(k) { // toate cărțile dintr-o categorie, cu mizele nivelului ales
  const L = CARTI.filter(c => c.cat.includes(k.id) && !c.copie).sort((a, b) => (a.niv || 0) - (b.niv || 0)), nume = id => CATEGORII.find(x => x.id === id).nume;
  const f = foaie(k.nume, [h('p', {}, k.despre), ...L.map(c => {
    const m = { g: c.g, v: 0 }, alte = c.cat.filter(x => x !== k.id).map(nume);
    return h('div', { class: 'fisa' + (intra(c) ? '' : ' nu') }, h('strong', {}, c.t), h('span', {}, rich(c.d, null, m)), c.intors ? h('span', {}, h('b', {}, 'Apoi: '), rich(c.intors, null, m)) : null,
      h('div', { class: 'et' }, marcaj(c, true), c.niv ? h('i', {}, c.niv === 2 ? 'Doar Suceava hardcore' : 'De la Casual în sus') : null, alte.map(x => h('i', {}, x))));
  })]);
  f.classList.add('catalog', 'k-' + k.tip, 'c-' + k.id);
}
const bifa = () => { const s = line('M5 13l5 5L20 7'); s.setAttribute('class', 'tick'); return s; };
$('minus').onclick = () => { S.n = Math.max(2, S.n - 1); sunet.tic(); renderHome(); };
$('plus').onclick = () => { S.n = Math.min(12, S.n + 1); sunet.tic(); renderHome(); };
$('l-bun').onclick = () => sunet.carte(); $('l-rau').onclick = () => sunet.pericol();
function sunetul(da, cuMuzica = S.muz, proba = true) {
  S.snd = da; S.muz = cuMuzica; save(); $('opt-snd').checked = da; $('opt-muz').checked = da && cuMuzica; $('b-snd').dataset.mod = !da ? 'mut' : cuMuzica ? 'muzica' : 'sunete';
  $('b-snd').setAttribute('aria-label', 'Sunet: ' + (!da ? 'oprit' : cuMuzica ? 'muzică și sunete' : 'doar sunete')); tipAudio();
  if (da) { audio(); if (proba) sunet.ding(); muzica(); } else { muzica(false); ac?.suspend(); }
}
$('opt-snd').onchange = e => sunetul(e.target.checked);
$('opt-muz').onchange = e => sunetul(S.snd || e.target.checked, e.target.checked);
$('b-snd').onclick = () => { // muzică și sunete, doar sunete, nimic
  !S.snd ? sunetul(true, true) : S.muz ? sunetul(true, false) : sunetul(false, true);
  if (!$('zice').classList.contains('nr')) zi(!S.snd ? 'Gata, tac.' : S.muz ? 'Muzică și sunete.' : 'Doar sunete, fără muzică.');
};
$('own-form').onsubmit = e => { e.preventDefault(); const t = $('own-text').value.trim(); if (!t) return; S.own.push(t); $('own-text').value = ''; renderHome(); };
$('reset').onclick = () => cateCarti() ? nota() : ($('reset').hidden = true, S.game = null, renderHome());

/* ---------- Partida ---------- */
const partida = () => ({ cn: CARTI.length, played: 0, used: [], recent: [], laws: [], de: Date.now(), nota: {}, open: null, last: null, lastT: '', lastK: 0 });
const cateCarti = () => S.game ? S.game.played + (S.game.open ? 1 : 0) : 0; // se pune și cartea de pe masă
function jocNou() { // aceleași alegeri, pachet proaspăt. De pe masă se împarte pe loc
  if ($('table').hidden) { S.game = null; renderHome(); return saluta('Gata, masă nouă.'); }
  strangeMasa(); S.game = partida(); sunet.carte(); clima('liber'); goTable();
}
$('jucate').onclick = () => {
  const n = cateCarti(), corp = [h('p', {}, n ? ['Ați jucat ', h('b', {}, n === 1 ? 'o carte' : `${n} ${n % 100 > 19 || n % 100 === 0 ? 'de ' : ''}cărți`), '.'] : 'N-ați tras nicio carte încă.'),
    h('p', {}, 'La un joc nou, numărătoarea, regulile și pușculița pornesc de la zero. Nivelul și categoriile rămân.')];
  foaie('O luăm de la capăt?', corp, [btn('go', 'Joc nou', jocNou), n ? btn('ghost', 'Vezi nota', nota) : null].filter(Boolean));
};
function jucateUI() {
  const e = $('n-jucate'), n = cateCarti(), era = +e.textContent; if (n === era) return; e.textContent = n; $('jucate').setAttribute('aria-label', `Cărți jucate: ${n}. Joc nou`);
  if (n > era && !calm) e.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: IESE });
}

/* ---------- Nota de plată: ce s-a strâns într-o seară ---------- */
const RANDURI = [['carti', 'Cărți jucate', 'carti1'], ['guri', 'Guri pe cărți', 'halba'], ['shot', 'Cărți cu shot', 'shot'], ['cap', 'Cap la pahar', 'cap'], ['bombe', 'Bombe', 'bomba'], ['capcane', 'Capcane', 'capcana'], ['apa', 'Pauze de apă', 'apa']];
function socoteala() {
  const G = S.game, n = { ...G.nota, carti: cateCarti() }, min = Math.max(1, Math.round((G.ts - (G.de || G.ts)) / 6e4)), ora = t => new Date(t).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });
  return { data: new Date(G.de || G.ts).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }), ore: `${ora(G.de || G.ts)}–${ora(G.ts)}`, durata: min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`,
    masa: `${S.n} la masă · ${NIVELURI[S.lvl].nume}`, r: RANDURI.filter(([k]) => n[k]).map(([k, t]) => [t, n[k]]) };
}
function nota() {
  const q = socoteala(), poza = pozaNotei(q), hartie = h('div', { class: 'nota' }, h('h3', {}, 'Paharnicul'), h('p', {}, q.data, h('br'), q.ore, h('br'), q.masa),
    h('dl', {}, q.r.map(([t, v]) => h('div', {}, h('dt', {}, t), h('dd', {}, String(v))))), h('div', { class: 'total' }, h('span', {}, 'Total'), h('b', {}, q.durata)));
  const trimite = btn('go', 'Trimite nota', e => { e.stopImmediatePropagation(); trimiteNota(poza); });
  const f = foaie('Nota de plată', hartie, [trimite, btn('ghost', 'Joc nou', jocNou)]); f.classList.add('cu-nota');
  if (S.snd) { audio(); ac?.resume(); canta('final'); }
  if (!calm) hartie.querySelectorAll('dl>div,.total').forEach((e, i, L) => { // rândurile se tipăresc pe rând, numerele urcă
    e.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 200, delay: 260 + i * 130, easing: IESE, fill: 'backwards' });
    if (i === L.length - 1) e.lastChild.animate([{ transform: 'scale(1.8) rotate(-8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: 420 + i * 130, easing: IESE, fill: 'backwards' });
    const dd = e.querySelector('dd'), v = +dd?.textContent; if (v > 1) { const t0 = performance.now() + 260 + i * 130; dd.textContent = 0; (function sus() { const k = lim(0, (performance.now() - t0) / 420, 1); dd.textContent = Math.round(v * (1 - (1 - k) ** 3)); if (k < 1 && dd.isConnected !== false) requestAnimationFrame(sus); })(); }
  });
}
async function pozaNotei(q) { // aceeași notă, ca poză. Se face când se deschide nota: iPhone-ul acceptă partajarea doar imediat după atingere
  const L = 1080, sus = 470, H = sus + q.r.length * 92 + 380, c = h('canvas', { width: L, height: H }), x = c.getContext('2d'), INK = '#2b0a16';
  await Promise.all([document.fonts.load('900 130px Sansita', 'Paharnicul'), document.fonts.load('700 48px Rubik', 'Guri ă')]).catch(() => {});
  x.fillStyle = '#c21f48'; x.fillRect(0, 0, L, H); x.fillStyle = '#9d123888'; for (let i = 0; i < L; i += 108) x.fillRect(i, 0, 54, H); for (let i = 0; i < H; i += 108) x.fillRect(0, i, L, 54);
  x.fillStyle = '#f9f2e2'; x.beginPath(); x.moveTo(90, 60); for (let i = 0; i <= 30; i++) x.lineTo(90 + i * 30, i % 2 ? 84 : 60); for (let i = 30; i >= 0; i--) x.lineTo(90 + i * 30, H - (i % 2 ? 84 : 60)); x.fill();
  const scrie = (t, px, py, f, al = 'left', cul = INK) => { x.font = f; x.textAlign = al; x.fillStyle = cul; x.fillText(t, px, py); };
  scrie('Paharnicul', L / 2 + 6, 226, '900 130px Sansita', 'center', '#ffcf24'); scrie('Paharnicul', L / 2, 220, '900 130px Sansita', 'center');
  [q.data, q.ore, q.masa].forEach((t, i) => scrie(t, L / 2, 296 + i * 50, '500 38px Rubik', 'center'));
  const linie = y => { x.strokeStyle = INK; x.lineWidth = 4; x.setLineDash([14, 12]); x.beginPath(); x.moveTo(150, y); x.lineTo(L - 150, y); x.stroke(); x.setLineDash([]); };
  linie(436); q.r.forEach(([t, v], i) => { const y = sus + 60 + i * 92; scrie(t, 150, y, '500 50px Rubik'); scrie(String(v), L - 150, y, '900 66px Sansita', 'right', '#c8102e'); });
  const jos = sus + q.r.length * 92 + 20; linie(jos); scrie('Total', 150, jos + 104, '700 58px Rubik'); scrie(q.durata, L - 150, jos + 108, '900 92px Sansita', 'right'); if (location.hostname.endsWith('.github.io')) scrie(location.host + location.pathname.replace(/index\.html$|\/$/g, ''), L / 2, jos + 200, '500 34px Rubik', 'center');
  return new File([await new Promise(r => c.toBlob(r, 'image/png'))], 'nota-paharnicul.png', { type: 'image/png' });
}
async function trimiteNota(poza) {
  const fis = await poza;
  if (navigator.canShare?.({ files: [fis] })) try { return await navigator.share({ files: [fis] }); } catch (e) { if (e.name === 'AbortError') return; } // s-a răzgândit; altfel, o descarcă
  const u = URL.createObjectURL(fis); h('a', { href: u, download: fis.name }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
}
$('start').onclick = () => {
  if (!CARTI.some(c => pornita(c) && intra(c)) && !S.own.length) { $('err').textContent = 'Alege cel puțin o categorie.'; return pagina('pg-carti'); }
  const noua = !S.game; S.game ??= partida();
  if (tactil && cereFs && !instalat && !inFs()) ecran(false);
  if (!noua) { sunet.carte(); save(); return goTable(); }
  const joaca = (da, m) => { sunetul(da, m); goTable(); };
  foaie('Cum să sune?', [h('p', {}, 'Muzica e a casei, încet, pe fundal. Dacă aveți deja muzică pe telefon, alege doar sunete, iar iPhone-ul să nu fie pe silențios.')],
    [btn('go', 'Muzică și sunete', () => joaca(true, true)), btn('ghost', 'Doar sunete', () => joaca(true, false)), btn('ghost', 'Fără sunet', () => joaca(false, true))], true);
};

/* ---------- Masa ---------- */
const felt = $('felt');
let slots = [], busy = false, D = {}, culcat = false;
function goTable() {
  $('home').hidden = true; $('table').hidden = false; document.body.classList.add('play'); scrollTo(0, 0); muz.stare = 'liber'; muzica();
  wake(); mod('masa', { stare: 'clip', st: 'halba' }); legiUI(); layout();
  const G = S.game; G.laws = G.laws.filter(intra); legiUI(); if (G.open && !intra(byId(G.open.id) || {})) G.open = null; save(); // ați coborât nivelul
  if (G.open) return arata(G.open);
  deal(); zi(zic('inceput')); pandeste(); libere(500);
}
function strangeMasa() { // orice ar fi în curs se oprește și cartea dispare
  opreste(); busy = false; $('open').hidden = true; $('open').replaceChildren(); $('open').removeAttribute('data-carte'); $('flood').className = $('flood0').className = '';
  $('rot').classList.remove('pericol'); privesc = false; arunc = null;
}
function goHome() {
  muzica(false); strangeMasa(); $('table').hidden = true; $('home').hidden = false; document.body.classList.remove('play');
  try { screen.orientation.unlock(); } catch {}
  hero(); renderHome(); saluta('Ce mai schimbăm?');
}

// Paharnicul are două locuri: în spatele mesei și lângă cartea deschisă
let undeE = 'masa';
function mod(unde, poza) {
  undeE = unde; felt.classList.toggle('pe-carte', unde !== 'masa');
  $('gm').hidden = unde === 'ascuns';
  if (poza) $('gm').innerHTML = boier(poza);
  if (D.W) aseaza();
}
function aseaza() {
  const { W, H, gw, gh } = D, g = $('gm').style, z = $('zice');
  sfatLoc(); const pune = (l, t, w, ht) => Object.assign(g, { left: l + 'px', top: t + 'px', width: w + 'px', height: ht + 'px' });
  Object.assign(z.style, { left: '', top: '', right: '', bottom: '', maxWidth: '' });
  z.className = z.className.replace(/\b(st|jos)\b/g, '').trim();
  if (undeE === 'masa') {
    const ht = D.hb, w = ht * 400 / 330, l = W / 2 + ht * .4; pune((W - w) / 2, D.sus, w, ht);
    z.classList.add('st'); Object.assign(z.style, { left: l + 'px', top: Math.max(D.sus + 12, 42) + 'px', maxWidth: Math.min(270, W - l - 14) + 'px' });
  } else {
    pune(4, H - gh + 6, gw, gh); z.classList.add('jos');
    Object.assign(z.style, { left: '12px', bottom: gh + 6 + 'px', maxWidth: gw + 'px' });
  }
}
let ziT;
function zi(text, nr) {
  const z = $('zice'); z.hidden = !text; z.style.fontSize = ''; if (!text) return;
  z.classList.toggle('nr', !!nr); z.classList.remove('mult', 'fuga'); z.textContent = lipit(text); z.classList.remove('pop'); void z.offsetWidth; z.classList.add('pop');
  if (nr) return;
  $('gm').classList.add('vorbeste');
  clearTimeout(ziT); ziT = setTimeout(() => $('gm').classList.remove('vorbeste'), 300 + text.length * 34);
}
let lene;
function pandeste() { // dacă nu mai atinge nimeni ecranul, vă cheamă la ordine; în spatele mesei și adoarme
  clearTimeout(lene);
  const masa = undeE === 'masa';
  lene = setTimeout(() => {
    if (ocupat || busy) return; zi(zic('dormit'));
    if (masa) lene = setTimeout(() => { mod('masa', { stare: 'somn', st: 'halba' }); zi('Zzz…'); }, 40000);
  }, masa ? 28000 : 90000);
}

function layout() {
  if ($('table').hidden) return;
  const tw = $('table').clientWidth, th = $('table').clientHeight; culcat = tactil && th > tw;
  Object.assign($('rot').style, { width: (culcat ? th : tw) + 'px', height: (culcat ? tw : th) + 'px', transform: culcat ? `translateX(${tw}px) rotate(90deg)` : 'none' });
  $('rot').classList.toggle('culcat', culcat);
  const rw = culcat ? th : tw, rh = culcat ? tw : th;
  $('rama').querySelectorAll('rect').forEach(x => { for (const [k, v] of Object.entries({ x: 6, y: 6, width: rw - 12, height: rh - 12, rx: tactil ? 38 : 16 })) x.setAttribute(k, v); });
  for (const [k, v] of Object.entries({ m: Math.hypot(rw, rh) * 1.15, d: rh * .74, f: rh * .235 })) $('semnal').style.setProperty('--' + k, v + 'px');
  D.rw = rw; D.rh = rh;
  const W = felt.clientWidth, H = felt.clientHeight, gw = lim(150, W * .33, 330); felt.classList.toggle('ingust', W < 720); felt.style.setProperty('--nav', (W > 1000 ? 42 : 32) + 'px');
  const hb = Math.min(H * .66, W * .42), N = 9, ch = Math.min(H * .43, W * .27, 250), y0 = H * .73, sus = Math.max(2, y0 - ch / 2 - hb * .7);
  D = { ...D, W, H, gw, gh: Math.min(gw * .825, H * .62), hb, sus };
  felt.style.setProperty('--rx', gw / 2 + 84 + 'px'); felt.style.setProperty('--ry', H - D.gh * .52 + 80 + 'px');
  $('zice').style.setProperty('--nr', lim(54, H - D.gh - 92, 120) + 'px');
  // evantaiul de cărți
  const cw = ch / 1.42, pas = Math.min(cw * .74, (W - 30 - cw) / (N - 1)), R = W * 1.15;
  const el = $('spread'); el.replaceChildren(); slots = [];
  for (let i = 0; i < N; i++) {
    const s = (i - (N - 1) / 2) * pas / R, x = W / 2 + R * Math.sin(s), y = y0 + R * (1 - Math.cos(s)), j = s * 180 / Math.PI;
    const b = h('button', { type: 'button', class: 'slot', 'aria-label': 'Cartea ' + (i + 1), style: `width:${cw}px;height:${ch}px;left:${x - cw / 2}px;top:${y - ch / 2}px;--j:${j}deg` }, back());
    slots.push({ b, x, y, j, cw, ch }); el.append(palpabil(b));
  }
  aseaza();
  if ($('open').dataset.carte) placeCard(); else sfatLoc();
}
const back = rau => h('div', { class: 'back' + (rau ? ' rau' : '') }, icon('boier'));
const CRESTE_LA = 4; // la câte cărți mai pică o gură în pușculiță
function puscUI() { // apare doar dacă o carte cu pușculița poate ieși în partida asta
  const p = $('pusc'), n = cate('U'), era = +p.dataset.n; p.hidden = !CARTI.some(c => c.pusc && pornita(c) && intra(c));
  $('n-pusc').textContent = guri('U'); p.setAttribute('aria-label', 'Pușculița: ' + guri('U')); p.dataset.n = n;
  if (!p.hidden && era && era !== n && !calm) p.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25) rotate(-4deg)', offset: .4 }, { transform: 'scale(1)' }], { duration: 600, easing: 'ease-out' });
}
$('pusc').onclick = () => foaie('Pușculița', [h('p', {}, 'Acum sunt în ea: ', h('b', {}, guri('U')), '.'), h('p', {}, `La fiecare ${CRESTE_LA} cărți mai pică o gură, fără limită.`), h('p', {}, 'Când iese cartea „Pușculița”, arunci moneda: ori scapi și ea crește, ori bei tot ce s-a strâns.')]);
function legiUI() {
  puscUI(); jucateUI(); $('b-laws').hidden = !S.game.laws.length; $('n-laws').textContent = S.game.laws.length; $('b-inapoi').hidden = !S.game.last; $('b-snd').dataset.mod = !S.snd ? 'mut' : S.muz ? 'muzica' : 'sunete'; }
function deal() { // cărțile se desfac în evantai
  const m = slots[4];
  slots.forEach((s, i) => s.b.animate([{ transform: `translate(${m.x - s.x}px,${m.y - s.y + 60}px) rotate(0deg)`, opacity: 0 }, { transform: `rotate(${s.j}deg)`, opacity: 1 }], { duration: calm ? 1 : 520, delay: calm ? 0 : 60 + i * 28, easing: 'cubic-bezier(.2,1.2,.4,1)', fill: 'backwards' }));
}

/* ---------- Locurile din cerc ---------- */
// k = câte locuri spre stânga celui care a tras cartea
function locuri() {
  const n = S.n, f = Math.floor(n / 2), L = [];
  if (n === 2) return [{ k: 1, tip: 'fata' }];
  if (n > 3) L.push({ k: f, tip: 'fata' });
  for (let i = 1; i <= 3; i++) if (i < n / 2 && !(i === f && n > 3)) L.push({ k: i, tip: 'st', i }, { k: n - i, tip: 'dr', i });
  if (n === 5) L.push({ k: 3, tip: 'dr', i: 2 });
  return L;
}
const ORD = ['', '', 'a doua', 'a treia'];
function spune(l, dativ) {
  const parte = l.tip === 'st' ? 'stânga' : 'dreapta';
  if (l.tip === 'fata' || l.i === 1) return (dativ ? 'persoanei' : 'persoana') + (l.tip === 'fata' ? ' din fața ta' : ` din ${parte} ta`);
  return dativ ? `celei de-${ORD[l.i]} persoane din ${parte}` : `${ORD[l.i]} persoană din ${parte}`;
}
function cerc(l) { // desen mic: telefonul, tu, persoana vizată
  let s = '<svg class="cerc" viewBox="0 0 104 104" aria-hidden="true"><rect x="32" y="41" width="40" height="22" rx="5" fill="#2b0a16" opacity=".16"/>';
  const P = k => { const a = (90 + k * 360 / S.n) * Math.PI / 180; return [52 + 39 * Math.cos(a), 52 + 39 * Math.sin(a)]; };
  for (let k = 1; k < S.n; k++) if (k !== l.k) { const [x, y] = P(k); s += `<circle cx="${x}" cy="${y}" r="6" fill="#2b0a16" opacity=".28"/>`; }
  const [x, y] = P(l.k), [a, b] = P(0), dx = x - a, dy = y - b, d = Math.hypot(dx, dy);
  s += `<path d="M${a + dx / d * 15} ${b + dy / d * 15}L${x - dx / d * 17} ${y - dy / d * 17}" stroke="#e8264a" stroke-width="4" stroke-dasharray="1 8" stroke-linecap="round"/>
    <circle cx="${a}" cy="${b}" r="12" fill="#2b0a16"/><text x="${a}" y="${b + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff0e8">tu</text>
    <circle cx="${x}" cy="${y}" r="12.5" fill="#e8264a"/><path d="M${x - 5} ${y - 4}h10l-1.5 10h-7z" fill="#fff"/></svg>`;
  return svg(s);
}

/* ---------- Tragerea cărții ---------- */
const byId = id => id === 'apa' ? CARTEA_APEI : id === 'mina' ? CARTEA_MINEI : id === 'blestem' ? BLESTEMUL : id === 'blestem3' ? BLESTEMUL_FINAL : typeof id === 'number' ? CARTI[id] : { cat: ['propria'], tip: 'propria', t: 'Cartea casei', d: id.slice(2) };
const CU_LOC = /\{[pP]d?\}|\[(cineva|nume)\]/;
function draw() {
  const G = S.game;
  const apa = APA_LA[S.lvl], obosita = c => tare(c) && G.played - (G.tare ?? -99) < PAUZA_TARE[S.lvl];
  if (G.played && G.played % apa === 0 && !G.apa) { G.apa = true; return { id: 'apa' }; }
  if (G.played % apa) G.apa = false;
  if (G.blestem?.length && G.played >= G.blestem[0]) { G.blestem.shift(); return { id: G.blestem.length ? 'blestem' : 'blestem3', v: 0 }; }
  if (G.mina != null && G.played >= G.mina) { G.mina = null; return { id: 'mina', v: 0 }; } // mina ascunsă mai devreme
  const ok = c => intra(c) && (c.min || 2) <= S.n && (c.joc !== 'degete' || multitouch) && (!c.amnistie || G.laws.filter(l => l.cad).length > 1)
    && (!c.cere || G.laws.some(l => l.cad)) && !(c.mina && G.mina != null) && !(c.blestem && G.blestem?.length)
    && !(c.odata && G.odata?.includes(c.t)) && (c.joc !== 'mesaj' || S.snd)
    && (!c.tine || (c.unic ? !G.laws.some(l => l.unic === c.unic && G.played - l.de < 2 * S.n) : (c.bilet || G.laws.filter(l => l.tine === c.tine && l.cad && !l.unic).length < 3) && (c.multe || !G.laws.some(l => l.t === c.t))));
  const groups = {};
  let toate = [...CARTI.map((c, id) => ({ id, c })).filter(x => pornita(x.c)), ...S.own.map(t => ({ id: 'p:' + t, c: byId('p:' + t) }))]
    .filter(x => ok(x.c));
  const usoare = toate.filter(x => !obosita(x.c)); if (usoare.length) toate = usoare;
  const vazute = new Set((G.recent || []).slice(-15).map(id => byId(id)).filter(Boolean).map(c => c.t + c.d)), altele = toate.filter(x => !vazute.has(x.c.t + x.c.d)); if (altele.length) toate = altele; // nici copiile nu revin prea repede
  toate.forEach(x => (groups[grup(x.c)] ??= []).push(x));
  if (Object.keys(groups).length > 2) delete groups[G.lastC]; // nu de două ori la rând din aceeași categorie
  const recent = G.recent ??= [], obosit = p => groups[p].every(x => recent.includes(x.id)); // pachete mici: nu repeta prea des
  const bun = Object.keys(groups).filter(p => !obosit(p));
  const list = groups[pick((bun.length ? bun : Object.keys(groups)).flatMap(p => Array(pondere(p)).fill(p)))];
  let fresh = list.filter(x => !G.used.includes(x.id));
  if (!fresh.length) { const ids = list.map(x => x.id); G.used = G.used.filter(u => !ids.includes(u)); fresh = list.filter(x => !recent.includes(x.id)); if (!fresh.length) fresh = list; }
  const other = fresh.filter(x => x.c.t !== G.lastT && !(x.c.joc && x.c.joc === G.lastJ)); if (other.length) fresh = other;
  const tip = pick([...new Set(fresh.map(x => x.c.tip))]); // întâi felul cărții, apoi cartea: ies pe rând tu, vecinii, toată masa
  const { id, c } = pick(fresh.filter(x => x.c.tip === tip));
  if (tare(c)) G.tare = G.played; if (c.odata) (G.odata ??= []).push(c.t);
  const v = rnd(3) - 1; G.used.push(id); recent.push(id); recent.splice(0, recent.length - 25); G.lastT = c.t; G.lastJ = c.joc; G.lastC = grup(c);
  if (!CU_LOC.test(c.d)) return { id, v };
  const L = locuri(), nou = L.filter(l => l.k !== G.lastK), l = c.poz && L.find(x => x.tip === c.poz) || pick(nou.length ? nou : L); G.lastK = l.k;
  return { id, v, l };
}
const lipit = s => s.replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060');
const mare = s => s[0].toUpperCase() + s.slice(1);
// Culori: roșu = se bea, verde = dai sau scapi, albastru = despre cine e vorba. Restul rămâne negru
const DOZA = '(?:\\{[\\dMU]\\}|(?:câte )?un shot|shotul|o gură|\\d+ guri|gurile|cap la pahar)', LEG = '(?: (?:și|tu|tot|toți|amândoi|câte|\\{pd\\}))*';
const COLORAT = new RegExp(`(^|[^\\p{L}])(?:((?:împarți|împarte|dai|dă|dați)${LEG} ${DOZA}|le împarți|scapi|scapă|scăpați)|((?:(?:mai )?(?:bei|bea|beau|beți)${LEG} )?${DOZA}|le (?:bei|bea)(?: tu)?)|(\\{pd?\\}|toată (?:masa|lumea)|restul(?: mesei)?|toți ceilalți))(?!\\p{L})`, 'giu');
const fraze = text => text.replace(/([.!?…]”?)\s+(?=[\p{Lu}\d{„])/gu, '$1\n').split('\n');
const randuri = (text, l) => fraze(text).flatMap(f => [h('span', { class: 'rand' }, rich(f, l)), ' ']); // câte o frază pe rând
function rich(text, l, m) {
  const spus = (s, prim) => s.split(/(\{\w+\}|\[cineva\]|\[nume\])/).filter(Boolean).map((b, i) => {
    const k = /^\[/.test(b) ? (prim && !i ? 'P' : 'p') : b.match(/^\{(\w+)\}$/)?.[1];
    if (!k) return lipit(b); // „spus-o” rămâne pe un rând
    if (/^[\dMU]$/.test(k)) return h('b', { class: 'guri-t' }, guri(+k || k, m));
    const t = l ? spune(l, k === 'pd') : k === 'pd' ? 'cuiva' : 'cineva';
    return h('b', {}, lipit(k === 'P' ? mare(t) : t));
  });
  return fraze(text).flatMap((f, n) => {
    const out = n ? [' '] : []; let de = 0;
    const simplu = (t, prim) => { const q = prim && t.match(/^([^:„]{2,40}:)(.*)$/s); q ? out.push(h('b', { class: 'daca' }, spus(q[1], true)), ...spus(q[2])) : out.push(...spus(t, prim)); };
    for (const r of f.matchAll(COLORAT)) {
      const i = r.index + r[1].length, t = r[2] || r[3] || r[4];
      if (i > de) simplu(f.slice(de, i), !de);
      out.push(h('b', { class: r[2] ? 'c-dai' : r[3] ? 'c-bei' : 'c-cine' }, spus(t, !i))); de = i + t.length;
    }
    if (de < f.length) simplu(f.slice(de), !de);
    return out;
  });
}

// Despre ce e cartea: desenul mare din panoul din dreapta
const GESTURI = [[/piatră, hârtie/i, 'foarfeca'], [/fumăt/i, 'tigara'], [/telefo|mesaj|suni |google|whatsapp|instagram|emoji|galeri[ae] ?|selfie|olx|alarme|aplicați|scrii unui|notificare/i, 'telefon'], [/ochi|clipe|privir/i, 'ochi'], [/(^|[^\p{L}])(cânt[iăe]|versu|manea|toast|roast|comentezi|muzic|autotune|piese|accent)/iu, 'microfon'], [/tinder|(^| )ex\.|cupla|geloz|agăț/i, 'inima']];
function tema(c) {
  if (ASCUNSE.includes(c.joc)) return c.cat.includes('shot') ? 'shot' : c.joc === 'pacaleala' ? 'toti' : 'halba'; // capcanele nu se dau de gol
  if (c.joc === 'bomba' || c.joc === 'mina') return 'bomba';
  if (c.pusc) return 'pusculita';
  if (['moneda', 'zar', 'roata'].includes(c.joc)) return c.joc === 'zar' ? 'zaruri' : c.joc === 'moneda' ? 'moneda' : 'mirare';
  if (c.tip === 'apa') return 'apa';
  if (!['vot', 'niciodata', 'adevar'].includes(c.cat[0])) { const q = GESTURI.find(([r]) => r.test(c.t + ' ' + c.d)); if (q) return q[1]; }
  return c.cat[0] === 'timp' ? 'ceas' : CATEGORII.find(k => k.id === c.cat[0])?.desen || 'halba';
}

/* ---------- O atingere oriunde = mai departe ---------- */
let clock = 0, ocupat = false, liberLa = 0, sfatT, privesc = false, singura = false, timers = [], live = 0, laAtingere = null;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function opreste() { laAtingere = null; singura = false; $('semnal').replaceChildren(); $('rama').querySelectorAll('rect').forEach(x => x.getAnimations().forEach(a => a.cancel())); timers.forEach(clearTimeout); timers = []; live++; clearInterval(clock); clearTimeout(lene); clearTimeout(sfatT); $('gm').classList.remove('sperie'); $('sfat').classList.remove('da'); }
// De când se poate atinge iar: puțin după ce apare cartea, ca o atingere dublă să nu sară peste ea
function libere(ms) { ocupat = false; liberLa = performance.now() + ms; clearTimeout(sfatT); sfatT = setTimeout(() => $('sfat').classList.add('da'), ms); }
function sfatLoc() {
  const pe = $('open').dataset.carte, z = $('sfat');
  z.classList.toggle('plin', !pe); z.lastChild.textContent = undeE === 'masa' ? 'Atinge o carte' : singura ? 'Ești gata? Atinge și pornește' : 'Atinge sau arunc-o de pe masă';
  Object.assign(z.style, pe ? { left: D.cx + 28 + 'px', top: D.cy + D.ch - 34 + 'px', right: '', bottom: '' } : { left: '', top: '', right: '14px', bottom: '12px' });
}
$('sfat').append(line('M9 11V5a2 2 0 0 1 4 0v6l5 1.5c1.5.5 2 1.500 1.700 3L18.500 21H11l-5-6c-.8-1 .6-2.600 1.800-1.800L9 14z'), h('span', {}, 'Atinge sau arunc-o de pe masă'));

function inainte(slot, peButon) {
  if (laAtingere) return laAtingere(peButon);
  if (busy || ocupat || performance.now() < liberLa) return;
  if (privesc) { privesc = false; return arata(S.game.open); }
  let gata = [];
  if (undeE !== 'masa') gata = incheie(); else slot ??= pick(slots);
  S.game.open = draw(); noteaza(S.game.open); save(); sunet.carte(); arata(S.game.open, slot, gata);
}
function noteaza(o) { // ce intră pe nota de plată
  const c = byId(o.id); if (!c) return;
  const n = S.game.nota ??= {}, plus = (k, x = 1) => { n[k] = (n[k] || 0) + x; }, m = { g: c.g || 1, v: o.v || 0 };
  plus('guri', Math.max(0, ...(c.d.match(/\{[1-4M]\}/g) || []).map(d => cate(+d[1] || d[1], m))));
  if (/\bshot/i.test(c.d)) plus('shot'); if (/cap la pahar/i.test(c.d)) plus('cap'); if (['bomba', 'mina'].includes(c.joc)) plus('bombe'); if (c.cat[0] === 'capcane') plus('capcane'); if (o.id === 'apa') plus('apa');
}
function aminteste() { // din când în când, în locul replicii, Paharnicul amintește pe rând câte o regulă
  const G = S.game, L = G.laws.filter(l => l.cad && l.de < G.played - 1);
  if (!L.length || G.played - (G.amintit ?? 0) < 4) return '';
  const l = L.reduce((a, b) => (b.zis ?? -1) < (a.zis ?? -1) ? b : a); l.zis = G.amintit = G.played; save();
  $('b-laws').animate([{ transform: 'none' }, { transform: 'scale(1.25)' }, { transform: 'none' }], { duration: calm ? 1 : 500, iterations: 2 });
  return `Nu uitați: ${l.t}!`;
}
function incheie() { // cartea de pe masă s-a jucat: numără tura și expiră legile
  const G = S.game, o = G.open, c = byId(o.id), jos = [];
  if (c.amnistie) G.laws = G.laws.filter(l => !l.cad); // free pass-urile rămân
  G.laws = G.laws.filter(l => l.tine === 'joc' || --l.left > 0 || !jos.push(l.t));
  if (c.unic) G.laws = G.laws.filter(l => l.unic !== c.unic); // titlul trece mai departe
  // o tură = până îi vine iar rândul celui care a tras cartea
  if (c.tine) G.laws.push({ t: c.t, d: c.lege || c.d, tine: c.tine, pana: c.pana, unic: c.unic, left: Math.max(1, S.n - 1), g: c.g, v: o.v, niv: c.niv, cad: !c.bilet, bilet: c.bilet, dublu: c.dublu, de: G.played });
  if (c.gata) G.laws = G.laws.filter(l => l.unic !== c.gata);
  if (c.mina) G.mina = G.played + 2 + rnd(Math.max(4, S.n));
  if (c.blestem) { let k = G.played; G.blestem = [0, 1, 2].map(() => k += 3 + rnd(3)); }
  G.last = o; G.played++; if (G.played % CRESTE_LA === 0) G.pusc = cate('U') + 1;
  legiUI();
  return jos;
}
felt.addEventListener('click', e => {
  if (e.target.closest('nav,.foaie,.half,#tabela')) return;
  const b = e.target.closest('.slot'); inainte(b ? slots.find(s => s.b === b) : undefined, !!e.target.closest('.start'));
});
addEventListener('keydown', e => { if (!$('table').hidden && !e.repeat && [' ', 'Enter', 'ArrowRight'].includes(e.key) && !e.target.closest?.('nav,.foaie,#tabela')) { e.preventDefault(); inainte(undefined, !!e.target.closest?.('.start')); } });

// Cartea se poate și arunca de pe masă cu degetul: te urmează, iar dacă nu e momentul, trage înapoi
let arunc = null, tras = false;
{
  const el = $('open'); let t = null;
  const poate = () => !busy && !ocupat && performance.now() >= liberLa && !(laAtingere && el.querySelector('.start'));
  const local = (dx, dy) => culcat ? [dy, -dx] : [dx, dy]; // masa e întoarsă pe telefonul ținut drept
  el.addEventListener('pointerdown', e => { if (e.isPrimary && !busy && el.dataset.carte && !e.target.closest('button')) t = { X: e.clientX, Y: e.clientY, x: 0, y: 0, vx: 0, vy: 0, la: e.timeStamp }; });
  addEventListener('pointermove', e => {
    if (!t || !e.isPrimary) return;
    let [x, y] = local(e.clientX - t.X, e.clientY - t.Y); if (!t.on && Math.hypot(x, y) < 10) return;
    if (busy || !el.dataset.carte) { t = null; return; }
    if (!t.on) { t.on = true; el.getAnimations().forEach(a => a.cancel()); }
    const l = Math.hypot(x, y), acum = e.timeStamp, dt = Math.max(1, acum - t.la), k = poate() ? 1 : 34 * Math.log1p(l / 34) / l; x *= k; y *= k;
    t.vx = t.vx * .5 + (x - t.x) / dt * .5; t.vy = t.vy * .5 + (y - t.y) / dt * .5; t.x = x; t.y = y; t.la = acum;
    el.style.transform = `translate(${x}px,${y}px) rotate(${t.r = lim(-16, x * .045, 16)}deg)`;
  });
  const gata = e => {
    if (!t || !e.isPrimary) return; const a = t; t = null; if (!a.on) return;
    tras = true; setTimeout(() => { tras = false; }, 60); // clicul de după tragere nu se pune
    if (e.timeStamp - a.la > 90) a.vx = a.vy = 0; // s-a oprit înainte să dea drumul
    const v = Math.hypot(a.vx, a.vy), dus = Math.hypot(a.x, a.y), inainteaza = a.vx * a.x + a.vy * a.y >= 0;
    if (e.type === 'pointerup' && poate() && inainteaza && (dus > D.H * .3 || v > .5 && dus > 24)) {
      if (!Math.hypot(a.vx, a.vy)) { a.vx = a.x / dus; a.vy = a.y / dus; }
      if (!laAtingere) { arunc = { x: a.x, y: a.y, r: a.r, vx: a.vx, vy: a.vy }; inainte(); if (!arunc) return; arunc = null; }
      else inainte();
    }
    const de = el.style.transform; el.style.transform = ''; el.animate([{ transform: de }, { transform: 'none' }], { duration: calm ? 1 : 520, easing: ARC });
  };
  addEventListener('pointerup', gata); addEventListener('pointercancel', gata);
  document.addEventListener('click', e => { if (tras && !$('table').hidden) { e.stopPropagation(); e.preventDefault(); tras = false; } }, true);
}

/* ---------- Cartea deschisă ---------- */
const ASCUNSE = ['pacaleala', 'creste', 'mesaj']; // capcane care se prefac că sunt cărți liniștite
const pericol = c => !ASCUNSE.includes(c.joc) && !!(c.joc || c.sec || tare(c)); // cu ceas sau cu risc: toată masa trebuie să fie atentă
const cuRisc = c => c.risc; // bei acum sau arunc moneda
const ARUNCA = { moneda: 'Aruncă moneda', zar: 'Aruncă zarul', roata: 'Învârte roata' }; // pornesc doar din buton, după ce ați citit
const arunci = c => !!ARUNCA[c.joc] && !c.risc;
const porneste = c => ['bomba', 'deborda', 'alarma'].includes(c.joc) || !!(c.sec && c.singur); // pornesc singure, după ce apucă să citească și cine citește încet
// Cineva se pregătește: ceasul așteaptă. La „cartea dinainte” așteaptă toate, ca o carte sărită din greșeală să se poată juca
const cuStart = c => c.sec && !c.singur || c.joc === 'misiune' || arunci(c) || privesc && porneste(c);
function front(c, l) {
  const doze = [...new Set((c.d.match(/\{[\dMU]\}/g) || []))], m = doze.length === 1 ? cate(+doze[0][1] || doze[0][1]) : 0;
  const una = c.pusc ? 'pusculita' : /cap la pahar/i.test(c.d) ? 'cap' : /\bshot/i.test(c.d) ? 'shot' : c.joc === 'roata' ? 'mirare' : '';
  const semn = tema(c), k = CATEGORII.find(q => q.id === c.cat[0]), nr = CARTI.findIndex(q => q.t === c.t && q.d === c.d) + 1;
  // Panoul: desenul mare, cine e vizat și, jos, cât se bea. Pe margine, seria și numărul, ca pe etichetele de chibrituri
  const miza = una === 'pusculita' ? [h('b', {}, String(cate('U'))), icon('halba')] : una && una !== semn ? [icon(una), ['shot', 'cap'].includes(una) ? h('i', {}, una) : null] : !una && m ? [h('b', { 'data-n': m }, String(m)), icon('halba')] : null;
  return h('div', { class: 'front k-' + (pericol(c) ? 'rau rau' : c.tip) + (cuStart(c) || cuRisc(c) ? ' cu-start' : ['nuatinge', 'creste'].includes(c.joc) && !privesc ? ' cu-ispita' : '') },
    h('div', { class: 'txt' }, h('h2', {}, c.t), h('p', {}, randuri(c.d, l)), marcaj(c)),
    h('div', { class: 'panou' + (l ? ' cu-cerc' : '') }, h('div', { class: 'scena' }, icon(semn, 'semn m-' + semn)), l ? cerc(l) : null, miza ? h('div', { class: 'miza' }, miza) : null,
      h('span', { class: 'seria', 'aria-hidden': 'true' }, (k ? k.nume : 'Paharnicul') + (nr ? ' · nr. ' + nr : ''))),
    cuStart(c) || cuRisc(c) ? h('div', { class: 'act' }, h('button', { type: 'button', class: 'start' }, cuRisc(c) ? 'Risc' : [line('M8 5l11 7-11 7z'), c.sec ? `Start ${c.sec} s` : ARUNCA[c.joc] || (c.joc === 'misiune' ? 'Arată-mi' : 'Start')]), btn('sari', cuRisc(c) ? 'Beau' : privesc ? 'Mai departe' : 'Altă carte', e => { e.stopPropagation(); if (busy) return; laAtingere = null; ocupat = false; liberLa = 0; inainte(); })) : null);
}
function placeCard() {
  const el = $('open'), { W, H, gw } = D, x = gw + 12, w = Math.min(W - x - 14, 760), sus = 36, ht = Math.min(H - 47, 480); // deasupra cărții stă tabela
  D.cx = x + (W - x - 14 - w) / 2; D.cy = Math.max((H - ht) / 2 - 2, sus); D.ch = ht;
  Object.assign(el.style, { left: D.cx + 'px', top: D.cy + 'px', width: w + 'px', height: ht + 'px' }); el.dataset.carte = 1; el.classList.toggle('mic', ht < 310);
  const t = el.querySelector('.txt'), potriveste = () => { // cât mai mare: se citește de la distanță
    let s = lim(20, w / 11.5, 60);
    do t.style.setProperty('--fs', s + 'px'); while ((t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) && (s -= 1) > 13);
    return s;
  };
  el.classList.remove('strans'); if (potriveste() < 20) { el.classList.add('strans'); potriveste(); } // ecran mic: frazele curg una după alta
  sfatLoc();
}
const citire = c => lim(8000, 4000 + (c.t + c.d).length * 75, 12000); // cât să citească tare și cine citește încet; cine e gata atinge și pornește
const paza = c => lim(1200, 800 + c.d.length * 22, 4000); // o atingere din greșeală nu sare peste cartea abia venită
async function arata(o, from, gata = []) {
  const c = byId(o.id), el = $('open'), fl = $('flood'), f0 = $('flood0');
  if (!c) { S.game.open = null; return inainte(); }
  const plecare = arunc; arunc = null;
  opreste(); busy = true; ocupat = false; miza = { g: c.g || 1, v: o.v || 0 };
  const { W, H, gw, gh } = D, eraMasa = undeE === 'masa';
  // cartea veche pleacă, culoarea nouă se varsă peste cea veche
  if (!el.hidden && el.firstChild) {
    const v = el.cloneNode(true); v.removeAttribute('id'); v.className = 'pleaca'; felt.append(v);
    // aruncată cu degetul: pleacă încotro a fost împinsă. Atinsă: alunecă în jos
    const { x = 0, y = 0, r = 0, vx = 0, vy = 0 } = plecare || {}, l = Math.hypot(vx, vy) || 1, d = Math.hypot(W, H) * 1.05;
    anim(v, [{ transform: `translate(${x}px,${y}px) rotate(${r}deg)` }, { transform: plecare ? `translate(${x + vx / l * d}px,${y + vy / l * d}px) rotate(${r * 2 + vx / l * 26}deg)` : `translate(${W * .16}px,${H * 1.1}px) rotate(14deg)` }], plecare ? lim(260, d / Math.max(l, 1.6), 420) : 340, plecare ? 'cubic-bezier(.2,.4,.5,1)' : 'cubic-bezier(.4,.1,.8,.7)').then(() => v.remove());
  }
  f0.className = fl.className; f0.style.opacity = eraMasa ? 0 : 1;
  const rau = pericol(c); clima(rau && !privesc ? 'pericol' : 'liber'); $('rot').classList.toggle('pericol', rau); if (rau && !privesc) sunet.pericol(); if (rau && !privesc) vibra([120, 70, 120, 70, 260]);
  fl.className = 'k-' + (rau ? 'rau' : c.tip); fl.getAnimations().forEach(a => a.cancel());
  const x = from ? from.x : gw * .8, y = from ? from.y : H - gh * .55;
  anim(fl, [{ opacity: 1, clipPath: `circle(0px at ${x + 80}px ${y + 80}px)` }, { opacity: 1, clipPath: `circle(${W + H}px at ${x + 80}px ${y + 80}px)` }], 620, 'ease-out');
  el.removeAttribute('data-carte'); el.removeAttribute('style'); el.hidden = false; legiUI();
  const id = live;
  // la „cartea dinainte” (privesc) mini-jocurile nu mai pornesc, se vede doar textul
  if (!privesc && ['sticla', 'reflex', 'halba', 'degete'].includes(c.joc)) { // jocurile pe tot ecranul
    ocupat = true; el.replaceChildren(); Object.assign(el.style, { left: 0, top: 0, width: '100%', height: '100%' }); sfatLoc();
    ({ sticla, reflex: duel, halba: duel, degete })[c.joc](el, c, o.l);
    await wait(calm ? 0 : 400); busy = false; return;
  }
  const fata = front(c, o.l); palpabil(fata, true); fata.querySelectorAll('.act button').forEach(b => palpabil(b));
  el.replaceChildren(h('div', { class: 'flip' }, fata, back(rau))); placeCard();
  mod('carte', POZA[c.tip]);
  const start = async () => { // textul rămâne pe loc, dispar doar butoanele
    laAtingere = null; ocupat = true; el.querySelector('.act')?.remove(); if (c.joc) return ({ misiune, moneda, zar, roata, bomba, deborda, alarma })[c.joc](el, c, o.l); await semnal('ceas'); if (id !== live) return; libere(400); numara(c.sec);
  };
  zi(gata.length ? `${gata.length > 1 ? 'S-au terminat' : 'S-a terminat'}: ${gata.join(', ')}.` : c.joc === 'misiune' && !privesc ? 'Întâi toată lumea închide ochii. Apoi apeși tu.' : !privesc && !cuStart(c) && !porneste(c) && aminteste() || zic(cuStart(c) && !arunci(c) ? 'asteapta' : c.tip));
  const flip = el.firstChild, w = el.clientWidth, ht = el.clientHeight, sx = from ? from.ch / w : .3, sy = from ? from.cw / ht : .3;
  const mesaj = c.joc === 'mesaj' && !privesc; if (mesaj) zi('');
  if (!calm) { // cade pe masă, apoi se citește de sus în jos: titlul, rândurile, panoul
    later(() => { if (id !== live) return; if (!rau) vibra(14); $('scena').animate([{ transform: 'none' }, { transform: 'translateY(3px)' }, { transform: 'none' }], { duration: 160, easing: 'ease-out' }); }, 250);
    if (!mesaj) el.querySelectorAll('.txt h2,.txt .rand,.txt .tine,.panou .cerc,.miza').forEach((e, i) => { if (e.matches('.rand') && getComputedStyle(e).display === 'inline') return; e.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 230 + i * 55, easing: IESE, fill: 'backwards' }); });
    const nr = el.querySelector('.miza b[data-n]'), n = +nr?.dataset.n; // numărul urcă până la câte guri sunt
    if (n > 1 && !mesaj) for (let i = 1; i <= n; i++) { if (i === 1) nr.textContent = 1; later(() => { nr.textContent = i; nr.animate([{ transform: `scale(${i === n ? 1.45 : 1.16})` }, { transform: 'none' }], { duration: i === n ? 320 : 110, easing: IESE }); }, 520 + i * Math.min(75, 420 / n)); }
  }
  await Promise.all([
    anim(el, [{ transform: `translate(${x - D.cx - w / 2}px,${y - D.cy - ht / 2}px) rotate(${90 + (from ? from.j : -20)}deg) scale(${sx},${sy})` }, { transform: 'translate(0px,0px) rotate(0deg) scale(1,1)' }], 640, ARC),
    anim(flip, [{ transform: 'rotateY(180deg)' }, { transform: `rotateY(${mesaj ? 180 : 0}deg)` }], 420, 'cubic-bezier(.3,.1,.2,1)')]);
  if (mesaj) { // cartea stă cu fața în jos cât sună „telefonul”
    await wait(900); if (id !== live) return; sunet.mesaj(); vibra([90, 60, 90]);
    await wait(2300); if (id !== live) return; await anim(flip, [{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], 500);
  }
  if (id !== live) return;
  // fără 3D după animație, ca atingerile să fie sigure pe iOS
  flip.getAnimations().forEach(a => a.cancel()); el.getAnimations().forEach(a => a.cancel()); flip.lastChild.remove(); flip.style.transformStyle = 'flat';
  busy = false;
  if (cuRisc(c)) { ocupat = true; later(() => { laAtingere = e => { if (!e) return; laAtingere = null; el.querySelector('.act')?.remove(); moneda(el, c, o.l); }; }, 400); return; }
  if (cuStart(c)) { // Start sau, după ce ați citit, oriunde pe ecran; aruncările și cărțile întoarse, doar din buton
    const deLa = privesc || arunci(c) ? Infinity : performance.now() + paza(c);
    ocupat = true; later(() => { laAtingere = e => { if (e || performance.now() > deLa) start(); }; }, 400); return;
  }
  if (privesc) { if (c.intors) scrie(el, c.intors, o.l); return libere(500); } // capcana s-a descoperit deja
  if (porneste(c)) {
    const hai = () => { if (!singura) return; singura = false; $('sfat').classList.remove('da'); sfatLoc(); start(); };
    ocupat = singura = true; sfatLoc(); later(() => { laAtingere = hai; $('sfat').classList.add('da'); }, paza(c)); later(hai, citire(c)); return;
  }
  if (c.joc) { ocupat = true; later(() => ({ pacaleala, nuatinge, creste, mesaj: () => libere(paza(c)), mina })[c.joc](el, c, o.l), c.joc === 'mina' ? 600 : 0); return; }
  libere(paza(c)); pandeste();
}
function numara(sec) { // Paharnicul numără în balon, iar marginea ecranului se golește, să se vadă din orice parte
  let s = sec; clearTimeout(lene); zi(String(s), true); sunet.tic(); clearInterval(clock);
  const t = $('rama').querySelector('.timp'); t.classList.remove('fuga');
  t.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -100 }], { duration: sec * 1000, fill: 'forwards' });
  clock = setInterval(async () => {
    if (--s <= 0) {
      clearInterval(clock); const id = live; ocupat = true; $('sfat').classList.remove('da'); sunet.stop(); vibra(700);
      mod('carte', { stare: 'bucuros', st: 'halba', dr: 'ceas' }); zi(zic('timp'));
      await strigat('STOP!'); if (id === live) { libere(300); pandeste(); }
      return;
    }
    $('zice').textContent = s;
    if (s <= 5) { t.classList.add('fuga'); $('zice').classList.add('fuga'); sunet.tic(); puls(1); }
  }, 1000);
}

/* ---------- Semnale pentru toată masa ---------- */
let pulsT = 0;
function puls(tare) { // bătaie pe marginea ecranului; cel mult 2-3 pe secundă, ca să nu deranjeze ochii sensibili
  const t = performance.now(); if (calm || t - pulsT < 400) return; pulsT = t;
  $('rama').querySelector('.puls').animate([{ opacity: .95 * tare }, { opacity: 0 }], { duration: 340, easing: 'ease-out' });
}
const pune = (cls, ...kids) => { const e = h('div', { class: cls }, ...kids); $('semnal').append(e); return e; };
const inele = (n, pas = 260) => { for (let i = 0; i < n; i++) pune('inel').animate([{ transform: 'scale(1)', opacity: 1 }, { transform: `scale(${D.rw / 30})`, opacity: 0 }], { duration: 1100, delay: i * pas, easing: 'ease-out', fill: 'both' }); };
async function gataSemnal(id) { if (id === live) { await anim($('semnal'), [{ opacity: 1 }, { opacity: 0 }], 260); if (id === live) $('semnal').replaceChildren(); $('semnal').getAnimations().forEach(a => a.cancel()); } }
async function semnal(desen) { // „Atenție, începe!”: desenul se rotește o dată, ca să-l vadă drept fiecare parte a mesei
  const id = live; $('semnal').replaceChildren(); sirena(); vibra([260, 160, 260, 160, 260]);
  pune('val'); if (!calm) inele(4, 330); const d = pune('disc', icon(desen));
  anim(d, [{ transform: 'scale(0)' }, { transform: 'scale(1.08)', offset: .7 }, { transform: 'scale(1)' }], 380, 'ease-out');
  d.firstChild.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: calm ? 1 : 1500, delay: calm ? 0 : 250, easing: 'cubic-bezier(.5,.1,.4,1)' });
  await wait(1900); if (id === live) await gataSemnal(id);
}
const stea = (n, r1, r2, col) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, r = (i % 2 ? r2 : r1) * (i % 2 ? 1 : .86 + Math.random() * .14); p += (i ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); } return `<path d="${p}Z" fill="${col}"/>`; };
function inDoua(text) { // același cuvânt, spre tine și spre cine stă în față
  const y = D.rh * .345;
  return pune('strigat', [[y, 0], [-y, 180]].map(([t, u]) => h('b', { style: `left:0;top:${t}px;--u:${u}deg` }, text)));
}
// Un singur mesaj pe tot ecranul: cuvântul mare și, sub el, ce ai de făcut. Jumătatea de sus e întoarsă, pentru cine stă în față
async function strigat(text, desen = icon('ceas'), sub, l, fel = '') {
  const id = live; $('semnal').replaceChildren();
  const jum = () => h('div', {}, desen.cloneNode(true), h('p', {}, h('strong', {}, text), sub ? h('span', {}, rich(sub, l)) : null));
  const a = pune('anunt ' + fel, jum(), jum());
  a.querySelectorAll('p').forEach(p => { let f = D.rh * (sub ? .19 : .27); do p.style.setProperty('--f', f + 'px'); while ((p.scrollWidth > p.clientWidth + 1 || p.offsetHeight > D.rh * .46) && (f -= 2) > 20); });
  anim(a, [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }], 380, 'ease-out');
  if (!calm) a.querySelectorAll('p').forEach(p => p.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1.06)', offset: .7 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }));
  await wait(sub ? 3800 : 2800); await gataSemnal(id);
}
async function explozie() {
  const id = live; $('semnal').replaceChildren(); intrare?.stinge(); sunet.bum(); vibra([500, 80, 300, 80, 700]);
  const mari = [stea(16, 100, 62, '#e8264a'), stea(14, 82, 52, '#ff8a1f'), stea(12, 62, 40, '#ffd93b'), stea(11, 40, 27, '#fff6dd')].map(x => pune('stea', svg(`<svg viewBox="0 0 200 200">${x}</svg>`)));
  mari.forEach((e, i) => anim(e, [{ transform: 'scale(0) rotate(0deg)' }, { transform: `scale(${1.3 - i * .06}) rotate(${i % 2 ? -26 : 26}deg)` }], 420 + i * 90, 'cubic-bezier(.15,1.2,.3,1)'));
  if (!calm) {
    for (let i = 0; i < 22; i++) { // halbe, zaruri și scântei aruncate în toate părțile
      const a = i / 22 * 2 * Math.PI + Math.random() * .3, r = D.rw * (.35 + Math.random() * .35), p = pune('bucata', icon(['halba', 'zaruri', 'bomba', 'ardei'][i % 4]));
      p.animate([{ transform: 'translate(0,0) scale(.3)' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${rnd(900) - 450}deg) scale(1.5)` }], { duration: 900 + rnd(700), easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' });
    }
    pune('alb').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'both' });
    felt.animate(Array.from({ length: 16 }, (_, i) => { const k = 16 * (1 - i / 15); return { transform: `translate(${(Math.random() * 2 - 1) * k}px,${(Math.random() * 2 - 1) * k}px)` }; }), { duration: 800 });
  }
  for (const e of [pune('mijloc', chip('ars')), inDoua('BUM!')]) anim(e, [{ transform: 'scale(0)' }, { transform: 'scale(1.3)', offset: .55 }, { transform: 'scale(1)' }], 620, 'ease-out');
  await wait(2300); await gataSemnal(id);
}

/* ---------- Mini-jocuri: pornesc singure ---------- */
function fitil(total, onTick, onEnd) { // ticăie tot mai repede până la capăt
  const t0 = performance.now(), id = live;
  (function pas() {
    if (id !== live) return;
    const rest = 1 - (performance.now() - t0) / total;
    if (rest <= 0) return onEnd();
    sunet.tic(); puls(1 - rest * .6); onTick(rest); later(pas, Math.min(170 + 760 * rest, rest * total + 20));
  })();
}
async function bum(el, text, stare) { // cartea rămâne aceeași sub explozie; doar se înroșește
  const id = live; $('gm').classList.remove('sperie');
  later(() => { el.querySelector('.front').classList.add('boom'); $('flood').className = 'boom'; mod('carte', stare); if (text) scrie(el, text); }, 350);
  await explozie(); if (id !== live) return;
  zi(zic('bum')); libere(500);
}
function scrie(el, text, l) { el.querySelector('.txt p').replaceChildren(...randuri(text, l)); el.querySelectorAll('.miza,.panou .cerc').forEach(e => e.remove()); placeCard(); }
async function bomba(el) {
  const id = live; await semnal('bomba'); if (id !== live) return;
  zi('Tic, tac…');
  fitil(12000 + Math.random() * (9000 + S.n * 3500), r => $('gm').classList.toggle('sperie', r < .5), () => bum(el, '', { stare: 'ars', st: 'halba' }));
}
// Aruncările: se văd mari, pe tot ecranul, iar rezultatul e scris spre toate cele patru părți
async function verdict(id, cuvant, desen, text, l, rau) {
  if (id !== live) return;
  rau ? sunet.gresit() : sunet.ding(); vibra(rau ? [350, 80, 350] : [120, 60, 120]);
  mod('carte', rau ? { stare: 'clip', toarna: true } : { stare: 'bucuros', st: 'halba', dr: 'mirare' });
  const s = strigat(cuvant, desen, text, l, rau ? 'rau' : 'bun');
  if (!rau && !calm) for (let i = 0; i < 14; i++) { // noroc: un pumn de capace zboară spre toată masa
    const a = i / 14 * 2 * Math.PI + Math.random() * .4, r = D.rw * (.55 + Math.random() * .2);
    pune('bucata', icon(i % 2 ? 'moneda' : 'moneda2')).animate([{ transform: 'translate(0,0) scale(.4)' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(${rnd(720) - 360}deg)` }], { duration: 700 + rnd(500), delay: rnd(90), easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'both' });
  }
  await s; if (id !== live) return;
  spuneRegula(text, l); libere(500);
}
const cade = o => anim(o, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], 260, 'ease-out');
async function moneda(el, c, l) {
  const id = live, iese = rnd(2), [cuvant, text0] = c.fete[iese]; let text = text0;
  if (c.pusc) { const u = cate('U'), tot = guri('U'); S.game.pusc = iese ? null : u + cate(1, { g: 1 }); if (iese) text = `Golești pușculița: bei ${tot}.`; save(); }
  $('semnal').replaceChildren(); pune('val'); const m = pune('obiect moneda', icon('moneda'), icon('moneda2')), sus = D.rh * .16;
  canta('moneda');
  await anim(m, [{ transform: 'perspective(900px) translateY(0px) rotateX(0deg) scale(.4)' }, { transform: `perspective(900px) translateY(${-sus}px) rotateX(1080deg) scale(1.1)`, offset: .45 }, { transform: `perspective(900px) translateY(0px) rotateX(${2160 + iese * 180}deg) scale(1)` }], 2400, 'cubic-bezier(.3,.3,.35,1)');
  canta('monedacade'); await wait(500); await verdict(id, cuvant, icon(iese ? 'moneda2' : 'moneda'), text, l, !!iese); if (c.pusc && S.game) puscUI();
}
const PUNCTE = [[5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]];
const fataZar = n => svg(`<svg viewBox="0 0 200 200"><rect x="14" y="14" width="172" height="172" rx="36" fill="#fff"/><path d="M150 14a36 36 0 0 1 36 36v100a36 36 0 0 1-36 36H50a36 36 0 0 1-34-24c96 4 144-52 134-148z" fill="#dfe3f5"/>${PUNCTE[n - 1].map(p => `<circle cx="${[152, 48, 100][p % 3]}" cy="${48 + 52 * Math.floor((p - 1) / 3)}" r="17" fill="${n === 1 ? '#e8264a' : '#2b0a16'}"/>`).join('')}</svg>`);
async function zar(el, c, l) {
  const id = live, n = 1 + rnd(6); let f = 1 + rnd(6);
  $('semnal').replaceChildren(); pune('val'); const z = pune('obiect', fataZar(f));
  await cade(z);
  for (let i = 0, d = 90; i < 11; i++, d *= 1.18) { // se rostogolește tot mai încet
    if (id !== live) return;
    f = i === 10 ? n : 1 + (f + rnd(4)) % 6; z.replaceChildren(fataZar(f));
    await anim(z, [{ transform: `translateX(${(i % 2 ? 1 : -1) * (10 - i) * 7}px) rotate(${(i % 2 ? 1 : -1) * (10 - i) * 5}deg)` }, { transform: 'none' }], d, 'ease-out');
  }
  canta('zarcade'); await wait(450);
  if (c.simplu) return verdict(id, n + '!', fataZar(n), `A ieșit ${n}. Asta era?`, l, false);
  const bine = (n === 1) !== !!c.altul, cuvant = n === 1 ? (c.altul ? 'BEI 6!' : 'SCAPI!') : n + ' GURI!';
  await verdict(id, cuvant, fataZar(n), n === 1 ? (c.altul ? 'Ghinion! Bei tu 6 guri.' : 'Ai scăpat! Împarți 6 guri.') : c.altul ? `{P} bea ${n} guri.` : `Bei ${n} guri.`, l, !bine);
}
const FELII = ['#ffd93b', '#ff7a4d', '#fff0e8', '#5fdcb4', '#83ccff', '#ff9ec4', '#ffd93b', '#b9d934'];
async function roata(el, c, l) {
  const id = live, R = ROATA[S.lvl], n = rnd(R.length), pas = 360 / R.length, pct = u => [100 + 94 * Math.sin(u * Math.PI / 180), 100 - 94 * Math.cos(u * Math.PI / 180)].map(x => x.toFixed(2)).join(' ');
  const felii = R.map(([t], i) => { const k = t.split(' '), jos = k.length > 1 ? k.pop() : ''; return `<path d="M100 100L${pct((i - .5) * pas)}A94 94 0 0 1 ${pct((i + .5) * pas)}Z" fill="${FELII[i]}" stroke="#17060d" stroke-width="3"/><g transform="rotate(${i * pas} 100 100)"><text x="100" y="${jos ? 30 : 38}">${k.join(' ')}</text><text x="100" y="49">${jos}</text></g>`; }).join('');
  $('semnal').replaceChildren(); pune('val'); const r = pune('obiect roata', svg(`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="#17060d"/>${felii}<circle cx="100" cy="100" r="24" fill="#17060d"/><use href="#s-boier" x="80" y="79" width="40" height="40"/></svg>`));
  const ac = pune('ac', svg('<svg viewBox="0 0 40 50" width="44" height="55"><path d="M4 4h32L20 46z" fill="#e8264a" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>')), raza = D.rh * .74 * 1.16 / 2;
  r.style.setProperty('--d', D.rh * .74 * 1.05 + 'px'); ac.style.transform = `translate(-22px,${-raza - 14}px)`;
  let d = 45; (function rr() { if (id !== live || d > 420) return; if (d > 90) sunet.pas(); later(rr, d *= 1.1); })();
  await anim(r, [{ transform: 'rotate(0deg)' }, { transform: `rotate(${360 * 6 - n * pas + (Math.random() - .5) * pas * .7}deg)` }], 4400, 'cubic-bezier(.12,.7,.14,1)');
  if (id !== live) return; canta('bate'); await wait(700);
  const t = R[n][0], bine = /Scapi|Dai/.test(t), desen = /shot/i.test(t) ? 'shot' : t === 'Cap' ? 'cap' : t === 'Scapi' ? 'boier' : 'halba';
  await verdict(id, (t === 'Cap' ? 'CAP LA PAHAR' : t.toUpperCase()) + '!', icon(desen), R[n][1], l, !bine);
}
/* ---------- Capcane ---------- */
function creste(el) { // gurile se adună cât citiți, până atinge cineva ecranul
  const id = live, max = MAXIM[S.lvl]; let n = cate(1), gata = false; const nr = h('div', { class: 'creste' }), scr = () => { nr.textContent = n + (n === 1 ? ' gură' : ' guri'); };
  const stop = () => { if (gata || id !== live) return; gata = true; laAtingere = null; nr.classList.add('stop'); sunet.gresit(); vibra(300); mod('carte', { stare: 'clip', toarna: true }); spuneRegula(n === 1 ? 'Bei o gură.' : `Bei ${n} guri.`); libere(900); };
  scr(); el.querySelector('.front').append(h('div', { class: 'act' }, nr));
  later(function sus() { if (gata) return; if (n >= max) return stop(); n++; scr(); sunet.nota(n); if (!calm) nr.animate([{ transform: 'scale(1.3)' }, { transform: 'none' }], 250); later(sus, 1500); }, 1500);
  later(() => { if (!gata) laAtingere = stop; }, 500);
}
const ALARMA = 'Cine vorbea bea {3}. Tăceați toți: beți câte {2}.';
async function alarma(el, c, l) { // bombă fără ticăit: sună când vrea ea
  const id = live; await semnal('ceas'); if (id !== live) return;
  zi('Vorbiți, vorbiți. Eu ascult.');
  later(async () => { sunet.stop(); vibra([400, 80, 400]); mod('carte', { stare: 'bucuros', st: 'halba', dr: 'ceas' }); await strigat('STOP!', icon('gura'), ALARMA, l); if (id !== live) return; spuneRegula(ALARMA, l); libere(500); }, 12000 + rnd(33000));
}
async function misiune(el, c, l) {
  const id = live, p = el.querySelector('.txt p'), text = [...p.childNodes], m = pick(MISIUNI);
  zi('Închideți ochii! Doar cine a tras cartea se uită.'); sirena(); await strigat('OCHII ÎNCHIȘI!', chip('somn'), 'Se uită doar cine a tras cartea.'); if (id !== live) return;
  for (let i = 3; i; i--) { zi(String(i), true); sunet.tic(); await wait(800); if (id !== live) return; }
  p.replaceChildren(m); placeCard(); zi('Ține minte și taci.'); await wait(6500); if (id !== live) return;
  p.replaceChildren(...text); placeCard(); sunet.ding(); vibra(200); zi('Deschideți ochii. Cineva are o misiune.'); libere(600);
}
async function deborda(el, c, l) { // halba se umple; o opriți la timp sau dă pe dinafară
  const id = live, max = MAXIM[S.lvl], lim2 = 2 + rnd(max); let n = 1, gata = false;
  $('semnal').replaceChildren(); pune('val'); const m = pune('obiect', icon('halba')); let t = inDoua('1'); t.classList.add('alb-t');
  const final = async rau => { gata = true; laAtingere = null; const k = rau ? Math.max(n, cate(2)) : n, g = k === 1 ? 'o gură' : k + ' guri'; await wait(450); await verdict(id, (rau ? 'BEI ' : 'DAI ') + k + '!', icon('halba'), rau ? `A dat pe dinafară. Bei ${g}.` : `La fix! Împarți ${g}.`, l, rau); };
  later(() => { if (!gata) laAtingere = () => { if (!gata) final(false); }; }, 600); // atingerea care a pornit jocul nu-l și oprește
  (function sus() {
    if (gata || id !== live) return;
    m.animate([{ transform: `scale(${.45 + .07 * (n - 1)}) rotate(${n > 3 && !calm ? (n % 2 ? 3 : -3) : 0}deg)` }, { transform: `scale(${.45 + .07 * n})` }], { duration: 260, fill: 'both' });
    sunet.nota(n); puls(.6); t.querySelectorAll('b').forEach(b => { b.textContent = n; });
    later(() => { if (gata) return; if (n + 1 >= lim2 || n >= max) return final(true); n++; sus(); }, 1000);
  })();
}
const mina = el => bum(el, '', { stare: 'ars', st: 'halba' });
function pacaleala(el, c, l) { // pare o carte bună, apoi se întoarce. Se declanșează și când atingeți ca să scăpați
  const id = live; let gata = false;
  const hop = async () => {
    if (gata || id !== live) return; gata = true; laAtingere = null;
    if (c.tacut) { scrie(el, c.intors, l); return libere(1500); } // se schimbă pe tăcute, să vadă doar cine trișează
    sunet.capcana(); vibra([120, 60, 300]);
    later(() => { $('rot').classList.add('pericol'); el.querySelector('.front').classList.add('rau'); $('flood').className = 'k-rau'; mod('carte', { stare: 'bucuros', toarna: true }); el.querySelectorAll('.front .semn use').forEach(u => u.setAttribute('href', '#s-capcana')); scrie(el, c.intors, l); }, 350);
    await strigat('CAPCANĂ!', icon('capcana'), c.intors, l, 'rau'); if (id !== live) return;
    zi(zic('glumesc')); libere(500);
  };
  later(() => { laAtingere = hop; }, paza(c)); later(hop, c.dupa ? c.dupa * 1000 : citire(c) + 1500);
}
function nuatinge(el, c) { // un buton mare și roșu, pe care nu are voie nimeni să-l apese
  const id = live, sec = c.timp || 15; let gata = false;
  el.querySelector('.front').append(h('div', { class: 'act' }, h('button', { type: 'button', class: 'ispita' }, 'Apasă-mă')));
  const t = $('rama').querySelector('.timp'); t.classList.remove('fuga'); t.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -100 }], { duration: sec * 1000, fill: 'forwards' });
  later(() => { laAtingere = () => { if (gata) return; gata = true; laAtingere = null; t.getAnimations().forEach(a => a.cancel()); el.querySelector('.act')?.remove(); bum(el, '', { stare: 'bucuros', st: 'halba', dr: 'capcana' }).then(() => { if (id === live) spuneRegula(c.prins); }); }; }, paza(c));
  later(async () => { if (gata || id !== live) return; gata = true; laAtingere = null; el.querySelector('.act')?.remove(); sunet.ding(); await strigat('RESPECT!', chip('mirat'), c.final, null, 'bun'); if (id === live) { spuneRegula(c.final); libere(400); } }, sec * 1000);
}
function spuneRegula(text, l) { zi('…'); const z = $('zice'); z.replaceChildren(...rich(text, l)); z.classList.add('mult');
  for (let f = 22; z.offsetTop < 58 && f > 14;) z.style.fontSize = --f + 'px'; // să nu urce peste butoane
}
function sticla(el, c) {
  mod('carte', { stare: 'clip', st: 'halba' }); spuneRegula(c.final);
  const { W, H, gw } = D, L = Math.min(H - 16, (W - gw) * .8, 460), w = L * 80 / 260, start = rnd(360), id = live;
  const s = icon('sticla', '', '0 0 80 260'), b = h('div', { id: 'bottle', style: `left:${gw + (W - gw) / 2}px;top:${H / 2}px;transform:rotate(${start}deg)` }, s);
  Object.assign(s.style, { width: w + 'px', height: L + 'px', left: -w / 2 + 'px', top: -L / 2 + 'px' }); el.append(b);
  if (!calm) s.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.3,1.5,.5,1)' });
  later(async () => {
    let d = 60; (function rr() { if (id !== live || d > 420) return; if (d > 90) sunet.pas(); later(rr, d *= 1.11); })();
    await anim(b, [{ transform: `rotate(${start}deg)` }, { transform: `rotate(${start + 360 * 4 + rnd(1080)}deg)` }], 4300, 'cubic-bezier(.12,.72,.14,1)');
    if (id !== live) return;
    sunet.ding(); vibra([200, 80, 400]); if (!calm) inele(3); mod('carte', { stare: 'bucuros', st: 'halba' }); spuneRegula(c.final); libere(900);
  }, 2600);
}
function duel(el, c, l) {
  mod('ascuns'); zi('');
  const bea = c.d.match(/\{(\d)\}/)[1], race = c.joc === 'halba', TINTA = 40;
  const txt = race ? `Umple halba! Atinge cât de repede poți. Cine pierde bea {${bea}}.` : `Lovește când se face galben, nu înainte. Cine pierde bea {${bea}}.`;
  const half = nume => h('button', { type: 'button', class: 'half' }, race ? h('span', { class: 'beer' }) : null, h('div', {}, h('h3', {}, nume), h('p', {}, rich(txt))));
  const H2 = [half(mare(spune(l))), half('Tu')], say = (k, a, b) => { H2[k].querySelector('h3').textContent = a; H2[k].querySelector('p').replaceChildren(...rich(b)); };
  const arb = h('div', { id: 'arbitru' }), fata = s => arb.replaceChildren(chip(s));
  let stare = 'citesc', taps = [0, 0];
  fata('sever'); el.append(h('div', { class: 'duel' }, H2, arb));
  function end(win, prea) {
    opreste(); stare = 'final'; H2.forEach(x => x.classList.remove('now')); fata('bucuros');
    H2[win].classList.add('win'); H2[1 - win].classList.add('lose');
    say(win, 'Ai câștigat!', prea ? 'Celălalt s-a grăbit.' : 'Respect.'); say(1 - win, prea ? 'Prea devreme!' : 'Ai pierdut!', `Bei {${bea}}.`);
    sunet.ding(); vibra(200); libere(race ? 2500 : 1600);
  }
  let s = 3;
  later(function cnt() {
    if (s) { [0, 1].forEach(k => say(k, String(s), 'Pregătește degetul')); sunet.tic(); s--; return later(cnt, 800); }
    if (race) { stare = 'toarna'; fata('mirat'); [0, 1].forEach(k => say(k, 'Toarnă!', 'Atinge, atinge, atinge')); sunet.acum(); return; }
    stare = 'asteapta'; [0, 1].forEach(k => say(k, 'Așteaptă…', 'Nu încă'));
    later(() => { stare = 'acum'; fata('mirat'); H2.forEach(x => x.classList.add('now')); [0, 1].forEach(k => say(k, 'ACUM!', 'Lovește!')); sunet.acum(); }, 1700 + Math.random() * 4500);
  }, 5000);
  H2.forEach((x, k) => x.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (stare === 'final') return inainte();
    if (stare === 'asteapta') { sunet.gresit(); end(1 - k, true); }
    else if (stare === 'acum') end(k);
    else if (stare === 'toarna') {
      taps[k]++; x.querySelector('.beer').style.height = Math.min(100, taps[k] / TINTA * 100) + '%';
      if (taps[k] >= TINTA) end(k);
    }
  }));
}
function degete(el, c) {
  mod('carte', POZA.degete); zi('Puneți câte un deget pe ecran și țineți-l. Cel mult 5.');
  const F = h('div', { id: 'fingers' }); el.append(F);
  const on = new Map(); let done = false, t;
  const again = () => { clearTimeout(t); if (!done && on.size > 1) { t = setTimeout(choose, 2600); timers.push(t); } };
  const move = (d, e) => { // pe telefonul ținut drept, masa e întoarsă cu 90 de grade
    const r = F.getBoundingClientRect(); d.style.left = (culcat ? e.clientY - r.top : e.clientX - r.left) + 'px'; d.style.top = (culcat ? r.right - e.clientX : e.clientY - r.top) + 'px';
  };
  F.addEventListener('pointerdown', e => {
    if (done) return; const used = [...on.values()].map(d => d.dataset.c), col = CULORI.find(x => !used.includes(x)) || '#fff0e8', d = h('div', { class: 'dot', 'data-c': col, style: 'background:' + col });
    move(d, e); on.set(e.pointerId, d); F.append(d); again();
  });
  F.addEventListener('pointermove', e => { const d = on.get(e.pointerId); if (d && !done) move(d, e); });
  const EV = ['pointerup', 'pointercancel'];
  function off(e) { if (!el.contains(F)) return EV.forEach(k => removeEventListener(k, off)); if (done || !on.has(e.pointerId)) return; on.get(e.pointerId).remove(); on.delete(e.pointerId); again(); }
  EV.forEach(k => addEventListener(k, off));
  later(() => { if (!on.size) libere(0); }, 15000); // nu vrea nimeni: se poate trece mai departe
  function choose() {
    done = ocupat = true; $('sfat').classList.remove('da'); const d = pick([...on.values()]); on.forEach(x => x.classList.add(x === d ? 'sel' : 'out')); sunet.ding(); vibra(300);
    mod('carte', { stare: 'bucuros', st: 'halba', dr: 'mirare' }); zi(pick(REPLICI.ales));
    later(() => { spuneRegula(c.final); libere(1200); }, 1300);
  }
}

/* ---------- Butoanele mici ---------- */
function legi() {
  const G = S.game;
  const f = foaie('Ce e în vigoare', G.laws.map(l => h('div', { class: 'lege' }, h('div', {}, h('strong', {}, l.t), rich(l.d, null, l),
    h('div', { class: 'et' }, marcaj(l, true), h('small', {}, l.tine === 'joc' ? l.pana || 'până la ultima carte' : l.left === 1 ? 'mai ține o carte' : `mai ține ${l.left} cărți`))),
    btn('ghost', l.bilet ? 'Folosit' : 'Scoate', () => { G.laws = G.laws.filter(x => x !== l); save(); legiUI(); f.remove(); if (G.laws.length) legi(); }))),
    G.laws.filter(l => l.cad).length > 1 ? [btn('ghost', 'Scoate-le pe toate', () => { G.laws = G.laws.filter(l => !l.cad); save(); legiUI(); })] : []); // free pass-urile rămân
}
$('b-laws').onclick = legi;
$('b-menu').onclick = goHome;
$('b-inapoi').onclick = () => { if (busy || privesc || !S.game.last || undeE === 'masa') return; privesc = true; sunet.carte(); arata(S.game.last); };

/* ---------- Telefonul ---------- */
async function wake() { try { if (!$('table').hidden && document.visibilityState === 'visible') await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { wake(); if (ac) document.hidden ? ac.suspend() : S.snd && ac.resume(); }); // în buzunar, jocul tace
for (const g of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(g, e => { if (!$('table').hidden) e.preventDefault(); }, { passive: false });
let rz; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(layout, 80); }).observe($('table'));
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const avea = navigator.serviceWorker.controller; // versiune nouă: se încarcă singură dacă nu sunteți în joc
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (avea && $('table').hidden) location.reload(); });
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

document.querySelectorAll('.pagina .go,[data-pagina]').forEach(b => palpabil(b));
palpabil(felt, true); ['start', 'minus', 'plus', 'b-menu', 'b-ecran2', 'b-snd', 'b-inapoi', 'b-laws', 'jucate', 'pusc'].forEach(i => palpabil($(i)));

/* ---------- Pornire ---------- */
function boot(d) {
  load(d); hero(); if (S.snd) descarca();
  if (S.game && Date.now() - S.game.ts < 6 * 36e5) goTable(); else { renderHome(); saluta(pick(REPLICI.acasa)); }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
